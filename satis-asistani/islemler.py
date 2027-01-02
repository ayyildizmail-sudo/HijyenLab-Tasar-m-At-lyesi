"""İş akışları: taslak üretme, gelen kutusunu işleme, onaylanan taslağı gönderme."""
import hashlib
import json
import re
import smtplib
import sqlite3
import time
from datetime import datetime, timedelta
from pathlib import Path

import eposta
import guvenlik_kontrolu as gk
import iletisim_metinleri as im
import teklif_hesapla as th
import teklif_gorseli as tg
import veritabani as vt
import kurallar as kr
from ayarlar import AYAR, fiyat_paylasilabilir, fiyatlar, profil_surumu

CEVAPSIZ_KATEGORILER = {kr.Kategori.spam, kr.Kategori.otomatik_yanit, kr.Kategori.tedarikci_veya_fatura,
                        kr.Kategori.listeden_cikma}


# --- Güvenlik kontrolü ------------------------------------------------------------

def bulgu_anahtari(b: dict) -> str:
    return f"{b['tur']}:{b['parca']}"


KELIME_SINIRI = {"tanitim": 110, "hatirlatma": 85}   # şablonlar 50-90 / 70 kelime; elle düzenlemeye pay


def cikis_bulgusu(con, kime: str, musteri_id: int | None) -> dict | None:
    """Alıcı mail istemiyorsa kırmızı uyarı: ayrıca işaretlenmeden cevap gönderilemez."""
    sebep = vt.mail_istemiyor_mu(con, kime, musteri_id)
    return {"tur": "mail_istemiyor", "aciklama": sebep, "parca": kime} if sebep else None


def denetle(con, metin: str, musteri: dict | None, kime: str, tanitim: bool, tur: str = "",
            hesaplanan_teklif: str = "") -> list[dict]:
    bulgular = [b.__dict__ for b in gk.denetle(
        metin,
        fiyat_paylasilabilir=fiyat_paylasilabilir(),
        alici_musteri=(musteri or {}).get("ad", ""),
        bilinen_musteriler=[a for a in vt.bilinen_musteri_adlari(con) if a not in im.TUM_REFERANSLAR],
        hesaplanan_teklif=hesaplanan_teklif, imza=kr.imza(),
    )]
    cikis = cikis_bulgusu(con, kime, (musteri or {}).get("id"))
    if cikis:
        bulgular.insert(0, cikis)
    if tur in KELIME_SINIRI:
        govde = metin.split("\n", 1)[-1]
        n = len(govde.split()) - 12      # imza yaklaşık 12 kelime
        if n > KELIME_SINIRI[tur]:
            bulgular.append({"tur": "uzunluk", "aciklama": f"Mail uzun: yaklaşık {n} kelime (hedef "
                             f"{'50-90' if tur == 'tanitim' else 'en fazla 70'})", "parca": f"{n} kelime"})
        sade = gk._sade(metin)
        anilan = [r for r in im.TUM_REFERANSLAR if gk._sade(r) in sade]
        if len(anilan) > 3:
            bulgular.append({"tur": "referans", "aciklama": "Tanıtımda en fazla 3 referans adı kullanılır",
                             "parca": ", ".join(anilan)})
    if tanitim:
        kaynak = (musteri or {}).get("eposta_kaynak") or ""
        uyari = gk.adres_uyarisi(kime, sitede_bulundu=kaynak in ("osm", "site", "elle", "iceri_aktarim", "gelen_mail"))
        if uyari:
            bulgular.append({"tur": "adres", "aciklama": uyari, "parca": kime})
    return bulgular


SOGUK_TURLER = ("tanitim", "hatirlatma")   # tanıtım kuralları (çıkış notu, saat penceresi, limit) bunlara uygulanır


def _taslak_kaydet(con, tur: str, kime: str, konu: str, metin: str, musteri: dict | None = None,
                   gelen_mail_id: int | None = None, hesaplanan_teklif: str = "",
                   ekler: list[str] | None = None, teklif_id: int | None = None) -> int:
    bulgular = denetle(con, f"{konu}\n{metin}", musteri, kime, tanitim=tur in SOGUK_TURLER, tur=tur,
                       hesaplanan_teklif=hesaplanan_teklif)
    cur = con.execute(
        "INSERT INTO taslak (tur, musteri_id, gelen_mail_id, kime, konu, metin, orijinal_metin, profil_surumu, "
        "bulgular, hesaplanan_teklif, ekler, teklif_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        (tur, (musteri or {}).get("id"), gelen_mail_id, kime, konu, metin, metin, profil_surumu(),
         json.dumps(bulgular, ensure_ascii=False), hesaplanan_teklif or None,
         json.dumps(ekler or [], ensure_ascii=False), teklif_id),
    )
    return cur.lastrowid


# --- Olumlu cevaba sektör sayfası ------------------------------------------
# Tanıtım maili eksiz gider (spam riski, tek istek). Müşteri olumlu cevap verince cevabına kendi
# sektörünün tek sayfalık PDF'i bir kez eklenir; sektör bilinmiyorsa katalog.
TANITIM_KLASORU = Path(AYAR.tanitim_klasoru)
SEKTOR_DOSYASI = {
    **dict.fromkeys(("restoran", "kebapci", "balik", "fast_food", "kafe", "pastane", "catering"),
                    "sektor/hijyenlab-restoran-logolu-islak-mendil.pdf"),
    **dict.fromkeys(("otel", "arac_kiralama"), "sektor/hijyenlab-otel-logolu-islak-havlu.pdf"),
    **dict.fromkeys(("kuafor", "guzellik", "spa"), "sektor/hijyenlab-kuafor-berber-tek-kullanimlik-islak-havlu.pdf"),
    **dict.fromkeys(("toptanci", "ajans"), "sektor/hijyenlab-toptan-promosyon-islak-mendil.pdf"),
}
KATALOG_DOSYASI = "hijyenlab-islak-havlu-islak-mendil-katalogu.pdf"
TANITIM_PDFLERI = {Path(y).name for y in (*SEKTOR_DOSYASI.values(), KATALOG_DOSYASI)}


def sektor_eki(con, musteri: dict | None) -> str | None:
    """Müşteriye daha önce tanıtım PDF'i eklenmediyse sektörüne uygun PDF'in yolunu döndürür."""
    if musteri and musteri.get("id"):
        for r in con.execute("SELECT ekler FROM taslak WHERE musteri_id=? AND durum!='iptal' AND ekler LIKE '%.pdf%'",
                             (musteri["id"],)):
            adlar = [Path(y).name for y in json.loads(r["ekler"])]
            if any(a in TANITIM_PDFLERI or a.startswith("HijyenLab_") for a in adlar):   # HijyenLab_: eski dosya adları
                return None
    yol = TANITIM_KLASORU / SEKTOR_DOSYASI.get((musteri or {}).get("tur") or "", KATALOG_DOSYASI)
    return str(yol) if yol.exists() else None


# --- Tanıtım ve hatırlatma taslakları ---------------------------------------

# Atölye'ye adresini teklif almak için bırakan kişiye tanıtım maili gitmez (eposta_kaynak='atolye')
TANITIM_ADAYI = ("durum='yeni' AND mevcut_musteri=0 AND eposta IS NOT NULL AND eposta!='' "
                 "AND COALESCE(eposta_kaynak,'')!='atolye'")


def tanitim_secenekleri(con) -> dict:
    """Panel 'Taslak yaz' kutusu için: e-postası olan yeni işletmelerin bölge ve sektör sayıları."""
    bolgeler: dict[str, int] = {}
    for sutun in ("ilce", "sehir"):
        for r in con.execute(f"SELECT {sutun} d, COUNT(*) n FROM musteri WHERE {TANITIM_ADAYI} "
                             f"AND {sutun} IS NOT NULL AND TRIM({sutun})!='' GROUP BY {sutun}"):
            ad = r["d"].strip()
            bolgeler.setdefault(ad, 0)
            bolgeler[ad] = max(bolgeler[ad], r["n"])   # ilçe ve şehir adı aynıysa (ör. Ordu) çift sayılmaz
    sektorler = {r["d"]: r["n"] for r in con.execute(
        f"SELECT tur d, COUNT(*) n FROM musteri WHERE {TANITIM_ADAYI} AND tur IS NOT NULL AND tur!='' "
        "GROUP BY tur ORDER BY n DESC")}
    return {"bolgeler": dict(sorted(bolgeler.items(), key=lambda x: x[0].casefold())), "sektorler": sektorler}


def tanitim_taslaklari_olustur(adet: int = 10, bolge: str = "", sektor: str = "", ilerleme=print) -> int:
    """bolge: ilçe veya şehir adı (boşsa hepsi); sektor: sektör kodu (boşsa hepsi)."""
    with vt.is_kilidi("tanitim"):
        return _tanitim_taslaklari(adet, ilerleme, bolge.strip(), sektor.strip())


def _tanitim_taslaklari(adet: int, ilerleme, bolge: str = "", sektor: str = "") -> int:
    olusan = 0
    kosul, deger = TANITIM_ADAYI, []
    if bolge:
        kosul += " AND (TRIM(ilce)=? COLLATE NOCASE OR TRIM(sehir)=? COLLATE NOCASE)"
        deger += [bolge, bolge]
    if sektor:
        kosul += " AND tur=?"
        deger.append(sektor)
    with vt.baglanti() as con:
        adaylar = con.execute(
            f"SELECT * FROM musteri WHERE {kosul} ORDER BY puan DESC, id LIMIT ?", (*deger, adet * 2)
        ).fetchall()
        if not adaylar:
            ilerleme("  Bu seçime uyan, e-postası olan yeni işletme yok.")
        for m in adaylar:
            if olusan >= adet:
                break
            if vt.kara_listede_mi(con, m["eposta"]):
                con.execute("UPDATE musteri SET durum='listeden_cikti' WHERE id=?", (m["id"],))
                continue
            try:
                mail = kr.tanitim_maili_yaz(dict(m))
            except Exception as h:  # bir işletmede hata olursa diğerlerine devam et
                ilerleme(f"  {m['ad']}: taslak yazılamadı ({h})")
                continue
            _taslak_kaydet(con, "tanitim", m["eposta"], mail.konu, mail.metin, dict(m))
            con.execute("UPDATE musteri SET durum='taslak_hazir' WHERE id=?", (m["id"],))
            con.commit()
            olusan += 1
            ilerleme(f"  Taslak hazır: {m['ad']} <{m['eposta']}>")
    return olusan


def hatirlatma_taslaklari_olustur(ilerleme=print) -> int:
    with vt.is_kilidi("hatirlatma"):
        return _hatirlatma_taslaklari(ilerleme)


def _hatirlatma_taslaklari(ilerleme) -> int:
    olusan = 0
    with vt.baglanti() as con:
        for m in vt.hatirlatma_bekleyenler(con, AYAR.hatirlatma_gun):
            if vt.kara_listede_mi(con, m["eposta"]):
                continue
            onceki = con.execute(
                "SELECT konu, metin FROM mail WHERE yon='giden' AND musteri_id=? "
                + ("" if AYAR.deneme_modu else "AND deneme=0 ") + "ORDER BY id DESC LIMIT 1",
                (m["id"],),
            ).fetchone()
            if not onceki:
                continue
            try:
                mail = kr.tanitim_maili_yaz(dict(m), hatirlatma=True,
                                            onceki=f"Konu: {onceki['konu']}\n\n{onceki['metin']}")
            except Exception as h:
                ilerleme(f"  {m['ad']}: hatırlatma yazılamadı ({h})")
                continue
            try:
                _taslak_kaydet(con, "hatirlatma", m["eposta"], mail.konu, mail.metin, dict(m))
            except sqlite3.IntegrityError:   # bu müşteriye hatırlatma zaten yazılmış
                con.rollback()
                continue
            con.commit()
            olusan += 1
            ilerleme(f"  Hatırlatma hazır: {m['ad']}")
    return olusan


# --- Gelen kutusu ------------------------------------------------------------

EK_KLASORU = Path(AYAR.veritabani).resolve().parent / "ekler"


def ek_kaydet(con, mail_id: int, ekler: list[tuple[str, bytes]]) -> list[str]:
    """Gelen maildeki resim eklerini (logo olabilir) diske yazar, yollarını maile kaydeder."""
    yollar = []
    for i, (ad, icerik) in enumerate(ekler, 1):
        uzanti = Path(ad).suffix.lower()
        temiz = "".join(c if c.isalnum() or c in "-_" else "_" for c in Path(ad).stem)[:40] or "ek"
        dizin = EK_KLASORU / str(mail_id)
        dizin.mkdir(parents=True, exist_ok=True)
        yol = dizin / f"{i}_{temiz}{uzanti}"
        yol.write_bytes(icerik)
        yollar.append(str(yol))
    if yollar:
        con.execute("UPDATE mail SET ek_yollari=? WHERE id=?", (json.dumps(yollar, ensure_ascii=False), mail_id))
    return yollar


def _mail_kimligi(m: dict) -> str:
    if m.get("message_id"):
        return m["message_id"]
    ozet = hashlib.sha256(f"{m['kimden']}|{m['konu']}|{m['metin'][:500]}".encode()).hexdigest()[:24]
    return f"<yerel-{ozet}>"


def hesaplanan_teklif(s: kr.Siniflandirma) -> str:
    """Fiyat paylaşımı açık ve bilgiler yeterliyse teklifi KOD hesaplar."""
    t = s.teklif_bilgileri
    if not fiyat_paylasilabilir() or t.urun_kodu not in fiyatlar()["urunler"]:
        return ""
    try:
        satir = th.hesapla(t.urun_kodu, adet=t.adet or None, zemin=t.zemin_rengi or "beyaz",
                           on_renkler=t.baski_renkleri or [], teslim_yeri=t.sehir,
                           tekrar_siparis=t.tekrar_siparis, fiyatlar=fiyatlar())
    except (ValueError, KeyError):
        return ""
    return th.ozet_metni(satir)


def _musteri_bul(con, m: dict):
    """Gelen mailin ait olduğu müşteri: önce yazışma zinciri (In-Reply-To / References bizim gönderdiğimiz bir
    maili gösteriyorsa), sonra Reply-To ve gönderen adresi. Müşteri başka bir adresten cevap verse de bulunur."""
    kimlikler = [x for x in [m.get("yanit_id")] + (m.get("referanslar") or "").split() if x]
    if kimlikler:
        r = con.execute("SELECT musteri_id FROM mail WHERE yon='giden' AND musteri_id IS NOT NULL AND message_id IN "
                        f"({','.join('?' * len(kimlikler))}) ORDER BY id DESC LIMIT 1", kimlikler).fetchone()
        if r:
            return con.execute("SELECT * FROM musteri WHERE id=?", (r[0],)).fetchone()
    for adres in (m.get("yanit_adresi"), m["kimden"]):
        if adres:
            r = con.execute("SELECT * FROM musteri WHERE eposta=?", (adres,)).fetchone()
            if r:
                return r
    return None


def _cevap_adresi(m: dict) -> str:
    """İletişim formları noreply@ adresinden gönderir; müşterinin adresi Reply-To'dadır."""
    ra = (m.get("yanit_adresi") or "").strip().lower()
    return ra if ra and ra != AYAR.mail_adresi.lower() else m["kimden"]


def _hepsini_kara_listeye(con, m: dict, musteri, sebep: str) -> None:
    for adres in {m["kimden"], _cevap_adresi(m), (musteri["eposta"] if musteri else "") or ""}:
        if adres:
            vt.kara_listeye_ekle(con, adres, sebep)


CIKIS_INCELE_NOTU = "OLASI LİSTEDEN ÇIKMA TALEBİ (3 iş günü içinde bakın): "


def gelen_maili_isle(con, m: dict) -> str:
    """Tek bir gelen maili işler, ne yapıldığını döner.
    Sınıflandırma ve taslak veritabanına yazmadan ÖNCE hazırlanır: hata olursa yarım kayıt oluşmaz
    (mail bir sonraki kontrolde baştan işlenir)."""
    kimlik = _mail_kimligi(m)
    if con.execute("SELECT 1 FROM mail WHERE message_id=?", (kimlik,)).fetchone():
        return "zaten_islendi"
    if _site_formu_mu(m):
        m = _site_formu_ac(m)
    elif m["kimden"] == AYAR.mail_adresi.lower():
        return "kendi_mailimiz"

    musteri = _musteri_bul(con, m)
    musteri_id = musteri["id"] if musteri else None
    adres = _cevap_adresi(m)

    def kaydet(kategori, ozet, onem, guven=None, insan_baksin=False, teklif_karti=None, cikis_incele=False):
        cur = con.execute(
            "INSERT INTO mail (yon, musteri_id, message_id, yanit_id, referanslar, kimden, kime, konu, metin, ekler, "
            "kategori, ozet, onem, guven, insan_baksin, teklif_karti, cikis_incele, tarih, kaynak) "
            "VALUES ('gelen', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (musteri_id, kimlik, m.get("yanit_id"), m.get("referanslar"), adres, m["kime"], m["konu"],
             m["metin"], ", ".join(m.get("ekler") or []) or None, kategori, ozet, onem, guven,
             int(insan_baksin), teklif_karti, int(cikis_incele), vt.simdi(), m.get("kaynak")),
        )
        return cur.lastrowid

    # 1) Geri dönen (adres yok) mailler: yalnız KALICI hatada adres bir daha kullanılmaz
    if m.get("geri_donen") or m["kimden"].startswith(("mailer-daemon@", "postmaster@")):
        hedef = m.get("geri_donen_adres")
        if not hedef and m.get("yanit_id"):
            r = con.execute("SELECT kime FROM mail WHERE yon='giden' AND message_id=?", (m["yanit_id"],)).fetchone()
            hedef = r["kime"] if r else None
        if hedef and m.get("geri_donen_kalici", True):
            vt.kara_listeye_ekle(con, hedef, "mail geri döndü (adres geçersiz)")
            kaydet("geri_donen", f"Mail iletilemedi: {hedef}", 1)
        else:
            # Kutusu dolu ya da sunucusu reddetmiş olabilir: adres engellenmez, cevabın ulaşmadığını siz bilin
            gecici = m.get("geri_donen_gecici", False)
            kaydet("geri_donen", ("Mail gecikiyor, sunucu denemeye devam ediyor: " if gecici else
                                  "Mail ulaşmadı (kutu dolu ya da sunucu kabul etmedi), adres engellenmedi: ")
                   + (hedef or "adres bulunamadı"), 1 if gecici else 3, insan_baksin=not gecici)
        return "geri_donen"

    # 2) Kesin listeden çıkma ifadeleri
    toplu = bool(m.get("toplu"))
    if adres and eposta.listeden_cikma_mi(m["konu"], m["metin"], toplu):
        _hepsini_kara_listeye(con, m, musteri, "listeden çıkmak istedi")
        kaydet("listeden_cikma", "Listeden çıkmak istedi", 2)
        return "listeden_cikma"

    if m.get("otomatik"):
        # Otomatik işaretli ama sipariş / fiyat sözü geçen mail gözden kaçmasın
        bak = not toplu and eposta.is_sozu_var_mi(m["konu"], m["metin"])
        kaydet("otomatik_yanit", "Otomatik yanıt" + (" olabilir; sipariş ya da fiyat sözü geçiyor" if bak else ""),
               3 if bak else 1, insan_baksin=bak)
        return "otomatik_yanit"

    # 3) Kurala dayalı sınıflandırma ve gerekiyorsa sabit cevap taslağı: henüz hiçbir şey yazılmadı
    onceki = ""
    if musteri_id:
        g = con.execute("SELECT konu, metin FROM mail WHERE yon='giden' AND musteri_id=? ORDER BY id DESC LIMIT 1",
                        (musteri_id,)).fetchone()
        if g:
            onceki = f"Konu: {g['konu']}\n\n{g['metin']}"
    s = kr.siniflandir(m, onceki)
    insan_baksin = (s.guven < AYAR.guven_esigi or bool(m.get("supheli"))) and not (toplu and not s.cevap_gerekli)
    olasi_cikis = (eposta.olasi_cikis_mi(m["konu"], m["metin"], toplu)
                   or (s.kategori == kr.Kategori.listeden_cikma and insan_baksin))
    otomatik_cikis = s.kategori == kr.Kategori.listeden_cikma and not insan_baksin

    c = hesap = ek = None
    if s.cevap_gerekli and not s.siz_cevaplayin and s.kategori not in CEVAPSIZ_KATEGORILER and not otomatik_cikis and adres:
        hesap = hesaplanan_teklif(s) if s.kategori == kr.Kategori.teklif_talebi else ""
        ek = sektor_eki(con, dict(musteri) if musteri else None) if s.kategori == kr.Kategori.tanitima_olumlu_cevap else None
        c = kr.cevap_yaz(m, s, onceki, hesap, ek_adi=Path(ek).name if ek else "")

    # 4) Kayıtlar (hızlı, tek seferde)
    kart = kr.teklif_karti(s, adres, m.get("ekler") or []) if s.kategori == kr.Kategori.teklif_talebi else None
    ozet = (CIKIS_INCELE_NOTU + s.ozet) if olasi_cikis and not otomatik_cikis else s.ozet
    if m.get("kaynak") == "site_formu":
        ozet = ("ŞÜPHELİ işaretli: spam olabilir · " if m.get("supheli") else "") + "Web sitesi formu · " + ozet
        if m.get("nereden"):
            ozet += f" · Nereden buldu: {vt.NEREDEN[m['nereden']]}"
        if not adres:
            insan_baksin = True
            ozet += " · Mail adresi yazmamış: telefonla arayın" + (f" ({s.telefon})" if s.telefon else "")
    mail_id = kaydet(s.kategori.value, ozet, s.onem, s.guven, insan_baksin or olasi_cikis, kart,
                     cikis_incele=olasi_cikis and not otomatik_cikis)

    if s.kategori not in CEVAPSIZ_KATEGORILER:
        ek_kaydet(con, mail_id, m.get("gorsel_ekler") or [])

    if otomatik_cikis:
        _hepsini_kara_listeye(con, m, musteri, "listeden çıkmak istedi (kural)")
        return "listeden_cikma"

    vt.nereden_doldur(con, musteri_id, m.get("nereden", ""))
    if musteri_id:
        yeni_durum = {
            kr.Kategori.tanitima_olumlu_cevap: "ilgileniyor",
            kr.Kategori.teklif_talebi: "ilgileniyor",
            kr.Kategori.siparis: "ilgileniyor",
            kr.Kategori.tanitima_olumsuz_cevap: "olumsuz",
        }.get(None if s.siz_cevaplayin else s.kategori, "cevap_verdi")
        con.execute("UPDATE musteri SET durum=?, son_temas=? WHERE id=? AND durum!='listeden_cikti'",
                    (yeni_durum, vt.simdi(), musteri_id))
        con.execute("UPDATE taslak SET durum='reddedildi', hata='müşteri cevap verdi' "
                    f"WHERE musteri_id=? AND tur IN ('hatirlatma','teklif_takip') AND durum IN {vt.LISTEDE}",
                    (musteri_id,))
        con.execute("UPDATE teklif SET durum='cevap_geldi' WHERE musteri_id=? AND durum='gonderildi'", (musteri_id,))
    elif adres and s.kategori in (kr.Kategori.teklif_talebi, kr.Kategori.siparis, kr.Kategori.soru):
        musteri_id = vt.musteri_ekle(con, ad=s.firma_adi or m.get("kimden_ad") or adres,
                                     eposta=adres, telefon=s.telefon, kaynak="gelen_mail",
                                     nereden=m.get("nereden"))
        if musteri_id:
            con.execute("UPDATE musteri SET durum='ilgileniyor', son_temas=? WHERE id=?", (vt.simdi(), musteri_id))
            con.execute("UPDATE mail SET musteri_id=? WHERE id=?", (musteri_id, mail_id))

    if c is not None:
        mus = con.execute("SELECT * FROM musteri WHERE id=?", (musteri_id,)).fetchone() if musteri_id else None
        konu = c.konu or ("Ynt: " + m["konu"])
        if m.get("kaynak") == "site_formu":      # formun iç başlığı müşteriye yazılmaz
            konu = "Your message to HijyenLab" if s.yabanci_dil else "HijyenLab: mesajınızı aldık"
        tid = _taslak_kaydet(con, "cevap", adres, konu, c.metin, dict(mus) if mus else None, mail_id, hesap,
                             ekler=[ek] if ek else None)
        if c.insan_bakmali:
            con.execute("UPDATE mail SET ozet = ozet || ? WHERE id=?", (f" | İnsan bakmalı: {c.insan_bakmali}", mail_id))
        return "cevap_taslagi" if tid else s.kategori.value
    return s.kategori.value


# --- Web sitesi formu: site info@ adresinden info@ adresine yazar, müşterinin adresi Reply-To'dadır ---

_FORM_KONUSU = re.compile(r"^(\[ŞÜPHELİ\]\s*)?Web sitesi formu\s*(\([A-Za-z-]{2,5}\))?\s*:\s*yeni talep", re.I)


def _site_formu_mu(m: dict) -> bool:
    bizim_alan = "@" + AYAR.mail_adresi.lower().split("@")[-1]
    return m["kimden"].endswith(bizim_alan) and _FORM_KONUSU.match((m.get("konu") or "").strip()) is not None


# Site, reklamdan / aramadan / yapay zekâdan gelenin mesajının sonuna kısa işaret koyar: (#IG-OSH12), (#Google), (#ChatGPT)
_KAYNAK_ISARETI = re.compile(r"[ \t]*\(#([A-Za-z0-9]{1,20})(?:-[A-Z0-9]{1,12})?\)\s*\Z")
_ISARET_KODU = {"google": "google", "g": "google_reklam", "bing": "diger_arama", "yandex": "diger_arama",
                "ig": "instagram", "fb": "facebook"} | dict.fromkeys(
    ("chatgpt", "perplexity", "gemini", "copilot", "claude", "deepseek", "grok", "metaai", "mistral"), "yapay_zeka")


def _kaynak_isareti(metin: str) -> tuple[str, str]:
    """(işaretsiz metin, kaynak kodu). İşaret yoksa kod boştur; tanınmayan işaret 'diger' olur."""
    i = _KAYNAK_ISARETI.search(metin)
    return (metin[:i.start()].rstrip(), _ISARET_KODU.get(i[1].lower(), "diger")) if i else (metin, "")


def _site_formu_ac(m: dict) -> dict:
    """Form mailini müşteriden gelmiş gibi çevirir: gönderen = formda yazılan adres, metin = müşterinin mesajı."""
    metin, _, alt = m["metin"].replace("\r\n", "\n").partition("\n---\nDil:")
    metin, nereden = _kaynak_isareti(metin)
    dil = alt.split("\n", 1)[0].strip().lower()[:2] or "tr"
    yazan = (m.get("yanit_adresi") or "").strip().lower()
    if yazan == AYAR.mail_adresi.lower():
        yazan = ""
    return m | {"kimden": yazan, "yanit_adresi": "", "kimden_ad": "", "yeni_metin": eposta.alintiyi_kirp(metin),
                "otomatik": False, "geri_donen": False, "kaynak": "site_formu", "form_dili": dil, "nereden": nereden,
                "supheli": m["konu"].strip().upper().startswith("[ŞÜPHELİ]")}


EN_FAZLA_DENEME = 3   # bir mail bu kadar kez hata verirse "işlenemedi" diye kaydedilip geçilir


def _islenemeyen_kaydet(con, m: dict, hata: str) -> None:
    """Defalarca hata veren maili kaybetmeden kaydeder; gelen kutusu onun yüzünden durmaz, panelde uyarı çıkar."""
    def t(ad):
        return eposta._temiz(str(m.get(ad) or ""))
    ozet = f"Bu mail okunamadı; mail kutunuzdan siz bakın. ({EN_FAZLA_DENEME} deneme: {eposta._temiz(hata)[:300]})"
    kimlik = t("message_id") or f"<yerel-uid-{m.get('uid')}-{hashlib.sha256((t('kimden') + t('konu')).encode()).hexdigest()[:12]}>"
    con.execute("INSERT OR IGNORE INTO mail (yon, message_id, yanit_id, referanslar, kimden, kime, konu, metin, "
                "kategori, ozet, onem, insan_baksin, tarih) VALUES ('gelen', ?, ?, ?, ?, ?, ?, ?, 'islenemedi', ?, 5, 1, ?)",
                (kimlik, t("yanit_id") or None, t("referanslar") or None, t("yanit_adresi") or t("kimden"), t("kime"),
                 t("konu"), t("metin"), ozet, vt.simdi()))


def gelen_kutusunu_isle(ilerleme=print, klasor: str = "INBOX") -> dict:
    with vt.is_kilidi("gelen"):
        try:
            sayac = _gelen_kutusunu_isle(ilerleme, klasor)
        except Exception as h:
            with vt.baglanti() as con:
                n = int(vt.durum_oku(con, "mail_kontrol_hata_sayisi") or 0) + 1
                vt.durum_yaz(con, "mail_kontrol_hata_sayisi", str(n))
                vt.durum_yaz(con, "mail_kontrol_hatasi", f"{h or type(h).__name__}"[:300])
                if n == 1:
                    vt.durum_yaz(con, "mail_kontrol_hata_basi", vt.simdi())
            raise
        with vt.baglanti() as con:
            vt.durum_yaz(con, "son_mail_kontrolu", vt.simdi())
            vt.durum_yaz(con, "mail_kontrol_hata_sayisi", "0")
        return sayac


def mail_kontrol_durumu(con) -> dict:
    """Özet için: son başarılı kontrol ve kutuya bağlanılamıyorsa ne zamandan beri."""
    n = int(vt.durum_oku(con, "mail_kontrol_hata_sayisi") or 0)
    return {"son": vt.durum_oku(con, "son_mail_kontrolu"), "hata_sayisi": n,
            "hata": vt.durum_oku(con, "mail_kontrol_hatasi") if n else "",
            "hata_basi": vt.durum_oku(con, "mail_kontrol_hata_basi") if n else ""}


def _gelen_kutusunu_isle(ilerleme, klasor: str) -> dict:
    """Sorunlu mail diğerlerini durdurmaz: kenara ayrılır, sonraki kontrollerde EN_FAZLA_DENEME kez daha denenir,
    yine olmazsa 'işlenemedi' diye panele düşer."""
    sayac: dict[str, int] = {}
    with vt.baglanti() as con:
        uidvalidity, son_uid = vt.imap_durumu(con, klasor)
        tekrar = vt.tekrar_denenecek_uidler(con, klasor, EN_FAZLA_DENEME)
    yeni_uidvalidity, yeni_son_uid, mailler = eposta.yeni_mailleri_getir(son_uid, uidvalidity, klasor, tekrar=tekrar)
    with vt.baglanti() as con:
        if yeni_uidvalidity != uidvalidity:      # klasör yeniden numaralandı: eski numaralar başka maili gösterir
            con.execute("DELETE FROM mail_hata WHERE klasor=?", (klasor,))
        for m in mailler:
            try:
                if m.get("okunamadi"):
                    raise RuntimeError(m["okunamadi"])
                sonuc = gelen_maili_isle(con, m)
            except Exception as h:
                con.rollback()
                hata = str(h) or type(h).__name__
                n = vt.mail_hatasi_kaydet(con, klasor, m["uid"], hata)
                kim = f"{m['kimden'] or 'gönderen okunamadı'} / {m['konu'][:40]}"
                if n >= EN_FAZLA_DENEME:
                    _islenemeyen_kaydet(con, m, hata)
                    sayac["islenemedi"] = sayac.get("islenemedi", 0) + 1
                    ilerleme(f"  OKUNAMADI ({kim}): {hata}. Özet'te uyarı olarak duruyor; mail kutunuzdan siz bakın.")
                else:
                    sayac["hata"] = sayac.get("hata", 0) + 1
                    ilerleme(f"  Hata ({kim}): {hata}. Diğer maillere geçildi, bu mail sonraki kontrolde yeniden "
                             f"denenecek ({n}/{EN_FAZLA_DENEME}).")
                con.commit()
                continue
            con.execute("DELETE FROM mail_hata WHERE klasor=? AND uid=?", (klasor, m["uid"]))
            con.commit()
            sayac[sonuc] = sayac.get(sonuc, 0) + 1
            if sonuc not in ("zaten_islendi", "kendi_mailimiz"):
                ilerleme(f"  {m['kimden'] or 'Web sitesi formu'}: {sonuc}")
        vt.imap_durumu_kaydet(con, klasor, yeni_uidvalidity, yeni_son_uid)
    return sayac


# --- Atölye'den gelen talep ------------------------------------------------------

_EPOSTA_KALIBI = re.compile(r"[^\s@<>,;:\"]+@[^\s@<>,;:\"]+\.[^\s@<>,;:\"]+")


def _tek(s) -> str:
    return " ".join(str(s or "").split())[:80]


def atolye_talebini_isle(talep_id: int) -> str:
    """Kaydedilmiş Atölye talebinden müşteri kaydı ve onay bekleyen 'talebinizi aldık' taslağı hazırlar.
    Hiçbir şey göndermez. Kayıtlı müşteri ikinci kez açılmaz, bilgileri de değiştirilmez.
    Dönüş: panelde talebin yanında görünen not."""
    with vt.baglanti() as con:
        con.execute("BEGIN IMMEDIATE")          # aynı anda gelen iki talep iki müşteri açmasın
        t = con.execute("SELECT * FROM atolye_talep WHERE id=?", (talep_id,)).fetchone()
        if not t or t["islem_notu"]:
            return (t and t["islem_notu"]) or ""
        t = dict(t)
        adres = (t["eposta"] or "").strip().lower()
        adres = adres if _EPOSTA_KALIBI.fullmatch(adres) else ""
        sehir, _, ilce = (x.strip() for x in (t["sehir"] or "").partition("/"))
        ad = " ".join((t["firma"] or t["ad"] or adres or t["telefon"]).split())

        yurt_disi = kr.yurt_disi_mi(t["notlar"] or "")
        r = con.execute("SELECT id FROM musteri WHERE eposta=?", (adres,)).fetchone() if adres else None
        mid = r["id"] if r else vt.mukerrer_bul(con, ad if t["firma"] else "", ilce, t["telefon"], sehir=sehir)
        ek_not = ""
        if mid and not r:       # adres eşleşmedi, telefon ya da ad eşleşti: gerçekten aynı müşteri mi?
            var = con.execute("SELECT ad, eposta FROM musteri WHERE id=?", (mid,)).fetchone()
            ad_farkli = bool(t["firma"]) and vt.ad_anahtari(t["firma"]) != vt.ad_anahtari(var["ad"])
            ayni_alan = adres.split("@")[-1] == (var["eposta"] or "").split("@")[-1] not in vt._ORTAK_POSTA
            if ad_farkli and adres and var["eposta"] and not ayni_alan:     # firma da mail de farklı: karıştırma
                mid, ek_not = None, f" Bu telefon şu müşteride de var: {var['ad']}."
            elif ad_farkli:
                ek_not = f" Talepteki firma adı farklı: {_tek(t['firma'])}."
        yeni = mid is None
        if yeni:
            mid = vt.musteri_ekle(con, ayri_ac=True, ad=ad, eposta=adres, telefon=t["telefon"],
                                  sehir="" if yurt_disi else sehir, ilce=ilce, kaynak="atolye")
        mus = dict(con.execute("SELECT * FROM musteri WHERE id=?", (mid,)).fetchone())
        cikmis = mus["durum"] == "listeden_cikti" or bool(adres and vt.kara_listede_mi(con, adres))
        con.execute("UPDATE musteri SET durum='ilgileniyor', son_temas=? WHERE id=? "
                    "AND durum NOT IN ('listeden_cikti','musteri_oldu')", (vt.simdi(), mid))
        # Müşteri kendisi yazdı: bekleyen tanıtım, hatırlatma ve takip taslakları gitmesin
        con.execute("UPDATE taslak SET durum='reddedildi', hata='müşteri Atölye''den talep gönderdi' WHERE musteri_id=? "
                    f"AND tur IN ('tanitim','hatirlatma','teklif_takip') AND durum IN {vt.LISTEDE}", (mid,))
        con.execute("UPDATE teklif SET durum='cevap_geldi' WHERE musteri_id=? AND durum='gonderildi'", (mid,))

        taslak_id = None
        once = adres and con.execute(
            "SELECT 1 FROM atolye_talep a JOIN taslak x ON x.id=a.taslak_id WHERE a.id!=? AND x.kime=? AND "
            f"(x.durum IN {vt.LISTEDE} OR (x.durum!='reddedildi' AND a.tasarim_no!='' AND a.tasarim_no=?))",
            (talep_id, adres, t["tasarim_no"])).fetchone()
        if not adres:
            sonuc = "Mail adresi yok: telefonla arayın."
        elif cikmis:
            sonuc = "Bu adres mail listesinden çıkmış ya da geçersiz: mail hazırlanmadı, telefonla arayın."
        elif once:
            sonuc = "Bu müşteriye cevap taslağı zaten hazırlanmıştı; ikincisi yazılmadı."
        else:
            konu, metin = kr.atolye_cevabi(t, logo_geldi=con.execute(
                "SELECT 1 FROM atolye_dosya WHERE talep_id=?", (talep_id,)).fetchone() is not None)
            taslak_id = _taslak_kaydet(con, "cevap", adres, konu, metin, mus)
            sonuc = "Cevap taslağı hazırlandı."      # taslağın o anki durumunu panel ayrıca gösterir
        n = kr.atolye_notu(t["notlar"] or "")
        bilgi = kr.yurt_disi_bilgisi(t) if yurt_disi else {}
        koku = kr.ozel_koku_uyarisi(n["ozel_koku"], kr.urun_kodu_bul(t["urun"] or ""),
                                    int(t["adet"]) if (t["adet"] or "").isdigit() else None, bilgi.get("koli"))
        sonuc = (("Yeni müşteri kaydedildi." if yeni else f"Kayıtlı müşteri: {mus['ad']}.") + ek_not + " " + sonuc
                 + (" Yurt dışı talebi, fiyatı siz belirleyin." if yurt_disi else "") + (f" {koku}" if koku else ""))
        con.execute("UPDATE atolye_talep SET musteri_id=?, taslak_id=?, islem_notu=? WHERE id=?",
                    (mid, taslak_id, sonuc, talep_id))
        return sonuc


def atolye_logosu_geldi(talep_id: int) -> bool:
    """Logo talepten sonra gelir: bekleyen cevap taslağındaki "logonuzu gönderin" cümlesi "aldık" olur.
    Yalnız hiç dokunulmamış, hâlâ onay bekleyen taslak değişir; elle düzeltilen metne dokunulmaz."""
    with vt.baglanti() as con:
        con.execute("BEGIN IMMEDIATE")
        t = con.execute("SELECT * FROM atolye_talep WHERE id=?", (talep_id,)).fetchone()
        if not t or not t["taslak_id"]:
            return False
        eski = kr.atolye_cevabi(dict(t))
        konu, metin = kr.atolye_cevabi(dict(t), logo_geldi=True)
        x = con.execute("SELECT * FROM taslak WHERE id=? AND durum='onay_bekliyor'", (t["taslak_id"],)).fetchone()
        if not x or (x["konu"], x["metin"]) != eski or metin == eski[1]:
            return False
        mus = con.execute("SELECT * FROM musteri WHERE id=?", (x["musteri_id"],)).fetchone() if x["musteri_id"] else None
        bulgular = denetle(con, f"{konu}\n{metin}", dict(mus) if mus else None, x["kime"], tanitim=False, tur=x["tur"])
        con.execute("UPDATE taslak SET metin=?, orijinal_metin=?, bulgular=? WHERE id=? AND durum='onay_bekliyor'",
                    (metin, metin, json.dumps(bulgular, ensure_ascii=False), x["id"]))
        return True


# --- Gönderme ------------------------------------------------------------------

def canli_gonderim_eksikleri() -> list[str]:
    """Gerçek gönderime (DENEME_MODU=0) geçmeden tamamlanması gerekenler. Biri eksikse hiçbir mail gitmez."""
    eksik = []
    if not (AYAR.firma_mersis or AYAR.firma_vergi) or not AYAR.firma_adres:
        eksik.append(".env içinde FIRMA_MERSIS (ya da FIRMA_VERGI) ve FIRMA_ADRES yazılmalı (ticari ileti alt bilgisi)")
    with vt.baglanti() as con:
        if vt.deneme_kaydi_sayisi(con):
            eksik.append("Deneme modunda 'gönderilmiş gibi' kaydedilenler sıfırlanmadı (Özet → Deneme kayıtlarını sıfırla)")
    return eksik


def taslak_gonder(taslak_id: int, konu: str | None = None, metin: str | None = None,
                  onaylanan_bulgular: list[str] | None = None, onaylayan: str = "panel",
                  kime_yeni: str | None = None) -> str:
    """Onaylanan taslağı gönderir. Metin her durumda önce kaydedilir: gönderilemezse taslak düzenlenmiş haliyle
    listede kalır. Mailin gidip gitmediği belli değilse 'belirsiz' olur ve siz bakmadan yeniden gönderilemez."""
    onaylanan = set(onaylanan_bulgular or [])
    if not AYAR.deneme_modu:
        eksik = canli_gonderim_eksikleri()
        if eksik:
            return "Gönderilmedi. Gerçek gönderim için önce şunlar tamamlanmalı: " + "; ".join(eksik)
    with vt.baglanti() as con:
        t = con.execute("SELECT * FROM taslak WHERE id=?", (taslak_id,)).fetchone()
        if not t or t["durum"] not in ("onay_bekliyor", "hata"):
            return "Bu taslak zaten işleniyor veya gönderildi."
        if metin is not None and not metin.strip():
            return "Gönderilmedi: mail metni boş."
        konu, metin = konu or t["konu"], metin or t["metin"]
        kime = t["kime"]
        if not _EPOSTA_KALIBI.fullmatch(kime or ""):      # adres okunamamıştı; panelden yazılabilir
            yazilan = (kime_yeni or "").strip().lower()
            if not _EPOSTA_KALIBI.fullmatch(yazilan):
                _metni_sakla(con, taslak_id, konu, metin)
                return "Gönderilmedi: Alıcı adresi yok. Müşterinin mail adresini yazın."
            kime = yazilan
            con.execute("UPDATE taslak SET kime=? WHERE id=?", (kime, taslak_id))
            t = dict(t) | {"kime": kime}
        tanitim = t["tur"] in SOGUK_TURLER
        musteri = con.execute("SELECT * FROM musteri WHERE id=?", (t["musteri_id"],)).fetchone() if t["musteri_id"] else None

        # Son metni yeniden denetle (insan düzenlemesi de kontrol edilir)
        bulgular = denetle(con, f"{konu}\n{metin}", dict(musteri) if musteri else None, t["kime"], tanitim,
                           tur=t["tur"], hesaplanan_teklif=t["hesaplanan_teklif"] or "")
        con.execute(f"UPDATE taslak SET konu=?, metin=?, bulgular=? WHERE id=? AND durum IN {vt.LISTEDE}",
                    (konu, metin, json.dumps(bulgular, ensure_ascii=False), taslak_id))
        con.commit()
        gorulmeyen = [b for b in bulgular if bulgu_anahtari(b) not in onaylanan]
        if gorulmeyen:
            return ("Gönderilmedi: güvenlik kontrolünde onaylanmamış bulgu var: "
                    + "; ".join(f"{b['aciklama']} ({b['parca']})" for b in gorulmeyen))

        if tanitim:
            if not AYAR.deneme_modu and not AYAR.cikis_url_kok.startswith("https://"):
                return ("Tanıtım maili gönderilmedi: tek tık listeden çıkma bağlantısı için .env'de "
                        "CIKIS_URL_KOK (https://panel.hijyenlab.com/cik) yazılmalı.")
            if vt.kara_listede_mi(con, t["kime"]):
                con.execute("UPDATE taslak SET durum='reddedildi', hata='kara listede' WHERE id=?", (taslak_id,))
                return "Bu adres listeden çıkmış, gönderilmedi."
            if vt.mail_istemiyor_mu(con, t["kime"], t["musteri_id"]):
                return "Gönderilmedi: bu kişi listeden çıkmak istemiş olabilir. Önce Gelen mailler sayfasında isteğine bakın."
            if AYAR.gonderim_penceresi and not eposta.gonderim_penceresinde_mi():
                return "Tanıtım mailleri yalnız hafta içi 09:30–11:30 ve 14:00–16:30 arasında, resmi tatiller dışında gönderilir."
            if vt.bugun_giden_tanitim_sayisi(con) >= AYAR.gunluk_tanitim_limiti:
                return f"Günlük tanıtım limiti ({AYAR.gunluk_tanitim_limiti}) doldu. Yarın tekrar deneyin."
            if vt.alan_adina_bugun_giden(con, t["kime"]) >= AYAR.alan_adi_gunluk_limit:
                return "Bu alan adına bugün zaten tanıtım maili gitti (aynı zincire aynı gün tek mail)."
            if eposta.mx_var_mi(t["kime"].split("@")[-1]) is False:
                con.execute("UPDATE taslak SET durum='reddedildi', hata='alan adı mail kabul etmiyor' WHERE id=?", (taslak_id,))
                vt.kara_listeye_ekle(con, t["kime"], "alan adı mail kabul etmiyor")
                return "Bu alan adı mail kabul etmiyor (mail sunucusu yok); adres kara listeye alındı."

        gercek = "" if AYAR.deneme_modu else " AND m.deneme=0"
        yanit_id = referanslar = None
        if t["gelen_mail_id"]:
            g = con.execute("SELECT message_id, referanslar, kaynak FROM mail WHERE id=?", (t["gelen_mail_id"],)).fetchone()
            if g and g["message_id"] and not g["message_id"].startswith("<yerel-") and g["kaynak"] != "site_formu":
                yanit_id, referanslar = g["message_id"], g["referanslar"]
        elif t["tur"] == "hatirlatma":
            g = con.execute("SELECT message_id FROM mail m WHERE yon='giden' AND musteri_id=?" + gercek +
                            " ORDER BY id DESC LIMIT 1", (t["musteri_id"],)).fetchone()
            yanit_id = g["message_id"] if g else None
        elif t["tur"] == "teklif_takip" and t["teklif_id"]:
            g = con.execute("SELECT m.message_id FROM taslak x JOIN mail m ON m.yon='giden' AND m.kime=x.kime "
                            "AND m.konu=x.konu WHERE x.teklif_id=? AND x.tur='teklif' AND x.durum='gonderildi'" + gercek +
                            " ORDER BY m.id DESC LIMIT 1", (t["teklif_id"],)).fetchone()
            yanit_id = g["message_id"] if g else None

        ekler = json.loads(t["ekler"] or "[]")
        eksik = [e for e in ekler if not Path(e).exists()]
        if eksik:
            return "Gönderilmedi: ek dosya bulunamadı: " + ", ".join(Path(e).name for e in eksik)
        token = vt.cikis_tokeni(con, t["musteri_id"]) if tanitim and t["musteri_id"] else None

        msg = eposta.mail_olustur(t["kime"], konu, metin, tanitim=tanitim, yanit_id=yanit_id,
                                  referanslar=referanslar, cikis_token=token, ekler=ekler)
        # Taslağı tek adımda "gönderiliyor" yap: iki tıklama / iki sekme aynı maili iki kez gönderemez.
        # Panel gönderirken kapanırsa bu kayıt kalır; Özet'te "gitmiş olabilir" diye görünür.
        alindi = con.execute(f"UPDATE taslak SET durum='gonderiliyor', hata=NULL, mesaj_id=?, gonderme_baslangic=? "
                             f"WHERE id=? AND durum IN {vt.LISTEDE}", (msg["Message-ID"], time.time(), taslak_id)).rowcount
        con.commit()
        if alindi != 1:
            return "Bu taslak zaten işleniyor veya gönderildi."

        denetim = (taslak_id, t["profil_surumu"], json.dumps(bulgular, ensure_ascii=False),
                   json.dumps(sorted(onaylanan), ensure_ascii=False), onaylayan, t["orijinal_metin"], konu)
        try:
            eposta.gonder(msg)      # ağ işlemi: veritabanı yazma kilidi tutulmuyor
        except Exception as h:
            belirsiz = isinstance(h, eposta.BelirsizGonderim)
            con.execute("UPDATE taslak SET durum=?, hata=? WHERE id=?",
                        ("belirsiz" if belirsiz else "hata", _hata_metni(h), taslak_id))
            con.execute("INSERT INTO denetim (taslak_id, olay, profil_surumu, bulgular, onaylanan_bulgular, onaylayan, "
                        "ai_metni, gonderilen_konu, gonderilen_metin, deneme) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                        (denetim[0], "belirsiz" if belirsiz else "hata", *denetim[1:], str(h), int(AYAR.deneme_modu)))
            if belirsiz:
                return GITMIS_OLABILIR
            return f"Gönderilemedi: {_hata_metni(h)} Yazdığınız metin listede duruyor; 'Yeniden dene' ile tekrar gönderebilirsiniz."

        govde = msg.get_body(("plain",)).get_content()
        try:                        # önce "gönderildi" kaydı, sonra Gönderilmiş kopyası
            _gonderildi_kaydet(con, t, konu, govde, msg["Message-ID"], yanit_id, msg.get("References"), denetim)
            con.commit()
        except sqlite3.Error as h:  # ör. disk dolu: mail gitti ama yazılamadı; kayıt "gönderiliyor"da kalır
            con.rollback()
            return f"Mail GİTTİ ama panele kaydedilemedi ({h}). Yeniden göndermeyin; Özet'te 'gitmiş olabilir' diye görünecek."
        if AYAR.deneme_modu:
            return "DENEME MODU: gönderilmiş gibi kaydedildi."
    uyari = eposta.gonderilmise_kopyala_dene(msg)
    return "Gönderildi." + (f" Uyarı: {uyari}" if uyari else "")


GITMIS_OLABILIR = "Bu mail gitmiş olabilir. Yeniden göndermeden önce mail kutunuzun Gönderilmiş klasörüne bakın."
YARIM_KALDI_SN = 5 * 60      # bu kadar süredir "gönderiliyor"da duran kayıt yarım kalmıştır


def _hata_metni(h: Exception) -> str:
    """Sunucu hatasını kısa Türkçe açıklamayla verir (asıl metin parantez içinde kalır)."""
    ham = " ".join(str(h).split())[:200] or type(h).__name__
    if isinstance(h, smtplib.SMTPAuthenticationError):
        return f"Mail şifresi kabul edilmedi, .env içindeki MAIL_SIFRESI'ni kontrol edin ({ham})."
    if isinstance(h, smtplib.SMTPRecipientsRefused):
        return f"Mail sunucusu alıcı adresini kabul etmedi ({ham})."
    if isinstance(h, (smtplib.SMTPResponseException, smtplib.SMTPSenderRefused)):
        gecici = 400 <= h.smtp_code < 500
        aciklama = h.smtp_error.decode("utf-8", "replace") if isinstance(h.smtp_error, bytes) else str(h.smtp_error)
        return ("Mail sunucusu şu anda kabul etmedi, biraz sonra yeniden deneyin" if gecici
                else "Mail sunucusu bu maili kabul etmedi") + f" ({h.smtp_code} {' '.join(aciklama.split())[:150]})."
    if isinstance(h, OSError) and not isinstance(h, smtplib.SMTPException):
        return f"Mail sunucusuna bağlanılamadı ({ham})."
    return f"{ham}."


def _metni_sakla(con, taslak_id: int, konu: str | None, metin: str | None) -> bool:
    return con.execute(f"UPDATE taslak SET konu=COALESCE(NULLIF(?,''), konu), metin=COALESCE(?, metin) "
                       f"WHERE id=? AND durum IN {vt.LISTEDE}", (konu, metin, taslak_id)).rowcount == 1


def taslak_kaydet(taslak_id: int, konu: str | None, metin: str | None) -> str:
    """Yazılan metni göndermeden saklar."""
    with vt.baglanti() as con:
        t = con.execute("SELECT * FROM taslak WHERE id=?", (taslak_id,)).fetchone()
        if not t or not _metni_sakla(con, taslak_id, konu, metin):
            return "Kaydedilemedi: bu taslak artık listede değil."
        t = con.execute("SELECT * FROM taslak WHERE id=?", (taslak_id,)).fetchone()
        mus = con.execute("SELECT * FROM musteri WHERE id=?", (t["musteri_id"],)).fetchone() if t["musteri_id"] else None
        bulgular = denetle(con, f"{t['konu']}\n{t['metin']}", dict(mus) if mus else None, t["kime"],
                           t["tur"] in SOGUK_TURLER, tur=t["tur"], hesaplanan_teklif=t["hesaplanan_teklif"] or "")
        con.execute("UPDATE taslak SET bulgular=? WHERE id=?", (json.dumps(bulgular, ensure_ascii=False), taslak_id))
    return "Kaydedildi. Mail gönderilmedi."


def _gonderildi_kaydet(con, t, konu: str, govde: str, mesaj_id: str, yanit_id, referanslar, denetim: tuple) -> None:
    con.execute("UPDATE taslak SET durum='gonderildi', gonderim=?, hata=NULL WHERE id=?", (vt.simdi(), t["id"]))
    con.execute(
        "INSERT OR IGNORE INTO mail (yon, musteri_id, message_id, yanit_id, referanslar, kimden, kime, konu, metin, "
        "deneme, tarih) VALUES ('giden', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        (t["musteri_id"], mesaj_id, yanit_id, referanslar, AYAR.mail_adresi, t["kime"],
         konu, govde, int(AYAR.deneme_modu), vt.simdi()),
    )
    con.execute("INSERT INTO denetim (taslak_id, olay, profil_surumu, bulgular, onaylanan_bulgular, onaylayan, "
                "ai_metni, gonderilen_konu, gonderilen_metin, deneme) VALUES (?, 'gonderildi', ?, ?, ?, ?, ?, ?, ?, ?)",
                (*denetim, govde, int(AYAR.deneme_modu)))
    if t["gelen_mail_id"]:
        con.execute("UPDATE mail SET insan_baksin=0 WHERE id=?", (t["gelen_mail_id"],))
    if t["musteri_id"]:
        yeni = {"tanitim": "yazildi", "hatirlatma": "hatirlatildi"}.get(t["tur"])
        if yeni:
            con.execute("UPDATE musteri SET durum=?, son_temas=? WHERE id=?", (yeni, vt.simdi(), t["musteri_id"]))
        else:
            con.execute("UPDATE musteri SET son_temas=? WHERE id=?", (vt.simdi(), t["musteri_id"]))
    if t["tur"] == "teklif" and t["teklif_id"]:
        con.execute("UPDATE teklif SET durum='gonderildi', gonderim=? WHERE id=?", (vt.simdi(), t["teklif_id"]))
        if t["musteri_id"]:
            con.execute("UPDATE musteri SET durum='teklif_verildi' WHERE id=? AND durum NOT IN "
                        "('listeden_cikti','musteri_oldu')", (t["musteri_id"],))


def belirsiz_kosulu() -> str:
    """Gitmiş olabilecek mailler: bağlantısı yarıda kopanlar ve gönderirken panel kapandığı için yarım kalanlar."""
    return (f"(durum='belirsiz' OR (durum='gonderiliyor' AND COALESCE(gonderme_baslangic, 0) < "
            f"{time.time() - YARIM_KALDI_SN:.0f}))")


def belirsiz_taslak_kapat(taslak_id: int, gitmis: bool, onaylayan: str = "panel") -> str:
    """Kullanıcı Gönderilmiş klasörüne baktıktan sonra: gittiyse gönderildi sayılır, gitmediyse yeniden onaya döner."""
    with vt.baglanti() as con:
        con.execute("BEGIN IMMEDIATE")
        t = con.execute(f"SELECT * FROM taslak WHERE id=? AND {belirsiz_kosulu()}", (taslak_id,)).fetchone()
        if not t:
            return "Bu mail için yapılacak bir şey kalmamış."
        if gitmis:
            denetim = (taslak_id, t["profil_surumu"], t["bulgular"], "[]", onaylayan + ", elle: gitmiş",
                       t["orijinal_metin"], t["konu"])
            _gonderildi_kaydet(con, t, t["konu"], t["metin"], t["mesaj_id"] or f"<yerel-giden-{taslak_id}>", None, None, denetim)
            return "Gönderildi olarak işaretlendi."
        con.execute("UPDATE taslak SET durum='onay_bekliyor', hata=NULL WHERE id=?", (taslak_id,))
        return "Taslak yeniden onay listesine alındı; hazır olunca gönderebilirsiniz."


def bos_cevap_olustur(mail_id: int) -> int:
    """Hazır cevap yazılmayan mail için boş cevap taslağı: metni siz yazarsınız."""
    with vt.baglanti() as con:
        con.execute("BEGIN IMMEDIATE")
        g = con.execute("SELECT * FROM mail WHERE id=? AND yon='gelen'", (mail_id,)).fetchone()
        if not g:
            raise ValueError("Mail bulunamadı.")
        var = con.execute(f"SELECT id FROM taslak WHERE gelen_mail_id=? AND durum IN {vt.LISTEDE}", (mail_id,)).fetchone()
        if var:
            return var["id"]
        mus = con.execute("SELECT * FROM musteri WHERE id=?", (g["musteri_id"],)).fetchone() if g["musteri_id"] else None
        konu = g["konu"] or ""
        if g["kaynak"] == "site_formu":
            konu = "HijyenLab: mesajınız hakkında"
        elif not kr.sade(konu).startswith(("ynt:", "re:")):
            konu = "Ynt: " + konu
        return _taslak_kaydet(con, "cevap", g["kimden"] or "", konu, "", dict(mus) if mus else None, mail_id)


def taslak_reddet(taslak_id: int, onaylayan: str = "panel") -> None:
    with vt.baglanti() as con:
        t = con.execute("SELECT * FROM taslak WHERE id=?", (taslak_id,)).fetchone()
        if t and t["durum"] in ("onay_bekliyor", "hata"):
            con.execute("UPDATE taslak SET durum='reddedildi', hata=? WHERE id=?", (ELLE_RED, taslak_id))
            con.execute("INSERT INTO denetim (taslak_id, olay, profil_surumu, bulgular, onaylayan, ai_metni) "
                        "VALUES (?, 'reddedildi', ?, ?, ?, ?)",
                        (taslak_id, t["profil_surumu"], t["bulgular"], onaylayan, t["orijinal_metin"]))
            if t["tur"] == "tanitim" and t["musteri_id"]:
                con.execute("UPDATE musteri SET durum='atlandi' WHERE id=? AND durum='taslak_hazir'", (t["musteri_id"],))
            if t["tur"] == "teklif" and t["teklif_id"]:
                con.execute("UPDATE teklif SET durum='hazirlandi' WHERE id=? AND durum='taslakta'", (t["teklif_id"],))


ELLE_RED = "siz reddettiniz"


def son_reddedilenler(con, gun: int = 7) -> list:
    """Elle reddedilen son taslaklar ('Geri al' için)."""
    sinir = (vt.simdi_dt() - timedelta(days=gun)).strftime("%Y-%m-%d %H:%M:%S")
    return con.execute("SELECT t.id, t.tur, t.kime, t.konu, m.ad musteri_ad, MAX(d.id) sira FROM taslak t "
                       "JOIN denetim d ON d.taslak_id=t.id AND d.olay='reddedildi' LEFT JOIN musteri m ON m.id=t.musteri_id "
                       "WHERE t.durum='reddedildi' AND t.hata=? AND d.zaman>=? GROUP BY t.id ORDER BY sira DESC LIMIT 10",
                       (ELLE_RED, sinir)).fetchall()


def taslak_reddi_geri_al(taslak_id: int, onaylayan: str = "panel") -> str:
    with vt.baglanti() as con:
        t = con.execute("SELECT * FROM taslak WHERE id=? AND durum='reddedildi' AND hata=?", (taslak_id, ELLE_RED)).fetchone()
        if not t:
            return "Geri alınamadı: bu taslak artık reddedilmiş durumda değil."
        if t["tur"] == "teklif" and t["teklif_id"] and con.execute(
                "UPDATE teklif SET durum='taslakta' WHERE id=? AND durum='hazirlandi'", (t["teklif_id"],)).rowcount != 1:
            return "Geri alınamadı: bu teklif için başka bir işlem yapılmış. Teklifin sayfasına bakın."
        try:
            con.execute("UPDATE taslak SET durum='onay_bekliyor', hata=NULL WHERE id=?", (taslak_id,))
        except sqlite3.IntegrityError:
            con.rollback()
            return "Geri alınamadı: yerine yeni bir taslak hazırlanmış."
        if t["tur"] == "tanitim" and t["musteri_id"]:
            con.execute("UPDATE musteri SET durum='taslak_hazir' WHERE id=? AND durum='atlandi'", (t["musteri_id"],))
        con.execute("INSERT INTO denetim (taslak_id, olay, profil_surumu, onaylayan) VALUES (?, 'ret geri alındı', ?, ?)",
                    (taslak_id, t["profil_surumu"], onaylayan))
        return "Geri alındı; taslak yeniden onay listesinde."


def tek_tik_cikis(token: str) -> bool:
    """Tanıtım mailindeki https çıkış bağlantısı (RFC 8058). Doğru token gelirse kara listeye ekler."""
    if not token or len(token) < 16:
        return False
    with vt.baglanti() as con:
        m = con.execute("SELECT eposta FROM musteri WHERE cikis_token=?", (token,)).fetchone()
        if not m or not m["eposta"]:
            return False
        vt.kara_listeye_ekle(con, m["eposta"], "tek tık listeden çıkış")
        return True


# --- Teklifler (panelden hazırlanır; rakamlar teklif_hesapla.py'den) -------------------------

TEKLIF_KLASORU = Path(AYAR.veritabani).resolve().parent / "teklifler"
IMZA = ("Saygılarımızla,\nHakan Ayyıldız\nSatış · HijyenLab · İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.\n"
        "0 (542) 569 98 69 · https://www.hijyenlab.com/")


def _tr_tarih(gun: str) -> str:
    return datetime.strptime(gun, "%Y-%m-%d").strftime("%d.%m.%Y")


def teklif_olustur(firma: str, eposta_adresi: str, teslim_yeri: str, secenekler: list["tg.Secenek"],
                   logo_yolu: str | Path | None, kisi: str = "", koku: str = "", musteri_id: int | None = None,
                   gelen_mail_id: int | None = None, atolye_id: int | None = None,
                   isitici_adet: int | None = None, isitici_tutar: float | None = None) -> int:
    """Teklif görselini üretir ve kaydeder. Mail göndermez. Dönüş: teklif id.
    Hata olursa tg.TeklifHatasi (kullanıcıya gösterilecek açıklama) fırlatır."""
    eposta_adresi = (eposta_adresi or "").strip().lower()
    isitici = tg.isitici_hazirla(isitici_adet, isitici_tutar, [s.urun for s in secenekler])
    with vt.baglanti() as con:
        for _ in range(5):   # aynı anda iki teklif aynı numarayı almasın: numara önce ayrılır
            no = vt.yeni_teklif_no(con)
            try:
                tid = con.execute("INSERT INTO teklif (teklif_no, firma, secenekler, satirlar, tarih, gecerlilik, durum) "
                                  "VALUES (?, '', '[]', '[]', '', '', 'olusturuluyor')", (no,)).lastrowid
                con.commit()
                break
            except sqlite3.IntegrityError:
                con.rollback()
        else:
            raise tg.TeklifHatasi("Teklif numarası alınamadı, tekrar deneyin.")
        dizin = TEKLIF_KLASORU / no
        try:
            sonuc = tg.olustur(no, firma, teslim_yeri, secenekler, Path(logo_yolu) if logo_yolu else None, dizin,
                               alt_baslik=" · ".join(x for x in (kisi.strip(), teslim_yeri.strip()) if x), koku=koku,
                               isitici=isitici)
        except Exception:
            con.execute("DELETE FROM teklif WHERE id=?", (tid,))
            con.commit()
            raise
        bugun = vt.simdi_dt().date()
        if not musteri_id and eposta_adresi:
            r = con.execute("SELECT id FROM musteri WHERE eposta=?", (eposta_adresi,)).fetchone()
            musteri_id = r["id"] if r else vt.musteri_ekle(con, ad=firma.strip(), eposta=eposta_adresi,
                                                           ilce=teslim_yeri, kaynak="teklif")
        con.execute(
            "UPDATE teklif SET musteri_id=?, gelen_mail_id=?, firma=?, kisi=?, eposta=?, teslim_yeri=?, koku=?, "
            "secenekler=?, satirlar=?, genel_toplam=?, gorsel=?, tarih=?, gecerlilik=?, logo_yolu=?, atolye_id=?, isitici=?, "
            "durum='hazirlandi' WHERE id=?",
            (musteri_id, gelen_mail_id, firma.strip(), kisi.strip(), eposta_adresi, teslim_yeri.strip(),
             koku.strip(), json.dumps([s.__dict__ for s in secenekler], ensure_ascii=False),
             json.dumps(sonuc["satirlar"], ensure_ascii=False), sonuc["genel_toplam"], str(sonuc["jpg"]),
             bugun.isoformat(), tg.gecerlilik_tarihi(bugun).isoformat(), str(logo_yolu) if logo_yolu else None,
             atolye_id, json.dumps(isitici) if isitici else None, tid),
        )
        if musteri_id:
            con.execute("UPDATE musteri SET durum='ilgileniyor', son_temas=? WHERE id=? "
                        "AND durum NOT IN ('listeden_cikti')", (vt.simdi(), musteri_id))
        return tid


def teklif_yenile(teklif_id: int) -> int:
    """Süresi dolan teklifin aynısını bugünkü fiyat listesiyle yeniden hazırlar. Mail göndermez. Dönüş: yeni teklif id."""
    with vt.baglanti() as con:
        t = con.execute("SELECT * FROM teklif WHERE id=?", (teklif_id,)).fetchone()
    if not t:
        raise tg.TeklifHatasi("Teklif bulunamadı.")
    alanlar = tg.Secenek.__dataclass_fields__
    secenekler = [tg.Secenek(**{k: v for k, v in s.items() if k in alanlar}) for s in json.loads(t["secenekler"])]
    isitici = json.loads(t["isitici"] or "null") or {}      # eski kurla hesaplanan TL yenilenmez: dolar fiyatı yazılır
    logo = None
    if not all(s.baskisiz for s in secenekler):
        adaylar = [t["logo_yolu"], *sorted((TEKLIF_KLASORU / t["teklif_no"]).glob("logo[0-9].png"))]
        logo = next((x for x in adaylar if x and Path(x).exists()), None)
        if not logo:
            raise tg.TeklifHatasi("Eski teklifin logo dosyası bulunamadı; 'Yeni teklif' ile logoyu yükleyerek hazırlayın.")
    return teklif_olustur(t["firma"], t["eposta"] or "", t["teslim_yeri"] or "", secenekler, logo, kisi=t["kisi"] or "",
                          koku=kr.koku_yazimi(t["koku"]), musteri_id=t["musteri_id"], gelen_mail_id=t["gelen_mail_id"],
                          atolye_id=t["atolye_id"], isitici_adet=isitici.get("adet"))


def _hepsi_baskisiz(t) -> bool:
    s = json.loads(t["secenekler"] or "[]")
    return bool(s) and all(x.get("baskisiz") for x in s)


def atolye_tutar_farki(t, talep) -> dict | None:
    """Müşterinin Atölye'de gördüğü tutar ile teklifin farkı. Yalnız bilgi: teklif hep panelin fiyat listesinden hesaplanır."""
    n = kr.atolye_notu(talep["notlar"] or "")
    satirlar = json.loads(t["satirlar"])
    if n["tutar"] is None or not satirlar:
        return None
    toplam = [s["toplam"] - s.get("isitici", 0) - (0 if n["klise_dahil"] else s["klise"]) for s in satirlar]
    en_yakin = min(toplam, key=lambda x: abs(x - n["tutar"]))
    return {"gorulen": n["tutar_metni"], "bizim": en_yakin, "fark": round(en_yakin - n["tutar"], 2),
            "klise_dahil": n["klise_dahil"]}


def teklif_konusu(t) -> str:
    return f"{t['firma']} için {'' if _hepsi_baskisiz(t) else 'logolu '}ürün teklifiniz ({t['teklif_no']})"


def teklif_mail_metni(t) -> tuple[str, str]:
    """Teklif maili: rakam içermez (rakamlar ekteki görselde, kodla hesaplanmış olarak durur)."""
    hitap = f"Merhaba {t['kisi']}," if t["kisi"] else "Merhaba,"
    baskisiz = _hepsi_baskisiz(t)
    metin = (f"{hitap}\n\n"
             + ("Baskısız ürün için fiyat teklifimiz ekte.\n\n" if baskisiz else
                "Logonuzla hazırladığımız ürün görseli ve fiyat teklifi ekte; paketin masanızda nasıl duracağını "
                "görselde görebilirsiniz.\n\n")
             + f"Teklifimiz {_tr_tarih(t['gecerlilik'])} tarihine kadar geçerlidir. Onaylamak ya da adet"
             + (" veya ürünü değiştirmek için bu maile yanıt vermeniz yeterli.\n\n" if baskisiz else
                ", zemin rengi veya ürünü değiştirmek için bu maile yanıt vermeniz yeterli; isteğinize göre yeni "
                "görseli hazırlarız.\n\n") +
             "Kumaşı elinizde görmek isterseniz ücretsiz numune de gönderelim, kargo bizden.\n\n" + IMZA)
    return teklif_konusu(t), metin


def teklif_taslagi_olustur(teklif_id: int) -> int:
    """Teklif mailini (görsel ekli) onay bekleyenlere koyar. Gönderim yine panelden onayla yapılır."""
    with vt.baglanti() as con:
        t = con.execute("SELECT * FROM teklif WHERE id=?", (teklif_id,)).fetchone()
        if not t:
            raise tg.TeklifHatasi("Teklif bulunamadı.")
        if not t["eposta"]:
            raise tg.TeklifHatasi("Bu teklifte e-posta adresi yok; görseli indirip elden ya da başka yolla iletebilirsiniz.")
        if t["durum"] not in ("hazirlandi",):
            raise tg.TeklifHatasi("Bu teklifin maili zaten hazırlanmış veya gönderilmiş.")
        if vt.kara_listede_mi(con, t["eposta"]):
            raise tg.TeklifHatasi("Bu adres listeden çıkmış; mail hazırlanmadı.")
        konu, metin = teklif_mail_metni(t)
        mus = con.execute("SELECT * FROM musteri WHERE id=?", (t["musteri_id"],)).fetchone() if t["musteri_id"] else None
        tid = _taslak_kaydet(con, "teklif", t["eposta"], konu, metin, dict(mus) if mus else None,
                             t["gelen_mail_id"], ekler=[t["gorsel"]], teklif_id=teklif_id)
        con.execute("UPDATE teklif SET durum='taslakta' WHERE id=?", (teklif_id,))
        return tid


def teklif_takip_metni(t) -> tuple[str, str]:
    hitap = f"Merhaba {t['kisi']}," if t["kisi"] else "Merhaba,"
    gonderim = _tr_tarih((t["gonderim"] or t["tarih"])[:10])
    if _hepsi_baskisiz(t):
        oneri = ("aynı ürünü logonuzla görmek ister misiniz? Logonuzu bu maile yanıt olarak göndermeniz yeterli; "
                 "görseli ücretsiz hazırlayıp gönderelim.\n\n")
    else:
        oneri = ("aynı logoyla, farklı bir zemin rengiyle ikinci bir görsel hazırlayıp göndermemizi ister misiniz? İki "
                 "seçeneği yan yana görmek karar vermeyi kolaylaştırır; \"Evet\" yazmanız yeterli.\n\n")
    metin = (f"{hitap}\n\n"
             f"{gonderim} tarihinde gönderdiğimiz {t['teklif_no']} numaralı teklif için bir öneri: " + oneri +
             f"Teklifimiz {_tr_tarih(t['gecerlilik'])} tarihine kadar geçerli. Kumaşı elinizde görmek isterseniz "
             "numune de ücretsiz, kargo bizden.\n\n"
             + IMZA)
    return "Ynt: " + teklif_konusu(t), metin


def teklif_takip_taslaklari_olustur(gun: int | None = None, ilerleme=print) -> int:
    """Teklif gönderildikten `gun` (varsayılan TEKLIF_TAKIP_GUN=10) gün sonra cevap yoksa takip taslağı yazar."""
    with vt.is_kilidi("teklif_takip"):
        return _teklif_takip(gun or AYAR.teklif_takip_gun, ilerleme)


def _teklif_takip(gun: int, ilerleme) -> int:
    olusan = 0
    with vt.baglanti() as con:
        vt.suresi_dolan_teklifleri_isaretle(con)
        for t in vt.takip_bekleyen_teklifler(con, gun):
            if not t["eposta"] or vt.kara_listede_mi(con, t["eposta"]):
                continue
            konu, metin = teklif_takip_metni(t)
            mus = con.execute("SELECT * FROM musteri WHERE id=?", (t["musteri_id"],)).fetchone() if t["musteri_id"] else None
            try:
                _taslak_kaydet(con, "teklif_takip", t["eposta"], konu, metin, dict(mus) if mus else None,
                               teklif_id=t["id"])
            except sqlite3.IntegrityError:
                continue
            con.commit()
            olusan += 1
            ilerleme(f"  Teklif takibi hazır: {t['firma']} ({t['teklif_no']})")
    return olusan


def teklif_durumu(teklif_id: int, durum: str) -> None:
    if durum not in ("kabul", "ret", "gonderildi", "cevap_geldi"):
        raise ValueError(durum)
    with vt.baglanti() as con:
        if durum == "gonderildi":   # elden / başka yolla gönderildi: takip bu andan sayılır
            con.execute("UPDATE teklif SET durum='gonderildi', gonderim=COALESCE(gonderim, ?) WHERE id=? "
                        "AND durum IN ('hazirlandi','taslakta')", (vt.simdi(), teklif_id))
            con.execute("UPDATE taslak SET durum='reddedildi', hata='teklif başka yoldan gönderildi' "
                        f"WHERE teklif_id=? AND tur='teklif' AND durum IN {vt.LISTEDE}", (teklif_id,))
            return
        t = con.execute("SELECT * FROM teklif WHERE id=?", (teklif_id,)).fetchone()
        if not t or t["durum"] == durum:
            return
        # 'Durumu düzelt' için dönülecek yer: kabul -> ret gibi geçişlerde ilk durum korunur
        onceki = t["onceki_durum"] if t["durum"] in ("kabul", "ret") else t["durum"]
        con.execute("UPDATE teklif SET durum=?, onceki_durum=? WHERE id=?", (durum, onceki, teklif_id))
        if durum in ("kabul", "ret"):
            con.execute(f"UPDATE taslak SET durum='reddedildi', hata=? WHERE teklif_id=? AND tur='teklif_takip' "
                        f"AND durum IN {vt.LISTEDE}", (f"teklif {durum}", teklif_id))
            if t["musteri_id"]:
                con.execute("UPDATE musteri SET durum=? WHERE id=? AND durum!='listeden_cikti'",
                            ("musteri_oldu" if durum == "kabul" else "olumsuz", t["musteri_id"]))


def teklif_durumunu_duzelt(teklif_id: int) -> str:
    """Yanlış basılan 'Kabul edildi' / 'Reddedildi'yi geri alır."""
    with vt.baglanti() as con:
        t = con.execute("SELECT * FROM teklif WHERE id=?", (teklif_id,)).fetchone()
        if not t or t["durum"] not in ("kabul", "ret"):
            return "Düzeltilecek bir durum yok."
        eski = t["onceki_durum"] or ("gonderildi" if t["gonderim"] else "hazirlandi")
        if eski == "taslakta" and not con.execute(f"SELECT 1 FROM taslak WHERE teklif_id=? AND tur='teklif' AND durum IN "
                                                  f"{vt.LISTEDE}", (teklif_id,)).fetchone():
            eski = "gonderildi" if t["gonderim"] else "hazirlandi"
        con.execute("UPDATE teklif SET durum=?, onceki_durum=NULL WHERE id=?", (eski, teklif_id))
        baska_kabul = con.execute("SELECT 1 FROM teklif WHERE musteri_id=? AND durum='kabul'", (t["musteri_id"],)).fetchone()
        if t["musteri_id"] and not baska_kabul:
            con.execute("UPDATE musteri SET durum=? WHERE id=? AND durum IN ('musteri_oldu','olumsuz')",
                        ("teklif_verildi" if t["gonderim"] else "ilgileniyor", t["musteri_id"]))
        vt.suresi_dolan_teklifleri_isaretle(con)
        return "Düzeltildi: teklif önceki durumuna döndü."

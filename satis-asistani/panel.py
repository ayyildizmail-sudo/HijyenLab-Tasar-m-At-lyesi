"""Onay paneli. Hosting'de: https://panel.hijyenlab.com (PANEL_HTTPS=1); yerelde: http://127.0.0.1:5000

Güvenlik: şifreyle giriş (en az 16 karakter), kalıcı hatalı giriş engeli (IP başına ve toplam), 30 dk hareketsizlikte ve en geç 8 saatte
oturum kapanır, HTTPS'e yönlendirme, arama motorlarına kapalı (robots.txt + noindex), güvenlik başlıkları.
/cik (listeden çıkış) ve /robots.txt şifresizdir. /atolye/talep yalnız ATOLYE_ANAHTARI yazılıysa
vardır ve yalnız o anahtarla imzalı istek kabul eder (atolye_kapisi.py); logo dosyaları için /atolye/dosya da öyle."""
import json
import os
import re
import secrets
import tempfile
import threading
import time
from functools import wraps
from pathlib import Path

from flask import Flask, abort, flash, redirect, render_template, request, send_file, session, url_for
from itsdangerous import BadSignature, URLSafeTimedSerializer

import atolye_dosya as ad_
import atolye_kapisi
import iletisim_metinleri as im
import islemler
import kurallar
import musteri_bul
import teklif_gorseli as tg
import veritabani as vt
import yedek
from ayarlar import fiyatlar
from ayarlar import AYAR

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 20 * 1024 * 1024   # yüklemeler en fazla 20 MB


def _gizli_anahtar() -> str:
    """Oturum anahtarı dosyada saklanır: panel yeniden başlayınca herkesin oturumu düşmesin."""
    yol = Path(AYAR.veritabani).resolve().parent / ".panel_anahtari"
    try:
        if yol.exists():
            return yol.read_text().strip()
        anahtar = secrets.token_hex(32)
        yol.write_text(anahtar)
        os.chmod(yol, 0o600)
        return anahtar
    except OSError:
        return secrets.token_hex(32)


app.secret_key = _gizli_anahtar()
if os.getenv("PANEL_HTTPS") == "1":   # panel internette (ör. https://panel.hijyenlab.com) yayındaysa
    from werkzeug.middleware.proxy_fix import ProxyFix
    # Ziyaretçinin IP'si yalnız ayarda belirtilen vekilden alınır: başlığı herkes yazabilir ve giriş engelini aşabilirdi.
    app.wsgi_app = ProxyFix(app.wsgi_app, x_for=AYAR.guvenilen_vekil, x_proto=1, x_host=AYAR.guvenilen_vekil)
    app.config.update(SESSION_COOKIE_SECURE=True)
OTURUM_EN_COK_SN = 8 * 3600     # girişten en geç bu kadar sonra oturum kapanır
app.config.update(SESSION_COOKIE_HTTPONLY=True, SESSION_COOKIE_SAMESITE="Lax",
                  PERMANENT_SESSION_LIFETIME=OTURUM_EN_COK_SN)
HTTPS = os.getenv("PANEL_HTTPS") == "1"
HAREKETSIZ_SN = 30 * 60          # bu kadar işlem yapılmazsa oturum kapanır
SIFRESIZ_SAYFALAR = ("giris", "cik", "robots", "static", "atolye_talep", "atolye_dosya_al")
VARSAYILAN_SIFRELER = {"", "degistirin"}
EN_AZ_SIFRE = 16                 # bundan kısa PANEL_SIFRESI ile panel açılmaz
CIHAZ_CEREZI = "tanidik"         # daha önce girilmiş tarayıcı: başkalarının denemeleri onu kilitlemez
CIHAZ_SURESI = 180 * 24 * 3600


def sifre_sorunu() -> str:
    """PANEL_SIFRESI kullanılamıyorsa açıklaması."""
    if AYAR.panel_sifresi in VARSAYILAN_SIFRELER:
        return (".env içinde PANEL_SIFRESI boş veya varsayılan ('degistirin'). Kendi şifrenizi yazıp paneli yeniden başlatın.")
    if len(AYAR.panel_sifresi) < EN_AZ_SIFRE:
        return (f".env içindeki PANEL_SIFRESI çok kısa: en az {EN_AZ_SIFRE} karakter olmalı. Uzatıp paneli yeniden başlatın.")
    return ""


def _cihaz_imzasi() -> URLSafeTimedSerializer:
    return URLSafeTimedSerializer(app.secret_key, salt="tanidik-cihaz")


def _giris_kimligi() -> str:
    """Hatalı deneme sayacının anahtarı: tanınan cihaz ya da IP."""
    try:
        return vt.CIHAZ + _cihaz_imzasi().loads(request.cookies.get(CIHAZ_CEREZI, ""), max_age=CIHAZ_SURESI)
    except BadSignature:
        return request.remote_addr or "?"

# --- Arka plan işi (müşteri bulma, gelen kutusu vb. uzun sürebilir) -------------
IS = {"calisiyor": False, "ad": "", "kayit": []}
_kilit = threading.Lock()


def arka_planda(ad: str, fonk, *args):
    with _kilit:
        if IS["calisiyor"]:
            return False
        IS.update(calisiyor=True, ad=ad, kayit=[f"Başladı: {ad}"])

    def calis():
        try:
            sonuc = fonk(*args, ilerleme=lambda s: IS["kayit"].append(s))
            IS["kayit"].append(f"Bitti. Sonuç: {sonuc}")
        except vt.IsMesgul as h:
            IS["kayit"].append(str(h))
        except Exception as h:
            IS["kayit"].append(f"HATA: {h}")
        finally:
            IS["calisiyor"] = False

    threading.Thread(target=calis, daemon=True).start()
    return True


# --- Giriş ve güvenlik ------------------------------------------------------------

def giris_gerekli(f):
    @wraps(f)
    def sarici(*a, **k):
        if not session.get("giris"):
            return redirect(url_for("giris"))
        return f(*a, **k)
    return sarici


@app.before_request
def https_yonlendir():
    """Hosting'de HTTP ile gelen her istek HTTPS'e yönlenir (308: POST da korunur)."""
    if HTTPS and not request.is_secure and os.getenv("HTTPS_YONLENDIRME", "1") != "0":
        return redirect(request.url.replace("http://", "https://", 1), code=308)


@app.before_request
def oturum_suresi():
    """30 dk hareketsizlikte veya girişten 8 saat sonra oturum kapanır."""
    if not session.get("giris"):
        return None
    simdi = time.time()
    if simdi - session.get("son_islem", 0) > HAREKETSIZ_SN or simdi - session.get("giris_zamani", 0) > OTURUM_EN_COK_SN:
        session.clear()
        if request.endpoint in SIFRESIZ_SAYFALAR:
            return None
        flash("Oturum süresi doldu, lütfen yeniden giriş yapın.")
        return redirect(url_for("giris"))
    session["son_islem"] = simdi
    return None


@app.after_request
def guvenlik_basliklari(yanit):
    yanit.headers["X-Robots-Tag"] = "noindex, nofollow, noarchive"
    yanit.headers["X-Content-Type-Options"] = "nosniff"
    yanit.headers["X-Frame-Options"] = "DENY"
    yanit.headers["Content-Security-Policy"] = "frame-ancestors 'none'"
    yanit.headers["Referrer-Policy"] = "same-origin"
    if HTTPS:
        yanit.headers["Strict-Transport-Security"] = "max-age=31536000"
    if session.get("giris"):
        yanit.headers["Cache-Control"] = "no-store"      # çıkıştan sonra geri tuşuyla müşteri bilgisi görünmesin
    return yanit


@app.route("/robots.txt")
def robots():
    return app.response_class("User-agent: *\nDisallow: /\n", mimetype="text/plain")


@app.before_request
def csrf_kontrol():
    if request.endpoint in ("atolye_talep", "atolye_dosya_al"):      # oturum/çerez yok; imzayla korunur
        return None
    session.setdefault("csrf", secrets.token_hex(16))
    if request.method == "POST" and request.endpoint not in ("giris", "cik", "robots"):
        if request.form.get("csrf") != session["csrf"]:
            # Sayfa eski bir oturumdan kalmış: hiçbir şey yapılmaz, ne yapılacağı anlatılır
            return render_template("eski_sayfa.html"), 400


@app.post("/atolye/talep")
def atolye_talep():
    """Atölye'den imzalı talep. Hiçbir şey göndermez; müşteri kaydı ve onay bekleyen cevap taslağı hazırlar."""
    simdi = time.time()
    h = request.headers
    try:
        t = atolye_kapisi.dogrula(AYAR.atolye_anahtari, h.get("X-Atolye-Zaman", ""), h.get("X-Atolye-Nonce", ""),
                                  h.get("X-Atolye-Imza", ""), request.get_data(cache=False), simdi)
    except atolye_kapisi.Red as r:
        if r.kod == 404:
            abort(404)
        return app.response_class("", status=r.kod)
    with vt.baglanti() as con:
        if not vt.atolye_nonce_kullan(con, h["X-Atolye-Nonce"], simdi, atolye_kapisi.ZAMAN_PENCERESI_SN):
            return app.response_class("", status=409)
        # Cevabımız Atölye'ye ulaşmadıysa aynı talep yeniden gelir: ikinci kayıt açılmaz
        tid = vt.atolye_talep_bul(con, t) or vt.atolye_talep_ekle(con, t)
    try:                    # talep artık kayıtlı; buradaki hata onu kaybettirmez, panelde "siz bakın" diye durur
        islemler.atolye_talebini_isle(tid)
    except Exception:
        app.logger.exception("Atölye talebi %s işlenemedi", tid)
    return {"tamam": True, "no": tid}


@app.post("/atolye/dosya")
def atolye_dosya_al():
    """Talebin logo dosyası (ham gövde, imzalı). Alınamazsa talep etkilenmez; Atölye koda göre yeniden dener."""
    simdi = time.time()
    try:
        d = ad_.basliklari_denetle(AYAR.atolye_anahtari, request.headers, request.content_length, simdi)
        veri = request.get_data(cache=False)
        with vt.baglanti() as con:
            if not vt.atolye_nonce_kullan(con, d["nonce"], simdi, atolye_kapisi.ZAMAN_PENCERESI_SN):
                raise atolye_kapisi.Red(409, "istek tekrar")
        kod, tid = ad_.kaydet(d, veri)
    except atolye_kapisi.Red as r:
        if r.kod == 404:
            abort(404)
        return {"tamam": False, "hata": str(r)}, r.kod
    try:                    # dosya artık kayıtlı; taslak değiştirilemezse dosya yine talebin yanında durur
        islemler.atolye_logosu_geldi(tid)
    except Exception:
        app.logger.exception("Atölye talebi %s: logo taslağa yazılamadı", tid)
    return {"tamam": True}, kod


@app.route("/atolye/dosya/<int:did>")
@giris_gerekli
def atolye_dosya_indir(did):
    with vt.baglanti() as con:
        r = con.execute("SELECT * FROM atolye_dosya WHERE id=?", (did,)).fetchone()
    yol = ad_.KLASOR / r["dosya"] if r else None
    if not yol or not yol.exists():
        abort(404)
    if request.args.get("goster") == "1" and yol.suffix in ad_.RESIMLER:
        return send_file(yol)
    # SVG/EPS/PDF tarayıcıda açılmaz, yalnız iner
    return send_file(yol, as_attachment=True, download_name=ad_.indirme_adi(dict(r)), mimetype="application/octet-stream")


@app.route("/atolye")
@giris_gerekli
def atolye_talepleri():
    with vt.baglanti() as con:
        talepler = con.execute("SELECT a.*, x.durum taslak_durum, m.telefonla_gorusuldu, m.nereden FROM atolye_talep a "
                               "LEFT JOIN taslak x ON x.id=a.taslak_id LEFT JOIN musteri m ON m.id=a.musteri_id "
                               "ORDER BY a.bakildi, a.id DESC LIMIT 200").fetchall()
        dosyalar, doluluk = ad_.listele(con), ad_.doluluk(con)
    talepler = [dict(t) | {"yurt_disi": kurallar.yurt_disi_bilgisi(t) if kurallar.yurt_disi_mi(t["notlar"]) else None}
                | {"dosyalar": dosyalar.get(t["id"], [])} for t in talepler]
    return render_template("atolye.html", talepler=talepler, doluluk=doluluk, tl=islemler.th.tl)


@app.post("/atolye/<int:tid>/bakildi")
@giris_gerekli
def atolye_bakildi(tid):
    with vt.baglanti() as con:
        con.execute("UPDATE atolye_talep SET bakildi=1 WHERE id=?", (tid,))
        if request.form.get("telefon") == "1":       # telefonda anlaşılan müşteri 1 yıl sonra silinmez
            con.execute("UPDATE musteri SET telefonla_gorusuldu=1, son_temas=? WHERE id=(SELECT musteri_id FROM atolye_talep "
                        "WHERE id=?)", (vt.simdi(), tid))
            flash("Telefonla görüşüldü olarak işaretlendi; bu müşteri 1 yıl sonra silinmez.")
    return redirect(url_for("atolye_talepleri"))


@app.context_processor
def ortak():
    return {"csrf": session.get("csrf", ""), "deneme": AYAR.deneme_modu, "is_": IS, "neredenler": vt.NEREDEN}


@app.route("/giris", methods=["GET", "POST"])
def giris():
    if sifre_sorunu():
        flash(sifre_sorunu())
        return render_template("giris.html")
    if request.method == "POST":
        simdi = time.time()
        kim = _giris_kimligi()
        with vt.baglanti() as con:
            con.execute("BEGIN IMMEDIATE")       # aynı anda gelen denemeler sırayla sayılsın
            if vt.giris_engelli_mi(con, kim, simdi):
                flash("Çok sayıda hatalı deneme. 15 dakika sonra tekrar deneyin.")
                return render_template("giris.html"), 429
            if secrets.compare_digest(request.form.get("sifre", "").encode("utf-8", "replace"),
                                      AYAR.panel_sifresi.encode("utf-8")):
                vt.giris_denemelerini_sil(con, kim)
                session.clear()                      # oturum sabitleme saldırısına karşı yeni oturum
                session.permanent = True
                session["csrf"] = secrets.token_hex(16)
                session["giris"] = True
                session["giris_zamani"] = session["son_islem"] = simdi
                yanit = redirect(url_for("ozet"))
                cihaz = kim.removeprefix(vt.CIHAZ) if kim.startswith(vt.CIHAZ) else secrets.token_hex(12)
                yanit.set_cookie(CIHAZ_CEREZI, _cihaz_imzasi().dumps(cihaz), max_age=CIHAZ_SURESI, httponly=True,
                                 samesite="Lax", secure=HTTPS, path=url_for("giris"))
                return yanit
            vt.hatali_giris_kaydet(con, kim, simdi)
        flash("Şifre yanlış.")
    return render_template("giris.html")


# --- Sayfalar --------------------------------------------------------------------

# İnsan bakması gereken ve cevap taslağı olmayan mailler (taslağı olan zaten onay listesinde görünür)
BAKILACAK = ("g.yon='gelen' AND g.insan_baksin=1 AND g.cikis_incele=0 AND g.kategori!='islenemedi' "
             f"AND NOT EXISTS (SELECT 1 FROM taslak x WHERE x.gelen_mail_id=g.id AND x.durum IN {vt.LISTEDE})")


@app.route("/")
@giris_gerekli
def ozet():
    with vt.baglanti() as con:
        durumlar = con.execute("SELECT durum, COUNT(*) n FROM musteri GROUP BY durum ORDER BY n DESC").fetchall()
        bekleyen = con.execute(f"SELECT tur, COUNT(*) n FROM taslak WHERE durum IN {vt.LISTEDE} GROUP BY tur").fetchall()
        bugun = vt.bugun_giden_tanitim_sayisi(con)
        epostali = con.execute(f"SELECT COUNT(*) FROM musteri WHERE {islemler.TANITIM_ADAYI}").fetchone()[0]
        cikis = con.execute("SELECT COUNT(*) FROM mail WHERE cikis_incele=1").fetchone()[0]
        islenemeyen = con.execute("SELECT COUNT(*) FROM mail WHERE kategori='islenemedi' AND insan_baksin=1").fetchone()[0]
        bakilacak = con.execute("SELECT COUNT(*) FROM mail g WHERE " + BAKILACAK).fetchone()[0]
        gonderilemeyen = con.execute("SELECT COUNT(*) FROM taslak WHERE durum='hata'").fetchone()[0]
        belirsiz = con.execute("SELECT COUNT(*) FROM taslak WHERE " + islemler.belirsiz_kosulu()).fetchone()[0]
        denemede_kalan = vt.denemede_kalan_cevaplar(con)
        mail_kontrol = islemler.mail_kontrol_durumu(con)
        deneme_kayit = vt.deneme_kaydi_sayisi(con)
        tanitim_sec = islemler.tanitim_secenekleri(con)
        atolye_bekleyen = con.execute("SELECT COUNT(*) FROM atolye_talep WHERE bakildi=0").fetchone()[0]
    eksikler = [] if AYAR.deneme_modu else islemler.canli_gonderim_eksikleri()
    import dis_yedek
    dis = dis_yedek.son_durum()
    return render_template("ozet.html", durumlar=durumlar, bekleyen=bekleyen, bugun=bugun,
                           limit=AYAR.gunluk_tanitim_limiti, epostali=epostali, turler=musteri_bul.TURLER,
                           yedekler=yedek.yedekleri_listele()[:5], logo_yedekleri=yedek.logo_yedekleri(), cikis=cikis, islenemeyen=islenemeyen,
                           deneme_kayit=deneme_kayit, eksikler=eksikler, dis=dis,
                           atolye_bekleyen=atolye_bekleyen, tanitim_sec=tanitim_sec, bakilacak=bakilacak,
                           gonderilemeyen=gonderilemeyen, belirsiz=belirsiz, denemede_kalan=denemede_kalan,
                           mail_kontrol=mail_kontrol)


@app.post("/deneme-sifirla")
@giris_gerekli
def deneme_sifirla():
    with vt.baglanti() as con:
        n = vt.deneme_kayitlarini_sifirla(con)
        kalan = len(vt.denemede_kalan_cevaplar(con))
    flash(f"Deneme kayıtları sıfırlandı. {n} işletme yeniden 'yeni' oldu; ilk tanıtım maili gerçekten gidecek.")
    if kalan:
        flash(f"Denemede onayladığınız {kalan} cevap müşterilere gerçekte gitmemişti; hepsi yeniden onay listesinde. "
              "Hiçbiri kendiliğinden gönderilmez.")
    return redirect(url_for("ozet"))


@app.post("/is/<ad>")
@giris_gerekli
def is_baslat(ad):
    f = request.form
    if ad == "gelen":
        ok = arka_planda("Gelen kutusu kontrolü", islemler.gelen_kutusunu_isle)
    elif ad == "tanitim":
        ok = arka_planda("Tanıtım taslakları", islemler.tanitim_taslaklari_olustur, int(f.get("adet", 10)),
                         f.get("bolge", ""), f.get("sektor", ""))
    elif ad == "hatirlatma":
        ok = arka_planda("Hatırlatma taslakları", islemler.hatirlatma_taslaklari_olustur)
    elif ad == "teklif_takip":
        ok = arka_planda("Teklif takip taslakları", islemler.teklif_takip_taslaklari_olustur)
    elif ad == "bul":
        bolge = f.get("bolge", "").strip()
        if not bolge:
            flash("Bölge adı yazın (ör. Bodrum).")
            return redirect(url_for("ozet"))
        ok = arka_planda(f"Müşteri bulma: {bolge}", musteri_bul.bul, bolge, f.getlist("tur") or None)
    else:
        abort(404)
    if not ok:
        flash("Başka bir iş çalışıyor, bitmesini bekleyin.")
    return redirect(url_for("ozet"))


TASLAK_TURU = {"tanitim": "Tanıtım", "hatirlatma": "Hatırlatma", "cevap": "Cevap", "teklif": "Teklif maili",
               "teklif_takip": "Teklif takibi"}


@app.route("/taslaklar")
@giris_gerekli
def taslaklar():
    with vt.baglanti() as con:
        liste = con.execute(
            "SELECT t.*, m.ad musteri_ad, m.tur musteri_tur, g.konu gelen_konu, g.metin gelen_metin, g.ozet gelen_ozet, "
            "g.teklif_karti, g.guven, g.insan_baksin, g.ekler gelen_ekler, g.kaynak gelen_kaynak, k.teklif_no, "
            "k.gorsel teklif_gorsel, "
            "(SELECT MAX(a.id) FROM atolye_talep a WHERE a.taslak_id=t.id) atolye_id "
            "FROM taslak t LEFT JOIN musteri m ON m.id=t.musteri_id LEFT JOIN mail g ON g.id=t.gelen_mail_id "
            "LEFT JOIN teklif k ON k.id=t.teklif_id "
            f"WHERE t.durum IN {vt.LISTEDE} ORDER BY (t.durum='hata') DESC, (t.tur='cevap') DESC, t.id"
        ).fetchall()
        cikislar = {t["id"]: islemler.cikis_bulgusu(con, t["kime"], t["musteri_id"]) for t in liste}
        notlar = {r["id"]: r["notlar"] for r in con.execute("SELECT id, notlar FROM atolye_talep WHERE id IN "
                  "(SELECT MAX(a.id) FROM atolye_talep a WHERE a.taslak_id IS NOT NULL GROUP BY a.taslak_id)")}
        logolar = ad_.listele(con)
        belirsizler = con.execute("SELECT t.*, m.ad musteri_ad FROM taslak t LEFT JOIN musteri m ON m.id=t.musteri_id "
                                  "WHERE " + islemler.belirsiz_kosulu().replace("durum", "t.durum") + " ORDER BY t.id").fetchall()
        reddedilen = islemler.son_reddedilenler(con)
    liste = [dict(t) | {"bulgu_listesi": json.loads(t["bulgular"] or "[]"),
                        "ek_listesi": [Path(e).name for e in json.loads(t["ekler"] or "[]")]} for t in liste]
    for t in liste:
        t["logolar"] = logolar.get(t["atolye_id"], [])
        t["yurt_disi"] = kurallar.yurt_disi_mi(notlar.get(t["atolye_id"]) or "")
        t["alici_var"] = bool(islemler._EPOSTA_KALIBI.fullmatch(t["kime"] or ""))
        t["denemeden"] = t["hata"] == vt.DENEME_NOTU
        # Taslak hazırlandıktan sonra "bana yazmayın" demiş olabilir: uyarı her açılışta yeniden bakılır
        t["bulgu_listesi"] = [b for b in t["bulgu_listesi"] if b["tur"] != "mail_istemiyor"]
        if cikislar[t["id"]]:
            t["bulgu_listesi"].insert(0, cikislar[t["id"]])
        t["mail_istemiyor"] = cikislar[t["id"]]
        for b in t["bulgu_listesi"]:
            b["anahtar"] = islemler.bulgu_anahtari(b)
    return render_template("taslaklar.html", liste=liste, turler=musteri_bul.TURLER, belirsizler=belirsizler,
                           reddedilen=reddedilen, tur_adi=TASLAK_TURU)


@app.post("/taslak/<int:tid>")
@giris_gerekli
def taslak_islem(tid):
    f, kim = request.form, f"panel ({request.remote_addr})"
    islem = f.get("islem")
    if islem == "gonder":
        flash(islemler.taslak_gonder(tid, f.get("konu"), f.get("metin"), f.getlist("gordum"), onaylayan=kim,
                                     kime_yeni=f.get("kime")))
    elif islem == "kaydet":
        flash(islemler.taslak_kaydet(tid, f.get("konu"), f.get("metin")))
    elif islem == "reddet":
        islemler.taslak_reddet(tid, onaylayan=kim)
        flash("Taslak reddedildi. Yanlışlıkla olduysa sayfanın altındaki 'Son reddettikleriniz'den geri alabilirsiniz.")
    elif islem == "ret_geri_al":
        flash(islemler.taslak_reddi_geri_al(tid, onaylayan=kim))
    elif islem in ("gitmis", "gitmemis"):
        flash(islemler.belirsiz_taslak_kapat(tid, islem == "gitmis", onaylayan=kim))
    else:
        abort(400)
    return redirect(url_for("taslaklar"))


@app.route("/gelen")
@giris_gerekli
def gelen():
    filtre = request.args.get("f", "")
    sart = {"cikis": " AND g.cikis_incele=1", "islenemedi": " AND g.kategori='islenemedi' AND g.insan_baksin=1", "bak": " AND " + BAKILACAK}.get(filtre, "")
    with vt.baglanti() as con:
        liste = con.execute(
            "SELECT g.*, m.ad musteri_ad, m.nereden, (SELECT MAX(x.id) FROM taslak x WHERE x.gelen_mail_id=g.id AND x.durum IN "
            f"{vt.LISTEDE}) taslak_id, EXISTS(SELECT 1 FROM kara_liste k WHERE k.eposta=g.kimden) listeden_cikti "
            "FROM mail g LEFT JOIN musteri m ON m.id=g.musteri_id "
            "WHERE g.yon='gelen'" + sart + " ORDER BY g.id DESC LIMIT 200"
        ).fetchall()
    return render_template("gelen.html", liste=liste, filtre=filtre)


@app.post("/gelen/<int:mid>/<islem>")
@giris_gerekli
def gelen_islem(mid, islem):
    """Olası listeden çıkma talebi: insan karar verir. İşlenemeyen mail: elle bakıldı olarak işaretlenir."""
    with vt.baglanti() as con:
        g = con.execute("SELECT * FROM mail WHERE id=? AND yon='gelen'", (mid,)).fetchone()
        if not g:
            abort(404)
        if islem == "cikar":
            vt.kara_listeye_ekle(con, g["kimden"], "listeden çıkmak istedi (elle onaylandı)")
            if g["musteri_id"]:
                m = con.execute("SELECT eposta FROM musteri WHERE id=?", (g["musteri_id"],)).fetchone()
                if m and m["eposta"]:
                    vt.kara_listeye_ekle(con, m["eposta"], "listeden çıkmak istedi (elle onaylandı)")
            con.execute("UPDATE mail SET cikis_incele=0, insan_baksin=0 WHERE id=?", (mid,))
            flash("Listeden çıkarıldı; bir daha tanıtım gitmez. Yanlışlıkla olduysa 'Listeden çıkanlar' sayfasında 'Geri al'a basın.")
        elif islem == "cikis_degil":
            con.execute("UPDATE mail SET cikis_incele=0 WHERE id=?", (mid,))
            flash("Listeden çıkma talebi değil olarak işaretlendi.")
        elif islem == "bakildi":
            con.execute("UPDATE mail SET insan_baksin=0 WHERE id=?", (mid,))
            flash("Bakıldı olarak işaretlendi.")
        elif islem == "cevap":
            pass
        else:
            abort(404)
    if islem == "cevap":
        tid = islemler.bos_cevap_olustur(mid)
        return redirect(url_for("taslaklar", _anchor=f"t{tid}"))
    return redirect(url_for("gelen", f=request.args.get("f", "")))


@app.route("/musteriler")
@giris_gerekli
def musteriler():
    durum = request.args.get("durum", "")
    with vt.baglanti() as con:
        if durum:
            liste = con.execute("SELECT * FROM musteri WHERE durum=? ORDER BY puan DESC, id DESC LIMIT 500",
                                (durum,)).fetchall()
        else:
            liste = con.execute("SELECT * FROM musteri ORDER BY puan DESC, id DESC LIMIT 500").fetchall()
    return render_template("musteriler.html", liste=liste, durum=durum, turler=musteri_bul.TURLER)


def _tur_kodu(deger: str) -> str:
    """Elle girilen sektörü koda çevirir ('Kebapçı' -> 'kebapci'); referans ve sektör sayfası seçimi buna bağlı."""
    d = (deger or "").strip()
    if d in musteri_bul.TURLER:
        return d
    sade = vt.ad_anahtari(d)
    for kod, etiket in musteri_bul.TURLER.items():
        if sade and (sade == vt.ad_anahtari(kod) or sade in vt.ad_anahtari(etiket)):
            return kod
    return d


@app.post("/musteri/ekle")
@giris_gerekli
def musteri_ekle():
    f = request.form
    with vt.baglanti() as con:
        ok = vt.musteri_ekle(con, ad=f.get("ad", "").strip(), tur=_tur_kodu(f.get("tur", "")), ilce=f.get("ilce"),
                             telefon=f.get("telefon"), eposta=f.get("eposta"), web=f.get("web"), kaynak="elle",
                             nereden=f.get("nereden") if f.get("nereden") in vt.NEREDEN else None)
    flash("Eklendi." if ok else "Eklenmedi (bu e-posta zaten kayıtlı olabilir).")
    return redirect(url_for("musteriler"))


@app.post("/musteri/<int:mid>/nereden")
@giris_gerekli
def musteri_nereden(mid):
    kod, sayfa = request.form.get("nereden", ""), request.form.get("sayfa", "")
    if (kod and kod not in vt.NEREDEN) or sayfa not in ("musteriler", "gelen", "atolye_talepleri"):
        abort(400)
    with vt.baglanti() as con:
        r = con.execute("SELECT ad FROM musteri WHERE id=?", (mid,)).fetchone()
        con.execute("UPDATE musteri SET nereden=? WHERE id=?", (kod or None, mid))
    if not r:
        abort(404)
    flash(f"{r['ad']}: {vt.NEREDEN.get(kod, 'seçim kaldırıldı')}.")
    return redirect(url_for(sayfa, **{k: v for k, v in request.args.items() if k in ("f", "durum")}))


@app.post("/musteri/csv")
@giris_gerekli
def musteri_csv():
    dosya = request.files.get("dosya")
    if not dosya:
        abort(400)
    with tempfile.TemporaryDirectory() as d:
        yol = Path(d) / "liste.csv"
        dosya.save(yol)
        mevcut = request.form.get("mevcut") == "1"
        sayi = musteri_bul.csv_ice_aktar(str(yol), mevcut_musteri=mevcut)
        flash(f"{sayi} işletme {'mevcut müşteri olarak işaretlendi/eklendi' if mevcut else 'eklendi'}.")
    return redirect(url_for("musteriler"))


@app.post("/musteri/birlestir")
@giris_gerekli
def musteri_birlestir():
    with vt.baglanti() as con:
        n = vt.mukerrerleri_birlestir(con)
    flash(f"{n} mükerrer kayıt birleştirildi." if n else "Mükerrer kayıt bulunamadı.")
    return redirect(url_for("musteriler"))


@app.post("/yedek")
@giris_gerekli
def yedek_al():
    y = yedek.yedek_al(ilerleme=lambda s: None)
    flash(f"Yedek alındı: {y.name}")
    return redirect(url_for("ozet"))


@app.route("/yedek/<ad>")
@giris_gerekli
def yedek_indir(ad):
    for y in yedek.yedekleri_listele() + yedek.logo_yedekleri():
        if y.name == ad:
            return send_file(y, as_attachment=True, download_name=y.name)
    abort(404)


@app.route("/telefon-listesi.csv")
@giris_gerekli
def telefon_listesi():
    import io
    with tempfile.TemporaryDirectory() as d:
        yol = Path(d) / "liste.csv"
        musteri_bul.telefon_listesi_csv(str(yol))
        veri = io.BytesIO(yol.read_bytes())
    return send_file(veri, as_attachment=True, download_name="telefon_listesi.csv", mimetype="text/csv")


TELEFON_DURUM = {"aranacak": "Aranacak", "arandi": "Arandı",
                 "ilgileniyor": "İlgileniyor", "olumsuz": "İlgilenmiyor",
                 "listeden_cikti": "Ret dedi (bir daha yazılmaz)"}


@app.route("/telefon")
@giris_gerekli
def telefon():
    durum = request.args.get("durum", "")
    sql = ("SELECT * FROM musteri WHERE (eposta IS NULL OR eposta='') AND telefon IS NOT NULL AND telefon!='' "
           "AND mevcut_musteri=0" + ("" if durum == "listeden_cikti" else " AND durum!='listeden_cikti'"))
    with vt.baglanti() as con:
        if durum == "aranacak":
            liste = con.execute(sql + " AND durum IN ('yeni','atlandi') ORDER BY puan DESC, ad LIMIT 300").fetchall()
        elif durum:
            liste = con.execute(sql + " AND durum=? ORDER BY puan DESC, ad LIMIT 300", (durum,)).fetchall()
        else:
            liste = con.execute(sql + " ORDER BY (durum='yeni') DESC, puan DESC, ad LIMIT 300").fetchall()
    satirlar = [{"m": m, "not_": im.telefon_notu(dict(m))} for m in liste]
    return render_template("telefon.html", satirlar=satirlar, durum=durum, durumlar=TELEFON_DURUM,
                           turler=musteri_bul.TURLER)


@app.post("/telefon/<int:mid>")
@giris_gerekli
def telefon_durum(mid):
    yeni = request.form.get("durum", "")
    if (yeni not in TELEFON_DURUM or yeni == "aranacak") and yeni != "geri_al":
        abort(400)
    with vt.baglanti() as con:
        if yeni == "geri_al":
            vt.musteri_cikisini_geri_al(con, mid)
            flash("Geri alındı; işletme yeniden telefon listesinde.")
        else:
            # Telefonda anlaşılan müşteri 1 yıl kuralıyla silinmez
            con.execute("UPDATE musteri SET onceki_durum=CASE WHEN ?='listeden_cikti' AND durum!='listeden_cikti' THEN durum "
                        "ELSE onceki_durum END, durum=?, son_temas=?, telefonla_gorusuldu=? WHERE id=?",
                        (yeni, yeni, vt.simdi(), int(yeni in ("arandi", "ilgileniyor")), mid))
            if yeni == "listeden_cikti":
                flash("'Ret dedi' olarak işaretlendi. Yanlışlıkla olduysa 'Ret dedi' listesinde 'Geri al'a basın.")
    return redirect(url_for("telefon", durum=request.args.get("durum", "")))


@app.route("/rapor")
@giris_gerekli
def rapor():
    donem = request.args.get("donem", "7")
    gun = {"7": 7, "30": 30, "tum": None}.get(donem, 7)
    with vt.baglanti() as con:
        r = vt.rapor(con, gun)
    return render_template("rapor.html", r=r, donem=donem, turler=musteri_bul.TURLER, tl=islemler.th.tl)


@app.route("/kara-liste", methods=["GET", "POST"])
@giris_gerekli
def kara_liste():
    with vt.baglanti() as con:
        if request.method == "POST":
            adres = request.form.get("eposta", "")
            if request.form.get("islem") == "geri_al":
                flash(f"{adres} listeden çıkanlardan alındı; yeniden mail gönderilebilir." if vt.kara_listeden_cikar(con, adres)
                      else "Bu adres zaten listede değil.")
            else:
                sorun = vt.kara_liste_adres_hatasi(adres)
                if not sorun:
                    vt.kara_listeye_ekle(con, adres, "elle eklendi")
                flash(sorun or f"{adres.strip().lower()} eklendi; bir daha tanıtım gitmez.")
            con.commit()
            return redirect(url_for("kara_liste"))
        liste = con.execute("SELECT * FROM kara_liste ORDER BY tarih DESC").fetchall()
    return render_template("kara_liste.html", liste=liste, kendi_cikti=vt.kendi_cikti_mi)


@app.route("/denetim")
@giris_gerekli
def denetim():
    with vt.baglanti() as con:
        liste = con.execute(
            "SELECT d.*, t.kime, t.tur FROM denetim d LEFT JOIN taslak t ON t.id=d.taslak_id ORDER BY d.id DESC LIMIT 300"
        ).fetchall()
    return render_template("denetim.html", liste=liste)


@app.route("/cik", methods=["GET", "POST"])
def cik():
    """Tek tık listeden çıkış (RFC 8058). Giriş gerektirmez; müşteriye özel token ile çalışır.
    Yalnız panel internete açık bir adreste (CIKIS_URL_KOK) yayındaysa işe yarar."""
    token = request.args.get("t", "")
    if request.method == "POST":
        ok = islemler.tek_tik_cikis(token)
        return ("Adresiniz listemizden çıkarıldı. Bir daha tanıtım maili almayacaksınız." if ok
                else "Bağlantı geçersiz. Lütfen maile ÇIKAR yazarak cevap verin."), (200 if ok else 400)
    return render_template("cik.html", token=token)


# --- Teklifler --------------------------------------------------------------------

TEKLIF_URUNLERI = ["BM12", "BM15", "BM11", "BM13", "BM545", "BM21"]
LOGO_UZANTILARI = {".png", ".jpg", ".jpeg", ".webp"}
TEKLIF_DURUM = {"hazirlandi": "Hazırlandı", "taslakta": "Mail onayda", "gonderildi": "Gönderildi",
                "cevap_geldi": "Cevap geldi", "kabul": "Kabul edildi", "ret": "Reddedildi",
                "suresi_doldu": "Süresi doldu"}


def _renk_listesi(metin: str) -> list[str]:
    """'Siyah + Kırmızı' -> formdaki kutucuk adları."""
    s = kurallar.sade(metin)
    return [r for r in tg.BASKI_RENKLERI if re.search(rf"(?<![a-z]){kurallar.sade(r)}(?![a-z])", s)]


def _karttan_oku(kart: str) -> dict:
    """Gelen mailin 'Teklif dosyası' kartından form ön değerleri."""
    d = {}
    for satir in (kart or "").splitlines():
        if ":" in satir:
            k, v = satir.split(":", 1)
            v = v.strip()
            if v and v != "?" and not v.startswith("belirtilmedi"):
                d[k.strip()] = v
    adet = "".join(c for c in d.get("Adet", "") if c.isdigit())
    koku = kurallar.koku_yazimi(d.get("Koku", ""))
    standart = koku.lower() in [k.lower() for k in fiyatlar()["kokular"]]
    return {"firma": d.get("Firma", ""), "eposta": d.get("Gönderen", ""), "teslim_yeri": d.get("Teslim şehri", ""),
            "urun1": d.get("Ürün", "BM12") if d.get("Ürün") in TEKLIF_URUNLERI else "BM12",
            "zemin1": (d.get("Zemin") or "beyaz").lower(), "renk1": _renk_listesi(d.get("Baskı renkleri", "")),
            "adet1": adet, "koku": koku if standart else "", "ozel_koku": "" if standart else koku}


def _talepten_oku(t) -> dict:
    """Atölye talebinden teklif formu ön değerleri. Ürün tanınmazsa boş bırakılır, siz seçersiniz."""
    urun = kurallar.urun_kodu_bul(t["urun"] or "")
    sehir, _, ilce = (x.strip() for x in (t["sehir"] or "").partition("/"))
    adet = (t["adet"] or "").strip()
    n = kurallar.atolye_notu(t["notlar"] or "")
    zemin = "beyaz"
    if n["zemin"] == "renkli" and not n["baskisiz"]:      # ton belli değilse (ör. Pantone) zemini siz seçersiniz
        zemin = tg.en_yakin_zemin(n["zemin_hex"]) or "?"
    return {"firma": t["firma"] or t["ad"], "kisi": t["ad"] if t["firma"] else "", "eposta": t["eposta"],
            "teslim_yeri": f"{ilce}, {sehir}" if ilce else sehir, "koku": n["koku"], "ozel_koku": n["ozel_koku"],
            "urun1": urun if urun in TEKLIF_URUNLERI else "", "adet1": adet if adet.isdigit() else "",
            "zemin1": zemin, "zemin_hex1": n["zemin_hex"] if zemin not in ("beyaz", "?") else "",
            "baskisiz1": "1" if n["baskisiz"] else "", "isitici_adet": n["isitici_adet"] or "",
            "isitici_tutar": tg.TH.tl(n["isitici_tutar"]) if n["isitici_tutar"] else ""}


ADET_ANLASILMADI = "Adedi anlayamadım, rakamla yazın (ör. 20000)."


def adet_oku(yazi: str, koli_ici: int = 0) -> int | None:
    """'20000', '20.000', '20 000', '20,000', '20 bin', '20.000 adet', '50 koli' -> sayı. Boşsa None (minimum adet).
    Anlaşılmazsa TeklifHatasi: yanlış adetle teklif hazırlanmaz."""
    s = " ".join(kurallar.sade(yazi).split())
    if not s:
        return None
    m = re.fullmatch(r"(\d{1,3}(?:[., ]\d{3})+|\d+|\d+[.,]\d)\s?(bin|k)?\s?(adet|tane|pcs|paket|koli)?\.?", s)
    if not m:
        raise tg.TeklifHatasi(ADET_ANLASILMADI)
    ham, bin_, birim = m.groups()
    ondalik = re.fullmatch(r"(\d+)[.,](\d)", ham)       # yalnız "2,5 bin" gibi
    if ondalik and not bin_:
        raise tg.TeklifHatasi(ADET_ANLASILMADI)
    if ondalik:
        n = int(ondalik[1]) * 1000 + int(ondalik[2]) * 100
    else:
        n = int(re.sub(r"[., ]", "", ham)) * (1000 if bin_ else 1)
    if birim == "koli":
        n *= koli_ici
    if not 1 <= n <= 10_000_000:
        raise tg.TeklifHatasi(ADET_ANLASILMADI)
    return n


def _form_secenekleri(f) -> list[tg.Secenek]:
    secenekler = []
    for i in (1, 2, 3):
        urun = f.get(f"urun{i}", "")
        if not urun:
            continue
        if urun not in TEKLIF_URUNLERI:
            raise tg.TeklifHatasi(f"Seçenek {i}: ürünü listeden seçin.")
        try:
            adet = adet_oku(f.get(f"adet{i}", ""), fiyatlar()["urunler"][urun]["koli_ici"])
        except tg.TeklifHatasi as h:
            raise tg.TeklifHatasi(f"Seçenek {i}: {h}") from None
        if f.get(f"baskisiz{i}") == "1":
            secenekler.append(tg.Secenek(urun=urun, renkler=[], adet=adet, baskisiz=True))
            continue
        zemin = f.get(f"zemin{i}", "")
        if zemin not in tg.ZEMIN_RGB:
            raise tg.TeklifHatasi(f"Seçenek {i}: zemin rengini seçin.")
        secilen = f.getlist(f"renk{i}")
        renkler = [r for r in tg.BASKI_RENKLERI if r in secilen]
        cmyk = f.get(f"cmyk{i}") == "1"
        if not renkler and not cmyk:
            raise tg.TeklifHatasi(f"Seçenek {i}: baskı renklerini işaretleyin (ürün baskısızsa 'Baskısız' kutusunu).")
        hex_ = f.get(f"zemin_hex{i}", "").strip().lower()
        secenekler.append(tg.Secenek(
            urun=urun, zemin=zemin, renkler=renkler, adet=adet, logo_rengi=f.get(f"logo_rengi{i}", "orijinal"),
            arka_baski=f.get(f"arka{i}") == "1", tekrar_siparis=f.get(f"tekrar{i}") == "1", cmyk=cmyk,
            zemin_hex=hex_ if tg.en_yakin_zemin(hex_) == zemin else ""))
    return secenekler


def _form_isitici(f) -> dict:
    """Formdaki ısıtıcı adedi ve TL tutarı. Adet boş ya da 0 ise ısıtıcı eklenmez; tutar boşsa dolar fiyatı yazılır."""
    adet, tutar = f.get("isitici_adet", "").strip(), f.get("isitici_tutar", "").strip()
    if not adet or adet == "0":
        return {}
    if not re.fullmatch(r"[0-9]{1,3}", adet):
        raise tg.TeklifHatasi("Isıtıcı adedini rakamla yazın (ör. 1).")
    tl = kurallar.tl_oku(tutar)
    if tutar and tl is None:
        raise tg.TeklifHatasi("Isıtıcı tutarını anlayamadım, TL olarak yazın (ör. 17.052).")
    return {"isitici_adet": int(adet), "isitici_tutar": tl}


def _mail_resimleri(mail_id: int) -> list[str]:
    with vt.baglanti() as con:
        r = con.execute("SELECT ek_yollari FROM mail WHERE id=?", (mail_id,)).fetchone()
    return [y for y in json.loads((r and r["ek_yollari"]) or "[]") if Path(y).exists()]


@app.route("/mail/<int:mid>/ek/<int:n>")
@giris_gerekli
def mail_eki(mid, n):
    yollar = _mail_resimleri(mid)
    if not 1 <= n <= len(yollar):
        abort(404)
    return send_file(yollar[n - 1])


@app.route("/teklifler")
@giris_gerekli
def teklifler():
    with vt.baglanti() as con:
        vt.suresi_dolan_teklifleri_isaretle(con)
        liste = con.execute("SELECT * FROM teklif ORDER BY id DESC LIMIT 300").fetchall()
    return render_template("teklifler.html", liste=liste, durumlar=TEKLIF_DURUM, tl=islemler.th.tl)


@app.route("/teklif/yeni", methods=["GET", "POST"])
@giris_gerekli
def teklif_yeni():
    f = request.form
    on = {}
    mail_id = request.values.get("mail", type=int)
    hazir_logolar = _mail_resimleri(mail_id) if mail_id else []
    talep, talep_dosyalari, talep_resimleri = None, [], []
    if request.values.get("atolye", type=int):
        with vt.baglanti() as con:
            talep = con.execute("SELECT * FROM atolye_talep WHERE id=?", (request.values.get("atolye", type=int),)).fetchone()
        if not talep:
            abort(404)
        if kurallar.yurt_disi_mi(talep["notlar"] or ""):
            flash("Yurt dışı talebi, fiyatı siz belirleyin: TL teklifi hazırlanmaz.")
            return redirect(url_for("atolye_talepleri"))
        if request.method == "GET":
            on = _talepten_oku(talep)
        with vt.baglanti() as con:
            talep_dosyalari = ad_.listele(con, talep["id"]).get(talep["id"], [])
        talep_resimleri = [d for d in talep_dosyalari if d["resim"] and (ad_.KLASOR / d["dosya"]).exists()]
        hazir_logolar = [str(ad_.KLASOR / d["dosya"]) for d in talep_resimleri]
    if request.method == "GET" and mail_id:
        with vt.baglanti() as con:
            g = con.execute("SELECT teklif_karti, kimden FROM mail WHERE id=?", (mail_id,)).fetchone()
        if g:
            on = _karttan_oku(g["teklif_karti"]) | ({"eposta": g["kimden"]} if g["kimden"] else {})
        if hazir_logolar:
            on["hazir_logo"] = "1"
    if request.method == "POST":
        on = f.to_dict() | {f"renk{i}": f.getlist(f"renk{i}") for i in (1, 2, 3)}
        dosya = request.files.get("logo")
        uzanti = Path(dosya.filename or "").suffix.lower() if dosya and dosya.filename else ""
        secilen = f.get("hazir_logo", type=int)
        logo = None
        secenekler, logosuz, isitici = [], False, {}
        try:
            isitici = _form_isitici(f)
            secenekler = _form_secenekleri(f)
            logosuz = bool(secenekler) and all(s.baskisiz for s in secenekler)
        except tg.TeklifHatasi as h:
            flash(f"Teklif hazırlanamadı. {h}")
        ozel_koku = " ".join(f.get("ozel_koku", "").split())[:60]
        if not secenekler:
            pass                             # hata yukarıda yazıldı; form dolu haliyle yeniden açılır
        elif logosuz:
            pass                             # baskısız üründe logo gerekmez
        elif uzanti:
            if uzanti not in LOGO_UZANTILARI:
                flash("Logo PNG, JPG veya WEBP olmalı. PDF logoyu önce resim olarak kaydedin.")
            else:
                yuklenen = islemler.TEKLIF_KLASORU / "_yuklenen"
                yuklenen.mkdir(parents=True, exist_ok=True)
                logo = yuklenen / f"{secrets.token_hex(8)}{uzanti}"
                dosya.save(logo)
        elif secilen and 1 <= secilen <= len(hazir_logolar):
            logo = Path(hazir_logolar[secilen - 1])
        else:
            flash("Logo seçin: maildeki resimlerden birini işaretleyin veya bir dosya yükleyin.")
        if logo or logosuz:
            try:
                tid = islemler.teklif_olustur(
                    f.get("firma", ""), f.get("eposta", ""), f.get("teslim_yeri", ""), secenekler, logo,
                    kisi=f.get("kisi", ""), koku=f"{ozel_koku} (özel koku)" if ozel_koku else f.get("koku", ""),
                    gelen_mail_id=mail_id, musteri_id=talep["musteri_id"] if talep else None,
                    atolye_id=talep["id"] if talep else None, **isitici)
            except tg.TeklifHatasi as h:
                flash(f"Teklif hazırlanamadı: {h}")
            else:
                if talep:
                    with vt.baglanti() as con:
                        con.execute("UPDATE atolye_talep SET bakildi=1 WHERE id=?", (talep["id"],))
                for s in secenekler if ozel_koku else []:
                    uyari = kurallar.ozel_koku_uyarisi(ozel_koku, s.urun, s.adet or fiyatlar()["urunler"][s.urun]["min_beyaz"])
                    if uyari:
                        flash("Dikkat: " + uyari)
                        break
                flash("Teklif hazırlandı. Görseli kontrol edin; uygunsa mail taslağını oluşturun.")
                return redirect(url_for("teklif_goster", tid=tid))
    urunler = {k: fiyatlar()["urunler"][k]["ad"] for k in TEKLIF_URUNLERI}
    return render_template("teklif_yeni.html", on=on, mail_id=mail_id, talep=talep, urunler=urunler,
                           hazir_logolar=[d["ad"] for d in talep_resimleri] if talep else [Path(y).name for y in hazir_logolar],
                           talep_dosyalari=talep_dosyalari, talep_resimleri=talep_resimleri,
                           zeminler=list(tg.ZEMIN_RGB), logo_renkleri=list(tg.LOGO_RENK), kokular=fiyatlar()["kokular"],
                           baski_renkleri=tg.BASKI_RENKLERI, fiyat=fiyatlar(),
                           not_=kurallar.atolye_notu(talep["notlar"] or "") if talep else None)


@app.route("/teklif/<int:tid>")
@giris_gerekli
def teklif_goster(tid):
    with vt.baglanti() as con:
        vt.suresi_dolan_teklifleri_isaretle(con)
        t = con.execute("SELECT * FROM teklif WHERE id=?", (tid,)).fetchone()
        if not t:
            abort(404)
        taslaklar = con.execute("SELECT id, tur, durum, olusturma, gonderim FROM taslak WHERE teklif_id=? ORDER BY id",
                                (tid,)).fetchall()
        talep = con.execute("SELECT * FROM atolye_talep WHERE id=?", (t["atolye_id"],)).fetchone() if t["atolye_id"] else None
    return render_template("teklif.html", t=t, satirlar=json.loads(t["satirlar"]), taslaklar=taslaklar,
                           isitici=json.loads(t["isitici"] or "null"),
                           fark=islemler.atolye_tutar_farki(t, talep) if talep else None,
                           durumlar=TEKLIF_DURUM, tl=islemler.th.tl, takip_gun=AYAR.teklif_takip_gun)


@app.route("/teklif/<int:tid>/gorsel")
@giris_gerekli
def teklif_gorsel(tid):
    with vt.baglanti() as con:
        t = con.execute("SELECT gorsel FROM teklif WHERE id=?", (tid,)).fetchone()
    if not t or not t["gorsel"] or not Path(t["gorsel"]).exists():
        abort(404)
    yol = Path(t["gorsel"])
    return send_file(yol, mimetype="image/jpeg", as_attachment=request.args.get("indir") == "1",
                     download_name=yol.name)


@app.post("/teklif/<int:tid>/<islem>")
@giris_gerekli
def teklif_islem(tid, islem):
    try:
        if islem == "mail":
            islemler.teklif_taslagi_olustur(tid)
            flash("Teklif maili onay bekleyenlere eklendi (görsel ekli). Okuyup onaylayınca gider.")
            return redirect(url_for("taslaklar"))
        if islem == "duzelt":
            flash(islemler.teklif_durumunu_duzelt(tid))
        elif islem == "yenile":
            yeni = islemler.teklif_yenile(tid)
            flash("Teklif bugünkü fiyatlarla yenilendi. Görseli ve fiyatı kontrol edin; uygunsa mail taslağını oluşturun. "
                  "Siz onaylamadan gitmez.")
            with vt.baglanti() as con:
                if con.execute("SELECT isitici FROM teklif WHERE id=?", (yeni,)).fetchone()["isitici"]:
                    flash("Isıtıcının TL tutarı eski kurla olduğu için dolar fiyatı yazıldı, toplama girmedi. "
                          "TL yazmak isterseniz 'Yeni teklif' ile hazırlayın.")
            return redirect(url_for("teklif_goster", tid=yeni))
        elif islem in ("kabul", "ret", "gonderildi"):
            islemler.teklif_durumu(tid, islem)
            flash({"kabul": "Teklif kabul edildi olarak işaretlendi.", "ret": "Teklif reddedildi olarak işaretlendi.",
                   "gonderildi": "Başka yolla gönderildi olarak işaretlendi; 10. gün takibi bu tarihten sayılır."}[islem])
        else:
            abort(404)
    except tg.TeklifHatasi as h:
        flash(str(h))
    return redirect(url_for("teklif_goster", tid=tid))


def calistir():
    vt.kur()
    try:
        yedek.gunluk_yedek()
    except Exception as h:  # yedek alınamazsa panel yine açılır
        print(f"UYARI: günlük yedek alınamadı: {h}")
    if sifre_sorunu():
        print("UYARI: " + sifre_sorunu())
    print("Panel: http://127.0.0.1:5000")
    app.run(host="127.0.0.1", port=5000, debug=False)


if __name__ == "__main__":
    calistir()

"""Onay paneli. Hosting'de: https://panel.hijyenlab.com (PANEL_HTTPS=1); yerelde: http://127.0.0.1:5000

Güvenlik: şifreyle giriş, IP başına kalıcı hatalı giriş engeli, 30 dk hareketsizlikte ve en geç 8 saatte
oturum kapanır, HTTPS'e yönlendirme, arama motorlarına kapalı (robots.txt + noindex), güvenlik başlıkları.
/cik (listeden çıkış) ve /robots.txt şifresizdir. /atolye/talep yalnız ATOLYE_ANAHTARI yazılıysa
vardır ve yalnız o anahtarla imzalı istek kabul eder (atolye_kapisi.py)."""
import json
import os
import secrets
import tempfile
import threading
import time
from functools import wraps
from pathlib import Path

from flask import Flask, abort, flash, redirect, render_template, request, send_file, session, url_for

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
    app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1)
    app.config.update(SESSION_COOKIE_SECURE=True)
OTURUM_EN_COK_SN = 8 * 3600     # girişten en geç bu kadar sonra oturum kapanır
app.config.update(SESSION_COOKIE_HTTPONLY=True, SESSION_COOKIE_SAMESITE="Lax",
                  PERMANENT_SESSION_LIFETIME=OTURUM_EN_COK_SN)
HTTPS = os.getenv("PANEL_HTTPS") == "1"
HAREKETSIZ_SN = 30 * 60          # bu kadar işlem yapılmazsa oturum kapanır
SIFRESIZ_SAYFALAR = ("giris", "cik", "robots", "static", "atolye_talep")
VARSAYILAN_SIFRELER = {"", "degistirin"}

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
    if request.endpoint == "atolye_talep":      # oturum/çerez yok; imzayla korunur
        return None
    session.setdefault("csrf", secrets.token_hex(16))
    if request.method == "POST" and request.endpoint not in ("giris", "cik", "robots"):
        if request.form.get("csrf") != session["csrf"]:
            abort(400)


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
        tid = vt.atolye_talep_ekle(con, t)
    try:                    # talep artık kayıtlı; buradaki hata onu kaybettirmez, panelde "siz bakın" diye durur
        islemler.atolye_talebini_isle(tid)
    except Exception:
        app.logger.exception("Atölye talebi %s işlenemedi", tid)
    return {"tamam": True, "no": tid}


@app.route("/atolye")
@giris_gerekli
def atolye_talepleri():
    with vt.baglanti() as con:
        talepler = con.execute("SELECT a.*, x.durum taslak_durum FROM atolye_talep a LEFT JOIN taslak x ON x.id=a.taslak_id "
                               "ORDER BY a.bakildi, a.id DESC LIMIT 200").fetchall()
    return render_template("atolye.html", talepler=talepler)


@app.post("/atolye/<int:tid>/bakildi")
@giris_gerekli
def atolye_bakildi(tid):
    with vt.baglanti() as con:
        con.execute("UPDATE atolye_talep SET bakildi=1 WHERE id=?", (tid,))
    return redirect(url_for("atolye_talepleri"))


@app.context_processor
def ortak():
    return {"csrf": session.get("csrf", ""), "deneme": AYAR.deneme_modu, "is_": IS}


@app.route("/giris", methods=["GET", "POST"])
def giris():
    if AYAR.panel_sifresi in VARSAYILAN_SIFRELER:
        flash(".env içinde PANEL_SIFRESI boş veya varsayılan ('degistirin'). Kendi şifrenizi yazıp paneli yeniden başlatın.")
        return render_template("giris.html")
    if request.method == "POST":
        simdi = time.time()
        ip = request.remote_addr or "?"
        with vt.baglanti() as con:
            if vt.giris_engelli_mi(con, ip, simdi):
                flash("Çok sayıda hatalı deneme. 15 dakika sonra tekrar deneyin.")
                return render_template("giris.html"), 429
            if secrets.compare_digest(request.form.get("sifre", "").encode("utf-8"),
                                      AYAR.panel_sifresi.encode("utf-8")):
                vt.giris_denemelerini_sil(con, ip)
                session.clear()                      # oturum sabitleme saldırısına karşı yeni oturum
                session.permanent = True
                session["csrf"] = secrets.token_hex(16)
                session["giris"] = True
                session["giris_zamani"] = session["son_islem"] = simdi
                return redirect(url_for("ozet"))
            vt.hatali_giris_kaydet(con, ip, simdi)
        flash("Şifre yanlış.")
    return render_template("giris.html")


# --- Sayfalar --------------------------------------------------------------------

@app.route("/")
@giris_gerekli
def ozet():
    with vt.baglanti() as con:
        durumlar = con.execute("SELECT durum, COUNT(*) n FROM musteri GROUP BY durum ORDER BY n DESC").fetchall()
        bekleyen = con.execute("SELECT tur, COUNT(*) n FROM taslak WHERE durum='onay_bekliyor' GROUP BY tur").fetchall()
        bugun = vt.bugun_giden_tanitim_sayisi(con)
        epostali = con.execute(f"SELECT COUNT(*) FROM musteri WHERE {islemler.TANITIM_ADAYI}").fetchone()[0]
        cikis = con.execute("SELECT COUNT(*) FROM mail WHERE cikis_incele=1").fetchone()[0]
        islenemeyen = con.execute("SELECT COUNT(*) FROM mail WHERE kategori='islenemedi' AND insan_baksin=1").fetchone()[0]
        deneme_kayit = vt.deneme_kaydi_sayisi(con)
        tanitim_sec = islemler.tanitim_secenekleri(con)
        atolye_bekleyen = con.execute("SELECT COUNT(*) FROM atolye_talep WHERE bakildi=0").fetchone()[0]
    eksikler = [] if AYAR.deneme_modu else islemler.canli_gonderim_eksikleri()
    import dis_yedek
    dis = dis_yedek.son_durum()
    return render_template("ozet.html", durumlar=durumlar, bekleyen=bekleyen, bugun=bugun,
                           limit=AYAR.gunluk_tanitim_limiti, epostali=epostali, turler=musteri_bul.TURLER,
                           yedekler=yedek.yedekleri_listele()[:5], cikis=cikis, islenemeyen=islenemeyen,
                           deneme_kayit=deneme_kayit, eksikler=eksikler, dis=dis,
                           atolye_bekleyen=atolye_bekleyen, tanitim_sec=tanitim_sec)


@app.post("/deneme-sifirla")
@giris_gerekli
def deneme_sifirla():
    with vt.baglanti() as con:
        n = vt.deneme_kayitlarini_sifirla(con)
    flash(f"Deneme kayıtları sıfırlandı. {n} işletme yeniden 'yeni' oldu; ilk tanıtım maili gerçekten gidecek.")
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


@app.route("/taslaklar")
@giris_gerekli
def taslaklar():
    with vt.baglanti() as con:
        liste = con.execute(
            "SELECT t.*, m.ad musteri_ad, m.tur musteri_tur, g.konu gelen_konu, g.metin gelen_metin, g.ozet gelen_ozet, "
            "g.teklif_karti, g.guven, g.insan_baksin, g.ekler gelen_ekler, k.teklif_no, k.gorsel teklif_gorsel, "
            "(SELECT MAX(a.id) FROM atolye_talep a WHERE a.taslak_id=t.id) atolye_id "
            "FROM taslak t LEFT JOIN musteri m ON m.id=t.musteri_id LEFT JOIN mail g ON g.id=t.gelen_mail_id "
            "LEFT JOIN teklif k ON k.id=t.teklif_id "
            "WHERE t.durum='onay_bekliyor' ORDER BY (t.tur='cevap') DESC, t.id"
        ).fetchall()
    liste = [dict(t) | {"bulgu_listesi": json.loads(t["bulgular"] or "[]"),
                        "ek_listesi": [Path(e).name for e in json.loads(t["ekler"] or "[]")]} for t in liste]
    for t in liste:
        for b in t["bulgu_listesi"]:
            b["anahtar"] = islemler.bulgu_anahtari(b)
    return render_template("taslaklar.html", liste=liste, turler=musteri_bul.TURLER)


@app.post("/taslak/<int:tid>")
@giris_gerekli
def taslak_islem(tid):
    if request.form.get("islem") == "gonder":
        flash(islemler.taslak_gonder(tid, request.form.get("konu"), request.form.get("metin"),
                                     request.form.getlist("gordum"), onaylayan=f"panel ({request.remote_addr})"))
    else:
        islemler.taslak_reddet(tid, onaylayan=f"panel ({request.remote_addr})")
        flash("Taslak reddedildi.")
    return redirect(url_for("taslaklar"))


@app.route("/gelen")
@giris_gerekli
def gelen():
    filtre = request.args.get("f", "")
    sart = {"cikis": " AND g.cikis_incele=1", "islenemedi": " AND g.kategori='islenemedi' AND g.insan_baksin=1"}.get(filtre, "")
    with vt.baglanti() as con:
        liste = con.execute(
            "SELECT g.*, m.ad musteri_ad FROM mail g LEFT JOIN musteri m ON m.id=g.musteri_id "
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
            flash("Adres kara listeye alındı; bir daha tanıtım gitmez.")
        elif islem == "cikis_degil":
            con.execute("UPDATE mail SET cikis_incele=0 WHERE id=?", (mid,))
            flash("Listeden çıkma talebi değil olarak işaretlendi.")
        elif islem == "bakildi":
            con.execute("UPDATE mail SET insan_baksin=0 WHERE id=?", (mid,))
            flash("Elle bakıldı olarak işaretlendi.")
        else:
            abort(404)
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
                             telefon=f.get("telefon"), eposta=f.get("eposta"), web=f.get("web"), kaynak="elle")
    flash("Eklendi." if ok else "Eklenmedi (bu e-posta zaten kayıtlı olabilir).")
    return redirect(url_for("musteriler"))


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
    for y in yedek.yedekleri_listele():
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
           "AND mevcut_musteri=0 AND durum!='listeden_cikti'")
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
    if yeni not in TELEFON_DURUM or yeni == "aranacak":
        abort(400)
    with vt.baglanti() as con:
        con.execute("UPDATE musteri SET durum=?, son_temas=? WHERE id=?", (yeni, vt.simdi(), mid))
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
        if request.method == "POST" and request.form.get("eposta"):
            vt.kara_listeye_ekle(con, request.form["eposta"], "elle eklendi")
        liste = con.execute("SELECT * FROM kara_liste ORDER BY tarih DESC").fetchall()
    return render_template("kara_liste.html", liste=liste)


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
    return {"firma": d.get("Firma", ""), "eposta": d.get("Gönderen", ""), "teslim_yeri": d.get("Teslim şehri", ""),
            "urun1": d.get("Ürün", "BM12") if d.get("Ürün") in TEKLIF_URUNLERI else "BM12",
            "zemin1": (d.get("Zemin") or "beyaz").lower(), "renkler1": d.get("Baskı renkleri", "siyah"),
            "adet1": adet, "koku": d.get("Koku", "")}


def _talepten_oku(t) -> dict:
    """Atölye talebinden teklif formu ön değerleri. Ürün tanınmazsa boş bırakılır, siz seçersiniz."""
    urun = kurallar.urun_kodu_bul(t["urun"] or "")
    sehir, _, ilce = (x.strip() for x in (t["sehir"] or "").partition("/"))
    koku = next((s.split(":", 1)[1].strip() for s in (t["notlar"] or "").splitlines() if s.startswith("Koku:")), "")
    adet = (t["adet"] or "").strip()
    return {"firma": t["firma"] or t["ad"], "kisi": t["ad"] if t["firma"] else "", "eposta": t["eposta"],
            "teslim_yeri": f"{ilce}, {sehir}" if ilce else sehir, "koku": koku,
            "urun1": urun if urun in TEKLIF_URUNLERI else "", "adet1": adet if adet.isdigit() else ""}


def _form_secenekleri(f) -> list[tg.Secenek]:
    secenekler = []
    for i in (1, 2, 3):
        urun = f.get(f"urun{i}", "")
        if not urun:
            continue
        renkler = [r.strip().lower() for r in f.get(f"renkler{i}", "").replace("+", ",").split(",") if r.strip()]
        adet = f.get(f"adet{i}", "").replace(".", "").strip()
        secenekler.append(tg.Secenek(
            urun=urun, zemin=f.get(f"zemin{i}", "beyaz") or "beyaz", renkler=renkler,
            adet=int(adet) if adet.isdigit() else None, logo_rengi=f.get(f"logo_rengi{i}", "orijinal"),
            arka_baski=f.get(f"arka{i}") == "1", tekrar_siparis=f.get(f"tekrar{i}") == "1"))
    return secenekler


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
    talep = None
    if request.values.get("atolye", type=int):
        with vt.baglanti() as con:
            talep = con.execute("SELECT * FROM atolye_talep WHERE id=?", (request.values.get("atolye", type=int),)).fetchone()
        if not talep:
            abort(404)
        if request.method == "GET":
            on = _talepten_oku(talep)
    if request.method == "GET" and mail_id:
        with vt.baglanti() as con:
            g = con.execute("SELECT teklif_karti, kimden FROM mail WHERE id=?", (mail_id,)).fetchone()
        if g:
            on = _karttan_oku(g["teklif_karti"]) | ({"eposta": g["kimden"]} if g["kimden"] else {})
        if hazir_logolar:
            on["hazir_logo"] = "1"
    if request.method == "POST":
        on = f.to_dict()
        dosya = request.files.get("logo")
        uzanti = Path(dosya.filename or "").suffix.lower() if dosya and dosya.filename else ""
        secilen = f.get("hazir_logo", type=int)
        logo = None
        if uzanti:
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
        if logo:
            try:
                tid = islemler.teklif_olustur(
                    f.get("firma", ""), f.get("eposta", ""), f.get("teslim_yeri", ""), _form_secenekleri(f), logo,
                    kisi=f.get("kisi", ""), koku=f.get("koku", ""), gelen_mail_id=mail_id,
                    musteri_id=talep["musteri_id"] if talep else None)
            except tg.TeklifHatasi as h:
                flash(f"Teklif hazırlanamadı: {h}")
            else:
                if talep:
                    with vt.baglanti() as con:
                        con.execute("UPDATE atolye_talep SET bakildi=1 WHERE id=?", (talep["id"],))
                flash("Teklif hazırlandı. Görseli kontrol edin; uygunsa mail taslağını oluşturun.")
                return redirect(url_for("teklif_goster", tid=tid))
    urunler = {k: fiyatlar()["urunler"][k]["ad"] for k in TEKLIF_URUNLERI}
    return render_template("teklif_yeni.html", on=on, mail_id=mail_id, talep=talep, urunler=urunler,
                           hazir_logolar=[Path(y).name for y in hazir_logolar],
                           zeminler=list(tg.ZEMIN_RGB), logo_renkleri=list(tg.LOGO_RENK),
                           kokular=fiyatlar()["kokular"])


@app.route("/teklif/<int:tid>")
@giris_gerekli
def teklif_goster(tid):
    with vt.baglanti() as con:
        t = con.execute("SELECT * FROM teklif WHERE id=?", (tid,)).fetchone()
        if not t:
            abort(404)
        taslaklar = con.execute("SELECT id, tur, durum, olusturma, gonderim FROM taslak WHERE teklif_id=? ORDER BY id",
                                (tid,)).fetchall()
    return render_template("teklif.html", t=t, satirlar=json.loads(t["satirlar"]), taslaklar=taslaklar,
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
        if islem in ("kabul", "ret", "gonderildi"):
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
    if AYAR.panel_sifresi in VARSAYILAN_SIFRELER:
        print("UYARI: .env içinde PANEL_SIFRESI boş veya varsayılan; kendi şifrenizi yazmadan panele giriş yapılamaz.")
    print("Panel: http://127.0.0.1:5000")
    app.run(host="127.0.0.1", port=5000, debug=False)


if __name__ == "__main__":
    calistir()

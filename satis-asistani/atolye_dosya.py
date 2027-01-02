"""Atölye talebinin logo dosyaları (POST /atolye/dosya): imza ve tür denetimi, saklama, sınırlar, silme.

- Talep her zaman önce ve ayrı gelir (/atolye/talep). Dosya alınamazsa talep etkilenmez.
- Gövde ham dosyadır. İmza = hex(HMAC(anahtar, "<zaman>.<nonce>.<talep>.<sira>.<ad>.<ozet>")); <ad> base64url UTF-8 dosya adı,
  <ozet> gövdenin sha256'sı. Özet burada gövdeden yeniden hesaplanır.
- Her tür kabul edilir; yalnız çalıştırılabilir dosyalar (program, betik, web sayfası) reddedilir. Tanınan türün uzantısı
  dosya adından değil İÇERİĞİNDEN yazılır. Dosya sunucuda hiçbir zaman açılmaz ya da çevrilmez.
- Dosyalar web kökü dışındaki atolye_dosyalari/ klasöründe rastgele adla durur; panelden yalnız indirilir.
- Talep silinince (en geç 1 yıl) dosyası da silinir.
"""
from __future__ import annotations

import base64
import binascii
import hashlib
import hmac
import re
import secrets
from pathlib import Path

import veritabani as vt
from atolye_kapisi import NONCE_KALIBI, Red, ZAMAN_PENCERESI_SN, acik_mi
from ayarlar import AYAR

KLASOR = Path(AYAR.veritabani).resolve().parent / "atolye_dosyalari"
EN_FAZLA_BAYT = 20 * 1024 * 1024
TALEP_SINIRI = 40 * 1024 * 1024
TOPLAM_SINIR = 500 * 1024 * 1024
GUNLUK_SINIR = 150 * 1024 * 1024
RESIMLER = (".png", ".jpg", ".webp")            # teklif görselinde kullanılabilen ve panelde önizlenen türler
YASAK_UZANTI = frozenset("exe dll com scr msi bat cmd ps1 vbs js jar apk sh php phtml htm html hta lnk".split())
YASAK_BASLANGIC = (b"MZ", b"\x7fELF", b"#!", b"<?php")
TALEP_KALIBI = re.compile(r"[A-Za-z0-9_-]{1,100}")


def imza_hesapla(anahtar: str, zaman: str, nonce: str, talep: str, sira: str, ad: str, ozet: str) -> str:
    return hmac.new(anahtar.encode("utf-8"), ".".join((zaman, nonce, talep, sira, ad, ozet)).encode("utf-8"),
                    hashlib.sha256).hexdigest()


def tur_bul(veri: bytes, ad: str = "") -> str:
    """Dosya uzantısı (içeriğe göre) ya da tanınmadıysa ''. Yalnız PDF/PostScript'te ad .ai ise .ai denir."""
    bas = veri[:1024].lstrip(b"\xef\xbb\xbf \t\r\n\x04")
    ai = ad.lower().endswith(".ai")
    if veri.startswith(b"\x89PNG\r\n\x1a\n"):
        return ".png"
    if veri.startswith(b"\xff\xd8\xff"):
        return ".jpg"
    if veri[:4] == b"RIFF" and veri[8:12] == b"WEBP":
        return ".webp"
    if veri.startswith((b"GIF87a", b"GIF89a")):
        return ".gif"
    if veri[:2] == b"BM" and len(veri) > 26 and veri[6:10] == b"\0\0\0\0":
        return ".bmp"
    if veri[4:8] == b"ftyp" and veri[8:12] in (b"avif", b"avis", b"mif1"):
        return ".avif"
    if b"%PDF-" in veri[:1024]:
        return ".ai" if ai else ".pdf"
    if bas.startswith(b"%!PS") or veri.startswith(b"\xc5\xd0\xd3\xc6"):
        return ".ai" if ai else ".eps"
    metin = veri[:65536]
    if metin.startswith((b"\xff\xfe", b"\xfe\xff")):
        metin = metin.decode("utf-16", "ignore").encode("utf-8")
    if (metin.lstrip(b"\xef\xbb\xbf \t\r\n").startswith(b"<") and re.search(rb"<(\w+:)?svg[\s>]", metin)
            and not re.search(rb"<(html|!doctype\s+html)", metin, re.I)):
        return ".svg"
    return ""


def yasak_mi(veri: bytes, ad: str) -> bool:
    return (veri[:1024].lstrip(b"\xef\xbb\xbf \t\r\n").lower().startswith(tuple(x.lower() for x in YASAK_BASLANGIC))
            or ad.rpartition(".")[2].strip().lower() in YASAK_UZANTI)


def _ad_coz(ham: str) -> str:
    try:
        ad = base64.b64decode(ham + "=" * (-len(ham) % 4), altchars=b"-_", validate=True).decode("utf-8")
    except (binascii.Error, UnicodeError, ValueError):
        raise Red(400, "dosya adı okunamadı")
    ad = "".join(c for c in re.split(r"[\\/]", ad)[-1] if c.isprintable()).strip(" .")
    govde, nokta, uzanti = ad.rpartition(".")
    if nokta and len(uzanti) <= 10:             # uzun ad kısalırken uzantısı kaybolmasın
        ad = govde[:119 - len(uzanti)] + "." + uzanti
    return ad[:120] or "logo"


def basliklari_denetle(anahtar: str, b, boyut: int | None, simdi_sn: float) -> dict:
    """Gövde okunmadan ÖNCE yapılan denetim: imzasız istek belleği doldurmasın. b: başlıklar."""
    if not acik_mi(anahtar):
        raise Red(404, "kapalı")
    zaman, nonce, talep, sira, ad, ozet, imza = (b.get(f"X-Atolye-{x}", "") for x in
                                                 ("Zaman", "Nonce", "Talep", "Sira", "Ad", "Ozet", "Imza"))
    if not (zaman.isascii() and zaman.isdigit() and NONCE_KALIBI.match(nonce) and imza.isascii() and imza):
        raise Red(401, "eksik imza")
    if not (TALEP_KALIBI.fullmatch(talep) and re.fullmatch(r"[1-6]", sira) and re.fullmatch(r"[0-9a-f]{64}", ozet)
            and re.fullmatch(r"[A-Za-z0-9_-]{1,700}", ad)):
        raise Red(400, "başlık eksik ya da bozuk")
    if not hmac.compare_digest(imza_hesapla(anahtar, zaman, nonce, talep, sira, ad, ozet), imza.strip().lower()):
        raise Red(401, "imza yanlış")
    if abs(simdi_sn - int(zaman)) > ZAMAN_PENCERESI_SN:
        raise Red(401, "süresi geçmiş")
    if boyut is not None and boyut > EN_FAZLA_BAYT:
        raise Red(413, "çok büyük")
    return {"talep": talep, "sira": int(sira), "ad": _ad_coz(ad), "ozet": ozet, "nonce": nonce}


def _yer_var_mi(con, boyut: int) -> bool:
    toplam = con.execute("SELECT COALESCE(SUM(boyut),0) FROM atolye_dosya").fetchone()[0]
    bugun = con.execute("SELECT COALESCE(SUM(boyut),0) FROM atolye_dosya WHERE zaman>=?", (vt.simdi()[:10],)).fetchone()[0]
    return toplam + boyut <= TOPLAM_SINIR and bugun + boyut <= GUNLUK_SINIR


def kaydet(d: dict, veri: bytes) -> tuple[int, int]:
    """Dosyayı talebine bağlar. Dönüş: (HTTP kodu, panel talep no). 201 kaydedildi, 200 zaten vardı."""
    if len(veri) > EN_FAZLA_BAYT:
        raise Red(413, "çok büyük")
    if not veri or hashlib.sha256(veri).hexdigest() != d["ozet"]:
        raise Red(400, "dosya eksik ya da bozuk geldi")
    if yasak_mi(veri, d["ad"]):
        raise Red(415, "çalıştırılabilir dosya")
    tur = tur_bul(veri, d["ad"]) or ".bin"
    yol, eski_yol = None, None
    try:
        with vt.baglanti() as con:
            con.execute("BEGIN IMMEDIATE")
            t = con.execute("SELECT id FROM atolye_talep WHERE talep_no=? ORDER BY id DESC LIMIT 1", (d["talep"],)).fetchone()
            if not t:
                raise Red(409, "talep henüz yok")
            eski = con.execute("SELECT * FROM atolye_dosya WHERE talep_id=? AND sira=?", (t["id"], d["sira"])).fetchone()
            if eski and eski["ozet"] == d["ozet"] and (KLASOR / eski["dosya"]).exists():
                return 200, t["id"]
            diger = con.execute("SELECT COALESCE(SUM(boyut),0) FROM atolye_dosya WHERE talep_id=? AND sira!=?",
                                (t["id"], d["sira"])).fetchone()[0]
            if diger + len(veri) > TALEP_SINIRI:
                raise Red(413, "talebin dosyaları çok büyük")
            if not _yer_var_mi(con, len(veri)):
                raise Red(507, "yer yok")
            KLASOR.mkdir(parents=True, exist_ok=True, mode=0o700)
            yol = KLASOR / f"{secrets.token_hex(16)}{tur}"
            try:
                yol.write_bytes(veri)
                yol.chmod(0o600)
            except OSError:
                raise Red(507, "diske yazılamadı")
            if eski:
                eski_yol = KLASOR / eski["dosya"]
                con.execute("DELETE FROM atolye_dosya WHERE id=?", (eski["id"],))
            con.execute("INSERT INTO atolye_dosya (talep_id, sira, ad, dosya, boyut, ozet, zaman) VALUES (?,?,?,?,?,?,?)",
                        (t["id"], d["sira"], d["ad"], yol.name, len(veri), d["ozet"], vt.simdi()))
    except BaseException:
        if yol:
            yol.unlink(missing_ok=True)       # kayıt yazılamadıysa sahipsiz dosya kalmasın
        raise
    if eski_yol:
        eski_yol.unlink(missing_ok=True)
    return 201, t["id"]


def listele(con, talep_id: int | None = None) -> dict[int, list[dict]]:
    """Talep no -> dosyaları (sırayla)."""
    sonuc: dict[int, list[dict]] = {}
    kosul, deger = ("WHERE talep_id=?", (talep_id,)) if talep_id else ("", ())
    for r in con.execute(f"SELECT * FROM atolye_dosya {kosul} ORDER BY talep_id, sira", deger):
        uz = Path(r["dosya"]).suffix
        sonuc.setdefault(r["talep_id"], []).append(dict(r) | {"tur": (Path(r["ad"]).suffix if uz == ".bin" else uz)[1:].upper() or "dosya", "resim": uz in RESIMLER})
    return sonuc


def indirme_adi(d: dict) -> str:
    """Müşterinin verdiği ad, içerikten bulunan gerçek uzantıyla (ör. 'logo.jpg' aslında PDF ise 'logo.pdf')."""
    if d["dosya"].endswith(".bin"):
        return d["ad"]
    return (Path(d["ad"]).stem or "logo") + Path(d["dosya"]).suffix


def doluluk(con) -> int:
    """Logo alanının yüzde kaçı dolu."""
    return 100 * con.execute("SELECT COALESCE(SUM(boyut),0) FROM atolye_dosya").fetchone()[0] // TOPLAM_SINIR


def sahipsizleri_sil(con) -> int:
    """Talebi silinmiş dosyaları kayıttan ve diskten kaldırır. Bir saatten yeni dosyaya dokunulmaz (yazılıyor olabilir)."""
    import time
    con.execute("DELETE FROM atolye_dosya WHERE NOT EXISTS (SELECT 1 FROM atolye_talep a WHERE a.id=talep_id)")
    kayitli = {r["dosya"] for r in con.execute("SELECT dosya FROM atolye_dosya")}
    silinen = 0
    for y in KLASOR.glob("*") if KLASOR.exists() else ():
        if y.is_file() and y.name not in kayitli and time.time() - y.stat().st_mtime > 3600:
            y.unlink(missing_ok=True)
            silinen += 1
    return silinen

"""Haftalık şifreli dış yedek: günlük yedeğin şifreli kopyası, hosting dışındaki bir adrese mail olarak gider.

- Kapalıdır; .env içinde DIS_YEDEK_ADRESI yazılınca açılır. Adresi ve YEDEK_SIFRESI'ni Hakan Bey kendisi yazar.
- Şifreleme OpenSSL ile uyumludur (AES-256-CBC, PBKDF2-SHA256, 600.000 tur). Şifreli ZIP kullanılmaz çünkü
  Gmail içi taranamayan şifreli arşivleri engeller. Açmak için (şifre sorulur):
      python calistir.py yedek-coz dosya.zip.enc
  ya da herhangi bir bilgisayarda:
      openssl enc -d -aes-256-cbc -pbkdf2 -iter 600000 -md sha256 -in dosya.zip.enc -out yedek.zip
- Yedek mail sınırını aşarsa yalnız veritabanı gönderilir ve uyarı kaydedilir.
- Müşteriye giden bir mail olmadığı için DENEME_MODU'ndan etkilenmez; Gönderilmiş klasörüne kopyalanmaz.
- Haftada bir: son başarılı gönderimden 7 gün geçmeden yeniden gönderilmez.
"""
from __future__ import annotations

import hashlib
import io
import os
import tempfile
import zipfile
from datetime import timedelta
from pathlib import Path

from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

import eposta
import veritabani as vt
import yedek
from ayarlar import AYAR

TUR = 600_000
BASLIK = b"Salted__"
EN_FAZLA_BAYT = 18 * 1024 * 1024     # Gmail 25 MB sınırı; base64 ile ek ~%37 büyür
EN_AZ_SIFRE = 12
ARALIK_GUN = 7


def _anahtar(sifre: str, tuz: bytes) -> tuple[bytes, bytes]:
    t = hashlib.pbkdf2_hmac("sha256", sifre.encode("utf-8"), tuz, TUR, dklen=48)
    return t[:32], t[32:]


def sifrele(veri: bytes, sifre: str) -> bytes:
    tuz = os.urandom(8)
    anahtar, iv = _anahtar(sifre, tuz)
    dolgu = padding.PKCS7(128).padder()
    sifreli = Cipher(algorithms.AES(anahtar), modes.CBC(iv)).encryptor()
    govde = dolgu.update(veri) + dolgu.finalize()
    return BASLIK + tuz + sifreli.update(govde) + sifreli.finalize()


def coz(veri: bytes, sifre: str) -> bytes:
    if not veri.startswith(BASLIK) or len(veri) < 32:
        raise ValueError("Bu dosya bir HijyenLab şifreli yedeği değil.")
    anahtar, iv = _anahtar(sifre, veri[8:16])
    c = Cipher(algorithms.AES(anahtar), modes.CBC(iv)).decryptor()
    ham = c.update(veri[16:]) + c.finalize()
    try:
        temiz = padding.PKCS7(128).unpadder()
        sonuc = temiz.update(ham) + temiz.finalize()
    except ValueError:
        raise ValueError("Şifre yanlış ya da dosya bozuk.") from None
    if not sonuc.startswith(b"PK"):
        raise ValueError("Şifre yanlış ya da dosya bozuk.")
    return sonuc


def _sadece_veritabani(zip_yolu: Path) -> bytes:
    tampon = io.BytesIO()
    with zipfile.ZipFile(zip_yolu) as kaynak, zipfile.ZipFile(tampon, "w", zipfile.ZIP_DEFLATED) as hedef:
        hedef.writestr("satis.db", kaynak.read("satis.db"))
    return tampon.getvalue()


def _kaydet(basarili: bool, aciklama: str, sadece_db: bool = False, boyut: int | None = None) -> None:
    with vt.baglanti() as con:
        con.execute("INSERT INTO dis_yedek (tarih, basarili, sadece_db, boyut, aciklama) VALUES (?, ?, ?, ?, ?)",
                    (vt.simdi(), int(basarili), int(sadece_db), boyut, aciklama[:500]))


def son_durum() -> dict:
    """Özet sayfası için: açık mı, son başarılı gönderim, son deneme ve gösterilecek uyarı."""
    with vt.baglanti() as con:
        basari = con.execute("SELECT * FROM dis_yedek WHERE basarili=1 ORDER BY id DESC LIMIT 1").fetchone()
        son = con.execute("SELECT * FROM dis_yedek ORDER BY id DESC LIMIT 1").fetchone()
    d = {"acik": bool(AYAR.dis_yedek_adresi), "son_basari": basari["tarih"] if basari else None,
         "sadece_db": bool(basari and basari["sadece_db"]), "uyari": ""}
    if not d["acik"]:
        d["uyari"] = "Haftalık dış yedek kapalı: .env içinde DIS_YEDEK_ADRESI ve YEDEK_SIFRESI yazılmadı."
    elif son and not son["basarili"]:
        d["uyari"] = f"Son dış yedek gönderilemedi ({son['tarih'][:16]}): {son['aciklama']}"
    elif basari and basari["tarih"] < (vt.simdi_dt() - timedelta(days=ARALIK_GUN + 2)).strftime("%Y-%m-%d %H:%M:%S"):
        d["uyari"] = f"Dış yedek {ARALIK_GUN + 2} günden uzun süredir gönderilmedi (son: {basari['tarih'][:10]})."
    elif d["sadece_db"]:
        d["uyari"] = "Son dış yedek büyük olduğu için yalnız veritabanı gönderildi (resimler hosting yedeğinde)."
    return d


def haftalik_dis_yedek(ilerleme=print, zorla: bool = False) -> str:
    if not AYAR.dis_yedek_adresi:
        return "kapalı (DIS_YEDEK_ADRESI boş)"
    if len(AYAR.yedek_sifresi) < EN_AZ_SIFRE:
        aciklama = f"YEDEK_SIFRESI boş ya da {EN_AZ_SIFRE} karakterden kısa; yedek gönderilmedi."
        _kaydet(False, aciklama)
        raise RuntimeError(aciklama)
    with vt.is_kilidi("dis_yedek"):
        if not zorla:
            sinir = (vt.simdi_dt() - timedelta(days=ARALIK_GUN)).strftime("%Y-%m-%d %H:%M:%S")
            with vt.baglanti() as con:
                if con.execute("SELECT 1 FROM dis_yedek WHERE basarili=1 AND tarih > ?", (sinir,)).fetchone():
                    return "bu hafta zaten gönderildi"
        try:
            kaynak = (yedek.yedekleri_listele() or [None])[0] or yedek.yedek_al(ilerleme)
            veri, sadece_db = kaynak.read_bytes(), False
            sifreli = sifrele(veri, AYAR.yedek_sifresi)
            if len(sifreli) > EN_FAZLA_BAYT:
                veri, sadece_db = _sadece_veritabani(kaynak), True
                sifreli = sifrele(veri, AYAR.yedek_sifresi)
                if len(sifreli) > EN_FAZLA_BAYT:
                    raise RuntimeError(f"Veritabanı bile mail sınırından büyük ({len(sifreli) // 1048576} MB).")
            gun = vt.simdi_dt().strftime("%Y%m%d")
            metin = (f"HijyenLab satış paneli haftalık şifreli yedeği ({kaynak.name}).\n\n"
                     + ("DİKKAT: Yedek mail sınırından büyük olduğu için YALNIZ VERİTABANI gönderildi; teklif "
                        "görselleri ve mail ekleri hosting'deki günlük yedekte duruyor.\n\n" if sadece_db else "")
                     + "Açmak için YEDEK_SIFRESI gerekir. Panelin kurulu olduğu yerde:\n"
                       "  python calistir.py yedek-coz <dosya>\n"
                       "ya da herhangi bir bilgisayarda:\n"
                       f"  openssl enc -d -aes-256-cbc -pbkdf2 -iter {TUR} -md sha256 -in <dosya> -out yedek.zip\n\n"
                       "Bu mail otomatik gönderildi; cevap vermeyin.")
            with tempfile.TemporaryDirectory() as gecici:
                dosya = Path(gecici) / f"hijyenlab-yedek-{gun}.zip.enc"
                dosya.write_bytes(sifreli)
                msg = eposta.mail_olustur(AYAR.dis_yedek_adresi, f"HijyenLab haftalık yedek {gun}", metin,
                                          ekler=[str(dosya)])
            eposta.smtp_ile_gonder(msg)
        except Exception as h:
            _kaydet(False, str(h))
            raise
        _kaydet(True, kaynak.name, sadece_db, len(sifreli))
        return f"gönderildi ({len(sifreli) // 1024} KB{', yalnız veritabanı' if sadece_db else ''})"

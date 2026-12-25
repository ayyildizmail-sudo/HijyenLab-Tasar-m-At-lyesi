"""Atölye'den gelecek talepler için kapalı giriş kapısı (POST /atolye/talep).

- .env içinde ATOLYE_ANAHTARI boşsa (veya 32 karakterden kısaysa) kapı KAPALIDIR: adres "sayfa yok" (404) döner.
- Açıksa yalnız bu anahtarla imzalanmış istekler kabul edilir (HMAC-SHA256).
  İmza = hex(HMAC(anahtar, "<zaman>.<tek_kullanimlik>." + gövde)), başlıklar:
  X-Atolye-Zaman (unix saniye), X-Atolye-Nonce (16-64 harf/rakam), X-Atolye-Imza.
- Zamanı 5 dakikadan eski/ileri istek ve daha önce kullanılmış nonce reddedilir (tekrar gönderme işe yaramaz).
- Aynı talep yeniden gönderilirse (nottaki "Atölye talep no" ve bütün alanlar aynı) ikinci kayıt açılmaz, yine 200 döner.
- Müşteri izni (musteri_izni: true) yoksa talep alınmaz.
- Gelen talep HİÇBİR ŞEY GÖNDERMEZ: müşteri kaydı açılır (varsa ona bağlanır) ve mail adresi varsa "talebinizi aldık"
  taslağı onay bekleyenlere düşer (islemler.atolye_talebini_isle).
"""
import hashlib
import hmac
import json
import re

EN_AZ_ANAHTAR = 32
ZAMAN_PENCERESI_SN = 5 * 60
EN_FAZLA_GOVDE = 64 * 1024
TALEP_NO_KALIBI = re.compile(r"^Atölye talep no:[ \t]*(\S{1,100})[ \t]*$", re.M)
NONCE_KALIBI = re.compile(r"^[A-Za-z0-9_-]{16,64}$")
# Kabul edilen alanlar ve en fazla uzunlukları; başka alan kaydedilmez
ALANLAR = {"firma": 200, "ad": 200, "eposta": 200, "telefon": 40, "sehir": 100,
           "urun": 200, "adet": 40, "not": 4000, "tasarim_no": 100}


class Red(Exception):
    """Reddedilen istek; .kod HTTP durum kodu."""
    def __init__(self, kod: int, sebep: str):
        super().__init__(sebep)
        self.kod = kod


def acik_mi(anahtar: str) -> bool:
    return len(anahtar or "") >= EN_AZ_ANAHTAR


def imza_hesapla(anahtar: str, zaman: str, nonce: str, govde: bytes) -> str:
    return hmac.new(anahtar.encode("utf-8"), f"{zaman}.{nonce}.".encode("ascii") + govde,
                    hashlib.sha256).hexdigest()


def dogrula(anahtar: str, zaman: str, nonce: str, imza: str, govde: bytes, simdi_sn: float) -> dict:
    """İmzayı, zamanı ve içeriği denetler; temizlenmiş talebi döndürür. Uymazsa Red fırlatır.
    (Tekrar gönderme denetimi veritabanında yapılır: veritabani.atolye_nonce_kullan.)"""
    if not acik_mi(anahtar):
        raise Red(404, "kapalı")
    if len(govde) > EN_FAZLA_GOVDE:
        raise Red(413, "çok büyük")
    if not (zaman.isdigit() and NONCE_KALIBI.match(nonce or "") and imza):
        raise Red(401, "eksik imza")
    beklenen = imza_hesapla(anahtar, zaman, nonce, govde)
    if not hmac.compare_digest(beklenen, imza.strip().lower()):
        raise Red(401, "imza yanlış")
    if abs(simdi_sn - int(zaman)) > ZAMAN_PENCERESI_SN:
        raise Red(401, "süresi geçmiş")
    try:
        veri = json.loads(govde.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        raise Red(400, "geçersiz JSON")
    if not isinstance(veri, dict):
        raise Red(400, "geçersiz JSON")
    if veri.get("musteri_izni") is not True:
        raise Red(422, "müşteri izni yok")
    temiz = {}
    for ad, uzunluk in ALANLAR.items():
        deger = veri.get(ad, "")
        if isinstance(deger, (int, float)) and not isinstance(deger, bool):
            deger = str(deger)
        temiz[ad] = deger.strip()[:uzunluk] if isinstance(deger, str) else ""
    if not (temiz["eposta"] or temiz["telefon"]):
        raise Red(422, "iletişim bilgisi yok")
    # Numara, not kısaltılmadan ÖNCE okunur: uzun notun sonunda olsa da kaybolmaz
    ham_not = veri.get("not") if isinstance(veri.get("not"), str) else ""
    numaralar = TALEP_NO_KALIBI.findall(ham_not.replace("\r\n", "\n"))
    temiz["talep_no"] = numaralar[-1] if numaralar else ""
    return temiz

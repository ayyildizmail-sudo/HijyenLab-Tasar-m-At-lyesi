"""Ayarları .env dosyasından okur. Şifreler koda asla yazılmaz."""
import json
import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

KLASOR = Path(__file__).resolve().parent
load_dotenv(KLASOR / ".env")


def _bool(ad: str, varsayilan: str = "0") -> bool:
    return os.getenv(ad, varsayilan).strip().lower() in ("1", "evet", "true", "yes")


@dataclass(frozen=True)
class Ayarlar:
    mail_adresi: str = os.getenv("MAIL_ADRESI", "info@hijyenlab.com")
    mail_sifresi: str = os.getenv("MAIL_SIFRESI", "")
    imap_sunucu: str = os.getenv("IMAP_SUNUCU", "")
    imap_port: int = int(os.getenv("IMAP_PORT", "993"))
    smtp_sunucu: str = os.getenv("SMTP_SUNUCU", "")
    smtp_port: int = int(os.getenv("SMTP_PORT", "465"))
    smtp_guvenlik: str = os.getenv("SMTP_GUVENLIK", "ssl")
    gonderen_adi: str = os.getenv("GONDEREN_ADI", "HijyenLab")
    gonderilmis_klasoru: str = os.getenv("GONDERILMIS_KLASORU", "")  # boşsa otomatik bulunur
    deneme_modu: bool = _bool("DENEME_MODU", "1")
    gunluk_tanitim_limiti: int = int(os.getenv("GUNLUK_TANITIM_LIMITI", "10"))
    alan_adi_gunluk_limit: int = int(os.getenv("ALAN_ADI_GUNLUK_LIMIT", "1"))
    gonderim_penceresi: bool = _bool("GONDERIM_PENCERESI", "1")
    hatirlatma_gun: int = int(os.getenv("HATIRLATMA_GUN", "10"))
    teklif_takip_gun: int = int(os.getenv("TEKLIF_TAKIP_GUN", "10"))
    # Olumlu cevaba eklenecek sektör sayfaları ve katalog (varsayılan: depodaki tanitim/ klasörü)
    tanitim_klasoru: str = os.getenv("TANITIM_KLASORU") or str(Path(__file__).resolve().parents[1] / "tanitim")
    # Ticari ileti alt bilgisinde gönderenin tanıtıcı bilgileri (6563 / Yönetmelik)
    # (vergi levhasından: İKA Kurumsal Tedarik Hizmetleri Limited Şirketi)
    firma_mersis: str = os.getenv("FIRMA_MERSIS", "0470133161800001")   # şirket kaşesinden
    firma_vergi: str = os.getenv("FIRMA_VERGI", "Zincirlikuyu V.D. 4701331618")
    firma_adres: str = os.getenv("FIRMA_ADRES", "Esentepe Mah. Talat Paşa Cad. No: 5 İç Kapı No: 6 Şişli / İstanbul")
    panel_sifresi: str = os.getenv("PANEL_SIFRESI", "")
    # Panelin önünde ziyaretçi IP'sini kendisi yazan bir vekil (ör. Cloudflare turuncu bulut) varsa 1; yoksa 0.
    guvenilen_vekil: int = int(os.getenv("GUVENILEN_VEKIL") or "0")
    cikis_url_kok: str = os.getenv("CIKIS_URL_KOK", "")  # ör. https://panel.hijyenlab.com/cik
    veritabani: str = os.getenv("VERITABANI", str(KLASOR / "satis.db"))
    profil_dosyasi: str = os.getenv("PROFIL_DOSYASI", str(KLASOR / "firma_profili.md"))
    fiyat_dosyasi: str = os.getenv("FIYAT_DOSYASI", str(KLASOR / "fiyatlar.json"))
    dis_yedek_adresi: str = os.getenv("DIS_YEDEK_ADRESI", "").strip()   # boşsa haftalık dış yedek kapalı
    yedek_sifresi: str = os.getenv("YEDEK_SIFRESI", "")
    atolye_anahtari: str = os.getenv("ATOLYE_ANAHTARI", "").strip()   # boşsa Atölye kapısı kapalı (404)
    guven_esigi: float = float(os.getenv("GUVEN_ESIGI", "0.7"))
    user_agent: str = os.getenv("USER_AGENT", "HijyenLabSatisAsistani/1.0 (+https://hijyenlab.com)")
    tarama_bekleme_sn: float = float(os.getenv("TARAMA_BEKLEME_SN", "2"))


AYAR = Ayarlar()


def _profil_ham() -> tuple[dict, str]:
    """Ön bilgi bloğunu (--- ... ---) ve gövdeyi ayırır."""
    metin = Path(AYAR.profil_dosyasi).read_text(encoding="utf-8")
    meta: dict[str, str] = {}
    if metin.startswith("---"):
        _, blok, metin = metin.split("---", 2)
        for satir in blok.strip().splitlines():
            if ":" in satir:
                k, v = satir.split(":", 1)
                meta[k.strip().lower()] = v.strip()
    return meta, metin.strip()


def fiyatlar() -> dict:
    return json.loads(Path(AYAR.fiyat_dosyasi).read_text(encoding="utf-8"))


def _adet(n: int) -> str:
    return f"{n:,}".replace(",", ".")


def urun_tablosu() -> str:
    """fiyatlar.json'dan FİYATSIZ ürün tablosu (fiyat modele hiç verilmez)."""
    satirlar = ["| Ürün | Kod | Koli içi | En az sipariş (beyaz / renkli zemin) |", "|---|---|---|---|"]
    for kod, u in fiyatlar()["urunler"].items():
        en_az = (_adet(u["min_beyaz"]) if u["min_beyaz"] == u["min_renkli"]
                 else f"{_adet(u['min_beyaz'])} / {_adet(u['min_renkli'])}")
        satirlar.append(f"| {u['ad']} | {kod} | {_adet(u['koli_ici'])} | {en_az} |")
    return "\n".join(satirlar)


def firma_profili() -> str:
    return _profil_ham()[1].replace("{{URUN_TABLOSU}}", urun_tablosu())


def profil_surumu() -> str:
    return _profil_ham()[0].get("profil_surumu", "bilinmiyor")


def fiyat_paylasilabilir() -> bool:
    return _profil_ham()[0].get("fiyat_paylasilabilir", "hayir").lower() == "evet"

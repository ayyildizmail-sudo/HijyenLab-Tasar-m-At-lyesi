"""Kurulum paketini git'teki güncel dosyalardan üretir.

  HijyenLab_Webmaster.zip              -> WEBMASTER'A GİDEN TEK DOSYA: uygulama + kur.sh + BENI_OKU.txt
                                          + Türkçe PDF'ler + tanıtım videosu (tek maile sığar)
  HijyenLab_Satis_Asistani_Kurulum.zip -> tam arşiv (İngilizce materyaller dahil; göndermek gerekmez)

Kullanım (depo kökünden): python kurulum/paket_olustur.py
- Yalnız git'te izlenen dosyalar girer; .env, satis.db, ekler/, __pycache__ asla girmez.
- Gmail .js içeren ZIP'i engellediği için .js dosyaları .js.txt adıyla konur.
- Webmaster paketi: uygulamanın tüm kodu + çalışması için gerekenler (testler bu paketle tek başına geçer).
"""
import subprocess
import zipfile
from pathlib import Path

KOK = Path(__file__).resolve().parents[1]
CIKTI = KOK / "kurulum"
ON = "hijyenlab-satis-asistani/"
YASAK = (".env", "satis.db", "/ekler/", "__pycache__", ".pyc", "/yedekler/", "/atolye_dosyalari/")
YASAK += ("HijyenLab_kucuk_paketten_buyuk_havlu.mp4",   # eski video: müşteri kararıyla pakette yok
          "/video/gorsel/")                             # video ara görselleri (araclar/video_gorselleri.py üretir)


def dosyalar():
    liste = subprocess.run(["git", "ls-files", "satis-asistani", "tanitim"], cwd=KOK,
                           capture_output=True, text=True, check=True).stdout.split("\n")
    for y in filter(None, liste):
        if any(k in y for k in YASAK) and not y.endswith(".env.example"):
            continue
        hedef = y[:-3] + ".js.txt" if y.endswith(".js") else y
        yield KOK / y, ON + hedef
    yield KOK / "docs" / "WEBMASTER_KURULUM.md", ON + "KURULUM.md"
    yield KOK / "docs" / "WEBMASTER_BENI_OKU.txt", ON + "BENI_OKU.txt"
    yield KOK / "kurulum" / "kur.sh", ON + "kur.sh"


# İngilizce PDF'ler webmaster paketine girmez (tam arşivde var)
INGILIZCE_PDF = ("hijyenlab-wet-towels-wet-wipes-catalogue.pdf", "hijyenlab-hotel-wet-towels-oshibori.pdf",
                 "hijyenlab-restaurant-custom-wet-wipes.pdf", "hijyenlab-salon-barber-hot-towels.pdf",
                 "hijyenlab-wholesale-branded-wet-wipes.pdf")


def birinci_parcada_mi(ad: str) -> bool:
    y = ad[len(ON):]
    if y.startswith("satis-asistani/") or y in ("KURULUM.md", "BENI_OKU.txt", "kur.sh"):
        return True
    if not y.startswith("tanitim/"):
        return False
    t = y[len("tanitim/"):]
    if t.endswith(INGILIZCE_PDF):
        return False
    if "_en" in t.lower():
        return t.endswith((".html", ".py", ".txt"))   # İngilizce görseller sonraki parçalarda
    if "/" not in t:                                     # katalog, referanslar, js.txt betikleri, PDF'ler
        return True
    return t.startswith(("araclar/", "sektor/", "varliklar/bos_mockup/")) or t in (
        "varliklar/hijyenlab_logo.png", "varliklar/hijyenlab_logo.svg", "varliklar/iletisim_ornek.png",
        "varliklar/logonuz_beyaz.png", "varliklar/logonuz_siyah.png", "video/animasyon.html",
        "video/HijyenLab_tanitim.mp4", "video/HijyenLab_tanitim_kapak.jpg")


def yaz(yol: Path, ogeler):
    with zipfile.ZipFile(yol, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for kaynak, ad in ogeler:
            z.write(kaynak, ad)


if __name__ == "__main__":
    hepsi = sorted(dosyalar(), key=lambda x: x[1])
    for eski in CIKTI.glob("HijyenLab_Satis_Asistani_Kurulum*.zip"):
        eski.unlink()
    yaz(CIKTI / "HijyenLab_Satis_Asistani_Kurulum.zip", hepsi)

    web = [o for o in hepsi if birinci_parcada_mi(o[1])]
    yol = CIKTI / "HijyenLab_Webmaster.zip"
    for eski in CIKTI.glob("HijyenLab_Webmaster*.zip"):
        eski.unlink()
    yaz(yol, web)
    print(f"{yol.name}: {len(web)} dosya, {yol.stat().st_size / 1e6:.1f} MB  <- webmaster'a giden tek dosya")
    tam = CIKTI / "HijyenLab_Satis_Asistani_Kurulum.zip"
    print(f"{tam.name}: {len(hepsi)} dosya, {tam.stat().st_size / 1e6:.1f} MB")

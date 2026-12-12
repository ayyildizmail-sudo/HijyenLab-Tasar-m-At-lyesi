"""Kurulum paketini git'teki güncel dosyalardan üretir: tam ZIP + mail ekine sığan parçalar.

Kullanım (depo kökünden): python kurulum/paket_olustur.py
- Yalnız git'te izlenen dosyalar girer; .env, satis.db, ekler/, __pycache__ asla girmez.
- Gmail .js içeren ZIP'i engellediği için .js dosyaları .js.txt adıyla konur.
- Parça 1: uygulamanın tüm kodu + çalışması için gerekenler (testler bu parçayla tek başına geçer).
  Diğer parçalar: görseller, İngilizce PDF'ler ve videolar (her parça 14 MB altında).
"""
import subprocess
import zipfile
from pathlib import Path

KOK = Path(__file__).resolve().parents[1]
CIKTI = KOK / "kurulum"
ON = "hijyenlab-satis-asistani/"
SINIR = 14 * 1024 * 1024
YASAK = (".env", "satis.db", "/ekler/", "__pycache__", ".pyc", "/yedekler/")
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
    yield KOK / "docs" / "WEBMASTER_SITE_DEGISIKLIKLERI.md", ON + "SITE_DUZELTMELERI.md"


def birinci_parcada_mi(ad: str) -> bool:
    y = ad[len(ON):]
    if y.startswith("satis-asistani/") or y in ("KURULUM.md", "SITE_DUZELTMELERI.md"):
        return True
    if not y.startswith("tanitim/"):
        return False
    t = y[len("tanitim/"):]
    if "_en" in t.lower() or "catalogue_en" in t.lower():
        return t.endswith((".html", ".py", ".txt"))   # İngilizce PDF ve görseller sonraki parçalarda
    if "/" not in t:                                     # katalog, referanslar, js.txt betikleri, PDF'ler
        return True
    return t.startswith(("araclar/", "sektor/", "varliklar/bos_mockup/")) or t in (
        "varliklar/hijyenlab_logo.png", "varliklar/hijyenlab_logo.svg", "varliklar/iletisim_ornek.png",
        "varliklar/logonuz_beyaz.png", "varliklar/logonuz_siyah.png", "video/animasyon.html")


def yaz(yol: Path, ogeler):
    with zipfile.ZipFile(yol, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for kaynak, ad in ogeler:
            z.write(kaynak, ad)


if __name__ == "__main__":
    hepsi = sorted(dosyalar(), key=lambda x: x[1])
    for eski in CIKTI.glob("HijyenLab_Satis_Asistani_Kurulum*.zip"):
        eski.unlink()
    yaz(CIKTI / "HijyenLab_Satis_Asistani_Kurulum.zip", hepsi)

    bir = [o for o in hepsi if birinci_parcada_mi(o[1])]
    kalan = sorted((o for o in hepsi if not birinci_parcada_mi(o[1])), key=lambda o: -o[0].stat().st_size)
    parcalar = [bir]
    kutular: list[list] = []
    for o in kalan:                                      # en büyükten başlayıp ilk sığan parçaya koy
        boyut = o[0].stat().st_size
        for k in kutular:
            if sum(x[0].stat().st_size for x in k) + boyut <= SINIR:
                k.append(o)
                break
        else:
            kutular.append([o])
    parcalar += [sorted(k, key=lambda x: x[1]) for k in kutular]
    n = len(parcalar)
    for i, p in enumerate(parcalar, 1):
        yol = CIKTI / f"HijyenLab_Satis_Asistani_Kurulum_Parca{i}_{n}.zip"
        yaz(yol, p)
        print(f"{yol.name}: {len(p)} dosya, {yol.stat().st_size / 1e6:.1f} MB")
    tam = CIKTI / "HijyenLab_Satis_Asistani_Kurulum.zip"
    print(f"{tam.name}: {len(hepsi)} dosya, {tam.stat().st_size / 1e6:.1f} MB")

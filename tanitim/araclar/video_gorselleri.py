"""Tanıtım videosu için saydam zeminli, gölgeli paket görselleri (hepsi aynı ürün: 25×30 rulo, BM12, paket 17 cm).

Kullanım (tanitim/ klasöründen):  python araclar/video_gorselleri.py
Çıktı: video/gorsel/*.png  (video/animasyon.html kullanır)
Kural: yalnız gerçek boş mockup (mockup.py), beyaz kart/zemin yok, her zamanki 3 katmanlı gölge.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

KOK = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(KOK / "araclar"))
import mockup as M  # noqa: E402
from tum_cesitler import KOYULASTIR, ZEMIN, koyu_logo  # noqa: E402

LOGO = KOK / "varliklar" / "kurumsal_logolar"
CIKTI = KOK / "video" / "gorsel"
URUN = "BM12"
NOVIKOV_KIRMIZI = ZEMIN["novikov"]

# s5 referans ızgarası (3×3; beyaz ve renkli zeminli karışık) ve s7 kapanış paketleri
REFERANS = ["ciragan", "fourseasons", "hilton", "mandarin", "novikov", "rixos", "merit", "akbank", "ibb"]
KAPANIS = ["mandarin", "novikov", "titanic"]


def renkle(logo: Path, renk, ad: str) -> Path:
    """Beyaz logoyu tek renge boyar (beyaz pakete kırmızı Novikov logosu için)."""
    A = np.array(Image.open(logo).convert("RGBA")).astype(float)
    A[..., :3] = renk
    hedef = CIKTI / f"_{ad}.png"
    Image.fromarray(A.astype("uint8"), "RGBA").save(hedef)
    return hedef


def logolu(ad: str, cikti: str, zemin=None, logo: Path | None = None):
    kaynak = logo or LOGO / f"{ad}.png"
    if logo is None and ad in KOYULASTIR:
        kaynak = koyu_logo(kaynak, KOYULASTIR[ad])
    hedef = CIKTI / cikti
    M.urun_mockup(URUN, kaynak, hedef, zemin=zemin or ZEMIN.get(ad, (255, 255, 255)), seffaf=True)
    return hedef


def main():
    CIKTI.mkdir(parents=True, exist_ok=True)
    M.mock(M.paket(URUN), None, CIKTI / "rulo_bos.png", 0, seffaf=True)
    # kumaş: doku fotoğrafının yalnız iç kısmı (beyaz kenar ve fotoğraftaki gölge alınmaz; gölge videoda verilir)
    Image.open(KOK / "gorseller" / "doku_nonwoven.jpg").convert("RGB").crop((150, 180, 1170, 1200)).save(
        CIKTI / "kumas.jpg", quality=92)
    logolu("novikov", "novikov_beyaz.png", zemin=(255, 255, 255),
           logo=renkle(LOGO / "novikov.png", NOVIKOV_KIRMIZI, "novikov_kirmizi_logo"))
    logolu("novikov", "novikov_renkli.png")
    for ad in sorted(set(REFERANS + KAPANIS)):
        logolu(ad, f"ref_{ad}.png")
    for f in list(CIKTI.glob("_*.png")) + list(CIKTI.glob("*.zemin.png")) + list((KOK / "varliklar" / "cesitler").glob("_*_koyu.png")):
        f.unlink()
    boy = {Image.open(f).size for f in CIKTI.glob("*.png")}  # paketler aynı boyda olmalı
    print("hazır:", len(list(CIKTI.glob("*.png"))), "görsel, boyutlar:", boy)


if __name__ == "__main__":
    main()

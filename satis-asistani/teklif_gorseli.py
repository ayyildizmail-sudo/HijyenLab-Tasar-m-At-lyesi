"""Fiyat teklifi görseli: seçenekler → mockup(lar) → telefon ekranı JPG.

Hakan Bey'in kalıcı teklif şablonu (KURALLAR.md) birebir uygulanır:
900×1950 px sayfa, 2× → 1800×3900 JPG; zemin #DEE5F9, çizgi #1638C4, yazı #0B2286.
Rakamlar YALNIZ teklif_hesapla.py'den gelir; elle tutar yazılmaz.

Görsel Pillow ile doğrudan çizilir: Chrome/tarayıcı, internet ya da başka bir program gerekmez.
Yazı tipi pakette gelir (fontlar/Inter, SIL OFL lisanslı; Türkçe karakterleri eksiksiz).
"""
from __future__ import annotations

import sys
import unicodedata
from dataclasses import dataclass, field
from datetime import date, timedelta
from functools import lru_cache
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

import teklif_hesapla as TH
from ayarlar import fiyatlar

KLASOR = Path(__file__).resolve().parent
TANITIM = KLASOR.parent / "tanitim"
sys.path.insert(0, str(TANITIM / "araclar"))
import mockup as M  # noqa: E402  (gerçek boş paketler: tanitim/varliklar/bos_mockup)

HL_LOGO = TANITIM / "varliklar" / "hijyenlab_logo.png"

# Ürün etiketleri. Nonwoven ürünlerde gramaj YAZILMAZ (Hakan Bey'in kuralı).
OZELLIK = {
    "BM12": ["Nonwoven, çapraz doku", "Tekli ambalaj", "50 mikron OPP (16 × 17 cm)", "400 adet/koli"],
    "BM11": ["Nonwoven, çapraz doku", "Tekli ambalaj", "50 mikron OPP (16 × 17 cm)", "400 adet/koli"],
    "BM13": ["Nonwoven, çapraz doku", "Tekli ambalaj", "50 mikron OPP (16 × 17 cm)", "400 adet/koli"],
    "BM15": ["Nonwoven, çapraz doku", "Tekli ambalaj", "50 mikron OPP", "500 adet/koli"],
    "BM545": ["Katlı", "Nonwoven, çapraz doku", "50 mikron OPP (14 × 19 cm)", "625 adet/koli"],
    "BM21": ["Nonwoven", "Triplex ambalaj", "Tekli paket", "1.000 adet/koli"],
}
KOKULAR = "Flambeau, Yeşil Çay, Bodrum Mandalinası, Limon"
ODEME = "%50 ön ödeme, kalan %50 ürün fotoğrafları paylaşıldıktan sonra sevk öncesi."
ZEMIN_RGB = {"beyaz": (255, 255, 255), "siyah": (0, 0, 0), "lacivert": (11, 40, 80), "kırmızı": (196, 24, 32),
             "yeşil": (20, 110, 60), "mavi": (20, 90, 170), "bordo": (110, 20, 35), "kahverengi": (90, 55, 30),
             "gri": (120, 120, 125), "turuncu": (230, 110, 20), "sarı": (245, 195, 0), "mor": (90, 40, 120)}
# Teklif formundaki baskı rengi kutucukları. Beyaz klişe sayılmaz.
BASKI_RENKLERI = ["siyah", "lacivert", "mavi", "kırmızı", "bordo", "yeşil", "sarı", "turuncu", "mor", "pembe", "kahverengi",
                  "gri", "altın", "gümüş", "beyaz"]


def hex_rgb(kod: str) -> tuple[int, int, int] | None:
    k = (kod or "").strip().lstrip("#")
    try:
        return (int(k[:2], 16), int(k[2:4], 16), int(k[4:], 16)) if len(k) == 6 else None
    except ValueError:
        return None


def en_yakin_zemin(kod: str) -> str:
    """'#1e6b3a' -> 'yeşil': müşterinin seçtiği tonun adı (beyaz hariç; renkli zemin renkli kalır)."""
    rgb = hex_rgb(kod)
    if not rgb:
        return ""
    return min((ad for ad in ZEMIN_RGB if ad != "beyaz"),
               key=lambda ad: sum((a - b) ** 2 for a, b in zip(rgb, ZEMIN_RGB[ad])))


LOGO_RENK = {"siyah": (20, 20, 20), "beyaz": (255, 255, 255), "lacivert": (11, 40, 80), "kırmızı": (214, 30, 36),
             "altın": (196, 154, 32), "yeşil": (20, 110, 60)}

@dataclass
class Secenek:
    urun: str
    zemin: str = "beyaz"
    renkler: list[str] = field(default_factory=lambda: ["siyah"])   # baskı renkleri (beyaz sayılmaz)
    adet: int | None = None
    logo_rengi: str = "orijinal"            # orijinal | siyah | beyaz | lacivert ...
    arka_baski: bool = False                # arka yüze de aynı logo (yarım alan)
    tekrar_siparis: bool = False
    cmyk: bool = False
    etiket: str = ""
    baskisiz: bool = False                  # hiç baskı yok: klişe ve logo yok, en az bir koli
    zemin_hex: str = ""                     # müşterinin tam zemin tonu (#rrggbb); boşsa zemin adının rengi


class TeklifHatasi(ValueError):
    """Kullanıcıya gösterilecek, anlaşılır hata."""


# --- Logo -------------------------------------------------------------------------

def logo_hazirla(kaynak: Path, hedef: Path, renk: str = "orijinal") -> Path:
    """Müşteri logosunu şeffaf zemine alır; istenirse tek düz renge çevirir.
    Şeffaf PNG geldiyse olduğu gibi kullanılır; değilse açık/koyu zemin otomatik ayrılır."""
    im = Image.open(kaynak)
    if im.mode in ("RGBA", "LA") and np.array(im.convert("RGBA"))[..., 3].min() < 250:
        im = im.convert("RGBA")
    else:
        L = np.array(im.convert("RGB")).astype(float)
        kenar = np.concatenate([L[0], L[-1], L[:, 0], L[:, -1]]).mean()
        if kenar > 128:     # açık zemin: koyuluk = opaklık
            alfa = np.clip((255 - L.min(2)) / 120, 0, 1)
        else:               # koyu zemin: parlaklık = opaklık
            alfa = np.clip((L.max(2) - 40) / 150, 0, 1)
        im = Image.fromarray(np.dstack([L, alfa * 255]).astype("uint8"), "RGBA")
    kutu = im.getbbox()
    if not kutu:
        raise TeklifHatasi("Logo dosyasında görünen bir şekil bulunamadı.")
    im = im.crop(kutu)
    if renk in LOGO_RENK:
        A = np.array(im)
        A[..., :3] = LOGO_RENK[renk]
        im = Image.fromarray(A, "RGBA")
    if max(im.size) < 600:  # küçük logoyu büyüt (baskı alanında bulanık durmasın)
        k = 600 / max(im.size)
        im = im.resize((int(im.width * k), int(im.height * k)), Image.LANCZOS)
    im.save(hedef)
    return hedef


# --- Isıtıcı dolap ------------------------------------------------------------------

EN_FAZLA_ISITICI = 100


def isitici_hazirla(adet: int | None, tutar: float | None, urun_kodlari: list[str]) -> dict | None:
    """Teklife eklenen ısıtıcı dolap. tutar: TL, KDV hariç, kargo dahil; toplama girer. tutar yoksa dolar fiyatı
    yazılır ve toplama girmez (panel kur bilmez). Havluyla birlikte indirimli fiyat geçerlidir."""
    if not adet:
        return None
    if not 1 <= adet <= EN_FAZLA_ISITICI:
        raise TeklifHatasi(f"Isıtıcı adedi 1 ile {EN_FAZLA_ISITICI} arasında olmalı.")
    u = fiyatlar()["ek_urunler"]["ISITICI_RTD23A"]
    indirimli = any(k != "BM21" for k in urun_kodlari)
    kargo = u["kargo_tl"] * adet
    if tutar is not None and tutar <= kargo:
        raise TeklifHatasi("Isıtıcı tutarı çok düşük: toplam TL tutarını yazın (KDV hariç, kargo dahil).")
    return {"adet": adet, "tutar": tutar, "usd": u["havluyla_fiyat"] if indirimli else u["fiyat"], "kargo": kargo,
            "indirimli": indirimli}


def _isitici_satiri(i: dict) -> tuple[str, str]:
    ad = f"Isıtıcı ({i['adet']} adet" + (", %10 indirimli" if i["indirimli"] else "")
    if i["tutar"] is None:
        return ad + ")", f"{TH.tl(i['usd'] * i['adet'])} $ + {TH.tl(i['kargo'])} TL kargo"
    return ad + ", kargo dahil)", f"{TH.tl(i['tutar'])} TL"


# --- Hesap ----------------------------------------------------------------

def _renk_metni(renkler: list[str], zemin: str) -> str:
    adlar = [r for r in renkler if r.strip().lower() != "beyaz"]
    if zemin.lower() != "beyaz":
        adlar = [f"{zemin} zemin"] + adlar
    return " + ".join(adlar) or "baskısız"


def _hesap(s: Secenek, teslim: str):
    u = fiyatlar()["urunler"].get(s.urun)
    if not u:
        raise TeklifHatasi(f"Bilinmeyen ürün: {s.urun}")
    if u.get("beyaz") is None:
        raise TeklifHatasi(f"{u['ad']}: fiyat otomatik hesaplanmaz ({u.get('not', 'teklif ile')}).")
    if not s.baskisiz and not s.renkler and not s.cmyk:
        raise TeklifHatasi("Baskı renklerini işaretleyin (ürün baskısızsa 'Baskısız' kutusunu).")
    if not s.baskisiz and s.zemin.strip().lower() == "beyaz" and not s.cmyk and set(s.renkler) <= {"beyaz"}:
        raise TeklifHatasi("Beyaz zeminde beyaz baskı görünmez; baskı rengini işaretleyin.")
    if s.urun not in OZELLIK:
        raise TeklifHatasi(f"{u['ad']} için teklif görseli şablonu yok.")
    return TH.hesapla(s.urun, s.adet, zemin=s.zemin, on_renkler=s.renkler,
                      arka_renkler=s.renkler if s.arka_baski else None, teslim_yeri=teslim,
                      tekrar_siparis=s.tekrar_siparis, cmyk=s.cmyk, baskisiz=s.baskisiz, fiyatlar=fiyatlar())


def _tablo(h, teslim: str, renk_sayisi: int, cmyk: bool = False) -> list[tuple[str, str]]:
    bodrum = TH.kargosuz_mu(teslim, fiyatlar())
    satir = [("Sipariş miktarı", f"{TH.tl(h.adet)} adet / {h.koli} koli"),
             ("Birim fiyat", f"{TH.tl(h.birim) if h.birim % 1 else TH.tl(h.birim) + ',00'} TL"),
             ("Ürün bedeli", f"{TH.tl(h.urun_bedeli)} TL"),
             ("Teslim", "Bodrum teslim, kargo ücretsiz") if bodrum else ("Kargo", f"{TH.tl(h.kargo)} TL")]
    if h.klise:
        satir.append(("Klişe (çok renkli baskı)" if cmyk else f"Klişe ({renk_sayisi} baskı rengi)", f"{TH.tl(h.klise)} TL"))
    else:
        satir.append(("Klişe", "Yok"))
    return satir


# --- Çizim (Pillow; tarayıcı gerekmez) ----------------------------------------------
# Ölçüler CSS pikseli gibi düşünülür (sayfa 900×1950), çizim K=2 katında yapılır (1800×3900 JPG).

K = 2
SAYFA_G, SAYFA_Y = 900, 1950
FONT_KLASORU = KLASOR / "fontlar"
FONT_DOSYA = {400: "Inter-Regular.otf", 600: "Inter-SemiBold.otf", 700: "Inter-Bold.otf"}
R_ZEMIN, R_CIZGI, R_KOYU, R_YAZI = "#DEE5F9", "#1638C4", "#0B2286", "#2C3640"
R_IKINCIL, R_ACIK, R_KENAR, R_AYRAC = "#0F2A9E", "#F3F6FD", "#E6EBF5", "#E6EBF5"


@lru_cache(maxsize=64)
def _font(boyut: float, kalinlik: int = 400) -> ImageFont.FreeTypeFont:
    yol = FONT_KLASORU / FONT_DOSYA[kalinlik]
    if not yol.exists():
        raise TeklifHatasi(f"Yazı tipi dosyası eksik: {yol}")
    return ImageFont.truetype(str(yol), round(boyut * K))


def _gen(metin: str, boyut: float, kalinlik: int = 400, aralik: float = 0) -> float:
    """Metin genişliği (CSS px)."""
    return _font(boyut, kalinlik).getlength(metin) / K + aralik * max(len(metin) - 1, 0)


def _sar(metin: str, boyut: float, kalinlik: int, genislik: float) -> list[str]:
    satirlar, sat = [], ""
    for kelime in metin.split():
        aday = f"{sat} {kelime}".strip()
        if sat and _gen(aday, boyut, kalinlik) > genislik:
            satirlar.append(sat)
            sat = kelime
        else:
            sat = aday
    return satirlar + ([sat] if sat else [])


AD_BOYUT, AD_EN_KUCUK = 48, 30


def _ad_sigdir(metin: str, genislik: float, boyut: float = AD_BOYUT, en_kucuk: float = AD_EN_KUCUK,
               kalinlik: int = 700) -> tuple[list[str], float]:
    """Uzun firma adı kesilmez: önce küçülür, olmazsa iki satıra bölünür, gerekirse yine küçülür."""
    b = boyut
    while b >= en_kucuk:
        if _gen(metin, b, kalinlik) <= genislik:
            return [metin], b
        b -= 2
    kelime = metin.split()
    b = boyut - 8
    while b > 10:
        adaylar = [(" ".join(kelime[:i]), " ".join(kelime[i:])) for i in range(1, len(kelime))]
        if adaylar:
            iki = min(adaylar, key=lambda x: max(_gen(p, b, kalinlik) for p in x))
            if max(_gen(p, b, kalinlik) for p in iki) <= genislik:
                return list(iki), b
        elif _gen(metin, b, kalinlik) <= genislik:
            return [metin], b
        b -= 1
    return _sar(metin, 10, kalinlik, genislik), 10


@lru_cache(maxsize=2048)
def _cizilebilir(harf: str) -> bool:
    f = _font(30, 700)
    return harf.isspace() or bytes(f.getmask(harf)) != bytes(f.getmask("\uffff"))


def yazilabilir_mi(metin: str) -> bool:
    """Teklif yazı tipinde bütün harfler var mı (Latin harfleri var; Arapça, Kiril vb. olmayabilir)?"""
    return all(_cizilebilir(c) for c in metin)


class _Tuval:
    def __init__(self):
        self.im = Image.new("RGB", (SAYFA_G * K, SAYFA_Y * K), "white")
        self.d = ImageDraw.Draw(self.im)

    def kutu(self, x, y, g, h, dolgu=None, kenar=None, kalin=1, yaricap=0):
        k = [round(x * K), round(y * K), round((x + g) * K) - 1, round((y + h) * K) - 1]
        self.d.rounded_rectangle(k, radius=yaricap * K, fill=dolgu, outline=kenar,
                                 width=round(kalin * K) if kenar else 0)

    def yazi(self, x, y, metin, boyut, kalinlik=400, renk=R_YAZI, hiza="sol", satir=1.21, aralik=0.0):
        """y: satır kutusunun üstü. Metin satır kutusunda dikey ortalanır."""
        g = _gen(metin, boyut, kalinlik, aralik)
        if hiza == "orta":
            x -= g / 2
        elif hiza == "sag":
            x -= g
        f = _font(boyut, kalinlik)
        orta = (y + boyut * satir / 2) * K
        if not aralik:
            self.d.text((x * K, orta), metin, font=f, fill=renk, anchor="lm")
            return
        for harf in metin:   # harf aralığı (küçük etiketler)
            self.d.text((x * K, orta), harf, font=f, fill=renk, anchor="lm")
            x += f.getlength(harf) / K + aralik

    def resim(self, im: Image.Image, x, y, g):
        h = g * im.height / im.width
        kucuk = im.resize((round(g * K), round(h * K)), Image.LANCZOS)
        if kucuk.mode == "RGBA":
            self.im.paste(kucuk, (round(x * K), round(y * K)), kucuk)
        else:
            self.im.paste(kucuk.convert("RGB"), (round(x * K), round(y * K)))
        return h


def _cipler(c: _Tuval | None, ciplar: list[str], y: float, x0: float, gen: float) -> float:
    """Ortalanmış, satıra sığdırılmış etiketler. Dönüş: kullanılan yükseklik."""
    boy, ic_x, ic_y, ara = 24, 15, 7, 8
    satirlar, sat, sat_g = [], [], 0.0
    for ch in ciplar:
        w = _gen(ch, boy) + 2 * ic_x + 2
        if sat and sat_g + ara + w > gen:
            satirlar.append((sat, sat_g))
            sat, sat_g = [], 0.0
        sat_g += (ara if sat else 0) + w
        sat.append((ch, w))
    if sat:
        satirlar.append((sat, sat_g))
    h_cip = boy * 1.21 + 2 * ic_y + 2
    for i, (sat, sat_g) in enumerate(satirlar):
        x = x0 + (gen - sat_g) / 2
        yy = y + i * (h_cip + 9)
        for ch, w in sat:
            if c:
                c.kutu(x, yy, w, h_cip, dolgu=R_ACIK, kenar=R_KENAR, yaricap=22)
                c.yazi(x + w / 2, yy + 1 + ic_y, ch, boy, hiza="orta")
            x += w + ara
    return len(satirlar) * (h_cip + 9)


def _bilgi_kutulari(c, y, x0, gen, koku: str, sure: int | None) -> float:
    kutular = [("KOKU", koku or KOKULAR)]
    if sure:
        kutular.append(("ÜRETİM SÜRESİ", f"Grafik onayı ve ön ödeme sonrası yaklaşık {sure} gün."))
    kutular += [
               ("ÖDEME", ODEME)]
    yy = y
    for baslik, metin in kutular:
        satirlar = _sar(metin, 25, 400, gen - 46)
        h = 11 + 21 * 1.21 + 3 + len(satirlar) * 25 * 1.32 + 11 + 2
        if c:
            c.kutu(x0, yy, gen, h, dolgu=R_ACIK, kenar=R_KENAR, yaricap=14)
            c.yazi(x0 + 23, yy + 12, baslik, 21, 700, R_KOYU, aralik=1.5)
            for i, s in enumerate(satirlar):
                c.yazi(x0 + 23, yy + 12 + 21 * 1.21 + 3 + i * 25 * 1.32, s, 25, satir=1.32)
        yy += h + 9
    return yy - y


def _sayfa(v: dict, x: list[dict], olcek: float) -> tuple[_Tuval, bool]:
    """Sayfayı çizer. olcek: ürün görsellerinin küçültme katsayısı. Dönüş: (tuval, sığdı mı)."""
    c = _Tuval()
    sol, gen = 34, SAYFA_G - 68
    isi = v.get("isitici")
    isi_satir = [_isitici_satiri(isi)] if isi else []
    isi_tl = (isi["tutar"] or 0) if isi else 0
    isi_haric = bool(isi) and isi["tutar"] is None
    # Üst bant
    blok_y = 40 if isi and len(x) == 3 else 110      # üç seçenek + ısıtıcı satırı sayfaya sığsın
    bas_h = blok_y + 40 * 1.21 + 6 + 2 * 21 * 1.45 + 24
    c.kutu(0, 0, SAYFA_G, bas_h, dolgu=R_ZEMIN)
    c.kutu(0, bas_h, SAYFA_G, 5, dolgu=R_CIZGI)
    logo = Image.open(HL_LOGO).convert("RGBA")
    blok_h = 40 * 1.21 + 6 + 2 * 21 * 1.45
    c.resim(logo, sol, blok_y + (blok_h - 70) / 2, 70 * logo.width / logo.height)
    c.yazi(SAYFA_G - sol, blok_y, "FİYAT TEKLİFİ", 40, 700, R_KOYU, hiza="sag")
    c.yazi(SAYFA_G - sol, blok_y + 40 * 1.21 + 6, f"Tarih {v['tarih']}", 21, renk=R_IKINCIL, hiza="sag", satir=1.45)
    c.yazi(SAYFA_G - sol, blok_y + 40 * 1.21 + 6 + 21 * 1.45, f"No {v['teklif_no']}", 21, renk=R_IKINCIL,
           hiza="sag", satir=1.45)
    ust = bas_h + 5 + 14
    # Alt bant
    alt_h = 5 + 16 + 2 * 20 * 1.5 + 60
    alt_y = SAYFA_Y - alt_h
    c.kutu(0, alt_y, SAYFA_G, 5, dolgu=R_CIZGI)
    c.kutu(0, alt_y + 5, SAYFA_G, alt_h - 5, dolgu=R_ZEMIN)
    for i, s in enumerate(("İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.",
                           "hijyenlab.com · info@hijyenlab.com · 0 (542) 569 98 69")):
        c.yazi(SAYFA_G / 2, alt_y + 5 + 16 + i * 30, s, 20, 600, R_IKINCIL, hiza="orta", satir=1.5)

    baskililar = [y["s"] for y in x if not y["s"].baskisiz]
    # Baskısız üründe grafik onayı ve klişe yoktur; üretim süresi yazılmaz
    sure = None if not baskililar else 20 if all(s.tekrar_siparis for s in baskililar) else 25
    bloklar = []   # (yükseklik, çizim fonksiyonu(y))

    def ekle(h, f):
        bloklar.append((h, f))

    if len(x) == 1:
        h, s = x[0]["h"], x[0]["s"]
        urun_im = Image.open(x[0]["gorsel"]).convert("RGB")
        im_g = (360 if s.arka_baski else 600) * olcek
        im_h = im_g * urun_im.height / urun_im.width
        ust_bosluk, alt_bindirme = (-4, -8) if s.arka_baski else (6, -34)
        ciplar = OZELLIK[s.urun] + ([x[0]["renk_metni"]] if s.baskisiz or s.cmyk else
                                    [f'{x[0]["renk_metni"]} ({x[0]["renk_sayisi"]} renk)'])
        ciplar.append("Beyaz zemin" if s.zemin == "beyaz" else "Selefonlu")
        if s.arka_baski:
            ciplar.insert(0, "Ön + arka baskı")
        cip_h = _cipler(None, ciplar, 0, sol, gen)
        ad_satir, ad_b = _ad_sigdir(v["musteri"], gen)
        ad_h = len(ad_satir) * ad_b * 1.21
        ab_satir, ab_b = _ad_sigdir(v.get("alt_baslik") or "", gen, 26, 20, 400)
        ab_h = len(ab_satir) * ab_b * 1.21 if v.get("alt_baslik") else 0
        ust_blok_h = max(ust_bosluk, 0) + im_h + alt_bindirme + ad_h + ab_h + 4 + 28 * 1.21 + 12 + cip_h

        def ust_blok(y):
            c.resim(urun_im, SAYFA_G / 2 - im_g / 2, y + ust_bosluk, im_g)
            y += ust_bosluk + im_h + alt_bindirme
            for p in ad_satir:
                c.yazi(SAYFA_G / 2, y, p, ad_b, 700, hiza="orta")
                y += ad_b * 1.21
            for p in ab_satir if ab_h else []:
                c.yazi(SAYFA_G / 2, y, p, ab_b, renk=R_IKINCIL, hiza="orta")
                y += ab_b * 1.21
            c.yazi(SAYFA_G / 2, y + 4, h.urun, 28, 700, "#0F2A9E", hiza="orta")
            _cipler(c, ciplar, y + 4 + 28 * 1.21 + 12, sol, gen)
        ekle(ust_blok_h, ust_blok)

        tablo = _tablo(h, v["teslim_yeri"], x[0]["renk_sayisi"], s.cmyk) + isi_satir
        sat_h = 30 * 1.21 + 26 + 1

        def tablo_ciz(y):
            for i, (a, b) in enumerate(tablo):
                yy = y + i * sat_h
                c.yazi(sol + 4, yy + 13, a, 30)
                c.yazi(sol + gen - 4, yy + 13, b, 30, 700, hiza="sag")
                c.kutu(sol, yy + sat_h - 1, gen, 1, dolgu=R_AYRAC)
        ekle(len(tablo) * sat_h, tablo_ciz)

        top_h = 36 + max(28 * 1.21 + 4 + 2 * 22 * 1.21, 60 * 1.21)

        def toplam(y):
            c.kutu(sol, y, gen, top_h, dolgu=R_ZEMIN, yaricap=18)
            c.kutu(sol, y, 30, top_h, dolgu=R_KOYU, yaricap=18)
            c.kutu(sol + 12, y, 24, top_h, dolgu=R_ZEMIN)
            sol_blok = 28 * 1.21 + 4 + 2 * 22 * 1.21
            yy = y + (top_h - sol_blok) / 2
            c.yazi(sol + 12 + 28, yy, "Genel toplam", 28, 700, R_KOYU)
            c.yazi(sol + 12 + 28, yy + 28 * 1.21 + 4, "KDV ve ısıtıcı dahil değildir" if isi_haric else "KDV dahil değildir", 22, renk=R_IKINCIL)
            c.yazi(sol + 12 + 28, yy + 28 * 1.21 + 4 + 22 * 1.21, "Teklif 15 gün geçerlidir", 22, renk=R_IKINCIL)
            c.yazi(sol + gen - 28, y + (top_h - 60 * 1.21) / 2, f"{TH.tl(h.toplam + isi_tl)} TL", 60, 700, R_KOYU, hiza="sag")
        ekle(top_h, toplam)
    else:
        ad_satir, ad_b = _ad_sigdir(v["musteri"], gen)
        ab_satir, ab_b = _ad_sigdir(v.get("alt_baslik") or "", gen, 26, 20, 400)
        ab_h = len(ab_satir) * ab_b * 1.21 if v.get("alt_baslik") else 0

        def baslik(y):
            for p in ad_satir:
                c.yazi(SAYFA_G / 2, y, p, ad_b, 700, hiza="orta")
                y += ad_b * 1.21
            for p in ab_satir if ab_h else []:
                c.yazi(SAYFA_G / 2, y, p, ab_b, renk=R_IKINCIL, hiza="orta")
                y += ab_b * 1.21
        ekle(len(ad_satir) * ad_b * 1.21 + ab_h, baslik)
        for i, y_ in enumerate(x, 1):
            h, s = y_["h"], y_["s"]
            urun_im = Image.open(y_["gorsel"]).convert("RGB")
            # Genişlik en çok 400; yükseklik sınırı sayfa sığana kadar düşer (uzun ön+arka görseli önce küçülür)
            im_g = min(400, 330 * olcek * urun_im.width / urun_im.height)
            im_h = im_g * urun_im.height / urun_im.width
            satirlar = [(f"{TH.tl(h.adet)} adet / {h.koli} koli × {TH.tl(h.birim)} TL", f"{TH.tl(h.urun_bedeli)} TL")]
            satirlar += _tablo(h, v["teslim_yeri"], y_["renk_sayisi"], s.cmyk)[3:] + isi_satir
            etiket = s.etiket or f"SEÇENEK {i} · {s.zemin.upper()} ZEMİN"
            p = f"{h.urun} · {y_['renk_metni']}"
            kart_h = 6 + im_h - 18 + (20 * 1.21 + 6) + 6 + 26 * 1.21 + 4 + len(satirlar) * 20 * 1.5 + 6 + 2 + 6 + 40 * 1.21 + 14 + 4

            def kart(y, urun_im=urun_im, im_g=im_g, im_h=im_h, satirlar=satirlar, etiket=etiket, p=p, h=h, kart_h=kart_h):
                c.kutu(sol, y, gen, kart_h, dolgu="white", kenar=R_KENAR, kalin=2, yaricap=18)
                c.resim(urun_im, SAYFA_G / 2 - im_g / 2, y + 6, im_g)
                yy = y + 6 + im_h - 18
                eg = _gen(etiket, 20, 700, 1) + 24
                c.kutu(sol + 24, yy, eg, 20 * 1.21 + 6, dolgu=R_CIZGI, yaricap=10)
                c.yazi(sol + 36, yy + 3, etiket, 20, 700, "white", aralik=1)
                yy += 20 * 1.21 + 6 + 6
                c.yazi(sol + 24, yy, p, 26, 700)
                yy += 26 * 1.21 + 4
                for a, b in satirlar:
                    c.yazi(sol + 24, yy, a, 20, renk="#2C3640", satir=1.5)
                    c.yazi(sol + gen - 24, yy, b, 20, 700, hiza="sag", satir=1.5)
                    yy += 20 * 1.5
                yy += 6
                c.kutu(sol + 24, yy, gen - 48, 2, dolgu=R_KENAR)
                yy += 2 + 6
                c.yazi(sol + 24, yy + 40 * 1.21 - 20 * 1.21 - 4, "Toplam (KDV ve ısıtıcı hariç)" if isi_haric else "Toplam (KDV hariç)", 20, 700, R_KOYU)
                c.yazi(sol + gen - 24, yy, f"{TH.tl(h.toplam + isi_tl)} TL", 40, 700, R_KOYU, hiza="sag")
            ekle(kart_h, kart)

        def not_ortada(y):
            c.yazi(SAYFA_G / 2, y + 2, "Teklif 15 gün geçerlidir · Renkli zeminde selefon fiyata dahildir", 20,
                   renk="#5F6B76", hiza="orta")
        ekle(2 + 20 * 1.21 + 12, not_ortada)

    bilgi_h = _bilgi_kutulari(None, 0, sol, gen, v.get("koku"), sure)
    ekle(bilgi_h, lambda y: _bilgi_kutulari(c, y, sol, gen, v.get("koku"), sure))
    if baskililar:
        ekle(2 + 20 * 1.21 + 12, lambda y: c.yazi(sol + 2, y + 2, "Aynı grafikle tekrar siparişte klişe bedeli alınmaz.",
                                                 20, renk="#5F6B76"))

    toplam_h = sum(b[0] for b in bloklar)
    bos = alt_y - ust - toplam_h
    if bos < 0:
        return c, False
    ara = bos / (len(bloklar) - 1)
    y = ust
    for bh, f in bloklar:
        f(y)
        y += bh + ara
    return c, True


def jpg_ciz(v: dict, x: list[dict], jpg_yolu: Path) -> Path:
    """Teklif görselini Pillow ile çizer (tarayıcı gerekmez). Sığmazsa ürün görselleri küçültülür."""
    olcek = 1.0
    while True:
        c, sigdi = _sayfa(v, x, olcek)
        if sigdi or olcek <= 0.3:
            break
        olcek -= 0.03
    if not sigdi:       # yarım görsel müşteriye gitmesin
        raise TeklifHatasi("Teklif tek sayfaya sığmadı. Seçenek sayısını azaltın ya da firma adını kısaltın.")
    c.im.save(jpg_yolu, quality=92)
    return jpg_yolu


# --- Ana giriş ----------------------------------------------------------------------

def gecerlilik_tarihi(tarih: date, gun: int | None = None) -> date:
    return tarih + timedelta(days=gun or fiyatlar().get("teklif_gecerlilik_gun", 15))


def olustur(teklif_no: str, musteri: str, teslim_yeri: str, secenekler: list[Secenek], logo: Path | None,
            dizin: Path, alt_baslik: str = "", koku: str = "", tarih: date | None = None, isitici: dict | None = None) -> dict:
    """Teklif görselini üretir. Dönüş: {'jpg': Path, 'satirlar': [...], 'genel_toplam': float}"""
    if not 1 <= len(secenekler) <= 3:
        raise TeklifHatasi("Teklifte 1 ile 3 arasında seçenek olmalı.")
    if not musteri.strip():
        raise TeklifHatasi("Firma adı boş olamaz.")
    musteri, alt_baslik, koku = (" ".join(unicodedata.normalize("NFC", x).split()) for x in (musteri, alt_baslik, koku))
    if not yazilabilir_mi(musteri):
        raise TeklifHatasi("Firma adını Latin harfleriyle yazın.")
    if not yazilabilir_mi(alt_baslik):
        raise TeklifHatasi("Yetkili kişiyi ve teslim yerini Latin harfleriyle yazın.")
    if not yazilabilir_mi(koku):
        raise TeklifHatasi("Kokuyu Latin harfleriyle yazın.")
    if logo is None and not all(s.baskisiz for s in secenekler):
        raise TeklifHatasi("Baskılı ürün için logo gerekli.")
    dizin.mkdir(parents=True, exist_ok=True)
    tarih = tarih or date.today()
    hazir = []
    for i, s in enumerate(secenekler, 1):
        h = _hesap(s, teslim_yeri)
        zrgb = hex_rgb(s.zemin_hex) or ZEMIN_RGB.get(s.zemin.strip().lower(), (255, 255, 255))
        if s.baskisiz:
            bos = M.paket(s.urun)
            on = M.mock(bos, None, dizin / f"m{i}_on.jpg", 0, isik_kaynagi=bos)
        else:
            lg = logo_hazirla(logo, dizin / f"logo{i}.png", s.logo_rengi)
            on = M.urun_mockup(s.urun, lg, dizin / f"m{i}_on.jpg", zemin=zrgb)
        gorsel = on
        if s.arka_baski and not s.baskisiz:
            arka = M.urun_mockup(s.urun, lg, dizin / f"m{i}_arka.jpg", zemin=zrgb, yuz="arka")
            gorsel = M.on_arka_birlestir(on, arka, dizin / f"m{i}_on_arka.jpg")
        hazir.append({"s": s, "h": h, "gorsel": Path(gorsel).resolve(),
                      "renk_sayisi": 0 if s.baskisiz else
                      TH.klise_rengi_sayisi(s.renkler, s.renkler if s.arka_baski else None, s.zemin),
                      "renk_metni": "Baskısız" if s.baskisiz else "Çok renkli baskı" if s.cmyk else
                      _renk_metni(s.renkler, s.zemin)})
    v = {"teklif_no": teklif_no, "tarih": tarih.strftime("%d.%m.%Y"), "musteri": musteri.strip(),
         "alt_baslik": alt_baslik.strip(), "teslim_yeri": teslim_yeri.strip(), "koku": koku.strip(), "isitici": isitici}
    isi_tl = (isitici["tutar"] or 0) if isitici else 0
    guvenli_ad = "".join(c if c.isalnum() else "_" for c in musteri.strip())[:40].strip("_") or "Teklif"
    jpg = jpg_ciz(v, hazir, dizin / f"{guvenli_ad}_Fiyat_Teklifi_{teklif_no}.jpg")
    satirlar = [{"urun": y["h"].urun + (" (baskısız)" if y["s"].baskisiz else ""), "kod": y["s"].urun, "renk_sayisi": y["renk_sayisi"], "zemin": y["s"].zemin, "adet": y["h"].adet,
                 "koli": y["h"].koli, "birim": y["h"].birim, "urun_bedeli": y["h"].urun_bedeli,
                 "kargo": y["h"].kargo, "klise": y["h"].klise, "isitici": isi_tl, "toplam": y["h"].toplam + isi_tl, "notlar": y["h"].notlar}
                for y in hazir]
    return {"jpg": jpg, "satirlar": satirlar, "genel_toplam": max(s["toplam"] for s in satirlar)}

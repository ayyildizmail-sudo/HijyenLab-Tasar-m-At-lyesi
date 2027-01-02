"""Yapay zekasız mail işleme: kurala dayalı sınıflandırma, bilgi çıkarma ve sabit şablonlar.

- Hiçbir dış servis çağrılmaz; aynı mail her zaman aynı sonucu verir.
- Emin olunmayan her durumda güven düşük tutulur: mail panelde "Siz bakın" olarak işaretlenir.
- Bilgi çıkarma (ürün kodu, adet, şehir) yalnız mailde açıkça yazanı alır; birden çok farklı değer varsa
  alan boş bırakılır, panelde siz doldurursunuz.
- Şablonlarda fiyat, teslim tarihi, sağlık iddiası yoktur. Hiçbir mail panelde onaylanmadan gitmez.
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from enum import Enum
from functools import lru_cache
from pathlib import Path

import iletisim_metinleri as im
from ayarlar import AYAR, fiyatlar
from eposta import alintiyi_kirp


class Kategori(str, Enum):
    teklif_talebi = "teklif_talebi"
    siparis = "siparis"
    soru = "soru"
    tanitima_olumlu_cevap = "tanitima_olumlu_cevap"
    tanitima_olumsuz_cevap = "tanitima_olumsuz_cevap"
    listeden_cikma = "listeden_cikma"
    sikayet = "sikayet"
    tedarikci_veya_fatura = "tedarikci_veya_fatura"
    otomatik_yanit = "otomatik_yanit"
    spam = "spam"
    diger = "diger"


@dataclass
class TeklifBilgileri:
    urun_kodu: str = ""
    adet: int = 0
    sehir: str = ""
    zemin_rengi: str = ""
    baski_renkleri: list[str] = field(default_factory=list)
    koku: str = ""
    tekrar_siparis: bool = False


@dataclass
class Siniflandirma:
    kategori: Kategori
    guven: float
    ozet: str
    onem: int
    cevap_gerekli: bool
    fiyat_soruyor: bool = False
    numune_istiyor: bool = False
    logo_eki_var: bool = False
    firma_adi: str = ""
    telefon: str = ""
    teklif_bilgileri: TeklifBilgileri = field(default_factory=TeklifBilgileri)
    eksik_bilgiler: list[str] = field(default_factory=list)
    siz_cevaplayin: str = ""        # doluysa hazır cevap yazılmaz (ör. "sipariş iptali"); insan cevaplar
    yabanci_dil: bool = False       # Türkçe yazılmamış: kısa İngilizce cevap taslağı hazırlanır


@dataclass
class CevapTaslagi:
    konu: str
    metin: str
    insan_bakmali: str = ""


@dataclass
class TanitimMaili:
    konu: str
    metin: str


# --- Yardımcılar ----------------------------------------------------------------------

def sade(s: str) -> str:
    """Küçük harf, Türkçe harfler sadeleşmiş (ç->c, ğ->g, ı->i, ö->o, ş->s, ü->u)."""
    return (s or "").replace("İ", "i").replace("I", "ı").lower().translate(str.maketrans("çğıöşüâîû", "cgiosuaiu"))


def _var(kaliplar: str, metin: str) -> bool:
    return re.search(kaliplar, metin) is not None


B = r"(?<![a-z0-9])"      # kelime başı
S = r"(?![a-z0-9])"       # kelime sonu (ek almayan kelimeler için)


# --- Kategori kuralları (sadeleştirilmiş metinde aranır) ------------------------------

OTOMATIK_KONU = (B + r"(otomatik\s+(yanit|cevap)|auto(matic)?[\s-]*(reply|response)|out\s+of\s+(the\s+)?office|"
                 r"abwesenheit|absence)")
IZINDE = B + r"(ofis\s+disinda|izindeyi[mz]|yillik\s+izin|tatildeyi[mz])"
SPAM = (B + r"(seo\s+hizmet|google'?da\s+(ilk|1\.)\s+sira|backlink|kripto|bitcoin|forex|casino|bahis|"
        r"kazandiniz|piyango|loto|cekilis(e|i)\s+katil|lottery|seo\s+(service|agency|expert)|rank\w*\s+on\s+google|"
        r"web\s*(site)?\s+(design|development)\s+(service|agency|company)|business\s+loan|you\s+have\s+won|viagra|"
        r"web\s+sitenize\s+(ozel\s+)?(trafik|ziyaretci)|crypto|investment\s+opportunity)")
FATURA = (B + r"(e-?fatura|e-?arsiv|fatura(niz|nız)?\s+(olusturuldu|ektedir|ekte|gonderildi|hazir)|faturaniz|"
          r"irsaliye|hesap\s+ekstre|ekstreniz|odeme\s+(bildirimi|hatirlatma)|tahsilat\s+bildirimi|"
          r"cari\s+hesap|mutabakat|invoice)")
SIPARIS = (B + r"(siparis\w*|grafig\w*\s+onayl\w*|tasarim\w*\s+onayl\w*|onayliyor(um|uz)|"
           r"uretime\s+baslay\w*|on\s+odeme\w*|havale(yi|si)?\s+yapt\w*|order)")
TEKLIF = (B + r"(fiyat\w*|teklif\w*|ne\s+kadar|kac\s+(para|tl|lira)|ucret\w*|maliyet\w*|"
          r"price\w*|quot(e|ation)|bayi\s+fiyat|liste\s+fiyat)")
ADET_KELIME = r"\d[\d.,\s]{0,20}(bin\s{0,5})?(adet|tane|pcs|paket)" + S
NUMUNE = B + r"(numune\w*|ornek\s+(gonder|isti|rica|yolla)\w*|sample\w*|deneme\s+icin\s+(birkac|biraz))"
SIKAYET = (B + r"(sikayet\w*|memnun\s+(degil|kalma)\w*|hatali|bozuk|kusurlu|eksik\s+geldi|yanlis\s+geldi|"
           r"gec\s+kald\w*|hala\s+gelmedi|rezalet|iade\s+(etmek|istiyor)\w*|kurumus\w*|kokuyor|kufl\w*|"
           r"para(mi|mizi)\s+(geri|iade)\w*|complaint)")
OLUMLU = (B + r"(evet|olur|isteriz|istiyoruz|isterim|gorelim|gormek\s+ister|gonderin|gonderebilirsiniz|"
          r"ilgileniyor(uz|um)|ilgimizi\s+cekti|memnuniyetle|tabii|tabi\s+ki|elbette|harika|"
          r"bekliyoruz|yes|sure|please\s+send)" + S)
OLUMSUZ = (B + r"(ilgilenmiyor(uz|um)|ihtiyacimiz\s+yok|gerek\s+yok|dusunmuyor(uz|um)|"
           r"(calistigimiz|mevcut)\s+(bir\s+)?(firma|tedarikci)\w*|tedarikcimiz\s+var|simdilik\s+(hayir|gerek)|"
           r"su\s+an\s+icin\s+(hayir|gerek|ihtiyac)|hayir\s+tesekkur|tesekkurler\s+ama|not\s+interested)")
SORU = B + r"(nasil|nedir|var\s+mi|mumkun\s+mu|olur\s+mu|yapiyor\s+musunuz|ne\s+zaman|hangi|kac\s+gun)" + S

# Hazır cevabın yanlış olacağı konular: taslak yazılmaz, "Bunu siz cevaplayın" denir.
IPTAL = (B + r"(iptal\s+(et|ed|istiyor|olsun)\w*|siparis\w*\s+(\w+\s+)?iptal\w*|vazgec(tik|tim|iyor)\w*|"
         r"cancel\s+(my|our|the)\s+order|order\s+cancel\w*)")
IS_BASVURUSU = (B + r"(is\s+basvuru\w*|ozgecmis\w*|cv(['’]?(m|mi|im|imi|niz))?" + S + r"|staj\w*|is\s+ariyorum|is\s+ilan\w*|"
                r"acik\s+pozisyon\w*|eleman\s+(ariyor|alimi)\w*|job\s+application|curriculum\s+vitae)")
FATURA_SORUSU = (B + r"fatura\w*\W+(\w+\W+){0,6}(almadik|alamadik|gelmedi|gonder\w*|ulasmadi|nerede|hatali|yanlis\w*|duzelt\w*|"
                 r"iste\w*|kes\w*|rica)|" + B + r"(cari\s+hesap|mutabakat|hesap\s+ekstre\w*)")
KARGO_SORUSU = (B + r"(kargo\w*|siparis(im|imiz|lerimiz)\w*|urun(ler|lerimiz|umuz)\w*|teslimat\w*|sevkiyat\w*|koli(ler|miz)\w*)\W+"
                r"(\w+\W+){0,5}(nerede|ne\s+zaman|ulasmadi|gelmedi|gelecek|cikti\s+mi|yola|takip)|" + B +
                r"(kargo\s+takip|takip\s+(no|numara)\w*|tracking\s+(no|number))")
TEDARIKCI = (B + r"(firma|sirket|fabrika)(miz|mizin)?\W+(\w+\W+){0,10}(uret(mekte|iyor|im\s+yap)\w*|hizmet\s+ver\w*|tedarik\s+et\w*)|"
             + B + r"(hizmetlerimizi|urunlerimizi|teklifimizi)\W+(\w+\W+){0,4}(tanit|sun|incele)\w*|"
             + B + r"(we\s+are\s+a?\s*(\w+\s+){0,3}(manufacturer|supplier|factory)|our\s+factory)")
ISTEK = B + r"(istiyor\w*|rica\s+eder\w*|ihtiyac\w*|almak\s+ister\w*|(fiyat|teklif)\w*\s+(alabilir|gonderir|verir|iletir)\w*|ne\s+kadar)"


def siz_cevaplayin_konusu(s: str, konu: str, adet_var: bool, fiyat: bool) -> str:
    """Hazır cevap verilmemesi gereken konu; yoksa boş metin. s ve konu sadeleştirilmiş."""
    if _var(IPTAL, s):
        return "iptal / vazgeçme"
    if _var(IS_BASVURUSU, s) and not adet_var:
        return "iş başvurusu"
    if _var(TEDARIKCI, s) and not adet_var and not _var(ISTEK, s):
        return "tedarikçi / tanıtım yazısı"
    if adet_var or fiyat:            # yeni iş soruyor: teslimat ya da fatura sözü ona ek
        return ""
    if _var(KARGO_SORUSU, s):
        return "kargo / teslimat sorusu"
    if _var(FATURA_SORUSU, s) and not _var(r"fatura\w*\s+(olusturuldu|ektedir|ekte)", s):
        return "fatura sorusu"
    return ""


# --- Dil ---------------------------------------------------------------------------------

_TR_SOZLER = set("ve bir bu icin ile merhaba adet fiyat teklif siparis lutfen tesekkurler tesekkur ederiz ederim istiyoruz "
                 "istiyorum var yok mi mu misiniz musunuz selamlar selam iyi gunler calismalar logolu islak havlu mendil "
                 "nedir kac bize biz size sizin olarak daha cok evet hayir tamam kargo numune bilgi alabilir".split())
_YABANCI_SOZLER = set("the and for you your please we would like are with is of to hello hi dear regards price quote "
                      "need want from our can how much order thanks thank "
                      "und wir fur sie bitte ein eine ist mit hallo guten tag preis angebot von nicht mochten "
                      "bonjour nous vous pour les des une est avec prix devis merci "
                      "hola para por con los las una precio gracias somos queremos "
                      "buongiorno vorremmo per il prezzo grazie siamo che "
                      "goedendag wij graag een voor het prijs".split())


def yabanci_dil_mi(metin: str) -> bool:
    """Mail Türkçe dışında bir dilde mi? Emin olunamayan kısa mailler Türkçe sayılır."""
    metin = metin[:3000]
    harf = [c for c in metin if c.isalpha()]
    if len(harf) < 8:
        return False
    if sum(ord(c) > 0x2FF for c in harf) > len(harf) * 0.3:     # Kiril, Arap, Yunan, Çin...
        return True
    kelimeler = re.findall(r"[a-z]+", sade(metin))
    tr = sum(k in _TR_SOZLER for k in kelimeler) + 2 * len(re.findall(r"[ğışİĞŞ]", metin))
    yab = sum(k in _YABANCI_SOZLER for k in kelimeler)
    return yab >= 2 and yab > tr * 1.5


ONEM = {
    Kategori.siparis: 5, Kategori.sikayet: 5, Kategori.teklif_talebi: 4, Kategori.tanitima_olumlu_cevap: 4,
    Kategori.soru: 3, Kategori.diger: 3, Kategori.tanitima_olumsuz_cevap: 2, Kategori.tedarikci_veya_fatura: 2,
    Kategori.listeden_cikma: 2, Kategori.spam: 1, Kategori.otomatik_yanit: 1,
}
ETIKET = {
    Kategori.teklif_talebi: "Teklif talebi", Kategori.siparis: "Sipariş", Kategori.soru: "Soru",
    Kategori.tanitima_olumlu_cevap: "Tanıtıma olumlu cevap", Kategori.tanitima_olumsuz_cevap: "Tanıtıma olumsuz cevap",
    Kategori.listeden_cikma: "Listeden çıkmak istiyor", Kategori.sikayet: "Şikâyet",
    Kategori.tedarikci_veya_fatura: "Fatura / tedarikçi", Kategori.otomatik_yanit: "Otomatik yanıt",
    Kategori.spam: "Reklam / spam", Kategori.diger: "Sınıflandırılamadı, siz bakın",
}


# --- Bilgi çıkarma -------------------------------------------------------------------

# Ürün kodları ve yalnız TEK ürüne denk gelen ölçüler
_KOD = re.compile(r"(?<![a-z0-9])(bm\s?-?\s?(545|12|15|11|13|21)|osh[iı]bor[iı])(?![0-9])", re.I)
_OLCU = {
    "25x30": "BM12", "25x25": "BM15", "30x30": "BM11", "30x35": "BM13", "20x25": "BM545", "7x12": "BM21",
}


def urun_kodu_bul(metin: str) -> str:
    kodlar = set()
    for m in _KOD.finditer(metin):
        k = re.sub(r"[\s-]", "", m.group(1)).upper()
        kodlar.add("OSHIBORI" if k.startswith("OSH") else k)
    s = sade(metin)
    for m in re.finditer(r"(?<!\d)(\d{1,2})\s*[x×*]\s*(\d{1,2})(?!\d)", s.replace("×", "x")):
        kod = _OLCU.get(f"{m.group(1)}x{m.group(2)}")
        if kod:
            kodlar.add(kod)
    if "oshibori" in s:
        kodlar.add("OSHIBORI")
    gecerli = {k for k in kodlar if k in fiyatlar()["urunler"]}
    return gecerli.pop() if len(gecerli) == 1 else ""


_SAYI = r"(?<!\d)(\d{1,3}(?:[.,\s]\d{3}){1,3}|\d{1,9})"


def adet_bul(metin: str) -> int:
    """'5.000 adet', '10 bin adet', '20000 tane', '15k' gibi; birden çok farklı adet varsa 0 (siz doldurun)."""
    s = sade(metin)
    bulunan = set()
    for m in re.finditer(_SAYI + r"\s{0,5}(bin|k)?\s{0,5}(adet|tane|pcs|adt|paket)?(?![a-z0-9])", s):
        sayi, bin_, birim = m.group(1), m.group(2), m.group(3)
        if not birim and bin_ != "k":
            continue
        n = int(re.sub(r"[.,\s]", "", sayi))
        if bin_:
            n *= 1000
        if 100 <= n <= 10_000_000:
            bulunan.add(n)
    return bulunan.pop() if len(bulunan) == 1 else 0


ILLER = ("Adana Adıyaman Afyonkarahisar Afyon Ağrı Aksaray Amasya Ankara Antalya Ardahan Artvin Aydın Balıkesir Bartın "
         "Batman Bayburt Bilecik Bingöl Bitlis Bolu Burdur Bursa Çanakkale Çankırı Çorum Denizli Diyarbakır Düzce Edirne "
         "Elazığ Erzincan Erzurum Eskişehir Gaziantep Giresun Gümüşhane Hakkari Hatay Iğdır Isparta İstanbul İzmir "
         "Kahramanmaraş Karabük Karaman Kars Kastamonu Kayseri Kilis Kırıkkale Kırklareli Kırşehir Kocaeli Konya Kütahya "
         "Malatya Manisa Mardin Mersin Muğla Muş Nevşehir Niğde Ordu Osmaniye Rize Sakarya Samsun Şanlıurfa Urfa Siirt "
         "Sinop Sivas Şırnak Tekirdağ Tokat Trabzon Tunceli Uşak Van Yalova Yozgat Zonguldak").split()
ILCELER = ("Bodrum Marmaris Fethiye Datça Dalaman Köyceğiz Ortaca Milas Didim Kuşadası Çeşme Alaçatı Urla Seferihisar "
           "Foça Ayvalık Alanya Kemer Belek Side Manavgat Kaş Kalkan Serik Göcek Kapadokya Ürgüp Göreme Avanos "
           "Kadıköy Beşiktaş Şişli Beyoğlu Üsküdar Bakırköy Ataşehir Sarıyer Kartal Maltepe Pendik Beylikdüzü "
           "Esenyurt Fatih Bayrampaşa Çankaya Konak Karşıyaka Bornova Nilüfer Muratpaşa Konyaaltı Lara").split()
# Günlük dilde başka anlamı olan adlar: yalnız büyük harfle başlıyorsa şehir sayılır (ağrı, ordu, van, tokat...)
CIFT_ANLAMLI = {"Ağrı", "Ordu", "Muş", "Van", "Batman", "Aydın", "Tokat", "Kars", "Bolu", "Side", "Kalkan", "Fatih",
                "Lara", "Konak", "Afyon", "Kaş"}


def _yer_kalibi(ad: str) -> re.Pattern:
    kok = sade(ad)
    return re.compile(rf"(?<![a-z0-9]){re.escape(kok)}(?:'?[a-z]{{0,5}})?(?![a-z0-9])")


@lru_cache(maxsize=1)
def _yerler() -> list[tuple[str, re.Pattern, re.Pattern | None]]:
    yerler = []
    for ad in ILCELER + ILLER:   # ilçe önce: "Bodrum, Muğla" -> Bodrum
        # Çift anlamlı adlar: büyük harfle VE (ekli "Ordu'ya" ya da cümle ortasında) yazılmışsa şehir sayılır
        buyuk = (re.compile(rf"(?:{re.escape(ad)}'|(?<=[^\s.!?:\n])\s+{re.escape(ad)}(?![\wçğıöşü]))")
                 if ad in CIFT_ANLAMLI else None)
        yerler.append((ad, _yer_kalibi(ad), buyuk))
    return yerler


def sehir_bul(metin: str) -> str:
    """Mailde geçen şehir/ilçe. Hiç yoksa ya da birbirine bağlanamayan birden çok yer varsa boş."""
    temiz = re.sub(r"(?i)bodrum\s+mandalina\w*", " ", metin)       # koku adı, şehir değil
    s = sade(temiz)
    bulunan: list[tuple[int, str]] = []
    for ad, kalip, buyuk in _yerler():
        m = kalip.search(s)
        if not m:
            continue
        if buyuk and not buyuk.search(temiz):
            continue
        bulunan.append((m.start(), ad))
    if not bulunan:
        return ""
    adlar = {ad for _, ad in bulunan}
    ilce = [ad for ad in adlar if ad in ILCELER]
    il = [ad for ad in adlar if ad in ILLER]
    if len(ilce) == 1 and len(il) <= 1:      # "Bodrum / Muğla" gibi: ilçe yeterli
        return ilce[0]
    if not ilce and len(il) == 1:
        return il[0]
    return ""


RENKLER = ("beyaz siyah lacivert kirmizi mavi yesil sari turuncu mor bordo gri kahverengi altin gumus krem "
           "pembe turkuaz bej").split()


def zemin_bul(metin: str) -> str:
    s = sade(metin)
    renkler = {m.group(1) for m in re.finditer(B + r"(" + "|".join(RENKLER) + r")\s+zemin", s)}
    if len(renkler) != 1:
        return ""
    r = renkler.pop()
    return {"kirmizi": "kırmızı", "yesil": "yeşil", "sari": "sarı", "gumus": "gümüş", "altin": "altın"}.get(r, r)


def koku_yazimi(koku: str) -> str:
    """Eski yazım "Flambau" (Atölye notu, eski teklif) -> "Flambeau"."""
    return re.sub("flambau", "Flambeau", koku or "", flags=re.I)


def koku_bul(metin: str) -> str:
    s = sade(koku_yazimi(metin))
    for ad in ("Bodrum Mandalinası", "Yeşil Çay", "Limon", "Flambeau"):
        if sade(ad)[:-1] in s:
            return ad
    return ""


_TEL = re.compile(r"(?<!\d)(?:\+?90[\s.-]?)?\(?0?\s?([2-5]\d{2})\)?[\s.-]?(\d{3})[\s.-]?(\d{2})[\s.-]?(\d{2})(?!\d)")
BIZIM_TELEFON = "5425699869"


def telefon_bul(metin: str) -> str:
    for m in _TEL.finditer(metin):
        rakam = "".join(m.groups())
        if rakam != BIZIM_TELEFON:
            return f"0 ({m.group(1)}) {m.group(2)} {m.group(3)} {m.group(4)}"
    return ""


_FIRMA_SATIRI = re.compile(
    r"(?<!\w)(ltd\.?|a\.\s?ş\.?|anonim|limited|san\.|tic\.|otel|hotel|resort|restoran|restaurant|lokanta|kebap|"
    r"cafe|kafe|pastane|kuaför|kuafor|güzellik|spa|catering|turizm)(?!\w)", re.I)


def firma_bul(metin: str) -> str:
    """İmzadaki şirket satırı (ör. 'Mavi Koy Otel', 'Lezzet Gıda Ltd. Şti.'); bulunamazsa boş."""
    satirlar = [x.strip(" -–|\t") for x in metin.strip().splitlines() if x.strip()]
    for satir in satirlar[-8:]:
        if (3 <= len(satir) <= 60 and len(satir.split()) <= 7 and not satir.endswith(("?", "!"))
                and (not satir.endswith(".") or re.search(r"(şti|ltd|a\.\s?ş)\.?$", satir, re.I))
                and _FIRMA_SATIRI.search(satir) and "@" not in satir and "http" not in satir):
            return satir
    return ""


LOGO_UZANTILARI = (".png", ".jpg", ".jpeg", ".svg", ".pdf", ".ai", ".eps", ".cdr", ".webp", ".gif", ".tif", ".tiff")


def logo_eki_var_mi(mail: dict) -> bool:
    if mail.get("gorsel_ekler"):
        return True
    return any(str(ad).lower().endswith(LOGO_UZANTILARI) for ad in (mail.get("ekler") or []))


# --- Sınıflandırma -------------------------------------------------------------------

def siniflandir(mail: dict, onceki_yazisma: str = "") -> Siniflandirma:
    konu = mail.get("konu") or ""
    yeni = alintiyi_kirp(mail.get("yeni_metin") or mail.get("metin") or "")
    # Alıntılanan kendi imzamız / adresimiz bilgi sanılmasın (ör. adresimizdeki şehir)
    for bizim in (AYAR.firma_adres, imza()):
        if bizim:
            yeni = yeni.replace(bizim, " ")
    s_konu, s_govde = sade(konu), sade(yeni)
    s = f"{s_konu}\n{s_govde}"
    kelime = len(s_govde.split())
    bize_cevap = bool(onceki_yazisma) or s_konu.startswith(("ynt:", "re:", "yanit:", "cvp:"))

    numune = _var(NUMUNE, s)
    fiyat = _var(TEKLIF, s)
    adet_var = _var(ADET_KELIME, s)

    def sonuc(kat: Kategori, guven: float, cevap: bool) -> Siniflandirma:
        return Siniflandirma(kategori=kat, guven=guven, ozet="", onem=ONEM[kat], cevap_gerekli=cevap,
                             fiyat_soruyor=fiyat, numune_istiyor=numune)

    # "Yıllık izin öncesi sipariş vermek istiyoruz" otomatik yanıt değildir
    is_istegi = adet_var or _var(r"siparis\w*\s+(\w+\s+)?(ver|gec|olustur)|istiyor(uz|um)|rica\s+eder|" + TEKLIF, s_govde)
    kisa = kelime < 60
    izinde = (_var(OTOMATIK_KONU, s_konu) or (kisa and _var(OTOMATIK_KONU, s_govde))
              or ((_var(IZINDE, s_konu) or (kisa and _var(IZINDE, s_govde))) and not is_istegi))
    ozel = siz_cevaplayin_konusu(s, s_konu, adet_var, fiyat)
    if mail.get("otomatik") or izinde:
        r = sonuc(Kategori.otomatik_yanit, 0.95, False)
    elif ozel and not _var(SIKAYET, s):
        r = sonuc(Kategori.diger, 0.5, False)
        r.siz_cevaplayin = ozel
        r.onem = 5 if ozel.startswith("iptal") else 2 if ozel.startswith(("iş", "tedarik")) else 4
    else:
        adaylar = []   # (kategori, güven, cevap gerekli mi) — öncelik sırasıyla
        if _var(SIKAYET, s):
            adaylar.append((Kategori.sikayet, 0.6, True))      # şikâyete her zaman insan bakar
        if _var(SIPARIS, s) and not _var(FATURA, s_konu):
            adaylar.append((Kategori.siparis, 0.8, True))
        if fiyat or adet_var:
            adaylar.append((Kategori.teklif_talebi, 0.85, True))
        if bize_cevap and _var(OLUMSUZ, s):
            adaylar.append((Kategori.tanitima_olumsuz_cevap, 0.8, False))
        if bize_cevap and (_var(OLUMLU, s) or numune):
            adaylar.append((Kategori.tanitima_olumlu_cevap, 0.85 if kelime <= 40 else 0.7, True))
        if not adaylar and _var(FATURA, s):
            adaylar.append((Kategori.tedarikci_veya_fatura, 0.85, False))
        if not adaylar and _var(SPAM, s):
            adaylar.append((Kategori.spam, 0.85, False))
        if not adaylar and numune:
            adaylar.append((Kategori.soru, 0.75, True))
        if not adaylar and ("?" in yeni or _var(SORU, s)):
            adaylar.append((Kategori.soru, 0.5, True))          # konu belli değil: siz bakın
        if not adaylar:
            adaylar.append((Kategori.diger, 0.3, False))

        kat, guven, cevap = adaylar[0]
        cakisan = {k for k, _, _ in adaylar} - {kat}
        # Olumlu cevap + teklif/sipariş birbirini destekler; diğer çakışmalar belirsizdir -> siz bakın
        if cakisan - {Kategori.tanitima_olumlu_cevap, Kategori.teklif_talebi, Kategori.siparis}:
            guven = min(guven, 0.5)
        if kat == Kategori.tanitima_olumsuz_cevap and {Kategori.tanitima_olumlu_cevap} & cakisan:
            guven = 0.4
        r = sonuc(kat, guven, cevap)

    t = TeklifBilgileri(urun_kodu=urun_kodu_bul(f"{konu}\n{yeni}"), adet=adet_bul(f"{konu}\n{yeni}"),
                        sehir=sehir_bul(f"{konu}\n{yeni}"), zemin_rengi=zemin_bul(yeni), koku=koku_bul(yeni),
                        tekrar_siparis=_var(B + r"(tekrar\s+siparis|yeniden\s+siparis|ayni\s+(tasarim|grafik|baski)|"
                                               r"gecen\s+(sefer|siparis)|onceki\s+siparis)", s))
    r.teklif_bilgileri = t
    r.logo_eki_var = logo_eki_var_mi(mail)
    if r.kategori not in (Kategori.otomatik_yanit, Kategori.spam, Kategori.tanitima_olumsuz_cevap,
                          Kategori.tedarikci_veya_fatura):
        r.yabanci_dil = mail.get("form_dili", "tr") != "tr" or yabanci_dil_mi(f"{'' if bize_cevap else konu}\n{yeni}")
        if r.yabanci_dil:
            r.guven = min(r.guven, 0.5)
            r.cevap_gerekli = not r.siz_cevaplayin
    r.firma_adi = firma_bul(yeni)
    r.telefon = telefon_bul(yeni)
    if r.kategori == Kategori.teklif_talebi:
        r.eksik_bilgiler = [ad for ad, eksik in (("ürün", not t.urun_kodu), ("adet", not t.adet),
                                                 ("şehir", not t.sehir), ("logo", not r.logo_eki_var)) if eksik]
    r.ozet = _ozet(r, konu)
    return r


YABANCI_DIL = "Yabancı dil"


def _ozet(r: Siniflandirma, konu: str) -> str:
    parca = [f"Bunu siz cevaplayın: {r.siz_cevaplayin}" if r.siz_cevaplayin else ETIKET[r.kategori]]
    if r.yabanci_dil:
        parca.insert(0, YABANCI_DIL)
    t = r.teklif_bilgileri
    bilgi = [x for x in (t.urun_kodu, f"{t.adet:,} adet".replace(",", ".") if t.adet else "", t.sehir) if x]
    if bilgi:
        parca.append(", ".join(bilgi))
    if r.numune_istiyor:
        parca.append("numune istiyor")
    if r.logo_eki_var and r.kategori not in (Kategori.spam, Kategori.otomatik_yanit, Kategori.tedarikci_veya_fatura):
        parca.append("ekte görsel var")
    k = " ".join(konu.split())[:70]
    return " · ".join(parca) + (f" — Konu: {k}" if k else "")


# --- İmza ve şablonlar -----------------------------------------------------------------

@lru_cache(maxsize=4)
def _imza_oku(profil: str) -> str:
    try:
        metin = Path(profil).read_text(encoding="utf-8")
    except OSError:
        metin = ""
    m = re.search(r"^## İmza\s*\n(.*?)(?=^## |\Z)", metin, re.S | re.M)
    imza = (m.group(1).strip() if m else "")
    return imza or ("Hakan Ayyıldız\nSatış · HijyenLab · İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.\n"
                    "0 (542) 569 98 69 · https://www.hijyenlab.com/")


def imza() -> str:
    return _imza_oku(AYAR.profil_dosyasi)


def _tek_satir(s: str, uzunluk: int = 60) -> str:
    return " ".join(str(s or "").split())[:uzunluk].strip()


def _mektup(*paragraflar: str) -> str:
    govde = "\n\n".join(p for p in paragraflar if p)
    return f"Merhaba,\n\n{govde}\n\nSaygılarımızla,\n{imza()}"


URUN_SORUSU = "Hangi ürünü düşünüyorsunuz? (25×30 rulo ıslak havlu, 20×25 katlı ıslak havlu, 7×12 ıslak mendil ya da Oshibori)"
EKSIK_SORULARI = {
    "ürün": URUN_SORUSU,
    "adet": "Yaklaşık kaç adet düşünüyorsunuz?",
    "şehir": "Teslimat hangi şehir ya da ilçeye olacak?",
}
LOGO_ISTE = ("Logonuzu bu maile yanıt olarak göndermeniz yeterli; işletmenize özel paket görselini ücretsiz "
             "hazırlayıp gönderelim.")
NUMUNE_CUMLESI = ("Kumaşı elinizde görmeniz için ücretsiz numune gönderelim, kargo bizden. Teslim adresini, yetkili "
                  "kişiyi ve ilgilendiğiniz ürünleri yazmanız yeterli.")
NUMUNE_TEKLIFI = "Dilerseniz kumaşı elinizde görmeniz için ücretsiz numune de gönderelim, kargo bizden."
EK_CUMLESI = "Ürünlerimizi ve müşterilerimiz için ürettiklerimizi ekteki sayfada görebilirsiniz."


def cevap_yaz(mail: dict, s: Siniflandirma, onceki_yazisma: str = "", hesaplanan_teklif: str = "",
              ek_adi: str = "") -> CevapTaslagi:
    """Kategoriye göre sabit cevap taslağı. Taslak panelde onaylanmadan gitmez; gerekirse orada düzenlenir."""
    k = s.kategori
    ek = EK_CUMLESI if ek_adi else ""
    numune = NUMUNE_CUMLESI if s.numune_istiyor else ""
    logo = "" if s.logo_eki_var else LOGO_ISTE
    insan = ""

    if s.yabanci_dil:
        return ingilizce_cevap(mail.get("konu") or "", logo_var=s.logo_eki_var)
    if k == Kategori.teklif_talebi:
        eksik_sorular = [EKSIK_SORULARI[e] for e in s.eksik_bilgiler if e in EKSIK_SORULARI]
        if hesaplanan_teklif:
            ana = ("Talebiniz için teşekkür ederiz. Yazdığınız bilgilere göre teklifimiz:\n\n"
                   f"{hesaplanan_teklif.strip()}\n\nTeklifimiz 15 gün geçerlidir.")
        elif eksik_sorular and s.logo_eki_var:
            ana = ("Talebiniz ve logonuz için teşekkür ederiz. Size özel teklifi hazırlayabilmemiz için şunları "
                   "yazar mısınız?\n" + "\n".join(f"- {x}" for x in eksik_sorular))
        elif eksik_sorular:
            ana = ("Talebiniz için teşekkür ederiz. Size özel teklifi hazırlayabilmemiz için şunları yazar mısınız?\n"
                   + "\n".join(f"- {x}" for x in eksik_sorular))
        else:
            ana = "Talebiniz için teşekkür ederiz. Size özel teklifimizi hazırlayıp bu adrese göndereceğiz."
            insan = "Teklif bilgileri tamam görünüyor: teklifi hazırlayın."
        metin = _mektup(ana, logo, numune or NUMUNE_TEKLIFI, ek)
    elif k == Kategori.siparis:
        metin = _mektup("Siparişiniz için teşekkür ederiz. Ekibimiz ayrıntıları kontrol edip en kısa sürede size "
                        "dönecek.", numune, ek)
        insan = "Sipariş: ayrıntıları kontrol edin, gerekirse metni tamamlayın."
    elif k == Kategori.tanitima_olumlu_cevap:
        if s.logo_eki_var:
            ana = ("Dönüşünüz için teşekkür ederiz. Logonuzu aldık; işletmenize özel paket görselini en geç 2 saat "
                   "içinde ücretsiz hazırlayıp bu adrese göndereceğiz.")
        else:
            ana = ("Dönüşünüz için teşekkür ederiz. İşletmenize özel paket görselini en geç 2 saat içinde ücretsiz "
                   "hazırlayıp bu adrese göndereceğiz. Elinizde yüksek çözünürlüklü logo varsa bu maile "
                   "eklemeniz yeterli.")
        metin = _mektup(ana, numune or NUMUNE_TEKLIFI, ek)
        insan = "Söz verildi: logolu görsel en geç 2 saat içinde hazırlanıp gönderilmeli."
    elif k == Kategori.sikayet:
        metin = _mektup("Yaşadığınız sorun için özür dileriz. Konuyu ekibimiz hemen inceleyip size dönecek.")
        insan = "Şikâyet: metni siz tamamlayın, tazmin sözü vermeyin."
    else:   # soru ve diğerleri
        metin = _mektup("Mesajınız için teşekkür ederiz. Ekibimiz sorunuzu inceleyip size dönecek.", numune, ek)
        insan = "Soru: cevabı siz ekleyin."
    return CevapTaslagi(konu="", metin=metin, insan_bakmali=insan)


def ingilizce_cevap(konu: str, logo_var: bool = False) -> CevapTaslagi:
    """Türkçe yazmayan kişiye kısa, fiyatsız cevap."""
    metin = ("Hello,\n\nThank you for your message. We have received it and will get back to you shortly.\n\n"
             "So that we can prepare your offer, please let us know the product, the quantity, the delivery country"
             + (" and your company name.\n\n" if logo_var else ", your company name, and send us your logo file.\n\n")
             + "Kind regards,\n" + imza_en())
    return CevapTaslagi(konu=("Re: " + konu) if konu else "Your message", metin=metin,
                        insan_bakmali="Yabancı dilde yazılmış: cevabı kontrol edin.")


def imza_en() -> str:
    return imza().replace("Satış ·", "Sales ·").replace("0 (542)", "+90 542").replace("hijyenlab.com/", "hijyenlab.com/en/")


# --- Atölye'den gelen talebin notu ----------------------------------------------------------

# Yurt dışında özel kokunun alt sınırı (1 palet = 36 koli); Atölye'deki kuralla aynı
YURT_DISI_KOKU_KOLI_OSHIBORI, YURT_DISI_KOKU_KOLI = 36, 72


def tl_oku(yazi: str) -> float | None:
    """'17.052,00 TL' / '17052' -> 17052.0; tutar olarak okunamıyorsa None."""
    m = re.fullmatch(r"(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2}))?\s*(?:TL)?", (yazi or "").strip(), re.I)
    return float(m[1].replace(".", "") + "." + (m[2] or "0")) if m else None


def atolye_notu(notlar: str) -> dict:
    """Atölye'nin "Başlık: değer" satırları -> sözlük. Yalnız satır başındaki başlıklar okunur; olmayan alan boştur."""
    satirlar = {}
    for satir in (notlar or "").splitlines():
        ad, ayrac, deger = satir.partition(":")
        if ayrac and ad.strip() not in satirlar:
            satirlar[ad.strip()] = deger.strip()
    d = {"baskisiz": satirlar.get("Baskı", "").lower().startswith("baskısız"), "koku": koku_yazimi(satirlar.get("Koku", "")),
         "ozel_koku": satirlar.get("Özel koku", ""), "zemin": "", "zemin_hex": "", "zemin_pantone": "",
         "renk_sayisi": None, "tutar": None, "tutar_metni": satirlar.get("Müşterinin gördüğü tutar", ""),
         "klise_dahil": True, "dil": atolye_dili(notlar), "yurt_disi": yurt_disi_mi(notlar),
         "isitici_adet": None, "isitici_tutar": None}
    m = re.match(r"(Beyaz|Renkli)(?:\s*\((.+)\))?", satirlar.get("Zemin", ""))
    if m:
        d["zemin"] = m.group(1).lower()
        ton = (m.group(2) or "").strip()
        if re.fullmatch(r"#[0-9a-fA-F]{6}", ton):
            d["zemin_hex"] = ton.lower()
        elif ton.lower().startswith("pantone"):
            d["zemin_pantone"] = ton
    m = re.match(r"(\d{1,2})\b", satirlar.get("Baskı rengi sayısı", ""))
    if m:
        d["renk_sayisi"] = int(m.group(1))
    m = re.match(r"(\d{1,3}(?:\.\d{3})*|\d+)(?:,(\d{1,2}))?\s*TL", d["tutar_metni"])
    if m:
        d["tutar"] = float(m.group(1).replace(".", "") + "." + (m.group(2) or "0"))
        d["klise_dahil"] = "klişe hariç" not in d["tutar_metni"]
    m = re.match(r"(\d{1,3}) adet(?: · ([\d.,]+ TL))?", satirlar.get("Isıtıcı", ""))   # tutar kargo dahil, havlu tutarına ek
    if m and int(m[1]):
        d["isitici_adet"], d["isitici_tutar"] = int(m[1]), tl_oku(m[2] or "")
    return d


def yurt_disi_mi(notlar: str) -> bool:
    return re.search(r"^Yurt dışı · dil \w+", notlar or "", re.M) is not None


ULKELER = {"DE": "Almanya", "NL": "Hollanda", "BE": "Belçika", "FR": "Fransa", "GB": "Birleşik Krallık", "UK": "Birleşik Krallık",
           "AT": "Avusturya", "CH": "İsviçre", "IT": "İtalya", "ES": "İspanya", "PT": "Portekiz", "GR": "Yunanistan",
           "BG": "Bulgaristan", "RO": "Romanya", "PL": "Polonya", "SE": "İsveç", "DK": "Danimarka", "NO": "Norveç",
           "FI": "Finlandiya", "IE": "İrlanda", "US": "ABD", "CA": "Kanada", "AE": "Birleşik Arap Emirlikleri",
           "SA": "Suudi Arabistan", "QA": "Katar", "KW": "Kuveyt", "IQ": "Irak", "RU": "Rusya", "UA": "Ukrayna",
           "AZ": "Azerbaycan", "GE": "Gürcistan", "CY": "Kıbrıs", "IL": "İsrail", "EG": "Mısır", "MA": "Fas", "LY": "Libya",
           "CZ": "Çekya", "HU": "Macaristan", "RS": "Sırbistan", "HR": "Hırvatistan", "SI": "Slovenya", "SK": "Slovakya",
           "LU": "Lüksemburg", "AL": "Arnavutluk", "MK": "Kuzey Makedonya", "BA": "Bosna Hersek", "KZ": "Kazakistan"}


def yurt_disi_bilgisi(t) -> dict:
    """Yurt dışı talebinde ülke adı, koli ve toplam adet (ürün tanınırsa)."""
    koli = re.match(r"(\d+)\s*koli", (t["adet"] or "").strip())
    urun = fiyatlar()["urunler"].get(urun_kodu_bul(t["urun"] or ""))
    n = int(koli.group(1)) if koli else None
    kod = (t["sehir"] or "").strip()
    return {"ulke": ULKELER.get(kod.upper(), kod), "koli": n, "adet": n * urun["koli_ici"] if n and urun else None}


def ozel_koku_uyarisi(ozel_koku: str, urun_kodu: str = "", adet: int | None = None, koli: int | None = None) -> str:
    """Özel koku alt sınırının altındaysa uyarı. Yurt içinde adet, yurt dışında koli üzerinden."""
    if not ozel_koku:
        return ""
    f = fiyatlar()
    sinir = f["ozel_koku_min_adet_oshibori"] if urun_kodu == "OSHIBORI" else f["ozel_koku_min_adet"]
    if koli is not None:
        en_az = YURT_DISI_KOKU_KOLI_OSHIBORI if urun_kodu == "OSHIBORI" else YURT_DISI_KOKU_KOLI
        return "" if koli >= en_az else f"Özel koku yurt dışında bu üründe en az {en_az} koli ({en_az // 36} palet) içindir."
    if adet is not None and adet < sinir:
        return f"Özel koku bu üründe en az {sinir:,} adet içindir.".replace(",", ".")
    return ""


# --- Atölye'den gelen talebe cevap ----------------------------------------------------------

def atolye_dili(notlar: str) -> str:
    """Yurt dışı talebinin dili ('de', 'en' ...); yurt içi talepte 'tr'."""
    m = re.search(r"^Yurt dışı · dil ([a-z]{2})\b", notlar or "", re.M)
    return m.group(1) if m else "tr"


def atolye_cevabi(t: dict, logo_geldi: bool = False) -> tuple[str, str]:
    """Atölye talebine (konu, metin): 'talebinizi aldık'. Türkçe dışındaki talepler İngilizce cevaplanır.
    Baskılı işlerde logo dosyası taleple geldiyse "aldık" yazılır, gelmediyse istenir."""
    notlar = t.get("notlar") or ""
    n = atolye_notu(notlar)
    turkce = not n["yurt_disi"] or n["dil"] == "tr"
    baskisiz = n["baskisiz"]
    adet = _tek_satir(t.get("adet"), 40)
    if adet.isdigit():
        adet = f"{int(adet):,}".replace(",", ".") + " adet" if turkce else f"{int(adet):,} pcs"
    elif not turkce:
        adet = adet.replace("koli", "cartons")
    urun = _tek_satir(t.get("urun"), 100)
    if not turkce:
        for tr, en in (("Rulo Islak Havlu", "rolled wet towel"), ("Katlı Islak Havlu", "folded wet towel"),
                       ("Islak Mendil", "wet wipe"), ("Pamuk Havlu", "cotton towel")):
            urun = urun.replace(tr, en)
    alanlar = (("Ürün", "Product", urun), ("Baskı", "Printing", ("Baskısız" if turkce else "Unprinted") if baskisiz else ""),
               ("Koku", "Scent", (f"{_tek_satir(n['ozel_koku'])} " + ("(özel koku)" if turkce else "(custom scent)"))
                if n["ozel_koku"] else ""),
               ("Miktar", "Quantity", adet),
               ("Teslimat", "Delivery", _tek_satir(t.get("sehir"), 100)),
               ("Tasarım no", "Design no", _tek_satir(t.get("tasarim_no"), 40)))
    bilgi = "\n".join(f"- {tr if turkce else en}: {deger}" for tr, en, deger in alanlar if deger)
    kisi = _tek_satir(t.get("ad"))
    if turkce:
        hitap = f"Merhaba {kisi}," if kisi else "Merhaba,"
        logo = "" if baskisiz else ("Baskı için logonuzu bu maile yanıt olarak göndermeniz yeterli (varsa vektörel, "
                                    "yoksa yüksek çözünürlüklü dosya).")
        if logo_geldi and not baskisiz:
            logo = "Logo dosyanızı da aldık."
        parca = [hitap, "Tasarım Atölyesi'nden gönderdiğiniz talebi aldık, teşekkür ederiz.", bilgi,
                 "Size özel teklifimizi hazırlayıp bu adrese göndereceğiz. Değiştirmek istediğiniz bir şey varsa "
                 "yazmanız yeterli.", logo, NUMUNE_TEKLIFI, "Saygılarımızla,\n" + imza()]
        return "Tasarım Atölyesi talebinizi aldık", "\n\n".join(p for p in parca if p)
    logo = "" if baskisiz else ("For printing, please reply to this e-mail with your logo file (vector if available, "
                                "otherwise high resolution).")
    if logo_geldi and not baskisiz:
        logo = "We have also received your logo file."
    parca = [f"Hello {kisi}," if kisi else "Hello,", "Thank you for your request through our Design Studio.", bilgi,
             "We will prepare your quotation and send it to this address. If you would like to change anything, "
             "just let us know.", logo, "Kind regards,\n" + imza_en()]
    return "We have received your HijyenLab request", "\n\n".join(p for p in parca if p)


# --- Tanıtım ve hatırlatma ----------------------------------------------------------------

# Konu satırı: 3-6 kelime, işletme adını içerir, soru değil, spam kelimesi yok
KONU_KALIBI = {
    "restoran": "{ad} masasındaki son şey", "kebapci": "{ad} masasındaki son şey",
    "balik": "{ad} masasındaki son şey", "fast_food": "{ad} paketindeki mendil",
    "kafe": "{ad} servisinde bir havlu", "pastane": "{ad} servisinde bir mendil",
    "otel": "{ad} havuz başında bir havlu", "kuafor": "{ad} için sıcak havlu",
    "guzellik": "{ad} için bakım sonrası havlu", "spa": "{ad} için bakım sonrası havlu",
    "catering": "{ad} etkinliklerinde bir mendil", "arac_kiralama": "{ad} araçlarında bir mendil",
    "toptanci": "{ad} müşterileri için logolu havlu", "ajans": "{ad} müşterileri için logolu havlu",
}
KONU_VARSAYILAN = "{ad} logolu ıslak havlu"
KUAFOR_KANITI = "Türkiye'nin önde gelen kuaför ve güzellik merkezleri için de üretiyoruz."
KUMAS = "Kağıt peçete değil, kumaş gibi yumuşak."


def _referans_secimi(musteri: dict) -> list[str]:
    liste = im.referanslar(musteri.get("tur"))
    if len(liste) <= 3:
        return liste
    # Her mail aynı üç ismi saymasın: işletmeye göre sabit (her seferinde aynı) bir başlangıç noktası
    bas = sum(ord(c) for c in (musteri.get("ad") or "")) % len(liste)
    return [liste[(bas + i) % len(liste)] for i in range(3)]


def _ve(liste: list[str]) -> str:
    return liste[0] if len(liste) == 1 else ", ".join(liste[:-1]) + " ve " + liste[-1]


def tanitim_konusu(ad: str, tur: str | None) -> str:
    konu = KONU_KALIBI.get(tur or "", KONU_VARSAYILAN).format(ad=ad)
    if len(konu) <= 45:
        return konu
    kisa = ad if len(ad) <= 45 else ad[:46].rsplit(" ", 1)[0]     # kelimenin ortasından kesme
    return kisa.strip()


def tanitim_maili_yaz(musteri: dict, hatirlatma: bool = False, onceki: str = "") -> TanitimMaili:
    ad = _tek_satir(musteri.get("ad")) or "İşletmeniz"
    tur = musteri.get("tur") or ""
    if hatirlatma:
        m = re.match(r"Konu:\s*(.*)", onceki or "")
        eski = m.group(1).strip() if m else tanitim_konusu(ad, tur)
        konu = eski if sade(eski).startswith("ynt:") else f"Ynt: {eski}"
        metin = _mektup(
            f"Birkaç gün önce {ad} logolu ıslak havlu ve mendil için yazmıştım.",
            "Kumaşı elinizde görmeniz için ücretsiz numune gönderelim, kargo bizden. Teslim adresini ve yetkili "
            "kişiyi bu maile yanıt olarak yazmanız yeterli.")
        return TanitimMaili(konu=konu, metin=metin)

    cumle = im.SEKTOR_CUMLESI.get(tur, im.VARSAYILAN)
    refs = _referans_secimi(musteri)
    if tur in im.TOPTAN_TURLER:
        p1 = (f"{ad} olarak müşterilerinize, onların logosunu taşıyan tek tek paketli ıslak havlu ve mendil "
              "sunabilirsiniz; tasarımı, logolu görseli, üretimi ve sevkiyatı biz yapıyoruz.")
        cagri = ("Bir müşterinizin logosuyla örnek görsel görmek ister misiniz? Logoyu bu maile yanıt olarak "
                 "göndermeniz yeterli; en geç 2 saat içinde ücretsiz hazırlayalım.")
    else:
        p1 = f"{ad} için {cumle} üretebiliriz."
        if musteri.get("marka"):
            p1 = p1[:-1] + "; bütün şubelerinize aynı tasarımla tedarik edebiliriz."
        cagri = (f"{ad} logolu paketin görselini görmek ister misiniz? \"Evet\" yazmanız yeterli; en geç 2 saat "
                 "içinde ücretsiz hazırlayıp gönderelim.")
        if tur == "otel":
            cagri += " Bu işe başka bir arkadaşınız bakıyorsa iletmeniz yeterli."
    kanit = (f"{_ve(refs)} için de üretiyoruz." if refs else KUAFOR_KANITI) + " " + KUMAS
    return TanitimMaili(konu=tanitim_konusu(ad, tur), metin=_mektup(p1, kanit, cagri))


def teklif_karti(s: Siniflandirma, gonderen: str, ekler: list[str]) -> str:
    """Panelde 'Teklif dosyası' kartı: teklif için gereken bilgileri tek yerde toplar."""
    t = s.teklif_bilgileri
    satirlar = [
        "FİYAT TEKLİFİ TALEBİ",
        f"Firma: {s.firma_adi or '?'}",
        f"Gönderen: {gonderen}",
        f"Telefon: {s.telefon or '?'}",
        f"Ürün: {t.urun_kodu or '?'}",
        f"Adet: {t.adet or 'belirtilmedi (minimum)'}",
        f"Teslim şehri: {t.sehir or '?'}",
        f"Zemin: {t.zemin_rengi or '?'}",
        f"Baskı renkleri: {', '.join(t.baski_renkleri) or '?'}",
        f"Koku: {t.koku or 'belirtilmedi'}",
        f"Tekrar sipariş: {'evet' if t.tekrar_siparis else 'hayır'}",
        f"Numune istiyor: {'evet' if s.numune_istiyor else 'hayır'}",
        f"Logo eki: {'var' if s.logo_eki_var else 'yok'}" + (f" ({', '.join(ekler)})" if ekler else ""),
        f"Özet: {s.ozet}",
    ]
    if s.eksik_bilgiler:
        satirlar.append("Eksik: " + ", ".join(s.eksik_bilgiler))
    return "\n".join(satirlar)

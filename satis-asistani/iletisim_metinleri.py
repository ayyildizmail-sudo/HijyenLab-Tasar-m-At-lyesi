"""Sektöre göre referanslar ve e-postası olmayan işletmeler için telefon konuşma notu.

Metinler sabittir (yapay zeka kullanılmaz, maliyetsiz ve öngörülebilir), firma_profili.md'deki
"Sektöre göre anlatım" ve "Kumaşı anlatma" bölümlerine dayanır. Fiyat, sağlık iddiası, teslim
sözü yoktur. WhatsApp kullanılmaz (Hakan Bey kararı, 10 Aralık 2026).
"""
from __future__ import annotations


# Sektöre göre tek cümlelik kullanım anı (firma profilindeki anlatım)
SEKTOR_CUMLESI = {
    "kebapci": "yemek sonrası masaya bırakılan, logonuzu taşıyan tek tek paketli ıslak mendil ve ıslak havlu",
    "restoran": "yemek sonrası masaya bırakılan, logonuzu taşıyan tek tek paketli ıslak mendil ve ıslak havlu",
    "balik": "balık sonrası masaya bırakılan, logonuzu taşıyan tek tek paketli ıslak mendil ve ıslak havlu",
    "fast_food": "her paket servisin içine konan, logonuzu taşıyan tek tek paketli ıslak mendil",
    "kafe": "servisle birlikte sunulan, logonuzu taşıyan tek tek paketli ıslak havlu ve mendil",
    "pastane": "servisle birlikte sunulan, logonuzu taşıyan tek tek paketli ıslak mendil",
    "otel": "restoranda, odada ve havuz başında misafirin gördüğü, logonuzu taşıyan ıslak havlu ve mendil",
    "kuafor": "her müşteride kullanılan, salonunuzun adını taşıyan tek tek paketli ıslak havlu",
    "guzellik": "sade ve şık, salonunuzun adını taşıyan tek tek paketli ıslak havlu",
    "spa": "misafirlerinize sunulan, logonuzu taşıyan tek tek paketli ıslak havlu",
    "catering": "etkinliklerinizde dağıtılan, logonuzu taşıyan tek tek paketli ıslak mendil",
    "arac_kiralama": "araçlarda misafirinize verilen, logonuzu taşıyan tek tek paketli ıslak mendil",
    "toptanci": "müşterilerinize sunabileceğiniz, onların logosunu taşıyan tek tek paketli ıslak havlu ve mendil",
    "ajans": "müşterilerinize sunabileceğiniz, onların logosunu taşıyan tek tek paketli ıslak havlu ve mendil",
}
TOPTAN_TURLER = ("toptanci", "ajans")   # ürünü kendi müşterilerine satanlar
# İzinli referanslar (bütün müşterilerden izin alındı). Tanıtım mailinde sektöre göre en fazla 3 isim kullanılır.
# Kararlar: docs/KATALOG_MUSTERI_KARARLARI.md (Hakan Bey ile tek tek, 4 Aralık 2026)
REFERANSLAR = {
    "otel": ["Çırağan Palace Kempinski", "Four Seasons", "Hilton", "Mandarin Oriental", "Sheraton", "Swissôtel",
             "Mövenpick", "Marriott", "DoubleTree by Hilton", "Titanic", "Rixos", "Merit", "Divan", "Barut Hotels",
             "TUI Magic Life"],
    "restoran": ["Sahan", "Novikov", "Lacivert", "Garson Şükrü", "Gürkan Şef", "7 Mehmet", "Tarihi Kazancılar"],
    "spa": ["Hürrem Sultan Hamamı", "Çırağan Palace Kempinski", "Four Seasons", "Mandarin Oriental", "Swissôtel",
            "Mövenpick"],
    # Toptancı ve ajanslar ürünü restoran, otel ve kurumlara satar: her sektörden tanıdık isimler
    "karma": ["Hilton", "Çırağan Palace Kempinski", "Sahan", "Novikov", "Akbank", "İstanbul Büyükşehir Belediyesi"],
    "yok": [],   # kuaför ve berber: mail gider, referans adı yazılmaz
}
REFERANS_GRUBU = {
    **dict.fromkeys(("otel", "arac_kiralama"), "otel"),
    **dict.fromkeys(("restoran", "kebapci", "balik", "fast_food", "kafe", "pastane", "catering"), "restoran"),
    **dict.fromkeys(("guzellik", "spa"), "spa"),
    "kuafor": "yok",
    **dict.fromkeys(("toptanci", "ajans"), "karma"),
}
TUM_REFERANSLAR = sorted({ad for liste in REFERANSLAR.values() for ad in liste})


def referanslar(tur: str | None) -> list[str]:
    return REFERANSLAR[REFERANS_GRUBU.get(tur or "", "restoran")]


VARSAYILAN = "müşterilerinize sunulan, logonuzu taşıyan tek tek paketli ıslak havlu ve mendil"


def telefon_notu(musteri: dict) -> str:
    """Arayan kişi için kısa konuşma akışı (okunacak metin değil, hatırlatma)."""
    cumle = SEKTOR_CUMLESI.get(musteri.get("tur") or "", VARSAYILAN)
    return ("1) Kendinizi tanıtın: HijyenLab, İKA Kurumsal Tedarik. Satın almaya kim bakıyor, sorun.\n"
            f"2) Tek cümle: {cumle[0].upper() + cumle[1:]}.\n"
            "3) Kumaş: kağıt peçete değil, kumaş gibi yumuşak; yırtılmaz, tüy bırakmaz.\n"
            + ("4) Çağrı: bir müşterilerinin logosunu isteyin, örnek görseli ücretsiz hazırlayacağınızı söyleyin; "
               "bayi fiyatı sözü vermeyin.\n" if musteri.get("tur") in TOPTAN_TURLER else
               "4) Çağrı: logolarını info@hijyenlab.com adresine e-postayla isteyin, ücretsiz görsel hazırlayacağınızı söyleyin.\n") +
            "5) İlgilenirse ücretsiz numune teklif edin (kargo bizden); adres ve yetkili kişiyi alın.\n"
            "Fiyat sorulursa: adet ve zemin rengine göre size özel teklif hazırlarız.")

"""E-postası olmayan işletmeler için WhatsApp mesajı ve telefon konuşma notu.

Metinler sabittir (yapay zeka kullanılmaz, maliyetsiz ve öngörülebilir), firma_profili.md'deki
"Sektöre göre anlatım" ve "Kumaşı anlatma" bölümlerine dayanır. Fiyat, sağlık iddiası, teslim
sözü yoktur. Mesaj yalnız siz düğmeye basınca WhatsApp'ta açılır; asistan kendiliğinden göndermez.
"""
from __future__ import annotations

import re
from urllib.parse import quote

IMZA = "HijyenLab · hijyenlab.com"
CIKIS = "Bu tür mesaj almak istemezseniz \"ret\" yazmanız yeterli."   # ticari iletide ret hakkı
CAGRI = "Logonuzu buraya gönderin; logolu paketin görselini en geç 2 saat içinde ücretsiz hazırlayıp buradan iletelim."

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
CAGRI_OZEL = {
    "toptanci": "Bir müşterinizin logosunu buraya gönderin; örnek görseli en geç 2 saat içinde ücretsiz hazırlayıp buradan iletelim.",
}
CAGRI_OZEL["ajans"] = CAGRI_OZEL["toptanci"]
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


# WhatsApp açılışı: işletmenin müşterisinin yaşadığı an ({ad} = işletme adı)
SEKTOR_ANI = {
    "kebapci": "Kebabın ardından masaya bırakılan ıslak mendil, misafirin sizden götürdüğü son şey.",
    "restoran": "Yemeğin ardından masaya bırakılan ıslak mendil, misafirin sizden götürdüğü son şey.",
    "balik": "Balığın ardından masaya bırakılan ıslak mendil, misafirin sizden götürdüğü son şey.",
    "fast_food": "Her paket servisin içinden çıkan ıslak mendil, müşterinin elinde kalan son şey.",
    "kafe": "Kahvenin yanında sunulan ıslak havlu, misafirin masada en son dokunduğu şey.",
    "pastane": "Tatlının yanında uzatılan ıslak mendil, misafirin masada en son dokunduğu şey.",
    "otel": "Havuz başında uzatılan serin havlu, misafirin tatilden aklında kalan küçük ayrıntılardan biri.",
    "kuafor": "Tıraştan sonra uzatılan sıcak havlu, müşterinin koltuktan kalkmadan önceki son anı.",
    "guzellik": "Bakımın sonunda uzatılan sıcak havlu, müşterinin salonunuzdan aklında kalan son an.",
    "spa": "Bakımın sonunda uzatılan sıcak havlu, misafirin aklında kalan son an.",
    "catering": "Etkinlik masasındaki ıslak mendil, davetlinin eve götürdüğü küçük bir hatıra.",
    "arac_kiralama": "Araçta misafire uzatılan ıslak mendil, yolculuğun ilk ikramı.",
    "toptanci": "Restoran ve otel müşterilerinizin masasına kendi logolarıyla giden ıslak havlu ve mendil, sizin de satabileceğiniz bir ürün.",
    "ajans": "Müşterilerinizin logosuyla masaya giden ıslak havlu ve mendil, her gün görülen bir promosyon ürünü.",
}
VARSAYILAN_AN = "Masaya bırakılan ıslak mendil, müşterinin sizden götürdüğü son şey."


def whatsapp_metni(musteri: dict) -> str:
    ad = (musteri.get("ad") or "").strip()
    tur = musteri.get("tur") or ""
    selam = (f"Merhaba, {ad} için yazıyorum; ben HijyenLab'dan Hakan Ayyıldız." if ad
             else "Merhaba, ben HijyenLab'dan Hakan Ayyıldız.")
    if tur in CAGRI_OZEL:
        govde = (f"{SEKTOR_ANI[tur]} Tasarımı ve logolu görseli biz hazırlıyoruz, üretip sevk ediyoruz: tek tek paketli, "
                 "kağıt peçete değil, kumaş gibi yumuşak.")
    else:
        sahip = f"{ad} logosu" if ad else "sizin logonuz"
        govde = (f"{SEKTOR_ANI.get(tur, VARSAYILAN_AN)} Üzerinde {sahip} olsun istiyoruz: tek tek paketli, "
                 "kağıt peçete değil, kumaş gibi yumuşak.")
    return f"{selam}\n\n{govde}\n\n{CAGRI_OZEL.get(tur, CAGRI)}\n\n{IMZA}\n{CIKIS}"


def telefon_notu(musteri: dict) -> str:
    """Arayan kişi için kısa konuşma akışı (okunacak metin değil, hatırlatma)."""
    cumle = SEKTOR_CUMLESI.get(musteri.get("tur") or "", VARSAYILAN)
    return ("1) Kendinizi tanıtın: HijyenLab, İKA Kurumsal Tedarik. Satın almaya kim bakıyor, sorun.\n"
            f"2) Tek cümle: {cumle[0].upper() + cumle[1:]}.\n"
            "3) Kumaş: kağıt peçete değil, kumaş gibi yumuşak; yırtılmaz, tüy bırakmaz.\n"
            + ("4) Çağrı: bir müşterilerinin logosunu isteyin, örnek görseli ücretsiz hazırlayacağınızı söyleyin; "
               "bayi fiyatı sözü vermeyin.\n" if musteri.get("tur") in CAGRI_OZEL else
               "4) Çağrı: logolarını WhatsApp'tan isteyin, ücretsiz görsel hazırlayacağınızı söyleyin.\n") +
            "5) İlgilenirse ücretsiz numune teklif edin (kargo bizden); adres ve yetkili kişiyi alın.\n"
            "Fiyat sorulursa: adet ve zemin rengine göre size özel teklif hazırlarız.")


def telefon_numarasi(ham: str) -> str | None:
    """Türkiye numarasını WhatsApp biçimine çevirir: 905xxxxxxxxx. Sabit hatlar da kabul edilir."""
    rakam = re.sub(r"\D", "", ham or "")
    if rakam.startswith("00"):
        rakam = rakam[2:]
    if rakam.startswith("90") and len(rakam) == 12:
        return rakam
    if rakam.startswith("0") and len(rakam) == 11:
        return "9" + rakam
    if len(rakam) == 10 and rakam[0] in "2345":
        return "90" + rakam
    return None


def whatsapp_baglantisi(telefon: str, metin: str) -> str | None:
    no = telefon_numarasi(telefon)
    return f"https://wa.me/{no}?text={quote(metin)}" if no else None


def cep_mi(telefon: str) -> bool:
    no = telefon_numarasi(telefon)
    return bool(no and no[2] == "5")

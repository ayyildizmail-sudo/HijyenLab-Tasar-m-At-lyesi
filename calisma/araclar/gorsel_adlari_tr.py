# -*- coding: utf-8 -*-
"""Turkce gorsel adi onerileri: eski ad -> yeni ad (None = kullanilmiyor, paketten cikar).
-480/-600/-800/-1200 gibi genislik ekleri yeni ada aynen eklenir."""
TR_YENI = {
 # kullanilmayan dosyalar
 'ana-gomulu-baskisiz-katli.webp': None,
 'ana-gomulu-baskisiz-rulo-25x25.webp': None,
 'ana-gomulu-isitici-bm41.webp': None,
 'oshibori-paket-ve-havlu.webp': None,
 'sirket-logolu-islak-mendil-600.webp': None,
 # calisma adi tasiyanlar
 'ana-gomulu-referans-yedi-mehmet.webp': 'ornek-logolu-islak-havlu-paketi.webp',
 'islak-havlu-ihracat.webp': 'islak-havlu-ihracat-dunya-haritasi.webp',
 'pamuklu-islak-havlu.webp': 'ambalajsiz-rulo-islak-havlu.webp',
 # koku gorselleri: aranan kalip "... kokulu islak havlu"
 'islak-havlu-kokusu-cay.webp': 'yesil-cay-kokulu-islak-havlu.webp',
 'islak-havlu-kokusu-flambeau.webp': 'flambeau-cicegi-kokulu-islak-havlu.webp',
 'islak-havlu-kokusu-limon.webp': 'limon-kokulu-islak-havlu.webp',
 'islak-havlu-kokusu-mandalina.webp': 'mandalina-kokulu-islak-havlu.webp',
 # kisaltilmis marka adlari
 'logolu-islak-havlu-paketi-garson.webp': 'logolu-islak-havlu-paketi-garson-sukru.webp',
 'logolu-islak-havlu-paketi-moven.webp': 'logolu-islak-havlu-paketi-movenpick.webp',
 'logolu-islak-havlu-paketi-swiss.webp': 'logolu-islak-havlu-paketi-swissotel.webp',
 'logolu-islak-havlu-paketi-iletisim.webp': 'logolu-islak-havlu-paketi-iletisim-baskanligi.webp',
 'logolu-islak-havlu-paketi-tubitak.webp': 'logolu-islak-havlu-paketi-tubitak-bilgem.webp',
 'logolu-islak-havlu-paketi-valilik.webp': 'logolu-islak-havlu-paketi-istanbul-valiligi.webp',
 # "olcek" yerine aranan kelime
 'islak-mendil-paketi-olcek.webp': 'islak-mendil-paketi-gercek-boyut.webp',
 'katli-islak-havlu-paketi-olcek.webp': 'katli-islak-havlu-paketi-gercek-boyut.webp',
 'rulo-islak-havlu-paketi-olcek.webp': 'rulo-islak-havlu-paketi-gercek-boyut.webp',
 'oshibori-paketi-olcek.webp': 'oshibori-paketi-gercek-boyut.webp',
 # kullanim alani gorselleri
 'oshibori-havayolu.webp': 'ucakta-oshibori-sicak-havlu.webp',
 'oshibori-otel.webp': 'otelde-oshibori-karsilama-havlusu.webp',
 'oshibori-restoran.webp': 'restoranda-oshibori-servisi.webp',
 'oshibori-spa.webp': 'spada-oshibori-sicak-havlu.webp',
 'oshibori-yat-tekne.webp': 'yatta-ve-teknede-oshibori.webp',
 'oshibori-tabak-yesil-cay.webp': 'pamuklu-oshibori-havlu-yesil-cay.webp',
 # ayni logonun uc adi
 'sertifika-ifra-logo.webp': 'ifra-uyumlu-koku-logosu.webp',
 'urunler-ifra-logo.webp': 'ifra-uyumlu-koku-logosu.webp',
 'ifra-logo.webp': 'ifra-uyumlu-koku-logosu.webp',
 # blog: "blog-" on eki Google icin anlamsiz
 'blog-oshibori-tabak-yesil-cay.webp': 'siyah-tabakta-oshibori-havlu.webp',
 'blog-oshibori-yesil-cay.webp': 'japonyada-yesil-cayla-oshibori.webp',
 'blog-sicak-havlu-tepside.webp': 'tepside-rulo-sicak-havlu-servisi.webp',
 'blog-sicak-soguk-rulolar.webp': 'ahsap-altlikta-rulo-islak-havlu.webp',
 'blog-soguk-havlu-buzdolabi.webp': 'buzdolabinda-soguk-islak-havlu.webp',
 'blog-ucakta-sicak-havlu.webp': 'ucakta-yolcuya-sicak-havlu.webp',
 'sicak-havlu-rulo-islak-havlu.webp': 'ahsap-tabakta-rulo-sicak-havlu.webp',
 'soguk-havlu-buzdolabi.webp': 'buzdolabinda-soguk-havlu.webp',
 'islak-havlu-isiticisi-oshibori.webp': 'oshibori-icin-islak-havlu-isiticisi-bm41.webp',
}

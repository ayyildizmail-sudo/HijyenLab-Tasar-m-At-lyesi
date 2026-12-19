"""Yapay zekasız kurallar: sınıflandırma, bilgi çıkarma, şablonlar."""
import guvenlik_kontrolu as gk
import iletisim_metinleri as im
import kurallar as kr
from kurallar import Kategori as K

ONCEKI = "Konu: Mavi Koy masasındaki son şey\n\nMerhaba"


def sinif(konu, metin, onceki="", **ek):
    return kr.siniflandir({"konu": konu, "metin": metin, **ek}, onceki)


def test_kategoriler():
    assert sinif("Fiyat", "BM12'den 10.000 adet için fiyat alabilir miyiz?").kategori == K.teklif_talebi
    assert sinif("Ynt: x", "Evet, görmek isteriz.", ONCEKI).kategori == K.tanitima_olumlu_cevap
    assert sinif("Ynt: x", "Teşekkürler ama çalıştığımız bir firma var.", ONCEKI).kategori == K.tanitima_olumsuz_cevap
    assert sinif("Sipariş", "20.000 adet sipariş vermek istiyoruz.").kategori == K.siparis
    assert sinif("Faturanız oluşturuldu", "Aralık ayı e-fatura bilginize.").kategori == K.tedarikci_veya_fatura
    assert sinif("Otomatik yanıt: Merhaba", "İzindeyim.").kategori == K.otomatik_yanit
    assert sinif("Merhaba", "Out of office", otomatik=True).kategori == K.otomatik_yanit
    assert sinif("Google'da ilk sıra", "SEO hizmetimizle Google'da ilk sıraya taşıyalım.").kategori == K.spam
    s = sinif("Merhaba", "Islak havlular eksik geldi.")
    assert s.kategori == K.sikayet and s.guven < 0.7 and s.onem == 5     # şikâyete her zaman siz bakarsınız


def test_emin_olunmayan_siz_bakin():
    assert sinif("Selam", "Toplantı notlarını iletiyorum.").guven < 0.7
    assert sinif("Bilgi", "Oshibori sıcak servis edilebilir mi?").guven < 0.7
    s = sinif("Ynt: x", "Evet ama şu an için hayır, belki sonra.", ONCEKI)    # çelişkili
    assert s.guven < 0.7
    # "evet" tek başına tanıtıma cevap değilse (bizim mailimize yanıt değil) olumlu sayılmaz
    assert sinif("Merhaba", "Evet").kategori != K.tanitima_olumlu_cevap


def test_bilgi_cikarma():
    s = sinif("Fiyat", "BM12 ıslak havludan 10 bin adet, teslimat Bodrum'a.\nAhmet\nMavi Koy Otel\n0532 111 22 33")
    t = s.teklif_bilgileri
    assert (t.urun_kodu, t.adet, t.sehir) == ("BM12", 10000, "Bodrum")
    assert s.firma_adi == "Mavi Koy Otel" and s.telefon == "0 (532) 111 22 33"
    assert s.eksik_bilgiler == ["logo"]
    assert sinif("Fiyat", "Logo ekte, fiyat?", ekler=["logo.png"]).logo_eki_var
    # Bulunamayan ya da birden çok olan alan boş kalır (panelde siz doldurursunuz)
    t = sinif("Fiyat", "İzmir ve Ankara için 5000 adet ve 10000 adet fiyat").teklif_bilgileri
    assert (t.urun_kodu, t.adet, t.sehir) == ("", 0, "")
    assert kr.urun_kodu_bul("25×30 cm rulo") == "BM12" and kr.urun_kodu_bul("OSHİBORİ") == "OSHIBORI"
    assert kr.urun_kodu_bul("30x30 ve BM12") == ""
    assert kr.adet_bul("25x30 rulo") == 0 and kr.adet_bul("15k") == 15000


def test_sehir_cift_anlamli_ve_koku():
    assert kr.sehir_bul("başım ağrı yapıyor") == "" and kr.sehir_bul("Ordu olarak değil") == ""
    assert kr.sehir_bul("Teslimat Ordu'ya olacak") == "Ordu"
    assert kr.sehir_bul("Bodrum Mandalinası kokusu istiyoruz") == ""        # koku adı şehir değil
    assert kr.koku_bul("Bodrum Mandalinası kokusu") == "Bodrum Mandalinası"
    assert kr.sehir_bul("Adres: Bodrum, Muğla") == "Bodrum"


def test_kendi_adresimiz_ve_telefonumuz_bilgi_sayilmaz():
    from ayarlar import AYAR
    s = sinif("Ynt: x", f"Fiyat nedir?\n\n{AYAR.firma_adres}\n0 (542) 569 98 69", ONCEKI)
    assert s.teklif_bilgileri.sehir == "" and s.telefon == ""


def test_tanitim_sablonlari_denetimden_temiz_gecer():
    for tur in list(im.SEKTOR_CUMLESI) + ["", "bilinmeyen"]:
        for hat in (False, True):
            t = kr.tanitim_maili_yaz({"ad": "Deniz Yıldızı", "tur": tur}, hatirlatma=hat,
                                     onceki="Konu: Deniz Yıldızı masasındaki son şey\n\nMerhaba")
            assert gk.denetle(f"{t.konu}\n{t.metin}") == [], (tur, hat)
            assert "Deniz Yıldızı" in t.konu and len(t.konu) <= 50 and "?" not in t.konu.replace("Ynt: ", "")
            govde = t.metin.split("Saygılarımızla")[0]
            assert len(govde.split()) <= (70 if hat else 90)
            anilan = [r for r in im.TUM_REFERANSLAR if r in t.metin]
            assert len(anilan) <= 3 and set(anilan) <= set(im.referanslar(tur))
            assert "Hakan Ayyıldız" in t.metin
    h = kr.tanitim_maili_yaz({"ad": "A", "tur": "otel"}, hatirlatma=True, onceki="Konu: A havuz başında bir havlu\n\nx")
    assert h.konu == "Ynt: A havuz başında bir havlu" and "ücretsiz numune" in h.metin


def test_uzun_ad_konusu_kelime_ortasindan_kesilmez():
    k = kr.tanitim_konusu("Çok Uzun Adlı Bir Butik Otel ve Restoran İşletmesi", "otel")
    assert len(k) <= 45 and not k.endswith("İşle")


def test_cevap_sablonlari():
    for konu, metin, ek in [("Fiyat", "BM12 fiyatı?", []), ("Ynt: x", "Evet isteriz", []),
                            ("Ynt: x", "Evet, logomuz ekte", ["logo.png"]), ("Sipariş", "Sipariş veriyoruz", []),
                            ("Merhaba", "Ürün bozuk geldi", []), ("Bilgi", "Numune gönderir misiniz?", [])]:
        s = sinif(konu, metin, ONCEKI, ekler=ek)
        c = kr.cevap_yaz({}, s)
        assert gk.denetle(c.metin) == [], (konu, c.metin)
        assert c.metin.startswith("Merhaba,") and "Hakan Ayyıldız" in c.metin
    s = sinif("Fiyat", "BM12 fiyatı?")
    c = kr.cevap_yaz({}, s)
    assert "kaç adet" in c.metin and "şehir" in c.metin and "Hangi ürünü" not in c.metin   # yalnız eksikler sorulur
    s = sinif("Bilgi", "Numune gönderir misiniz?")
    assert "adres" in kr.cevap_yaz({}, s).metin
    c = kr.cevap_yaz({}, sinif("Merhaba", "Ürün bozuk geldi"))
    assert "tazmin" in c.insan_bakmali


def test_yapay_zeka_tamamen_cikti():
    from pathlib import Path
    kok = Path(__file__).resolve().parent.parent
    assert not (kok / "yapay_zeka.py").exists()
    assert "anthropic" not in (kok / "requirements.txt").read_text().lower()
    assert "ANTHROPIC" not in (kok / ".env.example").read_text()
    for py in kok.glob("*.py"):
        assert "import anthropic" not in py.read_text(encoding="utf-8"), py


def test_gelen_mail_bastan_sona_kurallarla_islenir():
    """Taklit yok: gerçek kurallar ve şablonlarla teklif talebi -> kart + cevap taslağı; şikâyet -> siz bakın."""
    import islemler
    import veritabani as vt
    from tests.test_temel import gelen
    with vt.baglanti() as con:
        assert islemler.gelen_maili_isle(con, gelen(
            "satin@mavikoy.com", "Fiyat", "BM12'den 10.000 adet fiyat alabilir miyiz? Teslimat Bodrum.\nMavi Koy Otel")) \
            == "cevap_taslagi"
        islemler.gelen_maili_isle(con, gelen("a@b.com", "Merhaba", "Ürünler bozuk geldi."))
        m = con.execute("SELECT * FROM mail WHERE kimden='satin@mavikoy.com'").fetchone()
        assert m["kategori"] == "teklif_talebi" and not m["insan_baksin"]
        assert "Ürün: BM12" in m["teklif_karti"] and "Teslim şehri: Bodrum" in m["teklif_karti"]
        t = con.execute("SELECT * FROM taslak WHERE gelen_mail_id=?", (m["id"],)).fetchone()
        assert t["durum"] == "onay_bekliyor" and t["bulgular"] == "[]" and "Logonuzu" in t["metin"]
        s = con.execute("SELECT * FROM mail WHERE kimden='a@b.com'").fetchone()
        assert s["kategori"] == "sikayet" and s["insan_baksin"] == 1


def test_hatirlatma_10_gun_sonra_ve_takilan_kilit_kalkar():
    """Hakan Bey kararı (19.12.2026): tanıtım hatırlatması 10. gün. Takılı kalan iş kilidi 1 saatte kalkar."""
    import time
    from datetime import timedelta
    import veritabani as vt
    from ayarlar import AYAR
    assert AYAR.hatirlatma_gun == 10
    with vt.baglanti() as con:
        for ad, gun in (("Dokuz Gün", 9), ("On Gün", 10)):
            mid = vt.musteri_ekle(con, ad=ad, eposta=f"info@{gun}gun.example", kaynak="elle")
            once = (vt.simdi_dt() - timedelta(days=gun, minutes=1)).strftime("%Y-%m-%d %H:%M:%S")
            con.execute("UPDATE musteri SET durum='yazildi', son_temas=? WHERE id=?", (once, mid))
            con.execute("INSERT INTO mail (yon, musteri_id, kimden, kime, konu, metin, deneme, tarih) "
                        "VALUES ('giden', ?, 'info@hijyenlab.com', 'x', 'k', 'm', 1, ?)", (mid, once))
        adlar = [m["ad"] for m in vt.hatirlatma_bekleyenler(con, AYAR.hatirlatma_gun)]
        assert adlar == ["On Gün"]
        # Çöken bir işten kalan kilit: süresi geçmişse yeni iş başlar
        con.execute("INSERT OR REPLACE INTO is_kilidi (ad, sahip, bitis) VALUES ('gelen', 'olu', ?)", (time.time() - 1,))
    with vt.is_kilidi("gelen"):
        pass

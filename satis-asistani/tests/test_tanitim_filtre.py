"""'Taslak yaz': şehir/ilçe ve sektör seçimi yalnız seçilen işletmelere taslak yazar."""
import islemler
import kurallar as kr
import veritabani as vt


def _sahte(m):
    return kr.TanitimMaili(konu="Konu", metin=f"Merhaba {m['ad']}")


def _hazirla():
    with vt.baglanti() as con:
        vt.musteri_ekle(con, ad="Bodrum Otel", eposta="a@bodrumotel.com", tur="otel", sehir="Muğla", ilce="Bodrum", kaynak="elle")
        vt.musteri_ekle(con, ad="Bodrum Kebap", eposta="a@bodrumkebap.com", tur="kebapci", sehir="Muğla", ilce="Bodrum", kaynak="elle")
        vt.musteri_ekle(con, ad="Fethiye Otel", eposta="a@fethiyeotel.com", tur="otel", sehir="Muğla", ilce="Fethiye", kaynak="elle")
        vt.musteri_ekle(con, ad="Ankara Otel", eposta="a@ankaraotel.com", tur="otel", sehir="Ankara", ilce="Çankaya", kaynak="elle")
        vt.musteri_ekle(con, ad="E-postasız", tur="otel", sehir="Muğla", ilce="Bodrum", kaynak="elle")


def _kime():
    with vt.baglanti() as con:
        return sorted(r[0] for r in con.execute("SELECT kime FROM taslak"))


def test_secenekler_sayilarla_gelir():
    _hazirla()
    with vt.baglanti() as con:
        s = islemler.tanitim_secenekleri(con)
    assert s["bolgeler"] == {"Ankara": 1, "Bodrum": 2, "Çankaya": 1, "Fethiye": 1, "Muğla": 3}
    assert s["sektorler"] == {"otel": 3, "kebapci": 1}


def test_ilce_ve_sektor_birlikte(monkeypatch):
    monkeypatch.setattr(kr, "tanitim_maili_yaz", _sahte)
    _hazirla()
    assert islemler.tanitim_taslaklari_olustur(10, "bodrum", "otel", ilerleme=lambda s: None) == 1
    assert _kime() == ["a@bodrumotel.com"]


def test_sehir_ile_secim_ve_bos_secim_hepsi(monkeypatch):
    monkeypatch.setattr(kr, "tanitim_maili_yaz", _sahte)
    _hazirla()
    assert islemler.tanitim_taslaklari_olustur(10, "Muğla", "", ilerleme=lambda s: None) == 3
    assert "a@ankaraotel.com" not in _kime()
    assert islemler.tanitim_taslaklari_olustur(10, ilerleme=lambda s: None) == 1   # kalan: Ankara


def test_uyan_yoksa_hicbir_sey_yazilmaz_ve_soylenir(monkeypatch):
    monkeypatch.setattr(kr, "tanitim_maili_yaz", _sahte)
    _hazirla()
    mesaj = []
    assert islemler.tanitim_taslaklari_olustur(10, "İzmir", "", ilerleme=mesaj.append) == 0
    assert _kime() == [] and "uyan" in mesaj[0]


def test_panel_kutusu_secenekleri_gosterir_ve_iletir(monkeypatch):
    import panel
    _hazirla()
    alinan = {}
    monkeypatch.setattr(panel, "arka_planda", lambda ad, f, *a: alinan.setdefault("a", a) or True)
    c = panel.app.test_client()
    c.post("/giris", data={"sifre": "test-sifre-uzun-1"})
    html = c.get("/").get_data(as_text=True)
    assert '<option value="Bodrum">Bodrum (2)</option>' in html and "(3)" in html
    with c.session_transaction() as s:
        csrf = s["csrf"]
    c.post("/is/tanitim", data={"csrf": csrf, "adet": "5", "bolge": "Bodrum", "sektor": "otel"})
    assert alinan["a"] == (5, "Bodrum", "otel")

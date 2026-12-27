"""'Bizi nereden buldu?': site formundaki işaretten dolar, elle seçilir, raporda sayılır; sizin seçiminiz ezilmez."""
import pytest

import islemler
import veritabani as vt


def _form(n, metin="Merhaba, 5000 adet logolu ıslak mendil için fiyat istiyoruz.", isaret="", adres="ayse@otel.example"):
    return {"message_id": f"<f{n}@site>", "kimden": "info@hijyenlab.com", "yanit_adresi": adres, "kimden_ad": "HijyenLab",
            "kime": "info@hijyenlab.com", "konu": "Web sitesi formu: yeni talep", "uid": n,
            "metin": f"{metin}\nE-posta: {adres}\n{isaret}\n\n---\nDil: tr\nSayfa: https://www.hijyenlab.com/\n", "yeni_metin": ""}


def _isle(m):
    with vt.baglanti() as con:
        islemler.gelen_maili_isle(con, m)
        return con.execute("SELECT m.id, m.nereden, g.ozet FROM mail g LEFT JOIN musteri m ON m.id=g.musteri_id "
                           "ORDER BY g.id DESC LIMIT 1").fetchone()


@pytest.fixture
def c():
    import panel
    c = panel.app.test_client()
    c.post("/giris", data={"sifre": "test-sifre-uzun-1"})
    with c.session_transaction() as s:
        c.csrf = s["csrf"]
    return c


@pytest.mark.parametrize("isaret,kod", [
    ("(#Google)", "google"), ("(#G)", "google_reklam"), ("(#G-OSH12)", "google_reklam"), ("(#IG-OSH12)", "instagram"),
    ("(#FB)", "facebook"), ("(#Yandex)", "diger_arama"), ("(#ChatGPT)", "yapay_zeka"), ("(#MetaAI)", "yapay_zeka"),
    ("(#LI)", "diger"), ("", None), ("Sipariş (#4512) hakkında yazıyorum", None)])
def test_formdaki_isaret_kaynagi_doldurur(isaret, kod):
    r = _isle(_form(1, isaret=isaret))
    assert r["id"] and r["nereden"] == kod
    assert ("Nereden buldu" in r["ozet"]) == bool(kod)


def test_isaret_metinden_ayrilir_formsuz_maile_bakilmaz():
    m = islemler._site_formu_ac(_form(1, isaret="(#IG-OSH12)"))
    assert "#IG" not in m["yeni_metin"] and "5000 adet" in m["yeni_metin"]
    duz = _form(2, isaret="(#Google)") | {"kimden": "ayse@otel.example", "yanit_adresi": "", "konu": "Fiyat",
                                         "metin": "5000 adet logolu ıslak mendil fiyatı nedir? (#Google)"}
    assert _isle(duz | {"yeni_metin": duz["metin"]})["nereden"] is None


def test_secim_kaydedilir_ve_formla_ezilmez(c):
    mid = _isle(_form(1, isaret="(#Google)"))["id"]
    y = c.post(f"/musteri/{mid}/nereden?f=bak", data={"csrf": c.csrf, "nereden": "tavsiye", "sayfa": "gelen"})
    assert y.status_code == 302 and y.location.endswith("/gelen?f=bak")
    assert _isle(_form(2, isaret="(#IG)"))["nereden"] == "tavsiye"
    assert 'value="tavsiye" selected' in c.get("/gelen").get_data(as_text=True)
    assert 'value="tavsiye" selected' in c.get("/musteriler").get_data(as_text=True)


def test_gecersiz_secim_ve_girissiz_istek_reddedilir(c):
    import panel
    mid = _isle(_form(1))["id"]
    d = {"csrf": c.csrf, "nereden": "tavsiye", "sayfa": "gelen"}
    assert c.post(f"/musteri/{mid}/nereden", data=d | {"nereden": "uydurma"}).status_code == 400
    assert c.post(f"/musteri/{mid}/nereden", data=d | {"sayfa": "https://kotu.example"}).status_code == 400
    assert c.post("/musteri/9999/nereden", data=d).status_code == 404
    assert c.post(f"/musteri/{mid}/nereden", data=d | {"csrf": ""}).status_code == 400
    panel.app.test_client().post(f"/musteri/{mid}/nereden", data=d)
    with vt.baglanti() as con:
        assert con.execute("SELECT nereden FROM musteri WHERE id=?", (mid,)).fetchone()[0] is None


def test_rapor_kaynaga_gore_sayar(c):
    a = _isle(_form(1, isaret="(#Google)"))["id"]
    _isle(_form(2, isaret="(#Google)"))                                     # aynı müşteri ikinci kez yazdı: tek talep
    _isle(_form(3, adres="b@kafe.example"))
    c.post("/musteri/ekle", data={"csrf": c.csrf, "ad": "Telefonla Arayan Lokanta", "nereden": "tavsiye"})
    c.post("/musteri/ekle", data={"csrf": c.csrf, "ad": "Listeden Eklenen İşletme"})      # talebi yok, sayılmaz
    with vt.baglanti() as con:
        for no, mid, durum, gun in (("T1", a, "kabul", 0), ("T2", a, "gonderildi", 0), ("T3", a, "kabul", 60),
                                    ("T4", None, "hazirlandi", 0), ("T5", a, "olusturuluyor", 0)):
            con.execute("INSERT INTO teklif (teklif_no, musteri_id, firma, secenekler, satirlar, tarih, gecerlilik, durum, "
                        "olusturma) VALUES (?,?,'x','[]','[]','','',?,datetime('now','localtime',?))", (no, mid, durum, f"-{gun} days"))
        r = {n["ad"]: (n["talep"], n["teklif"], n["kabul"]) for n in vt.rapor(con, 30)["nereden"]}
        tum = {n["ad"]: (n["talep"], n["teklif"], n["kabul"]) for n in vt.rapor(con, None)["nereden"]}
    assert r == {"Google araması": (1, 2, 1), "Tavsiye": (1, 0, 0), "Henüz seçilmedi": (1, 1, 0)}
    assert tum["Google araması"] == (1, 3, 2)
    assert "Bizi nereden buldular?" in c.get("/rapor").get_data(as_text=True)


def test_eski_veritabanina_sutun_eklenir():
    with vt.baglanti() as con:
        con.execute("ALTER TABLE musteri DROP COLUMN nereden")
    vt.kur()
    with vt.baglanti() as con:
        assert "nereden" in {s[1] for s in con.execute("PRAGMA table_info(musteri)")}

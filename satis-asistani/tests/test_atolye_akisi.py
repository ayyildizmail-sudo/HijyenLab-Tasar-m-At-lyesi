"""Atölye talebi → müşteri kaydı → onay bekleyen cevap taslağı → teklif formu. Hiçbir adım kendiliğinden mail göndermez."""
import dataclasses
import json
import re
import time
from datetime import timedelta

import pytest

import atolye_kapisi as ak
import eposta
import islemler
import kurallar as kr
import veritabani as vt

ANAHTAR = "a" * 20 + "B" * 20
TALEP = {"musteri_izni": True, "firma": "Deniz Otel", "ad": "Ayşe Yılmaz", "eposta": "Ayse@Deniz-Otel.com",
         "telefon": "0532 111 22 33", "sehir": "Muğla / Bodrum", "urun": "25 × 30 cm Rulo Islak Havlu",
         "adet": "5200", "not": "Baskı: Logolu / baskılı\nKoku: Flambau\nAtölye talep no: t-1", "tasarim_no": "HL-ABC234"}


@pytest.fixture
def panel_(monkeypatch):
    import panel
    monkeypatch.setattr(panel, "AYAR", dataclasses.replace(panel.AYAR, atolye_anahtari=ANAHTAR))
    monkeypatch.setattr(eposta, "smtp_ile_gonder", lambda *a, **k: pytest.fail("kendiliğinden mail gönderildi"))
    return panel


def _gonder(p, sayac=[0], **degisen):
    sayac[0] += 1
    govde = json.dumps(TALEP | degisen).encode()
    z, n = str(int(time.time())), f"nonce-{sayac[0]:012d}"
    y = p.app.test_client().post("/atolye/talep", data=govde, headers={
        "X-Atolye-Zaman": z, "X-Atolye-Nonce": n, "X-Atolye-Imza": ak.imza_hesapla(ANAHTAR, z, n, govde)})
    assert y.status_code == 200
    return y.get_json()["no"]


def _hepsi(sql, *a):
    with vt.baglanti() as con:
        return [dict(r) for r in con.execute(sql, a)]


def _giris(p):
    c = p.app.test_client()
    c.post("/giris", data={"sifre": "test-sifre-uzun-1"})
    return c


def test_yeni_musteri_ve_taslak_hazirlanir(panel_):
    _gonder(panel_)
    [m] = _hepsi("SELECT * FROM musteri")
    assert (m["ad"], m["eposta"], m["sehir"], m["ilce"], m["durum"], m["kaynak"]) == (
        "Deniz Otel", "ayse@deniz-otel.com", "Muğla", "Bodrum", "ilgileniyor", "atolye")
    [t] = _hepsi("SELECT * FROM taslak")
    assert (t["tur"], t["durum"], t["kime"], t["musteri_id"]) == ("cevap", "onay_bekliyor", "ayse@deniz-otel.com", m["id"])
    assert "Merhaba Ayşe Yılmaz," in t["metin"] and "5.200 adet" in t["metin"] and "logonuzu" in t["metin"]
    assert "HL-ABC234" in t["metin"] and json.loads(t["bulgular"]) == []
    assert _hepsi("SELECT * FROM mail") == []
    c = _giris(panel_)
    assert "Cevap taslağı hazır" in c.get("/atolye").get_data(as_text=True)
    assert "/teklif/yeni?atolye=" in c.get("/taslaklar").get_data(as_text=True)


def test_ayni_musteri_ikinci_kez_acilmaz_taslak_tekrarlanmaz(panel_):
    _gonder(panel_)
    _gonder(panel_, **{"not": "Baskı: Logolu / baskılı\nKoku: Flambau\nAtölye talep no: t-2"})
    _gonder(panel_, eposta="baska@deniz-otel.com", tasarim_no="HL-XYZ567")      # aynı telefon
    assert len(_hepsi("SELECT * FROM musteri")) == 1
    assert [t["kime"] for t in _hepsi("SELECT kime FROM taslak ORDER BY id")] == ["ayse@deniz-otel.com", "baska@deniz-otel.com"]
    assert len(_hepsi("SELECT * FROM atolye_talep")) == 3


def test_kayitli_musteri_degismez_bekleyen_tanitim_iptal_olur(panel_):
    with vt.baglanti() as con:
        mid = vt.musteri_ekle(con, ad="Deniz Hotel", telefon="+90 532 111 22 33", eposta="info@deniz-otel.com", kaynak="osm")
        con.execute("UPDATE musteri SET durum='taslak_hazir' WHERE id=?", (mid,))
        islemler._taslak_kaydet(con, "tanitim", "info@deniz-otel.com", "k", "m", {"id": mid, "ad": "Deniz Hotel"})
    _gonder(panel_)
    [m] = _hepsi("SELECT * FROM musteri")
    assert (m["ad"], m["eposta"], m["sehir"], m["durum"]) == ("Deniz Hotel", "info@deniz-otel.com", None, "ilgileniyor")
    assert _hepsi("SELECT durum FROM taslak WHERE tur='tanitim'")[0]["durum"] == "reddedildi"


def test_mailsiz_talep_telefonla_aranir(panel_):
    _gonder(panel_, eposta="")
    assert _hepsi("SELECT * FROM taslak") == [] and len(_hepsi("SELECT * FROM musteri")) == 1
    c = _giris(panel_)
    assert "telefonla arayın" in c.get("/atolye").get_data(as_text=True)
    assert "Deniz Otel" in c.get("/telefon").get_data(as_text=True)


def test_bozuk_adrese_ve_listeden_cikana_taslak_yok(panel_):
    with vt.baglanti() as con:
        vt.kara_listeye_ekle(con, "ayse@deniz-otel.com", "istemedi")
    _gonder(panel_)
    _gonder(panel_, eposta="a@b.com\nBcc: x@y.com", telefon="0533 000 00 00", firma="Baska Firma")
    assert _hepsi("SELECT * FROM taslak") == []
    notlar = [r["islem_notu"] for r in _hepsi("SELECT islem_notu FROM atolye_talep ORDER BY id")]
    assert "listesinden çıkmış" in notlar[0] and "Mail adresi yok" in notlar[1]


def test_yurt_disi_talebe_ingilizce_cevap(panel_):
    _gonder(panel_, sehir="DE", adet="72 koli", telefon="", **{"not": "Baskı: Logolu / baskılı\nYurt dışı · dil de"})
    [t] = _hepsi("SELECT * FROM taslak")
    assert t["metin"].startswith("Hello Ayşe Yılmaz,") and "72 cartons" in t["metin"] and "rolled wet towel" in t["metin"]
    assert "Talebiniz" not in t["metin"] and "ücretsiz" not in t["metin"]


def test_baskisiz_iste_logo_istenmez():
    _, metin = kr.atolye_cevabi(TALEP | {"notlar": "Baskı: Baskısız", "adet": "400"})
    assert "logo" not in metin.lower().replace("hijyenlab", "")


def test_atolye_musterisine_tanitim_yazilmaz(panel_):
    _gonder(panel_)
    with vt.baglanti() as con:
        con.execute("UPDATE musteri SET durum='yeni'")          # ör. deneme kayıtları sıfırlanınca
    assert islemler.tanitim_taslaklari_olustur(5, ilerleme=lambda *_: None) == 0


def test_isleme_hatasi_talebi_kaybettirmez(panel_, monkeypatch):
    monkeypatch.setattr(kr, "atolye_cevabi", lambda t: 1 / 0)
    _gonder(panel_)
    assert len(_hepsi("SELECT * FROM atolye_talep")) == 1
    assert _hepsi("SELECT * FROM musteri") == [] and _hepsi("SELECT * FROM taslak") == []   # yarım kayıt kalmaz
    assert "siz bakın" in _giris(panel_).get("/atolye").get_data(as_text=True)


def test_teklif_formu_talepten_dolar_ve_teklif_musteriye_baglanir(panel_, tmp_path):
    from PIL import Image
    no = _gonder(panel_, eposta="")
    c = _giris(panel_)
    s = c.get(f"/teklif/yeni?atolye={no}").get_data(as_text=True)
    assert 'value="Deniz Otel"' in s and 'value="Bodrum, Muğla"' in s and 'value="5200"' in s
    assert re.search(r'<option value="BM12" selected>', s) and re.search(r"<option selected>Flambeau", s)
    logo = tmp_path / "l.png"
    Image.new("RGB", (300, 120), "navy").save(logo)
    with c.session_transaction() as o:
        csrf = o["csrf"]
    y = c.post("/teklif/yeni", data={"csrf": csrf, "atolye": no, "firma": "Deniz Otel", "kisi": "", "eposta": "",
               "teslim_yeri": "Bodrum, Muğla", "koku": "Flambeau", "urun1": "BM12", "zemin1": "beyaz",
               "renk1": "lacivert", "adet1": "5200", "logo": (logo.open("rb"), "l.png")})
    assert y.status_code == 302
    [t] = _hepsi("SELECT * FROM teklif")
    assert t["musteri_id"] == _hepsi("SELECT id FROM musteri")[0]["id"]
    assert json.loads(t["satirlar"])[0]["kargo"] == 0
    assert _hepsi("SELECT bakildi FROM atolye_talep")[0]["bakildi"] == 1


def test_taninmayan_urun_kendiliginden_secilmez(panel_):
    no = _gonder(panel_, urun="Oshibori · 22,5 × 24,5 cm Pamuk Havlu", adet="72 koli")
    s = _giris(panel_).get(f"/teklif/yeni?atolye={no}").get_data(as_text=True)
    assert "otomatik hesaplanmıyor; ürünü" in s and "selected>25×30" not in s
    assert _giris(panel_).get("/teklif/yeni?atolye=999").status_code == 404


def test_bir_yil_sonra_yalniz_yazisilmamis_atolye_kaydi_silinir(panel_):
    _gonder(panel_)
    _gonder(panel_, firma="Teklifli", eposta="b@teklifli.com", telefon="0534 000 00 01", tasarim_no="HL-2")
    eski = (vt.simdi_dt() - timedelta(days=366)).strftime("%Y-%m-%d %H:%M:%S")
    with vt.baglanti() as con:
        mid = con.execute("SELECT id FROM musteri WHERE ad='Teklifli'").fetchone()[0]
        con.execute("INSERT INTO teklif (teklif_no, musteri_id, firma, secenekler, satirlar, tarih, gecerlilik) "
                    "VALUES ('HL-T', ?, 'Teklifli', '[]', '[]', '', '')", (mid,))
        con.execute("UPDATE atolye_talep SET zaman=?", (eski,))
    islemler.taslak_reddet(_hepsi("SELECT id FROM taslak ORDER BY id")[0]["id"])     # denetim kaydı da oluşur
    with vt.baglanti() as con:
        assert vt.eski_atolye_taleplerini_sil(con) == 2
    assert [m["ad"] for m in _hepsi("SELECT ad FROM musteri")] == ["Teklifli"]
    assert _hepsi("SELECT * FROM taslak") == [] and _hepsi("SELECT * FROM denetim") == []


def test_onaylaninca_deneme_modunda_kaydedilir(panel_):
    _gonder(panel_)
    tid = _hepsi("SELECT id FROM taslak")[0]["id"]
    assert "DENEME MODU" in islemler.taslak_gonder(tid)
    assert "Cevap gönderildi" in _giris(panel_).get("/atolye").get_data(as_text=True)

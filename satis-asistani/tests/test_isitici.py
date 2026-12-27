"""Teklife ısıtıcı dolap satırı: Atölye notundan dolar, toplama girer, havlu karşılaştırmasını bozmaz."""
import json

import pytest
from PIL import Image

import islemler
import kurallar as kr
import teklif_gorseli as tg
import veritabani as vt
from tests.test_atolye_akisi import _giris, _gonder, _hepsi, panel_  # noqa: F401

NOT = ("Baskı: Logolu / baskılı\nKoku: Flambeau\nMüşterinin gördüğü tutar: 19.680,00 TL (KDV ve klişe hariç)\n"
       "Isıtıcı: 1 adet · 17.052,00 TL (KDV hariç, kargosu dahil; görülen tutara ek)\nAtölye talep no: isi-1")


@pytest.mark.parametrize("satir,adet,tutar", [
    ("Isıtıcı: 1 adet · 17.052,00 TL (KDV hariç, kargosu dahil; görülen tutara ek)", 1, 17052.0),
    ("Isıtıcı: 12 adet · 204.624,50 TL (KDV hariç)", 12, 204624.5), ("Isıtıcı: 2 adet", 2, None),
    ("Isıtıcı: 0 adet", None, None), ("Isıtıcı: evet", None, None), ("Koku: Limon", None, None),
    ("Ön yazı: Isıtıcı: 3 adet · 1,00 TL", None, None)])
def test_atolye_notundan_okunur(satir, adet, tutar):
    n = kr.atolye_notu("Müşterinin gördüğü tutar: 19.680,00 TL (KDV ve klişe hariç)\n" + satir)
    assert (n["isitici_adet"], n["isitici_tutar"], n["tutar"]) == (adet, tutar, 19680.0)


def _logo(tmp_path):
    y = tmp_path / "l.png"
    Image.new("RGB", (300, 120), "navy").save(y)
    return y


def _teklif(tmp_path, **k):
    s = k.pop("secenekler", [tg.Secenek("BM12", adet=5200)])
    return islemler.teklif_olustur("Deneme Otel", "a@otel.example", "Ankara", s, _logo(tmp_path), **k)


def _oku(tid):
    with vt.baglanti() as con:
        return con.execute("SELECT * FROM teklif WHERE id=?", (tid,)).fetchone()


def test_tutar_her_secenegin_toplamina_girer(tmp_path):
    iki = [tg.Secenek("BM12", adet=5200), tg.Secenek("BM12", zemin="siyah", adet=10000)]
    a, b = _oku(_teklif(tmp_path, secenekler=iki)), _oku(_teklif(tmp_path, secenekler=iki, isitici_adet=1, isitici_tutar=17052.0))
    for x, y in zip(json.loads(a["satirlar"]), json.loads(b["satirlar"])):
        assert y["toplam"] == pytest.approx(x["toplam"] + 17052) and y["urun_bedeli"] == x["urun_bedeli"]
    assert b["genel_toplam"] == pytest.approx(a["genel_toplam"] + 17052)
    assert a["isitici"] is None


def test_tutar_yoksa_dolar_yazilir_toplama_girmez(tmp_path):
    a, b = _oku(_teklif(tmp_path)), _oku(_teklif(tmp_path, isitici_adet=2))
    assert a["genel_toplam"] == b["genel_toplam"]
    i = json.loads(b["isitici"])
    assert tg._isitici_satiri(i) == ("Isıtıcı (2 adet, %10 indirimli)", "648 $ + 700 TL kargo")


def test_indirim_yalniz_havluyla():
    assert tg.isitici_hazirla(1, None, ["BM12"])["usd"] == 324
    assert tg.isitici_hazirla(1, None, ["BM21", "BM545"])["usd"] == 324
    m = tg.isitici_hazirla(1, None, ["BM21"])
    assert m["usd"] == 360 and "indirim" not in tg._isitici_satiri(m)[0]
    assert tg.isitici_hazirla(None, 5000, ["BM12"]) is None
    for adet, tutar in ((101, None), (1, 350.0), (1, 17.0)):
        with pytest.raises(tg.TeklifHatasi):
            tg.isitici_hazirla(adet, tutar, ["BM12"])


def test_talepten_forma_ve_teklife(panel_, tmp_path):  # noqa: F811
    no = _gonder(panel_, **{"not": NOT})
    c = _giris(panel_)
    s = c.get(f"/teklif/yeni?atolye={no}").get_data(as_text=True)
    assert 'name="isitici_adet" value="1"' in s and 'name="isitici_tutar" value="17.052"' in s
    with c.session_transaction() as o:
        csrf = o["csrf"]
    d = {"csrf": csrf, "atolye": no, "firma": "Deniz Otel", "teslim_yeri": "Bodrum, Muğla", "urun1": "BM12", "zemin1": "beyaz",
         "renk1": "lacivert", "adet1": "5200", "isitici_adet": "1"}

    def gonder(**k):
        return c.post("/teklif/yeni", data=d | k | {"logo": (_logo(tmp_path).open("rb"), "l.png")}, follow_redirects=True).get_data(as_text=True)
    for bozuk in ({"isitici_tutar": "17,052,00"}, {"isitici_adet": "bir"}, {"isitici_tutar": "17"}):
        assert "Teklif hazırlanamadı" in gonder(**bozuk)
    assert _hepsi("SELECT * FROM teklif") == []
    y = gonder(isitici_tutar="17.052")
    assert "17.052 TL (KDV hariç, kargo dahil)" in y and "kur: 51,55 TL" in y
    [t] = _hepsi("SELECT * FROM teklif")
    [satir] = json.loads(t["satirlar"])
    fark = islemler.atolye_tutar_farki(t, _hepsi("SELECT * FROM atolye_talep")[0])
    assert fark["bizim"] == pytest.approx(satir["toplam"] - 17052 - satir["klise"])     # yalnız havlu karşılaştırılır
    gonder(isitici_adet="", isitici_tutar="17.052")
    assert _hepsi("SELECT isitici FROM teklif ORDER BY id DESC LIMIT 1")[0]["isitici"] is None


def test_yenilenen_teklifte_eski_kur_kullanilmaz(tmp_path):
    eski = _oku(_teklif(tmp_path, isitici_adet=1, isitici_tutar=17052.0))
    yeni = _oku(islemler.teklif_yenile(eski["id"]))
    assert json.loads(yeni["isitici"])["tutar"] is None
    assert yeni["genel_toplam"] == pytest.approx(eski["genel_toplam"] - 17052)


def test_en_dolu_teklif_sigar_sigmayan_bos_gorsel_uretmez(tmp_path, monkeypatch):
    uc = [tg.Secenek("BM12", adet=5200), tg.Secenek("BM12", zemin="siyah", adet=10000), tg.Secenek("BM545", adet=5000)]
    ad = "Çok Uzun Adlı Deneme Turizm Otelcilik ve Restoran İşletmeleri Anonim Şirketi"
    isi = tg.isitici_hazirla(20, 341040.0, ["BM12"])
    tg.olustur("T-1", ad, "İstanbul", uc, _logo(tmp_path), tmp_path / "t", alt_baslik="Deneme Kişi · İstanbul", isitici=isi)
    monkeypatch.setattr(tg, "SAYFA_Y", 1500)
    with pytest.raises(tg.TeklifHatasi, match="sığmadı"):
        tg.olustur("T-2", ad, "İstanbul", uc, _logo(tmp_path), tmp_path / "t2", isitici=isi)

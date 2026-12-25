"""Onaylanan son düzeltmeler: gönderim güvenliği, geri alma, baskısız ürün, adet yazımı, müşteri eşleştirme."""
import dataclasses
import json
import smtplib
import sqlite3
import time

import pytest
from PIL import Image

import eposta
import islemler
import kurallar as kr
import teklif_gorseli as tg
import teklif_hesapla as th
import veritabani as vt
from tests.test_atolye_akisi import _giris, _gonder, _hepsi, panel_  # noqa: F401
from tests.test_denetim_duzeltmeleri import canli
from tests.test_temel import gelen

SIFRE = "test-sifre-uzun-1"


def _taslak(tur="cevap", kime="info@ornekkebap.com", metin="Logonuzu bekliyoruz.", durum=None):
    with vt.baglanti() as con:
        mid = vt.musteri_ekle(con, ad="Örnek Kebap", eposta="info@ornekkebap.com", kaynak="elle") or \
            con.execute("SELECT id FROM musteri").fetchone()[0]
        if durum:
            con.execute("UPDATE musteri SET durum=? WHERE id=?", (durum, mid))
        return islemler._taslak_kaydet(con, tur, kime, "Ynt: logo", metin, {"id": mid, "ad": "Örnek Kebap"})


def _durum(tid):
    return _hepsi("SELECT * FROM taslak WHERE id=?", tid)[0]


def _yolla(c, adres, **veri):
    with c.session_transaction() as o:
        veri["csrf"] = o["csrf"]
    return c.post(adres, data=veri, content_type="multipart/form-data", follow_redirects=True)


# --- Gönderim ------------------------------------------------------------------------------

def test_gonderilemeyen_cevap_listede_kalir_ve_yeniden_denenir(monkeypatch, panel_):
    canli(monkeypatch)
    tid = _taslak()

    def red(m):
        raise smtplib.SMTPServerDisconnected("sunucu kapandı")
    monkeypatch.setattr(eposta, "gonder", red)
    assert islemler.taslak_gonder(tid, metin="Benim yazdığım metin").startswith("Gönderilemedi")
    assert (_durum(tid)["durum"], _durum(tid)["metin"]) == ("hata", "Benim yazdığım metin")
    s = _giris(panel_).get("/taslaklar").get_data(as_text=True)
    assert "Benim yazdığım metin" in s and "Yeniden dene" in s and "Gönderilemedi" in s
    assert "1 mail gönderilemedi" in _giris(panel_).get("/").get_data(as_text=True)
    monkeypatch.setattr(eposta, "gonder", lambda m: None)
    monkeypatch.setattr(eposta, "gonderilmise_kopyala_dene", lambda m: "")
    assert islemler.taslak_gonder(tid) == "Gönderildi."
    assert _durum(tid)["durum"] == "gonderildi" and _durum(tid)["hata"] is None


@pytest.mark.parametrize("gitmis", [True, False])
def test_gitmis_olabilecek_mail_siz_bakmadan_yeniden_gitmez(monkeypatch, panel_, gitmis):
    canli(monkeypatch)
    tid = _taslak()

    def koptu(m):
        raise eposta.BelirsizGonderim("bağlantı koptu")
    monkeypatch.setattr(eposta, "gonder", koptu)
    assert islemler.taslak_gonder(tid) == islemler.GITMIS_OLABILIR
    assert _durum(tid)["durum"] == "belirsiz"
    monkeypatch.setattr(eposta, "gonder", lambda m: pytest.fail("ikinci kez gönderildi"))
    assert "zaten" in islemler.taslak_gonder(tid)
    c = _giris(panel_)
    assert "gitmiş olabilir" in c.get("/taslaklar").get_data(as_text=True) and "gitmiş olabilir" in c.get("/").get_data(as_text=True)
    _yolla(c, f"/taslak/{tid}", islem="gitmis" if gitmis else "gitmemis")
    assert _durum(tid)["durum"] == ("gonderildi" if gitmis else "onay_bekliyor")
    assert len(_hepsi("SELECT 1 FROM mail WHERE yon='giden'")) == int(gitmis)


def test_gonderirken_kapanan_panel_belirsiz_sayilir():
    tid = _taslak()
    with vt.baglanti() as con:
        con.execute("UPDATE taslak SET durum='gonderiliyor', gonderme_baslangic=? WHERE id=?", (time.time(), tid))
    assert "kalmamış" in islemler.belirsiz_taslak_kapat(tid, True)       # şu an gerçekten gönderiliyor olabilir
    with vt.baglanti() as con:
        con.execute("UPDATE taslak SET gonderme_baslangic=? WHERE id=?", (time.time() - 3600, tid))
    assert "Gönderildi" in islemler.belirsiz_taslak_kapat(tid, True)


def test_gittikten_sonra_kaydedilemezse_yeniden_gonderilmez(monkeypatch):
    canli(monkeypatch)
    tid = _taslak()
    kopya = []
    monkeypatch.setattr(eposta, "gonder", lambda m: None)
    monkeypatch.setattr(eposta, "gonderilmise_kopyala_dene", lambda m: kopya.append(m) or "")

    def dolu(*a):
        raise sqlite3.OperationalError("database or disk is full")
    monkeypatch.setattr(islemler, "_gonderildi_kaydet", dolu)
    assert "GİTTİ" in islemler.taslak_gonder(tid)
    assert _durum(tid)["durum"] == "gonderiliyor" and "zaten" in islemler.taslak_gonder(tid)


def test_adressiz_ve_bos_metinli_taslak_gitmez(monkeypatch, panel_):
    giden = canli(monkeypatch)
    monkeypatch.setattr(eposta, "gonderilmise_kopyala_dene", lambda m: "")
    tid = _taslak(kime="")
    assert "Alıcı adresi yok" in _giris(panel_).get("/taslaklar").get_data(as_text=True)
    assert "Alıcı adresi yok" in islemler.taslak_gonder(tid, metin="Yazdım")
    assert _durum(tid)["metin"] == "Yazdım" and _durum(tid)["durum"] == "onay_bekliyor"
    assert "boş" in islemler.taslak_gonder(tid, metin="  \n")
    assert islemler.taslak_gonder(tid, kime_yeni="Ayse@Ornek.com") == "Gönderildi."
    assert giden[0]["To"] == "ayse@ornek.com"


def test_kaydet_metni_saklar_gondermez(panel_):
    tid = _taslak()
    s = _yolla(_giris(panel_), f"/taslak/{tid}", islem="kaydet", konu="Yeni konu", metin="Yarım kalan yazı").get_data(as_text=True)
    assert "Kaydedildi. Mail gönderilmedi." in s
    t = _durum(tid)
    assert (t["konu"], t["metin"], t["durum"]) == ("Yeni konu", "Yarım kalan yazı", "onay_bekliyor")


def test_eski_sayfadan_gelen_islem_hicbir_sey_yapmaz(panel_):
    tid = _taslak()
    y = _giris(panel_).post(f"/taslak/{tid}", data={"csrf": "eski", "islem": "gonder"})
    assert y.status_code == 400 and "eskimiş" in y.get_data(as_text=True) and _durum(tid)["durum"] == "onay_bekliyor"


def test_cikmak_isteyene_tanitim_gitmez(monkeypatch):
    giden = canli(monkeypatch)
    tid = _taslak("tanitim", metin="Merhaba, logolu ıslak mendil üretiyoruz.")
    with vt.baglanti() as con:
        mid = con.execute("SELECT id FROM musteri").fetchone()[0]
        con.execute("INSERT INTO mail (yon, musteri_id, kimden, konu, metin, cikis_incele, tarih) VALUES "
                    "('gelen', ?, 'info@ornekkebap.com', 'k', 'artık yazmayın', 1, ?)", (mid, vt.simdi()))
    assert "Gönderilmedi" in islemler.taslak_gonder(tid) and not giden


# --- Geri alma -------------------------------------------------------------------------------

def test_reddet_geri_alinir(panel_):
    tid = _taslak("tanitim", durum="taslak_hazir")
    c = _giris(panel_)
    assert "Son reddettikleriniz" in _yolla(c, f"/taslak/{tid}", islem="reddet").get_data(as_text=True)
    assert _hepsi("SELECT durum FROM musteri")[0]["durum"] == "atlandi"
    _yolla(c, f"/taslak/{tid}", islem="ret_geri_al")
    assert _durum(tid)["durum"] == "onay_bekliyor" and _hepsi("SELECT durum FROM musteri")[0]["durum"] == "taslak_hazir"


def test_listeden_cikarma_geri_alinir(panel_):
    _taslak(durum="ilgileniyor")
    c = _giris(panel_)
    _yolla(c, "/kara-liste", eposta="info@ornekkebap.com")
    assert _hepsi("SELECT durum FROM musteri")[0]["durum"] == "listeden_cikti"
    _yolla(c, "/kara-liste", eposta="info@ornekkebap.com", islem="geri_al")
    assert _hepsi("SELECT durum FROM musteri")[0]["durum"] == "ilgileniyor" and not _hepsi("SELECT * FROM kara_liste")
    assert "@" in _yolla(c, "/kara-liste", eposta="adres-degil").get_data(as_text=True) and not _hepsi("SELECT * FROM kara_liste")
    with vt.baglanti() as con:
        vt.kara_listeye_ekle(con, "info@ornekkebap.com", "kendisi istedi")
    assert "KENDİSİ istedi" in c.get("/kara-liste").get_data(as_text=True)


def test_telefonda_ret_dedi_geri_alinir(panel_):
    with vt.baglanti() as con:
        mid = vt.musteri_ekle(con, ad="Telefoncu Kebap", telefon="0532 000 11 22", kaynak="elle")
    c = _giris(panel_)
    _yolla(c, f"/telefon/{mid}", durum="arandi")
    assert _hepsi("SELECT telefonla_gorusuldu t FROM musteri")[0]["t"] == 1
    _yolla(c, f"/telefon/{mid}", durum="listeden_cikti")
    assert "Telefoncu" not in c.get("/telefon").get_data(as_text=True)
    assert "Geri al" in c.get("/telefon?durum=listeden_cikti").get_data(as_text=True)
    _yolla(c, f"/telefon/{mid}", durum="geri_al")
    assert _hepsi("SELECT durum FROM musteri")[0]["durum"] == "arandi"


def _teklif(secenekler=None, logo=None, tmp_path=None, **k):
    if logo is None and tmp_path is not None:
        logo = tmp_path / "logo.png"
        Image.new("RGB", (300, 120), "navy").save(logo)
    return islemler.teklif_olustur("Deniz Otel", "info@deniz.com", k.pop("yer", "Marmaris"),
                                   secenekler or [tg.Secenek("BM12", renkler=["lacivert"])], logo, **k)


def test_teklif_durumu_duzeltilir_ve_suresi_dolan_yenilenir(panel_, tmp_path):
    with vt.baglanti() as con:
        mid = vt.musteri_ekle(con, ad="Deniz Otel", eposta="info@deniz.com", kaynak="elle")
    n = _teklif(tmp_path=tmp_path, musteri_id=mid)
    c = _giris(panel_)
    _yolla(c, f"/teklif/{n}/gonderildi")
    _yolla(c, f"/teklif/{n}/ret")
    assert _hepsi("SELECT durum FROM musteri")[0]["durum"] == "olumsuz"
    assert "Durumu düzelt" in c.get(f"/teklif/{n}").get_data(as_text=True)
    _yolla(c, f"/teklif/{n}/duzelt")
    assert _hepsi("SELECT durum FROM teklif")[0]["durum"] == "gonderildi"
    assert _hepsi("SELECT durum FROM musteri")[0]["durum"] == "teklif_verildi"
    with vt.baglanti() as con:
        con.execute("UPDATE teklif SET gecerlilik='2020-01-01'")
    s = c.get(f"/teklif/{n}").get_data(as_text=True)
    assert "Teklifi yenile" in s and "Kabul edildi" in s
    s = _yolla(c, f"/teklif/{n}/yenile").get_data(as_text=True)
    eski, yeni = _hepsi("SELECT * FROM teklif ORDER BY id")
    assert yeni["durum"] == "hazirlandi" and yeni["gecerlilik"] > vt.simdi()[:10] and yeni["teklif_no"] != eski["teklif_no"]
    assert "Teklif bugünkü fiyatlarla yenilendi" in s and not _hepsi("SELECT * FROM taslak")


# --- Giriş -----------------------------------------------------------------------------------

def test_kisa_sifreyle_panel_acilmaz(monkeypatch):
    import panel
    monkeypatch.setattr(panel, "AYAR", dataclasses.replace(panel.AYAR, panel_sifresi="kisa-sifre-123"))
    y = panel.app.test_client().post("/giris", data={"sifre": "kisa-sifre-123"})
    assert y.status_code == 200 and "en az 16 karakter" in y.get_data(as_text=True)


def test_giris_kilidi_ip_degistirerek_asilamaz_tanidik_cihaz_kilitlenmez():
    import panel
    sahip = panel.app.test_client()
    assert sahip.post("/giris", data={"sifre": SIFRE}).status_code == 302
    sahip.post("/cikis")
    kodlar = [panel.app.test_client().post("/giris", data={"sifre": "x"}, environ_base={"REMOTE_ADDR": f"10.0.0.{i}"}).status_code
              for i in range(40)]
    assert kodlar.count(200) == vt.GENEL_DENEME_SINIRI and kodlar[-1] == 429
    assert panel.app.test_client().post("/giris", data={"sifre": SIFRE}).status_code == 429
    assert sahip.post("/giris", data={"sifre": SIFRE}).status_code == 302
    sahte = panel.app.test_client()
    sahte.set_cookie(panel.CIHAZ_CEREZI, "uydurma.cerez.x", path="/giris")
    assert sahte.post("/giris", data={"sifre": SIFRE}).status_code == 429


# --- Teklif ----------------------------------------------------------------------------------

@pytest.mark.parametrize("yazi,beklenen", [
    ("20000", 20000), ("20.000", 20000), ("20,000", 20000), ("20 000", 20000), ("20 bin", 20000), ("20bin", 20000),
    ("20.000 adet", 20000), ("2,5 bin", 2500), ("36 koli", 14400), ("1.000.000", 1000000), ("20.000 ADET", 20000), ("", None)])
def test_adet_yazimlari(yazi, beklenen):
    import panel
    assert panel.adet_oku(yazi, 400) == beklenen


@pytest.mark.parametrize("yazi", ["yirmi bin", "20-30 bin", "20,5", "0", "-500", "20000x", "1.00", "5000 veya 10000", "99999999999"])
def test_anlasilmayan_adet_sorulur(yazi):
    import panel
    with pytest.raises(tg.TeklifHatasi, match="Adedi anlayamadım"):
        panel.adet_oku(yazi, 400)


def test_baskisiz_urun_atolye_ile_ayni_fiyat():
    s = th.hesapla("BM12", adet=400, baskisiz=True, teslim_yeri="İzmir")
    assert (s.adet, s.koli, s.klise, s.kargo, s.toplam) == (400, 1, 0, 200, 1360)


def test_panelden_baskisiz_teklif(panel_):
    c = _giris(panel_)
    s = _yolla(c, "/teklif/yeni", firma="Deniz Otel", eposta="info@deniz.com", teslim_yeri="İzmir", urun1="BM12", adet1="400",
               baskisiz1="1", koku="Flambeau").get_data(as_text=True)
    assert "Teklif hazırlandı" in s
    [t] = _hepsi("SELECT * FROM teklif")
    assert t["genel_toplam"] == 1360 and "baskısız" in json.loads(t["satirlar"])[0]["urun"]
    konu, metin = islemler.teklif_mail_metni(t)
    assert "logolu" not in konu and "ogonuz" not in metin and "Baskısız ürün" in metin


def test_baski_rengi_isaretlenmeden_teklif_yok(panel_, tmp_path):
    logo = tmp_path / "l.png"
    Image.new("RGB", (300, 120), "navy").save(logo)
    c = _giris(panel_)
    for renk, mesaj in ([], "baskı renklerini işaretleyin"), (["beyaz"], "Beyaz zeminde beyaz"):
        s = _yolla(c, "/teklif/yeni", firma="Deniz", eposta="", teslim_yeri="İzmir", urun1="BM12", zemin1="beyaz", adet1="",
                   renk1=renk, logo=(logo.open("rb"), "l.png")).get_data(as_text=True)
        assert mesaj in s and not _hepsi("SELECT * FROM teklif")
    _yolla(c, "/teklif/yeni", firma="Deniz", eposta="", teslim_yeri="İzmir", urun1="BM12", zemin1="yeşil", adet1="",
           zemin_hex1="#1e6b3a", renk1=["sarı", "beyaz"], logo=(logo.open("rb"), "l.png"))
    [t] = _hepsi("SELECT * FROM teklif")
    assert json.loads(t["satirlar"])[0]["klise"] == 2000 and json.loads(t["secenekler"])[0]["zemin_hex"] == "#1e6b3a"


@pytest.mark.parametrize("yer,ucretsiz", [
    ("Bodrum", 1), ("Yalıkavak, Bodrum", 1), ("Muğla / Bodrum", 1), ("BODRUM/MUĞLA", 1), ("Türkbükü Bodrum Muğla", 1),
    ("Marmaris", 0), ("Bodrum Cad. No 5, İzmir", 0), ("Bodrum Mah. Ankara", 0), ("Şişli, bodrum kat", 0), ("Bodrumlu Sok. İzmir", 0)])
def test_bodrum_teslim(yer, ucretsiz):
    s = th.hesapla("BM12", on_renkler=["siyah"], teslim_yeri=yer)
    assert (s.kargo == 0) == bool(ucretsiz)
    tablo = str(tg._tablo(s, yer, 1))
    assert ("Bodrum teslim, kargo ücretsiz" in tablo) == bool(ucretsiz) and (ucretsiz or "Bodrum" not in tablo)


def test_uzun_firma_adi_kesilmez_ve_latin_disi_sorulur(tmp_path):
    ad = "Akdeniz Turizm Otelcilik ve Restoran İşletmeciliği Gıda Sanayi Ticaret Anonim Şirketi"
    satir, boyut = tg._ad_sigdir(ad, 1000)
    assert " ".join(satir) == ad and len(satir) == 2 and all(tg._gen(p, boyut, 700) <= 1000 for p in satir)
    assert tg.yazilabilir_mi("Çiğköfteci Şükrü & Oğulları – Café №1") or tg.yazilabilir_mi("Çiğköfteci Şükrü & Oğulları")
    with pytest.raises(tg.TeklifHatasi, match="Latin harfleriyle"):
        tg.olustur("HL-1", "فندق البحر", "İzmir", [tg.Secenek("BM12", renkler=["siyah"])], tmp_path / "yok.png", tmp_path)


def test_fiyat_listesi_karari():
    f = tg.fiyatlar()
    assert f["urunler"]["BM545"]["renkli"] == 2.9 and f["ozel_koku_min_adet_oshibori"] == 10000
    assert "Oshibori" in kr.ozel_koku_uyarisi("Lavanta", "", 5000) or kr.ozel_koku_uyarisi("Lavanta", "BM12", 5000)
    assert not kr.ozel_koku_uyarisi("Lavanta", "BM12", 20000)


# --- Atölye ----------------------------------------------------------------------------------

def test_ayni_telefon_baska_firma_ayri_musteri(panel_):
    _gonder(panel_)
    _gonder(panel_, firma="Bambaşka Kafe", eposta="sahip@baskakafe.com", tasarim_no="HL-B")
    assert [m["ad"] for m in _hepsi("SELECT ad FROM musteri ORDER BY id")] == ["Deniz Otel", "Bambaşka Kafe"]
    assert "Bu telefon şu müşteride de var: Deniz Otel" in _hepsi("SELECT islem_notu n FROM atolye_talep ORDER BY id")[1]["n"]
    _gonder(panel_, firma="Deniz Otel Plajı", eposta="Ayse@Deniz-Otel.com", tasarim_no="HL-C")      # aynı mail: aynı müşteri
    assert len(_hepsi("SELECT 1 FROM musteri")) == 2


def test_yurt_disi_talepte_teklif_dugmesi_yok(panel_):
    no = _gonder(panel_, sehir="DE", adet="36 koli", telefon="", **{"not": "Baskı: Logolu / baskılı\nYurt dışı · dil de"})
    c = _giris(panel_)
    s = c.get("/atolye").get_data(as_text=True)
    assert "Yurt dışı talebi, fiyatı siz belirleyin" in s and "Almanya" in s and "36 koli" in s and f"atolye={no}" not in s
    assert f"atolye={no}" not in c.get("/taslaklar").get_data(as_text=True)
    assert c.get(f"/teklif/yeni?atolye={no}").status_code == 302


def test_atolye_talebinden_form_dolar_ve_tutar_karsilastirilir(panel_, tmp_path):
    no = _gonder(panel_, sehir="İzmir", **{"not": "Baskı: Logolu / baskılı\nÖzel koku: Lavanta\nZemin: Renkli (#1e6b3a)\n"
                 "Baskı rengi sayısı: 2 (renkli zemin dahil)\nMüşterinin gördüğü tutar: 38.000,00 TL (KDV hariç)"})
    c = _giris(panel_)
    s = c.get(f"/teklif/yeni?atolye={no}").get_data(as_text=True)
    assert 'value="Lavanta"' in s and 'value="#1e6b3a"' in s and "2 baskı rengi var" in s and "<option selected>yeşil" in s
    logo = tmp_path / "l.png"
    Image.new("RGB", (300, 120), "navy").save(logo)
    s = _yolla(c, "/teklif/yeni", atolye=no, firma="Deniz Otel", eposta="", teslim_yeri="İzmir", urun1="BM12", zemin1="yeşil",
               renk1=["sarı"], adet1="5200", ozel_koku="Lavanta", logo=(logo.open("rb"), "l.png")).get_data(as_text=True)
    assert "Müşterinin gördüğü tutar" in s and "38.000,00 TL" in s and "Bu teklif farklı" in s and "Dikkat:" in s
    assert "Lavanta" in _hepsi("SELECT koku FROM teklif")[0]["koku"]


def test_atolye_satiri_cevabin_gercek_durumunu_gosterir(panel_):
    _gonder(panel_)
    c = _giris(panel_)
    for durum, yazi in (("onay_bekliyor", "Onayınızı bekliyor"), ("hata", "gönderilemedi"), ("belirsiz", "gitmiş olabilir"),
                        ("reddedildi", "reddedildi")):
        with vt.baglanti() as con:
            con.execute("UPDATE taslak SET durum=?", (durum,))
        assert yazi in c.get("/atolye").get_data(as_text=True), durum


# --- Gelen mail ------------------------------------------------------------------------------

def test_bakmaniz_gereken_mail_ozette_gorunur_ve_bos_cevap_acilir(panel_):
    with vt.baglanti() as con:
        i = con.execute("INSERT INTO mail (yon, message_id, kimden, konu, metin, kategori, insan_baksin, tarih) VALUES "
                        "('gelen', '<b@x>', 'a@b.com', 'Muhasebe', 'Cari hesap ekstresi rica ederiz', 'diger', 1, ?)",
                        (vt.simdi(),)).lastrowid
    c = _giris(panel_)
    assert "Bakmanız gereken 1 mail var" in c.get("/").get_data(as_text=True)
    assert "Cari hesap ekstresi" in c.get("/gelen?f=bak").get_data(as_text=True)
    _yolla(c, f"/gelen/{i}/cevap")
    [t] = _hepsi("SELECT * FROM taslak")
    assert (t["kime"], t["konu"], t["metin"], t["gelen_mail_id"]) == ("a@b.com", "Ynt: Muhasebe", "", i)
    assert "boş" in islemler.taslak_gonder(t["id"], metin="")
    _yolla(c, f"/gelen/{i}/cevap")
    assert len(_hepsi("SELECT * FROM taslak")) == 1
    _yolla(c, f"/gelen/{i}/bakildi")
    assert "Bakmanız gereken" not in c.get("/").get_data(as_text=True)


def test_mail_kutusuna_baglanilamiyor_uyarisi(monkeypatch, panel_):
    def koptu(*a, **k):
        raise OSError("timed out")
    monkeypatch.setattr(eposta, "yeni_mailleri_getir", koptu)
    for n in range(2):
        assert "Mail kutusuna bağlanılamıyor" not in _giris(panel_).get("/").get_data(as_text=True)
        with pytest.raises(OSError):
            islemler.gelen_kutusunu_isle(ilerleme=lambda s: None)
    assert "Mail kutusuna bağlanılamıyor" in _giris(panel_).get("/").get_data(as_text=True)
    monkeypatch.setattr(eposta, "yeni_mailleri_getir", lambda *a, **k: (1, 0, []))
    islemler.gelen_kutusunu_isle(ilerleme=lambda s: None)
    assert "Mail kutusuna bağlanılamıyor" not in _giris(panel_).get("/").get_data(as_text=True)


def test_denemede_onaylanan_cevap_gercege_gecerken_kaybolmaz(panel_):
    tid = _taslak()
    assert "DENEME" in islemler.taslak_gonder(tid)
    c = _giris(panel_)
    _yolla(c, "/deneme-sifirla")
    assert _durum(tid)["durum"] == "onay_bekliyor"
    s = c.get("/").get_data(as_text=True)
    assert "Şu müşterilere gerçek cevap gitmedi" in s and "Örnek Kebap" in s


@pytest.mark.parametrize("metin", ["ÇIKARILMAK İSTİYORUM", "Yazmayın artık", "Rahatsız etmeyin", "Lütfen artık yazmayın.",
                                   "Merhaba.\nRahatsız etmeyiniz lütfen"])
def test_kisa_cikis_istekleri(metin):
    assert eposta.listeden_cikma_mi("Ynt: Mavi Otel", metin)


@pytest.mark.parametrize("metin", ["Paketin üstüne adres yazmayın artık, yalnız logo olsun", "Arka yazı çıkarılmak isteniyor mu bilmiyorum"])
def test_baski_istegi_cikis_sayilmaz(metin):
    assert not eposta.listeden_cikma_mi("Ynt: tasarım", metin)


# --- Aynı talebin yeniden gönderilmesi, uzun not --------------------------------------------

def test_ayni_talep_yeniden_gelirse_ikinci_kayit_acilmaz(panel_):
    no = _gonder(panel_)
    assert _gonder(panel_) == no
    assert [len(_hepsi(f"SELECT * FROM {t}")) for t in ("atolye_talep", "musteri", "taslak")] == [1, 1, 1]
    assert _gonder(panel_, adet="8000") != no                                   # numara aynı, bilgi farklı: kaybolmaz
    assert _gonder(panel_, **{"not": "Koku: Limon\nAtölye talep no: t-9"}) != no    # aynı tasarımla yeni talep
    assert len(_hepsi("SELECT * FROM atolye_talep")) == 3


def test_numarasiz_talep_hep_kaydedilir(panel_):
    assert _gonder(panel_, **{"not": "Koku: Limon"}) != _gonder(panel_, **{"not": "Koku: Limon"})


def test_yarim_kalan_talep_yeniden_gelince_tamamlanir(monkeypatch, panel_):
    asil = islemler.atolye_talebini_isle
    monkeypatch.setattr(islemler, "atolye_talebini_isle", lambda no: 1 / 0)
    no = _gonder(panel_)
    assert _hepsi("SELECT * FROM taslak") == []
    monkeypatch.setattr(islemler, "atolye_talebini_isle", asil)
    assert _gonder(panel_) == no and len(_hepsi("SELECT * FROM taslak")) == 1


def test_uzun_not_4000_harfe_kadar_saklanir_ve_numara_kaybolmaz(panel_):
    uzun = {"not": "Ön yazı: " + "ş" * 3500 + "\nAtölye talep no: t-uzun"}
    no = _gonder(panel_, **uzun)
    assert _hepsi("SELECT notlar FROM atolye_talep")[0]["notlar"] == uzun["not"]
    cok_uzun = {"not": "Ön yazı: " + "ş" * 5000 + "\nAtölye talep no: t-cok-uzun"}
    no2 = _gonder(panel_, **cok_uzun)
    assert no2 != no and _gonder(panel_, **cok_uzun) == no2
    son = _hepsi("SELECT * FROM atolye_talep ORDER BY id DESC")[0]
    assert (len(son["notlar"]), son["talep_no"]) == (4000, "t-cok-uzun")
    assert "/teklif/yeni?atolye=" in _giris(panel_).get("/atolye").get_data(as_text=True)


# --- Yurt dışında özel koku: Oshibori 36, diğer ürünler 72 koli ------------------------------

@pytest.mark.parametrize("urun,koli,uyari", [
    ("Oshibori", 35, "36 koli"), ("Oshibori", 36, ""), ("25 × 30 cm Rulo Islak Havlu", 40, "72 koli"),
    ("25 × 30 cm Rulo Islak Havlu", 71, "72 koli"), ("25 × 30 cm Rulo Islak Havlu", 72, "")])
def test_yurt_disi_ozel_koku_siniri(panel_, urun, koli, uyari):
    _gonder(panel_, sehir="DE", urun=urun, adet=f"{koli} koli", telefon="",
            **{"not": "Baskı: Logolu / baskılı\nÖzel koku: Lavanta\nYurt dışı · dil de"})
    s = _giris(panel_).get("/atolye").get_data(as_text=True)
    assert ("Özel koku yurt dışında" in s) == bool(uyari) and (not uyari or f"en az {uyari}" in s)


def test_flambeau_eski_yazimla_da_taninir(panel_):
    for metin in ("Koku flambau olsun", "FLAMBAU", "flambeau kokulu"):
        assert kr.koku_bul(metin) == "Flambeau"
    for yazim in ("Flambau", "Flambeau"):
        no = _gonder(panel_, **{"not": f"Koku: {yazim}\nAtölye talep no: t-{yazim}"})
        s = _giris(panel_).get(f"/teklif/yeni?atolye={no}").get_data(as_text=True)
        assert "<option selected>Flambeau" in s

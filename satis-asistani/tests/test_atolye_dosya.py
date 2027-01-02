"""Taleple gelen logo dosyası: imza, tür, sınır, eşleşme, taslak cümlesi, indirme, silme, yedek."""
import base64
import hashlib
import io
import json
import re
import time
import zipfile
from datetime import timedelta
from pathlib import Path

import pytest
from PIL import Image

import atolye_dosya as ad
import islemler
import kurallar as kr
import teklif_gorseli as tg
import veritabani as vt
from tests.test_atolye_akisi import ANAHTAR, TALEP, _giris, _gonder, _hepsi, panel_  # noqa: F401


def _png(renk="red", boyut=(40, 20)):
    b = io.BytesIO()
    Image.new("RGB", boyut, renk).save(b, "PNG")
    return b.getvalue()


PNG = _png()
ZEMIN, RENK = next(iter(tg.ZEMIN_RGB)), tg.BASKI_RENKLERI[0]
EPS = b"%!PS-Adobe-3.0 EPSF-3.0\n%%BoundingBox: 0 0 10 10\n"
SVG = b'<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'


@pytest.fixture(autouse=True)
def bos_klasor(tmp_path, monkeypatch):
    monkeypatch.setattr(ad, "KLASOR", tmp_path / "atolye_dosyalari")


def _dosya(p, veri=PNG, adi="logo.png", talep="t-1", sira="1", sayac=[0], nonce=None, zaman=None, anahtar=ANAHTAR, **degisen):
    sayac[0] += 1
    z, n = str(int(zaman or time.time())), nonce or f"dosya-{sayac[0]:012d}"
    a = base64.urlsafe_b64encode(adi.encode()).decode().rstrip("=")
    o = hashlib.sha256(veri).hexdigest()
    b = {"X-Atolye-Zaman": z, "X-Atolye-Nonce": n, "X-Atolye-Talep": talep, "X-Atolye-Sira": sira, "X-Atolye-Ad": a,
         "X-Atolye-Ozet": o, "X-Atolye-Imza": ad.imza_hesapla(anahtar, z, n, talep, sira, a, o)}
    b |= {f"X-Atolye-{k}": v for k, v in degisen.items()}
    return p.app.test_client().post("/atolye/dosya", data=veri, headers=b, content_type="application/octet-stream")


def _diskte():
    return sorted(ad.KLASOR.glob("*")) if ad.KLASOR.exists() else []


def test_logo_kaydolur_taslak_degisir_listede_ve_formda_gorunur(panel_):
    tid = _gonder(panel_)
    assert "logonuzu bu maile" in _hepsi("SELECT metin FROM taslak")[0]["metin"]
    y = _dosya(panel_, adi="Denizçi Logo.png")
    assert (y.status_code, y.get_json()) == (201, {"tamam": True})
    [t] = _hepsi("SELECT * FROM taslak")
    assert "Logo dosyanızı da aldık." in t["metin"] and "logonuzu bu maile" not in t["metin"]
    assert t["durum"] == "onay_bekliyor" and json.loads(t["bulgular"]) == []
    [dosya] = _diskte()
    assert dosya.read_bytes() == PNG and re.fullmatch(r"[0-9a-f]{32}\.png", dosya.name)
    c = _giris(panel_)
    for sayfa in ("/atolye", "/taslaklar", f"/teklif/yeni?atolye={tid}"):
        assert "Denizçi Logo.png" in c.get(sayfa).get_data(as_text=True), sayfa
    assert 'name="hazir_logo" value="1" checked' in c.get(f"/teklif/yeni?atolye={tid}").get_data(as_text=True)


def test_logo_gelmezse_ve_duzenlenmis_taslakta_metin_ayni_kalir(panel_):
    _gonder(panel_)
    with vt.baglanti() as con:
        con.execute("UPDATE taslak SET metin=metin||' elle eklendi'")
    once = _hepsi("SELECT metin FROM taslak")
    assert _dosya(panel_).status_code == 201
    assert _hepsi("SELECT metin FROM taslak") == once


def test_gonderilmis_taslak_degismez(panel_):
    _gonder(panel_)
    with vt.baglanti() as con:
        con.execute("UPDATE taslak SET durum='gonderildi'")
    once = _hepsi("SELECT metin FROM taslak")
    assert _dosya(panel_).status_code == 201 and _hepsi("SELECT metin FROM taslak") == once


def test_cevap_metni_ingilizce_ve_baskisiz():
    yurt_disi = {"notlar": "Yurt dışı · dil de\nBaskı: Logolu", "ad": "Max", "urun": "", "adet": "", "sehir": "", "tasarim_no": ""}
    if kr.atolye_notu(yurt_disi["notlar"])["yurt_disi"]:
        metin = kr.atolye_cevabi(yurt_disi, logo_geldi=True)[1]
        assert "received your logo" in metin and "reply to this e-mail with your logo" not in metin
    baskisiz = yurt_disi | {"notlar": "Baskı: Baskısız"}
    assert kr.atolye_cevabi(baskisiz, True) == kr.atolye_cevabi(baskisiz, False)


@pytest.mark.parametrize("veri,adi,tur", [
    (PNG, "a.jpg", ".png"), (b"\xff\xd8\xff\xe0" + b"0" * 20, "a", ".jpg"), (b"RIFF0000WEBPVP8 ", "a", ".webp"),
    (b"GIF89a....", "a", ".gif"), (b"BM" + b"\1\0\0\0" + b"\0" * 30, "a", ".bmp"), (b"\0\0\0\x20ftypavif....", "a", ".avif"),
    (b"%PDF-1.5 x", "a.pdf", ".pdf"), (b"%PDF-1.5 x", "Logo.AI", ".ai"), (EPS, "a.ai", ".ai"), (EPS, "a.eps", ".eps"),
    (b"\xc5\xd0\xd3\xc6\x20\0", "a.eps", ".eps"), (SVG, "a.svg", ".svg"), (SVG.decode().encode("utf-16"), "a.svg", ".svg"),
    (b"MZ\x90\0", "logo.png", ""), (b"<html><svg></svg></html>", "a.svg", ""), (b"PK\3\4", "a.ai", ""), (b"<?php echo 1;", "a.svg", "")])
def test_tur_icerikten_bulunur(veri, adi, tur):
    assert ad.tur_bul(veri, adi) == tur


def test_her_tur_alinir_yalniz_calistirilabilir_reddedilir(panel_):
    _gonder(panel_)
    for adi, veri in (("logo.cdr", b"PK\3\4cdr"), ("logo.psd", b"8BPS\0\1"), ("logo", b"bilinmeyen"), ("foto.heic", b"\0\0\0\x18ftypheic")):
        assert _dosya(panel_, veri=veri, adi=adi).status_code == 201, adi
        [d] = _hepsi("SELECT * FROM atolye_dosya")
        assert ad.indirme_adi(d) == adi and d["dosya"].endswith(".bin")
        y = _giris(panel_).get(f"/atolye/dosya/{d['id']}?goster=1")
        assert y.headers["Content-Disposition"].startswith("attachment") and y.mimetype == "application/octet-stream"
    for adi, veri in (("logo.png", b"MZ\x90"), ("a", b"\x7fELF"), ("a", b"#!/bin/sh"), ("a.svg", b" <?PHP echo"), ("a.EXE", b"x"),
                      ("a.html.", b"x"), ("a.js ", b"x"), ("b" * 300 + ".exe", b"x")):
        assert _dosya(panel_, veri=veri, adi=adi, sira="2").status_code == 415, adi


def test_boyut_sinirlari(panel_):
    _gonder(panel_)
    tam = b"%PDF-" + b"0" * (ad.EN_FAZLA_BAYT - 5)
    assert _dosya(panel_, veri=tam).status_code == 201                              # sınır dahil
    assert _dosya(panel_, veri=tam + b"0", sira="2").status_code == 413
    assert _dosya(panel_, veri=tam, sira="2").status_code == 201
    y = _dosya(panel_, sira="3")                                                    # talep toplamı 40 MB
    assert y.status_code == 413 and y.get_json()["tamam"] is False


def test_hata_kodlari_ve_talep_etkilenmez(panel_, monkeypatch):
    assert _dosya(panel_).status_code == 409                                       # talep henüz yok
    _gonder(panel_)
    assert _dosya(panel_, talep="t-2").status_code == 409
    assert _dosya(panel_, anahtar="c" * 40).status_code == 401
    assert _dosya(panel_, zaman=time.time() - 900).status_code == 401
    assert _dosya(panel_, Ad="YmFza2E").status_code == 401                          # imzadan sonra değiştirilmiş ad
    assert _dosya(panel_, Imza="").status_code == 401
    assert _dosya(panel_, sira="7").status_code == 400
    assert _dosya(panel_, veri=b"").status_code == 400
    assert _dosya(panel_, veri=b"MZ\x90\0 program", adi="logo.png").status_code == 415
    assert _dosya(panel_, veri=b"\x89PNG\r\n\x1a\n" + b"0" * ad.EN_FAZLA_BAYT).status_code == 413
    assert _diskte() == [] and len(_hepsi("SELECT * FROM atolye_talep")) == 1
    assert "logonuzu bu maile" in _hepsi("SELECT metin FROM taslak")[0]["metin"]
    assert _dosya(panel_, nonce="ayni-nonce-123456789").status_code == 201
    assert _dosya(panel_, nonce="ayni-nonce-123456789").status_code == 409
    monkeypatch.setattr(ad, "TOPLAM_SINIR", len(PNG) + 5)
    assert _dosya(panel_, sira="2").status_code == 507
    assert len(_diskte()) == 1


def test_govde_imzadaki_ozetle_uyusmazsa_alinmaz(panel_):
    _gonder(panel_)
    z, n, a, o = str(int(time.time())), "degisik-govde-00001", "bG9nby5wbmc", hashlib.sha256(PNG).hexdigest()
    y = panel_.app.test_client().post("/atolye/dosya", data=EPS, headers={
        "X-Atolye-Zaman": z, "X-Atolye-Nonce": n, "X-Atolye-Talep": "t-1", "X-Atolye-Sira": "1", "X-Atolye-Ad": a,
        "X-Atolye-Ozet": o, "X-Atolye-Imza": ad.imza_hesapla(ANAHTAR, z, n, "t-1", "1", a, o)})
    assert y.status_code == 400 and _diskte() == []


def test_kapi_kapaliyken_404(panel_, monkeypatch):
    import dataclasses
    monkeypatch.setattr(panel_, "AYAR", dataclasses.replace(panel_.AYAR, atolye_anahtari=""))
    assert _dosya(panel_).status_code == 404


def test_ayni_dosya_ikinci_kez_yazilmaz_degisen_dosya_yerine_gecer(panel_):
    _gonder(panel_)
    assert [_dosya(panel_).status_code for _ in range(2)] == [201, 200] and len(_diskte()) == 1
    assert _dosya(panel_, veri=_png("blue")).status_code == 201
    assert [y.read_bytes() for y in _diskte()] == [_png("blue")]
    assert _dosya(panel_, veri=EPS, adi="arka.eps", sira="2").status_code == 201 and len(_diskte()) == 2


def test_indirme_giris_ister_svg_eps_acilmaz_ad_temizlenir(panel_):
    _gonder(panel_)
    _dosya(panel_, veri=SVG, adi="../../kotu\n.txt")
    _dosya(panel_, sira="2")
    svg, png = _hepsi("SELECT * FROM atolye_dosya ORDER BY sira")
    assert svg["ad"] == "kotu.txt"
    assert panel_.app.test_client().get(f"/atolye/dosya/{svg['id']}").status_code == 302
    c = _giris(panel_)
    for ek in ("", "?goster=1"):
        y = c.get(f"/atolye/dosya/{svg['id']}{ek}")
        assert y.headers["Content-Disposition"].startswith("attachment") and "kotu.svg" in y.headers["Content-Disposition"]
        assert y.mimetype == "application/octet-stream" and y.headers["X-Content-Type-Options"] == "nosniff"
    assert c.get(f"/atolye/dosya/{png['id']}?goster=1").mimetype == "image/png"
    assert c.get("/atolye/dosya/999").status_code == 404


def test_bir_yil_sonra_logo_da_silinir(panel_):
    import os
    _gonder(panel_)
    _dosya(panel_)
    [y] = _diskte()
    eski = (vt.simdi_dt() - timedelta(days=366)).strftime("%Y-%m-%d %H:%M:%S")
    os.utime(y, (time.time() - 7200,) * 2)
    with vt.baglanti() as con:
        assert ad.sahipsizleri_sil(con) == 0
        con.execute("UPDATE atolye_talep SET zaman=?", (eski,))
        assert vt.eski_atolye_taleplerini_sil(con) == 1
        assert ad.sahipsizleri_sil(con) == 1
    assert _diskte() == [] and _hepsi("SELECT * FROM atolye_dosya") == []


def test_logolar_ayri_yedege_girer_iki_kopya_kalir(panel_, tmp_path, monkeypatch):
    import yedek
    _gonder(panel_)
    _dosya(panel_)
    monkeypatch.setattr(yedek, "KOK", tmp_path)
    monkeypatch.setattr(yedek, "YEDEK_KLASORU", tmp_path / "yedekler")
    (tmp_path / "yedekler").mkdir()
    for gun in ("20200101-000000", "20260101-000000"):
        (tmp_path / "yedekler" / f"logo-yedek-{gun}.zip").write_bytes(b"eski")
    asil = yedek.yedek_al(ilerleme=lambda s: None)
    [logo] = yedek.logo_yedekleri()
    assert zipfile.ZipFile(logo).namelist() == [f"atolye_dosyalari/{_diskte()[0].name}"]
    assert not any("atolye_dosyalari" in n for n in zipfile.ZipFile(asil).namelist())
    assert yedek.yedekleri_listele() == [asil]


def test_taleple_gelen_logoyla_teklif_hazirlanir(panel_, monkeypatch):
    tid = _gonder(panel_)
    _dosya(panel_)
    gelen = {}
    monkeypatch.setattr(islemler, "teklif_olustur", lambda *a, **k: gelen.update(logo=a[4]) or (_ for _ in ()).throw(
        panel_.tg.TeklifHatasi("deneme")))
    c = _giris(panel_)
    html = c.get(f"/teklif/yeni?atolye={tid}").get_data(as_text=True)
    form = {"csrf": re.search(r'name="csrf" value="(\w+)"', html)[1], "atolye": str(tid), "hazir_logo": "1", "firma": "Deniz Otel",
            "eposta": "a@deniz-otel.com", "teslim_yeri": "İzmir", "urun1": "BM12", "zemin1": ZEMIN, "renk1": RENK, "adet1": "5200"}
    c.post("/teklif/yeni", data=form)
    assert Path(gelen["logo"]) == _diskte()[0]

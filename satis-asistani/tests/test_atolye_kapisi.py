"""Atölye kapısı: anahtar yokken yok (404); yalnız doğru imzalı, taze, ilk kez gelen istek kayıt düşer; hiçbir şey gönderilmez."""
import dataclasses
import json
import time

import atolye_kapisi as ak
import veritabani as vt

ANAHTAR = "a" * 20 + "B" * 20


def _panel(monkeypatch, anahtar=ANAHTAR):
    import panel
    monkeypatch.setattr(panel, "AYAR", dataclasses.replace(panel.AYAR, atolye_anahtari=anahtar))
    return panel


def _istek(c, govde=None, anahtar=ANAHTAR, zaman=None, nonce="n" * 16 + "0001", imza=None):
    govde = govde if govde is not None else json.dumps(
        {"musteri_izni": True, "firma": "Örnek Otel", "eposta": "a@ornek.com", "adet": 5000}).encode()
    zaman = str(int(time.time())) if zaman is None else zaman
    imza = imza if imza is not None else ak.imza_hesapla(anahtar, zaman, nonce, govde)
    return c.post("/atolye/talep", data=govde, content_type="application/json",
                  headers={"X-Atolye-Zaman": zaman, "X-Atolye-Nonce": nonce, "X-Atolye-Imza": imza})


def _sayi():
    with vt.baglanti() as con:
        return con.execute("SELECT COUNT(*) FROM atolye_talep").fetchone()[0]


def test_anahtar_yokken_veya_kisayken_kapi_yok(monkeypatch):
    for anahtar in ("", "kisa-anahtar"):
        p = _panel(monkeypatch, anahtar)
        assert _istek(p.app.test_client(), anahtar=anahtar or "x").status_code == 404
    assert _sayi() == 0


def test_imzasiz_ve_yanlis_imzali_reddedilir(monkeypatch):
    c = _panel(monkeypatch).app.test_client()
    assert c.post("/atolye/talep", data=b"{}", content_type="application/json").status_code == 401
    assert _istek(c, imza="0" * 64).status_code == 401
    assert _istek(c, anahtar="baska" * 8).status_code == 401
    # gövde değiştirilirse eski imza tutmaz
    govde = json.dumps({"musteri_izni": True, "eposta": "a@ornek.com"}).encode()
    z = str(int(time.time()))
    imza = ak.imza_hesapla(ANAHTAR, z, "n" * 20, govde)
    assert _istek(c, govde=govde.replace(b"a@", b"b@"), zaman=z, nonce="n" * 20, imza=imza).status_code == 401
    assert _sayi() == 0


def test_eski_ve_tekrar_gonderilen_istek_reddedilir(monkeypatch):
    c = _panel(monkeypatch).app.test_client()
    assert _istek(c, zaman=str(int(time.time()) - 6 * 60)).status_code == 401
    assert _istek(c, zaman=str(int(time.time()) + 6 * 60)).status_code == 401
    assert _istek(c, nonce="tekrar" * 4).status_code == 200
    assert _istek(c, nonce="tekrar" * 4).status_code == 409        # aynı istek ikinci kez işe yaramaz
    assert _sayi() == 1


def test_izinsiz_veya_iletisimsiz_talep_alinmaz(monkeypatch):
    c = _panel(monkeypatch).app.test_client()
    assert _istek(c, govde=json.dumps({"musteri_izni": False, "eposta": "a@ornek.com"}).encode()).status_code == 422
    assert _istek(c, govde=json.dumps({"musteri_izni": True, "firma": "X"}).encode(), nonce="m" * 16).status_code == 422
    assert _istek(c, govde=b"bozuk", nonce="k" * 16).status_code == 400
    assert _sayi() == 0


def test_gecerli_talep_yalniz_kayit_duser_hicbir_sey_gondermez(monkeypatch):
    import eposta
    gonderilen = []
    monkeypatch.setattr(eposta, "smtp_ile_gonder", lambda *a, **k: gonderilen.append(a))
    p = _panel(monkeypatch)
    c = p.app.test_client()
    with vt.baglanti() as con:
        oncesi = {t: con.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0] for t in ("musteri", "taslak", "mail")}
    y = _istek(c, govde=json.dumps({"musteri_izni": True, "firma": "Örnek Otel", "eposta": "a@ornek.com",
                                     "adet": 5000, "fazla_alan": "kaydedilmez", "not": "x" * 5000}).encode())
    assert y.status_code == 200 and y.get_json()["tamam"]
    assert "Set-Cookie" not in y.headers                           # oturum açılmaz
    with vt.baglanti() as con:
        t = con.execute("SELECT * FROM atolye_talep").fetchone()
        sonrasi = {t2: con.execute(f"SELECT COUNT(*) FROM {t2}").fetchone()[0] for t2 in oncesi}
    assert (t["firma"], t["adet"], t["bakildi"]) == ("Örnek Otel", "5000", 0)
    assert len(t["notlar"]) == 2000
    assert sonrasi == oncesi and gonderilen == []
    # panelde görünür ve "Baktım" ile işaretlenir
    p2 = p.app.test_client()
    p2.post("/giris", data={"sifre": "test-sifre"})
    assert "gelen talep: <b>1</b>" in p2.get("/").get_data(as_text=True)
    assert "Örnek Otel" in p2.get("/atolye").get_data(as_text=True)
    with p2.session_transaction() as s:
        csrf = s["csrf"]
    p2.post(f"/atolye/{t['id']}/bakildi", data={"csrf": csrf})
    with vt.baglanti() as con:
        assert con.execute("SELECT bakildi FROM atolye_talep").fetchone()[0] == 1


def test_talepler_sayfasi_sifresiz_acilmaz(monkeypatch):
    c = _panel(monkeypatch).app.test_client()
    assert c.get("/atolye").status_code == 302
    assert c.post("/atolye/1/bakildi").status_code in (302, 400)


def test_bir_yili_dolan_talep_silinir_digerleri_kalir(monkeypatch, capsys):
    from datetime import timedelta
    import calistir, dis_yedek, islemler, yedek
    def gun_once(g):
        return (vt.simdi_dt() - timedelta(days=g)).strftime("%Y-%m-%d %H:%M:%S")
    with vt.baglanti() as con:
        for ad, g in (("eski", 366), ("yeni", 364), ("bugun", 0)):
            con.execute("INSERT INTO atolye_talep (zaman, firma) VALUES (?,?)", (gun_once(g), ad))
        con.execute("INSERT INTO musteri (ad, olusturma) VALUES ('Eski Musteri', ?)", (gun_once(900),))
    yedekte = []
    def sahte_yedek():
        with vt.baglanti() as con:
            yedekte.extend(r[0] for r in con.execute("SELECT firma FROM atolye_talep"))
    monkeypatch.setattr(yedek, "gunluk_yedek", sahte_yedek)
    monkeypatch.setattr(dis_yedek, "haftalik_dis_yedek", lambda *a, **k: "kapalı")
    for is_ in ("gelen_kutusunu_isle", "hatirlatma_taslaklari_olustur", "teklif_takip_taslaklari_olustur"):
        monkeypatch.setattr(islemler, is_, lambda *a, **k: 0)
    calistir.main(["otomatik"])
    assert "Atölye talepleri: 1 silindi" in capsys.readouterr().out
    assert sorted(yedekte) == ["bugun", "yeni"]       # silme yedekten önce yapılır
    with vt.baglanti() as con:
        assert con.execute("SELECT COUNT(*) FROM musteri WHERE ad='Eski Musteri'").fetchone()[0] == 1

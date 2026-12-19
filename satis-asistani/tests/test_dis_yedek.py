"""Haftalık şifreli dış yedek (Hakan Bey kararı 19.12.2026: e-posta; adres webmaster'a sorulacak, şimdilik boş)."""
import dataclasses
import io
import os
import shutil
import subprocess
import zipfile

import pytest

import calistir
import dis_yedek
import eposta
import veritabani as vt
import yedek

SIFRE = "uzun-ve-gizli-Şifre-123"


@pytest.fixture
def acik(monkeypatch, tmp_path):
    """Dış yedek açık; gönderim taklit edilir (gerçek mail gitmez)."""
    monkeypatch.setattr(dis_yedek, "AYAR", dataclasses.replace(dis_yedek.AYAR, dis_yedek_adresi="yedek@ornek.test",
                                                               yedek_sifresi=SIFRE))
    monkeypatch.setattr(yedek, "YEDEK_KLASORU", tmp_path / "yedekler")
    giden = []
    monkeypatch.setattr(eposta, "smtp_ile_gonder", giden.append)
    with vt.baglanti() as con:
        vt.musteri_ekle(con, ad="Gizli Müşteri Lokantası", eposta="gizli@musteri.example", kaynak="elle")
    return giden


def _ek(msg):
    ek = next(msg.iter_attachments())
    return ek.get_filename(), ek.get_payload(decode=True)


def test_sifrele_coz_ve_yanlis_sifre():
    veri = b"PK" + os.urandom(5000)
    s = dis_yedek.sifrele(veri, SIFRE)
    assert s.startswith(b"Salted__") and veri[2:200] not in s
    assert dis_yedek.coz(s, SIFRE) == veri
    with pytest.raises(ValueError, match="Şifre yanlış"):
        dis_yedek.coz(s, "baska-bir-sifre-123")


@pytest.mark.skipif(not shutil.which("openssl"), reason="openssl yok")
def test_standart_openssl_ile_acilir(tmp_path):
    veri = b"PK" + os.urandom(3000)
    (tmp_path / "y.enc").write_bytes(dis_yedek.sifrele(veri, SIFRE))
    subprocess.run(["openssl", "enc", "-d", "-aes-256-cbc", "-pbkdf2", "-iter", str(dis_yedek.TUR), "-md", "sha256",
                    "-in", str(tmp_path / "y.enc"), "-out", str(tmp_path / "y.zip"), "-pass", "env:YS"],
                   check=True, env={**os.environ, "YS": SIFRE})
    assert (tmp_path / "y.zip").read_bytes() == veri


def test_adres_yoksa_kapali_ve_hicbir_sey_gonderilmez(monkeypatch):
    giden = []
    monkeypatch.setattr(eposta, "smtp_ile_gonder", giden.append)
    assert dis_yedek.haftalik_dis_yedek().startswith("kapalı") and giden == []
    assert "kapalı" in dis_yedek.son_durum()["uyari"]


def test_kisa_sifreyle_gonderilmez(acik, monkeypatch):
    monkeypatch.setattr(dis_yedek, "AYAR", dataclasses.replace(dis_yedek.AYAR, yedek_sifresi="kisa"))
    with pytest.raises(RuntimeError, match="12 karakter"):
        dis_yedek.haftalik_dis_yedek()
    assert acik == [] and "gönderilemedi" in dis_yedek.son_durum()["uyari"]


def test_haftada_bir_sifreli_gider_deneme_modunda_da(acik):
    from ayarlar import AYAR
    assert AYAR.deneme_modu                                   # testler deneme modunda: dış yedek yine gider
    assert dis_yedek.haftalik_dis_yedek(ilerleme=lambda s: None).startswith("gönderildi")
    assert dis_yedek.haftalik_dis_yedek() == "bu hafta zaten gönderildi"
    assert len(acik) == 1
    msg = acik[0]
    assert msg["To"] == "yedek@ornek.test" and "openssl enc -d" in msg.get_body().get_content()
    ad, icerik = _ek(msg)
    assert ad.endswith(".zip.enc") and b"Gizli M" not in icerik and b"SQLite format" not in icerik
    with zipfile.ZipFile(io.BytesIO(dis_yedek.coz(icerik, SIFRE))) as z:
        assert "satis.db" in z.namelist()
    assert dis_yedek.haftalik_dis_yedek(zorla=True).startswith("gönderildi") and len(acik) == 2
    assert dis_yedek.son_durum()["uyari"] == ""


def test_buyuk_yedekte_yalniz_veritabani(acik, monkeypatch):
    klasor = yedek.KOK / "teklifler"
    klasor.mkdir(exist_ok=True)
    (klasor / "buyuk.jpg").write_bytes(os.urandom(2_000_000))
    try:
        monkeypatch.setattr(dis_yedek, "EN_FAZLA_BAYT", 1_000_000)
        assert "yalnız veritabanı" in dis_yedek.haftalik_dis_yedek(ilerleme=lambda s: None)
        _, icerik = _ek(acik[0])
        with zipfile.ZipFile(io.BytesIO(dis_yedek.coz(icerik, SIFRE))) as z:
            assert z.namelist() == ["satis.db"]
        assert "YALNIZ VERİTABANI" in acik[0].get_body().get_content()
        assert "yalnız veritabanı" in dis_yedek.son_durum()["uyari"]
    finally:
        shutil.rmtree(klasor)


def test_gonderim_hatasi_kaydedilir_ve_panelde_gorunur(acik, monkeypatch):
    def hata(msg):
        raise OSError("SMTP bağlantısı kurulamadı")
    monkeypatch.setattr(eposta, "smtp_ile_gonder", hata)
    with pytest.raises(OSError):
        dis_yedek.haftalik_dis_yedek(ilerleme=lambda s: None)
    import panel
    c = panel.app.test_client()
    with c.session_transaction() as s:
        s.update(giris=True, csrf="x", giris_zamani=__import__("time").time(), son_islem=__import__("time").time())
    assert "SMTP bağlantısı kurulamadı" in c.get("/").get_data(as_text=True)


def test_yedek_coz_komutu(acik, tmp_path, monkeypatch):
    dis_yedek.haftalik_dis_yedek(ilerleme=lambda s: None)
    _, icerik = _ek(acik[0])
    (tmp_path / "y.zip.enc").write_bytes(icerik)
    monkeypatch.setattr("getpass.getpass", lambda *a: SIFRE)
    calistir.main(["yedek-coz", str(tmp_path / "y.zip.enc")])
    with zipfile.ZipFile(tmp_path / "y.zip") as z:
        assert "satis.db" in z.namelist()

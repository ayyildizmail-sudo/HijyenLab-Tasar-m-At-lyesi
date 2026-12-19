"""Kurulumda çalışan hosting kontrolü: bağlantı ve DNS sonuçlarının doğru yorumlanması (ağ taklit edilir)."""
import dataclasses
import socket
import ssl
import threading
from datetime import datetime, timedelta, timezone

import pytest

import hosting_kontrol as hk


class _Kayit:
    def __init__(self, metin=None, hedef=None):
        self.strings = [metin.encode()] if metin else []
        self.target = hedef


def sahte_dns(kayitlar):
    import dns.resolver

    def resolve(ad, tur, lifetime=None):
        cevap = kayitlar.get((ad, tur))
        if not cevap:
            raise dns.resolver.NXDOMAIN()
        return [_Kayit(hedef=x) if tur == "NS" else _Kayit(metin=x) for x in cevap]
    return resolve


def test_dns_bugunku_durum_yalniz_dmarc_eksik(monkeypatch):
    import dns.resolver
    monkeypatch.setattr(dns.resolver, "resolve", sahte_dns({
        ("hijyenlab.com", "NS"): ["ns1.cprapid.com.", "ns2.cprapid.com."],
        ("hijyenlab.com", "TXT"): ["v=spf1 ip4:31.210.57.74 +a +mx ~all"],
        ("default._domainkey.hijyenlab.com", "TXT"): ["v=DKIM1; k=rsa; p=MIIB"],
    }))
    s = {ad: (d, a) for ad, d, a in hk.dns_kontrolleri("hijyenlab.com")}
    assert s["SPF"][0] == "TAMAM" and s["DKIM (default)"][0] == "TAMAM"
    assert s["DMARC"][0] == "UYARI" and "p=none" in s["DMARC"][1]
    assert "Cloudflare değil" in s["DNS yeri"][1]


def test_dns_iki_spf_hata_ve_cloudflare_algilanir(monkeypatch):
    import dns.resolver
    monkeypatch.setattr(dns.resolver, "resolve", sahte_dns({
        ("hijyenlab.com", "NS"): ["ada.ns.cloudflare.com.", "bob.ns.cloudflare.com."],
        ("hijyenlab.com", "TXT"): ["v=spf1 +a +mx ~all", "v=spf1 include:_spf.example ~all"],
        ("_dmarc.hijyenlab.com", "TXT"): ["v=DMARC1; p=none"],
    }))
    s = {ad: (d, a) for ad, d, a in hk.dns_kontrolleri("hijyenlab.com")}
    assert s["SPF"][0] == "HATA" and "2 adet" in s["SPF"][1]
    assert "Cloudflare panelinden" in s["DNS yeri"][1] and s["DMARC"][0] == "TAMAM"


def _bos_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def _kendinden_imzali(tmp_path):
    from cryptography import x509
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import ec
    from cryptography.x509.oid import NameOID
    anahtar = ec.generate_private_key(ec.SECP256R1())
    ad = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "localhost")])
    simdi = datetime.now(timezone.utc)
    sert = (x509.CertificateBuilder().subject_name(ad).issuer_name(ad).public_key(anahtar.public_key())
            .serial_number(1).not_valid_before(simdi - timedelta(days=1)).not_valid_after(simdi + timedelta(days=1))
            .sign(anahtar, hashes.SHA256()))
    (tmp_path / "s.pem").write_bytes(sert.public_bytes(serialization.Encoding.PEM))
    (tmp_path / "a.pem").write_bytes(anahtar.private_bytes(serialization.Encoding.PEM,
                                                           serialization.PrivateFormat.PKCS8,
                                                           serialization.NoEncryption()))
    return tmp_path / "s.pem", tmp_path / "a.pem"


def test_baglanti_kapali_port_ve_gecersiz_sertifika(monkeypatch, tmp_path):
    sert, anahtar = _kendinden_imzali(tmp_path)
    sunucu = socket.socket()
    sunucu.bind(("127.0.0.1", 0))
    sunucu.listen(1)
    acik_port = sunucu.getsockname()[1]
    baglam = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    baglam.load_cert_chain(sert, anahtar)

    def kabul():
        try:
            c, _ = sunucu.accept()
            with baglam.wrap_socket(c, server_side=True):
                pass
        except Exception:
            pass
    threading.Thread(target=kabul, daemon=True).start()
    monkeypatch.setattr(hk, "AYAR", dataclasses.replace(hk.AYAR, imap_sunucu="localhost", imap_port=acik_port,
                                                        smtp_sunucu="127.0.0.1", smtp_port=_bos_port(),
                                                        smtp_guvenlik="ssl"))
    import requests
    monkeypatch.setattr(requests, "get", lambda *a, **k: type("R", (), {"ok": True, "status_code": 200})())
    s = {ad.split()[0]: (d, a) for ad, d, a in hk.baglanti_kontrolleri()}
    assert s["Python"][0] == "TAMAM"
    assert s["IMAP"][0] == "HATA" and "sertifika" in s["IMAP"][1]          # sahte sertifika kabul edilmez
    assert s["SMTP"][0] == "HATA" and "bağlanılamadı" in s["SMTP"][1]
    assert s["OpenStreetMap"][0] == "TAMAM"
    sunucu.close()


def test_sunucu_yazilmamissa_uyari(monkeypatch):
    monkeypatch.setattr(hk, "AYAR", dataclasses.replace(hk.AYAR, imap_sunucu="", smtp_sunucu=""))
    import requests
    def hata(*a, **k):
        raise requests.ConnectionError("kapalı")
    monkeypatch.setattr(requests, "get", hata)
    s = {ad: d for ad, d, _ in hk.baglanti_kontrolleri()}
    assert s["Mail sunucusu"] == "UYARI" and s["OpenStreetMap (overpass-api.de)"] == "HATA"

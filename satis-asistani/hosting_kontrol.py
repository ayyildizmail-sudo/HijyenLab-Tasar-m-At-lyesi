"""Hosting kontrolü: kur.sh çalıştırır, sonuç KURULUM_RAPORU.txt'ye yazılır. Hiçbir ayarı DEĞİŞTİRMEZ, yalnız okur.

  python hosting_kontrol.py

- Python sürümü
- Mail sunucusuna (IMAP / SMTP) şifreli bağlantı (giriş yapılmaz, yalnız bağlantı ve sertifika)
- OpenStreetMap (Overpass) bağlantısı
- DNS: tek SPF kaydı, DKIM, DMARC, alan adının DNS'inin nerede olduğu (Cloudflare mı)
"""
from __future__ import annotations

import socket
import ssl
import sys

from ayarlar import AYAR

ZAMAN_ASIMI = 10


def _tls(sunucu: str, port: int) -> str:
    baglam = ssl.create_default_context()
    with socket.create_connection((sunucu, port), timeout=ZAMAN_ASIMI) as ham:
        with baglam.wrap_socket(ham, server_hostname=sunucu) as s:
            return s.version() or "TLS"


def _starttls(sunucu: str, port: int) -> str:
    import smtplib
    with smtplib.SMTP(sunucu, port, timeout=ZAMAN_ASIMI) as s:
        s.starttls(context=ssl.create_default_context())
        return "STARTTLS"


def baglanti_kontrolleri() -> list[tuple[str, str, str]]:
    """(ad, durum, ayrıntı) listesi; durum TAMAM / UYARI / HATA."""
    sonuc = []
    py = sys.version_info
    sonuc.append(("Python", "TAMAM" if py >= (3, 10) else "HATA", f"{py.major}.{py.minor}.{py.micro} (en az 3.10)"))
    denemeler = []
    if AYAR.imap_sunucu:
        denemeler.append((f"IMAP {AYAR.imap_sunucu}:{AYAR.imap_port}", _tls, AYAR.imap_sunucu, AYAR.imap_port))
    if AYAR.smtp_sunucu:
        f = _tls if AYAR.smtp_guvenlik == "ssl" else _starttls
        denemeler.append((f"SMTP {AYAR.smtp_sunucu}:{AYAR.smtp_port}", f, AYAR.smtp_sunucu, AYAR.smtp_port))
    if not denemeler:
        sonuc.append(("Mail sunucusu", "UYARI", ".env'de IMAP_SUNUCU / SMTP_SUNUCU boş; denenmedi"))
    for ad, f, sunucu, port in denemeler:
        try:
            sonuc.append((ad, "TAMAM", f"bağlantı ve sertifika geçerli ({f(sunucu, port)})"))
        except ssl.SSLCertVerificationError as h:
            sonuc.append((ad, "HATA", f"sertifika geçersiz: {h.verify_message}"))
        except Exception as h:
            sonuc.append((ad, "HATA", f"bağlanılamadı: {h}"))
    try:
        import requests
        r = requests.get("https://overpass-api.de/api/status", timeout=ZAMAN_ASIMI,
                         headers={"User-Agent": AYAR.user_agent})
        sonuc.append(("OpenStreetMap (overpass-api.de)", "TAMAM" if r.ok else "UYARI", f"HTTP {r.status_code}"))
    except Exception as h:
        sonuc.append(("OpenStreetMap (overpass-api.de)", "HATA", f"bağlanılamadı: {h}"))
    return sonuc


def _txt(ad: str) -> list[str]:
    import dns.resolver
    try:
        return [b"".join(r.strings).decode("utf-8", "replace") for r in dns.resolver.resolve(ad, "TXT", lifetime=ZAMAN_ASIMI)]
    except (dns.resolver.NXDOMAIN, dns.resolver.NoAnswer):
        return []


def dns_kontrolleri(alan: str) -> list[tuple[str, str, str]]:
    sonuc = []
    try:
        import dns.resolver
        ns = sorted(str(r.target).rstrip(".") for r in dns.resolver.resolve(alan, "NS", lifetime=ZAMAN_ASIMI))
        cf = any(n.endswith("cloudflare.com") for n in ns)
        sonuc.append(("DNS yeri", "TAMAM", ", ".join(ns) + (" (Cloudflare: kayıtlar Cloudflare panelinden girilir)"
                                                             if cf else " (Cloudflare değil: cPanel > Zone Editor)")))
        spf = [t for t in _txt(alan) if t.lower().startswith("v=spf1")]
        if len(spf) == 1:
            sonuc.append(("SPF", "TAMAM", spf[0]))
        else:
            sonuc.append(("SPF", "HATA", f"{len(spf)} adet SPF kaydı var (tam 1 olmalı; ikinci kayıt EKLENMEZ, birleştirilir)"))
        dkim = [t for t in _txt(f"default._domainkey.{alan}") if "v=DKIM1" in t or "p=" in t]
        sonuc.append(("DKIM (default)", "TAMAM" if dkim else "UYARI", "var" if dkim else "bulunamadı"))
        dmarc = [t for t in _txt(f"_dmarc.{alan}") if t.lower().startswith("v=dmarc1")]
        sonuc.append(("DMARC", "TAMAM" if len(dmarc) == 1 else "UYARI",
                      dmarc[0] if len(dmarc) == 1 else
                      f"{len(dmarc)} adet kayıt var (tam 1 olmalı; fazlası silinmeli)" if dmarc else
                      f"yok — {'Cloudflare > DNS' if cf else 'cPanel > Zone Editor'} içine TXT _dmarc: v=DMARC1; p=none eklenmeli"))
    except Exception as h:
        sonuc.append(("DNS", "HATA", f"sorgulanamadı: {h}"))
    return sonuc


def main() -> int:
    alan = AYAR.mail_adresi.split("@")[-1] or "hijyenlab.com"
    satirlar = baglanti_kontrolleri() + dns_kontrolleri(alan)
    for ad, durum, ayrinti in satirlar:
        print(f"{ad}: {durum} — {ayrinti}")
    return 1 if any(d == "HATA" for _, d, _ in satirlar) else 0


if __name__ == "__main__":
    sys.exit(main())

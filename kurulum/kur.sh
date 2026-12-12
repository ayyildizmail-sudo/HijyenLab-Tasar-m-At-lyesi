#!/bin/bash
# HijyenLab Satış Asistanı — tek komutla kurulum (cPanel Terminal'de çalıştırın)
#
#   bash ~/hijyenlab-satis-asistani/kur.sh
#
# Önce cPanel > Setup Python App ile uygulamayı oluşturmuş olun (BENI_OKU.txt, 3. adım).
# Bu betik: Python paketlerini kurar, .env dosyasını hazırlar (şifreler boş kalır), testleri çalıştırır,
# saatlik cron'u ekler, uygulamayı yeniden başlatır ve sonuçları KURULUM_RAPORU.txt dosyasına yazar.
# Tekrar çalıştırmak zararsızdır: var olan .env'ye ve cron'a dokunmaz.

KOK="$(cd "$(dirname "$0")" && pwd)"
UYG="$KOK/satis-asistani"
RAPOR="$KOK/KURULUM_RAPORU.txt"
PANEL_ADRESI="https://panel.hijyenlab.com"

say() { echo "$@" | tee -a "$RAPOR"; }
: > "$RAPOR"
say "HijyenLab Satış Asistanı kurulum raporu — $(date '+%Y-%m-%d %H:%M')"
say "Klasör: $KOK"

# 1) Setup Python App'in oluşturduğu sanal ortamı bul
PY="${1:-}"
if [ -z "$PY" ]; then
  PY="$(ls -d "$HOME"/virtualenv/*/satis-asistani/*/bin/python "$HOME"/virtualenv/hijyenlab-satis-asistani/satis-asistani/*/bin/python 2>/dev/null | sort -V | tail -1)"
fi
if [ -z "$PY" ] || [ ! -x "$PY" ]; then
  say "HATA: Python sanal ortamı bulunamadı."
  say "Önce cPanel > Setup Python App ile uygulamayı oluşturun (Application root: hijyenlab-satis-asistani/satis-asistani),"
  say "sonra bu komutu tekrar çalıştırın."
  exit 1
fi
say "Python: $PY ($("$PY" --version 2>&1))"

# 2) Paketler
say ""
say "== Python paketleri kuruluyor (1-3 dakika) =="
if "$PY" -m pip install -q -r "$UYG/requirements.txt" >> "$RAPOR" 2>&1; then
  say "Paketler: TAMAM"
else
  say "Paketler: HATA (ayrıntı yukarıda)"
fi

# 3) .env (şifreler boş bırakılır; Hakan Bey kendisi dolduracak)
say ""
if [ -f "$UYG/.env" ]; then
  say ".env: zaten var, dokunulmadı"
else
  sed -e 's|^IMAP_SUNUCU=.*|IMAP_SUNUCU=mail.hijyenlab.com|' \
      -e 's|^SMTP_SUNUCU=.*|SMTP_SUNUCU=mail.hijyenlab.com|' \
      -e 's|^PANEL_HTTPS=.*|PANEL_HTTPS=1|' \
      -e 's|^PANEL_SIFRESI=.*|PANEL_SIFRESI=|' \
      -e "s|^CIKIS_URL_KOK=.*|CIKIS_URL_KOK=$PANEL_ADRESI/cik|" \
      -e 's|^DENEME_MODU=.*|DENEME_MODU=1|' \
      "$UYG/.env.example" > "$UYG/.env"
  chmod 600 "$UYG/.env"
  say ".env: oluşturuldu (izin 600; MAIL_SIFRESI, ANTHROPIC_API_KEY, PANEL_SIFRESI boş — Hakan Bey dolduracak)"
fi

# 4) Testler
say ""
say "== Testler =="
SONUC="$(cd "$UYG" && "$PY" -m pytest -q -p no:cacheprovider 2>&1 | tail -15)"
say "$SONUC"

# 5) Saatlik cron
say ""
CRON="0 * * * * cd $UYG && $PY calistir.py otomatik >> cron.log 2>&1"
if crontab -l 2>/dev/null | grep -q "calistir.py otomatik"; then
  say "Cron: zaten var, dokunulmadı"
elif ( crontab -l 2>/dev/null; echo "$CRON" ) | crontab - 2>/dev/null; then
  say "Cron: eklendi (saatte bir): $CRON"
else
  say "Cron: OTOMATİK EKLENEMEDİ. cPanel > Cron Jobs > Once Per Hour ile şu komutu ekleyin:"
  say "  cd $UYG && $PY calistir.py otomatik >> cron.log 2>&1"
fi

# 6) Teklif görseli için tarayıcı
say ""
TAR="$(cd "$UYG" && "$PY" -c 'import teklif_gorseli as t; print(t.tarayici_bul() or "")' 2>/dev/null)"
if [ -n "$TAR" ]; then say "Chrome/Chromium: var ($TAR)"; else say "Chrome/Chromium: yok (sorun değil; yalnız teklif görseli çizilmez, bize haber verilecek)"; fi

# 7) Uygulamayı yeniden başlat ve adresi dene
mkdir -p "$UYG/tmp" && touch "$UYG/tmp/restart.txt"
sleep 3
KOD="$(curl -s -o /dev/null -w '%{http_code}' -L "$PANEL_ADRESI/giris" 2>/dev/null)"
say "Panel adresi $PANEL_ADRESI/giris: HTTP ${KOD:-erişilemedi} (200 beklenir)"

say ""
say "Bitti. Lütfen bu dosyayı (KURULUM_RAPORU.txt) info@hijyenlab.com adresine gönderin:"
say "  $RAPOR"

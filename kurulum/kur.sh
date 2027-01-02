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

# 0) Güvenlik: uygulama, .env, veritabanı ve yedekler web kökünde (public_html vb.) OLMAMALI;
#    yoksa internetten indirilebilir. Öyleyse kurulum durur.
web_kokunde_mi() {  # $1: yol -> web kökündeyse 0 döner
  local g; g="$(readlink -m "$1")"
  case "$g/" in
    */public_html/*|*/www/*|*/htdocs/*|*/httpdocs/*) return 0 ;;
  esac
  return 1
}
if web_kokunde_mi "$KOK"; then
  say "DUR: Bu klasör web kökünün (public_html) içinde: $(readlink -m "$KOK")"
  say "Böyle kalırsa şifre dosyası (.env) ve veritabanı internetten indirilebilir."
  say "Lütfen hijyenlab-satis-asistani/ klasörünü ev dizinine taşıyın (ör. $HOME/hijyenlab-satis-asistani) ve tekrar çalıştırın."
  exit 1
fi
say "Konum kontrolü: TAMAM (web kökünün dışında)"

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
  say ".env: oluşturuldu (izin 600; MAIL_SIFRESI, PANEL_SIFRESI, DIS_YEDEK_ADRESI ve YEDEK_SIFRESI boş — Hakan Bey dolduracak)"
  say "ATOLYE_ANAHTARI boş: Atölye'nin ayar.php dosyasındaki değerin aynısını siz yazın, sonra Restart (BENI_OKU, 4. adım)"
fi

# 3b) .env'de veritabanı/yedek yolu değiştirildiyse onlar da web kökünde olmamalı
for AD in VERITABANI YEDEK_KLASORU; do
  YOL="$(grep -E "^$AD=" "$UYG/.env" 2>/dev/null | tail -1 | cut -d= -f2-)"
  if [ -n "$YOL" ] && web_kokunde_mi "$YOL"; then
    say "DUR: .env içindeki $AD web kökünde: $YOL — lütfen ev dizininde bir yol yazın ve tekrar çalıştırın."
    exit 1
  fi
done
# Dosya izinleri: yalnız hesap sahibi okuyabilsin
chmod 600 "$UYG/.env" 2>/dev/null
# Veritabanını şimdi oluştur (yoksa) ve yalnız hesap sahibine aç (.env'de başka yol yazılıysa o dosya)
( cd "$UYG" && "$PY" -c "import os, veritabani as vt; from ayarlar import AYAR; vt.kur(); os.chmod(AYAR.veritabani, 0o600)" ) \
  || say "UYARI: veritabanı oluşturulamadı / izni ayarlanamadı"
mkdir -p "$UYG/yedekler" "$UYG/atolye_dosyalari" && chmod 700 "$UYG/yedekler" "$UYG/atolye_dosyalari"
say "İzinler: .env ve satis.db 600, yedekler/ ve atolye_dosyalari/ 700"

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

# 6) Teklif görseli: örnek bir teklif çizilir (tarayıcı gerekmez; Pillow + pakette gelen yazı tipi)
say ""
TG="$(cd "$UYG" && "$PY" -c '
import tempfile, pathlib, teklif_gorseli as t
from PIL import Image
d = pathlib.Path(tempfile.mkdtemp())
r = t.olustur("DENEME", "Örnek İşletme", "İstanbul", [t.Secenek("BM12")], t.TANITIM / "varliklar" / "logonuz_siyah.png", d)
print("%dx%d" % Image.open(r["jpg"]).size)
' 2>&1 | tail -1)"
if [ "$TG" = "1800x3900" ]; then say "Teklif görseli: TAMAM (örnek çizildi, 1800x3900)"; else say "Teklif görseli: HATA ($TG)"; fi

# 6b) Hosting kontrolü (yalnız okur): Python sürümü, mail sunucusuna ve OpenStreetMap'e bağlantı, SPF/DKIM/DMARC
say ""
say "== Hosting kontrolü =="
say "$(cd "$UYG" && timeout 120 "$PY" hosting_kontrol.py 2>&1)"

# 7) Uygulamayı yeniden başlat ve adresi dene
mkdir -p "$UYG/tmp" && touch "$UYG/tmp/restart.txt"
sleep 3
KOD="$(curl -s -o /dev/null -w '%{http_code}' -L "$PANEL_ADRESI/giris" 2>/dev/null)"
say "Panel adresi $PANEL_ADRESI/giris: HTTP ${KOD:-erişilemedi} (200 beklenir)"

say ""
say "Bitti. Lütfen bu dosyayı (KURULUM_RAPORU.txt) info@hijyenlab.com adresine gönderin:"
say "  $RAPOR"

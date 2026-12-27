#!/bin/bash
# HijyenLab · sunucu kurulumu (Tasarım Atölyesi + satış paneli) · tek komut:
#
#   bash ~/hijyenlab-kur.sh
#
# Önce cPanel'de iki alt alan adı ve Setup Python App uygulaması açılmış olmalı (BURADAN_BASLAYIN).
# Tekrar çalıştırmak zararsızdır: var olan ayar, anahtar, şifre, veritabanı ve cron satırları korunur.
# Ortak anahtarı kendisi üretir, iki tarafa yazar; ekrana ve rapora YAZMAZ.

cd "$(dirname "$0")" || exit 1
KOK="$(pwd -P)"
KAPALI="$KOK/atolye-sitesi/atolye-kapali"
PANEL="$KOK/hijyenlab-satis-asistani"
ENVD="$PANEL/satis-asistani/.env"
RAPOR="$KOK/HIJYENLAB_RAPOR.txt"
PLOG="$KOK/hijyenlab-panel-kurulum.log"
EKSIK=0
umask 022

say()   { echo "$@" | tee -a "$RAPOR"; }
tamam() { say "TAMAM  $*"; }
yap()   { say "YAPIN  $*"; EKSIK=$((EKSIK+1)); }
dur()   { say "DURDU  $*"; exit 1; }

[ "$(id -u)" = 0 ] && { echo "DURDU  root ile çalıştırmayın; hijyenlab.com'un cPanel hesabıyla girin."; exit 1; }
: > "$RAPOR" || { echo "Bu klasöre yazılamıyor: $KOK"; exit 1; }
say "HijyenLab sunucu kurulum raporu · $(date '+%d.%m.%Y %H:%M')"
say "SONUÇ: kurulum yarıda kaldı."
say ""

# 0) Yer
case "$KOK/" in */public_html/*|*/www/*|*/htdocs/*|*/httpdocs/*)
  dur "Dosyalar public_html içinde: şifreler internete açılır. 1-SUNUCU.zip'i ev dizinine (public_html'in dışına) açın.";; esac
[ -f "$KAPALI/atolye.php" ] && [ -f "$PANEL/kur.sh" ] || dur "atolye-sitesi ve hijyenlab-satis-asistani klasörleri bu dosyanın yanında yok. 1-SUNUCU.zip'i ev dizinine yeniden açın."

# 1) PHP 8.1 ya da üstü (curl ve mbstring ile)
uygun() { [ -x "$1" ] && "$1" -r 'exit(PHP_SAPI==="cli" && PHP_VERSION_ID>=80100 && function_exists("curl_init") && function_exists("mb_strtolower") ? 0 : 1);' >/dev/null 2>&1; }
PHP=""
for P in /usr/local/bin/ea-php84 /usr/local/bin/ea-php83 /usr/local/bin/ea-php82 /usr/local/bin/ea-php81 \
         /opt/cpanel/ea-php8[1-9]/root/usr/bin/php /opt/alt/php8[1-9]/usr/bin/php "$(command -v php 2>/dev/null)"; do
  if [ -n "$P" ] && uygun "$P"; then PHP="$P"; break; fi
done
[ -n "$PHP" ] || dur "PHP 8.1 ya da üstü (curl ve mbstring eklentileriyle) bulunamadı. Barındırma firmasından isteyin, sonra bu komutu yeniden çalıştırın."
tamam "PHP: $PHP ($("$PHP" -r 'echo PHP_VERSION;'))"

# 2) Satış paneli (kendi kurulum betiği; .env'yi, veritabanını ve saatlik cron'u o hazırlar)
say ""
say "Satış paneli kuruluyor (2-4 dakika, bekleyin)..."
if bash "$PANEL/kur.sh" > "$PLOG" 2>&1; then
  if grep -q '^Paketler: TAMAM' "$PLOG"; then tamam "Panel: Python paketleri"
  else yap "Panel: Python paketleri kurulamadı (ayrıntı raporun sonunda)."; fi
  if grep -qE '^Cron: (zaten var|eklendi)' "$PLOG"; then tamam "Panel: saatlik görev"
  else yap "Panel: saatlik görev eklenemedi. Komutu raporun sonunda; cPanel > Cron Jobs'a ekleyin."; fi
else
  grep -E '^(HATA|DUR)' "$PLOG" | sed 's/^/       /' | tee -a "$RAPOR"
  yap "Panel kurulamadı. cPanel > Setup Python App adımını tamamlayıp bu komutu yeniden çalıştırın."
fi

# 3) Ortak anahtar ve ayar dosyaları
SONUC="$(HL_KAPALI="$KAPALI" HL_ENV="$ENVD" "$PHP" <<'PHPKOD'
<?php
umask(0077);
$ayarYolu = getenv('HL_KAPALI') . '/ayar.php'; $envYolu = getenv('HL_ENV');
$a = include getenv('HL_KAPALI') . '/ayar.ornek.php';
$eski = null;
if (is_file($ayarYolu)) {
    $eski = @include $ayarYolu;
    if (!is_array($eski)) { echo "HATA ayar.php okunamadı"; exit; }
    $a = $eski + $a;
}
$env = is_file($envYolu) ? (string) file_get_contents($envYolu) : null;
$e = $env !== null && preg_match('/^ATOLYE_ANAHTARI=[ \t]*["\']?([^"\'\s#]*)/m', $env, $m) ? $m[1] : '';
$k = strlen((string) $a['atolye_anahtari']) >= 32 ? $a['atolye_anahtari'] : (strlen($e) >= 32 ? $e : bin2hex(random_bytes(32)));
$a['atolye_anahtari'] = $k;
foreach (['bildirim_alici', 'bildirim_gonderen'] as $x) if (trim((string) $a[$x]) === '') $a[$x] = 'info@hijyenlab.com';
if ($a != $eski) {
    if ($eski !== null) copy($ayarYolu, $ayarYolu . '.yedek');
    if (file_put_contents($ayarYolu, "<?php\n// Yalnız sunucuda durur; kimseyle paylaşmayın. Anahtar, panelin .env dosyasındaki ATOLYE_ANAHTARI ile aynıdır.\nreturn " . var_export($a, true) . ";\n") === false) { echo "HATA ayar.php yazılamadı"; exit; }
}
chmod($ayarYolu, 0600);
if ($env === null) { echo "ENVYOK"; exit; }
if ($e !== $k) {
    $satir = 'ATOLYE_ANAHTARI=' . $k;
    $yeni = preg_match('/^ATOLYE_ANAHTARI=.*$/m', $env)
        ? preg_replace_callback('/^ATOLYE_ANAHTARI=.*$/m', function () use ($satir) { return $satir; }, $env) : rtrim($env) . "\n" . $satir . "\n";
    if (file_put_contents($envYolu, $yeni) === false) { echo "HATA .env yazılamadı"; exit; }
    chmod($envYolu, 0600);
}
echo "TAMAM";
PHPKOD
)"
case "$SONUC" in
  TAMAM)  tamam "Ortak anahtar: atölye ve panel aynı anahtarı kullanıyor" ;;
  ENVYOK) tamam "Atölye ayar dosyası hazır (anahtar, panel kurulunca ona da yazılacak)" ;;
  *)      yap "Ayar dosyası: $SONUC" ;;
esac
[ -d "$PANEL/satis-asistani/tmp" ] && touch "$PANEL/satis-asistani/tmp/restart.txt"

# 4) Atölyenin 5 dakikalık görevi
SATIR="*/5 * * * * $PHP $KAPALI/gonder.php >/dev/null 2>&1"
if crontab -l 2>/dev/null | grep -v '^#' | grep -q 'atolye-kapali/gonder.php'; then tamam "Atölye: 5 dakikalık görev"
elif ( crontab -l 2>/dev/null; echo "$SATIR" ) | crontab - 2>/dev/null; then tamam "Atölye: 5 dakikalık görev eklendi"
else yap "Atölye görevi eklenemedi. cPanel > Cron Jobs > 5 dakikada bir: $PHP $KAPALI/gonder.php"; fi

# 5) Kontroller (panel yeni anahtarı okusun diye önce bir kez açılır)
acik() { "$PHP" -r '$c = curl_init($argv[1]); curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20]); curl_exec($c); exit(curl_getinfo($c, CURLINFO_HTTP_CODE) ? 0 : 1);' "$1" >/dev/null 2>&1; }
acik https://panel.hijyenlab.com/giris; sleep 5; acik https://panel.hijyenlab.com/giris
kontrol() {  # $1: başlık, kalanı: komut
  local ad="$1" c k; shift
  c="$(timeout 150 "$@" 2>&1)"; k=$?
  say ""; say "$ad"; echo "$c" | sed '/^$/d;s/^/       /' | tee -a "$RAPOR"
  return $k
}
if kontrol "Atölye kontrolü" "$PHP" "$KAPALI/kontrol.php"; then tamam "Atölye ve panel birbirine bağlı"
else yap "Yukarıdaki HATA satırlarını düzeltin, sonra bu komutu yeniden çalıştırın. Panel yanıtı 401 ya da 404 ise önce cPanel > Setup Python App > Restart yapın."; fi
say ""
if ! acik https://atolye.hijyenlab.com/; then
  yap "https://atolye.hijyenlab.com daha açılmıyor. Alt alan adı ya da SSL sertifikası hazır değil; yeni açtıysanız 10-15 dakika bekleyip bu komutu yeniden çalıştırın."
elif kontrol "Yayındaki adresin kontrolü" "$PHP" "$KAPALI/kontrol.php" --canli; then tamam "https://atolye.hijyenlab.com çalışıyor"
else yap "Yukarıdaki HATA satırlarını düzeltin, sonra bu komutu yeniden çalıştırın."; fi

# 6) Panelin kendi raporu; anahtar rapora karışmışsa gizlenir
if [ -s "$PLOG" ]; then { echo ""; echo "---- Satış panelinin kendi raporu ----"; grep -vE '^(ATOLYE_ANAHTARI boş|Bitti\. Lütfen bu dosyayı|  /.*KURULUM_RAPORU\.txt)' "$PLOG"; } >> "$RAPOR"; fi
ANAHTAR="$("$PHP" -r '$a = @include $argv[1]; echo is_array($a) ? $a["atolye_anahtari"] : "";' "$KAPALI/ayar.php" 2>/dev/null)"
if [ -n "$ANAHTAR" ] && grep -qF -- "$ANAHTAR" "$RAPOR"; then sed -i "s/$ANAHTAR/(gizli)/g" "$RAPOR"; fi
unset ANAHTAR

if [ $EKSIK -eq 0 ]; then SON="SONUÇ: SUNUCU KURULUMU TAMAM. Şimdi 2. bölüme (site) geçebilirsiniz."
else SON="SONUÇ: $EKSIK madde kaldı. YAPIN ile başlayan satırlara bakın, sonra aynı komutu yeniden çalıştırın."; fi
sed -i "2s/.*/$SON/" "$RAPOR"
echo ""
echo "$SON"
echo "Rapor: $RAPOR (info@hijyenlab.com adresine gönderin; içinde şifre yoktur)"
[ $EKSIK -eq 0 ]

<?php
// Zamanlanmış görev (cPanel → Cron Jobs, 5 dakikada bir): bekleyen talepleri gönderir, süresi dolanları siler,
// her gün 18:07'den sonra son 24 saatte hiç talep yoksa haber verir. Yalnız sunucudan çalışır.
if (PHP_SAPI !== 'cli' && isset($_SERVER['REQUEST_METHOD'])) { http_response_code(404); exit; }
require __DIR__ . '/atolye.php';
if (!hl_acik_mi()) { fwrite(STDERR, "Ayarlar eksik: php kontrol.php ile bakın.\n"); exit(1); }
$s = hl_bekleyenleri_gonder(100);
hl_temizle();
$saat = (new DateTime('now', new DateTimeZone('Europe/Istanbul')))->format('Hi');
if ($saat >= '1807' && $saat < '1900' && !hl_sayac()['talep']) hl_uyari('gunluk', 12 * 3600, 'Atölye izleme · Bugün hiç teklif talebi gelmedi', [
    'Son 24 saatte hiç teklif talebi gelmedi.', '', 'Öneri: siteyi açıp tasarım ve teklif formunun çalıştığına bakın. Sorun yoksa bu e-postayı yok sayabilirsiniz.']);
if ($s['gonderilen'] || $s['bekleyen'] > 0) echo 'gonderilen ', $s['gonderilen'], ', bekleyen ', $s['bekleyen'], "\n";

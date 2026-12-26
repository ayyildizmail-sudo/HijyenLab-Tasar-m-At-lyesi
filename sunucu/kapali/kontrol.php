<?php
// Kurulum kontrolü (yalnız sunucuda, komut satırından): php kontrol.php
//   php kontrol.php --eposta    ayrıca bildirim adresine bir deneme e-postası gönderir
//   php kontrol.php --canli     yayındaki adresi kontrol eder (https://atolye.hijyenlab.com)
// Hiçbir talep göndermez; ayarları, klasör iznini, TCMB kurunu ve panel kapısını yoklar.
if (PHP_SAPI !== 'cli' && isset($_SERVER['REQUEST_METHOD'])) { http_response_code(404); exit; }
require __DIR__ . '/atolye.php';
$hata = 0;
$bak = function ($ad, $tamam, $yardim) use (&$hata) { echo $tamam ? 'OK    ' : 'HATA  ', $ad, $tamam ? '' : ' -> ' . $yardim, "\n"; if (!$tamam) $hata++; };
$a = hl_ayar();
if (in_array('--canli', $argv, true)) {
    $adres = isset($argv[2]) ? rtrim($argv[2], '/') : 'https://atolye.hijyenlab.com';
    $al = function ($yol) use ($adres) {
        $bas = []; $c = curl_init($adres . $yol);
        curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20, CURLOPT_HEADERFUNCTION => function ($c, $h) use (&$bas) { $p = explode(':', $h, 2); if (isset($p[1])) $bas[strtolower(trim($p[0]))] = trim($p[1]); return strlen($h); }]);
        $s = (string) curl_exec($c); return ['kod' => (int) curl_getinfo($c, CURLINFO_HTTP_CODE), 'metin' => $s, 'bas' => $bas + ['content-security-policy' => '', 'x-robots-tag' => '', 'cache-control' => '']];
    };
    foreach (['/' => 'Türkçe sayfa', '/yd/' => 'yurt dışı sayfası'] as $yol => $ad) {
        $r = $al($yol);
        $bak($ad . ' açılıyor', $r['kod'] === 200 && strpos($r['metin'], 'unifiedUpload') !== false, 'yanıt ' . $r['kod'] . ' (0: adres ya da SSL sertifikası hazır değil)');
        $bak($ad . ' yalnız hijyenlab.com içinde gösterilebilir', strpos($r['bas']['content-security-policy'], "frame-ancestors 'self' https://www.hijyenlab.com") !== false, '.htaccess okunmuyor ya da mod_headers kapalı');
        $bak($ad . ' sitenin içinde engellenmiyor', !isset($r['bas']['x-frame-options']), 'sunucu X-Frame-Options ekliyor; bu alan adı için kaldırın');
        $bak($ad . ' arama motoruna kapalı', strpos($r['bas']['x-robots-tag'], 'noindex') !== false, '.htaccess okunmuyor ya da mod_headers kapalı');
    }
    $r = $al('/api/lead-capabilities'); $v = json_decode($r['metin'], true);
    $bak('talep formu açık', $r['kod'] === 200 && !empty($v['leadEnabled']), 'yanıt ' . $r['kod'] . '; önce "php kontrol.php" çalıştırın');
    $r = $al('/api/exchange-rate'); $bak('dolar kuru geliyor', $r['kod'] === 200, 'yanıt ' . $r['kod']);
    foreach (['/.htaccess', '/yol.php', '/../atolye-kapali/ayar.php', '/atolye-kapali/ayar.php'] as $yol) { $r = $al($yol); $bak('internete kapalı: ' . $yol, $r['kod'] >= 400, 'yanıt ' . $r['kod']); }
    echo $hata ? "\nCANLI KONTROL: " . $hata . " EKSİK VAR\n" : "\nCANLI KONTROL TAMAM\n";
    exit($hata ? 1 : 0);
}
$bak('PHP ' . PHP_VERSION, PHP_VERSION_ID >= 70400, 'cPanel > MultiPHP Manager: bu alan adı için PHP 8.1 ya da üstünü seçin');
$bak('curl eklentisi', function_exists('curl_init'), 'PHP curl eklentisini açın');
$bak('mbstring eklentisi', function_exists('mb_strtolower'), 'PHP mbstring eklentisini açın');
$bak('ayar.php', is_file(__DIR__ . '/ayar.php'), 'ayar.ornek.php dosyasını ayar.php adıyla kopyalayıp doldurun');
$bak('panel adresi ve anahtar', hl_panel_hazir(), 'panel_adresi https:// ile başlamalı, anahtar en az 32 karakter olmalı');
$bak('veri klasörü yazılabilir', hl_klasor_hazir(), $a['veri_klasoru'] . ' klasörüne yazma izni verin');
try { $k = hl_kur(); $bak('TCMB kuru ' . $k['rate'] . ' (' . $k['rateDate'] . ')', true, ''); } catch (Throwable $e) { $bak('TCMB kuru', false, 'sunucudan www.tcmb.gov.tr adresine çıkış açık olmalı'); }
if (hl_panel_hazir() && function_exists('curl_init')) {
    // Boş ve izinsiz istek: anahtar doğruysa panel 422, yanlışsa 401, kapı kapalıysa 404 döner. Kayıt açılmaz.
    $kod = hl_panele_yolla('{"musteri_izni":false}');
    $bak('satış paneli ve anahtar', $kod === 422, 'panel yanıtı ' . $kod . ' (401: anahtar farklı ya da sunucu saati yanlış, 404: panelde ATOLYE_ANAHTARI boş, 0: panele ulaşılamadı)');
}
echo $a['bildirim_alici'] === '' || $a['bildirim_gonderen'] === '' ? "NOT   Bildirim e-postası kapalı (bildirim_alici / bildirim_gonderen boş).\n" : '';
if (in_array('--eposta', $argv, true)) $bak('deneme e-postası gönderildi (gelen kutusuna ve istenmeyenlere bakın)', hl_eposta('Atölye deneme e-postası', ['Bu bir deneme e-postasıdır.']), 'bildirim adreslerini ve sunucunun mail() iznini kontrol edin');
echo $hata ? "\nSONUÇ: " . $hata . " EKSİK VAR\n" : "\nSONUÇ: GEÇTİ\n";
exit($hata ? 1 : 0);

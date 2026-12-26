<?php
// Kurulum kontrolü (yalnız sunucuda, komut satırından): php kontrol.php
// Hiçbir talep göndermez; ayarları, klasör iznini, TCMB kurunu ve panel kapısını yoklar.
if (PHP_SAPI !== 'cli' && isset($_SERVER['REQUEST_METHOD'])) { http_response_code(404); exit; }
require __DIR__ . '/atolye.php';
$hata = 0;
$bak = function ($ad, $tamam, $yardim) use (&$hata) { echo $tamam ? 'OK    ' : 'HATA  ', $ad, $tamam ? '' : ' -> ' . $yardim, "\n"; if (!$tamam) $hata++; };
$a = hl_ayar();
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
echo $hata ? "\nSONUÇ: " . $hata . " EKSİK VAR\n" : "\nSONUÇ: GEÇTİ\n";
exit($hata ? 1 : 0);

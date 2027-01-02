<?php
// /api/leads, /api/logo, /api/lead-capabilities ve /api/exchange-rate (.htaccess bu dosyaya yönlendirir).
require (require __DIR__ . '/yol.php') . '/atolye.php';
function hl_yanit($kod, $v, $ek = []) {
    $s = hl_json($v); http_response_code($kod);
    // Uzunluk baştan bildirilir: arkada panele gönderme sürerken müşteri yanıtı hemen alır.
    if (function_exists('apache_setenv')) apache_setenv('no-gzip', '1');
    if (!ini_get('zlib.output_compression')) header('Content-Length: ' . strlen($s));
    foreach (array_merge(['Content-Type: application/json; charset=utf-8', 'Cache-Control: private, no-store', 'Vary: Origin'], $ek) as $h) header($h);
    echo $s;
}
$yol = preg_match('~^/api/([a-z-]+)$~D', (string) parse_url(isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '', PHP_URL_PATH), $m) ? $m[1] : '';
$yontem = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : '';
$beklenen = ['leads' => 'POST', 'logo' => 'POST', 'lead-capabilities' => 'GET', 'exchange-rate' => 'GET'];
if (!isset($beklenen[$yol])) { hl_yanit(404, ['error' => 'not_found']); exit; }
if ($yontem !== $beklenen[$yol]) { hl_yanit(405, ['error' => 'method_not_allowed'], ['Allow: ' . $beklenen[$yol]]); exit; }
if ($yol === 'exchange-rate') {
    if (!empty($_SERVER['QUERY_STRING'])) { hl_yanit(400, ['error' => 'invalid_query']); exit; }
    try { hl_yanit(200, hl_kur()); }
    catch (Throwable $e) { hl_yanit(503, ['error' => 'tcmb_rate_unavailable', 'message' => 'TCMB USD döviz satış kuru şu anda doğrulanamıyor. Teklif oluşturulmadı; lütfen yeniden deneyin.']); }
    exit;
}
if ($yol === 'lead-capabilities') {
    hl_yanit(200, ['leadEnabled' => hl_acik_mi(), 'imagesEnabled' => false, 'logoFiles' => hl_acik_mi() && (bool) ini_get('file_uploads'), 'emailEnabled' => false, 'leadConsentVersion' => HL_IZIN]);
} elseif ($yol === 'logo') {
    list($kod, $v) = hl_logo_al($_POST, isset($_FILES['parca']) ? $_FILES['parca'] : null);
    hl_yanit($kod, $v);
} else {
    list($kod, $v) = hl_talep_al((string) file_get_contents('php://input', false, null, 0, 16385), isset($_SERVER['CONTENT_TYPE']) ? $_SERVER['CONTENT_TYPE'] : '');
    hl_yanit($kod, $v);
}
// Müşteri yanıtını aldı; panele gönderme arkada sürer. Zamanlanmış görev kurulmamış olsa bile bekleyenler sonraki ziyarette gider.
ignore_user_abort(true);
if (function_exists('fastcgi_finish_request')) fastcgi_finish_request();
elseif (function_exists('litespeed_finish_request')) litespeed_finish_request();
else { while (ob_get_level()) ob_end_flush(); flush(); }
try {
    if ($yol === 'leads' && $kod >= 500 && $v['error'] !== 'collection_disabled') hl_uyari('kayit', 3600, 'Atölye · Teklif talebi kaydedilemedi', [
        'Bir teklif talebi sunucu hatası nedeniyle kaydedilemedi. Müşteri formda hata mesajı gördü.', 'Saat: ' . hl_saat(time()), '', 'Öneri: web yöneticisine haber verin (disk dolu ya da klasör izni bozuk olabilir).']);
    if ($yol === 'leads' && $kod === 201 && ($t = hl_oku('talepler/' . $v['requestId'] . '.json')) && $t['haber']) hl_yeni_talep_epostasi($t);
    if ($yol === 'logo') { if ($kod === 201) hl_bekleyenleri_gonder(5, true); }
    elseif ($yol === 'leads' ? $kod === 201 : hl_acik_mi()) hl_bekleyenleri_gonder(5);
} catch (Throwable $e) { error_log('Atolye gonderim hatasi: ' . $e->getMessage()); }

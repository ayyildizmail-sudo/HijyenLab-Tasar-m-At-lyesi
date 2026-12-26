<?php
// Ana sayfa. Ziyaretçinin ülkesi sunucudan biliniyorsa ve Türkiye değilse fiyatsız akış işareti konur;
// ülke bilinmiyorsa sayfa tarayıcının saat dilimine bakar (i18n/i18n.js). Ülke kaydedilmez, tarayıcıya yazılmaz.
$html = @file_get_contents(__DIR__ . '/index.html');
if ($html === false) { http_response_code(503); exit; }
require (require __DIR__ . '/yol.php') . '/atolye.php';
$ulke = hl_ulke();
if ($ulke !== 'TR') $html = preg_replace('/<head>/i', '<head><meta name="hl-market" content="' . ($ulke === null ? 'saat-dilimi' : 'abroad') . '">', $html, 1);
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: private, no-cache');
if ($_SERVER['REQUEST_METHOD'] !== 'HEAD') echo $html;

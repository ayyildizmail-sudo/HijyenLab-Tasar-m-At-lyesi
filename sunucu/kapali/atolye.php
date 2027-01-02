<?php
// Atölye'nin kendi sunucudaki arka bölümü: talebi önce buradaki dosyaya yazar, sonra satış paneline imzalı gönderir.
// Panel kapalıysa talep bekler ve yeniden denenir (gonder.php zamanlanmış görevi + sonraki ziyaretler).
// Yapay zekâ ve dış servis yok; dışarıya yalnız TCMB kuru için bağlanılır.
require_once __DIR__ . '/kurallar.php';
ini_set('display_errors', '0');
ini_set('serialize_precision', '-1');
umask(0077);
const HL_GUN = 86400;
const HL_BEKLEME = [0, 60, 300, 900, 3600]; // başarısız gönderimden sonra saniye

function hl_ayar() {
    static $a = null;
    if ($a !== null) return $a;
    $f = __DIR__ . '/ayar.php'; $a = is_file($f) ? include $f : [];
    $a = (is_array($a) ? $a : []) + ['panel_adresi' => '', 'atolye_anahtari' => '', 'bildirim_alici' => '', 'bildirim_gonderen' => '', 'panel_linki' => '',
        'veri_klasoru' => __DIR__ . '/veri', 'saklama_gunu' => 365, 'kur_adresi' => 'https://www.tcmb.gov.tr/kurlar/today.xml'];
    return $a;
}
function hl_yol($ad) { return hl_ayar()['veri_klasoru'] . '/' . $ad; }
function hl_panel_hazir() {
    $a = hl_ayar();
    return is_string($a['atolye_anahtari']) && strlen($a['atolye_anahtari']) >= 32 && preg_match('~^(https://[a-z0-9.-]+|http://127\.0\.0\.1:\d+)$~iD', $a['panel_adresi']) === 1;
}
function hl_klasor_hazir() {
    foreach ([hl_ayar()['veri_klasoru'], hl_yol('talepler'), hl_yol('dosyalar')] as $k) if (!is_dir($k) && !@mkdir($k, 0700, true) && !is_dir($k)) return false;
    return is_writable(hl_yol('talepler')) && is_writable(hl_yol('dosyalar'));
}
function hl_acik_mi() { $g = hl_ayar()['saklama_gunu']; return hl_panel_hazir() && function_exists('curl_init') && is_int($g) && $g >= 1 && $g <= 365 && hl_klasor_hazir(); }
function hl_json($v) { return json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE); }
function hl_oku($ad) { $s = @file_get_contents(hl_yol($ad)); $v = $s === false ? null : json_decode($s, true); return is_array($v) ? $v : null; }
// Yarım dosya kalmasın: önce geçici dosyaya yazılır, diske indirilir, sonra yerine konur.
function hl_yaz($ad, $v) {
    $yol = hl_yol($ad); $gecici = $yol . '.' . bin2hex(random_bytes(6)) . '.gecici'; $s = hl_json($v);
    $f = @fopen($gecici, 'xb');
    if (!$f) throw new RuntimeException('dosya açılamadı');
    $tamam = fwrite($f, $s) === strlen($s) && fflush($f) && (!function_exists('fsync') || fsync($f));
    fclose($f);
    if (!$tamam || !@rename($gecici, $yol)) { @unlink($gecici); throw new RuntimeException('dosya yazılamadı'); }
}
// Aynı anda gelen istekler sıraya girer. $bekle=false ise başkası çalışırken null döner.
function hl_kilitli($ad, $is, $bekle = true) {
    $f = @fopen(hl_yol($ad . '.kilit'), 'c');
    if (!$f) throw new RuntimeException('kilit açılamadı');
    try { return flock($f, $bekle ? LOCK_EX : LOCK_EX | LOCK_NB) ? $is() : null; } finally { flock($f, LOCK_UN); fclose($f); }
}
function hl_ozet($s) { return hash_hmac('sha256', $s, hl_ayar()['atolye_anahtari']); }

// ---- E-posta (kişisel bilgi yazılmaz) ----
function hl_eposta($konu, $satirlar) {
    $a = hl_ayar(); $k = '/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/iD';
    if (!preg_match($k, $a['bildirim_alici']) || !preg_match($k, $a['bildirim_gonderen']) || !function_exists('mail')) return false;
    if ($a['panel_linki'] !== '') array_push($satirlar, '', 'Satış paneli: ' . $a['panel_linki']);
    array_push($satirlar, '', 'Bu e-posta otomatik gönderilmiştir. Kişisel bilgi içermez.');
    $b = function ($s) { return '=?UTF-8?B?' . base64_encode($s) . '?='; };
    return @mail($a['bildirim_alici'], $b($konu), chunk_split(base64_encode(implode("\n", $satirlar))), implode("\r\n", [
        'From: ' . $b('HijyenLab Atölye') . ' <' . $a['bildirim_gonderen'] . '>', 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64']));
}
// Aynı uyarı en çok $saniye'de bir gider. Veri klasörü yazılamıyorsa işaret geçici klasöre konur.
function hl_uyari($ad, $saniye, $konu, $satirlar) {
    $k = is_writable(hl_ayar()['veri_klasoru']) ? hl_ayar()['veri_klasoru'] : sys_get_temp_dir(); $f = $k . '/uyari-' . $ad . '.txt';
    clearstatcache(true, $f);
    if (is_file($f) && time() - filemtime($f) < $saniye) return;
    @touch($f); hl_eposta($konu, $satirlar);
}
function hl_saat($t) { return (new DateTime('@' . $t))->setTimezone(new DateTimeZone('Europe/Istanbul'))->format('d.m.Y H:i'); }
function hl_yeni_talep_epostasi($t) {
    $s = ['Atölyeden yeni bir teklif talebi geldi.', '', 'Tarih: ' . hl_saat($t['geldi']), 'Ürün: ' . ($t['urun'] ?: 'belirtilmedi'), 'Miktar: ' . ($t['adet'] ?: 'belirtilmedi')];
    if ($t['kod'] !== '') $s[] = 'Teklif kodu: ' . $t['kod'];
    hl_eposta('Yeni teklif talebi' . ($t['urun'] ? ' · ' . $t['urun'] : ''), $s);
}

// ---- Satış paneline gönderme ----
function hl_panele_yolla($govde) {
    $a = hl_ayar(); $zaman = (string) time(); $nonce = bin2hex(random_bytes(16));
    $c = curl_init($a['panel_adresi'] . '/atolye/talep');
    curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $govde, CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_TIMEOUT => 10,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json; charset=utf-8', 'Expect:', 'X-Atolye-Zaman: ' . $zaman, 'X-Atolye-Nonce: ' . $nonce,
            'X-Atolye-Imza: ' . hash_hmac('sha256', $zaman . '.' . $nonce . '.' . $govde, $a['atolye_anahtari'])]]);
    curl_exec($c); $kod = (int) curl_getinfo($c, CURLINFO_HTTP_CODE);
    return $kod;
}
// Bekleyen talepleri sırayla gönderir. Gövde hiç değişmez; panel aynı talebi ikinci kez kaydetmez.
// Panel aldıktan sonra buradaki kişisel bilgiler silinir, yalnız "gönderildi" işareti kalır.
function hl_bekleyenleri_gonder($enCok = 20, $bekle = false) {
    if (!hl_panel_hazir() || !hl_klasor_hazir()) return ['gonderilen' => 0, 'bekleyen' => 0];
    return hl_kilitli('gonder', function () use ($enCok) {
        $son = time() + 40; $giden = 0; $kalan = 0; $enEski = time();
        foreach (glob(hl_yol('talepler/*.json')) ?: [] as $f) {
            $ad = 'talepler/' . basename($f); $t = hl_oku($ad);
            if (!$t || !isset($t['govde'])) continue;
            $sira = min((int) $t['deneme'], count(HL_BEKLEME) - 1);
            if ($giden < $enCok && time() < $son && time() - (int) $t['son'] >= HL_BEKLEME[$sira]) {
                $kod = hl_panele_yolla($t['govde']);
                $t['deneme']++; $t['son'] = time(); $t['yanit'] = $kod;
                if ($kod >= 200 && $kod < 300) { unset($t['govde']); $t['gitti'] = time(); hl_yaz($ad, $t); $giden++; continue; }
                hl_yaz($ad, $t);
                if ($kod === 0) $son = 0; // panele hiç ulaşılamadı: diğerlerini bu turda deneme
            }
            $kalan++; $enEski = min($enEski, (int) $t['geldi']);
        }
        if ($kalan && time() - $enEski >= 3600) hl_uyari('bekleyen', 6 * 3600, 'Atölye · Talepler satış paneline ulaşmadı', [
            $kalan . ' teklif talebi bir saatten uzun süredir satış paneline gönderilemedi.', 'Talepler kaybolmadı; Atölye sunucusunda bekliyor ve kendiliğinden yeniden deneniyor.', '',
            'Öneri: satış panelinin açıldığını kontrol edin; açılmıyorsa web yöneticisine haber verin.']);
        if ($son) hl_logolari_gonder($son);
        return ['gonderilen' => $giden, 'bekleyen' => $kalan];
    }, $bekle) ?: ['gonderilen' => 0, 'bekleyen' => -1];
}
// Bekleyen talep en çok saklama süresi, "gönderildi" işareti 30 gün kalır; bağlantı adresi özeti 10 dakikada silinir.
function hl_temizle() {
    hl_kilitli('kayit', function () {
        foreach (glob(hl_yol('talepler/*')) ?: [] as $f) {
            if (substr($f, -7) === '.gecici') { if (time() - filemtime($f) > HL_GUN) @unlink($f); continue; }
            $t = hl_oku('talepler/' . basename($f)); if (!$t) continue;
            if (time() - (int) $t['geldi'] >= (isset($t['govde']) ? hl_ayar()['saklama_gunu'] : 30) * HL_GUN) @unlink($f);
        }
        // Logo dosyası talebinden uzun yaşamaz; yarım kalan yükleme bir günde silinir.
        foreach (glob(hl_yol('dosyalar/*')) ?: [] as $f) {
            $id = substr(basename($f), 0, 36);
            if (!is_file(hl_yol('talepler/' . $id . '.json')) || (substr($f, -6) === '.yarim' && time() - filemtime($f) > HL_GUN)) @unlink($f);
        }
        hl_yaz('sayac.json', hl_sayac());
    });
}
// Son 24 saatin talep zamanları ve son 10 dakikanın bağlantı özetleri; ikisi de açık bilgi içermez.
function hl_sayac() {
    $s = (hl_oku('sayac.json') ?: []) + ['talep' => [], 'baglanti' => []]; $t = time();
    $s['talep'] = array_values(array_filter($s['talep'], function ($x) use ($t) { return $t - $x[0] < HL_GUN; }));
    $s['baglanti'] = array_values(array_filter($s['baglanti'], function ($x) use ($t) { return $t - $x[0] < 600; }));
    return $s;
}

// ---- Müşterinin logo dosyaları ----
// Türü ne olursa olsun alınır ve açılmadan, aynen satış paneline iletilir; burada hiçbir dosya işlenmez ya da gösterilmez.
// Talep kaydından sonra ayrı gelir: dosya ulaşmasa da talep kaybolmaz. 1 MB'lık parçalarla gelir, sunucunun yükleme sınırına takılmaz.
const HL_LOGO_EN_COK = 5;
const HL_LOGO_BOYUT = 20 * 1024 * 1024;
const HL_LOGO_TOPLAM = 40 * 1024 * 1024;
const HL_LOGO_DEPO = 1024 * 1024 * 1024;
function hl_program_mi($ad, $bas) {
    return preg_match('/\.(exe|dll|com|scr|msi|bat|cmd|ps1|vbs|js|jar|apk|sh|php\d?|phtml|phar|html?|hta|lnk)$/iD', $ad) === 1
        || strncmp($bas, 'MZ', 2) === 0 || strncmp($bas, "\x7fELF", 4) === 0 || strncmp($bas, '#!', 2) === 0 || strncmp(ltrim($bas), '<?php', 5) === 0;
}
function hl_logo_al($p, $d) {
    $hata = function ($kod, $ad) { return [$kod, ['error' => $ad]]; };
    if (!hl_acik_mi()) return $hata(503, 'collection_disabled');
    if (!hl_ayni_yerden()) return $hata(403, 'origin_not_allowed');
    $al = function ($k) use ($p) { return isset($p[$k]) && is_string($p[$k]) ? $p[$k] : ''; };
    $id = strtolower($al('requestId')); $sira = $al('sira'); $boyut = (int) $al('boyut'); $bas = (int) $al('bas'); $ozet = strtolower($al('ozet'));
    $ad = trim(preg_replace('/[\x00-\x1f\x7f\/\\\\]+/u', ' ', $al('ad')) ?: ''); $ad = $ad === '' ? 'logo' : $ad;
    if (!preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/D', $id) || !preg_match('/^\d$/D', $sira) || $sira >= HL_LOGO_EN_COK || !preg_match('/^[0-9a-f]{64}$/D', $ozet)
        || strlen($ad) > 480 || $boyut < 1 || $bas < 0 || $bas >= $boyut || !is_array($d) || !isset($d['error'], $d['tmp_name']) || $d['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($d['tmp_name'])) return $hata(400, 'invalid_request');
    if ($boyut > HL_LOGO_BOYUT) return $hata(413, 'file_too_large');
    try {
        $parca = (string) file_get_contents($d['tmp_name']);
        if ($parca === '' || $bas + strlen($parca) > $boyut) return $hata(400, 'invalid_request');
        return hl_kilitli('dosya', function () use ($id, $sira, $boyut, $bas, $ozet, $ad, $parca, $hata) {
            // Yalnız az önce kaydedilmiş talebe dosya eklenir; talep numarasını yalnız gönderen bilir.
            $t = hl_oku('talepler/' . $id . '.json');
            if (!$t || time() - (int) $t['geldi'] > 3600) return $hata(409, 'request_not_found');
            $kok = 'dosyalar/' . $id . '-' . $sira; $yarim = hl_yol($kok . '.yarim'); $k = hl_oku($kok . '.json');
            if ($k) return hash_equals($k['ozet'], $ozet) ? [200, ['accepted' => true]] : $hata(409, 'idempotency_conflict');
            if ($bas === 0) {
                if (hl_program_mi($ad, $parca)) return $hata(415, 'file_type_blocked');
                $bu = $boyut; $depo = $boyut;
                foreach (glob(hl_yol('dosyalar/*')) ?: [] as $f) { if ($f === $yarim || substr($f, -5) === '.json') continue; $n = (int) @filesize($f); $depo += $n; if (strncmp(basename($f), $id, 36) === 0) $bu += $n; }
                if ($bu > HL_LOGO_TOPLAM) return $hata(413, 'file_too_large');
                if ($depo > HL_LOGO_DEPO) return $hata(507, 'storage_full');
                @unlink($yarim);
            }
            clearstatcache(true, $yarim);
            if ((is_file($yarim) ? filesize($yarim) : 0) !== $bas) return $hata(409, 'chunk_out_of_order');
            if (@file_put_contents($yarim, $parca, FILE_APPEND) !== strlen($parca)) { @unlink($yarim); throw new RuntimeException('logo yazılamadı'); }
            if ($bas + strlen($parca) < $boyut) return [200, ['accepted' => false]];
            if (!hash_equals(hash_file('sha256', $yarim), $ozet)) { @unlink($yarim); return $hata(422, 'checksum_mismatch'); }
            if (!@rename($yarim, hl_yol($kok . '.dosya'))) throw new RuntimeException('logo taşınamadı');
            hl_yaz($kok . '.json', ['ad' => $ad, 'ozet' => $ozet, 'deneme' => 0, 'son' => 0]);
            return [201, ['accepted' => true]];
        });
    } catch (Throwable $e) {
        error_log('Atolye logo hatasi: ' . $e->getMessage());
        return $hata(503, 'service_unavailable');
    }
}
// Dönüş: [durum kodu, yanıt panelin kendisinden mi]. Aradaki sunucunun reddi (JSON değildir) kesin sayılmaz.
function hl_logoyu_yolla($id, $sira, $k, $govde) {
    $a = hl_ayar(); $zaman = (string) time(); $nonce = bin2hex(random_bytes(16)); $ad = rtrim(strtr(base64_encode($k['ad']), '+/', '-_'), '=');
    $c = curl_init($a['panel_adresi'] . '/atolye/dosya');
    curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $govde, CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_TIMEOUT => 60,
        CURLOPT_HTTPHEADER => ['Content-Type: application/octet-stream', 'Expect:', 'X-Atolye-Zaman: ' . $zaman, 'X-Atolye-Nonce: ' . $nonce, 'X-Atolye-Talep: ' . $id, 'X-Atolye-Sira: ' . $sira,
            'X-Atolye-Ad: ' . $ad, 'X-Atolye-Ozet: ' . $k['ozet'], 'X-Atolye-Imza: ' . hash_hmac('sha256', "$zaman.$nonce.$id.$sira.$ad.{$k['ozet']}", $a['atolye_anahtari'])]]);
    $y = curl_exec($c);
    return [(int) curl_getinfo($c, CURLINFO_HTTP_CODE), is_array(json_decode((string) $y, true))];
}
// Panel dosyayı alınca buradaki kopya silinir. Panelin kabul etmediği dosya burada kalır ve web yöneticisine haber verilir.
function hl_logolari_gonder($son) {
    foreach (glob(hl_yol('dosyalar/*.json')) ?: [] as $f) {
        if (time() >= $son) return;
        $kok = 'dosyalar/' . basename($f, '.json'); $k = hl_oku($kok . '.json'); $id = substr(basename($f), 0, 36); $t = hl_oku('talepler/' . $id . '.json');
        if (!$k || !empty($k['red']) || !$t || empty($t['gitti']) || time() - (int) $k['son'] < HL_BEKLEME[min((int) $k['deneme'], count(HL_BEKLEME) - 1)]) continue;
        $govde = @file_get_contents(hl_yol($kok . '.dosya')); if ($govde === false) continue;
        list($kod, $panelden) = hl_logoyu_yolla($id, (int) substr($kok, -1) + 1, $k, $govde);
        if ($kod >= 200 && $kod < 300) { @unlink(hl_yol($kok . '.dosya')); @unlink($f); continue; }
        $k['deneme']++; $k['son'] = time(); $k['yanit'] = $kod; if ($panelden && in_array($kod, [400, 413, 415], true)) $k['red'] = true;
        hl_yaz($kok . '.json', $k);
        if (!empty($k['red']) || $k['deneme'] >= 5) hl_uyari('logo', 6 * 3600, 'Atölye · Logo dosyası satış paneline ulaşmadı', [
            'Bir müşterinin logo dosyası satış paneline aktarılamadı. Teklif talebi panelde duruyor.', 'Talep numarası: ' . $id, 'Panelin yanıtı: ' . ($kod ?: 'bağlantı yok'), '',
            'Dosya Atölye sunucusunda bekliyor: ' . $kok . '.dosya', 'Öneri: web yöneticisine haber verin.']);
        if ($kod === 0) return;
    }
}

// ---- Talep alma. Dönüş: [durum kodu, yanıt] ----
function hl_ayni_yerden() {
    $o = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : ''; $h = isset($_SERVER['HTTP_HOST']) ? strtolower($_SERVER['HTTP_HOST']) : '';
    $s = isset($_SERVER['HTTP_SEC_FETCH_SITE']) ? $_SERVER['HTTP_SEC_FETCH_SITE'] : '';
    $https = !empty($_SERVER['HTTPS']) && strtolower($_SERVER['HTTPS']) !== 'off';
    return $h !== '' && ($o === 'https://' . $h || (!$https && $o === 'http://' . $h)) && ($s === '' || $s === 'same-origin');
}
function hl_baglanti_izni() {
    $ip = hl_ozet('ip:' . (isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : ''));
    return hl_kilitli('kayit', function () use ($ip) {
        $s = hl_sayac(); $n = 0;
        foreach ($s['baglanti'] as $x) if ($x[1] === $ip) $n++;
        if ($n >= 5) return false;
        $s['baglanti'][] = [time(), $ip]; hl_yaz('sayac.json', $s); return true;
    });
}
function hl_talep_al($ham, $tur) {
    $hata = function ($kod, $ad) { return [$kod, ['error' => $ad]]; };
    if (!hl_acik_mi()) return $hata(503, 'collection_disabled');
    if (!hl_ayni_yerden()) return $hata(403, 'origin_not_allowed');
    try {
        if (!hl_baglanti_izni()) return $hata(429, 'rate_limited');
        if (!empty($_SERVER['QUERY_STRING']) || !preg_match('~^application/json(?:\s*;\s*charset=utf-8)?$~iD', $tur) || strlen($ham) > 16384) return $hata(400, 'invalid_request');
        $v = hl_sayilar(json_decode($ham, false, 32));
        if (!($v instanceof stdClass) || !hl_talep_gecerli($v)) return $hata(400, 'invalid_request');
        $durum = hl_icerik($v);
        if ($durum !== 'temiz') return $durum === 'yasak' ? $hata(422, 'content_blocked') : $hata(409, 'content_review_needed');
        $id = strtolower($v->requestId); $v->requestId = $id; $ozet = hl_ozet(hl_json(hl_sirali($v)));
        $kisi = hl_ozet('kisi:' . (preg_replace('/[^0-9]/', '', $v->contact->phone) ?: hl_sade($v->contact->email)));
        return hl_kilitli('kayit', function () use ($v, $id, $ozet, $kisi, $hata) {
            $ad = 'talepler/' . $id . '.json';
            if (is_file(hl_yol($ad))) { $var = hl_oku($ad); return $var && hash_equals((string) $var['ozet'], $ozet) ? [200, ['accepted' => true, 'requestId' => $id]] : $hata(409, 'idempotency_conflict'); }
            $s = hl_sayac(); $ayni = 0; $dakika = 0; $simdi = time();
            foreach ($s['talep'] as $x) { if ($x[1] === $kisi) $ayni++; if ($simdi - $x[0] < 60) $dakika++; }
            if ($dakika >= 200) return $hata(429, 'rate_limited');
            $tekrar = $ayni >= 3 ? 'aynı telefon ya da e-postadan 24 saat içinde ' . ($ayni + 1) . '. talep' : ($dakika >= 20 ? 'aynı dakikada çok sayıda talep geldi, gerçekliğini kontrol edin' : '');
            $p = hl_panel_talebi($v, $id, $tekrar);
            hl_yaz($ad, ['geldi' => $simdi, 'ozet' => $ozet, 'deneme' => 0, 'son' => 0, 'haber' => $tekrar === '', 'urun' => (string) $v->productId, 'adet' => $p['adet'],
                'kod' => $p['tasarim_no'] === $id ? '' : $p['tasarim_no'], 'govde' => hl_json($p)]);
            $s['talep'][] = [$simdi, $kisi]; hl_yaz('sayac.json', $s);
            return [201, ['accepted' => true, 'requestId' => $id]];
        });
    } catch (Throwable $e) {
        error_log('Atolye talep hatasi: ' . $e->getMessage());
        return $hata(503, 'service_unavailable');
    }
}
function hl_sirali($v) {
    if ($v instanceof stdClass) { $d = get_object_vars($v); ksort($d, SORT_STRING); return (object) array_map('hl_sirali', $d); }
    return is_array($v) ? array_map('hl_sirali', $v) : $v;
}

// ---- TCMB dolar kuru (server/tcmb-rate-service.mjs ile aynı denetimler) ----
function hl_kur_coz($xml, $simdi) {
    $bir = function ($desen, $s) { if (preg_match_all($desen, $s, $m) !== 1) throw new RuntimeException('kur alanı'); return $m; };
    if (!is_string($xml) || strlen($xml) > 131072 || preg_match('/<!DOCTYPE|<!ENTITY/i', $xml) || !preg_match('~</Tarih_Date>\s*$~D', $xml)) throw new RuntimeException('kur dosyası');
    $oz = function ($etiket, $ad) use ($bir) { return $bir('/(?:^|\s)' . $ad . '\s*=\s*(["\'])(.*?)\1/', $etiket)[2][0]; };
    $kok = $bir('/<Tarih_Date\b([^>]*)>/', $xml)[1][0]; $tarih = $oz($kok, 'Tarih');
    if (!preg_match('/^(\d{2})\.(\d{2})\.(\d{4})$/D', $tarih, $t) || !checkdate((int) $t[2], (int) $t[1], (int) $t[3]) || $oz($kok, 'Date') !== "$t[2]/$t[1]/$t[3]") throw new RuntimeException('kur tarihi');
    preg_match_all('~<Currency\b([^>]*)>(.*?)</Currency>~s', $xml, $b, PREG_SET_ORDER);
    $b = array_values(array_filter($b, function ($x) { return preg_match('/\b(?:CurrencyCode|Kod)\s*=\s*["\']USD["\']/', $x[1]); }));
    if (count($b) !== 1 || $oz($b[0][1], 'CurrencyCode') !== 'USD' || $oz($b[0][1], 'Kod') !== 'USD') throw new RuntimeException('kur birimi');
    $al = function ($ad) use ($bir, $b) { return $bir("~<$ad>\s*([^<]*?)\s*</$ad>~", $b[0][2])[1][0]; };
    $kur = $al('ForexSelling');
    if ($al('Unit') !== '1' || !preg_match('/^\d+(?:\.\d{1,8})?$/D', $kur) || (float) $kur <= 0) throw new RuntimeException('kur değeri');
    return hl_kur_yaniti((float) $kur, "$t[3]-$t[2]-$t[1]", $simdi);
}
// Yayın tarihi gelecekte ya da 10 günden eskiyse kur kullanılmaz.
function hl_kur_yaniti($kur, $tarih, $simdi) {
    $bugun = (new DateTime('@' . $simdi))->setTimezone(new DateTimeZone('Europe/Istanbul'))->format('Y-m-d');
    $yas = (int) round((strtotime($bugun . ' UTC') - strtotime($tarih . ' UTC')) / HL_GUN);
    if ($yas < 0 || $yas > 10) throw new RuntimeException('kur eski');
    return ['currency' => 'USD', 'baseCurrency' => 'TRY', 'rateType' => 'ForexSelling', 'rate' => $kur, 'rateDate' => $tarih, 'requestedDate' => $bugun,
        'fetchedAt' => gmdate('Y-m-d\TH:i:s.000\Z', $simdi), 'source' => 'TCMB', 'sourceUrl' => 'https://www.tcmb.gov.tr/kurlar/today.xml', 'isPreviousPublication' => $tarih !== $bugun];
}
// Kur 5 dakika saklanır; TCMB'ye ulaşılamazsa son kur kendi tarihiyle kullanılır ve TCMB bir dakika sonra yeniden denenir.
function hl_kur() {
    if (!hl_klasor_hazir()) throw new RuntimeException('veri klasörü');
    $gecerli = function ($k, $sure) {
        $t = time(); if (!$k || $t - $k['zaman'] >= $sure || $t < $k['zaman']) return null;
        $gun = function ($x) { $d = (new DateTime('@' . $x))->setTimezone(new DateTimeZone('Europe/Istanbul')); return $d->format('Y-m-d') . ($d->format('Hi') >= '1530' ? 'b' : 'a'); };
        return $gun($t) === $gun($k['zaman']) ? hl_kur_yaniti($k['kur'], $k['tarih'], $t) : null;
    };
    if ($v = $gecerli(hl_oku('kur.json'), 300)) return $v;
    return hl_kilitli('kur', function () use ($gecerli) {
        $k = hl_oku('kur.json'); if ($v = $gecerli($k, 300)) return $v;
        $ara = is_file(hl_yol('kur-hata.txt')) ? time() - filemtime(hl_yol('kur-hata.txt')) : 999;
        try {
            if ($k && $ara < 60) throw new RuntimeException('TCMB az önce yanıt vermedi');
            $c = curl_init(hl_ayar()['kur_adresi']);
            curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_TIMEOUT => 10, CURLOPT_HTTPHEADER => ['Accept: application/xml'],
                CURLOPT_NOPROGRESS => false, CURLOPT_PROGRESSFUNCTION => function ($c, $toplam, $inen) { return $inen > 131072 ? 1 : 0; }]);
            $xml = curl_exec($c);
            if ((int) curl_getinfo($c, CURLINFO_HTTP_CODE) !== 200) throw new RuntimeException('TCMB yanıt vermedi');
            $v = hl_kur_coz($xml, time());
            hl_yaz('kur.json', ['zaman' => time(), 'kur' => $v['rate'], 'tarih' => $v['rateDate']]);
            return $v;
        } catch (Throwable $e) {
            if ($ara >= 60) touch(hl_yol('kur-hata.txt'));
            if (!$k) throw $e;
            return hl_kur_yaniti($k['kur'], $k['tarih'], time());
        }
    });
}

// ---- Ülke: sunucunun kendi GeoIP bilgisi; ziyaretçinin gönderebildiği başlıklara bakılmaz ----
function hl_ulke() {
    foreach (['GEOIP_COUNTRY_CODE', 'REDIRECT_GEOIP_COUNTRY_CODE', 'MM_COUNTRY_CODE', 'REDIRECT_MM_COUNTRY_CODE'] as $a) {
        $u = isset($_SERVER[$a]) ? $_SERVER[$a] : '';
        if (is_string($u) && preg_match('/^[A-Z]{2}$/D', $u) && !in_array($u, ['XX', 'ZZ', 'AP', 'EU'], true)) return $u;
    }
    return null;
}

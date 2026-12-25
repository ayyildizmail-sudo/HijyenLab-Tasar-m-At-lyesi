<?php
/*
 * HijyenLab · İletişim formu → e-posta
 * WPCode → Kod Parçacıkları → Yeni ekle → "Kendi kodunu ekle" → tür: PHP Snippet →
 * Konum: "Her yerde çalıştır" (Run Everywhere) → bu dosyanın TAMAMINI yapıştırın (ilk satırdaki "<?php" HARİÇ) → Etkin → Kaydet.
 * (HijyenLab Kurulum eklentisi bu kodu zaten yüklüyor; eklenti kullanılıyorsa WPCode'a eklemeyin.)
 * Önce "WP Mail SMTP" eklentisini info@hijyenlab.com hesabıyla kurun; yoksa e-postalar spam'e düşer ya da gitmez.
 * Ne yapar: /wp-json/hijyenlab/v1/talep adresine gelen form mesajını info@hijyenlab.com'a gönderir.
 * Kişisel veri veritabanına yazılmaz.
 * Spam koruması:
 *   - İstek bu siteden gelmeli: Origin, o yoksa Referer başlığı bu sitenin adresi olmalı; ikisi de yoksa reddedilir.
 *   - Gizli tuzak alanı (hp) doluysa ya da doldurma süresi (sure, milisaniye) yoksa / 3 saniyeden kısaysa form şüphelidir.
 *     Silinmez: konusu "[ŞÜPHELİ]" ile başlayan bir e-posta olarak gelir (otomatik doldurma kullanan gerçek müşteri kaybolmasın).
 *     Şüpheliler için ayrı sınır vardır: günde en fazla 20; gerçek taleplerin 150'lik hakkını tüketmezler.
 *     Sayfa önbelleğiyle çakışmasın diye nonce kullanılmaz.
 *   - Aynı IP'den 10 dakikada en fazla 5 gönderim ve sitenin tamamı için günde en fazla 150 e-posta. IP adresi
 *     saklanmaz: sayaç anahtarı, IP'nin sitenin gizli anahtarıyla alınmış özetidir (HMAC-SHA256), 10 dakikada silinir.
 */

defined('ABSPATH') || exit;

add_action('rest_api_init', function () {
    register_rest_route('hijyenlab/v1', '/talep', array(
        'methods'             => 'POST',
        'permission_callback' => '__return_true',
        'callback'            => 'hijyenlab_form_talep',
    ));
});

function hijyenlab_form_kendi_sitemiz($url) {
    $h = strtolower((string) wp_parse_url((string) $url, PHP_URL_HOST));
    if ($h === '') return false;
    $site = strtolower((string) wp_parse_url(home_url(), PHP_URL_HOST));
    $yalin = function ($x) { return preg_replace('/^www\./', '', $x); };
    return $yalin($h) === $yalin($site);
}

function hijyenlab_form_talep(WP_REST_Request $r) {
    $alici = 'info@hijyenlab.com';

    // 1) Yalnızca kendi sitemizden gelen istekler: Origin, yoksa Referer. İkisi de yoksa ya da başka siteyse: ret.
    $kaynak = (string) $r->get_header('origin');
    if ($kaynak === '' || $kaynak === 'null') $kaynak = (string) $r->get_header('referer');
    if ($kaynak === '' || !hijyenlab_form_kendi_sitemiz($kaynak)) {
        return new WP_REST_Response(array('ok' => false), 403);
    }

    // 2) Şüpheli mi? Tuzak alanı dolu ya da form 3 saniyeden kısa sürede gönderilmiş (ya da süre bilgisi yok).
    //    Sessizce silinmez; "[ŞÜPHELİ]" konusuyla gelir. Nonce yok: sayfalar önbellekten gelir, nonce bayatlar.
    $neden = array();
    if (trim((string) $r->get_param('hp')) !== '') $neden[] = 'gizli alan dolu';
    $sure = $r->get_param('sure');
    if ($sure === null || $sure === '' || !is_numeric($sure) || (int) $sure < 3000) $neden[] = '3 saniyeden kısa sürede gönderildi';
    $supheli = !empty($neden);

    // 3) Hız sınırı: IP başına 10 dakikada 5; site geneli günde 150 gönderim, şüpheliler için ayrıca günde 20. Düz IP hiçbir yere yazılmaz.
    $ip  = isset($_SERVER['REMOTE_ADDR']) ? (string) $_SERVER['REMOTE_ADDR'] : '';
    $key = 'hl_form_' . substr(hash_hmac('sha256', $ip, wp_salt('nonce')), 0, 32);
    $say = (int) get_transient($key);
    if ($say >= 5) return new WP_REST_Response(array('ok' => false, 'hata' => 'cok'), 429);
    $gun_key = ($supheli ? 'hl_form_sup_' : 'hl_form_gun_') . wp_date('Ymd');
    $gun = (int) get_transient($gun_key);
    if ($gun >= ($supheli ? 20 : 150)) return new WP_REST_Response(array('ok' => false, 'hata' => 'cok'), 429);

    // E-posta düz metindir; etiket ayıklanmaz (yoksa "<5000" yazan müşterinin mesajının devamı silinirdi). Yalnız kontrol karakterleri çıkar.
    $mesaj = wp_check_invalid_utf8((string) $r->get_param('m'), true);
    $mesaj = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', str_replace(array("\r\n", "\r"), "\n", $mesaj)));
    $mesaj = mb_substr($mesaj, 0, 3000);
    if (mb_strlen($mesaj) < 10) {
        return new WP_REST_Response(array('ok' => false), 400);
    }
    set_transient($key, $say + 1, 10 * MINUTE_IN_SECONDS);
    set_transient($gun_key, $gun + 1, DAY_IN_SECONDS);

    $dil   = preg_replace('/[^a-z\-]/i', '', (string) $r->get_param('dil'));
    $sayfa = esc_url_raw(home_url((string) $r->get_param('s')));

    $govde  = $mesaj . "\n\n---\n";
    $govde .= 'Dil: ' . ($dil ?: '-') . "\n";
    $govde .= 'Sayfa: ' . $sayfa . "\n";
    $govde .= 'Zaman: ' . wp_date('d.m.Y H:i') . "\n";

    if ($supheli) $govde .= 'Şüpheli sayılma nedeni: ' . implode(', ', $neden) . "\n";

    $basliklar = array('Content-Type: text/plain; charset=UTF-8');
    // Ziyaretçi e-posta yazdıysa "Yanıtla" ona gitsin
    if (preg_match('/[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}/i', $mesaj, $e) && is_email($e[0])) {
        $basliklar[] = 'Reply-To: ' . $e[0];
    }

    $konu = ($supheli ? '[ŞÜPHELİ] ' : '') . 'Web sitesi formu' . ($dil && $dil !== 'tr' ? ' (' . strtoupper($dil) . ')' : '') . ': yeni talep';
    $ok   = wp_mail($alici, $konu, $govde, $basliklar);

    return new WP_REST_Response(array('ok' => (bool) $ok), $ok ? 200 : 500);
}

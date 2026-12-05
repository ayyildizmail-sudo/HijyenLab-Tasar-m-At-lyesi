<?php
/*
 * HijyenLab · İletişim formu → e-posta
 * WPCode → Kod Parçacıkları → Yeni ekle → "Kendi kodunu ekle" → tür: PHP Snippet →
 * Konum: "Her yerde çalıştır" (Run Everywhere) → bu dosyanın TAMAMINI yapıştırın (ilk satırdaki "<?php" HARİÇ) → Etkin → Kaydet.
 * Önce "WP Mail SMTP" eklentisini info@hijyenlab.com hesabıyla kurun; yoksa e-postalar spam'e düşer ya da gitmez.
 * Ne yapar: /wp-json/hijyenlab/v1/talep adresine gelen form mesajını info@hijyenlab.com'a gönderir.
 * Kişisel veri veritabanına yazılmaz. Spam koruması: gizli tuzak alanı + aynı IP'den dakikada en fazla 3 gönderim.
 */

add_action('rest_api_init', function () {
    register_rest_route('hijyenlab/v1', '/talep', array(
        'methods'             => 'POST',
        'permission_callback' => '__return_true',
        'callback'            => 'hijyenlab_form_talep',
    ));
});

function hijyenlab_form_talep(WP_REST_Request $r) {
    $alici = 'info@hijyenlab.com';

    // Yalnızca kendi sitemizden gelen istekler
    $kaynak = $r->get_header('origin') ?: $r->get_header('referer');
    if ($kaynak && stripos($kaynak, wp_parse_url(home_url(), PHP_URL_HOST)) === false) {
        return new WP_REST_Response(array('ok' => false), 403);
    }

    // Tuzak alanı doluysa robot: sessizce "tamam" de
    if (trim((string) $r->get_param('hp')) !== '') {
        return new WP_REST_Response(array('ok' => true), 200);
    }

    // Aynı IP'den dakikada en fazla 3 gönderim
    $ip  = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '';
    $key = 'hl_form_' . md5($ip);
    $say = (int) get_transient($key);
    if ($say >= 3) {
        return new WP_REST_Response(array('ok' => false, 'hata' => 'cok'), 429);
    }
    set_transient($key, $say + 1, MINUTE_IN_SECONDS);

    $mesaj = trim(wp_strip_all_tags((string) $r->get_param('m')));
    $mesaj = mb_substr($mesaj, 0, 3000);
    if (mb_strlen($mesaj) < 10) {
        return new WP_REST_Response(array('ok' => false), 400);
    }
    $dil   = preg_replace('/[^a-z\-]/i', '', (string) $r->get_param('dil'));
    $sayfa = esc_url_raw(home_url((string) $r->get_param('s')));

    $govde  = $mesaj . "\n\n---\n";
    $govde .= 'Dil: ' . ($dil ?: '-') . "\n";
    $govde .= 'Sayfa: ' . $sayfa . "\n";
    $govde .= 'Zaman: ' . wp_date('d.m.Y H:i') . "\n";

    $basliklar = array('Content-Type: text/plain; charset=UTF-8');
    // Ziyaretçi e-posta yazdıysa "Yanıtla" ona gitsin
    if (preg_match('/[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}/i', $mesaj, $e) && is_email($e[0])) {
        $basliklar[] = 'Reply-To: ' . $e[0];
    }

    $konu = 'Web sitesi formu' . ($dil && $dil !== 'tr' ? ' (' . strtoupper($dil) . ')' : '') . ': yeni talep';
    $ok   = wp_mail($alici, $konu, $govde, $basliklar);

    return new WP_REST_Response(array('ok' => (bool) $ok), $ok ? 200 : 500);
}

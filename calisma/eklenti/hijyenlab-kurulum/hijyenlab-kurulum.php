<?php
/**
 * Plugin Name:       HijyenLab Kurulum
 * Description:       HijyenLab yeni sitesini (11 dil: ana sayfalar, 6 ürün sayfası, blog) tek düğmeyle kurar; Yoast, WPML, görseller, başlık kodu ve site ayarlarını yapar. Araçlar → HijyenLab Kurulum.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            HijyenLab
 * Text Domain:       hijyenlab-kurulum
 */

defined('ABSPATH') || exit;

define('HLK_SURUM', '1.0.0');
define('HLK_DIR', plugin_dir_path(__FILE__));
define('HLK_VERI', HLK_DIR . 'veri/');
define('HLK_DILLER', 'tr,en,de,fr,es,ru,ro,ar,el,bg,it');
define('HLK_TEL', '+905425699869');

/* =====================================================================
 * 1. SİTEDE SÜREKLİ ÇALIŞAN KISIM (ayarlar "Hazırlık" adımında açılır)
 * ===================================================================== */

function hlk_ayar($k = null) {
    $a = get_option('hlk_ayar', array());
    if (!is_array($a)) $a = array();
    return $k === null ? $a : !empty($a[$k]);
}

function hlk_ayar_yaz($k, $v) {
    $a = hlk_ayar();
    $a[$k] = $v;
    update_option('hlk_ayar', $a, true);
}

// Tek başlık kodu (WPCode yerine): çerez izni, Google Analytics, şirket bilgisi
add_action('wp_head', function () {
    if (!hlk_ayar('baslik_kodu')) return;
    $f = HLK_VERI . 'hijyenlab-baslik-kodu.html';
    if (is_readable($f)) echo "\n" . file_get_contents($f) . "\n";
}, 1);

// Tema düzeltmeleri: yakınlaştırma serbest, telefon bağlantısı, yükleme ekranı ve "yukarı çık" düğmesi gizli
add_action('template_redirect', function () {
    if (!hlk_ayar('site_duzeltmeleri') || is_admin() || wp_doing_ajax() || is_feed() || (defined('REST_REQUEST') && REST_REQUEST)) return;
    ob_start('hlk_cikti_duzelt');
}, 0);

function hlk_cikti_duzelt($h) {
    if (!is_string($h) || stripos($h, '<html') === false) return $h;
    $h = preg_replace_callback('#<meta[^>]+name=["\']viewport["\'][^>]*>#i', function ($m) {
        $t = preg_replace('#,?\s*(maximum-scale\s*=\s*[0-9.]+|user-scalable\s*=\s*(no|0))#i', '', $m[0]);
        return $t;
    }, $h, 1);
    $h = preg_replace('#callto:(00|\+)?905425699869#i', 'tel:' . HLK_TEL, $h);
    return $h;
}

add_action('wp_head', function () {
    if (!hlk_ayar('site_duzeltmeleri')) return;
    echo "<style id=\"hlk-tema\">#load,a.scroll-top{display:none!important}</style>\n";
}, 99);

// robots.txt (fiziksel dosya yoksa WordPress üretir)
// (Yoast kendi grubunu eklemesin diye en son çalışır)
add_action('wp_loaded', function () {
    add_filter('robots_txt', function ($t) {
        if (!hlk_ayar('site_duzeltmeleri')) return $t;
        return "User-agent: *\nDisallow: /wp-content/uploads/wpo/wpo-plugins-tables-list.json\n\nSitemap: " . home_url('/sitemap_index.xml') . "\n";
    }, PHP_INT_MAX);
});

// llms.txt (kök dizine kopyalanamadıysa buradan verilir)
add_action('init', function () {
    if (!hlk_ayar('site_duzeltmeleri') || empty($_SERVER['REQUEST_URI'])) return;
    $yol = wp_parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    if ($yol !== '/llms.txt') return;
    $f = HLK_VERI . 'llms.txt';
    if (!is_readable($f)) return;
    header('Content-Type: text/plain; charset=utf-8');
    readfile($f);
    exit;
}, 0);

// İletişim formu → e-posta (WPCode'da aynı kod zaten varsa ikinci kez yüklenmez)
add_action('plugins_loaded', function () {
    if (hlk_ayar('form') && !function_exists('hijyenlab_form_talep') && is_readable(HLK_VERI . 'hijyenlab-form-eposta.php')) {
        require_once HLK_VERI . 'hijyenlab-form-eposta.php';
    }
}, 20);

// Yasal bilgiler (Impressum) bağlantısı: ana sayfa dışındaki sayfaların en altında
function hlk_dil() {
    $d = apply_filters('wpml_current_language', null);
    if (!$d) $d = substr(get_locale(), 0, 2);
    return $d;
}

add_action('wp_footer', function () {
    if (!hlk_ayar('impressum') || is_front_page()) return;
    $metin = array('de' => 'Impressum', 'fr' => 'Mentions légales', 'es' => 'Aviso legal', 'it' => 'Note legali',
        'ro' => 'Informații legale', 'el' => 'Νομικές πληροφορίες', 'bg' => 'Правна информация', 'en' => 'Legal notice');
    $d = hlk_dil();
    if (!isset($metin[$d])) return;
    $url = esc_url(home_url('/' . $d . '/#impressum'));
    echo '<div class="hlk-impressum" style="text-align:center;padding:10px 16px;font-size:13px;background:#0f1d3a"><a href="' . $url . '" style="color:#fff;text-decoration:underline">' . esc_html($metin[$d]) . '</a></div>';
}, 50);


/* =====================================================================
 * 2. YARDIMCILAR
 * ===================================================================== */

function hlk_sayfalar() {
    static $s = null;
    if ($s === null) {
        $s = json_decode((string) @file_get_contents(HLK_VERI . 'sayfalar.json'), true);
        if (!is_array($s)) $s = array();
    }
    return $s;
}

function hlk_wpml() {
    return defined('ICL_SITEPRESS_VERSION') && has_filter('wpml_default_language');
}

function hlk_varsayilan_dil() {
    if (hlk_wpml()) return (string) apply_filters('wpml_default_language', null);
    return 'tr';
}

function hlk_etkin_diller() {
    if (!hlk_wpml()) return array('tr');
    $d = apply_filters('wpml_active_languages', null, array('skip_missing' => 0));
    return is_array($d) ? array_keys($d) : array();
}

function hlk_dil_kodu($id) {
    if (!hlk_wpml()) return hlk_varsayilan_dil();
    return (string) apply_filters('wpml_element_language_code', null, array('element_id' => $id, 'element_type' => 'page'));
}

function hlk_bul($grup, $dil) {
    $q = get_posts(array('post_type' => 'page', 'post_status' => array('publish', 'draft', 'private', 'pending', 'future'),
        'posts_per_page' => 1, 'fields' => 'ids', 'suppress_filters' => true, 'no_found_rows' => true,
        'meta_query' => array(array('key' => '_hlk_grup', 'value' => $grup), array('key' => '_hlk_dil', 'value' => $dil))));
    return $q ? (int) $q[0] : 0;
}

function hlk_grup_trid($grup) {
    if (!hlk_wpml()) return 0;
    $q = get_posts(array('post_type' => 'page', 'post_status' => 'any', 'posts_per_page' => -1, 'fields' => 'ids',
        'suppress_filters' => true, 'meta_key' => '_hlk_grup', 'meta_value' => $grup));
    foreach ($q as $id) {
        $t = apply_filters('wpml_element_trid', null, $id, 'post_page');
        if ($t) return (int) $t;
    }
    return 0;
}

// Aynı dilde, aynı üst sayfa altında aynı adresli (bizim olmayan) sayfa var mı?
function hlk_cakisma($slug, $parent, $dil) {
    global $wpdb;
    $ids = $wpdb->get_col($wpdb->prepare("SELECT ID FROM {$wpdb->posts} WHERE post_type='page' AND post_name=%s AND post_parent=%d AND post_status NOT IN ('trash','auto-draft','inherit')", $slug, $parent));
    foreach ($ids as $id) {
        if (get_post_meta($id, '_hlk_grup', true)) continue;
        if (!hlk_wpml() || hlk_dil_kodu($id) === $dil || hlk_dil_kodu($id) === '') return (int) $id;
    }
    return 0;
}

function hlk_eid() {
    return substr(md5(uniqid('', true) . wp_rand()), 0, 7);
}

function hlk_konteyner() {
    try {
        if (class_exists('\Elementor\Plugin') && isset(\Elementor\Plugin::$instance->experiments)) {
            return (bool) \Elementor\Plugin::$instance->experiments->is_feature_active('container');
        }
    } catch (\Throwable $e) {}
    return false;
}

function hlk_elementor_veri($html) {
    $sifir = array('unit' => 'px', 'top' => '0', 'right' => '0', 'bottom' => '0', 'left' => '0', 'isLinked' => true);
    $w = array('id' => hlk_eid(), 'elType' => 'widget', 'widgetType' => 'html', 'settings' => array('html' => $html), 'elements' => array());
    if (hlk_konteyner()) {
        return array(array('id' => hlk_eid(), 'elType' => 'container', 'isInner' => false, 'elements' => array($w),
            'settings' => array('content_width' => 'full', 'padding' => $sifir, 'flex_gap' => array('unit' => 'px', 'size' => 0, 'column' => '0', 'row' => '0'))));
    }
    return array(array('id' => hlk_eid(), 'elType' => 'section', 'isInner' => false,
        'settings' => array('layout' => 'full_width', 'gap' => 'no', 'padding' => $sifir),
        'elements' => array(array('id' => hlk_eid(), 'elType' => 'column', 'isInner' => false,
            'settings' => array('_column_size' => 100, '_inline_size' => null, 'padding' => $sifir), 'elements' => array($w)))));
}

function hlk_html($s) {
    $f = HLK_VERI . 'html/' . $s['dosya'];
    return is_readable($f) ? file_get_contents($f) : '';
}

// Sayfanın içeriği: Elementor (Tam Genişlik, tek HTML bileşeni) + yedek olarak blok düzenleyici içeriği
function hlk_icerik_yaz($id, $html) {
    update_post_meta($id, '_elementor_data', wp_slash(wp_json_encode(hlk_elementor_veri($html))));
    update_post_meta($id, '_elementor_edit_mode', 'builder');
    update_post_meta($id, '_elementor_template_type', 'wp-page');
    if (defined('ELEMENTOR_VERSION')) update_post_meta($id, '_elementor_version', ELEMENTOR_VERSION);
    update_post_meta($id, '_wp_page_template', 'elementor_header_footer');
    $ps = get_post_meta($id, '_elementor_page_settings', true);
    if (!is_array($ps)) $ps = array();
    $ps['hide_title'] = 'yes';
    update_post_meta($id, '_elementor_page_settings', $ps);
    update_post_meta($id, '_hlk_ozet', md5($html));
    delete_post_meta($id, '_elementor_css');
}

function hlk_icerik_dogru_mu($id, $html) {
    $d = json_decode((string) get_post_meta($id, '_elementor_data', true), true);
    $w = isset($d[0]['elements'][0]['settings']['html']) ? $d[0]['elements'][0]['settings']['html']
        : (isset($d[0]['elements'][0]['elements'][0]['settings']['html']) ? $d[0]['elements'][0]['elements'][0]['settings']['html'] : null);
    return $w === $html;
}

function hlk_yoast_yaz($id, $s) {
    $m = array('_yoast_wpseo_title' => $s['seo_baslik'], '_yoast_wpseo_metadesc' => $s['seo_aciklama'],
        '_yoast_wpseo_opengraph-title' => $s['seo_baslik'], '_yoast_wpseo_opengraph-description' => $s['seo_aciklama']);
    if (!empty($s['paylasim'])) {
        $u = content_url('uploads/hijyenlab-site/' . $s['paylasim']);
        $m['_yoast_wpseo_opengraph-image'] = $u;
        $m['_yoast_wpseo_twitter-image'] = $u;
    }
    foreach ($m as $k => $v) update_post_meta($id, $k, wp_slash($v));
    delete_post_meta($id, '_yoast_wpseo_canonical');
    delete_post_meta($id, '_yoast_wpseo_meta-robots-noindex');
}

function hlk_yoast_yenile($id) {
    if (!function_exists('YoastSEO')) return;
    try {
        $r = YoastSEO()->classes->get('\Yoast\WP\SEO\Repositories\Indexable_Repository');
        $b = YoastSEO()->classes->get('\Yoast\WP\SEO\Builders\Indexable_Builder');
        $i = $r->find_by_id_and_type($id, 'post', false);
        $b->build_for_id_and_type($id, 'post', $i);
    } catch (\Throwable $e) {}
}

function hlk_dil_ata($id, $dil, $grup, $trid = null) {
    if (!hlk_wpml()) return;
    if ($trid === null) $trid = hlk_grup_trid($grup);
    $vars = hlk_varsayilan_dil();
    do_action('wpml_set_element_language_details', array('element_id' => $id, 'element_type' => 'post_page',
        'trid' => $trid ? $trid : false, 'language_code' => $dil,
        'source_language_code' => ($trid && $dil !== $vars) ? $vars : null));
}

function hlk_kses_kapat() {
    kses_remove_filters();
    remove_filter('content_save_pre', 'wp_filter_post_kses');
}

function hlk_onbellek_temizle() {
    if (class_exists('\Elementor\Plugin')) {
        try { \Elementor\Plugin::$instance->files_manager->clear_cache(); } catch (\Throwable $e) {}
    }
    do_action('wpfc_clear_all_cache');
    if (isset($GLOBALS['wp_fastest_cache']) && method_exists($GLOBALS['wp_fastest_cache'], 'deleteCache')) {
        try { $GLOBALS['wp_fastest_cache']->deleteCache(true); } catch (\Throwable $e) {}
    }
    if (function_exists('rocket_clean_domain')) rocket_clean_domain();
    if (function_exists('w3tc_flush_all')) w3tc_flush_all();
    do_action('litespeed_purge_all');
    wp_cache_flush();
}

function hlk_kopyala($kaynak, $hedef) {
    if (!wp_mkdir_p($hedef)) return array(0, 0);
    $tamam = 0; $hata = 0;
    foreach ((array) glob($kaynak . '/*') as $f) {
        if (!is_file($f)) continue;
        $h = $hedef . '/' . basename($f);
        if (is_file($h) && filesize($h) === filesize($f) && md5_file($h) === md5_file($f)) { $tamam++; continue; }
        if (@copy($f, $h)) $tamam++; else $hata++;
    }
    return array($tamam, $hata);
}

function hlk_eklenti_bul($parcalar) {
    if (!function_exists('get_plugins')) require_once ABSPATH . 'wp-admin/includes/plugin.php';
    $bulunan = array();
    foreach (get_plugins() as $dosya => $bilgi) {
        foreach ($parcalar as $p) {
            if (stripos($dosya, $p) === 0) $bulunan[$dosya] = $bilgi['Name'];
        }
    }
    return $bulunan;
}


/* =====================================================================
 * 3. ADIMLAR
 * ===================================================================== */

// Adım 1: bütün site için hazırlık
function hlk_hazirlik() {
    $s = array();
    // görseller
    foreach (array('hijyenlab-yeni-sayfalar', 'hijyenlab-blog', 'hijyenlab-site') as $k) {
        list($t, $h) = hlk_kopyala(HLK_VERI . 'gorseller/' . $k, WP_CONTENT_DIR . '/uploads/' . $k);
        $s[] = array($h ? 'hata' : 'tamam', "Görseller → /wp-content/uploads/$k/ ($t dosya" . ($h ? ", $h dosya YAZILAMADI: klasör izinlerine bakın" : '') . ')');
    }
    // llms.txt
    $kok = ABSPATH . 'llms.txt';
    if (@copy(HLK_VERI . 'llms.txt', $kok)) $s[] = array('tamam', 'llms.txt sitenin kök dizinine yazıldı.');
    else $s[] = array('tamam', 'llms.txt kök dizine yazılamadı; eklenti aynı adresten veriyor.');
    // robots.txt
    $rob = ABSPATH . 'robots.txt';
    if (is_file($rob)) {
        @copy($rob, ABSPATH . 'robots.txt.hlk-yedek');
        $yeni = "User-agent: *\nDisallow: /wp-content/uploads/wpo/wpo-plugins-tables-list.json\n\nSitemap: " . home_url('/sitemap_index.xml') . "\n";
        $s[] = @file_put_contents($rob, $yeni) ? array('tamam', 'robots.txt düzeltildi (eskisi robots.txt.hlk-yedek).') : array('uyari', 'robots.txt dosyası yazılamadı. Elle: Aşama "Elle yapılacaklar" madde 3.');
    } else {
        $s[] = array('tamam', 'robots.txt tek grup olarak üretiliyor.');
    }
    // sürekli ayarlar
    foreach (array('baslik_kodu', 'site_duzeltmeleri', 'form', 'impressum') as $k) hlk_ayar_yaz($k, true);
    $s[] = array('tamam', 'Başlık kodu (çerez izni + Google Analytics + şirket bilgisi), telefonda yakınlaştırma, tel: bağlantısı, Impressum bağlantısı ve form → e-posta açıldı.');
    // WPCode'daki eski başlık kodu: çift olmasın
    global $wpdb;
    $eski = $wpdb->get_col("SELECT ID FROM {$wpdb->posts} WHERE post_type='wpcode' AND post_status='publish' AND (post_content LIKE '%TEK BAŞLIK KODU%' OR post_content LIKE '%hijyenlab_form_talep%')");
    foreach ($eski as $id) {
        wp_update_post(array('ID' => $id, 'post_status' => 'draft'));
        $s[] = array('tamam', "WPCode'daki eski HijyenLab kodu (#$id) kapatıldı; artık eklenti yüklüyor.");
    }
    // çakışan eklentiler
    if (!function_exists('deactivate_plugins')) require_once ABSPATH . 'wp-admin/includes/plugin.php';
    $kapat = hlk_eklenti_bul(array('creame-whatsapp-me/', 'joinchat/', 'cookie-law-info/', 'complianz-gdpr/', 'cookie-notice/', 'gdpr-cookie-compliance/', 'cookiebot/', 'real-cookie-banner/'));
    foreach ($kapat as $dosya => $ad) {
        if (is_plugin_active($dosya)) { deactivate_plugins($dosya); $s[] = array('tamam', "$ad devre dışı bırakıldı (sayfalarda kendi düğmesi / çerez şeridi var)."); }
    }
    // WPML: yeni diller
    if (hlk_wpml()) {
        global $sitepress;
        $etkin = hlk_etkin_diller();
        $eksik = array_values(array_diff(array('el', 'bg', 'it'), $etkin));
        if ($eksik && is_object($sitepress) && method_exists($sitepress, 'set_active_languages')) {
            try {
                $sitepress->set_active_languages(array_merge($etkin, $eksik));
                if (method_exists($sitepress, 'clear_cache')) $sitepress->clear_cache();
            } catch (\Throwable $e) {}
            delete_option('_icl_cache');
            $sonra = array_diff($eksik, hlk_etkin_diller_taze());
            $s[] = $sonra ? array('uyari', 'WPML\'de şu diller eklenemedi: ' . implode(', ', $sonra) . '. Elle: WPML → Diller → Dil ekle/kaldır.')
                          : array('tamam', 'WPML: ' . implode(', ', $eksik) . ' dilleri eklendi.');
        } elseif (!$eksik) {
            $s[] = array('tamam', 'WPML: el, bg, it zaten etkin.');
        }
        // hreflang
        if (function_exists('icl_get_setting') && icl_get_setting('seo') !== null) {
            $seo = icl_get_setting('seo');
            if (is_array($seo) && empty($seo['head_langs']) && method_exists($sitepress, 'set_setting')) {
                $seo['head_langs'] = 1; $sitepress->set_setting('seo', $seo, true);
                $s[] = array('tamam', 'WPML: hreflang etiketleri açıldı.');
            }
        }
    } else {
        $s[] = array('uyari', 'WPML etkin değil: yalnızca Türkçe kurulabilir.');
    }
    // Yoast: kuruluş bilgisi ve eski "KARGO ÜCRETSİZ" açıklaması
    if (class_exists('WPSEO_Options')) {
        WPSEO_Options::set('company_or_person', 'company');
        WPSEO_Options::set('company_name', 'HijyenLab');
        $diger = (array) WPSEO_Options::get('other_social_urls', array());
        foreach (array('https://www.instagram.com/hijyenlab/') as $u) if (!in_array($u, $diger, true)) $diger[] = $u;
        WPSEO_Options::set('other_social_urls', array_values($diger));
        if (!WPSEO_Options::get('twitter_site')) WPSEO_Options::set('twitter_site', 'hijyenlab');
        $s[] = array('tamam', 'Yoast: Kuruluş = HijyenLab, Instagram ve X hesabı eklendi.');
    }
    $s = array_merge($s, hlk_kargo_temizle());
    // Yabancı ana sayfalardaki yanlış canonical
    $s = array_merge($s, hlk_canonical_temizle());
    hlk_onbellek_temizle();
    $s[] = array('tamam', 'Önbellek temizlendi.');
    return $s;
}

function hlk_etkin_diller_taze() {
    global $sitepress;
    if (is_object($sitepress) && method_exists($sitepress, 'get_active_languages')) {
        $d = $sitepress->get_active_languages(true);
        if (is_array($d)) return array_keys($d);
    }
    return hlk_etkin_diller();
}

function hlk_kargo_temizle() {
    global $wpdb;
    $s = array();
    $kalip = '%KARGO ÜCRETSİZ%';
    $tag = get_option('blogdescription');
    if (is_string($tag) && stripos($tag, 'KARGO') !== false && stripos($tag, 'CRETS') !== false) {
        update_option('blogdescription', '');
        $s[] = array('tamam', 'Site sloganındaki eski "KARGO ÜCRETSİZ" yazısı silindi.');
    }
    if (class_exists('WPSEO_Options')) {
        foreach (array('wpseo_titles', 'wpseo_social') as $o) {
            $v = get_option($o);
            if (!is_array($v)) continue;
            $deg = false;
            foreach ($v as $k => $x) {
                if (is_string($x) && mb_stripos($x, 'KARGO ÜCRETSİZ') !== false) { $v[$k] = ''; $deg = true; }
            }
            if ($deg) { update_option($o, $v); $s[] = array('tamam', "Yoast ayarlarındaki eski \"KARGO ÜCRETSİZ\" yazısı silindi ($o)."); }
        }
    }
    $n = (int) $wpdb->get_var($wpdb->prepare("SELECT COUNT(*) FROM {$wpdb->postmeta} WHERE meta_key LIKE %s AND meta_value LIKE %s", '_yoast_wpseo_%', $kalip));
    if ($n) {
        $wpdb->query($wpdb->prepare("DELETE FROM {$wpdb->postmeta} WHERE meta_key IN ('_yoast_wpseo_metadesc','_yoast_wpseo_opengraph-description','_yoast_wpseo_twitter-description') AND meta_value LIKE %s", $kalip));
        $s[] = array('tamam', "$n sayfadaki eski \"KARGO ÜCRETSİZ\" Google açıklaması silindi.");
    }
    if (hlk_wpml()) {
        $tablo = $wpdb->prefix . 'icl_string_translations';
        if ($wpdb->get_var($wpdb->prepare('SHOW TABLES LIKE %s', $tablo)) === $tablo) {
            $k = (int) $wpdb->get_var($wpdb->prepare("SELECT COUNT(*) FROM $tablo WHERE value LIKE %s", $kalip));
            if ($k) $s[] = array('uyari', "WPML dize çevirilerinde $k yerde \"KARGO ÜCRETSİZ\" geçiyor: WPML → Dize Çevirisi → arama: KARGO.");
        }
    }
    return $s;
}

function hlk_ana_sayfa_id($dil) {
    $on = (int) get_option('page_on_front');
    if (get_option('show_on_front') !== 'page' || !$on) return 0;
    if (!hlk_wpml()) return $dil === hlk_varsayilan_dil() ? $on : 0;
    return (int) apply_filters('wpml_object_id', $on, 'page', false, $dil);
}

function hlk_canonical_temizle() {
    $s = array();
    foreach (explode(',', HLK_DILLER) as $d) {
        $id = hlk_ana_sayfa_id($d);
        if ($id && get_post_meta($id, '_yoast_wpseo_canonical', true)) {
            delete_post_meta($id, '_yoast_wpseo_canonical');
            hlk_yoast_yenile($id);
            $s[] = array('tamam', strtoupper($d) . ' ana sayfasındaki yanlış canonical silindi (yabancı dillerin Google\'da çıkmamasının sebebi).');
        }
    }
    return $s;
}

// Adım 2: bir dilin ürün sayfaları ve blogu
function hlk_sayfalar_kur($dil) {
    $s = array();
    if (hlk_wpml() && !in_array($dil, hlk_etkin_diller_taze(), true)) {
        return array(array('hata', strtoupper($dil) . ': WPML\'de bu dil etkin değil. Önce "1. Hazırlık" ya da WPML → Diller.'));
    }
    if (!hlk_wpml() && $dil !== 'tr') return array(array('hata', 'WPML yok: yalnızca Türkçe kurulabilir.'));
    $liste = array_values(array_filter(hlk_sayfalar(), function ($x) use ($dil) { return $x['dil'] === $dil && $x['tur'] !== 'ana'; }));
    usort($liste, function ($a, $b) { return ($a['ebeveyn'] !== '') - ($b['ebeveyn'] !== ''); }); // önce üst sayfalar
    if (hlk_wpml()) do_action('wpml_switch_language', $dil);
    hlk_kses_kapat();
    $yeni = 0; $guncel = 0;
    foreach ($liste as $x) {
        $r = hlk_sayfa_kur($x);
        if ($r[0] === 'yeni') $yeni++;
        elseif ($r[0] === 'guncel') $guncel++;
        else $s[] = array($r[0], $r[1]);
    }
    if (hlk_wpml()) do_action('wpml_switch_language', null);
    hlk_onbellek_temizle();
    array_unshift($s, array('tamam', strtoupper($dil) . ": $yeni sayfa oluşturuldu, $guncel sayfa güncellendi (" . count($liste) . ' sayfa: 6 ürün sayfası, blog ve ' . (count($liste) - 7) . ' yazı).'));
    return $s;
}

function hlk_sayfa_kur($x) {
    $html = hlk_html($x);
    if ($html === '') return array('hata', $x['adres'] . ': dosya okunamadı (' . $x['dosya'] . ').');
    $parent = 0;
    if ($x['ebeveyn'] !== '') {
        $parent = hlk_bul($x['ebeveyn'], $x['dil']);
        if (!$parent) return array('hata', $x['adres'] . ': üst sayfa (blog) kurulamadığı için atlandı.');
    }
    $id = hlk_bul($x['grup'], $x['dil']);
    $mevcut = (bool) $id;
    if (!$id) {
        $c = hlk_cakisma($x['slug'], $parent, $x['dil']);
        if ($c) return array('uyari', $x['adres'] . ": bu adreste sitede zaten bir sayfa var (#$c, \"" . get_the_title($c) . '"). Dokunulmadı. O sayfayı silin ya da adresini değiştirin, sonra bu dili yeniden kurun.');
    }
    $arr = array('post_type' => 'page', 'post_status' => 'publish', 'post_title' => $x['baslik'], 'post_name' => $x['slug'],
        'post_parent' => $parent, 'post_content' => "<!-- wp:html -->\n" . $html . "\n<!-- /wp:html -->",
        'comment_status' => 'closed', 'ping_status' => 'closed', 'menu_order' => 0);
    if ($mevcut) $arr['ID'] = $id;
    $r = $mevcut ? wp_update_post(wp_slash($arr), true) : wp_insert_post(wp_slash($arr), true);
    if (is_wp_error($r) || !$r) return array('hata', $x['adres'] . ': kaydedilemedi (' . (is_wp_error($r) ? $r->get_error_message() : '?') . ').');
    $id = (int) $r;
    update_post_meta($id, '_hlk_grup', $x['grup']);
    update_post_meta($id, '_hlk_dil', $x['dil']);
    update_post_meta($id, '_hlk_surum', HLK_SURUM);
    hlk_dil_ata($id, $x['dil'], $x['grup']);
    // dil atandıktan sonra adres yeniden (WPML aynı adresi başka dilde serbest bırakır)
    wp_update_post(wp_slash(array('ID' => $id, 'post_name' => $x['slug'], 'post_parent' => $parent)));
    hlk_icerik_yaz($id, $html);
    hlk_yoast_yaz($id, $x);
    hlk_yoast_yenile($id);
    $ad = get_post_field('post_name', $id);
    if ($ad !== $x['slug']) return array('uyari', $x['adres'] . ": sayfa kuruldu ama adresi \"$ad\" oldu (aynı adlı başka bir sayfa/yazı/çöp kutusu kaydı var). O kaydı kaldırıp bu dili yeniden kurun.");
    return array($mevcut ? 'guncel' : 'yeni', '');
}

// Adım 3: bir dilin ana sayfası (eskisi yedeklenir; "Geri al" ile döner)
function hlk_ana_kur($dil) {
    $x = null;
    foreach (hlk_sayfalar() as $y) if ($y['tur'] === 'ana' && $y['dil'] === $dil) $x = $y;
    if (!$x) return array(array('hata', "$dil: ana sayfa dosyası yok."));
    $on = (int) get_option('page_on_front');
    if (get_option('show_on_front') !== 'page' || !$on) return array(array('hata', 'Ayarlar → Okuma: "Ana sayfa görünümü" statik bir sayfa değil. Ana sayfa kurulamadı.'));
    if (hlk_wpml() && !in_array($dil, hlk_etkin_diller_taze(), true)) return array(array('hata', strtoupper($dil) . ': WPML\'de bu dil etkin değil.'));
    if (!hlk_wpml() && $dil !== 'tr') return array(array('hata', 'WPML yok: yalnızca Türkçe kurulabilir.'));
    $html = hlk_html($x);
    hlk_kses_kapat();
    $id = hlk_ana_sayfa_id($dil);
    $s = array();
    if (!$id) {
        $r = wp_insert_post(wp_slash(array('post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'HijyenLab',
            'post_name' => 'hijyenlab-' . $dil, 'post_content' => "<!-- wp:html -->\n" . $html . "\n<!-- /wp:html -->")), true);
        if (is_wp_error($r)) return array(array('hata', strtoupper($dil) . ': ana sayfa oluşturulamadı.'));
        $id = (int) $r;
        update_post_meta($id, '_hlk_yeni_ana', 1);
        $trid = apply_filters('wpml_element_trid', null, $on, 'post_page');
        hlk_dil_ata($id, $dil, 'ana', $trid);
        $s[] = array('tamam', strtoupper($dil) . ': bu dilde ana sayfa yoktu; Türkçe ana sayfanın çevirisi olarak oluşturuldu.');
    } else {
        if (!metadata_exists('post', $id, '_hlk_yedek')) {
            $p = get_post($id);
            $yedek = array('post_content' => $p->post_content, 'meta' => array());
            foreach (array('_elementor_data', '_elementor_edit_mode', '_elementor_template_type', '_elementor_version', '_elementor_page_settings',
                         '_wp_page_template', '_yoast_wpseo_title', '_yoast_wpseo_metadesc', '_yoast_wpseo_opengraph-title',
                         '_yoast_wpseo_opengraph-description', '_yoast_wpseo_opengraph-image', '_yoast_wpseo_twitter-image', '_yoast_wpseo_canonical') as $k) {
                if (metadata_exists('post', $id, $k)) $yedek['meta'][$k] = get_post_meta($id, $k, true);
            }
            update_post_meta($id, '_hlk_yedek', wp_slash($yedek));
        }
        wp_update_post(wp_slash(array('ID' => $id, 'post_content' => "<!-- wp:html -->\n" . $html . "\n<!-- /wp:html -->")));
    }
    update_post_meta($id, '_hlk_ana', $dil);
    hlk_icerik_yaz($id, $html);
    hlk_yoast_yaz($id, $x);
    hlk_yoast_yenile($id);
    hlk_onbellek_temizle();
    if (!get_post_meta($id, '_hlk_yeni_ana', true)) array_unshift($s, array('tamam', strtoupper($dil) . ' ana sayfası yeni tasarımla değiştirildi (eskisi yedeklendi). Google başlığı, açıklama ve paylaşım görseli girildi.'));
    return $s;
}

// Adım 4: kontrol (sayfaları gerçekten açar)
function hlk_kontrol_listesi($dil) {
    $l = array();
    foreach (hlk_sayfalar() as $x) {
        if ($x['dil'] !== $dil) continue;
        $id = $x['tur'] === 'ana' ? hlk_ana_sayfa_id($dil) : hlk_bul($x['grup'], $dil);
        if ($x['tur'] === 'ana' && $id && !get_post_meta($id, '_hlk_ana', true)) $id = 0;
        $l[] = array('id' => $id, 'adres' => $x['adres'], 'grup' => $x['grup']);
    }
    return $l;
}

function hlk_kontrol($dil, $bas, $adet) {
    $s = array();
    $liste = array_slice(hlk_kontrol_listesi($dil), $bas, $adet);
    hlk_kses_kapat();
    foreach ($liste as $k) {
        $x = null;
        foreach (hlk_sayfalar() as $y) if ($y['dil'] === $dil && $y['grup'] === $k['grup']) $x = $y;
        if (!$k['id']) { $s[] = array($x['tur'] === 'ana' ? 'uyari' : 'hata', $k['adres'] . ': henüz kurulmadı.'); continue; }
        // içerik bozulduysa (ör. WPML alan kopyalama) onar
        $html = hlk_html($x);
        if (!hlk_icerik_dogru_mu($k['id'], $html)) { hlk_icerik_yaz($k['id'], $html); $s[] = array('tamam', $k['adres'] . ': içerik farklıydı, yeniden yazıldı.'); }
        $url = get_permalink($k['id']);
        $beklenen = home_url($k['adres']);
        if (untrailingslashit($url) !== untrailingslashit($beklenen)) $s[] = array('uyari', $k['adres'] . ": WordPress adresi farklı: $url");
        $r = wp_remote_get(add_query_arg('hlk', time(), $url), array('timeout' => 20, 'sslverify' => false, 'redirection' => 3));
        if (is_wp_error($r)) { $s[] = array('uyari', $k['adres'] . ': sunucu kendi sayfasını açamadı (' . $r->get_error_message() . '). Tarayıcıda elle bakın.'); continue; }
        $kod = wp_remote_retrieve_response_code($r);
        $b = wp_remote_retrieve_body($r);
        $sorun = array();
        if ($kod !== 200) $sorun[] = "HTTP $kod";
        if (strpos($b, 'hl-') === false) $sorun[] = 'yeni tasarım görünmüyor';
        if (preg_match('#<title>([^<]*)</title>#i', $b, $m) && trim(html_entity_decode($m[1], ENT_QUOTES, 'UTF-8')) !== $x['seo_baslik']) $sorun[] = 'Google başlığı farklı: "' . trim(html_entity_decode($m[1])) . '"';
        if (preg_match('#<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']+)#i', $b, $m) && untrailingslashit(strtok($m[1], '?')) !== untrailingslashit($beklenen)) $sorun[] = 'canonical yanlış: ' . $m[1];
        if (preg_match_all('#gtag/js\?id=G-YTYTTW115Q#', $b) > 1) $sorun[] = 'Google Analytics iki kez yükleniyor';
        if (preg_match('#maximum-scale=1|user-scalable=(no|0)#i', $b)) $sorun[] = 'telefonda yakınlaştırma kapalı';
        if (stripos($b, 'KARGO ÜCRETSİZ') !== false) $sorun[] = 'eski "KARGO ÜCRETSİZ" yazısı duruyor';
        $s[] = $sorun ? array('uyari', $k['adres'] . ': ' . implode('; ', $sorun)) : array('tamam', $k['adres'] . ' açılıyor, başlık ve canonical doğru.');
    }
    return $s;
}

// Geri al: eklentinin kurduğu sayfalar çöp kutusuna, ana sayfalar eski hâline
function hlk_geri_al() {
    $s = array();
    hlk_kses_kapat();
    $q = get_posts(array('post_type' => 'page', 'post_status' => 'any', 'posts_per_page' => -1, 'fields' => 'ids', 'suppress_filters' => true,
        'meta_query' => array('relation' => 'OR', array('key' => '_hlk_grup', 'compare' => 'EXISTS'), array('key' => '_hlk_yeni_ana', 'compare' => 'EXISTS'))));
    foreach ($q as $id) wp_trash_post($id);
    if ($q) $s[] = array('tamam', count($q) . ' sayfa çöp kutusuna taşındı.');
    $q = get_posts(array('post_type' => 'page', 'post_status' => 'any', 'posts_per_page' => -1, 'fields' => 'ids', 'suppress_filters' => true, 'meta_key' => '_hlk_yedek'));
    foreach ($q as $id) {
        $y = get_post_meta($id, '_hlk_yedek', true);
        if (!is_array($y)) continue;
        wp_update_post(wp_slash(array('ID' => $id, 'post_content' => $y['post_content'])));
        foreach (array('_elementor_data', '_elementor_edit_mode', '_elementor_template_type', '_elementor_version', '_elementor_page_settings', '_wp_page_template',
                     '_yoast_wpseo_title', '_yoast_wpseo_metadesc', '_yoast_wpseo_opengraph-title', '_yoast_wpseo_opengraph-description',
                     '_yoast_wpseo_opengraph-image', '_yoast_wpseo_twitter-image', '_hlk_ozet') as $k) delete_post_meta($id, $k);
        foreach ($y['meta'] as $k => $v) update_post_meta($id, $k, wp_slash($v));
        delete_post_meta($id, '_hlk_yedek'); delete_post_meta($id, '_hlk_ana');
        hlk_yoast_yenile($id);
        $s[] = array('tamam', 'Ana sayfa #' . $id . ' (' . strtoupper(hlk_dil_kodu($id)) . ') eski hâline döndü.');
    }
    foreach (array('baslik_kodu', 'site_duzeltmeleri', 'form', 'impressum') as $k) hlk_ayar_yaz($k, false);
    $s[] = array('tamam', 'Başlık kodu ve site düzeltmeleri kapatıldı. Kapatılan eklentileri (Joinchat, çerez eklentisi) isterseniz Eklentiler sayfasından yeniden açın.');
    hlk_onbellek_temizle();
    return $s;
}


/* =====================================================================
 * 4. DURUM (kurulumdan önce ne eksik?)
 * ===================================================================== */

function hlk_durum() {
    global $wp_version;
    $s = array();
    $s[] = array(version_compare(PHP_VERSION, '7.4', '>=') ? 'tamam' : 'hata', 'PHP ' . PHP_VERSION);
    $s[] = array(defined('ELEMENTOR_VERSION') ? 'tamam' : 'hata', defined('ELEMENTOR_VERSION') ? 'Elementor ' . ELEMENTOR_VERSION : 'Elementor etkin değil (gerekli).');
    $s[] = array(defined('WPSEO_VERSION') ? 'tamam' : 'uyari', defined('WPSEO_VERSION') ? 'Yoast SEO ' . WPSEO_VERSION : 'Yoast SEO etkin değil: Google başlıkları girilemez.');
    if (hlk_wpml()) {
        $etkin = hlk_etkin_diller_taze();
        $eksik = array_diff(explode(',', HLK_DILLER), $etkin);
        $s[] = array('tamam', 'WPML ' . ICL_SITEPRESS_VERSION . ' · varsayılan dil: ' . hlk_varsayilan_dil() . ' · etkin: ' . implode(', ', $etkin));
        if (hlk_varsayilan_dil() !== 'tr') $s[] = array('uyari', 'WPML varsayılan dili Türkçe değil (' . hlk_varsayilan_dil() . ').');
        if ($eksik) $s[] = array('uyari', 'Henüz etkin olmayan diller: ' . implode(', ', $eksik) . ' ("1. Hazırlık" eklemeyi dener).');
        if (function_exists('icl_get_setting') && (int) icl_get_setting('language_negotiation_type') !== 1) $s[] = array('uyari', 'WPML dil adresi biçimi "dizin" (/en/) değil: adresler farklı olur.');
    } else {
        $s[] = array('uyari', 'WPML etkin değil: yalnızca Türkçe kurulabilir.');
    }
    $s[] = array(get_option('permalink_structure') ? 'tamam' : 'hata', get_option('permalink_structure') ? 'Kalıcı bağlantılar açık.' : 'Ayarlar → Kalıcı bağlantılar: "Yazı adı" seçin (şu an "Düz").');
    $s[] = array(get_option('show_on_front') === 'page' && get_option('page_on_front') ? 'tamam' : 'hata', 'Ana sayfa: ' . (get_option('page_on_front') ? '#' . get_option('page_on_front') . ' "' . get_the_title(get_option('page_on_front')) . '"' : 'statik sayfa seçili değil'));
    $up = WP_CONTENT_DIR . '/uploads';
    $s[] = array(wp_is_writable($up) ? 'tamam' : 'hata', wp_is_writable($up) ? 'Görsel klasörü yazılabilir.' : "$up yazılabilir değil (görseller kopyalanamaz).");
    $t = wp_get_theme();
    $s[] = array('bilgi', 'Tema: ' . $t->get('Name') . ' ' . $t->get('Version'));
    foreach (array(array('revslider/', 'Slider Revolution: yeni ana sayfalar kullanmıyor. Başka sayfada kullanılmıyorsa sonra kapatılabilir.'),
                   array('wpcode', 'WPCode: eski HijyenLab kodu varsa Hazırlık kapatır.'),
                   array('wp-fastest-cache/', 'WP Fastest Cache: her adımdan sonra önbellek kendiliğinden temizlenir.')) as $e) {
        foreach (hlk_eklenti_bul(array($e[0])) as $f => $ad) if (is_plugin_active($f)) $s[] = array('bilgi', $e[1]);
    }
    $wpfc = json_decode((string) get_option('WpFastestCache'), true);
    if (is_array($wpfc) && (!empty($wpfc['wpFastestCacheCombineJs']) || !empty($wpfc['wpFastestCacheCombineJsPowerFul']) || !empty($wpfc['wpFastestCacheRenderBlocking']))) {
        $s[] = array('uyari', 'WP Fastest Cache\'te "JS birleştir / Render Blocking JS" açık: sayfalardaki küçük kodlar bozulabilir. Kapatın (Kontrol adımı da bakar).');
    }
    if (is_file(ABSPATH . 'robots.txt')) $s[] = array('bilgi', 'Sunucuda robots.txt dosyası var; Hazırlık düzeltir (yedeğini alır).');
    return $s;
}


/* =====================================================================
 * 5. YÖNETİM SAYFASI (Araçlar → HijyenLab Kurulum)
 * ===================================================================== */

add_action('admin_menu', function () {
    add_management_page('HijyenLab Kurulum', 'HijyenLab Kurulum', 'manage_options', 'hijyenlab-kurulum', 'hlk_sayfa');
});

add_action('wp_ajax_hlk_islem', function () {
    if (!current_user_can('manage_options') || !check_ajax_referer('hlk', 'n', false)) wp_send_json_error('yetki', 403);
    @set_time_limit(300);
    $adim = isset($_POST['adim']) ? sanitize_key($_POST['adim']) : '';
    $dil = isset($_POST['dil']) ? sanitize_key($_POST['dil']) : '';
    if ($dil && !in_array($dil, explode(',', HLK_DILLER), true)) wp_send_json_error('dil');
    try {
        switch ($adim) {
            case 'hazirlik': $r = hlk_hazirlik(); break;
            case 'sayfalar': $r = hlk_sayfalar_kur($dil); break;
            case 'ana': $r = hlk_ana_kur($dil); break;
            case 'kontrol_say': wp_send_json_success(array('adet' => count(hlk_kontrol_listesi($dil))));
            case 'kontrol': $r = hlk_kontrol($dil, (int) $_POST['bas'], 4); break;
            case 'geri_al': $r = hlk_geri_al(); break;
            default: wp_send_json_error('adim');
        }
    } catch (\Throwable $e) {
        $r = array(array('hata', 'Beklenmeyen hata: ' . $e->getMessage() . ' (' . basename($e->getFile()) . ':' . $e->getLine() . ')'));
    }
    wp_send_json_success(array('satirlar' => $r));
});

function hlk_durum_tablosu() {
    $diller = explode(',', HLK_DILLER);
    $o = '<table class="widefat striped" style="max-width:900px"><thead><tr><th>Dil</th><th>Ürün sayfaları</th><th>Blog + yazılar</th><th>Ana sayfa</th><th></th></tr></thead><tbody>';
    foreach ($diller as $d) {
        $u = 0; $b = 0; $bt = 0;
        foreach (hlk_sayfalar() as $x) {
            if ($x['dil'] !== $d || $x['tur'] === 'ana') continue;
            if ($x['tur'] !== 'urun') $bt++;
            if (hlk_bul($x['grup'], $d)) { if ($x['tur'] === 'urun') $u++; else $b++; }
        }
        $aid = hlk_ana_sayfa_id($d);
        $ana = $aid && get_post_meta($aid, '_hlk_ana', true) ? '✅ yeni' : ($aid ? 'eski' : '—');
        $o .= '<tr><td><b>' . strtoupper($d) . '</b></td><td>' . ($u === 6 ? '✅ ' : '') . "$u / 6</td><td>" . ($b === $bt ? '✅ ' : '') . "$b / $bt</td><td>$ana</td>"
            . '<td><button class="button hlk-tek" data-dil="' . $d . '" data-adim="sayfalar">Sayfaları kur</button> '
            . '<button class="button hlk-tek" data-dil="' . $d . '" data-adim="ana">Ana sayfayı değiştir</button> '
            . '<button class="button hlk-tek" data-dil="' . $d . '" data-adim="kontrol">Kontrol</button></td></tr>';
    }
    return $o . '</tbody></table>';
}

function hlk_sayfa() {
    $ikon = array('tamam' => '✅', 'uyari' => '⚠️', 'hata' => '❌', 'bilgi' => 'ℹ️');
    echo '<div class="wrap"><h1>HijyenLab Kurulum <small style="font-size:13px;color:#666">sürüm ' . HLK_SURUM . ' · ' . count(hlk_sayfalar()) . ' sayfa</small></h1>';
    echo '<p style="max-width:900px">Bu eklenti yeni HijyenLab sitesini kurar: 11 dilde ürün sayfaları, blog ve yazılar, ana sayfalar; Google başlıkları (Yoast), dil bağlantıları (WPML), görseller, çerez izni ve Google Analytics. '
        . 'Aynı düğmeye ikinci kez basmak bir şeyi çoğaltmaz, yalnızca günceller. <b>Başlamadan önce sitenin tam yedeğini alın.</b></p>';
    echo '<h2>Ön kontrol</h2><ul style="max-width:900px">';
    foreach (hlk_durum() as $d) echo '<li>' . $ikon[$d[0]] . ' ' . esc_html($d[1]) . '</li>';
    echo '</ul>';
    echo '<h2>Tek düğme</h2><p><button id="hlk-hepsi" class="button button-primary button-hero">Hepsini kur (yaklaşık 10–20 dakika)</button></p>';
    echo '<p style="max-width:900px;color:#555">Sırası: 1) Hazırlık → 2) her dilde ürün sayfaları ve blog → 3) her dilde ana sayfa → 4) her sayfanın açılıp açılmadığının kontrolü. Sekmeyi kapatmayın; bitince aşağıda özet çıkar. '
        . 'Yarıda kalırsa düğmeye yeniden basın; kurulmuş olanlar yalnızca güncellenir.</p>';
    echo '<h2>Dil dil</h2><p><button class="button hlk-tek" data-adim="hazirlik">1. Hazırlık (bütün site)</button></p><div id="hlk-tablo">' . hlk_durum_tablosu() . '</div>';
    echo '<h2>Sonuç</h2><div id="hlk-ozet" style="max-width:900px;font-size:14px;margin-bottom:8px"></div><div id="hlk-log" style="max-width:900px;max-height:520px;overflow:auto;background:#fff;border:1px solid #ccd0d4;padding:10px;font:13px/1.6 monospace;white-space:pre-wrap">Henüz bir şey yapılmadı.</div>';
    echo '<h2 style="margin-top:32px">Geri al</h2><p><button id="hlk-geri" class="button">Her şeyi geri al</button> <span style="color:#666">Eklentinin kurduğu sayfalar çöp kutusuna gider, ana sayfalar eski hâline döner.</span></p></div>';
    $diller = wp_json_encode(explode(',', HLK_DILLER));
    $n = wp_create_nonce('hlk');
    $ik = wp_json_encode($ikon);
    echo <<<JS
<script>
(function(){
var D=$diller, N='$n', IK=$ik, log=document.getElementById('hlk-log'), ozet=document.getElementById('hlk-ozet'), say={tamam:0,uyari:0,hata:0,bilgi:0}, mesgul=false;
function yaz(t){ if(log.textContent==='Henüz bir şey yapılmadı.')log.textContent=''; log.textContent+=t+'\\n'; log.scrollTop=log.scrollHeight; }
function ist(adim,dil,bas){ var f=new FormData(); f.append('action','hlk_islem'); f.append('n',N); f.append('adim',adim); if(dil)f.append('dil',dil); if(bas!=null)f.append('bas',bas);
  return fetch(ajaxurl,{method:'POST',body:f,credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){ var j; try{j=JSON.parse(t);}catch(e){ return {success:false,data:'Sunucu yanıtı okunamadı (zaman aşımı ya da PHP hatası): '+t.replace(/<[^>]+>/g,' ').slice(0,300)}; } return j; }); }
function isle(j,etiket){ if(!j.success){ say.hata++; yaz('❌ '+etiket+': '+(j.data||'hata')); return; } (j.data.satirlar||[]).forEach(function(s){ say[s[0]]=(say[s[0]]||0)+1; yaz(IK[s[0]]+' '+s[1]); }); }
async function kontrol(dil){ var j=await ist('kontrol_say',dil); if(!j.success){isle(j,dil);return;} for(var b=0;b<j.data.adet;b+=4){ isle(await ist('kontrol',dil,b),dil+' kontrol'); } }
async function calis(adim,dil){ yaz('— '+(dil?dil.toUpperCase()+' · ':'')+adim+' …'); if(adim==='kontrol') return kontrol(dil); isle(await ist(adim,dil),adim); }
function bitti(){ ozet.innerHTML='<b>Bitti.</b> ✅ '+say.tamam+' · ⚠️ '+say.uyari+' · ❌ '+say.hata+(say.hata||say.uyari?' — ⚠️ ve ❌ satırlarını okuyun; çoğu ne yapılacağını söyler.':' — sorun yok.'); mesgul=false; fetch(location.href,{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){ var m=t.match(/<div id="hlk-tablo">([\\s\\S]*?)<\\/div>/); if(m){ document.getElementById('hlk-tablo').innerHTML=m[1]; bagla(); } }); }
function basla(){ if(mesgul)return false; mesgul=true; say={tamam:0,uyari:0,hata:0,bilgi:0}; ozet.textContent='Çalışıyor… sekmeyi kapatmayın.'; return true; }
document.getElementById('hlk-hepsi').onclick=async function(){ if(!basla())return; await calis('hazirlik'); for(var i=0;i<D.length;i++) await calis('sayfalar',D[i]); for(i=0;i<D.length;i++) await calis('ana',D[i]); for(i=0;i<D.length;i++) await calis('kontrol',D[i]); bitti(); };
function bagla(){ document.querySelectorAll('.hlk-tek').forEach(function(b){ b.onclick=async function(){ if(b.dataset.adim==='ana' && !confirm(b.dataset.dil.toUpperCase()+' ana sayfası yeni tasarımla değiştirilsin mi? (Eskisi yedeklenir.)'))return; if(!basla())return; await calis(b.dataset.adim,b.dataset.dil); bitti(); }; }); }
bagla();
document.getElementById('hlk-geri').onclick=async function(){ if(!confirm('Eklentinin kurduğu bütün sayfalar çöp kutusuna taşınsın ve ana sayfalar eski hâline dönsün mü?'))return; if(!basla())return; await calis('geri_al'); bitti(); };
})();
</script>
JS;
}

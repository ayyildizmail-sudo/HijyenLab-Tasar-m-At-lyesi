<?php
/**
 * Plugin Name:       HijyenLab Kurulum
 * Description:       HijyenLab yeni sitesini (11 dil: ana sayfalar, 6 ürün sayfası, blog) tek düğmeyle kurar; Yoast, WPML, görseller, başlık kodu ve site ayarlarını yapar. "Her şeyi geri al" değiştirdiği ayarları da geri yükler. Araçlar → HijyenLab Kurulum.
 * Version:           1.3.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            HijyenLab
 * Text Domain:       hijyenlab-kurulum
 */

defined('ABSPATH') || exit;

define('HLK_SURUM', '1.3.0');
define('HLK_PAKET', ''); // eklenti_paketle.py paketleme günü yazar (ör. 21.12.2026)
define('HLK_DIR', plugin_dir_path(__FILE__));
define('HLK_VERI', HLK_DIR . 'veri/');
define('HLK_DILLER', 'tr,en,de,fr,es,ru,ro,ar,el,bg,it');
define('HLK_TEL', '+905425699869');
define('HLK_PARCA', 7); // bir istekte kurulan sayfa sayısı (zaman aşımına karşı küçük tutulur)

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

// 25.12.2026 (madde 10): şirket bilgisi (schema.org) sayfanın ilk HTML'inde hazır gelir. Başlık kodundaki betik
// data-hl etiketini görünce ikinci kez eklemez. Kaynak: veri/kurum.json (araclar/kurum_bilgisi.py üretir).
function hlk_kurum() {
    static $k = null;
    if ($k !== null) return $k;
    $k = array();
    $f = HLK_VERI . 'kurum.json';
    if (!hlk_ayar('baslik_kodu') || !is_readable($f)) return $k;
    $d = json_decode((string) file_get_contents($f), true);
    if (!is_array($d) || empty($d['tr'])) return $k;
    $dil = hlk_dil();
    return $k = isset($d[$dil]) ? $d[$dil] : $d['tr'];
}
add_action('wp_head', function () {
    $k = hlk_kurum();
    if (!$k) return;
    // Ürün listesi yalnız ana sayfada; ürün sayfalarının kendi ürün kaydı var
    if (!is_front_page()) unset($k[0]['hasOfferCatalog']);
    $cikti = array($k[0]);
    // Site adı kaydı yalnız ana sayfada; Yoast etkinse onu zaten Yoast yazar
    if (!defined('WPSEO_VERSION') && is_front_page() && isset($k[1])) $cikti[] = $k[1];
    echo "\n" . '<script type="application/ld+json" data-hl="1">' . wp_json_encode($cikti, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG) . "</script>\n";
}, 0);
// Yoast'un kendi kuruluş kaydı çıkarılır, ona yapılan atıflar bizim kayda bağlanır (tek şirket kaydı kalır)
add_filter('wpseo_schema_graph', function ($g) {
    $k = hlk_kurum();
    if (!$k || !is_array($g)) return $g;
    $eski = array(); $yeni = array();
    foreach ($g as $p) {
        $tip = isset($p['@type']) ? (array) $p['@type'] : array();
        if (in_array('Organization', $tip, true) && !in_array('Person', $tip, true)) {
            if (!empty($p['@id'])) $eski[$p['@id']] = $k[0]['@id'];
            continue;
        }
        $yeni[] = $p;
    }
    array_walk_recursive($yeni, function (&$v, $a) use ($eski) {
        if ($a === '@id' && is_string($v) && isset($eski[$v])) $v = $eski[$v];
    });
    // 27.12.2026: site adı kaydı her dilde kendi tanıtımını ve şirket bağını taşısın (Yoast'ta slogan tek dilde, sahip boş)
    if (isset($k[1])) foreach ($yeni as $i => $p) {
        if (!in_array('WebSite', isset($p['@type']) ? (array) $p['@type'] : array(), true)) continue;
        foreach (array('name', 'alternateName', 'description', 'publisher') as $a) if (!empty($k[1][$a])) $yeni[$i][$a] = $k[1][$a];
    }
    return $yeni;
}, 99);

// 25.12.2026: Google'ın arama sonucunda göstereceği kare sayfa görseli (1200×1200). Paylaşım kartı (og:image) değişmez.
function hlk_kare($id = 0) {
    if (!$id) $id = is_singular('page') ? get_queried_object_id() : 0;
    $v = $id ? (string) get_post_meta($id, '_hlk_kare', true) : '';
    return $v === '' ? '' : content_url('uploads/hijyenlab-site/' . $v);
}
function hlk_kare_kaydi($u) {
    return array('@type' => 'ImageObject', '@id' => get_permalink() . '#primaryimage', 'url' => $u, 'contentUrl' => $u, 'width' => 1200, 'height' => 1200);
}
add_filter('wpseo_schema_graph', function ($g) {
    $u = hlk_kare();
    if (!$u || !is_array($g)) return $g;
    $r = hlk_kare_kaydi($u); $var = false; $yeni = array();
    foreach ($g as $p) {
        if (isset($p['@id']) && $p['@id'] === $r['@id']) continue; // Yoast'un kendi ana görsel kaydı
        if (array_intersect(array('WebPage', 'CollectionPage', 'FAQPage', 'ItemPage'), isset($p['@type']) ? (array) $p['@type'] : array())) {
            $p['primaryImageOfPage'] = array('@id' => $r['@id']);
            $p['image'] = array('@id' => $r['@id']);
            $p['thumbnailUrl'] = $u;
            $var = true;
        }
        $yeni[] = $p;
    }
    if ($var) $yeni[] = $r;
    return $var ? $yeni : $g;
}, 100);
add_action('wp_head', function () { // Yoast yoksa
    if (defined('WPSEO_VERSION') || !($u = hlk_kare())) return;
    echo '<script type="application/ld+json">' . wp_json_encode(array('@context' => 'https://schema.org', '@type' => 'WebPage', '@id' => get_permalink(), 'url' => get_permalink(),
        'primaryImageOfPage' => hlk_kare_kaydi($u), 'thumbnailUrl' => $u), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG) . "</script>\n";
}, 3);

// 27.12.2026: sayfada kendi kırıntı yolu kaydımız varsa Yoast'unki çıkarılır (aynı bilgi iki kez ve farklı yazılmasın)
add_filter('wpseo_schema_graph', function ($g) {
    if (!is_array($g) || !is_singular('page')) return $g;
    $id = get_queried_object_id();
    if (!metadata_exists('post', $id, '_hlk_grup') || strpos((string) get_post_field('post_content', $id, 'raw'), 'BreadcrumbList') === false) return $g;
    $yeni = array();
    foreach ($g as $p) {
        if (in_array('BreadcrumbList', isset($p['@type']) ? (array) $p['@type'] : array(), true)) continue;
        unset($p['breadcrumb']);
        $yeni[] = $p;
    }
    return $yeni;
}, 101);

// Tek başlık kodu (WPCode yerine): çerez izni, Google Analytics, şirket bilgisi
add_action('wp_head', function () {
    if (!hlk_ayar('baslik_kodu')) return;
    $f = HLK_VERI . 'hijyenlab-baslik-kodu.html';
    if (is_readable($f)) echo "\n" . file_get_contents($f) . "\n";
    // 15.12.2026: sayfanın dilinde gereken yazı tipi dosyaları önceden yüklenir (yazı geç gelip satırlar kaymaz)
    $on = array('tr' => array('blinker-400-latin-ext', 'blinker-700-latin-ext'), 'ro' => array('blinker-400-latin-ext', 'blinker-700-latin-ext'),
        'ru' => array('commissioner-cyrillic'), 'bg' => array('commissioner-cyrillic'), 'el' => array('commissioner-greek'), 'ar' => array('noto-sans-arabic-400'));
    $d = hlk_dil();
    if (isset($on[$d])) foreach ($on[$d] as $y) echo '<link rel="preload" as="font" type="font/woff2" href="/wp-content/uploads/hijyenlab-site/' . $y . '.woff2" crossorigin>' . "\n";
}, 1);

// 27.12.2026: paylaşım kartının ölçüsü ve türü de yazılır (ilk paylaşımda görsel boş çıkmasın). Yalnız bizim 1200×630 JPEG kartlarımız.
function hlk_kart_mi($u) { return is_string($u) && (bool) preg_match('~/hijyenlab-[a-z-]+/[^?]*paylasim[^/?]*\.jpg(\?|$)~', $u); }
foreach (array('width' => 1200, 'height' => 630, 'type' => 'image/jpeg') as $hlk_ad => $hlk_deger) {
    add_filter('wpseo_opengraph_image_' . $hlk_ad, function ($v) use ($hlk_deger) {
        return is_singular('page') && hlk_kart_mi(get_post_meta(get_queried_object_id(), '_yoast_wpseo_opengraph-image', true)) ? $hlk_deger : $v;
    });
}

// 09.12.2026: Yoast SEO etkin değilse sayfa başlığı, açıklama ve paylaşım kartı eklentiden yazılır (elle giriş gerekmez)
function hlk_seo_yedek() {
    if (defined('WPSEO_VERSION') || !is_singular('page')) return null;
    $v = get_post_meta(get_queried_object_id(), '_hlk_seo', true);
    return (is_array($v) && !empty($v['t'])) ? $v : null;
}
add_filter('pre_get_document_title', function ($t) { $v = hlk_seo_yedek(); return $v ? $v['t'] : $t; }, 99);
add_action('wp_head', function () {
    $v = hlk_seo_yedek();
    if (!$v) return;
    echo '<meta name="description" content="' . esc_attr($v['d']) . "\">\n";
    echo '<meta property="og:type" content="website"><meta property="og:title" content="' . esc_attr($v['t']) . '"><meta property="og:description" content="' . esc_attr($v['d']) . '"><meta property="og:url" content="' . esc_url(get_permalink()) . "\">\n";
    if (!empty($v['i'])) echo '<meta property="og:image" content="' . esc_url($v['i']) . '">' . (hlk_kart_mi($v['i']) ? '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg">' : '') . '<meta name="twitter:card" content="summary_large_image">' . "\n";
}, 2);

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
    return hlk_alt_yazi($h);
}

// 02.01.2027: The7 alt bilgisindeki yazı ("HijyenLab © 2022") yerine o dilde adres, telefon, e-posta ve güncel yıl
function hlk_alt_yazi($h) {
    $metin = array(
        'tr' => array('Şişli / İstanbul', 'Tüm hakları saklıdır.'),
        'en' => array('Şişli, Istanbul, Türkiye', 'All rights reserved.'),
        'de' => array('Şişli, Istanbul, Türkei', 'Alle Rechte vorbehalten.'),
        'fr' => array('Şişli, Istanbul, Turquie', 'Tous droits réservés.'),
        'es' => array('Şişli, Estambul, Turquía', 'Todos los derechos reservados.'),
        'it' => array('Şişli, Istanbul, Turchia', 'Tutti i diritti riservati.'),
        'ru' => array('Şişli, Стамбул, Турция', 'Все права защищены.'),
        'ro' => array('Şişli, Istanbul, Turcia', 'Toate drepturile rezervate.'),
        'el' => array('Şişli, Ιστανμπούλ, Τουρκία', 'Με την επιφύλαξη παντός δικαιώματος.'),
        'bg' => array('Şişli, Истанбул, Турция', 'Всички права запазени.'),
        'ar' => array('شيشلي، إسطنبول، تركيا', 'جميع الحقوق محفوظة.'),
    );
    $d = hlk_dil();
    $bas = strpos($h, 'id="bottom-bar"');
    if ($bas === false || !isset($metin[$d])) return $h;
    $tel = $d === 'tr' ? '0542 569 98 69' : '+90 542 569 98 69';
    $yazi = '<p>Esentepe Mah. Talatpaşa Cad. No:5/6' . ($d === 'ar' ? '، ' : ', ') . '34394 ' . $metin[$d][0]
        . '<br><a href="tel:' . HLK_TEL . '" dir="ltr" style="display:inline-block;white-space:nowrap">' . $tel . '</a> · <a href="mailto:info@hijyenlab.com">info@hijyenlab.com</a>'
        . '<br>HijyenLab © ' . wp_date('Y') . ' · ' . $metin[$d][1] . '</p>';
    $son = preg_replace_callback('#(<div class="bottom-text-block">).*?(</div>)#s', function ($m) use ($yazi) {
        return $m[1] . $yazi . $m[2];
    }, substr($h, $bas), 1);
    return is_string($son) ? substr($h, 0, $bas) . $son : $h;
}

add_action('wp_head', function () {
    if (!hlk_ayar('site_duzeltmeleri')) return;
    echo "<style id=\"hlk-tema\">#load,a.scroll-top{display:none!important}</style>\n";
}, 99);

// 15.12.2026 (12. madde): ısıtıcı sayfasının eski adresleri yeni adrese kalıcı (301) gider
add_action('template_redirect', function () {
    if (!is_404() || empty($_SERVER['REQUEST_URI'])) return;
    $hlk_eski_adres = array('/en/towel-warmer/' => '/en/hot-towel-warmer/', '/ar/towel-warmer/' => '/ar/hot-towel-warmer/',
        '/de/handtuchwaermer/' => '/de/heisstuchwaermer/', '/fr/chauffe-serviettes/' => '/fr/rechauffeur-serviettes-chaudes/',
        '/it/scaldasalviette/' => '/it/scalda-salviette-calde/',
        // eski sitenin site haritasındaki dil ana sayfaları
        '/en/hijyenlab-wet-roll-towel-hot-towel/' => '/en/', '/de/hijyenlab-wet-roll-towel-hot-towel/' => '/de/',
        '/fr/hijyenlab-wet-roll-towel-hot-towel/' => '/fr/', '/es/hijyenlab-toalla-fria-caliente/' => '/es/',
        '/ru/hijyenlab-rulo-islak-havlu-sicak-havlu/' => '/ru/', '/ro/hijyenlab-wet-roll-towel-hot-towel/' => '/ro/',
        '/ar/hijyenlab-wet-roll-towel-hot-towel/' => '/ar/');
    $yol = trailingslashit((string) wp_parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
    if (!isset($hlk_eski_adres[$yol])) return;
    // reklam bilgisi (Google, Meta, Microsoft, Yandex, utm) yeni adrese taşınır; başka hiçbir parametre taşınmaz
    $ek = array();
    foreach ($_GET as $ad => $deger) {
        if (is_string($deger) && $deger !== '' && strlen($deger) <= 500 &&
            preg_match('/^(utm_[a-z_]{1,30}|gclid|gbraid|wbraid|gad_source|gad_campaignid|srsltid|fbclid|msclkid|yclid)$/D', (string) $ad)) {
            $ek[$ad] = wp_unslash($deger);
        }
    }
    $yeni = rtrim((string) get_option('home'), '/') . $hlk_eski_adres[$yol];
    if ($ek) $yeni .= '?' . http_build_query($ek, '', '&', PHP_QUERY_RFC3986);
    wp_safe_redirect($yeni, 301);
    exit;
}, 1);

// robots.txt (fiziksel dosya yoksa WordPress üretir)
// (Yoast kendi grubunu eklemesin diye en son çalışır)
add_action('wp_loaded', function () {
    add_filter('robots_txt', function ($t) {
        if (!hlk_ayar('site_duzeltmeleri')) return $t;
        return hlk_robots_metni();
    }, PHP_INT_MAX);
});

function hlk_robots_metni() {
    // 27.12.2026: Yandex kendi grubunu görünce * grubunu okumaz, o yüzden Disallow tekrarlanır. Clean-param: ?urun= ve ?numune= aynı ana sayfadır.
    $yasak = "Disallow: /wp-content/uploads/wpo/wpo-plugins-tables-list.json\n";
    return "User-agent: *\n" . $yasak . "\nUser-agent: Yandex\n" . $yasak . "Clean-param: urun&numune\n\nSitemap: " . home_url('/sitemap_index.xml') . "\n";
}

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

// hreflang x-default → İngilizce sürüm (WPML'de x-default için kayıtlı bir ayar yok; WPML'in filtreleriyle yapılır).
// Sayfanın İngilizcesi varsa x-default ona gider (ana sayfada /en/); yoksa WPML'in kendi değeri kalır.
$GLOBALS['hlk_xdefault'] = null;
add_filter('wpml_hreflangs', function ($h) {
    if (!hlk_ayar('xdefault_en') || !is_array($h)) return $h;
    foreach ($h as $kod => $url) {
        if ($kod !== 'x-default' && preg_match('#^en([-_]|$)#i', (string) $kod)) {
            $h['x-default'] = $url;
            $GLOBALS['hlk_xdefault'] = $url;
            break;
        }
    }
    return $h;
}, 99);
// WPML x-default'u diziden ayrı ekleyen bir sürümse: çıktıda tek bir x-default kalsın, o da İngilizceye gitsin
add_filter('wpml_hreflangs_html', function ($html) {
    if (!hlk_ayar('xdefault_en') || !is_string($html) || empty($GLOBALS['hlk_xdefault'])) return $html;
    $html = preg_replace('#<link[^>]+hreflang=["\']x-default["\'][^>]*>\s*#i', '', $html);
    return $html . '<link rel="alternate" hreflang="x-default" href="' . esc_url($GLOBALS['hlk_xdefault']) . '" />' . PHP_EOL;
}, 99);

// 15.12.2026 (6. madde): üst menüde her dilde "Fiyat alın" düğmesi; telefon menüsünde en üstte.
// Menüde zaten #hl-atolye-uygulama bağlantısı varsa (webmaster elle eklediyse) ikinci kez eklenmez.
function hlk_fiyat_metni($d) {
    $m = array('tr' => 'Fiyat alın', 'en' => 'Get a quote', 'de' => 'Angebot anfordern', 'fr' => 'Demander un devis', 'es' => 'Pedir presupuesto',
        'ru' => 'Узнать цену', 'ro' => 'Cereți ofertă', 'ar' => 'اطلبوا عرض سعر', 'el' => 'Ζητήστε προσφορά', 'bg' => 'Поискайте оферта',
        'it' => 'Richiedete un preventivo');
    return isset($m[$d]) ? $m[$d] : $m['en'];
}
// 02.01.2027: ürün sayfasındaki "Fiyat alın" atölyeyi o ürünle açar (sıra menu.json'daki 6 alt sayfanın sırasıdır; sıcak-soğuk sayfasında ürün yok).
function hlk_urun_kodu($d) {
    $m = hlk_menu($d);
    if (!$m) return '';
    $yol = trailingslashit((string) wp_parse_url(isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '/', PHP_URL_PATH));
    foreach (array('BM12', 'BM545', 'BM21', 'OSHIBORI', 'BM41') as $i => $kod) {
        if (isset($m['alt'][$i][1]) && $m['alt'][$i][1] === $yol) return '?urun=' . $kod;
    }
    return '';
}
add_filter('wp_nav_menu_items', function ($items, $args) {
    if (is_admin() || !hlk_ayar('menu_fiyat') || !hlk_menu_hazir(hlk_dil())) return $items;
    $yer = (is_object($args) && !empty($args->theme_location)) ? (string) $args->theme_location : '';
    if (!in_array($yer, array('primary', 'split_right', 'mobile', 'side', 'popup', 'fullscreen'), true)) return $items;
    if (strpos($items, '#hl-atolye-uygulama') !== false) return $items;
    $d = hlk_dil();
    $url = rtrim((string) get_option('home'), '/') . '/' . ($d === 'tr' ? '' : $d . '/') . hlk_urun_kodu($d) . '#hl-atolye-uygulama';
    $li = '<li class="menu-item hlk-menu-fiyat"><a href="' . esc_url($url) . '"><span class="menu-item-text"><span class="menu-text">'
        . esc_html(hlk_fiyat_metni($d)) . '</span></span></a></li>';
    return $yer === 'mobile' ? $li . $items : $items . $li;
}, 20, 2);
add_action('wp_head', function () {
    if (!hlk_ayar('menu_fiyat')) return;
    echo '<style id="hlk-menu-fiyat">.hlk-menu-fiyat>a{background:#007c91!important;border-radius:999px!important;padding:8px 18px!important;margin-inline-start:8px;text-decoration:none!important}'
        . '.hlk-menu-fiyat>a,.hlk-menu-fiyat>a *{color:#fff!important;font-weight:700!important;white-space:nowrap}.hlk-menu-fiyat>a:hover{background:#00687a!important}'
        . '.hlk-menu-fiyat>a:after,.hlk-menu-fiyat>a:before{display:none!important}'
        . '.mobile-main-nav .hlk-menu-fiyat>a,.dt-mobile-header .hlk-menu-fiyat>a{display:block;text-align:center;margin:8px 0 12px;border-radius:12px!important;padding:12px!important}</style>' . "\n";
}, 20);

// 27.12.2026: üst menü ve telefon menüsü 11 dilde eklentiden gelir (menu.json): Ürünler (6 alt sayfa), Blog, bölüm bağlantıları.
// Görünüm → Menüler'deki kayıtlar DEĞİŞMEZ; yalnız sayfada gösterilen liste değişir. Ayar kapanınca ("Geri al") eski menü görünür.
function hlk_menu($d) {
    static $m = null;
    if ($m === null) $m = json_decode((string) @file_get_contents(HLK_DIR . 'menu.json'), true);
    return is_array($m) && isset($m[$d]['urunler'], $m[$d]['alt'], $m[$d]['diger']) ? $m[$d] : null;
}
// Yeni menü ve "Fiyat alın" düğmesi, o dilin yeni ana sayfası kurulunca görünür (kurulum sürerken olmayan sayfalara bağlanmasın).
function hlk_menu_hazir($d) {
    static $h = array();
    if (!isset($h[$d])) { $id = hlk_ana_sayfa_id($d); $h[$d] = $id && get_post_meta($id, '_hlk_ana', true); }
    return $h[$d];
}
function hlk_menu_yeri($args) {
    return is_object($args) && !empty($args->theme_location) && in_array((string) $args->theme_location, array('primary', 'mobile'), true);
}
// Yeni dillerde (el, bg, it) çevrilmiş menü yoksa tema menüyü hiç basmaz: en az bir öğesi olan başka bir menü çerçeve olarak kullanılır.
add_filter('wp_nav_menu_args', function ($a) {
    if (is_admin() || !hlk_ayar('menu_urunler') || !hlk_menu_yeri((object) $a) || !hlk_menu(hlk_dil()) || !hlk_menu_hazir(hlk_dil())) return $a;
    $yer = get_nav_menu_locations();
    $id = !empty($yer[$a['theme_location']]) ? (int) $yer[$a['theme_location']] : 0;
    if ($id && ($m = wp_get_nav_menu_object($id)) && $m->count > 0) return $a;
    $tum = wp_get_nav_menus();
    if (!$tum) { // WPML bu dilde menü vermiyorsa
        global $wpdb;
        $tum = $wpdb->get_results("SELECT t.term_id, t.name, t.slug, tt.term_taxonomy_id, tt.taxonomy, tt.count FROM {$wpdb->terms} t JOIN {$wpdb->term_taxonomy} tt ON tt.term_id=t.term_id WHERE tt.taxonomy='nav_menu' AND tt.count>0 ORDER BY t.term_id LIMIT 1");
    }
    foreach ((array) $tum as $m) if ($m->count > 0) { $a['menu'] = new WP_Term($m); break; }
    return $a;
}, 99);
add_filter('wp_nav_menu_objects', function ($ogeler, $args) {
    if (is_admin() || !hlk_ayar('menu_urunler') || !hlk_menu_yeri($args) || !$ogeler || !($m = hlk_menu(hlk_dil())) || !hlk_menu_hazir(hlk_dil())) return $ogeler;
    foreach ($ogeler as $o) if (strpos((string) $o->url, $m['alt'][0][1]) !== false) return $ogeler; // menü elle kurulmuş
    $kok = rtrim((string) get_option('home'), '/');
    $simdi = trailingslashit((string) wp_parse_url(isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '/', PHP_URL_PATH));
    $ornek = reset($ogeler);
    $r = array();
    $ekle = function ($ad, $yol, $ust, $cocuklu = false) use (&$r, $ornek, $kok, $simdi) {
        $n = count($r) + 1;
        $o = clone $ornek; // tema alanları (mega menü vb.) örnekten gelir
        $o->ID = $o->db_id = 990000 + $n;
        $o->object_id = (string) $o->ID;
        $o->menu_item_parent = (string) $ust;
        $o->menu_order = $n;
        $o->title = $ad; $o->post_title = $ad; $o->attr_title = ''; $o->description = ''; $o->target = ''; $o->xfn = '';
        $o->url = $kok . $yol;
        $o->type = 'custom'; $o->object = 'custom';
        $o->current = strpos($yol, '#') === false && $yol === $simdi;
        $o->current_item_ancestor = $o->current_item_parent = false;
        $o->classes = array('hlk-menu-oge', 'menu-item', 'menu-item-type-custom', 'menu-item-object-custom');
        if ($cocuklu) $o->classes[] = 'menu-item-has-children';
        if ($o->current) $o->classes[] = 'current-menu-item';
        $r[$n] = $o;
        return $o->db_id;
    };
    $u = $ekle($m['urunler'][0], $m['urunler'][1], 0, true);
    foreach ($m['alt'] as $x) $ekle($x[0], $x[1], $u);
    foreach ($m['diger'] as $x) $ekle($x[0], $x[1], 0);
    return $r;
}, 99, 2);

// Yasal bilgiler (Impressum) bağlantısı: ana sayfa dışındaki sayfaların en altında
function hlk_dil() {
    $d = apply_filters('wpml_current_language', null);
    if (!$d) $d = substr(get_locale(), 0, 2);
    return $d;
}

// 26.12.2026: dil ana sayfasının tek adresi /en/, /de/ … Yoast canonical, og:url, şema ve site haritası bu adresi okur.
// (WPML, başka bir dil açıkken /en/ yerine sayfanın /en/ adresine yönlenen uzun adresini verebiliyor.)
add_filter('page_link', function ($url, $id, $ornek = false) {
    if ($ornek) return $url;
    $d = (string) get_post_meta($id, '_hlk_ana', true);
    if ($d === '' || !in_array($d, explode(',', HLK_DILLER), true) || get_post_status($id) !== 'publish') return $url;
    if (hlk_ana_sayfa_id($d) !== (int) $id) return $url; // sayfa artık o dilin ana sayfası değil
    return rtrim((string) get_option('home'), '/') . '/' . ($d === 'tr' ? '' : $d . '/');
}, 9999, 3);

// Görsel site haritası (1.2.0): Yoast sayfa haritasına, eklentinin kurduğu sayfalardaki
// HijyenLab görselleri (alt metniyle) eklenir; Google Görseller bu listeyi okur.
add_filter('wpseo_sitemap_urlimages', function ($images, $post_id) {
    if (!metadata_exists('post', $post_id, '_hlk_grup') && !metadata_exists('post', $post_id, '_hlk_ana') && !metadata_exists('post', $post_id, '_hlk_yeni_ana')) return $images;
    $c = (string) get_post_field('post_content', $post_id) . (string) get_post_meta($post_id, '_elementor_data', true);
    $c = str_replace(array('\\/', '\\"'), array('/', '"'), $c);
    if (!preg_match_all('#<img\b[^>]*>#i', $c, $m)) return $images;
    $var = array();
    foreach ((array) $images as $i) if (!empty($i['src'])) $var[$i['src']] = true;
    if (($k = hlk_kare($post_id)) && !isset($var[$k])) { // kare sayfa görseli listenin başında
        $var[$k] = true;
        $b = get_the_title($post_id);
        $images = array_merge(array(array('src' => $k, 'alt' => $b, 'title' => $b)), (array) $images);
    }
    foreach ($m[0] as $img) {
        if (!preg_match('#src="(/wp-content/uploads/hijyenlab-(?:site|yeni-sayfalar|blog)/[^"?]+\.(?:webp|jpe?g|png)(?:\?v=[0-9a-f]+)?)"#i', $img, $s)) continue;
        $u = home_url($s[1]);
        if (isset($var[$u])) continue;
        $var[$u] = true;
        $alt = preg_match('#alt="([^"]*)"#i', $img, $a) ? html_entity_decode($a[1], ENT_QUOTES, 'UTF-8') : '';
        $images[] = array('src' => $u, 'alt' => $alt, 'title' => $alt);
    }
    return $images;
}, 10, 2);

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

// Grubun numarası her zaman İLK kurulan (en küçük numaralı) sayfadan okunur. WPML yeni sayfaya kaydedilirken kendi
// numarasını verir; en yeni sayfadan okunursa her dil ayrı grupta kalır ve dil bağlantıları kurulmaz.
function hlk_grup_trid($grup) {
    if (!hlk_wpml()) return 0;
    $q = get_posts(array('post_type' => 'page', 'post_status' => 'any', 'posts_per_page' => -1, 'fields' => 'ids',
        'orderby' => 'ID', 'order' => 'ASC', 'suppress_filters' => true, 'meta_key' => '_hlk_grup', 'meta_value' => $grup));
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
    $h = is_readable($f) ? file_get_contents($f) : '';
    return $s['tur'] === 'yazi' ? hlk_yazi_tarihle($h, $s) : $h;
}

// 25.12.2026 (madde 11): blog yazısının tarihi = bu sitede GERÇEKTEN yayımlandığı gün. İlk yayında hlk_yazi_gun
// seçeneğine yazılır; güncelleme ya da yeniden kurulum değiştirmez. Alan adı anahtarda durur: deneme sitesindeki
// prova tarihi canlı siteye taşınmaz. "Her şeyi geri al" siler.
function hlk_yazi_anahtar($s) {
    return wp_parse_url((string) get_option('home'), PHP_URL_HOST) . '|' . $s['grup'] . '|' . $s['dil'];
}
function hlk_yazi_gunu($s) {
    $g = get_option('hlk_yazi_gun', array());
    $a = hlk_yazi_anahtar($s);
    return is_array($g) && !empty($g[$a]) ? $g[$a] : wp_date('Y-m-d');
}
function hlk_yazi_gunu_yaz($s, $html) {
    if ($s['tur'] !== 'yazi' || !preg_match('#<time datetime="([0-9-]{10})"#', $html, $m)) return;
    $g = get_option('hlk_yazi_gun', array());
    if (!is_array($g)) $g = array();
    $a = hlk_yazi_anahtar($s);
    if (!empty($g[$a])) return;
    $g[$a] = $m[1];
    update_option('hlk_yazi_gun', $g, false);
}
function hlk_tarih_yaz($gun, $dil) {
    $ay = array(
        'tr' => 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık',
        'en' => 'January February March April May June July August September October November December',
        'de' => 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember',
        'fr' => 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre',
        'es' => 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre',
        'ru' => 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря',
        'ro' => 'ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie',
        'ar' => 'يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر',
        'el' => 'Ιανουαρίου Φεβρουαρίου Μαρτίου Απριλίου Μαΐου Ιουνίου Ιουλίου Αυγούστου Σεπτεμβρίου Οκτωβρίου Νοεμβρίου Δεκεμβρίου',
        'bg' => 'януари февруари март април май юни юли август септември октомври ноември декември',
        'it' => 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre');
    list($y, $m, $g) = array_map('intval', explode('-', $gun));
    $a = explode(' ', $ay[$dil]);
    $a = $a[$m - 1];
    if ($dil === 'de') return "$g. $a $y";
    if ($dil === 'es') return "$g de $a de $y";
    if ($dil === 'ru' || $dil === 'bg') return "$g $a $y г.";
    if ($g === 1 && $dil === 'fr') return "1er $a $y";
    if ($g === 1 && $dil === 'it') return "1º $a $y";
    return "$g $a $y";
}
function hlk_yazi_tarihle($h, $s) {
    if ($h === '') return $h;
    $ilk = hlk_yazi_gunu($s);
    $son = !empty($s['guncelleme']) && $s['guncelleme'] > $ilk ? $s['guncelleme'] : $ilk;
    $h = preg_replace('#"datePublished": "[^"]*"#', '"datePublished": "' . $ilk . 'T09:00:00+03:00"', $h, 1);
    $h = preg_replace('#"dateModified": "[^"]*"#', '"dateModified": "' . $son . 'T09:00:00+03:00"', $h, 1);
    return preg_replace_callback('#<time datetime="[^"]*">[^<]*</time>(</bdi>)?#', function ($m) use ($ilk, $son, $s) {
        $bdi = !empty($m[1]);
        $r = '<time datetime="' . $ilk . '">' . hlk_tarih_yaz($ilk, $s['dil']) . '</time>' . ($bdi ? '</bdi>' : '');
        if ($son === $ilk) return $r;
        $e = array('tr' => 'Güncellendi', 'en' => 'Updated', 'de' => 'Aktualisiert', 'fr' => 'Mis à jour', 'es' => 'Actualizado', 'ru' => 'Обновлено',
            'ro' => 'Actualizat', 'ar' => 'آخر تحديث', 'el' => 'Ενημερώθηκε', 'bg' => 'Обновено', 'it' => 'Aggiornato');
        $z = ($s['dil'] === 'fr' ? ' : ' : ': ') . ($bdi ? '<bdi>' : '') . '<time datetime="' . $son . '">' . hlk_tarih_yaz($son, $s['dil']) . '</time>' . ($bdi ? '</bdi>' : '');
        return $r . ' · ' . $e[$s['dil']] . $z;
    }, $h, 1);
}

// Sayfanın içeriği: Elementor (Tam Genişlik, tek HTML bileşeni) + yedek olarak blok düzenleyici içeriği.
// _hlk_ozet = yazılan HTML'in md5'i: sonradan elle değiştirilip değiştirilmediği buna bakılarak anlaşılır.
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
    delete_post_meta($id, '_elementor_element_cache');
}

// Sayfadaki Elementor içeriğinin tamamı: eklentinin yazdığı biçimde tek bir HTML bileşeniyse onun HTML'i,
// içerik yok / okunamıyorsa null, başka bir yapıya dönüştürülmüşse (elle eklenen bölümler vb.) false.
function hlk_widget_html($id) {
    $ham = get_post_meta($id, '_elementor_data', true);
    if (!is_string($ham) || trim($ham) === '') return null;
    $d = json_decode($ham, true);
    if (!is_array($d) || !$d) return null;
    if (count($d) !== 1 || empty($d[0]['elements']) || !is_array($d[0]['elements'])) return false;
    $e = $d[0]['elements'];
    if (count($e) === 1 && isset($e[0]['elType']) && $e[0]['elType'] === 'column') $e = isset($e[0]['elements']) && is_array($e[0]['elements']) ? $e[0]['elements'] : array();
    if (count($e) !== 1 || !isset($e[0]['settings']['html'])) return false;
    return (string) $e[0]['settings']['html'];
}

// 'ayni'  = paketteki hâliyle aynı
// 'eski'  = eklentinin yazdığı hâl duruyor ama paket yenilenmiş (güncellenebilir)
// 'bozuk' = içerik yok / boş (onarılır)
// 'elle'  = eklentinin yazdığından farklı: elle düzenlenmiş, dokunulmaz
function hlk_icerik_durumu($id, $html) {
    $w = hlk_widget_html($id);
    if ($w === null || ($w !== false && trim(wp_strip_all_tags($w)) === '' && stripos($w, '<img') === false)) return 'bozuk';
    if ($w === false) return 'elle';
    if ($w === $html) return 'ayni';
    $oz = (string) get_post_meta($id, '_hlk_ozet', true);
    if ($oz !== '' && hash_equals($oz, md5($w))) return 'eski';
    return 'elle';
}

function hlk_yoast_yaz($id, $s) {
    $m = array('_yoast_wpseo_title' => $s['seo_baslik'], '_yoast_wpseo_metadesc' => $s['seo_aciklama'],
        '_yoast_wpseo_opengraph-title' => $s['seo_baslik'], '_yoast_wpseo_opengraph-description' => $s['seo_aciklama']);
    if (!empty($s['paylasim'])) {
        $u = content_url('uploads/' . (strpos($s['paylasim'], '/') !== false ? $s['paylasim'] : 'hijyenlab-site/' . $s['paylasim']));
        $m['_yoast_wpseo_opengraph-image'] = $u;
        $m['_yoast_wpseo_twitter-image'] = $u;
    }
    foreach ($m as $k => $v) update_post_meta($id, $k, wp_slash($v));
    // 09.12.2026: Yoast kapalı ya da yoksa da başlık/açıklama/paylaşım görseli eklentiden basılır (bkz. hlk_seo_yedek)
    update_post_meta($id, '_hlk_seo', wp_slash(array('t' => $s['seo_baslik'], 'd' => $s['seo_aciklama'], 'i' => isset($u) ? $u : '')));
    if (!empty($s['kare'])) update_post_meta($id, '_hlk_kare', $s['kare']);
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
    if (!wp_mkdir_p($hedef)) return array(0, max(1, count(array_filter((array) glob($kaynak . '/*'), 'is_file')))); // klasör açılamadı: hepsi yazılamadı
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

// Hazırlığın kapatmayı önerdiği eklentiler (yalnızca yönetim sayfasında işaretli bırakılanlar kapatılır)
function hlk_cakisan_eklentiler() {
    if (!function_exists('is_plugin_active')) require_once ABSPATH . 'wp-admin/includes/plugin.php';
    $gruplar = array(
        'cerez'    => array('cookie-law-info/', 'complianz-gdpr/', 'cookie-notice/', 'gdpr-cookie-compliance/', 'cookiebot/', 'real-cookie-banner/'),
        'whatsapp' => array('creame-whatsapp-me/', 'joinchat/'),
        'yon404'   => array('all-404-redirect-to-homepage/'),
        'yz'       => array('mcp-adapter', 'elementor-mcp'),
    );
    $r = array();
    foreach ($gruplar as $g => $p) {
        foreach (hlk_eklenti_bul($p) as $dosya => $ad) {
            if (is_plugin_active($dosya)) $r[$dosya] = array('ad' => $ad, 'grup' => $g);
        }
    }
    return $r;
}

/* ---------- Ayar yedeği (geri alma için) ----------
 * hlk_yedek_ayar: Hazırlığın değiştirdiği her şeyin İLK değeri. Her değer yalnızca ilk kez değiştirilirken
 * kaydedilir; yeniden kurulumda üzerine yazılmaz. "Her şeyi geri al" bunları geri yükler ve yedeği siler. */

function hlk_yedek() {
    $y = get_option('hlk_yedek_ayar', array());
    return is_array($y) ? $y : array();
}

function hlk_yedek_al($bolum, $anahtar, $deger) {
    $y = hlk_yedek();
    if (!isset($y[$bolum]) || !is_array($y[$bolum])) $y[$bolum] = array();
    if (array_key_exists((string) $anahtar, $y[$bolum])) return;
    $y[$bolum][(string) $anahtar] = $deger;
    if (empty($y['zaman'])) $y['zaman'] = time();
    update_option('hlk_yedek_ayar', $y, false);
}

function hlk_yedek_secenek($ad) {
    $yok = new stdClass();
    $v = get_option($ad, $yok);
    hlk_yedek_al('secenek', $ad, $v === $yok ? array('var' => false) : array('var' => true, 'deger' => $v));
}

function hlk_yedek_meta($id, $anahtar, $degerler) {
    hlk_yedek_al('meta', (int) $id . '|' . $anahtar, array_values((array) $degerler));
}


/* =====================================================================
 * 3. ADIMLAR
 * ===================================================================== */

// Ortam Kütüphanesi (1.2.0): kopyalanan görseller başlık ve alt metinle kaydedilir;
// yönetim panelinde isimli görünür. Telefon için küçük kopyalar (-480 vb.) kaydedilmez.
// Resim altı yazısı (post_excerpt) boş bırakılır; yoksa yazıya eklenen fotoğrafın altında kendiliğinden çıkar.
// Bilgiler veri/gorsel-bilgi.json dosyasından gelir. Tekrar çalıştırmak güvenlidir.
function hlk_ortam_kaydet() {
    $bilgi = json_decode((string) @file_get_contents(HLK_VERI . 'gorsel-bilgi.json'), true);
    if (!is_array($bilgi)) return array(array('uyari', 'Görsel bilgi dosyası okunamadı; görseller Ortam Kütüphanesi\'ne kaydedilmedi (sitede görünmeleri etkilenmez).'));
    if (function_exists('set_time_limit')) @set_time_limit(300);
    global $wpdb;
    $var = $wpdb->get_results("SELECT post_id, meta_value FROM {$wpdb->postmeta} WHERE meta_key='_wp_attached_file' AND meta_value LIKE 'hijyenlab-%'", OBJECT_K);
    $kayitli = array();
    foreach ($var as $pid => $r) $kayitli[$r->meta_value] = (int) $pid;
    $yeni = 0; $guncel = 0; $yok = 0;
    $up = wp_upload_dir();
    foreach ($bilgi as $yol => $b) {
        $dosya = trailingslashit($up['basedir']) . $yol;
        if (!is_file($dosya)) { $yok++; continue; }
        $baslik = isset($b['t']) ? (string) $b['t'] : basename($yol);
        $alt = isset($b['a']) ? (string) $b['a'] : '';
        if (isset($kayitli[$yol])) {
            $id = $kayitli[$yol];
            if (!get_post_meta($id, '_hlk_gorsel', true)) continue; // başkasının kaydına dokunulmaz
            wp_update_post(wp_slash(array('ID' => $id, 'post_title' => $baslik, 'post_excerpt' => '')));
            update_post_meta($id, '_wp_attachment_image_alt', wp_slash($alt));
            $guncel++;
            continue;
        }
        $tip = wp_check_filetype($dosya);
        $id = wp_insert_attachment(wp_slash(array('post_title' => $baslik, 'post_excerpt' => '', 'post_content' => '', 'post_status' => 'inherit',
            'post_mime_type' => $tip['type'] ? $tip['type'] : 'image/webp', 'guid' => trailingslashit($up['baseurl']) . $yol)), false, 0, true);
        if (is_wp_error($id) || !$id) continue;
        update_post_meta($id, '_wp_attached_file', $yol);
        update_post_meta($id, '_wp_attachment_image_alt', wp_slash($alt));
        update_post_meta($id, '_hlk_gorsel', 1);
        $o = @getimagesize($dosya);
        if ($o) wp_update_attachment_metadata($id, array('width' => $o[0], 'height' => $o[1], 'file' => $yol, 'sizes' => array()));
        $yeni++;
    }
    $s = array(array('tamam', "Ortam Kütüphanesi: $yeni görsel başlık ve alt metinle eklendi" . ($guncel ? ", $guncel görselin bilgisi güncellendi" : '') . '.'));
    if ($yok) $s[] = array('uyari', "$yok görsel dosyası bulunamadığı için Ortam Kütüphanesi'ne eklenmedi.");
    return $s;
}

// Adım 1: bütün site için hazırlık. $kapat: yönetim sayfasında işaretli bırakılan eklenti dosyaları
function hlk_hazirlik($kapat = array()) {
    $s = array();
    // görseller (hijyenlab-site: ana sayfa görselleri, logo, paylaşım görselleri)
    foreach (array('hijyenlab-yeni-sayfalar', 'hijyenlab-blog', 'hijyenlab-site') as $k) {
        list($t, $h) = hlk_kopyala(HLK_VERI . 'gorseller/' . $k, WP_CONTENT_DIR . '/uploads/' . $k);
        $s[] = array($h ? 'hata' : 'tamam', "Görseller → /wp-content/uploads/$k/ ($t dosya" . ($h ? ", $h dosya YAZILAMADI: klasör izinlerine bakın" : '') . ')');
    }
    // görselsiz site yayına çıkmasın: hiçbir ayara dokunmadan dur
    if (in_array('hata', array_column($s, 0), true)) {
        $s[] = array('hata', 'Hazırlık burada durdu: görseller tamamlanmadan ayarlar, eklentiler ve sayfalar değiştirilmez. /wp-content/uploads/ klasörünün yazma iznini ve boş disk alanını düzeltip yeniden deneyin.');
        return $s;
    }
    $s = array_merge($s, hlk_ortam_kaydet());
    // llms.txt
    $kok = ABSPATH . 'llms.txt';
    hlk_yedek_al('dosya', 'llms.txt', is_file($kok) ? (string) @file_get_contents($kok) : null);
    if (@copy(HLK_VERI . 'llms.txt', $kok)) $s[] = array('tamam', 'llms.txt sitenin kök dizinine yazıldı.');
    else $s[] = array('tamam', 'llms.txt kök dizine yazılamadı; eklenti aynı adresten veriyor.');
    // robots.txt
    $rob = ABSPATH . 'robots.txt';
    if (is_file($rob)) {
        hlk_yedek_al('dosya', 'robots.txt', (string) @file_get_contents($rob));
        if (!is_file(ABSPATH . 'robots.txt.hlk-yedek')) @copy($rob, ABSPATH . 'robots.txt.hlk-yedek');
        $s[] = @file_put_contents($rob, hlk_robots_metni()) ? array('tamam', 'robots.txt düzeltildi (eskisi yedeklendi; "Geri al" geri yükler).') : array('uyari', 'robots.txt dosyası yazılamadı. Sitenin ana klasöründeki robots.txt dosyasına yazma izni verin, sonra "1. Hazırlık" düğmesine yeniden basın.');
    } else {
        $s[] = array('tamam', 'robots.txt tek grup olarak üretiliyor.');
    }
    // sürekli ayarlar
    foreach (array('baslik_kodu', 'site_duzeltmeleri', 'form', 'impressum', 'xdefault_en', 'menu_fiyat', 'menu_urunler') as $k) hlk_ayar_yaz($k, true);
    $s[] = array('tamam', 'Başlık kodu (çerez izni + Google Analytics + şirket bilgisi), telefonda yakınlaştırma, tel: bağlantısı, Impressum bağlantısı, form → e-posta, hreflang x-default → İngilizce ve menüde petrol mavisi "Fiyat alın" düğmesi açıldı.');
    $s[] = array('tamam', '11 dilin menüsü hazır: her dilde yeni ana sayfa kurulunca Ürünler (6 alt sayfa), Blog ve bölüm bağlantıları eklentiden gelir; Görünüm → Menüler\'e bir şey eklemeyin.');
    // WPCode'daki eski başlık kodu: çift olmasın
    global $wpdb;
    $eski = $wpdb->get_col("SELECT ID FROM {$wpdb->posts} WHERE post_type='wpcode' AND post_status='publish' AND (post_content LIKE '%TEK BAŞLIK KODU%' OR post_content LIKE '%hijyenlab_form_talep%')");
    foreach ($eski as $id) {
        hlk_yedek_al('wpcode', $id, 'publish');
        wp_update_post(array('ID' => $id, 'post_status' => 'draft'));
        $s[] = array('tamam', "WPCode'daki eski HijyenLab kodu (#$id) kapatıldı; artık eklenti yüklüyor (Geri al yeniden açar).");
    }
    // çakışan eklentiler: yalnızca yönetim sayfasında işaretli olanlar
    $kapat = array_map('strval', (array) $kapat);
    foreach (hlk_cakisan_eklentiler() as $dosya => $e) {
        if (!in_array($dosya, $kapat, true)) {
            $s[] = array('bilgi', $e['ad'] . ' açık bırakıldı (kutunun işareti kaldırılmıştı).' . hlk_eklenti_notu($e['grup'], 'acik'));
            continue;
        }
        if (!current_user_can('activate_plugins')) { $s[] = array('uyari', $e['ad'] . ': eklenti kapatma yetkiniz yok, açık bırakıldı.'); continue; }
        hlk_yedek_al('eklenti', $dosya, $e['ad']);
        deactivate_plugins($dosya);
        $s[] = array('tamam', $e['ad'] . ' devre dışı bırakıldı (' . hlk_eklenti_notu($e['grup'], 'kapandi') . '; "Her şeyi geri al" yeniden açar).');
    }
    $s = array_merge($s, hlk_dil_adresi_bosalt());
    // WPML: yeni diller
    if (hlk_wpml()) {
        global $sitepress;
        $etkin = hlk_etkin_diller_taze();
        $eksik = array_values(array_diff(array('el', 'bg', 'it'), $etkin));
        if ($eksik && is_object($sitepress) && method_exists($sitepress, 'set_active_languages')) {
            hlk_yedek_al('wpml', 'diller', $etkin);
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
                hlk_yedek_al('wpml', 'seo', $seo);
                $seo['head_langs'] = 1; $sitepress->set_setting('seo', $seo, true);
                $s[] = array('tamam', 'WPML: hreflang etiketleri açıldı.');
            }
        }
    } else {
        $s[] = array('uyari', 'WPML etkin değil: yalnızca Türkçe kurulabilir.');
    }
    // Yoast: kuruluş bilgisi ve eski "KARGO ÜCRETSİZ" açıklaması
    if (class_exists('WPSEO_Options')) {
        foreach (array('company_or_person', 'company_name', 'other_social_urls', 'twitter_site') as $k) hlk_yedek_al('yoast', $k, WPSEO_Options::get($k));
        WPSEO_Options::set('company_or_person', 'company');
        WPSEO_Options::set('company_name', 'HijyenLab');
        $diger = (array) WPSEO_Options::get('other_social_urls', array());
        foreach (array('https://www.instagram.com/hijyenlab/') as $u) if (!in_array($u, $diger, true)) $diger[] = $u;
        WPSEO_Options::set('other_social_urls', array_values($diger));
        if (!WPSEO_Options::get('twitter_site')) WPSEO_Options::set('twitter_site', 'hijyenlab');
        $s[] = array('tamam', 'Yoast: Kuruluş = HijyenLab, Instagram ve X hesabı eklendi.');
    }
    $s = array_merge($s, hlk_kargo_temizle());
    // Site simgesi: Ortam Kütüphanesi'ndeki kare mavi H
    $simge = get_posts(array('post_type' => 'attachment', 'post_status' => 'any', 'posts_per_page' => 1, 'fields' => 'ids', 'suppress_filters' => true,
        'meta_query' => array(array('key' => '_wp_attached_file', 'value' => 'hijyenlab-site/hijyenlab-site-simgesi-512.png'))));
    if ($simge && (int) get_option('site_icon') !== (int) $simge[0]) {
        hlk_yedek_secenek('site_icon');
        update_option('site_icon', (int) $simge[0]);
    }
    $s[] = $simge ? array('tamam', 'Site simgesi: kare mavi H.') : array('uyari', 'Site simgesi ayarlanamadı. Elle: Görünüm → Özelleştir → Site Kimliği → hijyenlab-site-simgesi-512.png.');
    // Elementor: Google yazı tipleri (yazı tipleri sitenin kendisinden gelir)
    if (defined('ELEMENTOR_VERSION') && (string) get_option('elementor_google_font') !== '0') {
        hlk_yedek_secenek('elementor_google_font');
        update_option('elementor_google_font', '0');
        $s[] = array('tamam', 'Elementor: Google yazı tipleri kapatıldı.');
    }
    // WP Fastest Cache: sayfa kodlarını bozabilen iki seçenek
    $wf = json_decode((string) get_option('WpFastestCache'), true);
    $wf_ad = array('wpFastestCacheCombineJs', 'wpFastestCacheCombineJsPowerFul', 'wpFastestCacheRenderBlocking', 'wpFastestCacheRenderBlockingCss');
    if (is_array($wf) && array_filter(array_intersect_key($wf, array_flip($wf_ad)))) {
        hlk_yedek_secenek('WpFastestCache');
        foreach ($wf_ad as $k) unset($wf[$k]);
        update_option('WpFastestCache', wp_json_encode($wf));
        $s[] = array('tamam', 'WP Fastest Cache: "JS birleştir" ve "Render Blocking JS" kapatıldı.');
    }
    // Yabancı ana sayfalardaki yanlış canonical
    $s = array_merge($s, hlk_canonical_temizle());
    hlk_onbellek_temizle();
    $s[] = array('tamam', 'Önbellek temizlendi. Değiştirilen ayarların eski değerleri kaydedildi ("Her şeyi geri al" geri yükler).');
    return $s;
}

// Ortam Kütüphanesi'ndeki el.png gibi bir görselin adresi /el/ olur ve Yunanca ana sayfanın adresini kapar.
// Yalnız görselin sayfa adresi değişir; dosyası ve görselin kullanıldığı yerler aynı kalır ("Geri al" geri yükler).
function hlk_dil_adresi_bosalt() {
    global $wpdb;
    $s = array();
    foreach (array_diff(explode(',', HLK_DILLER), array('tr')) as $d) {
        $q = $wpdb->get_results($wpdb->prepare("SELECT ID, post_type FROM {$wpdb->posts} WHERE post_name=%s AND post_parent=0 AND post_type IN ('attachment','page','post') AND post_status NOT IN ('trash','auto-draft')", $d));
        foreach ($q as $p) {
            $id = (int) $p->ID;
            if ($p->post_type !== 'attachment') { $s[] = array('uyari', "/$d/ adresini #$id \"" . get_the_title($id) . '" kullanıyor; ' . strtoupper($d) . ' ana sayfasıyla çakışır. O sayfanın kısa adını değiştirin.'); continue; }
            hlk_yedek_al('kisa_ad', $id, $d);
            $wpdb->update($wpdb->posts, array('post_name' => "gorsel-$d-$id"), array('ID' => $id));
            delete_post_meta($id, '_wp_old_slug', $d);
            clean_post_cache($id);
            hlk_yoast_yenile($id);
            $s[] = array('tamam', "/$d/ adresi boşaltıldı: aynı adı kullanan görselin (#$id) sayfa adresi değişti, dosyası aynı.");
        }
    }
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
        hlk_yedek_secenek('blogdescription');
        update_option('blogdescription', '');
        $s[] = array('tamam', 'Site sloganındaki eski "KARGO ÜCRETSİZ" yazısı silindi.');
    }
    if (class_exists('WPSEO_Options')) {
        foreach (array('wpseo_titles', 'wpseo_social') as $o) {
            $v = get_option($o);
            if (!is_array($v)) continue;
            $deg = false;
            foreach ($v as $k => $x) {
                if (is_string($x) && mb_stripos($x, 'KARGO ÜCRETSİZ') !== false) { hlk_yedek_al('secenek_anahtar', "$o|$k", $x); $v[$k] = ''; $deg = true; }
            }
            if ($deg) { update_option($o, $v); $s[] = array('tamam', "Yoast ayarlarındaki eski \"KARGO ÜCRETSİZ\" yazısı silindi ($o)."); }
        }
    }
    $rows = $wpdb->get_results($wpdb->prepare("SELECT meta_id, post_id, meta_key, meta_value FROM {$wpdb->postmeta} WHERE meta_key IN ('_yoast_wpseo_metadesc','_yoast_wpseo_opengraph-description','_yoast_wpseo_twitter-description') AND meta_value LIKE %s", $kalip), ARRAY_A);
    if ($rows) {
        $grup = array(); $ids = array();
        foreach ($rows as $r) { $grup[$r['post_id'] . '|' . $r['meta_key']][] = maybe_unserialize($r['meta_value']); $ids[] = (int) $r['meta_id']; }
        foreach ($grup as $k => $v) { list($pid, $mk) = explode('|', $k, 2); hlk_yedek_meta($pid, $mk, $v); }
        $wpdb->query("DELETE FROM {$wpdb->postmeta} WHERE meta_id IN (" . implode(',', array_map('intval', $ids)) . ')');
        foreach (array_unique(array_map(function ($r) { return (int) $r['post_id']; }, $rows)) as $pid) wp_cache_delete($pid, 'post_meta');
        $s[] = array('tamam', count(array_unique(wp_list_pluck($rows, 'post_id'))) . ' sayfadaki eski "KARGO ÜCRETSİZ" Google açıklaması silindi.');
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
            hlk_yedek_meta($id, '_yoast_wpseo_canonical', get_post_meta($id, '_yoast_wpseo_canonical', false));
            delete_post_meta($id, '_yoast_wpseo_canonical');
            hlk_yoast_yenile($id);
            $s[] = array('tamam', strtoupper($d) . ' ana sayfasındaki yanlış canonical silindi (yabancı dillerin Google\'da çıkmamasının sebebi).');
        }
    }
    return $s;
}

// Adım 2: bir dilin ürün sayfaları ve blogu (parça parça: zaman aşımına karşı)
function hlk_sayfa_listesi($dil) {
    $liste = array_values(array_filter(hlk_sayfalar(), function ($x) use ($dil) { return $x['dil'] === $dil && $x['tur'] !== 'ana'; }));
    usort($liste, function ($a, $b) { return ($a['ebeveyn'] !== '') - ($b['ebeveyn'] !== ''); }); // önce üst sayfalar
    return $liste;
}

function hlk_sayfalar_kur($dil, $bas = 0, $adet = 0) {
    $s = array();
    if (hlk_wpml() && !in_array($dil, hlk_etkin_diller_taze(), true)) {
        return array(array('hata', strtoupper($dil) . ': WPML\'de bu dil etkin değil. Önce "1. Hazırlık" ya da WPML → Diller.'));
    }
    if (!hlk_wpml() && $dil !== 'tr') return array(array('hata', 'WPML yok: yalnızca Türkçe kurulabilir.'));
    $tum = hlk_sayfa_listesi($dil);
    $liste = $adet ? array_slice($tum, $bas, $adet) : $tum;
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
    $son = !$adet || $bas + $adet >= count($tum);
    if ($son) hlk_onbellek_temizle();
    $aralik = $adet ? ' [' . ($bas + 1) . '–' . min(count($tum), $bas + $adet) . ' / ' . count($tum) . ']' : '';
    array_unshift($s, array('tamam', strtoupper($dil) . "$aralik: $yeni sayfa oluşturuldu, $guncel sayfa güncellendi" . ($son ? ' (bu dilde toplam ' . count($tum) . ' sayfa: 6 ürün sayfası, blog ve ' . (count($tum) - 7) . ' yazı).' : '.')));
    return $s;
}

// Yeni sayfa önce TASLAK olarak, işaretleri (_hlk_grup/_hlk_dil) aynı anda yazılarak oluşturulur;
// içerik, dil ve Yoast yazıldıktan sonra en son yayımlanır. Kesilirse işaretli bir taslak kalır:
// sonraki denemede bulunup tamamlanır, "Geri al" da onu siler.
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
    if ($mevcut && hlk_icerik_durumu($id, $html) === 'elle') {
        return array('uyari', $x['adres'] . ': içerik elle değiştirilmiş, dokunulmadı. (Paketteki hâlini istiyorsanız sayfayı çöp kutusuna taşıyıp bu dili yeniden kurun.)');
    }
    if (!$id) {
        $c = hlk_cakisma($x['slug'], $parent, $x['dil']);
        if ($c) return array('uyari', $x['adres'] . ": bu adreste sitede zaten bir sayfa var (#$c, \"" . get_the_title($c) . '"). Dokunulmadı. O sayfayı silin ya da adresini değiştirin, sonra bu dili yeniden kurun.');
    }
    $arr = array('post_type' => 'page', 'post_title' => $x['baslik'], 'post_name' => $x['slug'],
        'post_parent' => $parent, 'post_content' => "<!-- wp:html -->\n" . $html . "\n<!-- /wp:html -->",
        'comment_status' => 'closed', 'ping_status' => 'closed', 'menu_order' => 0);
    if ($mevcut) {
        $arr['ID'] = $id;
        $r = wp_update_post(wp_slash($arr), true);
    } else {
        $arr['post_status'] = 'draft';
        $arr['meta_input'] = array('_hlk_grup' => $x['grup'], '_hlk_dil' => $x['dil'], '_hlk_surum' => HLK_SURUM);
        $r = wp_insert_post(wp_slash($arr), true);
    }
    if (is_wp_error($r) || !$r) return array('hata', $x['adres'] . ': kaydedilemedi (' . (is_wp_error($r) ? $r->get_error_message() : '?') . ').');
    $id = (int) $r;
    update_post_meta($id, '_hlk_surum', HLK_SURUM);
    hlk_dil_ata($id, $x['dil'], $x['grup']);
    hlk_icerik_yaz($id, $html);
    hlk_yoast_yaz($id, $x);
    // dil atandıktan sonra adres yeniden (WPML aynı adresi başka dilde serbest bırakır) ve yayına alma
    wp_update_post(wp_slash(array('ID' => $id, 'post_name' => $x['slug'], 'post_parent' => $parent, 'post_status' => 'publish')));
    hlk_yazi_gunu_yaz($x, $html);
    hlk_yoast_yenile($id);
    $ad = get_post_field('post_name', $id);
    if ($ad !== $x['slug']) return array('uyari', $x['adres'] . ": sayfa kuruldu ama adresi \"$ad\" oldu (aynı adı kullanan başka bir sayfa, yazı, Ortam Kütüphanesi görseli ya da çöp kutusu kaydı var). Sayfa, yazı ya da çöp kutusu kaydıysa kaldırın; görselse SİLMEYİN, yalnız kısa adını değiştirin. Sonra bu dili yeniden kurun.");
    return array($mevcut ? 'guncel' : 'yeni', '');
}

function hlk_ana_meta_anahtarlari() {
    return array('_elementor_data', '_elementor_edit_mode', '_elementor_template_type', '_elementor_version', '_elementor_page_settings',
        '_wp_page_template', '_yoast_wpseo_title', '_yoast_wpseo_metadesc', '_yoast_wpseo_opengraph-title',
        '_yoast_wpseo_opengraph-description', '_yoast_wpseo_opengraph-image', '_yoast_wpseo_twitter-image', '_yoast_wpseo_canonical',
        '_yoast_wpseo_meta-robots-noindex', '_hlk_kare');
}

// Bir dilde henüz yayında olmayan ürün ve blog sayfaları. Aynı adreste elle açılmış, yayında bir sayfa varsa eksik sayılmaz.
function hlk_eksik_sayfalar($dil) {
    $r = array();
    foreach (hlk_sayfa_listesi($dil) as $x) {
        $id = hlk_bul($x['grup'], $dil);
        if (!$id) $id = hlk_cakisma($x['slug'], $x['ebeveyn'] !== '' ? hlk_bul($x['ebeveyn'], $dil) : 0, $dil);
        if (!$id || get_post_status($id) !== 'publish') $r[] = $x['adres'];
    }
    return $r;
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
    if ($html === '') return array(array('hata', strtoupper($dil) . ': ana sayfa dosyası okunamadı.'));
    // 01.01.2027: bu dilin ürün ya da blog sayfası eksikse ana sayfa DEĞİŞTİRİLMEZ (yeni ana sayfa olmayan sayfalara bağlanmasın)
    $eksik = hlk_eksik_sayfalar($dil);
    if ($eksik) return array(array('hata', strtoupper($dil) . ' ana sayfası DEĞİŞTİRİLMEDİ, eskisi duruyor: ' . count($eksik) . ' sayfa henüz yayında değil (' . implode(', ', array_slice($eksik, 0, 3)) . (count($eksik) > 3 ? ' …' : '') . '). Önce bu dilin "Sayfaları kur", sonra "Ana sayfayı değiştir" düğmesine basın.'));
    hlk_kses_kapat();
    $id = hlk_ana_sayfa_id($dil);
    if (!$id) {
        // önceki denemede yarıda kalmış (henüz dili atanmamış) taslak var mı?
        $q = get_posts(array('post_type' => 'page', 'post_status' => 'any', 'posts_per_page' => 1, 'fields' => 'ids', 'suppress_filters' => true,
            'meta_query' => array(array('key' => '_hlk_yeni_ana', 'compare' => 'EXISTS'), array('key' => '_hlk_ana', 'value' => $dil))));
        $id = $q ? (int) $q[0] : 0;
    }
    $s = array();
    $yeni = false;
    $ilk = !$id || get_post_status($id) !== 'publish';
    if (!$id) {
        $r = wp_insert_post(wp_slash(array('post_type' => 'page', 'post_status' => 'draft', 'post_title' => 'HijyenLab',
            'post_name' => 'hijyenlab-' . $dil, 'post_content' => "<!-- wp:html -->\n" . $html . "\n<!-- /wp:html -->",
            'meta_input' => array('_hlk_yeni_ana' => 1, '_hlk_ana' => $dil))), true);
        if (is_wp_error($r) || !$r) return array(array('hata', strtoupper($dil) . ': ana sayfa oluşturulamadı.'));
        $id = (int) $r;
    }
    if (get_post_meta($id, '_hlk_yeni_ana', true)) {
        $yeni = true;
        if (hlk_icerik_durumu($id, $html) === 'elle') return array(array('uyari', strtoupper($dil) . ' ana sayfası: içerik elle değiştirilmiş, dokunulmadı.'));
        $trid = apply_filters('wpml_element_trid', null, $on, 'post_page');
        hlk_dil_ata($id, $dil, 'ana', $trid);
        $s[] = $ilk ? array('tamam', strtoupper($dil) . ': bu dilde ana sayfa yoktu; Türkçe ana sayfanın çevirisi olarak oluşturuldu.')
                    : array('tamam', strtoupper($dil) . ' ana sayfası (eklentinin oluşturduğu) güncellendi.');
    } else {
        $ilk = !get_post_meta($id, '_hlk_ana', true);
        if (!$ilk && hlk_icerik_durumu($id, $html) === 'elle') {
            return array(array('uyari', strtoupper($dil) . ' ana sayfası: içerik elle değiştirilmiş, dokunulmadı.'));
        }
        if (!metadata_exists('post', $id, '_hlk_yedek')) {
            $p = get_post($id);
            $yedek = array('post_content' => $p->post_content, 'meta' => array());
            foreach (hlk_ana_meta_anahtarlari() as $k) {
                if (metadata_exists('post', $id, $k)) $yedek['meta'][$k] = get_post_meta($id, $k, true);
            }
            update_post_meta($id, '_hlk_yedek', wp_slash($yedek));
        }
    }
    update_post_meta($id, '_hlk_ana', $dil);
    hlk_icerik_yaz($id, $html);
    hlk_yoast_yaz($id, $x);
    $guncelle = array('ID' => $id, 'post_content' => "<!-- wp:html -->\n" . $html . "\n<!-- /wp:html -->");
    if ($yeni) $guncelle['post_status'] = 'publish';
    wp_update_post(wp_slash($guncelle));
    hlk_yoast_yenile($id);
    hlk_onbellek_temizle();
    if (!$yeni) array_unshift($s, $ilk ? array('tamam', strtoupper($dil) . ' ana sayfası yeni tasarımla değiştirildi (eskisi yedeklendi). Google başlığı, açıklama ve paylaşım görseli girildi.')
                                       : array('tamam', strtoupper($dil) . ' ana sayfası güncellendi (eski hâlinin yedeği duruyor).'));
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
        if (get_post_status($k['id']) !== 'publish') { $s[] = array('uyari', $k['adres'] . ': taslak olarak kalmış (kurulum yarıda kesilmiş). Bu dilde "Sayfaları kur" / "Ana sayfayı değiştir" düğmesine yeniden basın.'); continue; }
        // Dil bağlantısı: aynı sayfanın dilleri tek WPML grubunda olmalı; kopuksa bağla, bağlanmazsa bildir
        if ($x['tur'] !== 'ana' && hlk_wpml()) {
            $gt = hlk_grup_trid($x['grup']);
            if ($gt && (int) apply_filters('wpml_element_trid', null, $k['id'], 'post_page') !== $gt) {
                hlk_dil_ata($k['id'], $dil, $x['grup'], $gt);
                $s[] = (int) apply_filters('wpml_element_trid', null, $k['id'], 'post_page') === $gt
                    ? array('tamam', $k['adres'] . ': öbür dillerle bağlantısı kopuktu, bağlandı.')
                    : array('uyari', $k['adres'] . ': öbür dillerle bağlantısı kurulamadı. Sayfayı düzenleme ekranındaki WPML kutusundan Türkçe sayfaya bağlayın.');
            }
        }
        // İçerik boş/bozuksa onar; eklentinin yazdığı hâl duruyorsa pakete göre güncelle; elle değiştirildiyse dokunma
        $html = hlk_html($x);
        $durum = hlk_icerik_durumu($k['id'], $html);
        if ($durum === 'bozuk') { hlk_icerik_yaz($k['id'], $html); $s[] = array('tamam', $k['adres'] . ': içerik boştu ya da bozuktu, yeniden yazıldı.'); }
        elseif ($durum === 'eski') { hlk_icerik_yaz($k['id'], $html); $s[] = array('tamam', $k['adres'] . ': içerik paketin yeni hâliyle güncellendi.'); }
        elseif ($durum === 'elle') { $s[] = array('uyari', $k['adres'] . ': içerik elle değiştirilmiş, dokunulmadı.'); }
        if ($durum !== 'elle') hlk_yazi_gunu_yaz($x, $html); // deneme sitesinden taşınan yazıda canlı yayın günü kalıcı olur
        $url = get_permalink($k['id']);
        $beklenen = home_url($k['adres']);
        if (untrailingslashit($url) !== untrailingslashit($beklenen)) $s[] = array('uyari', $k['adres'] . ": WordPress adresi farklı: $url");
        $r = wp_remote_get(add_query_arg('hlk', time(), $url), array('timeout' => 15, 'sslverify' => false, 'redirection' => 3));
        if (is_wp_error($r)) { $s[] = array('uyari', $k['adres'] . ': sunucu kendi sayfasını açamadı (' . $r->get_error_message() . '). Tarayıcıda elle bakın.'); continue; }
        $kod = wp_remote_retrieve_response_code($r);
        $b = wp_remote_retrieve_body($r);
        $sorun = array();
        if ($kod !== 200) $sorun[] = "HTTP $kod";
        if ($durum !== 'elle' && strpos($b, 'hl-') === false) $sorun[] = 'yeni tasarım görünmüyor';
        if (preg_match('#<title>([^<]*)</title>#i', $b, $m) && trim(html_entity_decode($m[1], ENT_QUOTES, 'UTF-8')) !== $x['seo_baslik']) $sorun[] = 'Google başlığı farklı: "' . trim(html_entity_decode($m[1])) . '"';
        // 26.12.2026: Google'a kapalı kalmış sayfa (noindex) ve hiç yazılmamış canonical da bildirilir
        $kapali = (bool) preg_match('#<meta[^>]+name=["\']robots["\'][^>]*noindex#i', $b)
            || stripos(implode(',', (array) wp_remote_retrieve_header($r, 'x-robots-tag')), 'noindex') !== false;
        if ($kapali) $sorun[] = 'Google\'a kapalı (noindex). Deneme sitesinde doğrudur; CANLI sitede '
            . ((string) get_option('blog_public') === '0' ? 'Ayarlar → Okuma → "Arama motorlarının bu siteyi dizine eklemesini engelle" kutusunu boşaltın'
                : 'sayfanın Yoast → Gelişmiş ayarına ve sunucunun X-Robots-Tag başlığına bakın');
        if (preg_match('#<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']+)#i', $b, $m)) {
            if (untrailingslashit(strtok($m[1], '?')) !== untrailingslashit($beklenen)) $sorun[] = 'canonical yanlış: ' . $m[1];
        } elseif (!$kapali) $sorun[] = 'canonical yok (Yoast SEO etkin mi?)';
        if (!empty($x['kare']) && (strpos($b, 'primaryImageOfPage') === false || strpos($b, strtok($x['kare'], '?')) === false)) $sorun[] = 'Google kare fotoğrafı sayfa kodunda yok (Yoast SEO etkin mi, önbellek silindi mi?)';
        if ($x['tur'] === 'ana' && hlk_ayar('menu_urunler') && ($mn = hlk_menu($dil)) && strpos($b, 'hlk-menu-oge') === false) {
            $ilk = strpos($b, 'id="primary-menu"');
            if ($ilk === false || strpos(substr($b, $ilk, 15000), $mn['alt'][0][1]) === false) $sorun[] = 'üst menüde Ürünler ve Blog görünmüyor. Bu dilin menüsünü elle kurun: site klasöründeki AYRINTI.txt, EK A';
        }
        if (preg_match_all('#gtag/js\?id=G-YTYTTW115Q#', $b) > 1) $sorun[] = 'Google Analytics iki kez yükleniyor';
        if (preg_match('#maximum-scale=1|user-scalable=(no|0)#i', $b)) $sorun[] = 'telefonda yakınlaştırma kapalı';
        if (stripos($b, 'KARGO ÜCRETSİZ') !== false) $sorun[] = 'eski "KARGO ÜCRETSİZ" yazısı duruyor';
        $s[] = $sorun ? array('uyari', $k['adres'] . ': ' . implode('; ', $sorun)) : array('tamam', $k['adres'] . ' açılıyor, başlık ve canonical doğru.');
    }
    return $s;
}

// Olmayan bir adres 404 vermeli. "404 → ana sayfa" yönlendirmesi Google'da soft 404 sayılır. Eklenti bunu yalnızca bildirir.
function hlk_404_testi() {
    $url = home_url('/hlk-olmayan-adres-' . strtolower(wp_generate_password(8, false, false)) . '/');
    $r = wp_remote_get($url, array('timeout' => 15, 'sslverify' => false, 'redirection' => 0));
    if (is_wp_error($r)) return array(array('uyari', '404 testi yapılamadı (' . $r->get_error_message() . '). Tarayıcıda olmayan bir adres açın: hata sayfası gelmeli, ana sayfaya gitmemeli.'));
    $kod = (int) wp_remote_retrieve_response_code($r);
    if ($kod === 404) return array(array('tamam', 'Olmayan adresler doğru şekilde "404 bulunamadı" veriyor.'));
    $kim = array();
    foreach (hlk_eklenti_bul(array('all-404-redirect-to-homepage/', '404-to-homepage/', 'redirect-404-to-homepage/', '404-solution/', 'redirect-404-error-page-to-homepage-or-custom-page/', '404page/', 'wp-404-auto-redirect-to-similar-post/', 'redirection/')) as $f => $ad) {
        if (is_plugin_active($f)) $kim[] = $ad;
    }
    $ne = $kim ? 'Büyük olasılıkla bunu yapan eklenti: ' . implode(', ', $kim) . ' → Eklentiler sayfasında "Devre dışı bırak" (Redirection ise yalnızca 404 kuralını kapatın).'
               : 'Bunu yapan eklentiyi ya da tema ayarını ("404 → ana sayfa") bulup kapatın.';
    if (in_array($kod, array(301, 302, 307, 308), true)) {
        $yer = wp_remote_retrieve_header($r, 'location');
        return array(array('uyari', "Olmayan adresler 404 yerine $kod ile " . ($yer ? $yer . ' adresine' : 'başka bir adrese') . ' yönleniyor. Google bunu "soft 404" sayar; bozuk adresler Search Console\'da görünmez. ' . $ne . ' Eklenti bunu kendisi kapatmaz.'));
    }
    return array(array('uyari', "Olmayan bir adres HTTP $kod döndü (404 bekleniyordu). " . $ne));
}

// Geri al: eklentinin kurduğu sayfalar çöp kutusuna, ana sayfalar eski hâline, Hazırlığın değiştirdiği her şey ilk değerine
// Küçük istekler hâlinde çalışır: $devam true ise ekran yeniden çağırır. Sıra: önce ana sayfalar (ziyaretçi ilk onları görür),
// sonra ürün/blog sayfaları, görsel kayıtları, en son ayarlar. Kesilirse aynı düğme kaldığı yerden sürdürür.
function hlk_geri_al(&$devam = false) {
    global $wpdb;
    $s = array();
    $devam = false;
    hlk_kses_kapat();
    $bul = function ($tur, $meta, $adet) {
        return get_posts(array('post_type' => $tur, 'post_status' => 'any', 'posts_per_page' => $adet, 'fields' => 'ids', 'orderby' => 'ID', 'order' => 'ASC',
            'suppress_filters' => true, 'meta_query' => array(array('key' => $meta, 'compare' => 'EXISTS'))));
    };
    // 1) eski ana sayfalar geri gelir
    $n = 0;
    foreach ($bul('page', '_hlk_yedek', 4) as $id) {
        $ay = get_post_meta($id, '_hlk_yedek', true);
        if (!is_array($ay) || !wp_update_post(wp_slash(array('ID' => $id, 'post_content' => $ay['post_content'])))) {
            $s[] = array('uyari', "Ana sayfa #$id eski hâline döndürülemedi; site yedeğinden geri yükleyin.");
            continue;
        }
        foreach (array_merge(hlk_ana_meta_anahtarlari(), array('_hlk_ozet')) as $k) delete_post_meta($id, $k);
        foreach ($ay['meta'] as $k => $v) update_post_meta($id, $k, wp_slash($v));
        delete_post_meta($id, '_hlk_ana'); delete_post_meta($id, '_hlk_yedek');
        hlk_yoast_yenile($id);
        $s[] = array('tamam', 'Ana sayfa #' . $id . ' (' . strtoupper(hlk_dil_kodu($id)) . ') eski hâline döndü.');
        $n++;
    }
    if ($n) { hlk_onbellek_temizle(); $devam = true; return $s; }
    // 2) eklentinin oluşturduğu ana sayfalar, sonra ürün ve blog sayfaları çöp kutusuna
    foreach (array('_hlk_yeni_ana', '_hlk_grup') as $meta) {
        $n = 0;
        foreach ($bul('page', $meta, 20) as $id) if (wp_trash_post($id)) $n++;
        if (!$n) continue;
        $kalan = count($bul('page', $meta, -1));
        $s[] = array('tamam', $n . ' sayfa çöp kutusuna taşındı' . ($kalan ? " (kalan $kalan)." : '.'));
        if (!$kalan) hlk_onbellek_temizle();
        $devam = true;
        return $s;
    }
    delete_option('hlk_yazi_gun');
    // 3) Ortam Kütüphanesi kayıtları (görsel dosyaları silinmez; yalnız kayıtlar kalkar)
    $n = 0;
    foreach ($bul('attachment', '_hlk_gorsel', 200) as $id) { // wp_delete_post dosyayı da silerdi; kayıt doğrudan kaldırılır
        $wpdb->delete($wpdb->postmeta, array('post_id' => (int) $id));
        if ($wpdb->delete($wpdb->posts, array('ID' => (int) $id, 'post_type' => 'attachment'))) $n++;
        clean_post_cache((int) $id);
    }
    if ($n) { $s[] = array('tamam', $n . ' görselin Ortam Kütüphanesi kaydı kaldırıldı.'); $devam = true; return $s; }
    // 4) ayarlar
    $y = hlk_yedek();
    if (!function_exists('activate_plugin')) require_once ABSPATH . 'wp-admin/includes/plugin.php';
    // 4a) kapatılan eklentiler (çerez eklentisi başlık kodundan önce geri gelsin)
    if (!empty($y['eklenti'])) {
        if (!current_user_can('activate_plugins')) {
            $s[] = array('uyari', 'Eklenti açma yetkiniz yok: ' . implode(', ', $y['eklenti']) . ' Eklentiler sayfasından açılmalı.');
        } else {
            foreach ($y['eklenti'] as $dosya => $ad) {
                if (is_plugin_active($dosya)) continue;
                ob_start(); $r = activate_plugin($dosya); ob_end_clean();
                $s[] = is_wp_error($r) ? array('uyari', "$ad yeniden açılamadı (" . $r->get_error_message() . '). Eklentiler sayfasından açın.') : array('tamam', "$ad yeniden açıldı.");
            }
        }
    }
    // 4b) WPCode parçacıkları
    foreach ((array) (isset($y['wpcode']) ? $y['wpcode'] : array()) as $id => $durum) {
        if (get_post((int) $id)) { wp_update_post(array('ID' => (int) $id, 'post_status' => $durum)); $s[] = array('tamam', "WPCode parçacığı #$id yeniden açıldı."); }
    }
    // 4c) silinen meta değerleri (canonical, "KARGO ÜCRETSİZ" açıklamaları)
    $n = 0;
    foreach ((array) (isset($y['meta']) ? $y['meta'] : array()) as $k => $degerler) {
        list($pid, $mk) = explode('|', $k, 2);
        $pid = (int) $pid;
        if (!get_post($pid) || metadata_exists('post', $pid, $mk)) continue;
        foreach ((array) $degerler as $v) add_post_meta($pid, $mk, wp_slash($v));
        hlk_yoast_yenile($pid);
        $n++;
    }
    if ($n) $s[] = array('tamam', "$n silinmiş Yoast değeri (canonical / açıklama) geri yüklendi.");
    // 4d) dil adresini kapayan görsellerin kısa adı
    foreach ((array) (isset($y['kisa_ad']) ? $y['kisa_ad'] : array()) as $id => $ad) {
        if (!get_post((int) $id)) continue;
        $wpdb->update($wpdb->posts, array('post_name' => $ad), array('ID' => (int) $id));
        clean_post_cache((int) $id);
        hlk_yoast_yenile((int) $id);
        $s[] = array('tamam', "Görsel #$id eski adresine (/$ad/) döndü.");
    }
    // 5) seçenekler
    foreach ((array) (isset($y['secenek']) ? $y['secenek'] : array()) as $ad => $v) {
        if (!empty($v['var'])) update_option($ad, $v['deger']); else delete_option($ad);
        $s[] = array('tamam', ($ad === 'blogdescription' ? 'Site sloganı' : $ad) . ' eski değerine döndü.');
    }
    foreach ((array) (isset($y['secenek_anahtar']) ? $y['secenek_anahtar'] : array()) as $k => $v) {
        list($o, $ak) = explode('|', $k, 2);
        $ov = get_option($o);
        if (!is_array($ov)) continue;
        $ov[$ak] = $v;
        update_option($o, $ov);
    }
    if (!empty($y['secenek_anahtar'])) $s[] = array('tamam', 'Yoast başlık/paylaşım ayarlarındaki eski yazılar geri yüklendi.');
    if (!empty($y['yoast']) && class_exists('WPSEO_Options')) {
        foreach ($y['yoast'] as $k => $v) WPSEO_Options::set($k, $v);
        $s[] = array('tamam', 'Yoast kuruluş ve sosyal hesap ayarları eski hâline döndü.');
    }
    // 6) WPML
    if (!empty($y['wpml']) && hlk_wpml()) {
        global $sitepress;
        if (isset($y['wpml']['seo']) && is_object($sitepress) && method_exists($sitepress, 'set_setting')) {
            $sitepress->set_setting('seo', $y['wpml']['seo'], true);
            $s[] = array('tamam', 'WPML hreflang ayarı eski hâline döndü.');
        }
        if (!empty($y['wpml']['diller']) && is_object($sitepress) && method_exists($sitepress, 'set_active_languages')) {
            $cikan = array_diff(hlk_etkin_diller_taze(), $y['wpml']['diller']);
            if ($cikan) {
                try {
                    $sitepress->set_active_languages($y['wpml']['diller']);
                    if (method_exists($sitepress, 'clear_cache')) $sitepress->clear_cache();
                } catch (\Throwable $e) {}
                delete_option('_icl_cache');
                $s[] = array('tamam', 'WPML: eklenen diller (' . implode(', ', $cikan) . ') yeniden kapatıldı.');
            }
        }
    }
    // 7) robots.txt ve llms.txt
    $d = isset($y['dosya']) ? $y['dosya'] : array();
    if (array_key_exists('robots.txt', $d) && is_string($d['robots.txt'])) {
        $s[] = @file_put_contents(ABSPATH . 'robots.txt', $d['robots.txt']) !== false ? array('tamam', 'robots.txt eski hâline döndü.') : array('uyari', 'robots.txt geri yazılamadı; eskisi robots.txt.hlk-yedek dosyasında.');
    }
    if (array_key_exists('llms.txt', $d)) {
        $kok = ABSPATH . 'llms.txt';
        if (is_string($d['llms.txt'])) @file_put_contents($kok, $d['llms.txt']);
        elseif (is_file($kok) && md5_file($kok) === @md5_file(HLK_VERI . 'llms.txt')) @unlink($kok);
        $s[] = array('tamam', 'llms.txt eski hâline döndü.');
    }
    // 8) eklentinin sürekli ayarları
    foreach (array('baslik_kodu', 'site_duzeltmeleri', 'form', 'impressum', 'xdefault_en', 'menu_fiyat', 'menu_urunler') as $k) hlk_ayar_yaz($k, false);
    $s[] = array('tamam', 'Başlık kodu, site düzeltmeleri, form ucu ve x-default ayarı kapatıldı.');
    if (empty($y)) $s[] = array('bilgi', 'Kayıtlı ayar yedeği yoktu (Hazırlık bu sürümle çalışmamış); yalnızca sayfalar ve ana sayfalar geri alındı.');
    delete_option('hlk_yedek_ayar');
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
    $kl = trim((string) wp_parse_url(home_url('/'), PHP_URL_PATH), '/');
    if ($kl !== '') $s[] = array('hata', 'Site alt klasörde çalışıyor (/' . $kl . '/): görseller ve form bozuk görünür. Sayfalar kök adrese göre hazırlandı. Deneme sitesini alt alan adında kurun (ör. deneme.hijyenlab.com).');
    $s[] = array(get_option('permalink_structure') ? 'tamam' : 'hata', get_option('permalink_structure') ? 'Kalıcı bağlantılar açık.' : 'Ayarlar → Kalıcı bağlantılar: "Yazı adı" seçin (şu an "Düz").');
    $s[] = array(get_option('show_on_front') === 'page' && get_option('page_on_front') ? 'tamam' : 'hata', 'Ana sayfa: ' . (get_option('page_on_front') ? '#' . get_option('page_on_front') . ' "' . get_the_title(get_option('page_on_front')) . '"' : 'statik sayfa seçili değil'));
    $up = WP_CONTENT_DIR . '/uploads';
    $s[] = array(wp_is_writable($up) ? 'tamam' : 'hata', wp_is_writable($up) ? 'Görsel klasörü yazılabilir.' : "$up yazılabilir değil (görseller kopyalanamaz).");
    $t = wp_get_theme();
    $s[] = array('bilgi', 'Tema: ' . $t->get('Name') . ' ' . $t->get('Version'));
    foreach (array(array('revslider/', 'Slider Revolution: yeni ana sayfalar kullanmıyor. Başka sayfada kullanılmıyorsa sonra kapatılabilir.'),
                   array('wpcode', 'WPCode: eski HijyenLab kodu varsa Hazırlık kapatır (Geri al yeniden açar).'),
                   array('wp-fastest-cache/', 'WP Fastest Cache: her adımdan sonra önbellek kendiliğinden temizlenir.'),
                   array('all-404-redirect-to-homepage/', '"All 404 Redirect to Homepage" etkin: olmayan adresleri ana sayfaya yönlendiriyor (Google bunu soft 404 sayar). Hazırlık aşağıdaki kutuyla kapatır.')) as $e) {
        foreach (hlk_eklenti_bul(array($e[0])) as $f => $ad) if (is_plugin_active($f)) $s[] = array('bilgi', $e[1]);
    }
    $wpfc = json_decode((string) get_option('WpFastestCache'), true);
    if (is_array($wpfc) && (!empty($wpfc['wpFastestCacheCombineJs']) || !empty($wpfc['wpFastestCacheCombineJsPowerFul']) || !empty($wpfc['wpFastestCacheRenderBlocking']))) {
        $s[] = array('bilgi', 'WP Fastest Cache\'te "JS birleştir / Render Blocking JS" açık: Hazırlık kapatır (Geri al geri açar).');
    }
    if (is_file(ABSPATH . 'robots.txt')) $s[] = array('bilgi', 'Sunucuda robots.txt dosyası var; Hazırlık düzeltir (eskisini saklar, Geri al geri yükler).');
    $y = hlk_yedek();
    if (!empty($y['zaman'])) $s[] = array('bilgi', 'Ayar yedeği var (' . wp_date('d.m.Y H:i', $y['zaman']) . '): "Her şeyi geri al" Hazırlıktan önceki ayarlara döner.');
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
    if (function_exists('set_time_limit')) @set_time_limit(300);
    $adim = isset($_POST['adim']) ? sanitize_key($_POST['adim']) : '';
    $dil = isset($_POST['dil']) ? sanitize_key($_POST['dil']) : '';
    $bas = isset($_POST['bas']) ? max(0, (int) $_POST['bas']) : 0;
    if ($dil && !in_array($dil, explode(',', HLK_DILLER), true)) wp_send_json_error('dil');
    try {
        switch ($adim) {
            case 'hazirlik':
                $kapat = isset($_POST['kapat']) ? array_map('sanitize_text_field', (array) wp_unslash($_POST['kapat'])) : array();
                $r = hlk_hazirlik($kapat); break;
            case 'sayfalar_say':
                $hazir = hlk_wpml() ? in_array($dil, hlk_etkin_diller_taze(), true) : $dil === 'tr';
                wp_send_json_success(array('adet' => $hazir ? count(hlk_sayfa_listesi($dil)) : 1, 'parca' => HLK_PARCA));
            case 'sayfalar': $r = hlk_sayfalar_kur($dil, $bas, HLK_PARCA); break;
            case 'ana': $r = hlk_ana_kur($dil); break;
            case 'kontrol_say': wp_send_json_success(array('adet' => count(hlk_kontrol_listesi($dil))));
            case 'kontrol': $r = hlk_kontrol($dil, $bas, 4); break;
            case 'test404': $r = hlk_404_testi(); break;
            case 'geri_al': $r = hlk_geri_al($devam); break;
            default: wp_send_json_error('adim');
        }
    } catch (\Throwable $e) {
        $r = array(array('hata', 'Beklenmeyen hata: ' . $e->getMessage() . ' (' . basename($e->getFile()) . ':' . $e->getLine() . ')'));
    }
    wp_send_json_success(array('satirlar' => $r, 'devam' => !empty($devam)));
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

function hlk_eklenti_notu($grup, $ne) {
    $m = array(
        'cerez' => array('acik' => ' Sayfalarda iki çerez şeridi görünebilir.', 'kapandi' => 'yeni çerez şeridi başlık kodunda',
            'neden' => 'çerez eklentisi. Yeni sayfaların kendi çerez şeridi var; iki şerit çıkmasın diye kapatılır. Dikkat: bu eklenti YouTube, Facebook pikseli gibi başka kodları da izne bağlıyorsa onlar kapatınca izinsiz çalışabilir.'),
        'whatsapp' => array('acik' => ' Sayfalarda iki WhatsApp düğmesi görünebilir.', 'kapandi' => 'sayfalarda kendi WhatsApp düğmesi var',
            'neden' => 'WhatsApp düğmesi. Yeni sayfalarda kendi WhatsApp düğmesi var; iki düğme çıkmasın diye kapatılır.'),
        'yon404' => array('acik' => ' Olmayan adresler ana sayfaya gitmeye devam eder.', 'kapandi' => 'olmayan adresler artık hata sayfası verir; eski dil ana sayfalarını bu eklenti yönlendirir',
            'neden' => 'olmayan her adresi ana sayfaya gönderiyor; Google bunu hata sayar. Eski dil ana sayfalarının yönlendirmesi bu eklentide hazırdır.'),
        'yz' => array('acik' => '', 'kapandi' => 'site hiçbir yapay zekâ servisine bağlı çalışmaz',
            'neden' => 'yapay zekâ bağlantısı. Yeni site kullanmıyor.'),
    );
    return $m[$grup][$ne];
}

function hlk_kapat_kutulari() {
    $e = hlk_cakisan_eklentiler();
    if (!$e) return '<p style="max-width:900px;color:#555">Kapatılacak eklenti bulunamadı.</p>';
    $o = '<fieldset style="max-width:900px;border:1px solid #ccd0d4;background:#fff;padding:8px 14px;margin:8px 0"><legend style="font-weight:600;padding:0 4px">Hazırlık şu eklentileri KAPATACAK (istemediğinizin işaretini kaldırın; "Her şeyi geri al" yeniden açar)</legend>';
    foreach ($e as $dosya => $x) {
        $neden = hlk_eklenti_notu($x['grup'], 'neden');
        $o .= '<p style="margin:6px 0"><label><input type="checkbox" class="hlk-kapat" value="' . esc_attr($dosya) . '" checked> <b>' . esc_html($x['ad']) . '</b> kapatılsın: ' . esc_html($neden) . '</label></p>';
    }
    return $o . '</fieldset>';
}

function hlk_sayfa() {
    $ikon = array('tamam' => '✅', 'uyari' => '⚠️', 'hata' => '❌', 'bilgi' => 'ℹ️');
    echo '<div class="wrap"><h1>HijyenLab Kurulum <small style="font-size:13px;color:#666">sürüm ' . HLK_SURUM . (HLK_PAKET ? ' · paket ' . HLK_PAKET : '') . ' · ' . count(hlk_sayfalar()) . ' sayfa</small></h1>';
    echo '<p style="max-width:900px">Bu eklenti yeni HijyenLab sitesini kurar: 11 dilde ürün sayfaları, blog ve yazılar, ana sayfalar; Google başlıkları (Yoast), dil bağlantıları (WPML), görseller, çerez izni ve Google Analytics. '
        . 'Aynı düğmeye ikinci kez basmak bir şeyi çoğaltmaz, yalnızca günceller; elle değiştirdiğiniz sayfalara dokunmaz. <b>Başlamadan önce sitenin tam yedeğini alın; mümkünse önce bir deneme (staging) kopyasında deneyin.</b></p>';
    echo '<h2>Ön kontrol</h2><ul style="max-width:900px">';
    foreach (hlk_durum() as $d) echo '<li>' . $ikon[$d[0]] . ' ' . esc_html($d[1]) . '</li>';
    echo '</ul>';
    echo '<h2>Tek düğme</h2>' . hlk_kapat_kutulari() . '<p><button id="hlk-hepsi" class="button button-primary button-hero">Hepsini kur (yaklaşık 15–25 dakika)</button></p>';
    echo '<p style="max-width:900px;color:#555">Sırası: 1) Hazırlık → 2) her dilde ürün sayfaları ve blog → 3) her dilde ana sayfa (sayfaları eksik kalan dilde ana sayfa değiştirilmez, eskisi durur) → 4) her sayfanın açılıp açılmadığının kontrolü. Sekmeyi kapatmayın; bitince aşağıda özet çıkar. '
        . 'Yarıda kalırsa düğmeye yeniden basın; kurulmuş olanlar yalnızca güncellenir, yarım kalanlar (taslak) tamamlanır.</p>';
    echo '<h2>Dil dil</h2><p><button class="button hlk-tek" data-adim="hazirlik">1. Hazırlık (bütün site; yukarıdaki kutulara bakar)</button></p><div id="hlk-tablo">' . hlk_durum_tablosu() . '</div>';
    echo '<h2>Sonuç</h2><div id="hlk-ozet" style="max-width:900px;font-size:14px;margin-bottom:8px"></div><div id="hlk-log" role="log" aria-live="polite" style="max-width:900px;max-height:520px;overflow:auto;background:#fff;border:1px solid #ccd0d4;padding:10px;font:13px/1.6 monospace;white-space:pre-wrap">Henüz bir şey yapılmadı.</div>';
    echo '<h2 style="margin-top:32px">Geri al</h2><p><button id="hlk-geri" class="button">Her şeyi geri al</button> <span style="color:#666;display:inline-block;max-width:760px">Eklentinin kurduğu sayfalar çöp kutusuna gider, ana sayfalar eski hâline döner; kapatılan eklentiler ve WPCode kodu yeniden açılır; site sloganı, Yoast ayarları ve açıklamaları, canonical değerleri, WPML dilleri ve hreflang ayarı, robots.txt ve llms.txt Hazırlıktan önceki hâline döner. Kopyalanan görseller klasörde kalır (zararsız).</span></p></div>';
    $diller = wp_json_encode(explode(',', HLK_DILLER));
    $n = wp_create_nonce('hlk');
    $ik = wp_json_encode($ikon);
    echo <<<JS
<script>
(function(){
var D=$diller, N='$n', IK=$ik, log=document.getElementById('hlk-log'), ozet=document.getElementById('hlk-ozet'), say={tamam:0,uyari:0,hata:0,bilgi:0}, mesgul=false;
function yaz(t){ if(log.textContent==='Henüz bir şey yapılmadı.')log.textContent=''; log.textContent+=t+'\\n'; log.scrollTop=log.scrollHeight; }
function ist(adim,dil,bas){ var f=new FormData(); f.append('action','hlk_islem'); f.append('n',N); f.append('adim',adim); if(dil)f.append('dil',dil); if(bas!=null)f.append('bas',bas);
  if(adim==='hazirlik') document.querySelectorAll('.hlk-kapat:checked').forEach(function(c){ f.append('kapat[]',c.value); });
  var k=new AbortController(), sure=setTimeout(function(){k.abort();},360000); // 6 dakika yanıt yoksa bağlantı kopmuş say
  return fetch(ajaxurl,{method:'POST',body:f,credentials:'same-origin',signal:k.signal}).then(function(r){return r.text();}).finally(function(){clearTimeout(sure);}).then(function(t){ var j; try{j=JSON.parse(t);}catch(e){ return {success:false,data:'Sunucu yanıtı okunamadı (zaman aşımı ya da PHP hatası): '+t.replace(/<[^>]+>/g,' ').slice(0,300)}; } return j; }); }
function isle(j,etiket){ if(!j.success){ say.hata++; yaz('❌ '+etiket+': '+(j.data||'hata')); return; } (j.data.satirlar||[]).forEach(function(s){ say[s[0]]=(say[s[0]]||0)+1; yaz(IK[s[0]]+' '+s[1]); }); }
async function parcali(say_adim,adim,dil,P){ var j=await ist(say_adim,dil); if(!j.success){isle(j,dil);return;} P=j.data.parca||P; var n=Math.max(1,j.data.adet); for(var b=0;b<n;b+=P){ isle(await ist(adim,dil,b),dil+' '+adim); } }
async function calis(adim,dil){ yaz('— '+(dil?dil.toUpperCase()+' · ':'')+adim+' …');
  if(adim==='kontrol'){ await parcali('kontrol_say','kontrol',dil,4); if(dil==='tr') isle(await ist('test404'),'404 testi'); return; }
  if(adim==='sayfalar') return parcali('sayfalar_say','sayfalar',dil,7);
  if(adim==='geri_al'){ for(var j,i=0;i<300;i++){ j=await ist(adim); isle(j,adim); if(!j.success||!j.data.devam)return; } return; }
  isle(await ist(adim,dil),adim); }
function bitti(){ ozet.innerHTML='<b>Bitti.</b> ✅ '+say.tamam+' · ⚠️ '+say.uyari+' · ❌ '+say.hata+(say.hata||say.uyari?' — ⚠️ ve ❌ satırlarını okuyun; çoğu ne yapılacağını söyler.':' — sorun yok.'); mesgul=false; fetch(location.href,{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){ var m=t.match(/<div id="hlk-tablo">([\\s\\S]*?)<\\/div>/); if(m){ document.getElementById('hlk-tablo').innerHTML=m[1]; bagla(); } }); }
function koptu(){ say.hata++; yaz('❌ Bağlantı koptu: sunucudan yanıt gelmedi. İşlem burada durdu.'); ozet.innerHTML='<b>Durdu.</b> ❌ Bağlantı koptu. İnterneti kontrol edip bir dakika bekleyin, sonra aynı düğmeye yeniden basın. Yapılmış olanlar çoğalmaz, yalnızca güncellenir.'; mesgul=false; }
function durdu(){ ozet.innerHTML='<b>Durdu.</b> ❌ Hazırlık hata verdi. Yeni sayfalar kurulmadı, ana sayfalar değiştirilmedi. Aşağıdaki ❌ satırlarını okuyun, sorunu giderip "Hepsini kur" düğmesine yeniden basın.'; mesgul=false; }
async function yurut(is){ if(!basla())return; try{ if(await is()==='dur'){ durdu(); return; } }catch(e){ koptu(); return; } bitti(); }
function basla(){ if(mesgul)return false; mesgul=true; say={tamam:0,uyari:0,hata:0,bilgi:0}; ozet.textContent='Çalışıyor… sekmeyi kapatmayın.'; return true; }
document.getElementById('hlk-hepsi').onclick=function(){ yurut(async function(){ await calis('hazirlik'); if(say.hata) return 'dur'; var atla={},i,h; for(i=0;i<D.length;i++){ h=say.hata; await calis('sayfalar',D[i]); if(say.hata>h) atla[D[i]]=1; } for(i=0;i<D.length;i++){ if(atla[D[i]]) yaz('⚠️ '+D[i].toUpperCase()+' ana sayfası DEĞİŞTİRİLMEDİ, eskisi duruyor: bu dilin sayfalarında hata var. Önce "Sayfaları kur", sonra "Ana sayfayı değiştir".'),say.uyari++; else await calis('ana',D[i]); } for(i=0;i<D.length;i++) await calis('kontrol',D[i]); }); };
function bagla(){ document.querySelectorAll('.hlk-tek').forEach(function(b){ b.onclick=function(){ if(b.dataset.adim==='ana' && !confirm(b.dataset.dil.toUpperCase()+' ana sayfası yeni tasarımla değiştirilsin mi? (Eskisi yedeklenir.)'))return; yurut(function(){ return calis(b.dataset.adim,b.dataset.dil); }); }; }); }
bagla();
document.getElementById('hlk-geri').onclick=function(){ if(!confirm('Eklentinin kurduğu bütün sayfalar çöp kutusuna taşınsın; ana sayfalar, kapatılan eklentiler ve Hazırlığın değiştirdiği ayarlar eski hâline dönsün mü?'))return; yurut(function(){ return calis('geri_al'); }); };
})();
</script>
JS;
}

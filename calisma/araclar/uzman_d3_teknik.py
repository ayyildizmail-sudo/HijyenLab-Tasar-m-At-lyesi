# Denetim-3 (10.12.2026) · teknik/metin grubu. son_duzeltmeler.py kancası; tekrar çalıştırmak güvenlidir.
#  1) Çerez: analiz izni yoksa/geri alınınca _ga, _ga_*, _gid, _gcl_* çerezleri silinir
#     (başlık kodu, eski çerez-head bloğu, ana sayfa ve bölüm dosyalarındaki çerez betiği, önizleme).
#  2) Form: WhatsApp penceresi engellenirse aynı sekmede açılır (window.open → location.href).
#     Sunucu tarafı (hijyenlab-form-eposta.php): doldurma süresi zorunlu (< 3 sn ya da yoksa sessiz "tamam"),
#     IP başına 10 dakikada 5 gönderim, IP yalnızca tuzlu özetle (HMAC-SHA256) anahtar olur, düz IP saklanmaz.
#  3) Yazı tipi: Blinker yerelden (teslim/gorseller/blinker-*.woff2, font-display:swap, OFL lisans dosyası);
#     önizlemede Google Fonts Blinker bağlantısı kalkar, RU/EL/BG'de Commissioner tek kez yüklenir.
#  4) Teslim süresi (TR): "25 gün" her yerde üretim + teslim anlamında.
import os, re, glob, shutil

AKTIF = True
BURA = os.path.dirname(os.path.abspath(__file__))
FONT_KAYNAK = os.path.join(BURA, '..', 'yazi-tipi')   # depoya alınan woff2 + OFL
DILLER = 'tr en de fr es ru ro ar el bg it'.split()
P = 'https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/'


def aktif():
    return AKTIF


# ---------------- 1) çerez silme ----------------
SIL_GOVDE = ("try{var h=location.hostname,d=['',h,'.'+h.replace(/^www\\./,''),'hijyenlab.com','.hijyenlab.com'];"
             "document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();"
             "if(/^(_ga(_.+)?|_gid|_gcl_.+)$/.test(n))d.forEach(function(x){document.cookie=n+'=; Max-Age=0; path=/'+(x?'; domain='+x:'');});});}catch(e){}")
SIL_FN = "window.hlCerezSil=function(){" + SIL_GOVDE + "};"
BASLIK_ESKI = "gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);"
BASLIK_YENI = (BASLIK_ESKI + "\n/* Analiz izni yoksa (ya da geri alındıysa) Google çerezleri silinir. */" + SIL_FN +
               "try{var hlx=JSON.parse(localStorage.getItem('hl-cerez')||'null');if(hlx&&!hlx.a)hlCerezSil();}catch(e){}")
SEC_ESKI = "function sec(x){try{localStorage.setItem('hl-cerez',"
SEC_YENI = "function sec(x){if(!x&&window.hlCerezSil)hlCerezSil();try{localStorage.setItem('hl-cerez',"
UYGULA_ESKI = "function uygula(v){gtag('consent','update',"
UYGULA_YENI = "function uygula(v){if(!v.a){" + SIL_GOVDE + "}gtag('consent','update',"


def cerez(t):
    if 'hlCerezSil' not in t and BASLIK_ESKI in t:
        t = t.replace(BASLIK_ESKI, BASLIK_YENI, 1)
    if SEC_ESKI in t:
        t = t.replace(SEC_ESKI, SEC_YENI)
    if UYGULA_ESKI in t:
        t = t.replace(UYGULA_ESKI, UYGULA_YENI)
    return t


# ---------------- 2) form ----------------
WA_ESKI = "window.open(u,'_blank','noopener');"
WA_YENI = "var w=window.open(u,'_blank');if(w){try{w.opener=null;}catch(x){}}else{location.href=u;}"


def form_js(t):
    return t.replace(WA_ESKI, WA_YENI)


PHP_DEG = [
    (" *   - Doldurma süresi (sure, milisaniye) gönderildiyse ve 3 saniyeden kısaysa robottur (aynı şekilde).\n"
     " *   - Aynı IP'den 10 dakikada en fazla 8 gönderim (cömert tutuldu: aynı ağdaki/proxy arkasındaki ziyaretçiler\n"
     " *     birbirini kilitlemesin) ve sitenin tamamı için günde en fazla 150 e-posta (e-posta bombardımanına karşı tavan).",
     " *   - Doldurma süresi (sure, milisaniye) yoksa ya da 3 saniyeden kısaysa robottur (aynı şekilde). Sayfa önbelleğiyle\n"
     " *     çakışmasın diye nonce kullanılmaz.\n"
     " *   - Aynı IP'den 10 dakikada en fazla 5 gönderim ve sitenin tamamı için günde en fazla 150 e-posta. IP adresi\n"
     " *     saklanmaz: sayaç anahtarı, IP'nin sitenin gizli anahtarıyla alınmış özetidir (HMAC-SHA256), 10 dakikada silinir."),
    ("    // 3) Doldurma süresi: sayfa açıldıktan sonra 3 saniyeden kısa sürede gönderilen form robottur.\n"
     "    //    (Sayfa \"sure\" alanını henüz göndermiyorsa bu denetim atlanır.)\n"
     "    $sure = $r->get_param('sure');\n"
     "    if ($sure !== null && $sure !== '' && (int) $sure < 3000) return $sessiz_tamam;",
     "    // 3) Doldurma süresi: sayfa açıldıktan sonra 3 saniyeden kısa sürede gönderilen (ya da süre bilgisi\n"
     "    //    olmayan) form robottur. Nonce yok: sayfalar önbellekten gelir, nonce bayatlar.\n"
     "    $sure = $r->get_param('sure');\n"
     "    if ($sure === null || $sure === '' || !is_numeric($sure) || (int) $sure < 3000) return $sessiz_tamam;"),
    ("    // 4) Hız sınırı: IP başına 10 dakikada 8, site geneli günde 150 gönderim\n"
     "    $ip  = isset($_SERVER['REMOTE_ADDR']) ? (string) $_SERVER['REMOTE_ADDR'] : '';\n"
     "    $key = 'hl_form_' . md5($ip);\n"
     "    $say = (int) get_transient($key);\n"
     "    if ($say >= 8) return",
     "    // 4) Hız sınırı: IP başına 10 dakikada 5, site geneli günde 150 gönderim. Düz IP hiçbir yere yazılmaz.\n"
     "    $ip  = isset($_SERVER['REMOTE_ADDR']) ? (string) $_SERVER['REMOTE_ADDR'] : '';\n"
     "    $key = 'hl_form_' . substr(hash_hmac('sha256', $ip, wp_salt('nonce')), 0, 32);\n"
     "    $say = (int) get_transient($key);\n"
     "    if ($say >= 5) return"),
]


def form_php(t):
    for e, y in PHP_DEG:
        if e in t:
            t = t.replace(e, y, 1)
    return t


# ---------------- 3) yazı tipi ----------------
ARALIK = {'latin': 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
          'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF'}
FONTLAR = [f'blinker-{w}-{a}.woff2' for w in (400, 600, 700) for a in ('latin', 'latin-ext')]


def font_css(taban):
    r = ''.join("@font-face{font-family:'Blinker';font-style:normal;font-weight:%d;font-display:swap;src:url(%s%s) format('woff2');unicode-range:%s}"
                % (int(f.split('-')[1]), taban, f, ARALIK[f.split('-', 2)[2][:-6]]) for f in FONTLAR)
    return ('<style id="hl-blinker">/* Blinker · SIL Open Font License 1.1 · lisans: ' + taban + 'blinker-OFL.txt */' + r + '</style>')


BLINKER_LINK = re.compile(r'<link href="https://fonts\.googleapis\.com/css2\?family=Blinker:[^"]*" rel="stylesheet">')
COMM_LINK = '<link href="https://fonts.googleapis.com/css2?family=Commissioner:wght@400;600;700&display=swap" rel="stylesheet">'


def font_baslik(t):
    """Başlık kodu: yerel Blinker @font-face (sitede /wp-content/uploads/hijyenlab-site/)."""
    if 'id="hl-blinker"' in t:
        return t
    i = t.find('<script>')
    return t[:i] + font_css('/wp-content/uploads/hijyenlab-site/') + '\n' + t[i:] if i >= 0 else t


def font_onizleme(t):
    # uzman_ana önizleme kökünü atolye.hijyenlab.com'a çevirir; yazı tipi önizleme görsel klasöründe kalmalı (10.12)
    t = t.replace('https://atolye.hijyenlab.com/site-gorsel/', P + 'site-gorsel/')
    if BLINKER_LINK.search(t):
        t = BLINKER_LINK.sub(lambda m: '' if 'id="hl-blinker"' in t else font_css(P + 'site-gorsel/'), t, count=1)
        t = BLINKER_LINK.sub('', t)
    if COMM_LINK in t and 'rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Commissioner' in t:
        t = t.replace(COMM_LINK, '')
    return t


def font_dosyalari(T):
    hedef = T + '/gorseller'
    for f in FONTLAR + ['blinker-OFL.txt']:
        k = os.path.join(FONT_KAYNAK, f)
        h = os.path.join(hedef, f)
        if os.path.exists(k) and (not os.path.exists(h) or open(k, 'rb').read() != open(h, 'rb').read()):
            shutil.copy2(k, h)


# ---------------- 4) teslim süresi (TR) ----------------
IC = '<a class="ic-l" href="/#hl-atolye-uygulama">tasarım</a>'
SURE_TR = [
    ('Üretim süresi: tasarım onayından sonra yaklaşık 25 gün', 'Üretim ve teslim: tasarım onayından sonra yaklaşık 25 gün'),
    ('Onaydan yaklaşık 25 gün sonra ürünleriniz yolda;', 'Onaydan sonra yaklaşık 25 gün içinde ürünleriniz elinizde;'),
    ('Logolu siparişte üretim, ' + IC + ' onayından sonra yaklaşık 25 gün sürer;',
     'Logolu siparişte üretim ve teslim, ' + IC + ' onayından sonra yaklaşık 25 gün sürer;'),
    ('verirken üretimin ' + IC + ' onayından sonra yaklaşık 25 gün, tekrar siparişte yaklaşık 20 gün sürdüğünü',
     'verirken üretim ve teslimin ' + IC + ' onayından sonra yaklaşık 25 gün, tekrar siparişte yaklaşık 20 gün sürdüğünü'),
    ('<tr><td>Üretim süresi</td><td>Onaydan sonra yaklaşık 25 gün', '<tr><td>Üretim ve teslim</td><td>Onaydan sonra yaklaşık 25 gün'),
    ('<tr><td>Üretim</td><td>Onaydan sonra yaklaşık 25 gün</td>', '<tr><td>Üretim ve teslim</td><td>Onaydan sonra yaklaşık 25 gün</td>'),
    ('Üretim tasarım onayından sonra yaklaşık 25 gün sürer.', 'Üretim ve teslim, tasarım onayından sonra yaklaşık 25 gün sürer.'),
]


def sure_tr(t):
    for e, y in SURE_TR:
        t = t.replace(e, y)
    return t


# ---------------- uygula ----------------
def _isle(f, yaz, *fns):
    if not os.path.exists(f):
        return
    eski = open(f, encoding='utf-8').read()
    t = eski
    for fn in fns:
        t = fn(t)
    if t != eski:
        yaz(f, t, eski)


def uygula(T, yaz, ekler):
    # başlık kodu ve eski çerez bloğu
    _isle(T + '/hijyenlab-baslik-kodu.html', yaz, cerez, font_baslik)
    _isle(T + '/hijyenlab-cerez-head.html', yaz, cerez)
    # ana sayfalar + bölüm dosyaları (kök: TR, <dil>/: diğer diller)
    for f in sorted(glob.glob(T + '/hijyenlab-*.html') + glob.glob(T + '/[a-z][a-z]/hijyenlab-*.html')):
        if f.endswith(('baslik-kodu.html', 'cerez-head.html')):
            continue
        tr = os.path.dirname(f) == T.rstrip('/')
        _isle(f, yaz, cerez, form_js, *( [sure_tr] if tr else []))
    # TR ürün sayfaları ve blog
    for f in sorted(glob.glob(T + '/yeni-sayfalar/tr/*.html') + glob.glob(T + '/blog/*.html')):
        _isle(f, yaz, sure_tr)
    # form sunucu kodu
    _isle(T + '/hijyenlab-form-eposta.php', yaz, form_php)
    # yazı tipi dosyaları
    font_dosyalari(T)
    # önizleme (atölye klasörü cok-dil hariç)
    for ek in ekler:
        for f in sorted(glob.glob(ek + '/**/*.html', recursive=True)):
            if '/cok-dil/' in f:
                continue
            _isle(f, yaz, cerez, form_js, font_onizleme, sure_tr)

# -*- coding: utf-8 -*-
# 01.01.2027 (kullanıcı onayı): WhatsApp hazır mesajları rica etmeyen, kısa ve doğal cümle oldu (11 dil).
# Ana sayfa + blog: genel mesaj. Ürün sayfaları: ürünün adıyla. "Logomu gönderiyorum" ve "tekrar sipariş" mesajlarına dokunmaz.
# Tekrar çalıştırmak güvenlidir. Sonra: python3 araclar/yap.py
import glob, os, re
from urllib.parse import quote, unquote
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/kaynak/sayfalar/'
S = ('genel', 'rulo', 'katli', 'mendil', 'oshibori', 'isitici', 'sicak-soguk')
M = {
 'tr': ('Merhaba, {} için yazıyorum.', 'ürünleriniz', 'logolu rulo ıslak havlu', 'logolu katlı ıslak havlu', 'logolu ıslak mendil', 'logolu oshibori', 'ıslak havlu ısıtıcısı', 'sıcak ve soğuk havlu servisi'),
 'en': ("Hello, I'm writing about {}.", 'your products', 'custom-printed rolled wet towels', 'custom-printed folded wet towels', 'custom-printed wet wipes', 'custom-printed oshibori', 'the hot towel warmer', 'hot and cold towel service'),
 'de': ('Guten Tag, ich schreibe Ihnen wegen {}.', 'Ihrer Produkte', 'gerollter Feuchttücher mit Logo', 'gefalteter Feuchttücher mit Logo', 'Erfrischungstüchern mit Logo', 'Oshibori mit Logo', 'des Heißtuchwärmers', 'heißer und kalter Tücher'),
 'fr': ('Bonjour, je vous écris au sujet {}.', 'de vos produits', 'des serviettes humides roulées personnalisées', 'des serviettes humides pliées personnalisées', 'des lingettes humides personnalisées', 'des oshibori personnalisés', 'du réchauffeur de serviettes chaudes', 'du service de serviettes chaudes et froides'),
 'es': ('Hola, les escribo por {}.', 'sus productos', 'las toallas húmedas enrolladas con logotipo', 'las toallas húmedas plegadas con logotipo', 'las toallitas húmedas con logotipo', 'los oshibori con logotipo', 'el calentador de toallas húmedas', 'el servicio de toallas calientes y frías'),
 'it': ('Buongiorno, vi scrivo per {}.', 'i vostri prodotti', 'le salviette rinfrescanti arrotolate personalizzate', 'le salviette rinfrescanti piegate personalizzate', 'le salviettine umidificate personalizzate', 'gli oshibori personalizzati', 'il riscaldatore per salviette', 'il servizio di salviette calde e fredde'),
 'ru': ('Здравствуйте! Пишу по поводу {}.', 'вашей продукции', 'свёрнутых влажных полотенец с логотипом', 'сложенных влажных полотенец с логотипом', 'влажных салфеток с логотипом', 'осибори с логотипом', 'подогревателя влажных полотенец', 'подачи горячих и холодных полотенец'),
 'ro': ('Bună ziua, vă scriu în legătură cu {}.', 'produsele dumneavoastră', 'șervețelele umede rulate cu logo', 'șervețelele umede pliate cu logo', 'șervețelele umede în plic cu logo', 'oshibori cu logo', 'încălzitorul de șervețele umede', 'servirea șervețelelor calde și reci'),
 'el': ('Γεια σας, σας γράφω για {}.', 'τα προϊόντα σας', 'τις τυλιγμένες υγρές πετσέτες με λογότυπο', 'τις διπλωμένες υγρές πετσέτες με λογότυπο', 'τα υγρά μαντηλάκια με λογότυπο', 'τα οσιμπόρι με λογότυπο', 'τον θερμαντήρα υγρών πετσετών', 'το σερβίρισμα ζεστής και κρύας πετσέτας'),
 'bg': ('Здравейте, пиша Ви относно {}.', 'Вашите продукти', 'навитите мокри кърпи с лого', 'сгънатите мокри кърпи с лого', 'мокрите кърпички с лого', 'ошибори с лого', 'нагревателя за мокри кърпи', 'сервирането на топли и студени кърпи'),
 'ar': ('مرحبًا، أكتب إليكم بخصوص {}.', 'منتجاتكم', 'المناشف المبللة الملفوفة المطبوعة بالشعار', 'المناشف المبللة المطوية المطبوعة بالشعار', 'المناديل المبللة المطبوعة بالشعار', 'الأوشيبوري المطبوع بالشعار', 'جهاز تسخين المناشف المبللة', 'خدمة المناشف الساخنة والباردة'),
}
# dokunulmayacaklar: logo gönderme ("Ürün: | Adet:") ve tekrar sipariş ("Firma:") — ikisi de iki nokta + boşlukla biter
n = f_say = 0
for f in sorted(glob.glob(K + '**/*.html', recursive=True)):
    r = os.path.relpath(f, K)
    m = re.match(r'hijyenlab-ana-sayfa-(\w\w)\.html$', r)
    u = re.match(r'yeni-sayfalar/(\w\w)/hijyenlab-(.+)-\w\w\.html$', r)
    b = re.match(r'blog-diller/(\w\w)/', r)
    d = m.group(1) if m else u.group(1) if u else b.group(1) if b else 'tr'
    k = u.group(2) if u else 'genel'
    yeni = quote(M[d][0].format(M[d][1 + S.index(k)]), safe='')
    t = open(f, encoding='utf-8').read()
    def degis(x):
        global n
        if unquote(x.group(2)).endswith((': ', ':')): return x.group(0)
        if x.group(2) != yeni: n += 1
        return x.group(1) + yeni
    y = re.sub(r'(wa\.me/905425699869\?text=)([^"\'<\s]*)', degis, t)
    if y != t: open(f, 'w', encoding='utf-8').write(y); f_say += 1
print(f_say, 'sayfa,', n, 'bağlantı')

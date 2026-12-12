# -*- coding: utf-8 -*-
# 09.12.2026 Atölye entegrasyonu (atölye dalı: ozellik/denetim-duzeltmeleri):
#  1) Ana sayfa ürün kartındaki "Bu ürünle fiyat alın" atölyeyi o ürün seçili açar (?urun=<kod>).
#     Atölye kapalıysa o ürünle açılır; açıkken önce yeniden yüklemeden geçer (atölye mesajı), eski atölyede yeniden yükler (logo varsa onay).
#  2) Atölyenin iframe içinden gönderdiği ölçüm olayları (postMessage, type 'hl_atolye') GA'ya ve dataLayer'a yazılır.
#     Yalnız https://atolye.hijyenlab.com kaynağı kabul edilir; izin kararını mevcut ölçüm gibi GTM/consent verir.
#     Olaylar: hl_atolye_logo, hl_atolye_urun, hl_atolye_teklif (hl_adim: teklif_gorseli | talep);
#     hl_adim 'talep' olduğunda ayrıca hl_atolye_talep gönderilir (gerçek talep, anahtar olay olarak işaretlenir).
import re, glob, os, json

AKTIF = True
KODLAR = ('BM12', 'BM11', 'BM13', 'BM15', 'BM21', 'BM545', 'OSHIBORI')

ESKI_AC = "function ac(){if(!f||f.getAttribute('src'))return;f.setAttribute('src',f.getAttribute('data-src'));f.hidden=false;if(b)b.remove();}"
# Atölye kapalıysa basılan ürünle açılır. Açıkken başka ürüne basılırsa o ürünle yeniden yüklenir; müşteri atölyeye logo
# yüklemişse (hl_atolye_logo olayı geldiyse) tasarımı silineceği için önce sayfa dilinde onay sorulur (kullanıcı kararı 09.12).
ONAY = {'tr': 'Atölyedeki tasarımınız silinecek. Bu ürünle yeniden başlamak istiyor musunuz?',
        'en': 'Your design in the studio will be cleared. Start again with this product?',
        'de': 'Ihr Entwurf im Atelier wird gelöscht. Mit diesem Produkt neu beginnen?',
        'fr': 'Votre création dans l’atelier sera effacée. Recommencer avec ce produit ?',
        'es': 'Se borrará su diseño en el taller. ¿Empezar de nuevo con este producto?',
        'ru': 'Ваш дизайн в студии будет удалён. Начать заново с этим товаром?',
        'ro': 'Designul dumneavoastră din atelier va fi șters. Începeți din nou cu acest produs?',
        'ar': 'سيتم حذف تصميمكم في الاستوديو. هل تريدون البدء من جديد بهذا المنتج؟',
        'el': 'Το σχέδιό σας στο εργαστήριο θα διαγραφεί. Να ξεκινήσετε ξανά με αυτό το προϊόν;',
        'bg': 'Дизайнът Ви в ателието ще бъде изтрит. Да започнете отначало с този продукт?',
        'it': 'Il vostro progetto nel laboratorio verrà cancellato. Ricominciare con questo prodotto?'}
V2_AC = ("function ac(u){if(!f)return;var s=f.getAttribute('data-src');if(u&&/^[A-Za-z0-9]+$/.test(u))s+='&urun='+encodeURIComponent(u);"
           "var o=f.getAttribute('src');if(o&&(!u||o===s))return;"
           "if(o&&window.hl_atolye_logo_var&&!window.confirm(document.documentElement.getAttribute('data-hl-onay')||'OK?'))return;"
           "window.hl_atolye_logo_var=0;f.setAttribute('src',s);f.hidden=false;if(b)b.remove();}")
# v3 (09.12): atölye açıkken önce yeniden yüklemeden geçiş denenir: {type:'hl_site',komut:'urun',urun} → atölye
# 'hl_atolye_urun_hazir' (hl_sonuc tamam|gecersiz) ile yanıtlar. 800 ms içinde yanıt yoksa (eski atölye) yeniden yükleme + onay.
V3_AC = ("var su='',bek=null;window.addEventListener('message',function(e){if(!f||!bek||e.source!==f.contentWindow)return;var m=e.data;"
           "if(m&&m.type==='hl_atolye'&&m.event==='hl_atolye_urun_hazir'){var x=bek;bek=null;x(m.params||{});}});"
           "function ac(u){if(!f)return;var k=(u&&/^[A-Za-z0-9]+$/.test(u))?u.toUpperCase():'',s=f.getAttribute('data-src')+(k?'&urun='+k:''),o=f.getAttribute('src');"
           "if(!o){su=k;f.setAttribute('src',s);f.hidden=false;if(b)b.remove();return;}"
           "if(!k||k===su)return;var bitti=0;"
           "function eski(){if(bitti)return;bitti=1;bek=null;"
           "if(window.hl_atolye_logo_var&&!window.confirm(document.documentElement.getAttribute('data-hl-onay')||'OK?'))return;"
           "window.hl_atolye_logo_var=0;su=k;f.setAttribute('src',s);}"
           "bek=function(p){if(bitti)return;bitti=1;if(p.hl_sonuc==='tamam')su=k;};"
           "try{f.contentWindow.postMessage({type:'hl_site',komut:'urun',urun:k},new URL(o,location.href).origin);}catch(x){}"
           "setTimeout(eski,800);}")
V4_AC = ("var su='',bek=null;window.addEventListener('message',function(e){if(!f||!bek||e.source!==f.contentWindow)return;var m=e.data;"
           "if(m&&m.type==='hl_atolye'&&m.event==='hl_atolye_urun_hazir'){var x=bek;bek=null;x(m.params||{});}});"
           "function ac(u){if(!f)return;var k=(u&&/^[A-Za-z0-9]+$/.test(u))?u.toUpperCase():'',s=f.getAttribute('data-src')+(k?'&urun='+k:''),o=f.getAttribute('src');"
           "if(!o){su=k;f.setAttribute('src',s);f.hidden=false;if(b)b.remove();return;}"
           "if(!k||k===su)return;var bitti=0;"
           "function eski(){if(bitti)return;bitti=1;bek=null;"
           "if(window.hl_atolye_logo_var&&!window.confirm(document.documentElement.getAttribute('data-hl-onay')||'OK?'))return;"
           "window.hl_atolye_logo_var=0;su=k;f.setAttribute('src',s);}"
           "bek=function(p){if(bitti)return;if(p.hl_sonuc==='tamam'){bitti=1;su=k;}else eski();};"
           "try{f.contentWindow.postMessage({type:'hl_site',komut:'urun',urun:k},new URL(o,location.href).origin);}catch(x){}"
           "setTimeout(eski,800);}")
# v5 (10.12, atölye commit 68526d2): yeni olaylar GA'ya gitmez, yalnız iframe'in kendi penceresinden kabul edilir.
#  hl_atolye_yukseklik {yukseklik}: içerik görünür alandan kısaysa çerçeve içeriğe göre kısalır (boşluk kalmaz; 400 px altı açılış değeri yok sayılır);
#    çerçeve hiçbir zaman CSS'teki üst sınırı (telefonda ekran, tablette 85vh) aşmaz: atölyenin sabit öğeleri ve
#    diyalogları ekranda kalır, telefondaki "Sayfaya devam et" düğmesi aynen çalışır.
#  hl_atolye_urun_alindi: 800 ms yedeği iptal edilir; 6 sn içinde urun_hazir gelmezse yeniden yüklemeye geçilir.
#  hl_atolye_tasarim {hl_var}: "tasarım silinecek" onayı buna bağlıdır; hiç gelmemişse eski davranış (logo yüklendiyse sor).
YENI_AC = ("var su='',bek=null,ali=null;window.addEventListener('message',function(e){if(!f||e.source!==f.contentWindow)return;var m=e.data;"
           "if(!m||m.type!=='hl_atolye')return;var p=m.params||{};"
           "if(m.event==='hl_atolye_yukseklik'){var y=parseInt(p.yukseklik,10);if(!(y>=400))return;f.style.height='';f.style.minHeight='';"
           "var c=f.offsetHeight,h=Math.max(320,Math.min(y,c));if(c&&h<c){f.style.height=h+'px';f.style.minHeight='0';}return;}"
           "if(m.event==='hl_atolye_tasarim'){window.hl_atolye_tasarim=p.hl_var===true;return;}"
           "if(m.event==='hl_atolye_urun_alindi'){if(ali)ali();return;}"
           "if(bek&&m.event==='hl_atolye_urun_hazir'){var x=bek;bek=null;ali=null;x(p);}});"
           "function ac(u){if(!f)return;var k=(u&&/^[A-Za-z0-9]+$/.test(u))?u.toUpperCase():'',s=f.getAttribute('data-src')+(k?'&urun='+k:''),o=f.getAttribute('src');"
           "if(!o){su=k;f.setAttribute('src',s);f.hidden=false;if(b)b.remove();return;}"
           "if(!k||k===su)return;var bitti=0,z;"
           "function eski(){if(bitti)return;bitti=1;bek=null;ali=null;clearTimeout(z);"
           "var d=(typeof window.hl_atolye_tasarim==='boolean')?window.hl_atolye_tasarim:!!window.hl_atolye_logo_var;"
           "if(d&&!window.confirm(document.documentElement.getAttribute('data-hl-onay')||'OK?'))return;"
           "window.hl_atolye_logo_var=0;window.hl_atolye_tasarim=false;su=k;f.style.height='';f.style.minHeight='';f.setAttribute('src',s);}"
           "bek=function(p){if(bitti)return;if(p.hl_sonuc==='tamam'){bitti=1;clearTimeout(z);su=k;}else eski();};"
           "ali=function(){if(bitti)return;clearTimeout(z);z=setTimeout(eski,6000);};"
           "try{f.contentWindow.postMessage({type:'hl_site',komut:'urun',urun:k},new URL(o,location.href).origin);}catch(x){}"
           "z=setTimeout(eski,800);}")
V5A_AC = YENI_AC.replace('if(!(y>=400))return;', 'if(!(y>0))return;')  # 10.12 ilk v5
ARA_AC = ("function ac(u){if(!f||f.getAttribute('src'))return;var s=f.getAttribute('data-src');if(u&&/^[A-Za-z0-9]+$/.test(u))s+='&urun='+encodeURIComponent(u);"
          "f.setAttribute('src',s);f.hidden=false;if(b)b.remove();}")
ESKI_YENI_AC = ("function ac(u){if(!f)return;var s=f.getAttribute('data-src');if(u&&/^[A-Za-z0-9]+$/.test(u))s+='&urun='+encodeURIComponent(u);"
                "var o=f.getAttribute('src');if(o&&(!u||o===s))return;f.setAttribute('src',s);f.hidden=false;if(b)b.remove();}")
ESKI_TIK = "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href=\"#hl-atolye-uygulama\"]');if(a)ac();});"
YENI_TIK = ("document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href=\"#hl-atolye-uygulama\"]');"
            "if(a)ac(a.getAttribute('data-urun'));});")
ESKI_BAS = "if(b)b.addEventListener('click',ac);"
YENI_BAS = "if(b)b.addEventListener('click',function(){ac();});"
ESKI_HASH = "if(location.hash==='#hl-atolye-uygulama')ac();"
YENI_HASH = "if(location.hash==='#hl-atolye-uygulama'){var q=null;try{q=new URLSearchParams(location.search).get('urun');}catch(x){}ac(q);}"

DINLE = ("<script>/* ATÖLYE ÖLÇÜM (09.12.2026): atölye iframe'inden gelen olaylar; yalnız atolye.hijyenlab.com kabul edilir, kişisel veri yok. "
         "Olaylar: hl_atolye_logo, hl_atolye_urun, hl_atolye_teklif, hl_atolye_talep, hl_atolye_paylas, hl_atolye_isitici, hl_atolye_numune, hl_atolye_whatsapp */\n"
         "(function(){if(window.hl_atolye_olcum)return;window.hl_atolye_olcum=1;window.dataLayer=window.dataLayer||[];"
         "var IZIN={hl_atolye_logo:1,hl_atolye_urun:1,hl_atolye_teklif:1,hl_atolye_paylas:1,hl_atolye_isitici:1,hl_atolye_numune:1,hl_atolye_whatsapp:1},ALAN={hl_dil:1,hl_urun:1,hl_adim:1,hl_yontem:1,hl_icerik:1};"
         "function g(){window.dataLayer.push(arguments);}"
         "function yaz(ad,p){var q={},d={event:ad};for(var k in p){q[k.replace(/^hl_/,'')]=p[k];d[k]=p[k];}g('event',ad,q);window.dataLayer.push(d);}"
         "window.addEventListener('message',function(e){if(e.origin!=='https://atolye.hijyenlab.com')return;var m=e.data;"
         "if(!m||m.type!=='hl_atolye'||!IZIN[m.event])return;var p={},s=m.params||{};"
         "for(var k in s){if(ALAN[k]&&(typeof s[k]==='string'||typeof s[k]==='number'))p[k]=String(s[k]).slice(0,40);}"
         "if(m.event==='hl_atolye_logo')window.hl_atolye_logo_var=1;"
         "yaz(m.event,p);if(m.event==='hl_atolye_teklif'&&p.hl_adim==='talep')yaz('hl_atolye_talep',p);});})();\n</script>")


def aktif():
    return AKTIF


def isle(t, L):
    if 'hl-cerceve' not in t:
        return t
    if 'window.hl_atolye_olcum' in t and 'hl_atolye_paylas:1' not in t:
        # eski dinleyici: yenisiyle değiştir
        t = re.sub(r'<script>/\* ATÖLYE ÖLÇÜM \(09\.12\.2026\).*?</script>\n?', '', t, count=1, flags=re.S)
    # 12.12.2026: atölyenin yeni olayları (ısıtıcı, numune, WhatsApp) izin listesine
    t = t.replace("var IZIN={hl_atolye_logo:1,hl_atolye_urun:1,hl_atolye_teklif:1,hl_atolye_paylas:1},",
                  "var IZIN={hl_atolye_logo:1,hl_atolye_urun:1,hl_atolye_teklif:1,hl_atolye_paylas:1,hl_atolye_isitici:1,hl_atolye_numune:1,hl_atolye_whatsapp:1},")
    t = t.replace('hl_atolye_talep, hl_atolye_paylas */\n(function(){if(window.hl_atolye_olcum)',
                  'hl_atolye_talep, hl_atolye_paylas, hl_atolye_isitici, hl_atolye_numune, hl_atolye_whatsapp */\n(function(){if(window.hl_atolye_olcum)')
    t = t.replace(V5A_AC, YENI_AC).replace(V4_AC, YENI_AC).replace(V3_AC, YENI_AC).replace(V2_AC, YENI_AC).replace(ESKI_YENI_AC, YENI_AC).replace(ARA_AC, YENI_AC).replace(ESKI_AC, YENI_AC).replace(ESKI_TIK, YENI_TIK).replace(ESKI_BAS, YENI_BAS).replace(ESKI_HASH, YENI_HASH)
    # 10.12: atölye paylaş menüsü (web-share) ve bağlantı kopyalama için
    t = re.sub(r'(<iframe class="hl-cerceve"[^>]*?) allow="clipboard-write"', r'\1 allow="web-share; clipboard-write"', t)
    if 'window.hl_atolye_olcum' not in t:
        i = t.find('<div class="hl-uygulama" id="hl-atolye-uygulama">')
        if i >= 0:
            t = t[:i] + DINLE + '\n' + t[i:]
    if "setAttribute('data-hl-onay'," not in t and L in ONAY:
        i = t.find('<div class="hl-uygulama" id="hl-atolye-uygulama">')
        if i >= 0:
            j = ('<script>document.documentElement.setAttribute(\'data-hl-onay\',' + json.dumps(ONAY[L], ensure_ascii=False)
                 + ');</script>\n')
            t = t[:i] + j + t[i:]
    t = t.replace('hl_tekrar_siparis, hl_yazili_teklif, hl_dil_secimi */',
                  'hl_tekrar_siparis, hl_yazili_teklif, hl_dil_secimi; atölye içi: hl_atolye_logo, hl_atolye_urun, hl_atolye_teklif, hl_atolye_talep, hl_atolye_paylas */')
    t = t.replace('hl_atolye_talep, hl_atolye_paylas */', 'hl_atolye_talep, hl_atolye_paylas, hl_atolye_isitici, hl_atolye_numune, hl_atolye_whatsapp */')
    return t


URUN_SAYFA = {'rulo': 'BM12', 'katli': 'BM545', 'mendil': 'BM21', 'oshibori': 'OSHIBORI'}


def urun_baglanti(t, kod):
    """Ürün sayfasındaki "fiyat al" bağlantıları atölyeyi o ürünle açsın: …/?urun=KOD#hl-atolye-uygulama"""
    def f(m):
        yol, q = m.group(1), m.group(2) or ''
        if 'urun=' in q:
            return m.group(0)
        q = (q + '&' if q else '?') + 'urun=' + kod
        return f'href="{yol}{q}#hl-atolye-uygulama"'
    return re.sub(r'href="([^"?#]*)(\?[^"#]*)?#hl-atolye-uygulama"', f, t)


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for f in glob.glob(f'{T}/yeni-sayfalar/*/hijyenlab-*.html'):
        m = re.search(r'hijyenlab-(rulo|katli|mendil|oshibori)-[a-z]{2}\.html$', f)
        if m:
            o = open(f, encoding='utf-8').read()
            yaz(f, urun_baglanti(o, URUN_SAYFA[m.group(1)]), o)
    fs = glob.glob(f'{T}/*.html') + glob.glob(f'{T}/*/*.html')
    for ek in ekler:
        fs += glob.glob(f'{ek}/**/*.html', recursive=True)
    for f in fs:
        if not os.path.isfile(f):
            continue
        o = open(f, encoding='utf-8').read()
        if 'hl-cerceve' in o:
            m = re.search(r'<html[^>]*\blang="([a-z]{2})', o) or re.search(r'atolye[^"]*[?&]lang=([a-z]{2})', o) or re.search(r'cok-dil/\?lang=([a-z]{2})', o)
            yaz(f, isle(o, m.group(1) if m else 'tr'), o)

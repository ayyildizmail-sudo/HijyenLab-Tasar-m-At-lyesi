# İtalyanca teslim dosyalarını İngilizce teslimden üretir: python3 derle_it.py
import json,re,os,subprocess,urllib.parse,glob,html
B=os.path.dirname(os.path.abspath(__file__)); T=os.path.join(B,'..','teslim')
SLUG={'/en/roll-wet-towels/':'/it/salviette-rinfrescanti-in-rotolo/','/en/folded-wet-towels/':'/it/salviette-rinfrescanti-piegate/',
'/en/custom-printed-wet-wipes/':'/it/salviettine-umidificate-personalizzate/','/en/hot-cold-towel-service/':'/it/salviette-calde-e-fredde/',
'/en/oshibori-towels/':'/it/oshibori/','/en/towel-warmer/':'/it/scaldasalviette/',
'/en/blog/what-is-a-roll-wet-towel/':'/it/blog/cos-e-la-salvietta-rinfrescante-in-rotolo/','/en/blog/what-is-oshibori/':'/it/blog/cos-e-l-oshibori/',
'/en/blog/how-to-set-up-hot-towel-service/':'/it/blog/come-organizzare-il-servizio-di-salviette-calde/','/en/blog/wet-wipe-and-wet-towel-sizes/':'/it/blog/misure-di-salviettine-e-salviette-rinfrescanti/',
'/en/blog/logo-file-for-custom-wet-wipes/':'/it/blog/file-del-logo-per-salviette-personalizzate/','/en/blog/custom-wet-towels-order-price-lead-time/':'/it/blog/salviette-personalizzate-ordine-prezzo-tempi/',
'/en/blog/what-is-ifra-wet-towel-fragrances/':'/it/blog/cos-e-ifra-profumazioni-delle-salviette/','/en/blog/choosing-wet-towels-for-hotels-restaurants/':'/it/blog/scegliere-salviette-per-hotel-e-ristoranti/',
'/en/blog/scented-wet-towels-vs-cologne-wipes/':'/it/blog/salviette-profumate-o-alla-colonia/','/en/blog/hot-towel-or-cold-towel/':'/it/blog/salvietta-calda-o-fredda/',
'/en/blog/wet-towel-quote-checklist/':'/it/blog/checklist-per-il-preventivo-di-salviette/','/en/blog/how-many-wet-towels-per-month/':'/it/blog/quante-salviette-servono-al-mese/',
'/en/blog/wet-wipes-for-takeaway-orders/':'/it/blog/salviettine-per-consegne-a-domicilio/',
'/en/blog/wet-towel-fabric-nonwoven-spunlace-gsm/':'/it/blog/tessuto-salviette-non-tessuto-spunlace-gsm/','/en/blog/wet-towel-warmer-use-and-cleaning/':'/it/blog/come-usare-e-pulire-lo-scaldasalviette/','/en/blog/hot-towel-service-aircraft-yachts/':'/it/blog/salviette-calde-su-aerei-e-yacht/',
'/en/blog/wet-wipe-pack-design-tips/':'/it/blog/design-confezione-salviettine-7-consigli/','/en/blog/wet-towels-for-kebab-and-seafood-restaurants/':'/it/blog/salviette-per-ristoranti-di-kebab-e-pesce/','/en/blog/custom-wet-wipes-for-events-and-conferences/':'/it/blog/salviettine-personalizzate-per-eventi-e-congressi/','/en/blog/cold-towel-service-pool-beach-spa/':'/it/blog/salviette-fredde-piscina-spiaggia-spa/','/en/blog/wet-towel-shelf-life-and-storage/':'/it/blog/durata-e-conservazione-delle-salviette/','/en/blog/':'/it/blog/','/en/':'/it/'}
WA={'Hello, I would like some information.':'Buongiorno, vorrei avere alcune informazioni.',
'Hello, I would like information about the BM41 towel warmer.':'Buongiorno, vorrei informazioni sullo scaldasalviette BM41.',
'Hello, we have ordered before and would like to reorder with the same design. Company: ':'Buongiorno, abbiamo già ordinato da voi e vorremmo riordinare con la stessa grafica. Azienda: ',
'Logo for design and quote':'Logo per grafica e preventivo',
'Hello, I would like free samples. Company:  | Country:':'Buongiorno, vorrei ricevere campioni gratuiti. Azienda:  | Paese:',
'Hello, I would like a written quote. Company:  | Country: ':'Buongiorno, vorrei un preventivo scritto. Azienda:  | Paese: ',
'Hello, I am sending my logo and would like a package design and a quote. Product:  | Quantity: ':'Buongiorno, vi invio il mio logo e vorrei la grafica della confezione e un preventivo. Prodotto:  | Quantità: '}
GORSEL=[os.path.basename(f)[3:] for f in glob.glob(os.path.join(T,'gorseller','it-*.webp'))]
EK=json.load(open(os.path.join(B,'ana-ek-it.json')))
def son_islem(t):
    # bağlantılar (uzun adresler önce)
    for a in sorted(SLUG,key=len,reverse=True):
        t=t.replace('href="'+a,'href="'+SLUG[a]).replace("href='"+a,"href='"+SLUG[a])
        t=t.replace('"https://www.hijyenlab.com'+a,'"https://www.hijyenlab.com'+SLUG[a])
    # WhatsApp / e-posta hazır metinleri
    def q(m):
        ham=urllib.parse.unquote(m.group(2))
        return m.group(1)+urllib.parse.quote(WA.get(ham,ham),safe='')
    t=re.sub(r'(wa\.me/905425699869\?text=)([^"\']*)',lambda m:q(m) if urllib.parse.unquote(m.group(2)) in WA else (_ for _ in ()).throw(SystemExit('WA eksik: '+urllib.parse.unquote(m.group(2)))),t)
    t=re.sub(r'(mailto:info@hijyenlab\.com\?subject=)([^"\']*)',q,t)
    # dil öznitelikleri
    t=re.sub(r'(<[^>]*\blang=")en(")',r'\1it\2',t)
    t=t.replace('"inLanguage": "en"','"inLanguage": "it"').replace('"inLanguage":"en"','"inLanguage":"it"')
    t=re.sub(r'\((EN)\)','(IT)',t)
    # görseller
    for g in GORSEL: t=t.replace('hl-gorsel/en-'+g,'hl-gorsel/it-'+g).replace('/en-'+g,'/it-'+g)
    # sayfa içi JS metinleri
    for k,v in EK['js'].items():
        if k=='sample_regex': t=t.replace('/sample/i','/'+v+'/i')
        elif k=='on Monday': t=t.replace("textContent='on Monday'","textContent='"+v.replace("'","\\'")+"'")
        else: t=t.replace("'"+k+"'","'"+v.replace("'","\\'")+"'")
    return t
def uret(sozluk,girdi,cikti):
    r=subprocess.run(['python3',os.path.join(B,'seg.py'),'uygula',sozluk,girdi,cikti],capture_output=True,text=True)
    if r.returncode: print(r.stderr); raise SystemExit
    print(os.path.basename(cikti),r.stdout.strip().replace('\n',' | ')[:300])
    t=open(cikti).read(); t=son_islem(t); open(cikti,'w').write(t)
if __name__=='__main__':
    os.makedirs(os.path.join(T,'yeni-sayfalar','it'),exist_ok=True); os.makedirs(os.path.join(T,'blog-diller','it'),exist_ok=True)
    uret(os.path.join(B,'ana-it.json'),os.path.join(T,'hijyenlab-ana-sayfa-en.html'),os.path.join(T,'hijyenlab-ana-sayfa-it.html'))
    for f in sorted(glob.glob(os.path.join(T,'yeni-sayfalar','en','*.html'))):
        uret(os.path.join(B,'sayfalar-it.json'),f,os.path.join(T,'yeni-sayfalar','it',os.path.basename(f).replace('-en.html','-it.html')))
    BS=json.load(open(os.path.join(B,'blog-seo-it.json')))
    for f in sorted(glob.glob(os.path.join(T,'blog-diller','en','*.html'))):
        n=os.path.basename(f)[:2]; ad=n+'-'+('blog-ana-sayfa' if n=='00' else BS[n]['adres'].rstrip('/').split('/')[-1])+'.html'
        uret(os.path.join(B,'blog-it.json'),f,os.path.join(T,'blog-diller','it',ad))
    # SEO listesi (webmaster ve kurulum eklentisi bunu okur)
    sat=['HijyenLab · Blog: adres, Google başlığı ve açıklaması (IT)','Nereye: WordPress sayfa adresi (kalıcı bağlantı) + Yoast SEO başlığı ve meta açıklama','']
    for n in sorted(BS):
        ad=n+'-'+('blog-ana-sayfa' if n=='00' else BS[n]['adres'].rstrip('/').split('/')[-1])+'.html'
        assert os.path.isfile(os.path.join(T,'blog-diller','it',ad)),ad
        sat+=[f"{n}  Adres:     {BS[n]['adres']}",f"    Dosya:     {ad}",f"    Başlık:    {BS[n]['baslik']}",f"    Açıklama:  {BS[n]['aciklama']}",'']
    open(os.path.join(T,'blog-diller','it','seo-basliklar-ve-adresler.txt'),'w').write('\n'.join(sat))

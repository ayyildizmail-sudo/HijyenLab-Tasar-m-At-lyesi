# Türkçe sayfaya renk paleti uygular (yalnızca TR çıktıları): python3 -I tr_palet.py dosya1.html dosya2.html ...
# Palet: A · Kobalt & Buz (kullanıcı seçimi, 30.11.2026). Diğer diller mevcut renklerde kalır.
import re,sys
P={"ana":"#1638c4","koyu":"#0b2286","vurgu":"#c9f0ff","vurguK":"#9fe2ff","vurguYazi":"#0b2286","acik":"#f4f8ff","ikincil":"#1638c4"}
def rgbs(h): h=h.lstrip('#'); return ','.join(str(int(h[i:i+2],16)) for i in (0,2,4))
def koyu(h,f): h=h.lstrip('#'); return '#'+''.join('%02x'%max(0,min(255,int(int(h[i:i+2],16)*f))) for i in (0,2,4))
def kar(a,b,f):
    a=a.lstrip('#'); b=b.lstrip('#'); x=[int(a[i:i+2],16) for i in (0,2,4)]; y=[int(b[i:i+2],16) for i in (0,2,4)]
    return '#'+''.join('%02x'%round(x[i]*(1-f)+y[i]*f) for i in range(3))
pr,pd,ac,acb,act,lt=P['ana'],P['koyu'],P['vurgu'],P['vurguK'],P['vurguYazi'],P['acik']
M={'#29537b':pr,'#1f3f5e':pd,'#1c3a57':koyu(pd,0.92),'#c7f8b7':ac,'#a6e894':acb,'#b3f09e':acb,'#1f3f1f':act,'#f4f7fa':lt,'#eaf2fa':lt,'#eaf3fb':lt,'#f1f6fb':lt,'#3b8fd6':P['ikincil'],'#2f86c9':P['ikincil'],
   '#2b5a86':kar(pr,'#ffffff',.08),'#5f95c6':kar(pr,'#ffffff',.35),'#4579aa':kar(pr,'#ffffff',.18),'#3a6c9c':kar(pr,'#ffffff',.1),'#9cc3e6':kar(pr,'#ffffff',.6),'#f3f7fb':lt,'#eaf1f8':kar(lt,pr,.05),'#dbe7f2':kar(lt,pr,.08),'#cfdeec':kar(lt,pr,.12),'#dde5ec':kar(lt,pr,.1),'#d6e0ea':kar(lt,pr,.12)}
R={'41,83,123':rgbs(pr),'28,58,87':rgbs(koyu(pd,0.92)),'199,248,183':rgbs(ac),'20,40,60':rgbs(koyu(pd,0.6)),'31,63,94':rgbs(pd),'94,149,198':rgbs(kar(pr,'#ffffff',.35))}
for f in sys.argv[1:]:
    t=open(f,encoding='utf-8').read(); n0=t
    # görsellerin base64 verisine dokunma: yalnızca data: dışındaki metinde değiştir
    parcalar=re.split(r'(data:[a-z]+/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+)',t)
    for i,p in enumerate(parcalar):
        if p.startswith('data:'): continue
        for a,b in M.items(): p=re.sub(re.escape(a),b,p,flags=re.I)
        for a,b in R.items(): p=re.sub(r'rgba\(\s*'+a.replace(',',r',\s*')+r'\s*,',f'rgba({b},',p)
        parcalar[i]=p
    t=''.join(parcalar)
    # Açılıştaki telefon simgesi: beyaz daire, kobalt simge (kullanıcı isteği)
    EK='/*tr-tel*/.hl-ac .hl-ilt .tel .hl-i{background:#fff!important;color:#1638c4!important}'
    if '.hl-ilt' in t and '/*tr-tel*/' not in t:
        i=t.find('.hl-ac .hl-ilt .tel .hl-i'); j=t.find('</style>',i)
        if i>0 and j>0: t=t[:j]+EK+t[j:]
    open(f,'w',encoding='utf-8').write(t); print(f.split('/')[-1],'değişti' if t!=n0 else 'aynı')

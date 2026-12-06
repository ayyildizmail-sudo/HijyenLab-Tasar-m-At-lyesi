# İngilizce teslim dosyasından çevrilecek parçaları çıkarır / çeviriyi geri uygular.
# python3 seg.py cikar  <json> <dosya...>     -> {"segs":[{"k":kaynak,"f":dosya,"t":"blok|metin|attr"}]}
# python3 seg.py uygula <sozluk.json> <girdi> <cikti>
import sys,re,json,html.parser
BLOK={'p','li','h1','h2','h3','h4','h5','h6','td','th','button','label','option','summary','figcaption','dt','dd','caption','legend','title','a','small','strong','span','b','em','div','blockquote','i'}
SATIRICI={'a','small','strong','span','b','em','i','br','sup','sub','bdi','abbr','time','u','mark','s'}
ATTR={'alt','aria-label','title','placeholder','content','data-baslik','data-etiket'}
HAR=re.compile(r'[A-Za-zÀ-ÿ]')
class P(html.parser.HTMLParser):
    def __init__(s,t):
        super().__init__(convert_charrefs=False); s.t=t; s.lo=[0]
        for l in t.split('\n'): s.lo.append(s.lo[-1]+len(l)+1)
        s.st=[]; s.segs=[]; s.attrs=[]; s.raw=None
    def off(s): l,c=s.getpos(); return s.lo[l-1]+c
    def handle_starttag(s,tag,a):
        o=s.off(); e=o+len(s.get_starttag_text())
        for k,v in a:
            if k in ATTR and v and HAR.search(v):
                if k=='content':
                    tt=s.get_starttag_text()
                    if not re.search(r'(name|property)="(description|og:title|og:description|twitter:title|twitter:description)"',tt): continue
                s.attrs.append(v)
        if tag in('br','img','input','meta','link','hr','source','wbr'): return
        s.st.append([tag,e,False])
    def handle_startendtag(s,tag,a): s.handle_starttag(tag,a); 
    def handle_endtag(s,tag):
        o=s.off()
        while s.st:
            t,e,blk=s.st.pop()
            if t==tag: break
        else: return
        if tag in('script','style'): 
            if s.st: pass
            return
        inner=s.t[e:o]
        icerik_blok = blk
        if tag in SATIRICI and tag not in('button','label','option','title'):
            return
        if tag in BLOK and not icerik_blok and not re.search(r'<(script|style|svg|img|input|select|textarea|iframe|picture|video)\b',inner) and HAR.search(re.sub(r'<[^>]+>','',inner)):
            # yalnız satır içi etiketler içeriyorsa blok segment
            etiketler=set(m.lower() for m in re.findall(r'</?([a-zA-Z0-9]+)',inner))
            if etiketler<=SATIRICI:
                s.segs.append((e,o,inner))
                if s.st: s.st[-1][2]=True
                return
        if s.st and (blk or tag in BLOK): s.st[-1][2]=True
        if blk and s.st: s.st[-1][2]=True
def parcala(t):
    # script/style dışını ayrıştır
    p=P(t)
    gizli=re.sub(r'<(script|style)\b.*?</\1>',lambda m:re.sub(r'[^\n]',' ',m.group(0)),t,flags=re.S)
    gizli=re.sub(r'<!--.*?-->',lambda m:re.sub(r'[^\n]',' ',m.group(0)),gizli,flags=re.S)
    p.t=gizli; p.feed(gizli)
    segs=p.segs
    # segmentlere girmeyen serbest metinler
    kap=[0]*(len(t)+1)
    for a,b,_ in segs:
        for i in range(a,b): kap[i]=1
    serbest=[]
    for m in re.finditer(r'>([^<>]+)<',gizli):
        a,b=m.start(1),m.end(1)
        if any(kap[a:b]): continue
        if HAR.search(m.group(1)): serbest.append((a,b,t[a:b]))
    return segs,serbest,p.attrs
def norm(x): return x.strip()
LDK=('name','text','description','headline','alternativeHeadline','articleSection','keywords')
def ld_degerler(t):
    o=[]
    for s in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>',t,re.S):
        try: j=json.loads(s)
        except Exception: continue
        def gez(x):
            if isinstance(x,dict):
                for k,v in x.items():
                    if k in LDK and isinstance(v,str) and HAR.search(v) and v!='HijyenLab': o.append(v)
                    else: gez(v)
            elif isinstance(x,list): [gez(i) for i in x]
        gez(j)
    return o
def ld_uygula(t,S,eksik):
    def r(m):
        s=m.group(2)
        try: j=json.loads(s)
        except Exception: return m.group(0)
        def gez(x):
            if isinstance(x,dict):
                for k,v in list(x.items()):
                    if k in LDK and isinstance(v,str) and HAR.search(v) and v!='HijyenLab':
                        if v in S: x[k]=S[v]
                        else: eksik.add(v)
                    else: gez(v)
            elif isinstance(x,list): [gez(i) for i in x]
        gez(j)
        if j.get('inLanguage')=='en': j['inLanguage']='it'
        return m.group(1)+json.dumps(j,ensure_ascii=False)+m.group(3)
    return re.sub(r'(<script type="application/ld\+json"[^>]*>)(.*?)(</script>)',r,t,flags=re.S)
if sys.argv[1]=='cikar':
    out=[];gor=set()
    for f in sys.argv[3:]:
        t=open(f).read(); segs,serb,attrs=parcala(t)
        for a,b,x in segs:
            k=norm(t[a:b]); 
            if k and k not in gor: gor.add(k); out.append({'k':k,'f':f.split('/')[-1],'t':'blok'})
        for a,b,x in serb:
            k=norm(x)
            if k and k not in gor: gor.add(k); out.append({'k':k,'f':f.split('/')[-1],'t':'metin'})
        for v in attrs:
            if v not in gor: gor.add(v); out.append({'k':v,'f':f.split('/')[-1],'t':'attr'})
        for v in ld_degerler(t):
            if v not in gor: gor.add(v); out.append({'k':v,'f':f.split('/')[-1],'t':'ld'})
    json.dump({'segs':out},open(sys.argv[2],'w'),ensure_ascii=False,indent=0)
    print(len(out),'parça',sum(len(o['k']) for o in out),'karakter')
elif sys.argv[1]=='uygula':
    S=json.load(open(sys.argv[2])); t=open(sys.argv[3]).read()
    segs,serb,attrs=parcala(t); eksik=set()
    deg=[]
    for a,b,x in segs+serb:
        k=norm(t[a:b])
        if not k: continue
        if k in S:
            bas=t[a:b][:len(t[a:b])-len(t[a:b].lstrip())]; son=t[a:b][len(t[a:b].rstrip()):]
            deg.append((a,b,bas+S[k]+son))
        else: eksik.add(k)
    for a,b,y in sorted(deg,reverse=True): t=t[:a]+y+t[b:]
    def at(m):
        k,v=m.group(1),m.group(3)
        if k in ATTR and v in S: return f'{k}={m.group(2)}{S[v]}{m.group(2)}'
        return m.group(0)
    # öznitelikleri yalnız etiketlerin içinde değiştir
    t=re.sub(r'<[a-zA-Z][^<>]*>',lambda m:re.sub(r'\b([a-z-]+)=(["\'])(.*?)\2',at,m.group(0)) if not m.group(0).startswith('<script') or True else m.group(0),t)
    t=ld_uygula(t,S,eksik)
    open(sys.argv[4],'w').write(t)
    for v in attrs:
        if v not in S: eksik.add(v)
    print('eksik',len(eksik)); [print('  -',e[:90]) for e in list(eksik)[:15]]

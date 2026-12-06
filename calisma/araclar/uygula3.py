# uygula3.py <sayfa_klasoru> <dil> <cikti.html>  : taslak sayfayı dile çevirir
import re,json,sys,html
src,L,out=sys.argv[1],sys.argv[2],sys.argv[3]
D='/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/ceviri3'
M=json.load(open(f'{D}/{L}.json'))['metin']
s=open(src).read()
parca=re.split(r'(<[^>]+>)',s); skip=0; eksik=set()
def ceviri(t):
    k=' '.join(html.unescape(t).split())
    if k in M: return html.escape(M[k],quote=False)
    if re.search(r'[A-Za-zÇĞİÖŞÜçğıöşü]',k): eksik.add(k)
    return None
for i,p in enumerate(parca):
    if p.startswith('<'):
        m=re.match(r'<\s*(/?)(\w+)',p)
        if m and m.group(2).lower() in('style','script','svg'): skip+= -1 if m.group(1) else 1
        def at(mm):
            v=html.unescape(mm.group(2)); k=' '.join(v.split())
            if k in M: return f'{mm.group(1)}="{html.escape(M[k])}"'
            return mm.group(0)
        if not skip or (m and m.group(2).lower()=='svg'): parca[i]=re.sub(r'\b(alt|title|aria-label)="([^"]*)"',at,p)
        continue
    if skip or not p.strip(): continue
    c=ceviri(p)
    if c is not None:
        lead=p[:len(p)-len(p.lstrip())]; tail=p[len(p.rstrip()):]
        parca[i]=lead+c+tail
s=''.join(parca)
yon='rtl' if L=='ar' else 'ltr'
s=s+'\n<script>document.documentElement.lang="'+L+'";document.documentElement.dir="'+yon+'";</script>\n'
if L=='ar': s=s.replace('</style>','body,button{font-family:"Noto Sans Arabic",Blinker,Helvetica,Arial,sans-serif!important}\n</style>',1)
if L in('ru','bg','el'): s=s.replace('family=Blinker:','family=Commissioner:wght@400;600;700&family=Blinker:').replace("font-family:Blinker,","font-family:Commissioner,Blinker,")
if L=='ar': s=s.replace('family=Blinker:','family=Noto+Sans+Arabic:wght@400;600;700&family=Blinker:')
open(out,'w').write(s)
print(L,'eksik',len(eksik),list(eksik)[:5])

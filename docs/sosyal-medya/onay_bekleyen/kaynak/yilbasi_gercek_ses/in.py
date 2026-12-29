import urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
L={'buyuk':'SSE_Library_FIREWORKS/COMMERCIAL/FRWKComr_Large fireworks with exploding rockets_CS_USC.wav','firla':'SSE_Library_FIREWORKS/COMMERCIAL/FRWKComr_Fireworks rocket launching_CS_USC.wav','cok':'SSE_Library_FIREWORKS/COMMERCIAL/FRWKComr_Many fireworks rockets whiz by_CS_USC.wav','cat':'SSE_Library_FIREWORKS/RECREATIONAL/FRWKRec_Firecrackers; singles; then group_CHS_USC.wav','roman':'SSE_Library_FIREWORKS/RECREATIONAL/FRWKRec_Fireworks; roman candle_CS_USC.wav','islik':'SSE_Library_FIREWORKS/RECREATIONAL/FRWKRec_Whistling rockets_CS_USC.wav','fsw':'SSE_Library_SWOOSHES/WHOOSH/WHSH-FIREWORKS_Fireworks launching swooshes_CS_USC.wav','saat1':'Red_Library_Machines_2/R28-22-Small Clock Ticking.wav','saat2':'Red_Library_Machines_2/R20-16-Mechanical Clock Tick-Tocks.wav','saat3':'Red_Library_Machines_2/R28-23-Clock Ticking.wav'}
def d(a):
    k,v=a;i,n=v.split('/',1)
    try:b=urllib.request.urlopen(f'https://archive.org/download/{i}/'+urllib.parse.quote(n),timeout=50).read();open(k+'.wav','wb').write(b);return k,len(b)
    except Exception as e:return k,e
with ThreadPoolExecutor(5) as x:print(list(x.map(d,L.items())))

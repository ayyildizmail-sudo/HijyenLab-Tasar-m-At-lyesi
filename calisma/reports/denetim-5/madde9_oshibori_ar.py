import re,sys
AR='أوشيبوري'
def d(t):
    n0=t.count('Oshibori')
    t,k=re.subn(r'(<h1>[^<]*?و[ \u00a0])Oshibori( بشعاركم)',lambda m:m.group(1)+AR+' (Oshibori)'+m.group(2),t,count=1)  # H1: ilk geçiş, parantezli
    assert k==1
    t=t.replace('عبوة HijyenLab Oshibori','عبوة '+AR+' من HijyenLab')
    t=t.replace('<h3>Oshibori</h3>','<h3>'+AR+'</h3>')
    # Arapça metin içindeki diğer geçişler (adres, dosya adı, data-urun hariç)
    t=re.sub(r'(?<=[\s>:])Oshibori(?=[\s<.،"])',AR,t)
    return t,n0,t.count('Oshibori')
if __name__=='__main__':
    for f in sys.argv[1:]:
        t=open(f,encoding='utf-8').read();y,a,b=d(t);open(f,'w',encoding='utf-8').write(y);print(f,a,'->',b)

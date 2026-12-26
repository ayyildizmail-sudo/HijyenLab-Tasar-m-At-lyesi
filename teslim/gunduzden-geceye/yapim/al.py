import json,os,urllib.request,concurrent.futures as cf
J=[]
for m in ['brass_candleholders','tea_set_01','ceramic_vase_03','wooden_candlestick']:
  try:
    g=json.load(open(f'/dev/shm/gg/m/{m}.json'))['gltf'];g=g.get('2k') or g['1k'];g=g['gltf'];J.append((g['url'],f'/dev/shm/gg/m/{m}/{m}.gltf'))
    for p,v in g['include'].items():J.append((v['url'],f'/dev/shm/gg/m/{m}/{p}'))
  except Exception as e:print(m,e)
def al(j):
  os.makedirs(os.path.dirname(j[1]),exist_ok=True);r=urllib.request.Request(j[0],headers={'User-Agent':'Mozilla/5.0'});open(j[1],'wb').write(urllib.request.urlopen(r,timeout=40).read())
with cf.ThreadPoolExecutor(8) as ex:list(ex.map(al,J))
print(len(J))

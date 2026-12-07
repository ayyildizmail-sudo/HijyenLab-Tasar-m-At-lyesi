from pathlib import Path
import hashlib,re
root=Path(__file__).resolve().parents[1]/'frontend'
p=root/'index.html';s=p.read_text()
def digest(name):
 # i18n.js loads the language dictionaries with its own version, so it is versioned by the whole folder.
 if name=='i18n/i18n.js':
  h=hashlib.sha256()
  for f in sorted((root/'i18n').glob('*.js')):h.update(f.name.encode());h.update(f.read_bytes())
  return h.hexdigest()[:12]
 return hashlib.sha256((root/name).read_bytes()).hexdigest()[:12]
def replace(m):
 prefix,name,quote=m.groups()
 return prefix+name+'?v='+digest(name)+quote
s=re.sub(r'((?:src|href)=\")((?:i18n/)?(?:[a-z0-9-]+)\.(?:js|css))(?:\?v=[a-f0-9]+)?(\")',replace,s)
p.write_text(s)

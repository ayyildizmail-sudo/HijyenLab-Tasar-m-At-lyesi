cd /tmp/claude-0/s/063606834060/scratchpad/oyun; ../ses/v/bin/python son.py || exit 1
python3 - <<'P'
import re,json
t=open('site/index.html').read(); k=json.load(open('kut.json')); y=json.load(open('yer.json'))
t=re.sub(r'/\*KUT\*/.*?/\*\*/',lambda m:'/*KUT*/'+json.dumps(k)+'/**/',t); t=re.sub(r'/\*YER\*/.*?/\*\*/',lambda m:'/*YER*/'+json.dumps({a:y[a] for a in('bas','tepe','tabak','alt','paket')})+'/**/',t); open('site/index.html','w').write(t)
P

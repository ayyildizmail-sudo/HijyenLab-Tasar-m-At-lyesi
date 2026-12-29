#!/usr/bin/env python3
"""Biten videoyu göndermeden önce ölçer.
Kullanım: video_kontrol.py VIDEO [--boyut 1080x1920] [--sure 28] [--gecis 4.7,9.2] [--tablo kareler.jpg]
Gerekenler: ffmpeg, ffprobe, opencv-python, numpy."""
import argparse, json, re, subprocess
import cv2, numpy as np

a = argparse.ArgumentParser()
a.add_argument('video'); a.add_argument('--boyut'); a.add_argument('--sure', type=float)
a.add_argument('--gecis', default=''); a.add_argument('--tablo', default='kareler.jpg')
a = a.parse_args()
def yaz(ad, durum, not_): print(f'{durum:18}{ad}: {not_}')
def gec(ok): return 'GECTI' if ok else 'KALDI'

p = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', a.video], capture_output=True, text=True, check=True).stdout)
v = next(s for s in p['streams'] if s['codec_type'] == 'video'); ses = [s for s in p['streams'] if s['codec_type'] == 'audio']
b = f"{v['width']}x{v['height']}"; sure = float(p['format']['duration']); n1, n2 = map(int, v['avg_frame_rate'].split('/')); fps = n1 / n2
yaz('Boyut', gec(b == a.boyut) if a.boyut else 'BILGI', b)
yaz('Süre', gec(abs(sure - a.sure) < .15) if a.sure else 'BILGI', f'{sure:.2f} sn')
yaz('Biçim', gec(v['codec_name'] == 'h264' and v['pix_fmt'] == 'yuv420p'), f"{v['codec_name']} {v['pix_fmt']} {fps:g} kare/sn, {int(p['format']['size'])/1e6:.1f} MB")

c = cv2.VideoCapture(a.video); k = []; once = None; ayni = []; siyah = []; fark = []; i = 0
sec = {0} | {round(float(t) * fps) + d for t in a.gecis.split(',') if t for d in (-1, 1)}
top = round(sure * fps); sec |= {round(top * j / 8) for j in range(1, 8)} | {top - 1}
while True:
    ok, f = c.read()
    if not ok: break
    if i in sec: k.append((i, cv2.resize(f, (270, round(270 * f.shape[0] / f.shape[1])))))
    g = cv2.resize(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY), (96, 160)).astype('f4')
    if g.mean() < 4: siyah.append(i)
    if once is not None:
        d = float(abs(g - once).mean()); fark.append(d)
        if d < .01: ayni.append(i)
    once = g; i += 1
yaz('Kare sayısı', gec(abs(i - top) <= 1), f'{i} (beklenen {top})')
yaz('Siyah kare', gec(not siyah), siyah[:10] or 'yok')
yaz('Tekrar eden kare', 'BILGI', f'{len(ayni)} {ayni[:8]}')
d = np.array(fark); m = np.array([np.median(d[max(0, j - 4):j + 5]) for j in range(len(d))])
yaz('Ani sıçrama', 'BILGI', [f'{(j + 1) / fps:.2f} sn' for j in np.nonzero(d > 3 * m + 2)[0]][:12] or 'yok')
if ses:
    e = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', a.video, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    e = e[e.rindex('Summary'):]; I = float(re.search(r'I:\s+(-?[\d.]+)', e)[1]); P = float(re.search(r'Peak:\s+(-?[\d.]+)', e)[1])
    yaz('Ses', gec(-16.5 < I < -12.5 and P <= -1), f"{I} LUFS, tepe {P} dBFS, {ses[0]['channels']} kanal")
else: yaz('Ses', 'BILGI', 'ses yok')
yaz('Kulakla dinleme', 'KONTROL EDILMEDI', 'ses yalnız ölçüldü'); yaz('Yazılar', 'KONTROL EDILMEDI', f'{a.tablo} dosyasına bak')
for n, f in k: cv2.putText(f, f'{n / fps:.2f}', (8, 24), 0, .7, (0, 255, 255), 2)
cv2.imwrite(a.tablo, np.hstack([f for _, f in k]))

// video/animasyon.html'yi kare kare çekip videoya çevirir.
// Kullanım (tanitim/ klasöründen):
//   node araclar/video_animasyon.js                      -> video/HijyenLab_tanitim.mp4 (sessiz ara dosya: video/_sessiz.mp4)
//   node araclar/video_animasyon.js --onizle 1.5,6,12 KLASOR  -> o saniyelerin PNG'leri (güvenli alan çizgileriyle)
// Müzik: python araclar/video_muzik.py  (video/_muzik.wav üretir; varsa otomatik eklenir)
const { chromium } = require('playwright');
const { spawn, spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const KOK = path.resolve(__dirname, '..');
const HTML = 'file://' + path.join(KOK, 'video', 'animasyon.html');
const FPS = 30;

async function sayfa() {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto(HTML + '?t=0', { waitUntil: 'networkidle' });
  await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
  return [b, p];
}

async function onizle(anlar, klasor) {
  const [b, p] = await sayfa();
  fs.mkdirSync(klasor, { recursive: true });
  for (const t of anlar) {
    await p.evaluate(t => {
      render(t);
      let g = document.getElementById('_guvenli');
      if (!g) {
        g = document.createElement('div'); g.id = '_guvenli';
        g.style.cssText = 'position:absolute;left:65px;top:290px;width:875px;height:960px;border:4px dashed #f0f;z-index:99;pointer-events:none';
        document.body.appendChild(g);
      }
    }, t);
    await p.screenshot({ path: path.join(klasor, `an_${String(t).replace('.', '_')}.png`) });
  }
  await b.close();
}

async function tamVideo() {
  const [b, p] = await sayfa();
  const sure = await p.evaluate(() => window.SURE);
  const sessiz = path.join(KOK, 'video', '_sessiz.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-preset', 'slow', '-crf', '17', '-maxrate', '16M', '-bufsize', '24M',
    '-r', String(FPS), '-movflags', '+faststart', sessiz], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(sure * FPS);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => render(t), i / FPS);
    const kare = await p.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(kare)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) process.stdout.write(`kare ${i}/${n}\n`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await b.close();

  const muzik = path.join(KOK, 'video', '_muzik.wav');
  const cikti = path.join(KOK, 'video', 'HijyenLab_tanitim.mp4');
  if (fs.existsSync(muzik)) {
    // ses: -14 LUFS, tepe <= -1 dBTP (YouTube/Instagram normalizasyonuna uygun); iki geçişli, doğrusal loudnorm
    const hedef = 'I=-14:TP=-2:LRA=11';
    const olc = spawnSync('ffmpeg', ['-hide_banner', '-i', muzik, '-af', `loudnorm=${hedef}:print_format=json`, '-f', 'null', '-'], { encoding: 'utf8' });
    const m = JSON.parse(olc.stderr.slice(olc.stderr.lastIndexOf('{')));
    const af = `loudnorm=${hedef}:linear=true:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset},alimiter=limit=0.72:level=false`;
    spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', sessiz, '-i', muzik, '-map', '0:v', '-map', '1:a',
      '-af', af, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest',
      '-movflags', '+faststart', cikti], { stdio: 'inherit' });
  } else fs.copyFileSync(sessiz, cikti);
  console.log('hazır:', cikti);
}

if (process.argv[2] === '--onizle') onizle(process.argv[3].split(',').map(Number), process.argv[4]);
else tamVideo();

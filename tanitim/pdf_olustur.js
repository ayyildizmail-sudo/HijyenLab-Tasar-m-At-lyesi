// Kullanım: node pdf_olustur.js [önizleme_klasörü]
//   -> hijyenlab-islak-havlu-islak-mendil-katalogu.pdf (Türkçe) ve hijyenlab-wet-towels-wet-wipes-catalogue.pdf (İngilizce; önce: python araclar/katalog_en.py)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const KATALOGLAR = [['katalog.html', 'hijyenlab-islak-havlu-islak-mendil-katalogu.pdf', 's'], ['katalog_en.html', 'hijyenlab-wet-towels-wet-wipes-catalogue.pdf', 'en']];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [html, pdf, onek] of KATALOGLAR) {
    if (!fs.existsSync(path.resolve(__dirname, html))) continue;
    await p.setViewportSize({ width: 1280, height: 720 });
    await p.goto('file://' + path.resolve(__dirname, html), { waitUntil: 'networkidle' });
    await p.pdf({ path: path.resolve(__dirname, pdf), format: 'A4', printBackground: true,
                  margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    if (process.argv[2]) {
      await p.setViewportSize({ width: 794, height: 1123 });
      const n = await p.locator('.sayfa').count();
      for (let i = 0; i < n; i++) await p.locator('.sayfa').nth(i).screenshot({ path: `${process.argv[2]}/${onek}${i + 1}.png` });
    }
  }
  await b.close();
})();

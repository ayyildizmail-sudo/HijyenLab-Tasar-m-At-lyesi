// Kullanım: node sektor_pdf.js [önizleme_klasörü]  ->  sektor/hijyenlab-*.pdf (Türkçe ve İngilizce)
const { chromium } = require('playwright');
const path = require('path');
// Dosya adları aranan kelimelerle; satis-asistani/islemler.py (SEKTOR_DOSYASI) ve kurulum/paket_olustur.py de bu adları kullanır
const ADLAR = {
  restoran: 'restoran-logolu-islak-mendil', restoran_en: 'restaurant-custom-wet-wipes',
  otel: 'otel-logolu-islak-havlu', otel_en: 'hotel-wet-towels-oshibori',
  kuafor: 'kuafor-berber-tek-kullanimlik-islak-havlu', kuafor_en: 'salon-barber-hot-towels',
  toptanci: 'toptan-promosyon-islak-mendil', toptanci_en: 'wholesale-branded-wet-wipes',
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [ad, dosya] of Object.entries(ADLAR)) {
    await p.goto('file://' + path.resolve(__dirname, 'sektor', ad + '.html'), { waitUntil: 'networkidle' });
    await p.pdf({ path: path.resolve(__dirname, 'sektor', `hijyenlab-${dosya}.pdf`), format: 'A4', printBackground: true,
                  margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    if (process.argv[2]) { await p.setViewportSize({ width: 794, height: 1123 }); await p.screenshot({ path: `${process.argv[2]}/${ad}.png` }); }
  }
  await b.close();
})();

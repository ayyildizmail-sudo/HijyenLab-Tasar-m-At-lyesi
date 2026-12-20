const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('KVKK aydınlatma metni var, form ve alt bilgiden bağlanıyor, saklama süreleri sunucuyla uyumlu',()=>{
  const page=read('frontend/kvkk.html'),visitor=read('frontend/visitor-requests.js'),server=read('server/lead-service.mjs'),index=read('frontend/index.html');
  for(const s of ['İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.','info@hijyenlab.com','KVKK m. 11','en fazla 1 yıl','10 dakika','yalnız kendi cihazınızda'])assert(page.includes(s),s);
  assert.equal(page.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1],index.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1]);
  assert.match(server,/days\(env\.LEAD_RETENTION_DAYS,365\)/);assert.doesNotMatch(server,/ANALYTICS/);assert(!/Kullanım ölçümü/.test(page)&&!/Usage measurement/.test(read('frontend/kvkk-en.html')),'ölçüm satırı yok');assert.match(server,/IP_WINDOW_MS=10\*60\*1000/);
  assert.equal((visitor.match(/href="kvkk\.html"/g)||[]).length,1);assert(visitor.includes("link.href='kvkk.html'"));
  assert(!/<script/i.test(page),'metin sayfasında betik yok');
});

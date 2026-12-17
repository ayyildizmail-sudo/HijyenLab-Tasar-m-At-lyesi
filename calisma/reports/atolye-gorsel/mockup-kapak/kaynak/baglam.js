const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const S=process.argv[2],root=S+'/wt-pages';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);let f=path.join(root,p);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.end(fs.readFileSync(f));}).listen(8765);
(async()=>{const b=await chromium.launch();
for(const v of ['simdiki','orta','acik']){for(const [ad,vp] of [['masa',{width:1366,height:900}],['tel',{width:390,height:844}]]){
 const pg=await b.newPage({viewport:vp,deviceScaleFactor:1});
 await pg.route('**/*',r=>{const u=r.request().url();
  if(/atolye-onizleme-tr\.webp/.test(u))return r.fulfill({body:fs.readFileSync(S+'/mk/v_'+v+'.webp'),contentType:'image/webp'});
  const m=u.match(/github\.io\/HijyenLab-Tasar-m-At-lyesi\/([^?#]*)/);
  if(m){const f=path.join(root,m[1]);if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({body:fs.readFileSync(f)});}
  if(u.startsWith('http://localhost'))return r.continue();return r.abort();});
 await pg.goto('http://localhost:8765/ana-sayfa/',{waitUntil:'load'}).catch(()=>{});
 const el=await pg.$('#tasarim-atolyesi');await el.scrollIntoViewIfNeeded();await pg.waitForTimeout(800);
 await el.screenshot({path:S+'/mk/b_'+v+'_'+ad+'.png'});await pg.close();}}
await b.close();srv.close();})();

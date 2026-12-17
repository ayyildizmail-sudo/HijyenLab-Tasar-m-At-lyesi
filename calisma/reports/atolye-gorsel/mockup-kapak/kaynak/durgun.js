// Masaüstünde bölümün durgun görüntüsü: node durgun.js S tema buyuk|eski cikti.png
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const [S,tm,mod,cik]=process.argv.slice(2),root=S+'/wt-pages';const port=9700+Math.floor(Math.random()*200);
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);let f=path.join(root,p);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.end(fs.readFileSync(f));}).listen(port);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1366,height:768},deviceScaleFactor:1});
await pg.route('**/*',r=>{const u=r.request().url();if(/atolye-onizleme-tr\.webp/.test(u))return r.fulfill({body:fs.readFileSync(S+'/mk/v_u2'+tm+'.webp'),contentType:'image/webp'});
const m=u.match(/github\.io\/HijyenLab-Tasar-m-At-lyesi\/([^?#]*)/);if(m){const f=path.join(root,m[1]);if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({body:fs.readFileSync(f)});}
if(u.startsWith('http://localhost'))return r.continue();return r.abort();});
await pg.goto('http://localhost:'+port+'/ana-sayfa/',{waitUntil:'load'}).catch(()=>{});
await pg.getByRole('button',{name:'Kabul et'}).first().click({timeout:3000}).catch(()=>{});
if(mod==='buyuk'){const s=fs.readFileSync(S+'/mk/sayfa_kayit.js','utf8').match(/content: '(@media[^']*)'/)[1].replace(/\\'/g,"'");await pg.addStyleTag({content:s});}
const el=await pg.$('#tasarim-atolyesi');await el.scrollIntoViewIfNeeded();await pg.waitForTimeout(700);await el.screenshot({path:cik});await b.close();srv.close();})();

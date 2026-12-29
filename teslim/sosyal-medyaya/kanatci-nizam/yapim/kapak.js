const {chromium}=require('playwright'),fs=require('fs');const S=process.argv[2],R=process.argv[3];
const b=p=>fs.readFileSync(p).toString('base64');const F=S+'/seo/onizleme/cok-dil/assets/fonts/blinker-700-latin';
const h=`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${b(F+'.woff2')})}
@font-face{font-family:B;src:url(data:font/woff2;base64,${b(F+'-ext.woff2')});unicode-range:U+0100-02FF,U+1E00-1EFF}
*{margin:0}body{width:1080px;height:1920px;background:url(data:image/png;base64,${b('../zemin.png')});position:relative}
h1{position:absolute;top:1412px;width:1080px;text-align:center;font:700 148px/1.1 B;letter-spacing:-.01em;color:#fff;text-shadow:0 4px 24px #000c}
img{position:absolute;width:150px;left:465px;top:1588px}</style><h1>Logoya iyi bak.</h1><img src="data:image/svg+xml;base64,${b(R+'/teslim/oyun-sicak-servis/logo.svg')}">`;
(async()=>{const c=await chromium.launch(),p=await c.newPage({viewport:{width:1080,height:1920}});await p.setContent(h);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:'k.png'});await c.close()})()

const {chromium}=require('playwright'),fs=require('fs');const S=process.argv[2],R=process.argv[3];
const b=(p)=>fs.readFileSync(p).toString('base64');const F=S+'/agac/font/pf-600-latin';
const h=`<style>@font-face{font-family:P;src:url(data:font/woff2;base64,${b(F+'.woff2')})}
@font-face{font-family:P;src:url(data:font/woff2;base64,${b(F+'-ext.woff2')});unicode-range:U+0100-02FF,U+1E00-1EFF}
*{margin:0}body{width:1080px;height:1920px;background:url(data:image/png;base64,${b('zemin.png')});position:relative}
h1{position:absolute;top:1130px;width:1080px;text-align:center;font:600 122px/1.12 P;font-variant-numeric:lining-nums;color:#fff6e6;text-shadow:0 3px 22px #000a}
b{color:#f5cf7c;font-weight:600}img{position:absolute;width:210px;left:435px;top:1480px}</style>
<h1><b>2027</b> ağacında<br>yeni süsler var.</h1><img src="data:image/svg+xml;base64,${b(R+'/teslim/oyun-sicak-servis/logo.svg')}">`;
(async()=>{const c=await chromium.launch(),p=await c.newPage({viewport:{width:1080,height:1920}});await p.setContent(h);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:'k.png'});await c.close()})()

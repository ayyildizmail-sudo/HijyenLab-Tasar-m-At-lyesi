import * as T from './three.js';
// %100 pamuk oshibori 22,5×24,5 cm: soldan sağa ikiye → iki köşe içe → rulo. Doku kendi rulo fotoğrafımızdan.
const cl=v=>Math.max(0,Math.min(1,v)),sn=v=>v*v*(3-2*v),pr=(t,a,b)=>cl((t-a)/(b-a));
export const W=848,L=2*W*24.5/22.5,RL=146,R0=26,P=Math.PI*(RL*RL-R0*R0)/L,TIP=70,TH=15,NX=250,NY=270,ALFA=2.62;
const Rr=s=>Math.sqrt(R0*R0+Math.max(0,Math.min(L,s))*P/Math.PI);
// n yönünde q kadar dışarıda kalan parça, h kalınlığını koruyarak yarıçaplı kıvrımla katlanır
const kat=(q,h,ro,a)=>{const e=ro-h;if(q<ro*a)return[e*Math.sin(q/ro),ro-e*Math.cos(q/ro)];const u=q-ro*a;return[e*Math.sin(a)+u*Math.cos(a),ro-e*Math.cos(a)+u*Math.sin(a)]};
const yari=(p,f)=>{const q=-W/2-p[0];if(q<=0)return;const v=p[1]/L,g=sn(cl(f*1.28-.28*(1-v)));if(g<=0)return;const ro=TH*.55+190*Math.pow(Math.sin(g*Math.PI),1.0),[al,z]=kat(q,0,ro,g*Math.PI);p[0]=-W/2-al;p[2]=z;p[2]+=2*g};
const kose=(p,sg,f,CA,SA)=>{const q=sg*(p[0]-TIP)*CA+(p[1]-L)*SA;if(q<=0||f<=0)return;const ro=TH*1.45+58*Math.sin(f*Math.PI),nx=sg*CA,ny=SA,fx=p[0]-nx*q,fy=p[1]-ny*q,[al,z]=kat(q,p[2],ro,f*Math.PI);p[0]=fx+nx*al;p[1]=fy+ny*al;p[2]=z};
export const nokta=(u,v,k,f1,f2,s,p)=>{p[0]=u;p[1]=v;p[2]=0;yari(p,k);kose(p,1,f1,.809,.588);kose(p,-1,f2,.707,.707);const y=p[1],h=p[2];
 if(y<s){const R=Rr(s),r0=Rr(y),tw=2*Math.PI/P*(R-r0),r=r0+(Math.max(r0,R-24*tw/6.283)-r0)*sn(pr(s,L*.3,L*.97)),th=tw+Math.max(0,s-L)/RL,q=Math.max(4,r-h*.55);p[1]=s-q*Math.sin(th);p[2]=R-q*Math.cos(th)}
 else p[2]+=(5+5*Math.sin(u*.006+v*.003+.6)*Math.sin(v*.005+u*.002));return p};
export async function kur(){
 const rn=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});rn.setSize(1080,1920);rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFShadowMap;rn.outputColorSpace=T.SRGBColorSpace;rn.toneMapping=T.NoToneMapping;
 const sc=new T.Scene(),D=5200,cam=new T.PerspectiveCamera(2*Math.atan(960/D)*180/Math.PI,1080/1920,500,8000);
 const ld=new T.TextureLoader(),[re,no,af,re2,no2,fo]=await Promise.all(['d_renk.jpg','d_normal.png','d_alfa.png','d2_renk.jpg','d2_normal.png','d2_foto.png'].map(f=>ld.loadAsync(f)));re.colorSpace=re2.colorSpace=fo.colorSpace=T.SRGBColorSpace;for(const q of[re,no,af,re2,no2,fo])q.anisotropy=8;
 const m=new T.MeshStandardMaterial({map:re,normalMap:no,normalScale:new T.Vector2(.30,.30),alphaMap:af,alphaTest:.5,alphaToCoverage:true,roughness:1,side:T.FrontSide,shadowSide:T.DoubleSide});const bw={value:0},ma=m.clone();ma.map=re2;ma.normalMap=no2;ma.side=T.BackSide;ma.onBeforeCompile=q=>{q.uniforms.bw=bw;q.uniforms.fo={value:fo};q.fragmentShader='uniform float bw;uniform sampler2D fo;\n'+q.fragmentShader.replace('#include <opaque_fragment>','vec4 bk=texture2D(fo,vMapUv);outgoingLight=mix(outgoingLight,bk.rgb,bw*bk.a);\n#include <opaque_fragment>')};
 const g=new T.PlaneGeometry(1,1,NX,NY),me=new T.Mesh(g,m);me.castShadow=me.receiveShadow=true;me.frustumCulled=false;sc.add(me);me.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,alphaMap:af,alphaTest:.5,side:T.DoubleSide});
 const mb=new T.Mesh(g,ma);mb.receiveShadow=true;mb.frustumCulled=false;sc.add(mb);const gu=new T.DirectionalLight(0xffffff,2.12);gu.castShadow=true;gu.shadow.mapSize.set(3072,3072);gu.shadow.radius=9;gu.shadow.bias=-.0022;const sk=gu.shadow.camera;sk.near=100;sk.far=6000;sc.add(gu,gu.target);
 const hm=new T.HemisphereLight(0xffffff,0xccc8c4,1.52);hm.position.set(0,1,.55);sc.add(hm);
 const pos=g.attributes.position,uv=g.attributes.uv,o=[0,0,0];
 const uvm=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{af:{value:af}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D af;void main(){if(texture2D(af,v).g<.5)discard;gl_FragColor=vec4(v,gl_FrontFacing?1.:2.,1.);}'});
 const rt=new T.WebGLRenderTarget(1080,1920,{type:T.FloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 return {boy(a,b){rn.setSize(a,b,false)},uvgec(){const e=me.material;mb.visible=false;me.material=uvm;rn.setRenderTarget(rt);rn.setClearColor(0,0);rn.clear();rn.render(sc,cam);const b=new Float32Array(1080*1920*4);rn.readRenderTargetPixels(rt,0,0,1080,1920,b);rn.setRenderTarget(null);me.material=e;mb.visible=true;return b},canvas:rn.domElement,ciz(k,f1,f2,s,cx,cy,zoom,w=0,bu=0){bw.value=w;for(let i=0;i<pos.count;i++){nokta(-1.5*W+uv.getX(i)*2*W,uv.getY(i)*L,k,f1,f2,s,o);
   if(bu){const x=o[0],R=Rr(s),dy=o[1]-s,dz=o[2]-R,ra=Math.hypot(dy,dz),t0=Math.atan2(dy,dz),g=Math.exp(-(x/250)*(x/250)),th=t0+bu*1.25*Math.tanh(x/260)/Math.tanh(1.6),ks=1-bu*.30*g+bu*.075*(.35+g)*Math.sin(3*t0+.4)*Math.min(1,ra/RL);o[0]=x*(1-bu*.045);o[1]=s+ra*ks*Math.sin(th);o[2]=R+ra*ks*Math.cos(th)}pos.setXYZ(i,o[0],o[1],o[2])}pos.needsUpdate=true;g.computeVertexNormals();
  const e=1040/zoom;sk.left=-e*.75;sk.right=e*.75;sk.top=e;sk.bottom=-e;sk.updateProjectionMatrix();
  cam.position.set(cx,cy,D);cam.lookAt(cx,cy,0);cam.zoom=zoom;cam.updateProjectionMatrix();gu.target.position.set(cx,cy,0);gu.position.set(cx-450,cy+1575,2025);rn.render(sc,cam)}}}

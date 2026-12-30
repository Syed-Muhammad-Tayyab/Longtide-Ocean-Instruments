// One fixed canvas behind the page: sea photo, reef flight, and every little window with an instrument in it.
import * as T from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {make,apart} from './models.js'
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sg=(v,a,b)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)}
const light=(s,r)=>{s.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment,.04).texture;s.environmentIntensity=.34;const a=new T.DirectionalLight('#fff',2.5);a.position.set(-3,5,4);const b=new T.DirectionalLight('#dfe6ff',.9);b.position.set(5,1,-4);s.add(a,b)}
const setup=(cv,o)=>{const r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',...o});r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.9;return r}
const turn=(g,t)=>g.traverse(o=>{if(o.userData.spin)o.rotation[o.userData.axis]=t*o.userData.spin})
export function page(cv,asc,img,E){
 const r=setup(cv),s=new T.Scene,cam=new T.PerspectiveCamera(26,1,.1,60),M=make.map(f=>f());light(s,r);r.autoClear=false;r.setScissorTest(true);r.localClippingEnabled=false
 let W,H,D;const size=()=>{W=document.documentElement.clientWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,1.75);r.setPixelRatio(D);r.setSize(W,H,false);asc.width=W;asc.height=H}
 size();addEventListener('resize',size)
 const tl=new T.TextureLoader,tex=k=>{const t=tl.load(img[k]);t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;return t},A=tex('hero'),B=tex('reef')
 const U={A:{value:A},B:{value:B},R:{value:new T.Vector2},a:{value:new T.Vector4},b:{value:new T.Vector4},va:{value:0},vb:{value:0},t:{value:0},sh:{value:new T.Vector4(0,0,1,0)},ha:{value:0}}
 const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'void main(){gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:`uniform sampler2D A,B;uniform vec2 R;uniform vec4 a,b,sh;uniform float va,vb,t,ha;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 vec3 gr(vec3 c,float s,vec3 k){float l=dot(c,vec3(.3,.55,.15));return mix(vec3(l),c,s)*k;}
 void main(){vec2 p=gl_FragCoord.xy/R*vec2(1.);p.y=1.-p.y;vec2 px=p*b.w*vec2(1.);vec3 c=vec3(.047);
 if(va>0.){vec2 u=(vec2(p.x*a.z,p.y*a.w)-vec2(a.x,a.y));vec2 q=u/vec2(ha*1.7241,ha);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec3 k=texture2D(A,vec2(q.x,1.-q.y)).rgb;k=gr(k,.42,vec3(.40,.42,.45));k=pow(k,vec3(1.25))*1.12;float e=smoothstep(.02,.26,q.y)*smoothstep(1.,.52,q.y);c=mix(c,k,e*va);}}
 if(vb>0.){vec2 u=(p-.5)*vec2(a.z/a.w,1.)*b.z;float cs=cos(b.w),sn=sin(b.w);u=mat2(cs,-sn,sn,cs)*u;vec2 q=u/vec2(1.5,1.)+b.xy;q=abs(mod(q,2.)-1.);vec3 k=texture2D(B,q).rgb;k=gr(k,.5,vec3(.33,.36,.37));
  vec2 S=(p*vec2(a.z,a.w)-sh.xy)/sh.z;k*=1.-sh.w*.55*exp(-dot(S*vec2(1.,1.9),S*vec2(1.,1.9))*2.2);
  vec2 g=p*vec2(a.z,a.w)/7.;float m=smoothstep(.50,.56,n(floor(g)*.032+vec2(t*.05,b.y*9.)))*step(.17,dot(k,vec3(.33)));float d=length(fract(g)-.5);k+=m*smoothstep(.24,.14,d)*.17*step(.25,h(floor(g)+floor(t*3.)*.0));
  c=mix(c,k,vb);}
 c+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*.020;gl_FragColor=vec4(c,1.);}`}))
 const qs=new T.Scene;qs.add(q);const qc=new T.Camera
 const bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({color:'#1b1b1b',depthTest:false,depthWrite:false,toneMapped:false}));const bs=new T.Scene;bs.add(bg)
 const shot=(m,x,y,w,h,f,plane,fill)=>{const X=Math.max(0,x),Y=Math.max(0,y),X2=Math.min(W,x+w),Y2=Math.min(H,y+h);if(X2-X<2||Y2-Y<2)return;r.setViewport(x,H-y-h,w,h);r.setScissor(X,H-Y2,X2-X,Y2-Y);if(fill)r.render(bs,qc);r.clearDepth();s.add(m);m.rotation.set(0,0,0);m.position.set(0,0,0);apart(m,0);cam.aspect=w/h;cam.fov=26;cam.up.set(0,1,0);f(m,cam);cam.updateProjectionMatrix();r.clippingPlanes=plane?[plane]:[];r.render(s,cam);r.clippingPlanes=[];s.remove(m)}
 // how each window looks at its instrument: [turn, pitch, distance, aim x, y, z]
 const V={t0:[.5,.10,3.6,.1,1.0,0],t1:[-.9,.22,3.4,1.0,.0,.1],t2:[-.75,.62,3.0,.95,.12,0],t3:[.3,.05,3.2,0,.05,.2],a:[.35,.12,7.2,0,.05,0],b:[.6,.08,4.2,0,1.05,0],c:[-.65,.32,4.6,.75,.05,0],c0:[.4,.28,3.9,.15,.35,0],c1:[-.62,.30,4.5,.75,.0,.1],c2:[-.72,.55,4.4,.55,.12,0],c3:[.32,.12,4.8,0,.0,0]}
 const mir=V.c1&&0,wp=new T.Plane(new T.Vector3(0,1,0),0)
 // hero flock
 const N=innerWidth<760?5:9,F=Array.from({length:N},(_,i)=>({k:[0,2,1,0,2,0,1,2,0][i],x:0,y:0,a:0,o:i/(N-1)-.5,p:i*1.7,s:0,r:i*2.3})),tgt={x:.62,y:.30,on:0};let last=-1e9
 const move=e=>{if(e.clientY+scrollY<989){tgt.x=e.clientX/W;tgt.y=(e.clientY+scrollY)/H;tgt.on=1;last=performance.now()}};addEventListener('pointermove',move,{passive:true});addEventListener('pointerdown',move,{passive:true})
 F.forEach(f=>{f.x=W*(.5+f.o);f.y=H*.36})
 // letters over the photo
 const c2=asc.getContext('2d');let lum=null;{const i=new Image;i.onload=()=>{const c=document.createElement('canvas');c.width=250;c.height=145;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,250,145);lum=g.getImageData(0,0,250,145).data};i.src=img.hero}
 const P=[0,1,2].map(i=>({t:-i*2.1,x:0,y:0,n:0})),rn=(a,b)=>a+Math.random()*(b-a),lab=['FLOE','SWELL','DRIFT','EDGE'];let hx=0,hw=0
 function ascii(now,sc){c2.clearRect(0,0,W,H);if(sc>H||!lum)return;const hh=Math.max(1126,H*1.31),w=hh*1.7241,cx=7,cy=5.4;c2.font='600 7px ui-monospace,Menlo,Consolas,monospace';c2.fillStyle='#fff';const fade=1-sg(sc,H*.3,H*.8)
  for(const p of P){let k=(now/1000-p.t)/6.2;if(k>1||!p.n){p.t=now/1000+(p.n?0:P.indexOf(p)*2.1);p.n++;p.x=rn(.30,.92)*W;p.y=rn(.24,.56)*H;p.w=rn(130,300);p.h=rn(26,74);p.l=lab[Math.floor(rn(0,4))];p.id=String(Math.floor(rn(1,99))).padStart(3,'0');p.v=rn(.1,2.4).toFixed(1);k=0}if(k<0)continue
   const g=sg(k,0,.42),o=1-sg(k,.72,1);c2.globalAlpha=fade*o*.8;for(let j=0;j*cy<p.h;j++)for(let i=0;i*cx<p.w*2;i++){const X=p.x-p.w+i*cx,Y=p.y-p.h/2+j*cy,d=Math.abs(i*cx-p.w)/p.w;if(d>g*(1.1-.5*Math.abs(j*cy/p.h-.5)))continue;const u=Math.floor((X-hx)/w*250),v=Math.floor((Y+sc-(-64))/hh*145);if(u<0||v<0||u>249||v>144)continue;const L=lum[(v*250+u)*4];if(L<135)continue;c2.fillText(L>225?'=':L>185?'-':L>160?':':'.',X,Y)}
   if(k>.18){c2.globalAlpha=fade*o;const s=`[ ${p.l} ${p.id}  ${p.v} ${p.l=='SWELL'?'m':'kn'} ]`;c2.fillText(s.slice(0,Math.floor((k-.18)*90)),p.x-40,p.y-p.h/2-7)}}
  for(const f of F){if(f.s<.05||f.py==null)continue;c2.strokeStyle='#fff';for(let j=0;j<3;j++){const e=((now/2600+f.p+j/3)%1);c2.globalAlpha=fade*f.s*(1-e)*.22;c2.beginPath();c2.ellipse(f.px,f.py,f.z*(.16+e*.36),f.z*(.16+e*.36)*.24,0,0,6.29);c2.stroke()}}c2.globalAlpha=1}
 const box=[...document.querySelectorAll('[data-box]')],fl=document.querySelector('#flight'),st={drag:0}
 function frame(now){requestAnimationFrame(frame);if(document.hidden||E.hold)return;const t=calm?4:now/1000,sc=scrollY;U.t.value=t;U.R.value.set(W*D,H*D);const hh=Math.max(1126,H*1.31),w=hh*1.7241;hx=-(w-W)*.5-(tgt.x-.5)*18*(calm?0:1);U.ha.value=hh;U.a.value.set(hx,-64-sc*1.0,W,H);U.va.value=sc<1100?1:0
  const fr=fl.getBoundingClientRect(),k=-(fr.top-H*.5)/fr.height,vb=sg(k,.02,.16)*(1-sg(k,.86,.99));U.vb.value=vb;U.b.value.set(.62+k*.5,.15+k*1.5,.62+.12*Math.sin(k*3),-.35+k*.5)
  const mach=[[1,.02,.36],[2,.35,.67],[0,.68,.98]].find(m=>k>m[1]&&k<m[2]);let fly=null;if(vb>0&&mach){const e=(k-mach[1])/(mach[2]-mach[1]),i=mach[0],big=Math.min(W*.62,H*1.05),x=i==0?W*(.90-.34*e):W*(.10+.36*e),y=H*(1.30-1.62*e),v=sg(e,.02,.15)*(1-sg(e,.86,.99));fly=[i,x,y,big,e];U.sh.value.set(x+big*.10,y+big*.17,big*.36,v)}else U.sh.value.w=0
  r.setViewport(0,0,W,H);r.setScissor(0,0,W,H);r.render(qs,qc);M.forEach(m=>turn(m,t))
  if(fly){const[i,x,y,z,e]=fly;r.toneMappingExposure=W<900?.17:.36;shot(M[i],x-z/2,y-z/2,z,z,(m,c)=>{m.rotation.set(0,i==0?e*1.2:1.15+Math.sin(t*.4)*.04,0);m.rotation.z=i==0?.12:Math.sin(t*.6)*.03;const d=m.userData.h*(i==0?3.1:2.9),a=i==0?.95:1.02;c.position.set(0,Math.sin(a)*d,Math.cos(a)*d);c.lookAt(0,m.userData.y,0)});r.toneMappingExposure=.9}
  if(sc<H){const hz=H*.24-sc,idle=now-last>9000;if(idle&&now>3500){tgt.x=.60+.24*Math.sin(t*.13);tgt.y=.36+.05*Math.sin(t*.21);tgt.on=1}
   for(const f of [...F].sort((a,b)=>a.y-b.y)){const X=tgt.x*W+f.o*W*.86,Y=cl(tgt.y*H-H*.06+Math.cos(f.o*4.2)*-H*.05+Math.sin(f.p*3.1)*H*.09,H*.275,H*.60),L=.018+.012*Math.abs(Math.sin(f.p));const vx=(X-f.x)*L;f.x+=vx;f.y+=(Y-f.y)*L;f.s+=((tgt.on?1:0)-f.s)*(.02+.012*Math.abs(Math.sin(f.p*2)));f.a+=((vx*.10)-f.a)*.05
    const dep=cl((f.y-H*.24)/(H*.40)),z=(105+dep*235)*(W<760?.72:1);f.z=z;f.px=f.x;f.py=f.y-sc+z*.055;if(f.s<.01)continue;wp.constant=0;shot(M[f.k],f.x-z/2,f.y-sc-z/2,z,z,(m,c)=>{const b=Math.sin(t*1.1+f.p);m.position.y=-.08+b*.045-(1-f.s)*2.6;m.rotation.set(Math.sin(t*.9+f.p)*.06,f.k==0?f.r+t*.1:(vx>0?-.5:.5+Math.PI)+f.r*.08,Math.sin(t*.8+f.p*2)*.07-cl(f.a,-.2,.2));if(f.k==1)m.position.y+=.10;c.position.set(0,1.1,8.2);c.lookAt(0,.42,0)},wp)}}
  for(const b of box){const q=b.getBoundingClientRect();if(q.bottom<0||q.top>H||q.right<0||q.left>W||!q.width)continue;const i=+b.dataset.box,v=V[b.dataset.v],p=(q.top+q.height/2)/H-.5,hv=b._h=(b._h||0)+((b.matches(':hover')||b.parentNode.matches('a:hover,button:hover')?1:0)-(b._h||0))*.07
   shot(M[i],q.left,q.top,q.width,q.height,(m,c)=>{const a=v[0]+p*-.55+hv*.5+(b.dataset.v[0]=='c'&&b.dataset.v[1]?E.car*.0006:0),d=v[2]*(1-hv*.05)*(q.height/q.width<1.1?.9:1),h=v[1]+p*.10;m.rotation.y=a;const aim=new T.Vector3(v[3],v[4],v[5]).applyAxisAngle(new T.Vector3(0,1,0),a);c.position.set(aim.x,aim.y+Math.sin(h)*d,aim.z+Math.cos(h)*d);c.lookAt(aim)},null,true)}
  ascii(now,sc)}
 requestAnimationFrame(frame)}
export function viewer(cv,E){const r=setup(cv,{alpha:true}),s=new T.Scene,cam=new T.PerspectiveCamera(26,1,.1,80);light(s,r);const M=make.map(f=>f());let g=null,a=.5,b=.25,ta=.5,tb=.25,k=0,tk=0,on=false,d=null,auto=true,pick=null
 const hi=n=>{pick=n;g&&g.children.forEach(p=>p.traverse(o=>{if(o.isMesh){if(!o._m)o._m=o.material;if(n&&p.name!=n){if(!o._g){o._g=o._m.clone();o._g.transparent=true;o._g.opacity=.10;o._g.depthWrite=false}o.material=o._g}else o.material=o._m}}))}
 cv.onpointerdown=e=>{d=[e.clientX,e.clientY,ta,tb];auto=false;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(d){ta=d[2]+(e.clientX-d[0])*.009;tb=cl(d[3]+(e.clientY-d[1])*.006,-.9,1.4)}};cv.onpointerup=cv.onpointercancel=()=>d=null
 cv.onkeydown=e=>{const m={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowUp:[0,.15],ArrowDown:[0,-.15]}[e.key];if(m){e.preventDefault();auto=false;ta+=m[0];tb=cl(tb+m[1],-.9,1.4)}}
 const f=n=>{if(!on)return;requestAnimationFrame(f);const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const D=Math.min(devicePixelRatio||1,1.75);if(cv.width!=Math.round(w*D)||cv.height!=Math.round(h*D)){r.setPixelRatio(D);r.setSize(w,h,false)}if(auto&&!calm)ta+=.0035;a+=(ta-a)*.12;b+=(tb-b)*.12;k+=(tk-k)*.09;apart(g,k*.8);turn(g,n/1000);g.rotation.y=a;const z=g.userData.h*(2.7+k*1.5)*Math.max(1,1.05/(w/h));cam.aspect=w/h;cam.position.set(0,g.userData.y+Math.sin(b)*z,Math.cos(b)*z);cam.lookAt(0,g.userData.y+k*.15,0);cam.updateProjectionMatrix();r.render(s,cam)}
 return{show(i){if(g){hi(null);s.remove(g)}g=M[i];s.add(g);k=tk=0;ta=a=[.5,-.7,-.75,.35][i];tb=b=.25;auto=true;if(!on){on=true;requestAnimationFrame(f)}},apart(v){tk=v},hi,off(){on=false},get state(){return{k,tk,pick,a}}}}

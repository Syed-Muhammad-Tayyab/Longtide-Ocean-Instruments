// The four instruments, built from code. Every part carries `pull`, the direction it moves when the thing is taken apart.
import * as T from 'three'
const V=(x,y)=>new T.Vector2(x,y),std=(c,r=.55,m=.05,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o})
const W=std('#cfcfd2',.5),G=std('#8d8e92',.5,.25),K=std('#17181a',.45,.2),M=std('#b9babd',.28,.85),S=std('#0f1114',.18,.5),LENS=new T.MeshPhysicalMaterial({color:'#05070a',roughness:.05,metalness:.2,clearcoat:1})
const m=(g,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,mat);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return o}
const lathe=(p,s=72)=>new T.LatheGeometry(p.map(([a,b])=>V(a,b)),s),cyl=(a,b,h,s=32)=>new T.CylinderGeometry(a,b,h,s),box=(x,y,z)=>new T.BoxGeometry(x,y,z)
const rod=(a,b,r,mat=M)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),o=m(cyl(r,r,A.distanceTo(B),14),mat);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize());return o}
const part=(name,pull,...os)=>{const g=new T.Group;g.name=name;g.userData.pull=new T.Vector3(...pull);os.flat().forEach(o=>g.add(o));return g}
// lettering, printed on the shells
const mark=(c,x,y,s)=>{c.lineWidth=s*.17;c.lineCap='butt';for(const[k,w]of[[0,1],[.34,.72],[.68,.44]]){c.beginPath();c.moveTo(x-s*w/2,y+k*s);c.quadraticCurveTo(x,y+k*s+s*.34,x+s*w/2,y+k*s);c.stroke()}}
export function print(w,h,fn,size=1024){const c=document.createElement('canvas');c.width=size;c.height=Math.round(size*h/w);const g=c.getContext('2d');g.fillStyle=g.strokeStyle='#55565b';g.textAlign='center';g.textBaseline='middle';fn(g,c.width,c.height);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false,side:T.DoubleSide})}
const F=(s,w=600)=>`${w} ${s}px Onest, sans-serif`
const band=(n,sub)=>print(6.28,.34,(c,w,h)=>{for(const k of[.25,.75]){c.font=F(h*.52);c.fillText(n,w*k-w*.02,h*.52);mark(c,w*(k+.075),h*.28,h*.5);c.font=F(h*.16,500);c.textAlign='left';c.fillText('LONGTIDE INSTRUMENTS',w*(k+.105),h*.38);c.fillText(sub,w*(k+.105),h*.60);c.textAlign='center'}},4096)
const spin=(g,s,a='y')=>{g.userData.spin=s;g.userData.axis=a;return g}

function mast(){const g=new T.Group
 g.add(part('Float',[0,0,0],m(lathe([[0,-.34],[.62,-.34],[.86,-.27],[1,-.12],[1.03,0],[1,.13],[.90,.21],[.72,.24],[0,.24]]),W),m(new T.CylinderGeometry(1.034,1.034,.17,96,1,true),band('40','MOORED UNIT / 2026'),0,.005),m(new T.TorusGeometry(1.028,.012,8,96),K,0,-.10,0,Math.PI/2),...[0,1,2,3,4,5].map(i=>m(cyl(.035,.035,.03,16),M,Math.cos(i*1.047)*.80,.24,Math.sin(i*1.047)*.80))))
 g.add(part('Battery well',[0,-.65,0],m(lathe([[0,-1.02],[.24,-1.02],[.27,-.98],[.27,-.36],[0,-.36]]),G),m(cyl(.285,.285,.05,40),K,0,-.62),m(cyl(.285,.285,.05,40),K,0,-.86)))
 g.add(part('Sinker',[0,-1.25,0],m(lathe([[0,-1.44],[.20,-1.42],[.34,-1.30],[.34,-1.18],[.18,-1.08],[0,-1.06]]),K),m(new T.TorusGeometry(.10,.022,10,32),M,0,-1.53)))
 const L=[];for(let i=0;i<4;i++){const a=i*Math.PI/2+.785,c=Math.cos(a),s=Math.sin(a),n=a+Math.PI/2,p=(r,y,q=a)=>[Math.cos(q)*r,y,Math.sin(q)*r];L.push(rod(p(.60,.24),p(.27,1.34),.026,W),rod(p(.50,.60),p(.38,.99,n),.012),rod(p(.50,.60,n),p(.38,.99),.012))}
 const ring=(r,y)=>{const o=[];for(let i=0;i<4;i++){const a=i*Math.PI/2+.785,b=a+Math.PI/2;o.push(rod([Math.cos(a)*r,y,Math.sin(a)*r],[Math.cos(b)*r,y,Math.sin(b)*r],.016,W))}return o}
 g.add(part('Tower',[0,.45,0],L,ring(.50,.60),ring(.38,.99),m(cyl(.33,.33,.045,48),W,0,1.35),m(cyl(.13,.16,.62,32),G,0,.55)))
 const P=[];for(let i=0;i<4;i++){const a=i*Math.PI/2,h=new T.Group,c=new T.Group;h.add(m(box(.50,.42,.022),K),m(box(.46,.38,.026),S));for(let k=1;k<4;k++)h.add(m(box(.004,.38,.030),M,-.23+k*.115));for(let k=1;k<3;k++)h.add(m(box(.46,.004,.030),M,0,-.19+k*.127));h.position.set(0,.80,.47);h.rotation.x=-.30;c.add(h);c.rotation.y=a;P.push(c)}
 g.add(part('Solar panels',[0,.75,0],P))
 g.add(part('Lantern',[0,1.35,0],m(cyl(.11,.13,.10,32),K,0,1.42),m(lathe([[0,1.47],[.095,1.47],[.10,1.58],[.075,1.66],[0,1.68]],40),std('#f3ead2',.15,0,{emissive:'#ffdf9a',emissiveIntensity:.55}))))
 const cup=new T.Group;for(let i=0;i<3;i++){const a=i*2.094,b=m(new T.SphereGeometry(.045,18,10,0,Math.PI),K);b.material=K.clone();b.material.side=T.DoubleSide;b.position.set(Math.cos(a)*.16,0,Math.sin(a)*.16);b.rotation.y=-a;cup.add(rod([0,0,0],[Math.cos(a)*.14,0,Math.sin(a)*.14],.007),b)}cup.add(m(cyl(.02,.02,.05,16),K));cup.position.set(.22,1.86,0)
 g.add(part('Wind and radio',[.25,1.75,0],rod([.22,1.36,0],[.22,1.83,0],.013),spin(cup,2.6),rod([-.22,1.36,.05],[-.22,2.18,.05],.008,K),m(lathe([[0,0],[.075,0],[.085,.03],[.075,.08],[0,.10]],32),W,-.08,1.37,-.22),rod([.02,1.36,.24],[.02,1.66,.24],.011),m(new T.TorusGeometry(.03,.007,8,20),M,.02,1.69,.24)))
 g.userData={h:3.75,y:.33};return g}

function glide(){const g=new T.Group,L=p=>{const l=lathe(p);l.rotateZ(-Math.PI/2);return l}
 g.add(part('Hull',[0,0,0],m(L([[0,-.95],[.235,-.95],[.25,-.90],[.25,.90],[.235,.95],[0,.95]]),W),...[-.93,-.32,.32,.93].map(x=>m(new T.TorusGeometry(.249,.008,8,72),K,x,0,0,0,Math.PI/2))))
 const lab=m(new T.CylinderGeometry(.2525,.2525,1.7,64,1,true,-.75,2.2),print(1.7,.97,(c,w,h)=>{c.save();c.translate(w/2,h/2);c.rotate(Math.PI/2);c.font=F(h*.34);c.fillText('11',0,-w*.33);c.restore();mark(c,w*.5,h*.34,h*.22);c.font=F(h*.075,600);c.fillText('LONGTIDE',w*.5,h*.62);c.font=F(h*.05,500);c.fillText('GL-211 / 1000 M',w*.5,h*.72)}),0,0,0,0,0,-Math.PI/2)
 g.children[0].add(lab)
 g.add(part('Nose',[1.05,0,0],m(L([[.25,.95],[.247,1.05],[.225,1.22],[.17,1.38],[.09,1.47],[0,1.50]]),K),m(new T.TorusGeometry(.232,.010,8,64),M,1.18,0,0,0,Math.PI/2),m(cyl(.03,.03,.02,20),LENS,1.36,.155,0,0,0,-.6)))
 g.add(part('Tail cone',[-.75,0,0],m(L([[0,-1.62],[.045,-1.60],[.09,-1.45],[.18,-1.18],[.235,-1.0],[.25,-.95]]),W)))
 const wing=s=>{const h=new T.Shape;h.moveTo(.18,0);h.quadraticCurveTo(-.02,.62,-.46,1.24);h.lineTo(-.60,1.25);h.quadraticCurveTo(-.32,.55,-.26,0);const e=new T.ExtrudeGeometry(h,{depth:.018,bevelEnabled:true,bevelSize:.012,bevelThickness:.010,bevelSegments:3,curveSegments:24});const o=m(e,W);o.rotation.x=Math.PI/2*s;o.position.set(-.05,s>0?.012:-.012,s*.2);return o}
 g.add(part('Wings',[0,.55,0],wing(1),wing(-1)))
 const f=new T.Shape;f.moveTo(.16,0);f.quadraticCurveTo(.05,.26,-.10,.48);f.lineTo(-.24,.48);f.quadraticCurveTo(-.17,.24,-.18,0);const fe=new T.ExtrudeGeometry(f,{depth:.022,bevelEnabled:true,bevelSize:.010,bevelThickness:.008,bevelSegments:3});fe.translate(0,0,-.011)
 g.add(part('Fin and aerial',[-.75,.65,0],m(fe,W,-1.28,.13,0),rod([-1.60,0,0],[-2.45,.10,0],.012,K),m(new T.SphereGeometry(.022,16,12),K,-2.45,.10,0)))
 g.add(part('Water sensor',[.35,-.65,0],m(new T.CapsuleGeometry(.052,.42,8,24),G,.35,-.31,.0,0,0,Math.PI/2),m(box(.16,.09,.03),K,.30,-.255,0),m(cyl(.03,.03,.06,20),M,.62,-.31,0,0,0,Math.PI/2)))
 g.userData={h:2.9,y:.05};return g}

function skim(){const g=new T.Group,s=new T.Shape;s.moveTo(1.55,0);s.bezierCurveTo(1.45,.34,.85,.52,.1,.52);s.bezierCurveTo(-.7,.52,-1.3,.44,-1.42,.30);s.lineTo(-1.42,-.30);s.bezierCurveTo(-1.3,-.44,-.7,-.52,.1,-.52);s.bezierCurveTo(.85,-.52,1.45,-.34,1.55,0)
 const e=new T.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:8,curveSegments:48});e.rotateX(-Math.PI/2);g.add(part('Deck',[0,0,0],m(e,W),m(new T.PlaneGeometry(.62,.62),print(1,1,(c,w)=>{c.save();c.translate(w/2,w/2);c.rotate(-Math.PI/2);c.font=F(w*.42);c.fillText('12',0,w*.02);c.restore()}),1.0,.153,0,-Math.PI/2),m(new T.PlaneGeometry(.30,.30),print(1,1,(c,w)=>{c.save();c.translate(w/2,w/2);c.rotate(-Math.PI/2);mark(c,0,-w*.30,w*.5);c.font=F(w*.085,600);c.fillText('LONGTIDE',0,w*.22);c.restore()}),-1.18,.153,0,-Math.PI/2)))
 const P=[];for(const x of[-.72,-.20,.32]){P.push(m(box(.49,.014,.72),K,x,.158),m(box(.46,.018,.69),S,x,.159));for(let i=1;i<4;i++)P.push(m(box(.004,.020,.69),M,x-.23+i*.115,.159));for(let i=1;i<6;i++)P.push(m(box(.46,.020,.003),M,x,.159,-.345+i*.115))}
 g.add(part('Solar deck',[0,.55,0],P))
 g.add(part('Mast',[-.1,1.15,0],m(cyl(.05,.07,.06,28),K,-.98,.18),rod([-.98,.18,0],[-.98,.86,0],.016,W),m(lathe([[0,0],[.07,0],[.08,.03],[.065,.09],[0,.10]],32),W,-.98,.62,0),m(cyl(.032,.032,.07,24),std('#f3ead2',.15,0,{emissive:'#ffdf9a',emissiveIntensity:.55}),-.98,.90),rod([-.98,.70,.0],[-.98,.70,.22],.008),m(box(.07,.05,.07),K,-.98,.70,.24)))
 g.add(part('Keel',[0,-.65,0],m(box(.34,.52,.045),W,.05,-.28),m(new T.CapsuleGeometry(.105,.95,10,36),G,.05,-.60,0,0,0,Math.PI/2),m(new T.SphereGeometry(.085,28,18),LENS,.60,-.60)))
 const pr=new T.Group;for(let i=0;i<5;i++){const b=m(box(.012,.115,.05),K);b.position.y=.075;const q=new T.Group;q.add(b);b.rotation.y=.6;q.rotation.x=i*1.2566;pr.add(q)}pr.add(m(new T.SphereGeometry(.028,16,12),M));pr.position.set(-.78,-.60,0)
 g.add(part('Thruster',[-.65,-.65,0],spin(pr,5,'x'),m(new T.TorusGeometry(.155,.024,14,48),W,-.78,-.60,0,0,Math.PI/2),rod([-.60,-.60,0],[-.78,-.60,0],.02),rod([-.78,-.745,0],[-.60,-.62,0],.012)))
 g.add(part('Rudder',[-.75,-.2,0],m(box(.17,.40,.028),W,-1.32,-.22),m(cyl(.018,.018,.10,16),M,-1.27,.0)))
 g.userData={h:2.6,y:.02};return g}

function deep(){const g=new T.Group
 g.add(part('Pressure sphere',[0,0,0],m(new T.SphereGeometry(.50,64,40),W),m(new T.TorusGeometry(.505,.022,12,80),K,0,0,0,Math.PI/2),m(new T.CylinderGeometry(.5035,.5035,.20,80,1,true,-.62,1.24),print(1.3,.42,(c,w,h)=>{c.font=F(h*.62);c.textAlign='left';c.fillText('60',w*.08,h*.54);mark(c,w*.52,h*.26,h*.48);c.font=F(h*.13,600);c.fillText('LONGTIDE',w*.65,h*.40);c.font=F(h*.10,500);c.fillText('DP-R60 / 6000 M',w*.65,h*.58)}),0,.20)))
 g.children[0].children[2].geometry.scale(.93,1,.93)
 g.add(part('Camera',[0,0,.85],m(cyl(.17,.19,.13,48),K,0,-.12,.47,Math.PI/2),m(new T.SphereGeometry(.125,36,20,0,6.3,0,1.5),LENS,0,-.12,.50,Math.PI/2),m(new T.TorusGeometry(.155,.014,10,48),M,0,-.12,.54)))
 const L=[];for(let i=0;i<3;i++){const a=i*2.0944+Math.PI/6+Math.PI/3,c=Math.cos(a),s=Math.sin(a),b=a+2.0944,c2=Math.cos(b),s2=Math.sin(b);L.push(rod([c*.30,.80,s*.30],[c*.98,-1.10,s*.98],.028,W),rod([c*.64,-.18,s*.64],[c2*.64,-.18,s2*.64],.018,W),rod([c*.86,-.78,s*.86],[c2*.86,-.78,s2*.86],.018,W),rod([c*.30,.80,s*.30],[c2*.30,.80,s2*.30],.018,W),rod([c*.46,.0,s*.46],[c*.60,-.05,s*.60],.024,K))}
 g.add(part('Frame',[0,0,0],L))
 const A=[];for(let i=0;i<3;i++){const a=i*2.0944+Math.PI/2,c=Math.cos(a),s=Math.sin(a);A.push(m(cyl(.17,.19,.035,40),K,c*1.0,-1.13,s*1.0),m(cyl(.05,.05,.07,20),M,c*.99,-1.09,s*.99))}g.add(part('Feet',[0,-.55,0],A))
 const B=[];for(let i=0;i<3;i++){const a=i*2.0944-Math.PI/2;B.push(m(cyl(.105,.105,.34,32),G,Math.cos(a)*.56,-.78,Math.sin(a)*.56))}g.add(part('Release weights',[0,-1.05,0],B))
 g.add(part('Lamps',[0,.35,.75],...[-1,1].flatMap(x=>[m(cyl(.075,.055,.12,28),K,x*.40,.34,.42,1.25,0,x*-.2),m(new T.CircleGeometry(.062,28),std('#fff6df',.2,0,{emissive:'#ffe9b8',emissiveIntensity:1.1}),x*.411,.361,.481,-.32,x*.06)])))
 g.add(part('Lifting ring',[0,.75,0],m(lathe([[0,.80],[.20,.80],[.22,.84],[.18,.92],[0,.94]],40),W),m(new T.TorusGeometry(.09,.02,12,36),M,0,1.02),rod([.13,.88,0],[.13,1.42,0],.007,K)))
 g.userData={h:2.9,y:.06};return g}
export const make=[mast,glide,skim,deep]
export const apart=(g,k)=>g.children.forEach(p=>p.userData.pull&&p.position.copy(p.userData.pull).multiplyScalar(k))

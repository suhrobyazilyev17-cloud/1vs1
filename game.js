const W=30,$=i=>document.getElementById(i),RC=new THREE.Raycaster(),V=new THREE.Vector3();
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.2;
function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
const S=new THREE.Scene();S.fog=new THREE.Fog(0xcfe2f1,18,75);
const sky=new THREE.Mesh(new THREE.SphereGeometry(85,16,12),new THREE.MeshBasicMaterial({map:cv(4,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a66b0');g.addColorStop(.35,'#6fa6d8');g.addColorStop(.5,'#cfe2f1');g.addColorStop(1,'#cfe2f1');x.fillStyle=g;x.fillRect(0,0,w,h)}),side:THREE.BackSide,fog:false,depthWrite:false}));S.add(sky);
const C=new THREE.PerspectiveCamera(75,1,.1,100);C.rotation.order='YXZ';
S.add(new THREE.HemisphereLight(0xdfeeff,0x4a5a3a,.85));
const sun=new THREE.DirectionalLight(0xfff1d6,1.2);sun.position.set(22,36,14);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const shc=sun.shadow.camera;shc.left=shc.bottom=-38;shc.right=shc.top=38;shc.far=100;sun.shadow.bias=-.0005;S.add(sun);
const gt=cv(256,256,(x,w,h)=>{x.fillStyle='#4e7c3a';x.fillRect(0,0,w,h);for(let i=0;i<6000;i++){x.fillStyle='hsl('+(80+Math.random()*35)+',45%,'+(20+Math.random()*20)+'%)';x.fillRect(Math.random()*w,Math.random()*h,2,2+Math.random()*3)}for(let i=0;i<7;i++){x.fillStyle='rgba(125,95,55,.16)';x.beginPath();x.arc(Math.random()*w,Math.random()*h,15+Math.random()*25,0,7);x.fill()}});gt.repeat.set(14,14);
const gr=new THREE.Mesh(new THREE.PlaneGeometry(2*W,2*W),new THREE.MeshStandardMaterial({map:gt,roughness:1}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;S.add(gr);
const O=[],M=[];
const TX=[cv(128,128,(x,w,h)=>{x.fillStyle='#9b7249';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle='rgba(60,35,15,'+Math.random()*.25+')';x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*10,1)}x.strokeStyle='#5c3d1e';x.lineWidth=3;for(let i=1;i<4;i++){x.beginPath();x.moveTo(0,i*32);x.lineTo(w,i*32);x.stroke()}x.lineWidth=8;x.strokeRect(0,0,w,h);x.lineWidth=4;x.beginPath();x.moveTo(0,0);x.lineTo(w,h);x.moveTo(w,0);x.lineTo(0,h);x.stroke()}),cv(128,128,(x,w,h)=>{x.fillStyle='#9ba1a7';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle='rgba('+(Math.random()<.5?'0,0,0':'255,255,255')+','+Math.random()*.12+')';x.fillRect(Math.random()*w,Math.random()*h,2,2)}x.strokeStyle='#767c83';x.lineWidth=3;x.strokeRect(1,1,w-2,h-2);x.beginPath();x.moveTo(0,64);x.lineTo(w,64);x.moveTo(64,0);x.lineTo(64,h);x.stroke()})];
const BX=[];function box(x,z,w,d,h,c){const t=TX[c==0x8d6e4a?0:1].clone();t.needsUpdate=true;t.repeat.set(Math.max(1,Math.round(Math.max(w,d)/2.5)),Math.max(1,Math.round(h/2.5)));const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({map:t,roughness:.85}));m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;S.add(m);O.push({x,z,w,d,h});M.push(m);BX.push(m)}
box(0,-W,2*W,1,3,0x777777);box(0,W,2*W,1,3,0x777777);box(-W,0,1,2*W,3,0x777777);box(W,0,1,2*W,3,0x777777);
[[-8,-6,6,1,3],[8,6,6,1,3],[0,0,3,3,1.1],[-14,10,4,4,2.5],[14,-10,4,4,2.5],[-5,14,2,2,1],[6,-14,2,2,1],[-20,-14,1,8,3],[20,14,1,8,3],[0,-8,2,2,.9],[0,8,2,2,.9],[-12,-2,2,2,1.2],[12,2,2,2,1.2]].forEach((a,i)=>box(...a,i%2?0x8d6e4a:0xa0a8b0));
const TM=new THREE.MeshStandardMaterial({color:0x5b3d24,roughness:1}),LM=[0x2f6b35,0x3b8040,0x2a5e30].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:1,flatShading:true}));
[[-24,-20],[-24,0],[-24,22],[24,-22],[24,4],[24,24],[-10,-24],[10,-24],[-10,24],[10,24],[-17,-8],[17,8],[-6,5],[7,-4]].forEach(([x,z],i)=>{const s=.8+(i%4)*.18,t=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.28*s,2.2*s,8),TM);t.position.set(x,1.1*s,z);t.castShadow=true;S.add(t);M.push(t);O.push({x,z,w:.7,d:.7,h:9});for(let j=0;j<3;j++){const c=new THREE.Mesh(new THREE.ConeGeometry((1.7-j*.4)*s,(2.2-j*.3)*s,8),LM[(i+j)%3]);c.position.set(x,(2.2+j*1.2)*s,z);c.castShadow=true;S.add(c)}});
S.updateMatrixWorld(true);
const bot={x:15,z:15,hp:100,cd:1,t:0,sc:0,g:new THREE.Group(),lg:[]};
const mt=c=>new THREE.MeshStandardMaterial({color:c,roughness:.8}),part=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt(c));m.position.set(x,y,z);g.add(m);return m};
part(bot.g,.52,.7,.3,0x4b5d3a,0,1.1,0);part(bot.g,.54,.25,.32,0x2c3a2a,0,.9,0);part(bot.g,.4,.5,.2,0x3a3f2f,0,1.15,-.25);part(bot.g,.08,.12,.6,0x15171a,0,1.1,.4);
[-1,1].forEach(s=>{const l=new THREE.Group();l.position.set(s*.13,.75,0);part(l,.22,.75,.26,0x3a3f2f,0,-.37,0);bot.g.add(l);bot.lg.push(l);const a=new THREE.Group();a.position.set(s*.34,1.4,0);a.rotation.x=-1.3;part(a,.14,.6,.14,0x4b5d3a,0,-.28,0);bot.g.add(a)});
const hd=part(bot.g,.3,.3,.3,0xf1c27d,0,1.62,0);hd.userData.head=1;const hl=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8,0,6.29,0,1.57),mt(0x2f3b2a));hl.position.y=1.66;hl.userData.head=1;bot.g.add(hl);

bot.g.traverse(o=>{o.castShadow=true});S.add(bot.g);
const TH=[{n:'🌲 O\'rmon',sk:['#2a66b0','#6fa6d8','#cfe2f1'],fg:0xcfe2f1,g:['#4e7c3a',80,115,45,20,40],lf:[0x2f6b35,0x3b8040,0x2a5e30],bx:0xffffff,sn:[0xfff1d6,1.2],hm:[0xdfeeff,0x4a5a3a,.85]},
{n:'🏜 Cho\'l',sk:['#3a86c8','#9ec4e0','#f0dcb0'],fg:0xf0dcb0,g:['#d2b070',32,45,50,50,68],lf:[0x8a8a3a,0x9a9440,0x7a7a34],bx:0xe8d0a0,sn:[0xffe2b0,1.4],hm:[0xfff0d0,0x8a6a3a,.8]},
{n:'❄ Qor',sk:['#7f9fbf','#b8cde0','#dfe8f0'],fg:0xdfe8f0,g:['#eef3f8',200,220,30,82,96],lf:[0xcfe4de,0xdfeee8,0xbcd8d0],bx:0xcfe0f0,sn:[0xe8f0ff,1],hm:[0xeaf2ff,0x9fb0c4,.9]},
{n:'🌙 Tun',sk:['#03050f','#0f1a38','#1a2646'],fg:0x141c34,g:['#1d3326',100,140,35,8,18],lf:[0x16301c,0x1b3a22,0x12281a],bx:0x7a8190,sn:[0x8fa8ff,.35],hm:[0x4a5a90,0x101820,.35]}];
function applyTheme(i){const t=TH[i];let x=sky.material.map.image.getContext('2d');const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,t.sk[0]);g.addColorStop(.35,t.sk[1]);g.addColorStop(.5,t.sk[2]);g.addColorStop(1,t.sk[2]);x.fillStyle=g;x.fillRect(0,0,4,256);sky.material.map.needsUpdate=true;S.fog.color.setHex(t.fg);
 x=gt.image.getContext('2d');const G=t.g;x.fillStyle=G[0];x.fillRect(0,0,256,256);for(let n=0;n<6000;n++){x.fillStyle='hsl('+(G[1]+Math.random()*(G[2]-G[1]))+','+G[3]+'%,'+(G[4]+Math.random()*(G[5]-G[4]))+'%)';x.fillRect(Math.random()*256,Math.random()*256,2,2+Math.random()*3)}
 for(let n=0;n<7;n++){x.fillStyle='rgba(125,95,55,.16)';x.beginPath();x.arc(Math.random()*256,Math.random()*256,15+Math.random()*25,0,7);x.fill()}gt.needsUpdate=true;
 LM.forEach((m,j)=>m.color.setHex(t.lf[j]));BX.forEach(m=>m.material.color.setHex(t.bx));sun.color.setHex(t.sn[0]);sun.intensity=t.sn[1];const h=S.children.find(c=>c.isHemisphereLight);h.color.setHex(t.hm[0]);h.groundColor.setHex(t.hm[1]);h.intensity=t.hm[2]}
let mn=1,zi=0;const Z={on:0,x:0,z:0,r:42,t:0,l:0},zm=new THREE.Mesh(new THREE.CylinderGeometry(1,1,25,64,1,true),new THREE.MeshBasicMaterial({color:0x2a7bff,transparent:true,opacity:.25,side:THREE.DoubleSide,depthWrite:false,fog:false}));zm.visible=false;S.add(zm);
TH.forEach((t,i)=>{const b=document.createElement('button');b.className='zc'+(i?'':' sel');b.textContent=t.n;b.onclick=()=>{zi=i;[...$('zg').children].forEach((c,j)=>c.classList.toggle('sel',j==i))};$('zg').appendChild(b)});
$('go').onclick=()=>{applyTheme(zi);Z.on=$('zk').checked?1:0;Z.x=Z.on?(Math.random()-.5)*16:0;Z.z=Z.on?(Math.random()-.5)*16:0;Z.t=0;Z.r=42;Z.l=0;zm.visible=!!Z.on;zm.position.set(Z.x,12,Z.z);p.hp=100;p.ammo=30;p.sc=0;p.k0=0;bot.sc=0;bot.hp=100;p.x=-15;p.z=-15;bot.x=15;bot.z=15;$('mn').style.display='none';mn=0;msg(Z.on?'Zona kichrayadi! Ichkarida qoling 🔵':TH[zi].n)};
$('zb').onclick=()=>{mn=1;$('mn').style.display='flex'};applyTheme(0);
const gun=new THREE.Group(),gm=new THREE.MeshStandardMaterial({color:0x22262b,roughness:.4,metalness:.7,depthTest:false}),gm2=new THREE.MeshStandardMaterial({color:0x5a4632,roughness:.7,depthTest:false});
[[.07,.1,.5,gm,0,0,0],[.04,.04,.35,gm,0,.02,-.4],[.06,.18,.08,gm,0,-.13,.08],[.055,.2,.1,gm2,0,-.12,.2],[.075,.14,.18,gm2,0,-.01,.3]].forEach(([w,h,d,m,x,y,z])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.renderOrder=999;gun.add(b)});
const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:cv(64,64,(x,w,h)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.3,'#ffd060');g.addColorStop(1,'rgba(255,120,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}),blending:THREE.AdditiveBlending,depthTest:false,transparent:true}));fl.scale.set(.4,.4,1);fl.position.set(0,.02,-.7);fl.renderOrder=1000;fl.visible=false;gun.add(fl);S.add(C);C.add(gun);
const TR=[],PT=[],pg=new THREE.SphereGeometry(.04,6,4);
function fx(p0,c,n){for(let i=0;i<n;i++){const m=new THREE.Mesh(pg,new THREE.MeshBasicMaterial({color:c}));m.position.copy(p0);S.add(m);PT.push({m,v:new THREE.Vector3((Math.random()-.5)*3,Math.random()*3,(Math.random()-.5)*3),t:.5})}}
function tracer(a,b,c){const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineBasicMaterial({color:c,transparent:true,fog:false}));S.add(l);TR.push({l,t:.08})}
function fxu(dt){for(let i=TR.length-1;i>=0;i--){const q=TR[i];q.t-=dt;q.l.material.opacity=Math.max(0,q.t/.08);if(q.t<=0){S.remove(q.l);q.l.geometry.dispose();TR.splice(i,1)}}for(let i=PT.length-1;i>=0;i--){const q=PT[i];q.t-=dt;q.v.y-=9*dt;q.m.position.addScaledVector(q.v,dt);if(q.t<=0){S.remove(q.m);q.m.material.dispose();PT.splice(i,1)}}}
const p={x:-15,z:-15,y:0,vy:0,hp:100,yaw:Math.PI*.75,pitch:0,st:0,eh:1.7,lean:0,ammo:30,rl:0,cd:0,sc:0,mv:0};
const k={fire:0,aim:0,lL:0,lR:0},kb={},J={x:0,y:0};let ed=0,big=0;
function col(o,r,f){for(const b of O){if(f>=b.h)continue;const dx=o.x-b.x,dz=o.z-b.z,ox=b.w/2+r-Math.abs(dx),oz=b.d/2+r-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)o.x+=Math.sign(dx||1)*ox;else o.z+=Math.sign(dz||1)*oz}}o.x=Math.max(-W+1,Math.min(W-1,o.x));o.z=Math.max(-W+1,Math.min(W-1,o.z))}
function msg(t){const m=$('msg');m.textContent=t;setTimeout(()=>{if(m.textContent==t)m.textContent=''},1500)}
function jump(){if(p.st){p.st=0;return}if(p.y<=0){p.vy=6}}
const A={jump:[jump],crouch:[()=>p.st=p.st==1?0:1],prone:[()=>p.st=p.st==2?0:2],map:[()=>{big=!big;const m=$('mp');m.className=big?'big':'';m.width=m.height=big?600:200}]};
const BT=[['fire','OT',.86,.55,1],['aim','NISHON',.73,.34],['jump','SAKRA',.93,.33],['crouch','O\'TIR',.94,.76],['prone','YOT',.82,.82],['lL','◀ YON',.08,.3],['lR','YON ▶',.2,.3],['map','XARITA',.5,.12],['tp','3-SHAXS',.64,.12],['wp','ALMASH',.93,.12],['rl','QAYTA',.6,.62]];
let LY={};try{LY=JSON.parse(localStorage.getItem('lay1')||'{}')}catch(e){}
const EL={};
BT.forEach(([id,t,x,y,bg])=>{const e=document.createElement('div');e.className='b'+(bg?' big':'');e.textContent=t;document.body.appendChild(e);EL[id]=e;
 e.onpointerdown=ev=>{ev.stopPropagation();e.setPointerCapture(ev.pointerId);if(ed){e._d=1;return}
  if(id in k){k[id]=1;e.classList.add('on')}else A[id][0]()};
 e.onpointermove=ev=>{if(ed&&e._d){const q=LY[id]=[Math.min(1,Math.max(0,ev.clientX/innerWidth)),Math.min(1,Math.max(0,ev.clientY/innerHeight))];pos()}};
 e.onpointerup=e.onpointercancel=()=>{e._d=0;if(id in k){k[id]=0;e.classList.remove('on')}if(ed)try{localStorage.setItem('lay1',JSON.stringify(LY))}catch(x){}}});
function pos(){BT.forEach(([id,,x,y])=>{const q=LY[id]||[x,y];EL[id].style.left=q[0]*innerWidth+'px';EL[id].style.top=q[1]*innerHeight+'px'})}
$('ed').onclick=()=>{ed=!ed;document.body.classList.toggle('ed',ed);$('ed').textContent=ed?'✔ Tayyor':'⚙ Tugmalarni joylash';msg(ed?'Tugmalarni barmoq bilan suring':'')};
$('rs').onclick=()=>{LY={};try{localStorage.removeItem('lay1')}catch(e){}pos()};
function rz(){R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();pos()}addEventListener('resize',rz);rz();
const z=$('z'),T={};
z.oncontextmenu=e=>e.preventDefault();
z.onpointerdown=e=>{if(e.pointerType=='mouse'){if(!document.pointerLockElement)z.requestPointerLock();else if(e.button==0)k.fire=1;else if(e.button==2)k.aim=1;return}
 z.setPointerCapture(e.pointerId);const j=e.clientX<innerWidth/2;T[e.pointerId]={x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY,j};
 if(j){const s=$('js').style,n=$('kn').style;s.display=n.display='block';s.left=n.left=e.clientX+'px';s.top=n.top=e.clientY+'px'}};
z.onpointermove=e=>{const t=T[e.pointerId];if(!t||ed)return;
 if(t.j){let dx=(e.clientX-t.ox)/50,dy=(e.clientY-t.oy)/50;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}J.x=dx;J.y=dy;const n=$('kn').style;n.left=t.ox+dx*50+'px';n.top=t.oy+dy*50+'px'}
 else{look(e.clientX-t.x,e.clientY-t.y,.006);t.x=e.clientX;t.y=e.clientY}};
z.onpointerup=z.onpointercancel=e=>{if(e.pointerType=='mouse'){k.fire=k.aim=0;return}const t=T[e.pointerId];if(t&&t.j){J.x=J.y=0;$('js').style.display=$('kn').style.display='none'}delete T[e.pointerId]};
function look(dx,dy,s){s*=k.aim?Math.max(.15,C.fov/75*.8):1;p.yaw-=dx*s;p.pitch=Math.max(-1.4,Math.min(1.4,p.pitch-dy*s))}
document.onmousemove=e=>{if(document.pointerLockElement)look(e.movementX,e.movementY,.0022)};
onkeydown=e=>{if(e.repeat)return;kb[e.code]=1;if(e.code=='Space')jump();if(e.code=='KeyC')A.crouch[0]();if(e.code=='KeyZ')A.prone[0]();if(e.code=='KeyM')A.map[0]()};
onkeyup=e=>kb[e.code]=0;
function ray(o,d,far){RC.set(o,d);RC.far=far;return RC}
function shoot(){C.getWorldPosition(V);const o=V.clone();C.getWorldDirection(V);const sp=(k.aim?WN.sa:WN.sp)*[1,.7,.45][p.st]*(p.mv?1.6:1)+(p.y>0?.03:0);
 const d=V.clone().add(new THREE.Vector3((Math.random()-.5)*sp*2,(Math.random()-.5)*sp*2,(Math.random()-.5)*sp*2)).normalize();
 const r=ray(o,d,100),ho=r.intersectObjects(M)[0],hb=r.intersectObject(ON?rp:bot.g,true)[0];
 const mz=new THREE.Vector3();fl.getWorldPosition(mz);const bh2=hb&&(!ho||hb.distance<ho.distance),dd=bh2?hb.distance:ho?ho.distance:60,ep=o.clone().add(d.clone().multiplyScalar(dd));tracer(mz,ep,0xffe9a0);if(ON)rm.emit('sh',{a:[mz.x,mz.y,mz.z].map(v=>+v.toFixed(1)),b:[ep.x,ep.y,ep.z].map(v=>+v.toFixed(1))}).catch(()=>{});if(bh2)fx(ep,0xcc1111,8);else if(ho)fx(ep,0xd8c9a0,6);
 if(hb&&(!ho||hb.distance<ho.distance)){const dm=hb.object.userData.head?WN.d*2.5:WN.d;if(ON)rm.emit('dmg',{d:dm}).catch(()=>{});else bot.hp-=dm;const h=$('hm');h.style.opacity=1;setTimeout(()=>h.style.opacity=0,100);
  if(bot.hp<=0){p.sc++;bot.hp=100;bot.x=(Math.random()<.5?-1:1)*20;bot.z=(Math.random()<.5?-1:1)*20;msg('Dushman yiqildi! 🎯')}}
 p.pitch+=WN.rc;p.yaw+=(Math.random()-.5)*WN.rc*.7;p.kick=WN.kk;p.fl=.05}
function upd(dt){
 C.fov+=((k.aim?WN.z:75)-C.fov)*Math.min(1,dt*10);C.updateProjectionMatrix();
 let f=-J.y+(kb.KeyW?1:0)-(kb.KeyS?1:0),s=J.x+(kb.KeyD?1:0)-(kb.KeyA?1:0);const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}p.mv=l>.1;
 const sp=[5,2.8,1.3][p.st]*(k.aim?.7:1),sy=Math.sin(p.yaw),cy=Math.cos(p.yaw);
 p.x+=(-sy*f+cy*s)*sp*dt;p.z+=(-cy*f-sy*s)*sp*dt;
 p.vy-=16*dt;p.y+=p.vy*dt;if(p.y<=0){p.y=0;p.vy=0}col(p,.4,p.y);
 const lt=(k.lR||kb.KeyE?1:0)-(k.lL||kb.KeyQ?1:0);p.lean+=(lt-p.lean)*Math.min(1,dt*10);
 p.eh+=([1.7,1.2,.5][p.st]-p.eh)*Math.min(1,dt*10);
 C.position.set(p.x+cy*p.lean*.6,p.eh+p.y,p.z-sy*p.lean*.6);C.rotation.set(p.pitch,p.yaw,-p.lean*.25);if(tp)C.position.add(new THREE.Vector3(sy*2.6+cy*.6,.8,cy*2.6-sy*.6));sky.position.copy(C.position);me.visible=!!tp;gun.visible=!tp&&!(WN.sc&&k.aim&&(p.ad||0)>.85);$('scp').style.display=(WN.sc&&k.aim&&(p.ad||0)>.85&&!tp)?'block':'none';me.position.set(p.x,p.y,p.z);me.rotation.y=p.yaw+Math.PI;me.scale.y=[1,.8,.5][p.st];
 p.kick=(p.kick||0)*Math.max(0,1-dt*14);p.ad=(p.ad||0)+((k.aim?1:0)-(p.ad||0))*Math.min(1,dt*12);p.bob=(p.bob||0)+dt*(p.mv?9:1.5)*(p.st?.6:1);p.fl=(p.fl||0)-dt;
 gun.position.set(.2*(1-p.ad),-.2+.06*p.ad+Math.sin(p.bob)*.008*(p.mv?2:1)*(1-p.ad*.8),-.45+.05*p.ad+p.kick);gun.rotation.x=p.kick*1.5;fl.visible=p.fl>0;
 C.updateMatrixWorld(true);
 p.cd-=dt;if(p.rl>0){p.rl-=dt;if(p.rl<=0){p.ammo=WN.mag;p.rl=0}}
 if(p.ammo>WN.mag)p.ammo=WN.mag;const fi=k.fire||kb.Enter;if(fi&&p.cd<=0&&!p.rl&&p.ammo>0&&(WN.auto||!p.fp)){p.cd=WN.rt;p.ammo--;shoot()}p.fp=fi;if(p.ammo<=0&&!p.rl)p.rl=WN.rl;
 // bot
 const dx=p.x-bot.x,dz=p.z-bot.z,dist=Math.hypot(dx,dz);bot.t+=dt;
 const fx=dx/dist,fz=dz/dist,sg=Math.sin(bot.t*.8)>0?1:-1,adv=dist>12?1:dist<7?-.6:0;
 bot.x+=(fx*adv+-fz*sg*.7)*2.6*dt;bot.z+=(fz*adv+fx*sg*.7)*2.6*dt;col(bot,.4,0);if(Z.on){const zd=Math.hypot(Z.x-bot.x,Z.z-bot.z);if(zd>Z.r-2){bot.x+=(Z.x-bot.x)/zd*3*dt;bot.z+=(Z.z-bot.z)/zd*3*dt}}
 bot.g.position.set(bot.x,0,bot.z);const sw=Math.sin(bot.t*9)*.6;bot.lg[0].rotation.x=sw;bot.lg[1].rotation.x=-sw;bot.g.rotation.y=Math.atan2(dx,dz);bot.g.updateMatrixWorld(true);
 if(ON){bot.cd=999;bot.hp=100}bot.cd-=dt;
 if(bot.cd<=0&&dist<40){const o=new THREE.Vector3(bot.x,1.5,bot.z),e=new THREE.Vector3(p.x,p.eh+p.y,p.z),d=e.clone().sub(o),L=d.length();
  if(!ray(o,d.normalize(),L).intersectObjects(M).length){bot.cd=.45;tracer(new THREE.Vector3(bot.x,1.2,bot.z),new THREE.Vector3(p.x+(Math.random()-.5),p.eh+p.y-.2,p.z+(Math.random()-.5)),0xff7040);if(Math.random()<.3*[1,.6,.35][p.st]){p.hp-=10;$('hit').style.opacity=.7;
   if(p.hp<=0){bot.sc++;p.hp=100;p.ammo=30;p.x=(Math.random()<.5?-1:1)*20;p.z=(Math.random()<.5?-1:1)*20;msg('Siz yiqildingiz 💀')}}}}
 const h=$('hit');h.style.opacity=Math.max(0,h.style.opacity-dt*1.5);
 if(Z.on){const tt=p.sc+bot.sc;if(tt!=Z.l){Z.l=tt;Z.t=0}Z.t+=dt;Z.r=Math.max(7,42-Z.t*.4);zm.scale.set(Z.r,1,Z.r);
  if(Math.hypot(p.x-Z.x,p.z-Z.z)>Z.r){p.hp-=4*dt;$('hit').style.opacity=.35;if(p.hp<=0){bot.sc++;p.hp=100;p.ammo=30;p.x=-15;p.z=-15;msg('Zona sizni o\'ldirdi 🔵')}}
  if(Math.hypot(bot.x-Z.x,bot.z-Z.z)>Z.r){bot.hp-=4*dt;if(bot.hp<=0){p.sc++;bot.hp=100;bot.x=15;bot.z=15;msg('Zona dushmanni yiqitdi 🔵')}}}
 if(p.sc>(p.k0||0))gain((p.sc-(p.k0||0))*(Z.on?30:20));p.k0=p.sc;ct+=dt;if(ct>=6){ct-=6;gain(1)}
 $('hpf').style.width=p.hp+'%';$('sc').textContent='Siz '+p.sc+' : '+bot.sc+' Dushman'+(Z.on?' • 🔵 '+Math.round(Z.r)+'m':'');
 $('am').textContent=(p.rl?'Qayta o\'q...':p.ammo+'/'+WN.mag)+' • '+WN.n+' • '+['Tik','O\'tirgan','Yotgan'][p.st];
}
const mp=$('mp'),x=mp.getContext('2d');
function draw(){const s=mp.width/(2*W);x.clearRect(0,0,mp.width,mp.height);x.fillStyle='rgba(20,30,20,.7)';x.fillRect(0,0,mp.width,mp.height);x.fillStyle='#9a9';
 O.forEach(b=>x.fillRect((b.x-b.w/2+W)*s,(b.z-b.d/2+W)*s,b.w*s,b.d*s));
 if(Z.on){x.strokeStyle='#4af';x.lineWidth=2;x.beginPath();x.arc((Z.x+W)*s,(Z.z+W)*s,Z.r*s,0,7);x.stroke()}x.fillStyle='#f44';x.beginPath();x.arc((bot.x+W)*s,(bot.z+W)*s,4*s/2+3,0,7);x.fill();
 x.save();x.translate((p.x+W)*s,(p.z+W)*s);x.rotate(-p.yaw);x.fillStyle='#4af';x.beginPath();x.moveTo(0,-9);x.lineTo(6,6);x.lineTo(-6,6);x.fill();x.restore()}
const IT=[['top',`Oq futbolka`,0,0xd8d8d8],['top',`Kamuflyaj`,50,0x4b5d3a],['top',`Qizil kurtka`,80,0xc0392b],['top',`Ko'k sport`,120,0x2a6fdb],['top',`Ninja qora`,200,0x1b1b1f],['top',`Oltin zirh`,500,0xe0b030],
['pants',`Jinsi`,0,0x3a5a8a],['pants',`Xaki`,40,0x6b6b3a],['pants',`Qora`,90,0x202020],['pants',`Oq`,150,0xe8e8e8],['pants',`Oltin`,400,0xc9a227],
['head',`Yo'q`,0,0,'n'],['head',`Shlem`,60,0x2f3b2a,'h'],['head',`Qizil kepka`,80,0xd03030,'c'],['head',`Qora shlem`,150,0x15171a,'h'],['head',`Toj 👑`,600,0xf5c518,'k'],
['back',`Yo'q`,0,0,'n'],['back',`Ryukzak`,70,0x3a3f2f,'p'],['back',`Qizil plash`,250,0xb01030,'c'],['back',`Oq qanot`,700,0xf4f4ff,'w'],
['gun',`Qora`,0,0x22262b],['gun',`Oltin`,300,0xd4af37],['gun',`Pushti`,200,0xff5fa8],['gun',`Neon ko'k`,250,0x28b8ff]];
function mkChar(e){const g=new THREE.Group(),T=IT[e.top][3],Pn=IT[e.pants][3],H=IT[e.head],B=IT[e.back];part(g,.52,.7,.3,T,0,1.1,0);
 [-1,1].forEach(s=>{part(g,.22,.75,.26,Pn,s*.13,.38,0);const a=new THREE.Group();a.position.set(s*.34,1.4,0);a.rotation.x=-1.3;part(a,.14,.6,.14,T,0,-.28,0);g.add(a)});
 part(g,.08,.12,.6,IT[e.gun][3],0,1.1,.4);part(g,.3,.3,.3,0xf1c27d,0,1.62,0).userData.head=1;
 if(H[4]=='h'){const h=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8,0,6.29,0,1.57),mt(H[3]));h.position.y=1.66;g.add(h)}
 if(H[4]=='c'){part(g,.34,.08,.34,H[3],0,1.8,0);part(g,.3,.03,.18,H[3],0,1.77,.22)}
 if(H[4]=='k'){const c=new THREE.Mesh(new THREE.CylinderGeometry(.2,.15,.18,5),mt(H[3]));c.position.y=1.85;g.add(c)}
 if(B[4]=='p')part(g,.4,.5,.2,B[3],0,1.15,-.25);if(B[4]=='c')part(g,.5,1,.04,B[3],0,.95,-.2);
 if(B[4]=='w')[-1,1].forEach(s=>{const w=part(g,.7,.9,.03,B[3],s*.45,1.3,-.22);w.rotation.z=s*.5});
 g.traverse(o=>{o.castShadow=true});return g}
let SV={coins:0,own:[0,6,11,16,20],eq:{top:0,pants:6,head:11,back:16,gun:20}};try{const s=JSON.parse(localStorage.getItem('sv1')||'null');if(s&&s.eq&&s.own)SV=s}catch(e){}
function save(){try{localStorage.setItem('sv1',JSON.stringify(SV))}catch(e){}}addEventListener('pagehide',save);
let me=null,ct=0,tp=0,slot='top',shOpen=0,pm=null;A.tp=[()=>{tp=!tp}];addEventListener('keydown',e=>{if(e.code=='KeyV')tp=!tp});
const cn=document.createElement('div');cn.id='cn';document.body.appendChild(cn);
function gain(n){SV.coins+=n;cn.textContent='🪙 '+SV.coins;if(n>1){msg('+'+n+' 🪙');save()}else if(n&&SV.coins%10==0)save()}
function rebuildMe(){if(me)S.remove(me);me=mkChar(SV.eq);me.visible=false;S.add(me);gm.color.setHex(IT[SV.eq.gun][3])}
const SL=[['top','👕 Kiyim'],['pants','👖 Shim'],['head','🧢 Bosh'],['back','🎒 Orqa'],['gun','🎨 Rang'],['wp','🔫 Avtomat']];
const PS=new THREE.Scene(),PC=new THREE.PerspectiveCamera(30,300/420,.1,20),PR=new THREE.WebGLRenderer({canvas:$('pv'),antialias:true,alpha:true});PR.setSize(300,420,false);PS.add(new THREE.HemisphereLight(0xffffff,0x445566,1.1));const pl=new THREE.DirectionalLight(0xffffff,1);pl.position.set(2,4,3);PS.add(pl);PC.position.set(0,1.1,5.2);PC.lookAt(0,.95,0);
function showPrev(){if(pm)PS.remove(pm);pm=mkChar(SV.eq);PS.add(pm)}
function renderShop(){$('cc').textContent=SV.coins;$('tb').innerHTML='';SL.forEach(([s,n])=>{const b=document.createElement('button');b.className='tb'+(s==slot?' sel':'');b.textContent=n;b.onclick=()=>{slot=s;renderShop()};$('tb').appendChild(b)});
 $('il').innerHTML='';IT.forEach((it,i)=>{if(it[0]!=slot)return;const own=SV.own.includes(i),on=SV.eq[slot]==i,b=document.createElement('button');b.className='it'+(on?' eq':'');b.innerHTML='<span class="sw" style="background:#'+it[3].toString(16).padStart(6,'0')+'"></span>'+it[1]+'<br>'+(on?'✔ Kiyilgan':own?'Kiyish':'🪙 '+it[2]);
  b.onclick=()=>{if(!own){if(SV.coins<it[2]){msg(`Coin yetmaydi! Yana ${it[2]-SV.coins} kerak`);return}SV.coins-=it[2];SV.own.push(i);cn.textContent='🪙 '+SV.coins}SV.eq[slot]=i;if(slot=='wp')setWp(i);save();rebuildMe();showPrev();renderShop()};$('il').appendChild(b)})}
$('ob').onclick=()=>{$('sh').style.display='flex';shOpen=1;showPrev();renderShop()};$('sb').onclick=()=>{$('sh').style.display='none';shOpen=0};
IT.push(['wp',`M416`,0,0x2b2f36,{n:'M416',d:20,rt:.09,mag:30,rl:1.7,sp:.014,sa:.004,rc:.005,kk:.05,z:48,auto:1,g:'ar'}],
['wp',`AK-47`,150,0x7a4a22,{n:'AK-47',d:28,rt:.1,mag:30,rl:2,sp:.02,sa:.006,rc:.011,kk:.06,z:48,auto:1,g:'ar'}],
['wp',`SCAR-L`,220,0x8a7a55,{n:'SCAR-L',d:23,rt:.09,mag:30,rl:1.7,sp:.014,sa:.004,rc:.006,kk:.05,z:48,auto:1,g:'ar'}],
['wp',`UMP45`,180,0x4a4f58,{n:'UMP45',d:15,rt:.07,mag:25,rl:1.4,sp:.02,sa:.007,rc:.004,kk:.03,z:52,auto:1,g:'smg'}],
['wp',`P90`,260,0x3a3f46,{n:'P90',d:14,rt:.05,mag:50,rl:2.2,sp:.022,sa:.008,rc:.004,kk:.03,z:52,auto:1,g:'smg'}],
['wp',`Desert Eagle`,200,0xc8c8c8,{n:'Desert Eagle',d:55,rt:.3,mag:7,rl:1.5,sp:.01,sa:.004,rc:.03,kk:.1,z:58,auto:0,g:'pst'}],
['wp',`M24`,400,0x3d4a2f,{n:'M24',d:90,rt:1.2,mag:5,rl:2.5,sp:.03,sa:.0006,rc:.05,kk:.12,z:16,auto:0,sc:1,g:'snp'}],
['wp',`AWM`,700,0x1f3b2a,{n:'AWM',d:130,rt:1.6,mag:5,rl:3,sp:.035,sa:.0004,rc:.06,kk:.14,z:12,auto:0,sc:1,g:'snp'}]);
let WN=IT[24][4];
function buildGun(t){while(gun.children.length)gun.remove(gun.children[0]);const L={ar:[[[.07,.1,.5,gm,0,0,0],[.04,.04,.35,gm,0,.02,-.4],[.06,.18,.08,gm,0,-.13,.08],[.055,.2,.1,gm2,0,-.12,.2],[.075,.14,.18,gm2,0,-.01,.3]],.7],
 smg:[[[.07,.1,.32,gm,0,0,0],[.04,.04,.15,gm,0,.02,-.2],[.05,.24,.07,gm,0,-.16,-.02],[.06,.16,.1,gm2,0,-.1,.18]],.36],
 pst:[[[.05,.07,.28,gm,0,0,0],[.045,.14,.07,gm2,0,-.1,.1],[.03,.03,.1,gm,0,.04,-.19]],.22],
 snp:[[[.06,.09,.6,gm,0,0,0],[.03,.03,.7,gm,0,.02,-.6],[.05,.13,.25,gm2,0,-.03,.38],[.04,.05,.22,gm,0,.09,-.05],[.05,.14,.07,gm,0,-.11,0]],1]}[t];
 L[0].forEach(([w,h,d,m,x,y,z])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.renderOrder=999;gun.add(b)});fl.position.z=-L[1];gun.add(fl)}
function setWp(i){if(p.cur!=null)p.am[p.cur]=p.ammo;WN=IT[i][4];p.cur=i;p.ammo=p.am[i]!=null?p.am[i]:WN.mag;p.rl=0;buildGun(WN.g)}
A.wp=[()=>{const o=SV.own.filter(i=>IT[i][0]=='wp');if(o.length<2){msg(`Boshqa avtomat yo'q — do'kondan oling`);return}const n=o[(o.indexOf(p.cur)+1)%o.length];SV.eq.wp=n;setWp(n);msg(WN.n);save()}];
A.rl=[()=>{if(p.ammo<WN.mag&&!p.rl)p.rl=WN.rl}];addEventListener('keydown',e=>{if(e.code=='KeyX')A.wp[0]();if(e.code=='KeyR')A.rl[0]()});
if(!SV.own.includes(24))SV.own.push(24);if(SV.eq.wp==null||!SV.own.includes(SV.eq.wp))SV.eq.wp=24;p.am={};p.cur=null;setWp(SV.eq.wp);
let rm=null,rp=new THREE.Group(),rpk='',ON=0,pt=0;S.add(rp);rp.visible=false;
const rs=t=>{$('rst').textContent=t},SV0={top:0,pants:6,head:11,back:16,gun:20};
function spawn(){const o=rm.peers().find(q=>!q.isMe),m=rm.peers().find(q=>q.isMe),a=!o||!m||m.peer<o.peer;p.x=a?-15:15;p.z=a?-15:15;p.y=0;p.vy=0;p.yaw=Math.atan2(p.x,p.z)}
function startMatch(){ON=1;Z.on=0;zm.visible=false;bot.g.visible=false;p.sc=0;p.k0=0;bot.sc=0;p.hp=100;p.ammo=WN.mag;p.rl=0;spawn();$('mn').style.display=$('on').style.display='none';mn=0;rp.visible=true;rp.snap=1;msg(`Duel boshlandi! 🔥`)}
function endMatch(){ON=0;bot.g.visible=true;rp.visible=false;bot.hp=100;bot.cd=1;msg(`Do'st chiqib ketdi`)}
async function goOn(code){code=code.toLowerCase().replace(/[^a-z0-9]/g,'');if(code.length<3){rs(`Kamida 3 ta harf yoki raqam kod yozing`);return}
 if(rm){try{await rm.leave()}catch(e){}rm=null;if(ON)endMatch()}
 rs('Ulanmoqda...');let R2=null;try{R2=await claude.use('room')}catch(e){}
 if(!R2){rs(`Online ulanish mavjud emas. Sahifani Claude'da kirgan holda oching va ulashish menyusida ruxsat olganingizni tekshiring.`);return}
 try{rm=await R2.join('a'+code)}catch(e){rs(`Xonaga ulanib bo'lmadi (${e&&e.code||'xato'})`);return}
 rm.on('dmg',m=>{if(m.isMe||!ON)return;const d=Math.min(200,+(m.data&&m.data.d)||0);p.hp-=d;$('hit').style.opacity=.7;if(p.hp<=0){bot.sc++;p.hp=100;p.ammo=WN.mag;p.rl=0;spawn();rm.emit('kl',{}).catch(()=>{});msg(`Siz yiqildingiz 💀`)}});
 rm.on('kl',m=>{if(!m.isMe&&ON){p.sc++;msg(`Dushman yiqildi! 🎯`)}});
 rm.on('sh',m=>{const a=m.data&&m.data.a,b=m.data&&m.data.b;if(m.isMe||!ON||!Array.isArray(a)||!Array.isArray(b)||a.length!=3||b.length!=3)return;tracer(new THREE.Vector3(+a[0],+a[1],+a[2]),new THREE.Vector3(+b[0],+b[1],+b[2]),0xffe9a0)});
 rs(`Kod: ${code.toUpperCase()} — do'st kutilmoqda... (do'stingiz shu kodni yozishi kerak)`)}
function net(dt){if(!rm)return;const pr=rm.peers().find(q=>!q.isMe&&q.kind=='viewer');if(pr&&!ON)startMatch();else if(!pr&&ON)endMatch();if(!ON)return;
 const q=pr.presence||{};if(typeof q.x=='number'&&typeof q.z=='number'){const f=rp.snap?1:Math.min(1,dt*14);rp.snap=0;rp.position.x+=(q.x-rp.position.x)*f;rp.position.z+=(q.z-rp.position.z)*f;rp.position.y=+q.y||0;rp.rotation.y=(+q.yaw||0)+Math.PI;rp.scale.y=[1,.8,.5][q.st|0]||1;rp.updateMatrixWorld(true)}
 const e=q.eq||{},ok=(i,s)=>IT[i]&&IT[i][0]==s?+i:SV0[s],ee={top:ok(e.top,'top'),pants:ok(e.pants,'pants'),head:ok(e.head,'head'),back:ok(e.back,'back'),gun:ok(e.gun,'gun')},k2=JSON.stringify(ee);
 if(k2!=rpk){rpk=k2;const o=rp;S.remove(rp);rp=mkChar(ee);rp.position.copy(o.position);rp.rotation.copy(o.rotation);rp.snap=o.snap;rp.visible=true;S.add(rp)}
 pt+=dt;if(pt>.05){pt=0;rm.presence({x:+p.x.toFixed(2),z:+p.z.toFixed(2),y:+p.y.toFixed(2),yaw:+p.yaw.toFixed(3),st:p.st,eq:{top:SV.eq.top,pants:SV.eq.pants,head:SV.eq.head,back:SV.eq.back,gun:SV.eq.gun}}).catch(()=>{})}}
$('ol').onclick=()=>{$('on').style.display='flex'};$('rcb').onclick=()=>{$('on').style.display='none'};
$('rcr').onclick=()=>{const c=Math.random().toString(36).slice(2,6);$('rc').value=c;goOn(c)};$('rcj').onclick=()=>goOn($('rc').value);
const zb0=$('zb').onclick;$('zb').onclick=()=>{if(ON){msg(`Duel paytida menyu yopiq`);return}zb0()};
rebuildMe();gain(0);
let last=performance.now();
(function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;if(!ed&&!mn){upd(dt);fxu(dt)}net(dt);if(shOpen&&pm){pm.rotation.y+=dt*.9;PR.render(PS,PC)}R.render(S,C);draw();requestAnimationFrame(loop)})(last);
msg('Chap: yurish • O\'ng: qarash');
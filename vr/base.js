// VRの土台: 画面・手・時間・暗転・ワープ・さした物・音
import * as THREE from './lib/three.module.js';
import{text,rr,bmark,Panel,sprite}from'./ui.js';
import{sounds}from'./snd.js';
import{effects}from'./fx.js';
import{S}from'../core/state.js';
export{THREE,text,rr,bmark,Panel,sprite,S};
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,out=k=>1-Math.pow(1-k,3),lerp=(a,b,k)=>a+(b-a)*k,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),YA=V(0,1,0);
const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(1);R.setSize(innerWidth,innerHeight);R.xr.enabled=true;R.xr.setReferenceSpaceType('local-floor');R.xr.setFoveation(1);R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.shadowMap.autoUpdate=false;// 影は、場面のはじめに1回だけ作る
export const scene=new THREE.Scene(),rig=new THREE.Group(),cam=new THREE.PerspectiveCamera(80,innerWidth/innerHeight,.05,1600);cam.position.set(0,1.6,0);scene.add(rig);export const lift=new THREE.Group();rig.add(lift);lift.add(cam);// lift=すわって遊ぶ時に、目の高さを足す
addEventListener('resize',()=>{if(!R.xr.isPresenting){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setSize(innerWidth,innerHeight)}});
// ---- 時間。場面がかわったら、前の場面の動きは捨てる
export class Clock{constructor(){this.L=new Set();this.sp=1;this.dead=false}
 tw=(ms,f=()=>{})=>new Promise(ok=>{if(this.dead)return;this.L.add({t:0,ms:Math.max(1,ms),f,ok})});play=this.tw;wait=ms=>this.tw(ms);later=(ms,f)=>{this.tw(ms).then(f)};
 update(dt){for(const w of[...this.L]){w.t+=dt*1000*this.sp*(window.VSP||1);const k=Math.min(1,w.t/w.ms);try{w.f(k)}catch(e){oops(e);this.L.delete(w);w.ok();continue}if(k>=1){this.L.delete(w);w.ok()}}}
 free(){this.dead=true;this.L.clear()}}
export const oops=e=>{console.warn(e);window.VERR=String(e.stack||e)};
export const UI=new Clock();// 板や暗転の時間(場面がかわっても続く)
// ---- 手
export const hands=[0,1].map(i=>{const ray=R.xr.getController(i),grip=R.xr.getControllerGrip(i);lift.add(ray,grip);
 const line=new THREE.Mesh(new THREE.BoxGeometry(.004,.004,1).translate(0,0,-.5),new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.75,fog:false}));line.renderOrder=40;ray.add(line);
 const dot=new THREE.Mesh(new THREE.SphereGeometry(.016,10,8),new THREE.MeshBasicMaterial({color:0xffd23c,depthTest:false,transparent:true,fog:false}));dot.renderOrder=41;scene.add(dot);
 // 手ぶくろ。にぎると指が曲がる
 const M=new THREE.MeshLambertMaterial({color:0xfdf6ea}),M2=new THREE.MeshLambertMaterial({color:i?0xff9a5a:0x5ab4ff}),sg=i?1:-1,glove=new THREE.Group(),palm=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),M),cuff=new THREE.Mesh(new THREE.CylinderGeometry(.03,.034,.045,18).rotateX(Math.PI/2),M2),fing=[];palm.scale.set(.02,.042,.046);palm.position.z=.005;cuff.position.z=.062;glove.add(palm,cuff);const cap=(l,r)=>new THREE.CapsuleGeometry(r,l,4,8).rotateX(Math.PI/2).translate(0,0,-l/2);for(let k=0;k<4;k++){const a=new THREE.Group(),b=new THREE.Group(),l=[.026,.03,.028,.021][k];a.add(new THREE.Mesh(cap(l,.0105),M),b);b.position.z=-l;b.add(new THREE.Mesh(cap(l*.8,.0098),M));a.position.set(0,.029-k*.0195,-.034);glove.add(a);fing.push([a,b])}const th=new THREE.Group();th.add(new THREE.Mesh(cap(.034,.0115),M));th.position.set(-sg*.012,.034,-.004);glove.add(th);glove.position.set(sg*.004,-.004,.012);grip.add(glove);const pose=k=>{for(const[a,b]of fing){a.rotation.y=sg*(.12+k*.95);b.rotation.y=sg*(.15+k*1.1)}th.rotation.set(.5-k*.25,sg*(.35+k*.35),0)};pose(.15);let gk=.15;const bend=dt=>{const k=Math.max(h.trig*.75,h.sq,h.held?1:0)*.9+.1;if(Math.abs(k-gk)>.004){gk+=(k-gk)*Math.min(1,dt*18);pose(gk)}};
 const h={i,ray,line,dot,grip,glove,bend,held:null,G:V(),src:null,on:false,trig:0,sq:0,b:false,a:false,down:false,up:false,back:false,ad:false,st:false,gd:false,gu:false,x:0,y:0,V:V(),P:V(),L:null,o:V(),d:V()};ray.addEventListener('connected',e=>{h.src=e.data;h.on=true});ray.addEventListener('disconnected',()=>{h.src=null;h.on=false});return h});
const HP=V(),Q4=new THREE.Quaternion();
export function readHands(dt){for(const h of hands){const B=h.src?.gamepad?.buttons||[],v=k=>B[k]?.value||(B[k]?.pressed?1:0),t=v(0),q=v(1),b=!!B[5]?.pressed,a=!!B[4]?.pressed;h.st=!!B[3]?.pressed;h.down=h.trig<=.5&&t>.5;h.up=h.trig>.5&&t<=.5;h.gd=h.sq<=.5&&q>.5;h.gu=h.sq>.5&&q<=.5;h.trig=t;h.sq=q;h.back=b&&!h.b;h.b=b;h.ad=a&&!h.a;h.a=a;const A=h.src?.gamepad?.axes||[];h.x=A[2]||0;h.y=A[3]||0;
 h.ray.getWorldPosition(h.o);h.d.set(0,0,-1).applyQuaternion(h.ray.getWorldQuaternion(Q4));HP.copy(h.o);if(h.L)h.V.lerp(HP.clone().sub(h.L).divideScalar(dt),.45);h.P.multiplyScalar(Math.exp(-dt*8));if(h.V.lengthSq()>h.P.lengthSq())h.P.copy(h.V);h.L=HP.clone();h.grip.getWorldPosition(h.G).lerp(h.o,.4);h.line.visible=h.on&&!h.held;h.dot.visible=false;h.bend(dt)}}
export const buzz=(h,v=.4,ms=40)=>{for(const q of h?[h]:hands)try{q.src?.gamepad?.hapticActuators?.[0]?.pulse?.(v,ms)}catch{}};
// ---- 頭
export const HC=V(0,1.6,0),HF=V(0,0,-1),HU=V(0,1,0);const hq=new THREE.Quaternion();
export function readHead(){const c=R.xr.isPresenting?R.xr.getCamera():cam;rig.updateMatrixWorld(true);if(!R.xr.isPresenting)c.updateMatrixWorld(true);else{/* 前のコマの頭の場所(rig の中)から */}cam.getWorldPosition(HC);cam.getWorldQuaternion(hq);HF.set(0,0,-1).applyQuaternion(hq);HU.set(0,1,0).applyQuaternion(hq);fadeM.position.copy(HC)}
// 真下・真上の近くを見ている時は、頭のてっぺんの向きで決める(前のままだと、向きが逆に出る)
export const headYaw=()=>{const s=HF.y<0?1:-1,k=cl((Math.abs(HF.y)-.6)/.3),w=HU.y<0?1:k,x=HF.x*(1-w)+HU.x*s*w,z=HF.z*(1-w)+HU.z*s*w;return Math.atan2(-x,-z)};
const off=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
// 暗い間に: 頭の動きが止まるのを待つ(長くても1.2秒)。そのあと向きを合わせるので、ふり向いている途中でもずれない
const still=async()=>{let y=null,n=0;await UI.wait(30);for(let t=performance.now();performance.now()-t<1200&&n<5;){await UI.wait(16);const q=headYaw();n=y!==null&&off(q,y)<.02?n+1:0;y=q}};
// 向きを合わせてから、明るくする。明るくなりきる前にふり向いていたら、もう一度合わせる
async function show(a,ms){for(let i=0;;i++){if(a){if(a.yaw!==undefined)await still();put(a.x,a.z,a.yaw,a.y||0)}await UI.wait(50);if(!a||a.yaw===undefined||i>3)break;if(off(headYaw(),a.yaw)>.3)continue;await fadeTo(.35,ms*.65);if(off(headYaw(),a.yaw)<.45)break;await fadeTo(1,80)}await fadeTo(0,ms*.35)}
// 両方のスティックを同時に押しこむと、その場面の正面を向く。板が出ていれば、板のほう
export async function toFront(){if(moving||!app.stage)return;moving=true;se('warp');try{await fadeTo(1,90);const st=app.stage,p=(panels.filter(q=>q.modal).at(-1)||panels.find(q=>q.name==='menu'))?.p.mesh.position,at=st?.fix?{...st.at}:{x:HC.x,z:HC.z,y:rig.position.y};at.yaw=p?Math.atan2(at.x-p.x,at.z-p.z):st?.face?.()??st?.at?.yaw??0;await show(at,200)}finally{moving=false}}
// ---- 暗転
const fadeM=new THREE.Mesh(new THREE.SphereGeometry(.4,16,12),new THREE.MeshBasicMaterial({color:0x05030a,side:THREE.BackSide,transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false}));fadeM.renderOrder=999;fadeM.visible=false;scene.add(fadeM);
export const fadeTo=async(v,ms=200)=>{const a=fadeM.material.opacity;fadeM.visible=true;await UI.tw(ms,k=>fadeM.material.opacity=lerp(a,v,k));fadeM.visible=v>0};
// 足を p へ。yaw を言えば、いま向いている向きが yaw になる
export function put(x,z,yaw,y=0){readHead();if(yaw!==undefined)rig.rotation.y+=yaw-headYaw();rig.position.y=y;readHead();rig.position.x+=x-HC.x;rig.position.z+=z-HC.z;readHead();for(const h of hands)h.L=null}
export let moving=false;
export async function warp(x,z){if(moving)return;moving=true;se('warp');await fadeTo(1,110);put(x,z,undefined,rig.position.y);app.stage?.arrive?.(x,z);await UI.wait(50);await fadeTo(0,170);moving=false}
export async function jump(p){if(moving)return;moving=true;se('warp');await fadeTo(1,160);await show(p,280);moving=false}
// 向きのカクッ
let snap=0,both=false;export function sticks(){const b=hands.every(h=>h.on&&h.st);if(b&&!both){both=true;snap=1;toFront().catch(oops);return}both=b;if(moving||hands.some(h=>h.st)){snap=1;return}let x=0;for(const h of hands)if(h.on&&h.src?.handedness!=='left')x=Math.abs(h.x)>Math.abs(x)?h.x:x;if(Math.abs(x)<.35)snap=0;else if(Math.abs(x)>.65&&!snap){snap=1;readHead();const p=HC.clone();rig.rotation.y-=Math.sign(x)*(S.set.turn||30)*Math.PI/180;readHead();rig.position.x+=p.x-HC.x;rig.position.z+=p.z-HC.z;readHead();for(const h of hands)h.L=null}}
// ---- 音
export const VOL={get se(){return S.set.se},get bgm(){return S.set.bgm}};
window.SE={get on(){return{se:S.set.se>0}},get vol(){return{se:S.set.se}}};
export const CR=sounds();export const se=n=>{if(n&&!CR.sfx(n))console.warn('音がない',n)};
// 音楽: 場面ごとの曲を 順番をまぜて流す。1曲が終わったら 同じ場面の 次の曲へ
const TUNE={'lobby':['kevin_lobby_time','peri_coffee_lounge','peri_positive2'],'isan':['peri_lost_place','kevin_eastern_thought'],'isan_site':['amacha_sevillanotoride'],'tenkai':['amacha_marbletechno2','kevin_wallpaper'],'genso':['amacha_simplestyle','kevin_energizing'],'kanji':['peri_shizima3','kevin_finding_movement'],'kara':['kevin_gaslamp_funworks','kevin_the_builder'],'uchu':['kevin_space_1990_b','amacha_planetnine','peri_starry'],'dino':['kevin_sauropod_spotting'],'dino_alive':['kevin_cretaceous_dawn'],'karada':['kevin_disco_medusae'],'tabi':['amacha_bacteria'],'denki':['kevin_voxel_revolution'],'denki_exam':['amacha_energy'],'kousaku':['kevin_sidewalk_shade','amacha_marbletechno1'],'ryouri':['kevin_casa_bossa_nova','peri_cafe_musette'],'kenbi':['kevin_brittle_rille'],'kenbi_naka':['amacha_suitekinoodori']};
const bg=new Audio(),bags={};let bn='',bl='',be=0;const tune=()=>{const A=TUNE[bn];if(!A)return;let b=bags[bn];if(!b?.length){b=bags[bn]=A.map(a=>[Math.random(),a]).sort((x,y)=>x[0]-y[0]).map(a=>a[1]);if(b.length>1&&b[0]===bl)b.push(b.shift())}bl=b.shift();bg.src='audio/bgm/'+bl+'.mp3';bg.play().catch(()=>{})};bg.addEventListener('ended',()=>{be=0;if(bn)tune()});bg.addEventListener('error',()=>{if(bn&&++be<3)setTimeout(()=>bn&&bg.error&&tune(),3000)});
export const music=n=>{if(n!==undefined&&n!==bn){bn=n;be=0;if(n)tune();else bg.pause()}bg.volume=cl(S.set.bgm*.92)};window.__bgm=()=>({bn,bl,vol:bg.volume,on:!bg.paused,src:bg.src});export const musicOn=()=>{if(bn)bg.play().catch(()=>{})},musicOff=()=>bg.pause();
// ---- さす物。{o:形 or panel:板, hit(h),up(h),hover(h,交点),far}。上にある板が先
export const panels=[];const rc=new THREE.Raycaster();
export function openPanel(p,press,o={}){const q={p,press,...o};panels.push(q);p.mesh.material.depthTest=false;p.mesh.material.fog=false;p.mesh.renderOrder=o.order||30;scene.add(p.mesh);p.entry=q;p.mesh.scale.setScalar(.01);UI.tw(140,k=>p.mesh.scale.setScalar(Math.max(.01,out(k))));return q}
export function closePanel(p){const i=panels.findIndex(q=>q.p===p);if(i>=0)panels.splice(i,1);p.free()}
// Bボタン(左手はY): いちばん手前の板だけを、1つ前へもどす。もどり先の無い板では 何もしない
export function goBack(){if(moving)return false;const m=panels.filter(q=>q.modal).at(-1),q=m||(app.stage?.busy?.()?null:panels.filter(q=>q.back).at(-1));if(!q)return m?false:app.stage?.back?.();if(!q.back)return false;try{const r=typeof q.back==='string'?q.press(q.back):q.back();r?.catch?.(oops)}catch(e){oops(e)}return true}
// 目の前に置く
export function front(p,r=1.45,dy=-.12,az=0,face=true){readHead();const a=headYaw()+az;p.mesh.position.set(HC.x-Math.sin(a)*r,Math.max(rig.position.y+.85,HC.y+dy),HC.z-Math.cos(a)*r);if(face)p.mesh.lookAt(HC.x,face===2?p.mesh.position.y:lerp(p.mesh.position.y,HC.y,.6),HC.z);return p}
export const app={R,stage:null,ses:null,end:()=>app.ses?.end()};
// 毎コマ: 手の光で何をさしているか
export function pointAll(dt,t){const modal=panels.filter(q=>q.modal).at(-1),Ps=modal?[modal]:panels,hov=new Map(),st=app.stage;for(const p of panels)hov.set(p.p,null);let floor=null,HV=new Set();
 for(const h of hands){if(!h.on||h.held)continue;rc.set(h.o,h.d);rc.far=Math.max(60,st?.far||0);let best=null;for(const q of Ps){if(!q.p.mesh.visible)continue;q.p.mesh.updateWorldMatrix(true,false);const x=rc.intersectObject(q.p.mesh,false)[0];if(x&&(!best||x.distance<best.x.distance-.02))best={x,q}}
  if(best){h.line.scale.z=best.x.distance;h.dot.visible=true;h.dot.position.copy(best.x.point);const b=best.q.p.at(best.x.uv);if(b){hov.set(best.q.p,b.id);if(h.hv!==b.id){h.hv=b.id;buzz(h,.12,10)}if(h.down&&!moving&&!app.busyUI){h.down=false;h.on1=null;try{const r=best.q.press(b.id,h);r?.catch?.(oops)}catch(e){oops(e)}}}else{h.hv=null;if(h.down)h.down=false}continue}
  h.line.scale.z=h.near?.05:st?.lineL||2.5;if(modal||moving||!st)continue;
  if(!(st.busy?.())){let b=null;for(const k of st.picks||[]){if(!k.o.visible||k.off?.())continue;k.o.updateWorldMatrix(true,true);const x=rc.intersectObject(k.o,!!k.deep)[0];if(x&&x.distance<(st.far||99)&&(!b||x.distance<b.x.distance))b={x,k}}
   if(b){h.line.scale.z=b.x.distance;h.dot.visible=true;h.dot.position.copy(b.x.point);HV.add(b.k);if(h.hv!==b.k){h.hv=b.k;buzz(h,.15,12)}b.k.hover?.(h,b.x,dt);if(h.down){h.down=false;try{b.k.hit?.(h,b.x)?.catch?.(oops)}catch(e){oops(e)}}if(h.up)b.k.up?.(h,b.x);continue}
   h.hv=null;if(h.up)st.miss?.(h);const f=st.reach?.(h.o,h.d);if(f){floor=f;h.line.scale.z=Math.hypot(f.x-h.o.x,h.o.y-rig.position.y,f.z-h.o.z);if(h.down){h.down=false;warp(f.x,f.z)}}}}
 for(const[p,id]of hov)p.hover(id);for(const k of st?.picks||[]){const on=HV.has(k);if(k.on!==on){k.on=on;k.over?.(on)}}
 mark.visible=!!floor;if(floor){mark.position.set(floor.x,rig.position.y+.04+(floor.y||0),floor.z);mark.children[0].scale.setScalar(1+.08*Math.sin(t*6));mark.children[1].position.y=.36+.05*Math.sin(t*5)}}
const mm=(g,o)=>new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x7affd0,transparent:true,opacity:o,depthWrite:false,fog:false})),mark=new THREE.Group();mark.add(mm(new THREE.RingGeometry(.3,.4,36).rotateX(-Math.PI/2),.95),mm(new THREE.ConeGeometry(.1,.22,4).rotateX(Math.PI),.9),mm(new THREE.CircleGeometry(.3,30).rotateX(-Math.PI/2),.25));mark.visible=false;scene.add(mark);
// ---- 場面のきりかえ。make() は {root,update(dt,t),picks,reach,busy,free}
export async function go(make,at,{quick=0}={}){while(moving)await UI.wait(30);moving=true;await fadeTo(1,quick?90:260);try{const old=app.stage;app.stage=null;old?.free?.();for(const q of[...panels])if(!q.keep)closePanel(q.p);if(old?.root)scene.remove(old.root);const s=await make();app.stage=s;if(s.root)scene.add(s.root);const a=at||s.at;if(a)put(a.x,a.z,a.yaw,a.y||0);s.begin?.();await show(a,quick?160:320)}catch(e){oops(e);await fadeTo(0,200)}moving=false;return app.stage}
export const dispose=g=>g.traverse(o=>{if(o.userData.keep)return;if(o.isSprite){o.material.map?.dispose?.();o.material.dispose();return}if(o.isMesh||o.isPoints||o.isLine){o.geometry?.dispose?.();for(const m of[].concat(o.material||[])){m.map?.dispose?.();m.dispose?.()}}});
export const fxFor=(root,T)=>effects(root,T,()=>root.worldToLocal(HC.clone()));
// 地面の影
const bt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'rgba(0,0,0,.55)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})(),bg0=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),bm=new THREE.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false});
export const blob=(w,d=w)=>{const m=new THREE.Mesh(bg0,bm);m.scale.set(w,1,d);m.position.y=.03;m.userData.keep=1;return m};

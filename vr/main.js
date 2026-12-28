// 入口: VRのはじまりと終わり、毎コマのくり返し、場面のつながり
import{THREE,app,scene,cam,rig,hands,readHands,readHead,sticks,UI,HC,HF,go,pointAll,goBack,panels,closePanel,se,music,musicOn,musicOff,CR,oops,put,moving}from'./base.js';
import*as G from'../core/state.js';import*as K from'../save.js';import{toast}from'./say.js';import{lobby}from'./lobby.js';import{isanRoom}from'./isan.js';import{karaRoom}from'./kara.js';import{kanjiRoom}from'./kanji.js';import{gensoRoom}from'./genso.js';import{uchuRoom}from'./uchu.js';import{planet}from'./planet.js';import{dinoRoom}from'./dino.js';import{dig}from'./dig.js';import{karadaRoom}from'./karada.js';import{body}from'./body.js';import{tabi}from'./tabi.js';import{denkiRoom}from'./denki.js';import{haisen}from'./haisen.js';import{kousakuRoom}from'./kousaku.js';import{ryouriRoom}from'./ryouri.js';import{tenkaiRoom}from'./tenkai.js';import{site}from'./site.js';import{shelf,forkAsk}from'./shelf.js';import{openMenu,closeMenu,menuOpen}from'./menu.js';
const $=q=>document.querySelector(q),Q=new URLSearchParams(location.search),R=app.R,S=()=>G.S;$('#xr').append(R.domElement);
const GAME={isan:isanRoom,tenkai:tenkaiRoom,genso:gensoRoom,kanji:kanjiRoom,kara:karaRoom,uchu:uchuRoom,dino:dinoRoom,karada:karadaRoom,denki:denkiRoom,kousaku:kousakuRoom,ryouri:ryouriRoom};
const AQ=[];let aq=false;const ach=async()=>{AQ.push(...G.checkAch());if(aq)return;aq=true;try{while(AQ.length){await UI.wait(500);if(moving||panels.some(p=>p.modal))continue;const n=AQ.shift();se('lv');toast('★ じっせき　'+n,2200,'#7affd0');await UI.wait(1900)}}finally{aq=false}};
export const ev={ach,
 // 記録えらび。えらんだら、ネットの新しい記録を確かめてから始める。返事がおそい時は待たずに始め、おくれた返事は記録に書かない
 shelf(){AQ.length=0;K.play(false);return go(()=>shelf(ev))},
 async enter(k){if(k?!K.use(k):!K.blank())return'ng';music();if(k&&S().id){const r=await Promise.race([K.pull(),new Promise(q=>setTimeout(()=>q('late'),6000))]);if(!app.ses)return'back';if(r==='fork'){const f=K.st.fork,i=f?await forkAsk(f):-1;if(i<0)return'back';const q=await K.choose(i===1);if(!app.ses)return'back';if(q!=='ok')return'net'}}if(K.curKey()!==k&&k)return'back';K.play(true);if(!S().start){S().start=Date.now();G.save()}music();await ev.lobby();return'ok'},
 lobby:()=>go(()=>lobby(ev)).then(r=>{ach();return r}),game:(id,a)=>go(()=>GAME[id](ev,a)),planet:(id,a)=>go(()=>planet(ev,id,a)),dig:(id,a)=>go(()=>dig(ev,id,a)),body:(m,L,a)=>go(()=>body(ev,m,L,a)),tabi:(L,a)=>go(()=>tabi(ev,L,a)),haisen:(n,a)=>go(()=>haisen(ev,n,a)),site:id=>go(()=>site(ev,id)),menu:p=>openMenu(ev,p)};
let lt=0,live=false;const tick=t=>{const now=t/1000,dt=Math.min(.05,Math.max(.001,now-lt));lt=now;if(!live)return;readHead();readHands(dt);UI.update(dt);const modal=panels.some(p=>p.modal);
 for(const h of hands){if(h.ad&&!moving&&(!modal||menuOpen())&&!['shelf'].includes(app.stage?.name)){h.ad=false;menuOpen()?closeMenu():openMenu(ev);se('tap')}if(h.back){h.back=false;goBack()}}
 sticks();const st=app.stage;if(st)try{st.update(dt,now)}catch(e){oops(e)}pointAll(dt,now);
 const c=R.xr.isPresenting?R.xr.getCamera():cam;c.updateMatrixWorld();CR.ear?.(HC,HF);R.render(scene,cam);if(Q.has('iwer'))window.VI={calls:R.info.render.calls,tri:R.info.render.triangles,geo:R.info.memory.geometries,tex:R.info.memory.textures,ms:dt*1000}};
R.setAnimationLoop(tick);
const say1=t=>$('#msg').innerHTML=furi(t),btn=$('#vr');
export async function begin(){if(app.ses)return;btn.disabled=true;CR.open();try{const s=await navigator.xr.requestSession('immersive-vr',{requiredFeatures:['local-floor']});app.ses=s;await R.xr.setSession(s);document.body.classList.add('in-xr');say1('');live=true;s.addEventListener('visibilitychange',()=>{s.visibilityState==='hidden'?musicOff():musicOn()});
  s.addEventListener('end',()=>{live=false;app.ses=null;closeMenu();music('');for(const p of[...panels])closePanel(p.p);document.body.classList.remove('in-xr');btn.disabled=false;const st=app.stage;app.stage=null;if(st){scene.remove(st.root);st.free?.()}K.play(false);if(st&&st.name!=='shelf'&&S().start){G.save();K.write(true);if(S().id)K.push()}K.settle();dispatchEvent(new Event('mm-end'))});
  await new Promise(r=>setTimeout(r,120));await ev.shelf()}catch(e){app.ses?.end?.().catch?.(()=>{});app.ses=null;live=false;btn.disabled=false;say1('はじめられませんでした。もう一度 おしてください');oops(e)}}
if(Q.has('iwer'))window.VT={app,G,ev,go,hands,panels,HC,UI,openMenu,closeMenu,scene,rig,cam,put,K,THREE,get moving(){return moving}};
if(Q.has('iwer')){const D=await import('../core/isan-data.js'),I=await import('./isan.js');window.ISAN=id=>D.SITE[id].ll;window.DIR=I.dirOf}
window.VREADY=true;

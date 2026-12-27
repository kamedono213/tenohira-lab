// 記録のまもり: この機械の中(1つ前の控えつき)と、IDのネット保存
// ネットの置き場は、モンスターレリックと同じ場所の中の「@ID」。ほかのゲームのIDとは、頭の @ でまざらない(控えは「@~ID」)
import*as G from'./core/state.js';
// 記録はいくつでも持てる。1つ目は前の版からの場所(tenohira-save)をそのまま使い、2つ目からは tenohira-save-<k>
const KEY='tenohira-save',PREV='tenohira-prev',LIST='tenohira-list',DKEY='tenohira-dev',FB={key:'AIzaSyBtHJIu3qhfg0g7gfG64euPs97xSBmLAq8',db:'https://digimoncard-ia1c84-default-rtdb.firebaseio.com',box:'efudaSaves/@'};
const ok=o=>o&&typeof o==='object'&&o.isan&&o.set;
const raw=k=>{try{return localStorage.getItem(k)}catch{return null}},read=k=>{try{const o=JSON.parse(raw(k)||'null');return ok(o)?o:null}catch{return null}};
const kS=k=>k==='0'?KEY:KEY+'-'+k,kP=k=>k==='0'?PREV:PREV+'-'+k,load=k=>read(kS(k))||read(kP(k));
let subs=[];export const onState=f=>subs.push(f);const tell=()=>subs.forEach(f=>{try{f()}catch(e){console.warn(e)}});
let DEV;try{DEV=localStorage.getItem(DKEY);if(!DEV){DEV=Math.random().toString(36).slice(2,12);localStorage.setItem(DKEY,DEV)}}catch{DEV='x'+Math.random().toString(36).slice(2,12)}
// ---- 一覧 {cur,L:[{k,nick}]}。名前(nick)はここだけに置き、ネットには送らない。一覧がこわれても、記録の場所を見て作りなおす
let IX={cur:'0',L:[]};
const rdIx=()=>{try{const o=JSON.parse(raw(LIST)||'null');if(o&&Array.isArray(o.L)){o.L=o.L.filter(e=>e&&typeof e.k==='string');return o}}catch{}return{cur:'0',L:[]}};
const ix=f=>{IX=rdIx();f(IX);try{localStorage.setItem(LIST,JSON.stringify(IX))}catch{}},ent=k=>IX.L.find(e=>e.k===k),newKey=()=>{let k;do k=Math.random().toString(36).slice(2,8);while(k.length<4||raw(kS(k)));return k};
const scan=()=>{const n=[];try{for(let i=0;i<localStorage.length;i++){const m=localStorage.key(i).match(/^tenohira-(?:save|prev)(?:-([a-z0-9]+))?$/);if(m&&!n.includes(m[1]||'0'))n.push(m[1]||'0')}}catch{}return n.sort()};
// ---- 1つの記録ごとの、送るようす。ネットの返事は、かならず この札の記録だけに書く
const C={},ctx=k=>C[k]??={k,net:'',fork:null,play:false,last:0,timer:null,q:Promise.resolve(),prevAt:0,back:false};
let cur=ctx('0'),bad=0,busy=0;
export const st={get bad(){return bad},get net(){return cur.net},get fork(){return cur.fork},get back(){return cur.back},get busy(){return busy>0}};
const setBad=v=>{if(bad!==v){bad=v;tell()}},data=c=>c.gone?null:c===cur?G.S:load(c.k);
// 書く前に、今ある正しい記録を控えにまわす(20秒に1回まで。続けて書いても控えが同じ物にならないように)
function store(c,s,force){try{const a=raw(kS(c.k));if(a&&(force||Date.now()-c.prevAt>20000)&&read(kS(c.k))){localStorage.setItem(kP(c.k),a);c.prevAt=Date.now()}const t=JSON.stringify(s);localStorage.setItem(kS(c.k),t);return raw(kS(c.k))===t}catch{return false}}
// 今の記録を書く。まだ始めていなくてIDも無い物は、書かないし、一覧にも出さない
export function write(force){const c=cur,s=G.S;if(c.gone||!s.start&&!s.id)return true;const good=store(c,s,force);if(good&&(!ent(c.k)||IX.cur!==c.k))ix(o=>{o.L.some(e=>e.k===c.k)||o.L.push({k:c.k,nick:''});o.cur=c.k});setBad(+!good);return good}
const patch=(c,o)=>{const s=data(c);if(!s)return false;Object.assign(s,o);return c===cur?write():store(c,s)};
export function boot(){const first=!raw(LIST);if(first&&raw(KEY)&&!raw('tenohira-old'))try{localStorage.setItem('tenohira-old',raw(KEY))}catch{}
 IX=rdIx();const S=scan();if(first||S.some(k=>!ent(k)))ix(o=>{for(const k of S)if(load(k)&&!o.L.some(e=>e.k===k))o.L.push({k,nick:''})});
 G.bind(()=>{write();queue(cur)});if(![IX.cur,...IX.L.map(e=>e.k)].some(k=>open1(k)))blank();for(const e of IX.L)if(e.k!==cur.k){const c=ctx(e.k),d=load(e.k);if(d?.id&&d.at!==d.cloudOf)queue(c)}return!!ent(cur.k)}
function open1(k){const a=read(kS(k)),o=a||read(kP(k));if(!o||!ent(k))return false;delete C[k]?.gone;cur=ctx(k);cur.back=!a;cur.play=false;G.load(o);if(IX.cur!==k)ix(x=>x.cur=k);tell();return true}
// 今の記録からはなれる前に、かならず書く。書けない時は はなれない
export function leave(){const c=cur,s=G.S;if(c.gone||!s.start&&!s.id)return true;const d=read(kS(c.k));if(d&&d.at>s.at)return true;if(!write(true))return false;if(s.id&&s.at!==s.cloudOf)push(c);return true}
export const use=k=>leave()&&open1(k);
// 新しい記録。始めるまでは、一覧に入らない。音や目の高さは、今のせっていを うつす
export function blank(){if(!leave())return false;const set={...G.S.set};cur=ctx(newKey());G.load({set});tell();return true}
// えらびかけの「新しい記録」をやめて、前の記録にもどる
export const settle=()=>!!ent(cur.k)&&!cur.gone||[IX.cur,...IX.L.map(e=>e.k)].some(k=>open1(k));
export const play=v=>{cur.play=v};
// 画面に並べる物。同じIDは1つだけ(新しい方)
export function cards(){IX=rdIx();const L=IX.L.map(e=>{const s=e.k===cur.k&&!cur.gone?G.S:load(e.k);if(!s)return null;return{k:e.k,nick:e.nick||'',id:s.id||'',built:Object.keys(s.isan.done||{}),star:Object.keys(s.ach||{}).length,s,at:s.at,sent:!!s.id&&s.at===s.cloudOf,fork:!!C[e.k]?.fork,cur:e.k===IX.cur}}).filter(Boolean);return L.filter(a=>!a.id||!L.some(b=>b!==a&&b.id===a.id&&(b.at>a.at||b.at===a.at&&L.indexOf(b)<L.indexOf(a))))}
export const curKey=()=>cur.k;
export const cleanNick=t=>[...String(t||'').normalize('NFKC').replace(/[\u0000-\u001f<>&]/g,'').trim()].slice(0,8).join('');
export const rename=(k,t)=>{ix(o=>{const e=o.L.find(e=>e.k===k);if(e)e.nick=cleanNick(t)});tell()};
// 一覧からはずす。消すのは この機械の分だけ
export async function safe(k){const c=ctx(k);let d=data(c);if(!d)return false;if(!d.id)return false;if(d.at!==d.cloudOf||c.fork)await push(c);d=data(c);return!!d&&d.at===d.cloudOf&&!c.fork}
export function remove(k){const c=ctx(k);clearTimeout(c.timer);c.timer=null;c.gone=true;c.fork=null;try{localStorage.removeItem(kS(k));localStorage.removeItem(kP(k))}catch{}ix(o=>{o.L=o.L.filter(e=>e.k!==k);if(o.cur===k)o.cur=o.L[0]?.k||'0'});if(cur===c&&!settle()){cur=ctx(newKey());G.load(undefined)}if(C[k]===c)delete C[k];tell()}
// ---- ネット
export const normId=v=>String(v||'').normalize('NFKC').trim().toLowerCase(),idOk=id=>/^[a-z0-9ぁ-んァ-ヶー_-]{2,10}$/.test(id);
let tok=null,exp=0;const to=(p,ms=9000)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(new Error('time')),ms))]);
async function auth(){if(tok&&Date.now()<exp)return tok;const j=await(await to(fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${FB.key}`,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"returnSecureToken":true}'}))).json();if(!j.idToken)throw new Error('auth');tok=j.idToken;exp=Date.now()+50*6e4;return tok}
const url=async(id,pre='')=>`${FB.db}/${FB.box}${pre}${encodeURIComponent(id)}.json?auth=${await auth()}`;
const get=async(id,pre)=>{const r=await to(fetch(await url(id,pre),{cache:'no-store'}));if(!r.ok)throw new Error('net '+r.status);const d=await r.json();if(!d?.data)return null;const o=JSON.parse(d.data);return ok(o)?{save:o,at:d.at,dev:o.dev||''}:null};
const putNet=async(id,o,at,pre)=>{const r=await to(fetch(await url(id,pre),{method:'PUT',body:JSON.stringify({data:JSON.stringify({...o,dev:DEV}),at})}));if(!r.ok)throw new Error('put '+r.status)};
export const find=id=>get(id);
const bak=new Set(),lock=(c,f)=>{busy++;tell();const p=c.q.then(f).finally(()=>{busy--;tell()});c.q=p.catch(()=>{});return p};
// 送る。ほかの機械があとから進めていたら、上書きせずに止めて知らせる
export const push=(c=cur,force)=>lock(c,()=>push1(c,force));
async function push1(c,force){let d=data(c);if(!d?.id)return'no';if(c.fork&&!force)return'fork';const id=d.id;c.net='wait';tell();try{const h=await get(id);d=data(c);if(!d||d.id!==id)return'no';if(h&&!force&&h.dev!==DEV&&h.at!==(d.cloudAt||0)){c.fork=h;c.net='ng';return'fork'}
  if(h&&!bak.has(id)){await putNet(id,h.save,h.at,'~').catch(()=>{});bak.add(id);d=data(c);if(!d||d.id!==id)return'no'}
  const at=Date.now(),at0=d.at;await putNet(id,d,at);c.last=at;c.fork=null;c.net='ok';patch(c,{cloudAt:at,cloudOf:at0});return'ok'}catch(e){console.warn('保存(ネット)',e.message);c.net='ng';return'ng'}}
export const unsent=()=>!!G.S.id&&G.S.at!==G.S.cloudOf;
function queue(c){if(c.gone||c.timer||c.fork||!data(c)?.id)return;c.timer=setTimeout(async()=>{c.timer=null;const r=await push(c),d=data(c);if(r==='ng'){if(!c.gone&&!c.timer)c.timer=setTimeout(()=>{c.timer=null;queue(c)},30000)}else if(r==='ok'&&d&&d.at!==d.cloudOf)queue(c)},Math.max(5000,25000-(Date.now()-c.last)))}
// はじめる前: ネットの方が新しければ、それを使う。もう遊びはじめていたら、入れかえずに「分かれた」と知らせる
export const pull=(c=cur)=>lock(c,async()=>{const id=data(c)?.id;if(!id)return'no';try{const h=await get(id),d=data(c);if(!d||d.id!==id)return'no';if(!h)return push1(c,true);if(h.at!==(d.cloudAt||0)&&h.dev!==DEV){if(d.at!==d.cloudOf||c===cur&&c.play){c.fork=h;c.net='ng';return'fork'}return adopt(c,h)?'got':'ng'}c.net='ok';if(d.at!==d.cloudOf&&await push1(c)==='fork')return'fork';return'same'}catch{c.net='ng';return'ng'}});
function adopt(c,h){const o=G.fill(h.save),id=data(c).id;Object.assign(o,{id,cloudAt:h.at,cloudOf:o.at});delete o.dev;c.fork=null;c.net='ok';if(!store(c,o,true))return setBad(1),false;if(c===cur)G.load(o);return true}
// 今の記録に、新しいIDを付ける
export const claim=id=>{const c=cur;return lock(c,async()=>{if(cards().some(e=>e.id===id)||await get(id))return'used';const d=data(c);if(c!==cur||!d||d.id)return'ng';Object.assign(d,{id,cloudAt:0,cloudOf:0,at:Date.now()});const r=await push1(c,true);if(r!=='ok'){patch(c,{id:null,cloudAt:0,cloudOf:0});return'ng'}return'ok'})};
// IDを入れて続きから: 今の記録はそのままに、新しい1冊として加える。もうこの機械にあれば、それを返す
export async function addNet(id){const f=()=>cards().find(e=>e.id===id);if(f())return{k:f().k,had:1};const h=await get(id);if(!h)return null;if(f())return{k:f().k,had:1};const k=newKey(),o=G.fill(h.save);Object.assign(o,{id,cloudAt:h.at,cloudOf:o.at});delete o.dev;if(!store(ctx(k),o)){try{localStorage.removeItem(kS(k))}catch{}delete C[k];return{bad:1}}ix(x=>x.L.push({k,nick:''}));tell();return{k}}
export const choose=mine=>{const c=cur;return lock(c,async()=>{const f=c.fork;if(!f)return;if(mine)return push1(c,true);return adopt(c,f)?'ok':'ng'})};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.S.id&&unsent())push()});

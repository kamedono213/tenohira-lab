// 漢字を組み立てる: 部品の組・問題・記録
import{KJ,HARD}from'./kanjidata.js';import{QS}from'./kanjiqs.js';import{S,save}from'./state.js';
export{KJ};export const NK=Object.keys(KJ).length;
const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
// 部品2つ → [{k,t,a,b}] a=左・上・外がわ
const IX={};const put=(a,b,o)=>(IX[a+b]??=[]).push(o);for(const[k,d]of Object.entries(KJ))put(d[2],d[3],{k,t:d[1],a:d[2],b:d[3]});for(const[s,k]of Object.entries(HARD)){const c=[...s];put(c[0],c[1],{k,t:c[2],a:c[0],b:c[1],hard:1})}
export const pair=(x,y)=>[...(IX[x+y]||[]),...(x===y?[]:IX[y+x]||[])];
// dx,dy = b が a の どちらにあるか(右+・上+)
export const fits=(o,dx,dy)=>o.t==='h'?dx>Math.abs(dy)*.8:o.t==='v'?-dy>Math.abs(dx)*.8:true;
export const read=k=>{const d=KJ[k];return d?d[6].map(r=>/[ァ-ヶ]/.test(r)?r:r.replace(/\((.*)\)/,'$1')):[]};
const SC={},HC={};export const stems=k=>SC[k]??=(KJ[k]?.[6]||[]).map(r=>hira(r.replace(/\(.*/,'')));
export const Q=Object.fromEntries(QS.map(([k,s,e])=>[k,{k,s,e,r:s.match(/\[(.+?)\]/)[1]}]));
// 同じ読みで、別の字
export const homo=k=>HC[k]??=homo0(k);const homo0=k=>{const r=Q[k]?.r;return r?Object.keys(KJ).filter(x=>x!==k&&stems(x).includes(r)):[]};
export const NAME={氵:'さんずい',冫:'にすい',亻:'にんべん',彳:'ぎょうにんべん',扌:'てへん',木:'き・きへん',糸:'いと・いとへん',言:'ごんべん',禾:'のぎへん',忄:'りっしんべん',礻:'しめすへん',衤:'ころもへん',金:'かね・かねへん',飠:'しょくへん',牛:'うし・うしへん',火:'ひ・ひへん',石:'いし・いしへん',土:'つち・つちへん',女:'おんな・おんなへん',日:'ひ・ひへん',月:'つき・にくづき',目:'め・めへん',貝:'かい・かいへん',車:'くるま・くるまへん',馬:'うま・うまへん',米:'こめ・こめへん',王:'おうへん',弓:'ゆみ・ゆみへん',舟:'ふね・ふねへん',矢:'や・やへん',足:'あしへん',酉:'とりへん',耳:'みみ・みみへん',口:'くち・くちへん',山:'やま・やまへん',宀:'うかんむり',冖:'わかんむり',艹:'くさかんむり',竹:'たけ・たけかんむり',雨:'あめ・あめかんむり',穴:'あなかんむり',罒:'あみがしら',癶:'はつがしら',广:'まだれ',厂:'がんだれ',疒:'やまいだれ',尸:'しかばね',門:'もん・もんがまえ',囗:'くにがまえ',勹:'つつみがまえ',行:'ぎょうがまえ','⻌':'しんにょう',廴:'えんにょう',攵:'のぶん',刂:'りっとう',力:'ちから',頁:'おおがい',隹:'ふるとり',灬:'れんが',心:'こころ','⻖':'こざとへん','⻏':'おおざと',寸:'すん',殳:'るまた',欠:'あくび',見:'みる',斤:'おの',羽:'はね',田:'た',大:'だい',子:'こ',立:'たつ',虫:'むし',里:'さと',皿:'さら',鳥:'とり',青:'あお',寺:'てら',豆:'まめ',羊:'ひつじ',衣:'ころも',戈:'ほこづくり','⺍':'つかんむり','⺨':'けものへん'};
const rnd=n=>Math.random()*n|0,mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
export const PLAY=[{id:'k12',name:'1・2年の 字',g:[1,2]},{id:'k34',name:'3・4年の 字',g:[3,4]},{id:'k56',name:'5・6年の 字',g:[5,6]},{id:'free',name:'自由に 組む'}];
const SIM=['亻彳氵冫扌忄木禾','礻衤','日目月貝','艹竹宀穴冖罒','言糸金飠車','土王石','攵力刂寸斤欠殳頁','⻌廴','广厂疒尸','囗門'];
// 部品: {e=部品の名, k=形をとる字, i=0/1}
export function parts(k,n,easy){const d=KJ[k],O=[{e:d[2],k,i:0},{e:d[3],k,i:1}],has=new Set([d[2],d[3]]),add=(x,i)=>{const e=KJ[x][2+i];if(!has.has(e)&&O.length<n){has.add(e);O.push({e,k:x,i})}},g=d[0];
 if(!easy)for(const x of mix(homo(k)).slice(0,2)){add(x,0);add(x,1)}
 const near=mix(Object.keys(KJ).filter(x=>Math.abs(KJ[x][0]-g)<=1||KJ[x][0]<g));for(const i of[0,1]){const s=SIM.find(s=>s.includes(d[2+i]));if(s){const x=near.find(x=>KJ[x][1]===d[1]&&KJ[x][2+i]!==d[2+i]&&s.includes(KJ[x][2+i])&&!has.has(KJ[x][2+i]));if(x)add(x,i)}}
 for(let t=0;O.length<n&&t<near.length;t++){const i=O.length%2,x=near[t];if(KJ[x][1]===d[1]||t>near.length/2)add(x,i)}return mix(O)}
export function session(p,L){const K=S.kanji,G=PLAY.find(x=>x.id===p).g,pool=Object.keys(Q).filter(k=>L===3?G.includes(KJ[k][0]):KJ[k][0]===G[L-1]),old=(K.again[p+L]||[]).filter(k=>Q[k]).slice(0,2);let o=mix(pool.filter(k=>!old.includes(k)));o.sort((a,b)=>L===3?(homo(b).length>0)-(homo(a).length>0)||!!K.made[a]-!!K.made[b]:!!K.made[a]-!!K.made[b]);if(L===3)o=mix(o.slice(0,16));return[...old,...o].slice(0,5).map(k=>({k,s:Q[k].s,e:L===3?'':Q[k].e,P:parts(k,[6,8,10][L-1],L===1)}))}
// 自由: いっしょに組める部品を 12こ
export function tray(L,n=12){const G=[[1,2],[3,4],[5,6]][L-1],all=mix(Object.keys(KJ).filter(k=>G.includes(KJ[k][0]))),O=[],has=new Set(),add=(x,i)=>{const e=KJ[x][2+i];if(!has.has(e)&&O.length<n){has.add(e);O.push({e,k:x,i})}};
 for(const k of all.sort((a,b)=>!!S.kanji.made[a]-!!S.kanji.made[b]).slice(0,2)){add(k,0);add(k,1)}
 for(let t=0;t<9&&O.length<n;t++){let b=null;for(const k of all){const d=KJ[k],m=!has.has(d[2])+!has.has(d[3]);if(!m||O.length+m>n)continue;let v=0;const h=new Set([...has,d[2],d[3]]);for(const x of h)for(const[y,i]of[[d[2],0],[d[3],0]])if(x!==y)for(const o of pair(x,y))if(!o.hard)v+=S.kanji.made[o.k]?.3:1;v=v/m+Math.random()*.4;if(!b||v>b.v)b={k,v}}if(!b)break;add(b.k,0);add(b.k,1)}return mix(O)}
export const can=O=>{const s=new Set();for(const a of O)for(const b of O)if(a!==b)for(const o of pair(a.e,b.e))if(!o.hard)s.add(o.k);return[...s]};
export const kan={n:()=>Object.keys(S.kanji.made).length,done:p=>p==='free'?[kan.n()>=30,kan.n()>=100,kan.n()>=300].map(Number):S.kanji.done[p]||[0,0,0],make(k,hard){const M=S.kanji[hard?'hard':'made'],n=!M[k];if(n){M[k]=1;save()}return n},finish(p,L,miss){const d=[...(S.kanji.done[p]||[0,0,0])];d[L-1]=Math.max(d[L-1],miss?1:2);S.kanji.done[p]=d;save()},mark(p,L,id,ok){const A=S.kanji.again,k=p+L,l=(A[k]||[]).filter(x=>x!==id);if(!ok)l.push(id);A[k]=l.slice(-6);save()}};

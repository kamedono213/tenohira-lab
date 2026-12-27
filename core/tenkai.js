// 展開図と切り口: 問題と記録
import{S,save}from'./state.js';import*as B from'./solid.js';
export const PLAY=[{id:'open',name:'切って ひらく'},{id:'fold',name:'おって 組む'},{id:'face',name:'面と辺を さがす'},{id:'cut',name:'切り口'}];
export const DIM=[3,2,4],R=a=>a[Math.random()*a.length|0],mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const H=B.hexes();export const NETS=H.filter(s=>B.closes(B.parse(s))),BADS=H.filter(s=>!NETS.includes(s)&&!B.block(B.parse(s)));
let CB=null;export const cubo=()=>{if(CB)return CB;const good=[...B.unfolds(B.box(...DIM)).keys()],bad=new Set();for(const s of good){const r=B.parse(s);for(let i=0;i<6;i++){const rest=r.filter((_,j)=>j!==i),F=B.flat(rest);if(!B.joined(5,B.hinges(F)))continue;for(const q of B.spots(rest,r[i][2],r[i][3])){const z=[...rest,q],k=B.canon(z);if(!good.includes(k)&&B.hinges(B.flat(z)).length===5&&!B.closes(z))bad.add(k)}}}return CB={good,bad:[...bad]}};
// 切り口の問題 [立体, 向き, 場所, まよう形]
const h=Math.SQRT1_2,t=1/Math.sqrt(3);
export const EASY=[['cube',[0,1,0],.02,['rect','tri3','trap']],['cube',[h,0,h],0,['sq','tri2','para']],['cube',[t,t,t],.095,['sq','tri2','pent']],['cub',[0,1,0],.01,['sq','para','trap']],['cyl',[0,1,0],.02,['rect','ell','sq']],['cyl',[1,0,0],0,['circ','ell','trap']],['cyl',[.45,.893,0],0,['circ','rect','tri2']],['cone',[0,1,0],-.02,['tri2','ell','sq']],['cone',[0,0,1],0,['circ','rect','ell']],['ball',[0,1,0],.03,['ell','sq','hex6']],['ball',[.6,.8,0],.02,['ell','tri3','rect']],['pri',[0,1,0],.02,['rect','sq','tri2']],['pri',[0,0,1],.02,['tri3','circ','trap']],['pyr',[0,1,0],-.02,['tri2','tri3','trap']],['pyr',[1,0,0],0,['sq','rect','pent']]];
export const MAKE=[['cube','sq'],['cube','rect'],['cube','tri3'],['cube','trap'],['cube','tri2'],['cube','rhomb'],['cube','pent'],['cube','hex6'],['cyl','circ'],['cyl','rect'],['cyl','ell'],['cone','circ'],['cone','tri2'],['cub','para'],['pri','tri3'],['pyr','sq'],['pyr','trap']];
const NEAR={tri3:['tri2','sq','hex6'],tri2:['tri3','tri','trap'],tri:['tri3','tri2','trap'],sq:['rect','rhomb','para'],rect:['sq','para','trap'],rhomb:['sq','para','rect'],para:['rhomb','rect','trap'],trap:['rect','para','pent'],pent:['trap','hex6','hex'],hex6:['pent','rhomb','hex'],hex:['hex6','pent','para']};
// 小さすぎる切り口・形が分かりにくい切り口は、問題に出さない
const clear=(id,p)=>{const q=B.section(id,p.n,p.d),c=q.c,L=q.P.map((a,i)=>B.vec.len(B.vec.sub(a,q.P[(i+1)%q.P.length])));return Math.min(...L)>.045&&Math.max(...q.P.map(a=>B.vec.len(B.vec.sub(a,c))))>.07?q.k:null};
let HD=null;export const hard=()=>HD??=(()=>{const O={};for(const id of['cube','cub'])for(const p of B.planes(id)){const k=clear(id,p);if(k&&k!=='misc'&&!(id==='cub'&&['sq','rect','tri2'].includes(k)))(O[k]??=[]).push([id,p.n,p.d,NEAR[k]])}return O})();
export const solve=(id,k)=>{const s=B.SOLID[id];if(s.r)return k==='circ'?{n:[0,1,0],d:0}:k==='ell'?{n:B.vec.nrm([.42,.9,0]),d:0}:{n:[0,0,1],d:0};const L=B.planes(id).filter(p=>clear(id,p)===k);return L[0]||B.planes(id).find(p=>B.section(id,p.n,p.d).k===k)};
const five=(g,b,n)=>{const a=Math.random()<.5?3:2;return mix([...mix(g).slice(0,a),...mix(b).slice(0,n-a)])};
// 平らな形を、ならべやすい向き(横長)に。ときどき裏返す
const lay=s=>{let r=B.parse(s);const W=Math.max(...r.map(q=>q[0]+q[2])),Q=Math.max(...r.map(q=>q[1]+q[3]));if(Q>W)r=r.map(([x,y,w,h])=>[y,x,h,w]);const X=Math.max(W,Q),Y=Math.min(W,Q);if(Math.random()<.5)r=r.map(([x,y,w,h])=>[X-x-w,y,w,h]);if(Math.random()<.5)r=r.map(([x,y,w,h])=>[x,Y-y-h,w,h]);return r};
// 切り開く場面で、もうある形を先に出さない
export function session(p,L){let q=[];const T=S.tenkai;
 if(p==='open')q=L===1?[1,1,1].map(()=>({t:'free'})):(L===2?mix(NETS).sort((a,b)=>!!T.net[a]-!!T.net[b]):mix(cubo().good)).slice(0,3).map(s=>({t:'net',s,cub:L===3}));
 if(p==='fold')q=L===1?five(NETS,BADS,5).map(s=>({t:'judge',r:lay(s)})):L===2?five(cubo().good,cubo().bad,5).map(s=>({t:'judge',r:lay(s),cub:true})):mix(NETS).slice(0,4).map(s=>{const r=lay(s);for(const i of mix([0,1,2,3,4,5])){const z=r.filter((_,j)=>j!==i);if(B.joined(5,B.hinges(B.flat(z))))return{t:'put',r:z}}});
 if(p==='face'){const src=L===3?cubo().good:NETS;q=mix(src).slice(0,5).map((s,i)=>{const r=lay(s),cub=L===3;if(L===1||L===3&&i%2)return{t:'opp',r,cub,i:Math.random()*6|0};const e=B.rim(r),far=e.map((x,i)=>i).filter(i=>{const a=e[i],b=e[a.to];return Math.hypot((a.a[0]+a.b[0]-b.a[0]-b.b[0])/2,(a.a[2]+a.b[2]-b.a[2]-b.b[2])/2)>(cub?2.6:.95)});return{t:'edge',r,cub,i:R(far)}})}
 if(p==='cut'){if(L===1){const by=mix(EASY),k=new Set();q=by.filter(e=>!k.has(e[0]+B.section(e[0],e[1],e[2]).k)&&k.add(e[0]+B.section(e[0],e[1],e[2]).k)).slice(0,5).map(e=>({t:'guess',e}))}else if(L===2)q=mix(MAKE).sort((a,b)=>!!T.cut[a[1]]-!!T.cut[b[1]]).slice(0,4).map(e=>({t:'make',e}));else{const O=hard();q=mix(Object.keys(O)).slice(0,5).map(k=>({t:'guess',e:R(O[k])}))}}
 // 前にまちがえた問題を、はじめに2つまで
 const old=(T.again[p+L]||[]).slice(0,2);if(old.length)q=[...old,...q.slice(0,q.length-old.length)];return q}
const id=q=>JSON.stringify(q);
export const tenkai={done:p=>S.tenkai.done[p]||[0,0,0],nets:()=>Object.keys(S.tenkai.net).length,cuts:()=>Object.keys(S.tenkai.cut).length,n:()=>tenkai.nets()+tenkai.cuts(),
 finish(p,L,miss){const d=[...tenkai.done(p)];d[L-1]=Math.max(d[L-1],miss?1:2);S.tenkai.done[p]=d;save()},
 net(k){const n=!S.tenkai.net[k];if(n){S.tenkai.net[k]=Date.now();save()}return n},cut(k){if(!B.SHAPES.includes(k))return false;const n=!S.tenkai.cut[k];if(n){S.tenkai.cut[k]=Date.now();save()}return n},
 mark(p,L,q,ok){if(q.t==='free')return;const A=S.tenkai.again,k=p+L,l=(A[k]||[]).filter(x=>id(x)!==id(q));if(!ok)l.push(q);A[k]=l.slice(-6);save()}};

// 立体の計算: 展開図・折る・切り口。画面とは関係なし(点検は node で)
const E6=1e-6,sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(...a),nrm=a=>{const l=len(a)||1;return a.map(v=>v/l)};
export const vec={sub,add,dot,cross,len,nrm};
export const mid=L=>L.reduce((a,p)=>add(a,p),[0,0,0]).map(v=>v/L.length);
export const normal=L=>{let n=[0,0,0];for(let i=0;i<L.length;i++)n=add(n,cross(L[i],L[(i+1)%L.length]));return nrm(n)};
// ---- 立体(面は外から見て左まわり)
const fix=F=>F.map(L=>{const c=mid(L);return dot(normal(L),c)<0?[...L].reverse():L});
export const box=(w,h,d)=>{const x=w/2,y=h/2,z=d/2;return fix([[[-x,-y,-z],[x,-y,-z],[x,-y,z],[-x,-y,z]],[[-x,y,-z],[x,y,-z],[x,y,z],[-x,y,z]],[[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]],[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z]],[[x,-y,-z],[x,-y,z],[x,y,z],[x,y,-z]],[[-x,-y,-z],[-x,-y,z],[-x,y,z],[-x,y,-z]]])};
const ring=(n,r,y,o=0)=>[...Array(n)].map((_,i)=>{const a=(i+o)/n*Math.PI*2;return[Math.cos(a)*r,y,Math.sin(a)*r]});
export const prism=(n,r,h,o=0)=>{const a=ring(n,r,-h/2,o),b=ring(n,r,h/2,o);return fix([a,b,...a.map((p,i)=>[p,a[(i+1)%n],b[(i+1)%n],b[i]])])};
export const pyramid=(n,r,h,o=0)=>{const a=ring(n,r,-h/2,o),t=[0,h/2,0];return fix([a,...a.map((p,i)=>[p,a[(i+1)%n],t])])};
export const ball=(r,n=32,m=18)=>{const F=[],P=(i,j)=>{const a=i/n*Math.PI*2,b=j/m*Math.PI;return[Math.cos(a)*Math.sin(b)*r,Math.cos(b)*r,Math.sin(a)*Math.sin(b)*r]};for(let j=0;j<m;j++)for(let i=0;i<n;i++){const L=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)];F.push(j===0?[L[0],L[2],L[3]]:j===m-1?[L[0],L[1],L[2]]:L)}return fix(F)};
const key=p=>p.map(v=>Math.round(v*1e4)/1e4+0).join(','),ekey=(a,b)=>[key(a),key(b)].sort().join('|');
export const edges=F=>{const M=new Map();F.forEach((L,f)=>L.forEach((a,i)=>{const b=L[(i+1)%L.length],k=ekey(a,b);if(!M.has(k))M.set(k,{a,b,f:[]});M.get(k).f.push(f)}));return[...M.values()]};
// ---- 動かし方 {R:3x3, t}
const I=()=>({R:[1,0,0,0,1,0,0,0,1],t:[0,0,0]}),rv=(R,v)=>[R[0]*v[0]+R[1]*v[1]+R[2]*v[2],R[3]*v[0]+R[4]*v[1]+R[5]*v[2],R[6]*v[0]+R[7]*v[1]+R[8]*v[2]];
export const at=(M,p)=>add(rv(M.R,p),M.t);
const mm=(A,B)=>{const R=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)R.push(A.R[i*3]*B.R[j]+A.R[i*3+1]*B.R[3+j]+A.R[i*3+2]*B.R[6+j]);return{R,t:at(A,B.t)}};
const about=(p,k,a)=>{const c=Math.cos(a),s=Math.sin(a),[x,y,z]=k,q=1-c,R=[c+x*x*q,x*y*q-z*s,x*z*q+y*s,y*x*q+z*s,c+y*y*q,y*z*q-x*s,z*x*q-y*s,z*y*q+x*s,c+z*z*q];return{R,t:sub(p,rv(R,p))}};
// H=つながったままの辺 [{a,b,f:[i,j]}]。root からの木にする
export function tree(n,H,root=0){const T=[{f:root,p:-1}],S=new Set([root]);for(let i=0;i<T.length;i++)for(const e of H){const g=e.f[0]===T[i].f?e.f[1]:e.f[1]===T[i].f?e.f[0]:-1;if(g>=0&&!S.has(g)){S.add(g);T.push({f:g,p:T[i].f,e})}}return T.length===n?T:null}
export const joined=(n,H)=>!!tree(n,H,0);
// 箱(閉じた形)から開く: k=0 閉じる → 1 平ら
export function openAt(F,T,k){const M=[];for(const q of T){if(q.p<0){M[q.f]=I();continue}const a=normal(F[q.f]),b=normal(F[q.p]),x=nrm(cross(a,b));M[q.f]=mm(M[q.p],about(q.e.a,x,Math.acos(Math.max(-1,Math.min(1,dot(a,b))))*k))}return M}
// 平らな形から折る: k=1 平ら → 0 組み上がり。面は y=0 の上、外がわが下
export function foldAt(F,T,k){const M=[];for(const q of T){if(q.p<0){M[q.f]=I();continue}const m=mid([q.e.a,q.e.b]),d=nrm(sub(mid(F[q.f]),m)),x=cross(d,[0,1,0]);M[q.f]=mm(M[q.p],about(q.e.a,x,Math.PI/2*(1-k)))}return M}
// ---- 平らな形: 四角 [x,y,w,h] の集まり
export const rects=(F,T)=>{const M=openAt(F,T,1),r=T[0].f,L=F[r],n=normal(L),u=nrm(sub(L[1],L[0])),v=cross(n,u);return F.map((P,i)=>{const q=P.map(p=>at(M[i],p)),X=q.map(p=>dot(p,u)),Y=q.map(p=>dot(p,v)),x=Math.min(...X),y=Math.min(...Y);return[x,y,Math.max(...X)-x,Math.max(...Y)-y]})};
const rd=v=>Math.round(v*1000)/1000+0;
export const canon=R=>{let b=null;for(let s=0;s<8;s++){const Q=R.map(([x,y,w,h])=>{if(s&1)x=-x-w;if(s&2)y=-y-h;return s&4?[y,x,h,w]:[x,y,w,h]}),mx=Math.min(...Q.map(q=>q[0])),my=Math.min(...Q.map(q=>q[1])),k=Q.map(q=>[rd(q[0]-mx),rd(q[1]-my),rd(q[2]),rd(q[3])]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]).map(q=>q.join(',')).join(';');if(b===null||k<b)b=k}return b};
export const parse=s=>s.split(';').map(q=>q.split(',').map(Number));
export const lap=R=>R.some((a,i)=>R.some((b,j)=>j>i&&Math.min(a[0]+a[2],b[0]+b[2])-Math.max(a[0],b[0])>.01&&Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1])>.01));
export const flat=R=>R.map(([x,y,w,h])=>[[x,0,y],[x+w,0,y],[x+w,0,y+h],[x,0,y+h]]);// 外がわ(下)の向き
export const hinges=F=>edges(F).filter(e=>e.f.length===2);
// まん中に近い面を、動かない面にする
export const rootOf=(F,H)=>{let b=0,m=99;for(let i=0;i<F.length;i++){const T=tree(F.length,H,i);if(!T)continue;const D={};let s=0;for(const q of T)s=Math.max(s,D[q.f]=q.p<0?0:D[q.p]+1);const k=s*10-H.filter(e=>e.f.includes(i)).length;if(k<m){m=k;b=i}}return b};
export function folded(R){const F=flat(R),H=hinges(F),T=tree(F.length,H,rootOf(F,H));if(!T)return null;const M=foldAt(F,T,0);return{F,H,T,P:F.map((L,i)=>L.map(p=>at(M[i],p)))}}
// 箱になるか: 折った時、どの辺も ちょうど2つの面が出会う
export function closes(R){const q=folded(R);if(!q)return false;const C=new Set(q.P.map(L=>key(mid(L))));if(C.size!==R.length)return false;const e=edges(q.P);return e.length===12&&e.every(x=>x.f.length===2)}
// 折った時に重なる面
export const clash=R=>{const q=folded(R),c=q.P.map(L=>key(mid(L)));return c.map((k,i)=>i).filter(i=>c.indexOf(c[i])!==c.lastIndexOf(c[i]))};
export const opposite=(R,i)=>{const P=folded(R).P,n=normal(P[i]);return P.findIndex((L,j)=>j!==i&&Math.abs(dot(normal(L),n))>.9)};
// まわりの辺 {f,i,a,b} と、折った時に くっつく相手
export function rim(R){const q=folded(R),E=edges(q.F).filter(e=>e.f.length===1),in3=(e)=>{const f=e.f[0],g=p=>q.P[f][q.F[f].findIndex(z=>z===p)];return ekey(g(e.a),g(e.b))},K=E.map(in3);return E.map((e,i)=>({a:e.a,b:e.b,f:e.f[0],to:K.findIndex((k,j)=>j!==i&&k===K[i])}))}
// 6つの正方形をつないだ形 全部(35)
export function hexes(){let S=new Set(['0,0,1,1']);for(let n=1;n<6;n++){const N=new Set();for(const s of S){const R=parse(s);for(const[x,y]of R)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!R.some(q=>q[0]===x+a&&q[1]===y+b))N.add(canon([...R,[x+a,y+b,1,1]]))}S=N}return[...S].sort()}
export const block=R=>R.some(([x,y])=>[[1,0],[0,1],[1,1]].every(([a,b])=>R.some(q=>q[0]===x+a&&q[1]===y+b)));
// 箱の辺の切り方 全部 → ちがう展開図
export function unfolds(F){const E=edges(F),n=F.length,O=new Map(),go=(i,H)=>{if(H.length===n-1){const T=tree(n,H,0);if(T){const R=rects(F,T),k=canon(R);if(!lap(R)&&!O.has(k))O.set(k,E.filter(e=>!H.includes(e)).map(e=>E.indexOf(e)))}return}if(E.length-i<n-1-H.length)return;go(i+1,[...H,E[i]]);go(i+1,H)};go(0,[]);return O}
// 外がわに1まい付けられる場所(同じ長さの辺どうし)
export function spots(R,w,h){const O=[];for(const[x,y,a,b]of R)for(const[W,Hh]of w===h?[[w,h]]:[[w,h],[h,w]]){if(W===a)O.push([x,y-Hh,W,Hh],[x,y+b,W,Hh]);if(Hh===b)O.push([x-W,y,W,Hh],[x+a,y,W,Hh])}const s=new Set();return O.filter(q=>{const k=q.join();if(s.has(k)||lap([...R,q]))return false;s.add(k);return true})}
// ---- 切り口。面 n・p=d
export function cut(F,n,d,eps=1e-7){const A=[],B=[],S=new Map(),put=p=>S.set(p.map(v=>Math.round(v*1e5)).join(),p);for(const L of F){const a=[],b=[];L.forEach((p,i)=>{const q=L[(i+1)%L.length];let s=dot(n,p)-d,t=dot(n,q)-d;if(Math.abs(s)<eps)s=0;if(Math.abs(t)<eps)t=0;if(s>=0)a.push(p);if(s<=0)b.push(p);if(s===0)put(p);if(s*t<0){const x=add(p,sub(q,p),s/(s-t));a.push(x);b.push(x);put(x)}});const big=(P,g)=>P.length>2&&P.some(p=>g*(dot(n,p)-d)>eps);if(big(a,1))A.push(a);if(big(b,-1))B.push(b)}
 let P=[...S.values()];if(P.length<3||!A.length||!B.length)return null;const c=mid(P),u=nrm(cross(Math.abs(n[1])<.9?[0,1,0]:[1,0,0],n)),v=cross(n,u);P.sort((p,q)=>Math.atan2(dot(sub(p,c),v),dot(sub(p,c),u))-Math.atan2(dot(sub(q,c),v),dot(sub(q,c),u)));
 // まっすぐの上にある点をのぞく
 for(let g=1;g;){g=0;for(let i=0;i<P.length&&P.length>3;i++){const a=P.at(i-1),b=P[i],e=P[(i+1)%P.length];if(len(cross(nrm(sub(b,a)),nrm(sub(e,b))))<1e-3||len(sub(b,a))<1e-4){P.splice(i,1);g=1;break}}}return{A,B,P,n,u,v,c}}
export const NAME={tri3:'正三角形',tri2:'二等辺三角形',tri:'三角形',sq:'正方形',rect:'長方形',rhomb:'ひし形',para:'平行四辺形',trap:'台形',pent:'五角形',hex6:'正六角形',hex:'六角形',circ:'円',ell:'だ円',misc:'ほかの形'};
export const SHAPES=['tri3','tri2','tri','sq','rect','rhomb','para','trap','pent','hex6','hex','circ','ell'];
export function kind(P,tol=.03){const n=P.length,S=P.map((p,i)=>sub(P[(i+1)%n],p)),l=S.map(len),m=Math.max(...l),eq=(a,b)=>Math.abs(a-b)<m*tol,par=(a,b)=>len(cross(nrm(a),nrm(b)))<tol,sqr=(a,b)=>Math.abs(dot(nrm(a),nrm(b)))<tol;
 if(n===3){const e=[eq(l[0],l[1]),eq(l[1],l[2]),eq(l[2],l[0])].filter(Boolean).length;return e>1?'tri3':e?'tri2':'tri'}
 if(n===4){const a=par(S[0],S[2]),b=par(S[1],S[3]);if(a&&b){const r=sqr(S[0],S[1]),e=eq(l[0],l[1]);return r?e?'sq':'rect':e?'rhomb':'para'}return a||b?'trap':'misc'}
 if(n===5)return'pent';if(n===6){const c=mid(P),r=P.map(p=>len(sub(p,c)));return l.every(x=>eq(x,l[0]))&&r.every(x=>eq(x,r[0]))?'hex6':'hex'}return'misc'}
// 使う立体。big=つくる大きさ(メートル)
const U=.2;export const SOLID={cube:{name:'立方体',F:box(U,U,U)},cub:{name:'直方体',F:box(.26,.16,.18)},cyl:{name:'円柱',F:prism(64,.095,.22),r:.095,h:.22},cone:{name:'円すい',F:pyramid(64,.115,.23),r:.115,h:.23},ball:{name:'球',F:ball(.115,40,22),r:.115},pri:{name:'三角柱',F:prism(3,.125,.2,.25)},pyr:{name:'四角すい',F:pyramid(4,.15,.2,.5)}};
export function section(id,n,d,tol){const s=SOLID[id],q=cut(s.F,n,d);if(!q)return null;let k;const y=Math.abs(n[1]),lo=-(s.h||0)/2;if(id==='ball')k='circ';else if(id==='cyl'||id==='cone'){const hi=-lo,Y=q.P.map(p=>p[1]),t0=Math.min(...Y)<lo+1e-4,t1=Math.max(...Y)>hi-1e-4;if(y>.9995)k='circ';else if(id==='cyl')k=y<.02?kind(q.P,tol):!t0&&!t1?'ell':'misc';else k=Math.abs(n[1]*hi-d)<.0015&&t0?kind(q.P,.04):!t0&&!t1?'ell':'misc'}else k=kind(q.P,tol);return{...q,k}}
// 手の近くの「きりのいい面」: かどと、辺のまん中を通る面
const PL={};export function planes(id){if(PL[id])return PL[id];const s=SOLID[id],O=[],K=new Set(),put=(n,d)=>{if(d<-1e-9||Math.abs(d)<1e-9&&(n.find(v=>Math.abs(v)>1e-6)<0)){n=n.map(v=>-v);d=-d}const k=[...n,d*5].map(v=>Math.round(v*400)+0).join();if(!K.has(k)){K.add(k);O.push({n,d})}};if(s.r)return PL[id]=[];const E=edges(s.F),P=[...new Map(E.flatMap(e=>[e.a,e.b]).map(p=>[key(p),p])).values(),...E.map(e=>mid([e.a,e.b]))];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){const c=cross(sub(P[j],P[i]),sub(P[k],P[i]));if(len(c)<1e-6)continue;const n=nrm(c),d=dot(n,P[i]);if(cut(s.F,n,d))put(n,d)}return PL[id]=O}
// 手の面 → 近くの きりのいい面
export function magnet(id,n,d,c=[0,0,0]){const s=SOLID[id];if(s.r){const y=n[1],w=Math.hypot(n[0],n[2]);if(id==='ball')return{n,d};let m=n;if(Math.abs(y)>.985)m=[0,Math.sign(y),0];else if(Math.abs(y)<.14)m=[n[0]/w,0,n[2]/w];const p=c?add(c,n,d-dot(n,c)):n.map(v=>v*d);let e=dot(m,p);if(id==='cone'&&Math.abs(m[1])<.9){const a=m[1]*s.h/2;if(Math.abs(e-a)<.014)e=a}if(id==='cyl'&&m[1]===0&&Math.abs(e)<.01)e=0;return{n:m,d:e}}
 let b=null;for(const q of planes(id)){const g=Math.sign(dot(q.n,n))||1,a=Math.acos(Math.min(1,Math.abs(dot(q.n,n))));if(a>.17)continue;const m=q.n.map(v=>v*g),e=q.d*g,f=Math.abs(dot(m,c)+0-e-(dot(n,c)-d));if(f>.016)continue;const k=a/.17+f/.016;if(!b||k<b.k)b={n:m,d:e,k}}return b||{n,d}}

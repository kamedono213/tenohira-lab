// からくり装置の計算。平らな板の上(x右 y上、メートル)で、きざみ固定なので 同じ置き方なら毎回同じ結果
const hyp=(a,b)=>Math.sqrt(a*a+b*b);
export const BR=.016,DT=1/600,GR=3.4,W2=.68,HT=.8;
const D=Math.PI/180,rot=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*s+y*c]};
// 部品。seg=[x1,y1,x2,y2] は部品の中の場所。st=動かない線 mv=動く体
const arc=(R,n,a0,a1)=>[...Array(n)].map((_,i)=>{const p=k=>a0+(a1-a0)*k/n;return[Math.cos(p(i))*R,Math.sin(p(i))*R,Math.cos(p(i+1))*R,Math.sin(p(i+1))*R]});
export const PART={
 rail:{ja:'長い 坂',st:[[-.14,0,.14,0]],turn:15,w:.28,h:.03},
 rail2:{ja:'みじかい 坂',st:[[-.075,0,.075,0]],turn:15,w:.15,h:.03},
 curve:{ja:'まがる レール',st:arc(.13,9,Math.PI,Math.PI*1.5).map(([a,b,c,d])=>[a+.065,b+.065,c+.065,d+.065]),turn:45,w:.14,h:.14},
 spring:{ja:'ばね',st:[[-.055,0,.055,0]],spr:1.62,turn:15,w:.11,h:.05},
 domino:{ja:'ドミノ',st:[[-.13,0,.13,0]],turn:0,w:.26,h:.11,mv:[-2,-1,0,1,2].map(i=>({k:'h',x:i*.046,y:.006,segs:[[0,.006,0,.098]],m:1.3,I:1.3*.098*.098/3,cy:.049,lim:[-1.36,1.36],stand:.13,grp:1,damp:.4}))},
 seesaw:{ja:'シーソー',turn:0,mir:1,w:.32,h:.12,st:[],mv:[{k:'h',x:0,y:.06,segs:[[-.15,0,.15,0],[-.15,0,-.158,.022],[.15,0,.158,.022]],m:.5,I:.5*.3*.3/12,cy:0,lim:[-.36,.36],q0:.36,damp:.6}],ball:[.1308,.0327]},
 pend:{ja:'ふりこ',turn:0,w:.06,h:.24,st:[],mv:[{k:'h',x:0,y:.11,segs:[[0,-.2,0,-.2]],r:.024,m:1,I:1*.2*.2,cy:-.2,lim:[-1.5,1.5],damp:.05,grp:1}]},
 pulley:{ja:'かっ車',turn:0,mir:1,w:.3,h:.36,st:[[.15,-.15,.15,.075]],mv:[{k:'s',segs:[[-.135,.0,-.075,.0,-1],[-.135,0,-.135,.045,-1],[-.075,0,-.075,.045,-1],[.075,-.115,.138,-.135,1],[.075,-.115,.075,-.075,1]],m:.35,lim:[0,.24],damp:1.2}],ball:[.127,-.109]},
 wheel:{ja:'水車の 歯車',turn:0,w:.15,h:.15,st:[],gear:.05,mv:[{k:'h',x:0,y:0,segs:[0,1,2,3,4,5].map(i=>[Math.cos(i*60*D)*.05,Math.sin(i*60*D)*.05,Math.cos(i*60*D)*.078,Math.sin(i*60*D)*.078]),m:.5,I:.0007,cy:0,damp:1.5}]},
 gear:{ja:'歯車',turn:0,w:.1,h:.1,st:[],gear:.05,mv:[{k:'h',x:0,y:0,segs:[],m:.3,I:.0003,cy:0,damp:.8}]},
 garm:{ja:'うでの 歯車',turn:0,mir:1,w:.1,h:.2,st:[],gear:.05,mv:[{k:'h',x:0,y:0,segs:[[0,-.05,0,-.13]],r:.012,m:.25,I:.0006,cy:-.02,damp:.8,grp:1}]},
 fan:{ja:'せんぷうき',turn:45,w:.1,h:.1,st:[[-.03,-.035,-.03,.035]],wind:[.36,.055,5.2]},
 ball:{ja:'まつ 玉',st:[[-.036,-.0162,0,-.0185],[0,-.0185,.036,-.0162]],turn:0,w:.09,h:.05,ball:[0,.003]},
 goal:{ja:'ゴール',st:[[-.05,.045,-.036,0],[-.036,0,.036,0],[.036,0,.05,.045]],turn:0,w:.1,h:.05}};
export const KIND=Object.keys(PART).filter(k=>k!=='goal');
// parts=[{t,x,y,a(度),f(うら返し)}] start=[x,y] goal=[x,y]
export function world(parts,start,goal){const S=[],M=[],B=[{x:start[0],y:start[1],vx:0,vy:0,w:0,q:0,m:1}],F=[],G=[];const all=[...parts,...(goal?[{t:'goal',x:goal[0],y:goal[1],a:0,fix:1}]:[])];
 all.forEach((p,pi)=>{const d=PART[p.t],a=(p.a||0)*D,f=p.f?-1:1,at=(x,y)=>{const r=rot(x*f,y,a);return[p.x+r[0],p.y+r[1]]};for(const s of d.st){const u=at(s[0],s[1]),v=at(s[2],s[3]);S.push({x1:u[0],y1:u[1],x2:v[0],y2:v[1],r:p.t==='pulley'?.003:.005,spr:d.spr||0,p:pi})}
  if(d.ball){const b=at(...d.ball);B.push({x:b[0],y:b[1],vx:0,vy:0,w:0,q:0,m:1,p:pi})}
  if(d.wind){const u=rot(f,0,a);F.push({x:p.x,y:p.y,ux:u[0],uy:u[1],L:d.wind[0],h:d.wind[1],k:d.wind[2],p:pi})}
  (d.mv||[]).forEach((m,mi)=>{const o={p:pi,mi,k:m.k,q:(m.q0||0)*-f,v:0,lim:m.lim,damp:m.damp,ii:0,r:m.r||.0045,stand:m.stand||0,grp:m.grp||0,g:0,sg:1};if(m.k==='h'){[o.x,o.y]=at(m.x,m.y);o.ii=1/m.I;o.cy=m.cy;o.m=m.m;o.segs=m.segs.map(s=>[s[0]*f,s[1],s[2]*f,s[3]]);if(m.lim)o.lim=m.lim}else{o.x=p.x;o.y=p.y;o.ii=1/m.m;o.segs=m.segs.map(s=>[s[0]*f,s[1],s[2]*f,s[3],s[4]])}o.gear=d.gear||0;M.push(o)})});
 for(const w of[[-W2-.02,-.1,-W2-.02,HT+.02],[W2+.02,-.1,W2+.02,HT+.02],[-W2-.02,HT+.02,W2+.02,HT+.02]])S.push({x1:w[0],y1:w[1],x2:w[2],y2:w[3],r:.005,spr:0,p:-1});
 // かみ合う歯車: 1つの動きに まとめる(となりは逆まわり)
 const gs=M.filter(m=>m.gear);const seen=new Set;for(const g of gs){if(seen.has(g))continue;const L=[g];seen.add(g);g.sg=1;for(let i=0;i<L.length;i++)for(const h of gs)if(!seen.has(h)&&Math.abs(hyp(h.x-L[i].x,h.y-L[i].y)-h.gear-L[i].gear)<.013){seen.add(h);h.sg=-L[i].sg;L.push(h)}const I=L.reduce((a,m)=>a+1/m.ii,0),z={q:0,v:0,ii:1/I,L};for(const m of L){m.net=z;m.ii=z.ii}G.push(z)}
 return{S,M,B,F,G,goal,parts:all,t:0,n:0,win:0,hit:new Set,ev:[]}}
const segP=(m,s)=>{if(m.k==='h'){const c=Math.cos(m.q),z=Math.sin(m.q);return[m.x+s[0]*c-s[1]*z,m.y+s[0]*z+s[1]*c,m.x+s[2]*c-s[3]*z,m.y+s[2]*z+s[3]*c]}const d=m.q*s[4];return[m.x+s[0],m.y+s[1]+d,m.x+s[2],m.y+s[3]+d]};
const near=(px,py,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;let t=l?((px-x1)*dx+(py-y1)*dy)/l:0;t=t<0?0:t>1?1:t;return[x1+dx*t,y1+dy*t]};
// 動く体の、場所 p で向き n の動きやすさ
const jac=(m,px,py,nx,ny,s)=>m.k==='h'?(-(py-m.y)*nx+(px-m.x)*ny)*m.sg:ny*s[4];
const vel=m=>m.net?m.net.v:m.v,push=(m,j)=>{if(m.net)m.net.v+=j;else m.v+=j};
export function step(w){const{S,M,B,F,G}=w,C=[];w.n++;w.t=w.n*DT;
 for(const b of B){if(b.out)continue;b.vy-=GR*DT;for(const f of F){const dx=b.x-f.x,dy=b.y-f.y,u=dx*f.ux+dy*f.uy,h=-dx*f.uy+dy*f.ux;if(u>-.02&&u<f.L&&Math.abs(h)<f.h){const k=f.k*(1-.6*u/f.L)*DT;b.vx+=f.ux*k;b.vy+=f.uy*k;w.hit.add(f.p)}}}
 for(const m of M){if(m.k==='h'){let g=0;if(m.cy){const cx=-Math.sin(m.q)*m.cy;g=-m.m*GR*cx}if(m.stand&&Math.abs(m.q)<m.stand)g=-Math.sign(m.q)*Math.min(.02,Math.abs(m.q)*.6)-m.v*.002;if(m.net)m.net.v+=g*m.sg*m.ii*DT;else m.v+=g*m.ii*DT}else m.v+=.3*GR*m.ii*DT;const k=1-m.damp*DT;if(m.net)m.net.v*=k;else m.v*=k}
 const addB=(b,i,cx,cy,r,o)=>{const dx=b.x-cx,dy=b.y-cy,d=hyp(dx,dy),pen=BR+r-d;if(pen<-.0004||d<1e-9)return;const nx=dx/d,ny=dy/d;C.push({b,nx,ny,pen,px:cx+nx*r,py:cy+ny*r,jn:0,jt:0,...o})};
 for(const b of B){if(b.out)continue;for(const s of S){if(Math.min(s.x1,s.x2)-b.x>.03||b.x-Math.max(s.x1,s.x2)>.03||Math.min(s.y1,s.y2)-b.y>.03||b.y-Math.max(s.y1,s.y2)>.03)continue;const c=near(b.x,b.y,s.x1,s.y1,s.x2,s.y2);addB(b,0,c[0],c[1],s.r,{spr:s.spr,p:s.p})}
  for(const m of M){if(Math.abs(m.x-b.x)>.26||Math.abs(m.y-b.y)>.42)continue;for(const s of m.segs){const e=segP(m,s),c=near(b.x,b.y,...e);addB(b,0,c[0],c[1],m.r,{m,s,p:m.p})}}}
 for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(a.out||b.out)continue;const dx=a.x-b.x,dy=a.y-b.y,d=hyp(dx,dy);if(d<BR*2&&d>1e-9)C.push({b:a,c:b,nx:dx/d,ny:dy/d,pen:BR*2-d,px:(a.x+b.x)/2,py:(a.y+b.y)/2,jn:0,jt:0,p:-1})}
 // ドミノ・ふりこ・うで どうし
 for(let i=0;i<M.length;i++){const a=M[i];if(!a.grp)continue;for(let j=i+1;j<M.length;j++){const b=M[j];if(!b.grp||hyp(a.x-b.x,a.y-b.y)>.4)continue;for(const s of a.segs)for(const u of b.segs){const e=segP(a,s),f=segP(b,u);let best=null;const tr=(p,q,sg)=>{const d=hyp(p[0]-q[0],p[1]-q[1]);if(!best||d<best.d)best={d,p,q,sg}};for(const k of[0,2]){const p=[e[k],e[k+1]];tr(p,near(...p,...f))}for(const k of[0,2]){const q=[f[k],f[k+1]];tr(near(...q,...e),q)}const pen=a.r+b.r-best.d;if(pen>-.0003&&best.d>1e-9){const nx=(best.p[0]-best.q[0])/best.d,ny=(best.p[1]-best.q[1])/best.d;C.push({ma:a,sa:s,m:b,s:u,nx,ny,pen,px:(best.p[0]+best.q[0])/2,py:(best.p[1]+best.q[1])/2,jn:0,jt:0,p:b.p,p2:a.p})}}}}
 for(const c of C){c.Jm=c.m?jac(c.m,c.px,c.py,c.nx,c.ny,c.s):0;c.Ja=c.ma?jac(c.ma,c.px,c.py,c.nx,c.ny,c.sa):0;c.k=(c.b?1:0)+(c.c?1:0)+(c.m?c.Jm*c.Jm*c.m.ii:0)+(c.ma?c.Ja*c.Ja*c.ma.ii:0);const v=rv(c);c.v0=v;const e=c.m||c.ma?.12:c.c?.8:.28;c.tg=c.spr&&v<-.06?c.spr:v<-.22?-e*v:0;if(c.spr&&v<-.06){w.ev.push(['spring',c.p])}else if(v<-.18&&w.ev.length<40)w.ev.push(['hit',c.p,-v]);if(c.p>=0&&c.pen>-.0002)w.hit.add(c.p);if(c.p2>=0)w.hit.add(c.p2);if(c.b&&!c.c){c.tx=-c.ny;c.ty=c.nx;c.Jt=c.m?jac(c.m,c.px,c.py,c.tx,c.ty,c.s):0;c.kt=1+2.5+(c.m?c.Jt*c.Jt*c.m.ii:0)}}
 for(let it=0;it<10;it++)for(const c of C){if(c.k<1e-9)continue;const v=rv(c);let j=(c.tg-v+(c.pen<0?-c.pen/DT*-1:0))/c.k;const o=c.jn;c.jn=Math.max(0,o+j);j=c.jn-o;ap(c,j);if(c.kt){const vt=(c.b.vx*c.tx+c.b.vy*c.ty)-c.b.w*BR-(c.m?c.Jt*vel(c.m):0);let k=-vt/c.kt;const z=.5*c.jn,q=c.jt;c.jt=Math.max(-z,Math.min(z,q+k));k=c.jt-q;c.b.vx+=c.tx*k;c.b.vy+=c.ty*k;c.b.w-=k*2.5/BR;if(c.m)push(c.m,-c.Jt*k*c.m.ii)}}
 for(const b of B){if(b.out)continue;b.w*=1-.12*DT;b.x+=b.vx*DT;b.y+=b.vy*DT;b.q+=b.w*DT;if(b.y<-.03||Math.abs(b.x)>W2+.06)b.out=1}
 for(const z of G){z.q+=z.v*DT;for(const m of z.L){m.q=z.q*m.sg;m.v=z.v*m.sg}}
 for(const m of M){if(!m.net)m.q+=m.v*DT;if(m.lim){if(m.q<m.lim[0]){m.q=m.lim[0];if(m.v<0)m.v*=-.1}if(m.q>m.lim[1]){m.q=m.lim[1];if(m.v>0)m.v*=-.1}}}
 for(const c of C)if(c.pen>.0003){const d=(c.pen-.0003)*.25/c.k;if(c.b){c.b.x+=c.nx*d;c.b.y+=c.ny*d}if(c.c){c.c.x-=c.nx*d;c.c.y-=c.ny*d}if(c.m&&!c.m.net)c.m.q-=c.Jm*d*c.m.ii;if(c.ma&&!c.ma.net)c.ma.q+=c.Ja*d*c.ma.ii}
 if(w.goal&&!w.win)for(const b of B)if(!b.out&&Math.abs(b.x-w.goal[0])<.034&&b.y-w.goal[1]<.026&&b.y>w.goal[1])w.win=w.t}
const rv=c=>(c.b?c.b.vx*c.nx+c.b.vy*c.ny:c.Ja*vel(c.ma))-(c.c?c.c.vx*c.nx+c.c.vy*c.ny:0)-(c.m?c.Jm*vel(c.m):0);
const ap=(c,j)=>{if(c.b){c.b.vx+=c.nx*j;c.b.vy+=c.ny*j}if(c.c){c.c.vx-=c.nx*j;c.c.vy-=c.ny*j}if(c.m)push(c.m,-c.Jm*j*c.m.ii);if(c.ma)push(c.ma,c.Ja*j*c.ma.ii)};
// 置いた時の形(重なりを見る用)。[x1,y1,x2,y2,太さ]
const SH={};export function shape(p){const d=PART[p.t],a=(p.a||0)*D,f=p.f?-1:1,at=(x,y)=>{const r=rot(x*f,y,a);return[p.x+r[0],p.y+r[1]]};const L=SH[p.t]??=[...d.st.map(s=>[...s,.005]),...(d.mv||[]).flatMap(m=>m.segs.map(s=>{if(m.k==='s')return[s[0],s[1],s[2],s[3],.004];const c=Math.cos(-(m.q0||0)),z=Math.sin(-(m.q0||0));return[m.x+s[0]*c-s[1]*z,m.y+s[0]*z+s[1]*c,m.x+s[2]*c-s[3]*z,m.y+s[2]*z+s[3]*c,m.r||.0045]})),...(d.gear?[[0,0,0,0,p.t==='wheel'?.05:.049,1]]:[]),...(d.ball?[[...d.ball,...d.ball,BR]]:[]),...(p.t==='pend'?[[0,-.09,0,.11,.004]]:[]),...(p.t==='seesaw'?[[0,0,0,.05,.012]]:[]),...(p.t==='fan'?[[-.01,0,-.01,0,.035]]:[])];return L.map(s=>[...at(s[0],s[1]),...at(s[2],s[3]),s[4],s[5]||0])}
const sd=(a,b)=>{const P=[a[0],a[1],a[2],a[3]],Q=[b[0],b[1],b[2],b[3]];const cr=(x1,y1,x2,y2,x,y)=>(x2-x1)*(y-y1)-(y2-y1)*(x-x1);const s1=cr(...P,Q[0],Q[1]),s2=cr(...P,Q[2],Q[3]),s3=cr(...Q,P[0],P[1]),s4=cr(...Q,P[2],P[3]);if(s1*s2<0&&s3*s4<0)return 0;let m=9;for(const k of[0,2]){let c=near(P[k],P[k+1],...Q);m=Math.min(m,hyp(P[k]-c[0],P[k+1]-c[1]));c=near(Q[k],Q[k+1],...P);m=Math.min(m,hyp(Q[k]-c[0],Q[k+1]-c[1]))}return m};
export const touch=(p,q)=>{if(hyp(p.x-q.x,p.y-q.y)>.45)return false;const g=PART[p.t].gear&&PART[q.t].gear,A=shape(p),B=shape(q);return A.some(a=>B.some(b=>!(g&&a[5]!==b[5])/* はねと歯車は 前後に ずれている */&&sd(a,b)<a[4]+b[4]+(g?-.004:.0015)))};
export const inside=p=>Math.abs(p.x)<=(p.t==='domino'?.46:.65)&&p.y>=.03&&p.y<=.77&&shape(p).every(s=>Math.max(Math.abs(s[0]),Math.abs(s[2]))<W2+.001&&Math.min(s[1],s[3])>.0&&Math.max(s[1],s[3])<HT+.02);
// そこに置けるか
export const free=(p,others,start,goal)=>inside(p)&&!others.some(q=>q!==p&&touch(p,q))&&!(goal&&touch(p,{t:'goal',x:goal[0],y:goal[1],a:0}))&&!shape(p).some(s=>sd(s,[...start,...start])<s[4]+BR+.002);
export const GD=.02,snap=v=>Math.round(v/GD)*GD,CL=v=>+v.toFixed(3);
// もう動かない?
export const still=w=>w.B.every(b=>b.out||hyp(b.vx,b.vy)<.012)&&w.M.every(m=>Math.abs(m.v)<.05);
export function run(parts,start,goal,T=9){const w=world(parts,start,goal);let q=0,best=9;const N=T/DT;for(let i=0;i<N;i++){step(w);if(w.win)break;if(i%30===0){for(const b of w.B)if(!b.out)best=Math.min(best,hyp(b.x-goal[0],b.y-goal[1]));q=still(w)?q+1:0;if(q>14||w.B.every(b=>b.out)&&w.M.every(m=>Math.abs(m.v)<.05))break}}w.best=w.win?0:best;return w}

// ---- お題と記録
import{KQ}from'./karaq.js';import{S,save}from'./state.js';
export{KQ};
export const PLAY=[{id:'a',name:'転がる・はずむ'},{id:'b',name:'たおす・ぶつける'},{id:'c',name:'てこ・かっ車・歯車'},{id:'free',name:'自由に 作る'}];
export const NQ=Object.values(KQ).reduce((a,l)=>a+l.length,0);
const O=(t,x,y,a,f)=>({t,x,y,a,f});
export const quest=(id,i)=>{const q=KQ[id][i],P=q.p.map(p=>O(...p));return{id:id+'-'+i,s:q.s,g:q.g,P,fix:P.filter((_,k)=>!q.m.includes(k)),ans:q.m.map(k=>P[k]),tray:[...q.m.map(k=>({t:P[k].t,f:P[k].f})),...q.d.map(t=>({t,f:0}))].sort((a,b)=>KIND.indexOf(a.t)-KIND.indexOf(b.t))}};
export const kara={done:id=>S.kara.done[id]||[0,0,0],n:()=>Object.keys(S.kara.solved).length,
 session:(id,L)=>KQ[id+L].map((_,i)=>quest(id+L,i)).sort((a,b)=>(S.kara.again[b.id]?1:0)-(S.kara.again[a.id]?1:0)),
 solve(q,hint){S.kara.solved[q.id]=Math.max(S.kara.solved[q.id]||0,hint?1:2);if(hint)S.kara.again[q.id]=1;else delete S.kara.again[q.id];for(const p of q.P)S.kara.used[p.t]=1;save()},
 finish(id,L,miss){const d=[...kara.done(id)];d[L-1]=Math.max(d[L-1],miss?1:2);S.kara.done[id]=d;save()},
 slot:L=>S.kara.slot[L]||null,
 keep(L,o){const p=S.kara.slot[L]||{};S.kara.slot[L]={n:p.n||'',win:p.win||0,...o};save()}};
export const NAMES=[['ゴロゴロ','ピョンピョン','パタパタ','ぐるぐる','ドキドキ','ひみつの','スーパー','のんびり'],['マシン','コースター','工場','大作戦','タワー','たんけん','ロケット','はつめい']];
// 自由の はじめの板
export const START=()=>({s:[-.5,.7],g:[.44,.06],p:[['rail',-.42,.56,-15,0]]});
export const MAXP=26;

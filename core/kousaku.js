// 電気工作の 計算: ブレッドボードの つながり・本当の 回路の 計算・はんだの 熱・マイコンの 命令
let RND=Math.random;export const setRnd=f=>RND=f;export const mix=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=RND()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}return b};
// ---- 穴。よこ17、たて14: 0=赤いレール 1=青いレール 2〜6=上の5つ 7〜11=下の5つ 12=赤 13=青
export const COL=17,ROW=14,RY=[0,1,2.7,3.7,4.7,5.7,6.7,8.5,9.5,10.5,11.5,12.5,14.2,15.2],MID=7.6;
export const netOf=(r,c)=>r===0||r===12?'P':r===1||r===13?'N':(r<7?'u':'d')+c;
// 部品。f=足の 場所(まわす前の たて,よこ) t=足の名前
export const PART={R:{nm:'抵抗',f:[[0,0],[0,4]]},LED:{nm:'LED',f:[[0,0],[0,1]],t:['＋','−']},SW:{nm:'ボタン',f:[[0,0],[1,0],[0,2],[1,2]]},BZ:{nm:'ブザー',f:[[0,0],[0,3]],t:['＋','−']},C:{nm:'コンデンサー',f:[[0,0],[0,1]],t:['＋','−']},TR:{nm:'トランジスター',f:[[0,0],[0,1],[0,2]],t:['E','C','B']},CDS:{nm:'光センサー',f:[[0,0],[0,2]]},MO:{nm:'モーター',f:[[0,0],[0,2]]},MEL:{nm:'メロディIC',f:[[0,0],[0,1],[0,2]],t:['音','＋','−']},PZ:{nm:'スピーカー',f:[[0,0],[0,2]]}};
export const rotF=(k,q)=>PART[k].f.map(([r,c])=>q===0?[r,c]:q===1?[c,-r]:q===2?[-r,-c]:[-c,r]);
export const legs=(k,r,c,q)=>rotF(k,q).map(a=>[r+a[0],c+a[1]]),under=(p,r,c)=>{if(!p.at)return false;const h=legs(p.k,...p.at),a=h.map(x=>x[0]),b=h.map(x=>x[1]);return r>=Math.min(...a)&&r<=Math.max(...a)&&c>=Math.min(...b)&&c<=Math.max(...b)},inB=h=>h.every(([r,c])=>r>=0&&r<ROW&&c>=0&&c<COL);
// 抵抗の 色: 2けた+0の数+金(±5%)
export const CC=['黒','茶','赤','橙','黄','緑','青','紫','灰','白'],CH=[0x1a1a1e,0x7a4420,0xe03028,0xf08a20,0xf2d23a,0x2a9a4a,0x2a5ad8,0x8a4ac0,0x8a8e96,0xf4f4f0],bands=v=>{let e=0,x=v;while(x>=100){x/=10;e++}x=Math.round(x);return[x/10|0,x%10,e]},ohm=v=>v>=1000?`${v/1000}kΩ`:`${v}Ω`,far=v=>`${Math.round(v*1e6)}µF`;
// 光センサー(GL5528: 10ルクスで 8〜20kΩ、まっくらで 1MΩ以上)
export const cds=lux=>Math.min(1e6,14e3*Math.pow(Math.max(.05,lux)/10,-.65));export const BRIGHT=500,DARK=.3;
// ---- 回路の 計算(節点法。曲がった 部品は 何回も 近づける)
const VT=.02585,NL=.06,IL=.02/Math.exp(2/NL),IT=2e-3/Math.exp(.65/VT),lim=(v,o,n,is)=>{const c=n*Math.log(n/(1.414*is));if(v>c&&Math.abs(v-o)>2*n)return o>0?(1+(v-o)/n>0?o+n*Math.log(1+(v-o)/n):c):n*Math.log(Math.max(v/n,1.0001));return v};
export class Sim{constructor(L,o={}){this.V=o.V??3;this.ri=o.ri??.4;this.on=o.on??true;this.L=L.map(p=>({...p,s:p.s||{}}));this.ix={N:-1};let m=0;const g=n=>this.ix[n]??=m++;g('P');for(const p of this.L)p.x=p.n.map(g);this.m=m;this.v=new Float64Array(m);this.t=0;this.hot=0}
 at(i){return i<0?0:this.v[i]}volt(n){return this.ix[n]===undefined?null:this.at(this.ix[n])}
 step(dt){const m=this.m,L=this.L;let A,b;const G=(a,c,g)=>{if(a>=0)A[a][a]+=g;if(c>=0)A[c][c]+=g;if(a>=0&&c>=0){A[a][c]-=g;A[c][a]-=g}},I=(a,c,i)=>{if(a>=0)b[a]-=i;if(c>=0)b[c]+=i},GM=(a,c,p,q,g)=>{/* a→c に g*(Vp-Vq) */for(const[r,s]of[[a,1],[c,-1]])if(r>=0){if(p>=0)A[r][p]+=s*g;if(q>=0)A[r][q]-=s*g}};
  let mv=0;const D=(p,k,a,c,n,is)=>{const v0=this.at(a)-this.at(c);let v=lim(v0,p.s[k]??0,n,is);if(Math.abs(v-v0)>1e-4)mv=1;p.s[k]=v;const e=v<-20*n?0:Math.exp(v/n);return[is*(e-1),is*e/n+1e-12,v]};
  for(let it=0;it<200;it++){mv=0;A=[...Array(m)].map(()=>new Float64Array(m));b=new Float64Array(m);for(let i=0;i<m;i++)A[i][i]+=1e-9;
   if(this.on){A[0][0]+=1/this.ri;b[0]+=this.V/this.ri}
   for(const p of L){const x=p.x;if(p.dead){if(p.k!=='SW')continue}
    if(p.k==='R'||p.k==='W')G(x[0],x[1],1/Math.max(.02,p.v||.02));else if(p.k==='MO')G(x[0],x[1],1/45);else if(p.k==='PZ')G(x[0],x[1],1e-6);else if(p.k==='CDS')G(x[0],x[1],1/cds(p.lux??BRIGHT));
    else if(p.k==='SW'){G(x[0],x[1],50);G(x[2],x[3],50);if(p.on)G(x[0],x[2],50)}
    else if(p.k==='BZ'){const v=this.at(x[0])-this.at(x[1]);if((v>0)!==!!p.s.f){p.s.f=v>0;mv=1}G(x[0],x[1],p.s.f?1/200:1e-7)}
    else if(p.k==='LED'){const[i,g,v]=D(p,'d',x[0],x[1],NL,IL);G(x[0],x[1],g);I(x[0],x[1],i-g*v)}
    else if(p.k==='C'){const g=p.v/dt,o=p.s.q??0;G(x[0],x[1],g);I(x[0],x[1],-g*o)}
    else if(p.k==='MEL')G(x[1],x[2],1/1e4),G(x[0],x[2],1e-4);
    else if(p.k==='TR'){const[e,c,bb]=x,F=p.v||200,[i1,g1,v1]=D(p,'be',bb,e,VT,IT),[i2,g2,v2]=D(p,'bc',bb,c,VT,IT);/* ベース→エミッタ、ベース→コレクタ、コレクタ→エミッタ */G(bb,e,g1/F);I(bb,e,(i1-g1*v1)/F);G(bb,c,g2/5);I(bb,c,(i2-g2*v2)/5);GM(c,e,bb,e,g1);GM(c,e,bb,c,-g2);I(c,e,i1-g1*v1-(i2-g2*v2))}}
   for(let i=0;i<m;i++){let q=i;for(let j=i+1;j<m;j++)if(Math.abs(A[j][i])>Math.abs(A[q][i]))q=j;if(q!==i){[A[i],A[q]]=[A[q],A[i]];[b[i],b[q]]=[b[q],b[i]]}const d=A[i][i];for(let j=i+1;j<m;j++){const f=A[j][i]/d;if(!f)continue;for(let k=i;k<m;k++)A[j][k]-=f*A[i][k];b[j]-=f*b[i]}}
   for(let i=m-1;i>=0;i--){let s=b[i];for(let k=i+1;k<m;k++)s-=A[i][k]*b[k];b[i]=s/A[i][i]}
   let e=0;for(let i=0;i<m;i++)e=Math.max(e,Math.abs(b[i]-this.v[i]));this.v=b;if(e<1e-5&&!mv){this.it=it;break}}
  this.t+=dt;for(const p of L){const x=p.x,V=(a,c)=>this.at(x[a])-this.at(x[c]);p.i=p.dead&&p.k!=='SW'?0:p.k==='R'||p.k==='W'?V(0,1)/Math.max(.02,p.v||.02):p.k==='MO'?V(0,1)/45:p.k==='CDS'?V(0,1)/cds(p.lux??BRIGHT):p.k==='SW'?(p.on?V(0,2)*50:0):p.k==='LED'?IL*(Math.exp(Math.min(60,V(0,1)/NL))-1):p.k==='BZ'?Math.max(0,V(0,1)/200):p.k==='C'?(V(0,1)-(p.s.q??0))*p.v/dt:0;
   if(p.k==='C')p.s.q=V(0,1);if(p.k==='TR'){const q=v=>IT*(Math.exp(Math.min(40,v/VT))-1),a=q(V(2,0)),c=q(V(2,1));p.i=a-c-c/5;p.ib=a/(p.v||200)+c/5}if(p.k==='MEL'){p.i=V(1,2)/1e4;p.pw=V(1,2)}
   if(p.dead)continue;/* こわれる: LED 30mA・トランジスター 150mA・小さい抵抗 1/4W・コンデンサーの逆 */const over=p.k==='LED'?p.i>.03:p.k==='TR'?p.i>.15||p.ib>.05:p.k==='R'?p.i*p.i*p.v>.25:p.k==='C'?V(0,1)<-1&&p.v>5e-5:0;p.s.h=over?(p.s.h||0)+dt:0;if(p.s.h>.25)p.why=p.k}
  const ib=this.on?(this.V-this.v[0])/this.ri:0;this.ib=ib;this.hot=ib>1?this.hot+dt:0;return this}
 run(sec,dt=.05,f){for(let t=0;t<sec-1e-9;t+=dt){f?.(t,this);this.step(dt)}return this}
 get broken(){return this.L.find(p=>p.why)?.why||(this.hot>.25?'BAT':'')}}
// 部品 P=[{k,v,at:[r,c,q]}] と 線 W=[[r,c,r,c]] → 計算の 材料。穴に 差してない 部品は のぞく
export const net=(P,W)=>[...P.map((p,i)=>p.at?{k:p.k,v:p.v,i,dead:p.dead,n:legs(p.k,...p.at).map(h=>netOf(...h))}:null).filter(Boolean),...W.map((w,i)=>({k:'W',v:w.bad?1e9:.02,w:i,n:[netOf(w[0],w[1]),netOf(w[2],w[3])]}))];
const of=(s,k)=>s.L.filter(p=>p.k===k),lit=p=>p.i>=.004&&p.i<=.021,off=p=>p.i<1e-4;
// お題の 点検。mk(set)=その 場面で 落ちついた 回路
const good=(mk,...S)=>S.every(s=>!mk(s).broken),press=(...a)=>s=>of(s,'SW').forEach((p,i)=>p.on=!!a[i]),lux=v=>s=>of(s,'CDS').forEach(p=>p.lux=v);
const L=(v='赤')=>({k:'LED',c:v}),R=v=>({k:'R',v}),SW=()=>({k:'SW'}),TR=()=>({k:'TR',v:200});
export const maker=(P,W,o)=>(set,sec=.6)=>{const s=new Sim(net(P,W),o);set?.(s);return s.run(sec)};
const all=(s,k,n)=>{const a=of(s,k);return a.length>=n&&a};
const one=n=>mk=>{const s=mk(),a=all(s,'LED',n);return!!a&&!s.broken&&a.every(lit)};
// ans=お手本の 差し方 [たて,よこ,向き]
export const BREAD=[[
 {id:'b11',pic:1,t:'LEDを 光らせよう',V:3,p:[R(100),L()],ans:[[4,3,0],[3,7,0]],w:[[0,3,3,3],[5,8,1,8]],h:'長い 足が ＋',test:one(1)},
 {id:'b12',t:'ボタンで 光る',V:3,p:[SW(),R(100),L('緑')],ans:[[6,3,0],[4,5,0],[3,9,0]],w:[[0,3,3,3],[5,10,1,10]],h:'おしている 間だけ',use:'SW',test:mk=>good(mk,press(0),press(1))&&of(mk(press(0)),'LED').some(off)&&of(mk(press(1)),'LED').some(lit)},
 {id:'b13',t:'ボタンで 鳴る ブザー',V:3,p:[SW(),{k:'BZ'}],ans:[[6,4,0],[4,6,0]],w:[[0,4,3,4],[5,9,1,9]],h:'ブザーにも ＋と −',use:'SW',test:mk=>good(mk,press(0),press(1))&&of(mk(press(0)),'BZ').some(off)&&of(mk(press(1)),'BZ').some(p=>p.i>.002)}],[
 {id:'b21',t:'ちょうどいい 抵抗は？',V:3,hide:1,p:mixR([10,100,10000]).concat(L()),need:[1,3],ans:[null,[4,3,0],null,[3,7,0]],w:[[0,3,3,3],[5,8,1,8]],h:'100Ωは 茶・黒・茶',test:one(1)},
 {id:'b22',t:'電源が 5Vに なった',V:5,hide:1,p:mixR([47,330,33000]).concat(L('黄')),need:[1,3],ans:[null,[4,3,0],null,[3,7,0]],w:[[0,3,3,3],[5,8,1,8]],h:'330Ωは 橙・橙・茶',test:one(1)},
 {id:'b23',t:'2つ いっしょに 光らせる',V:3,p:[R(100),R(100),L(),L('緑')],ans:[[4,2,0],[4,9,0],[3,6,0],[3,13,0]],w:[[0,2,3,2],[5,7,1,7],[0,9,3,9],[5,14,1,14]],h:'LED 1つに 抵抗 1つ',test:one(2)}],[
 {id:'b31',t:'2つを 1れつに つなぐ',V:5,p:[R(100),R(10000),L(),L('黄')],hide:1,need:[0,2,3],ans:[[4,3,0],null,[3,7,0],[4,8,0]],w:[[0,3,3,3],[5,9,1,9]],h:'同じ 電気が 2つを 通る',test:mk=>{const s=mk(),a=all(s,'LED',2);return!!a&&!s.broken&&a.every(lit)&&s.ib<.021}},
 {id:'b32',t:'せんぷうきと ランプ',V:3,p:[SW(),{k:'MO'},R(100),L('緑')],ans:[[6,2,0],[4,4,0],[8,4,0],[9,8,0]],w:[[0,2,3,2],[3,6,1,6],[10,9,13,9]],h:'ボタン 1つで 両方',use:'SW',test:mk=>{const a=mk(press(0)),b=mk(press(1));return!a.broken&&!b.broken&&of(a,'MO').some(off)&&of(a,'LED').some(off)&&of(b,'MO').some(p=>Math.abs(p.i)>.04)&&of(b,'LED').some(lit)}},
 {id:'b33',t:'両方 おすと 光る',V:3,p:[SW(),SW(),R(100),L()],ans:[[6,2,0],[6,6,0],[4,8,0],[3,12,0]],w:[[0,2,3,2],[3,4,3,6],[5,13,1,13]],h:'ボタン 1つだけでは つかない',use:'SW2',test:mk=>[[0,0],[1,0],[0,1],[1,1]].every(([a,b])=>{const s=mk(press(a,b)),l=of(s,'LED')[0];return l&&!s.broken&&(a&&b?lit(l):off(l))})}]];
export const YAKU=[[
 {id:'y11',t:'はなしても しばらく 光る',V:3,p:[SW(),{k:'C',v:1e-3},R(1000),L()],ans:[[6,3,0],[3,5,0],[4,5,0],[3,9,0]],w:[[0,3,3,3],[5,6,1,6],[5,10,1,10]],h:'コンデンサーは 電気を ためる',use:'SW',test:mk=>{const s=mk(press(1),2);if(s.broken)return false;const l=of(s,'LED')[0];if(!l||l.i<5e-4)return false;press(0)(s);s.run(.4);if(l.i<3e-4)return false;s.run(9);return l.i<1e-4&&!s.broken}},
 {id:'y12',pic:1,t:'小さい 電気で モーターを 回す',V:3,p:[SW(),R(1000),TR(),{k:'MO'}],ans:[[6,2,0],[4,4,0],[3,6,0],[2,7,0]],w:[[0,2,3,2],[0,9,3,9],[5,6,1,6]],h:'ボタンの 電気は ベース Bへ',use:'SW',test:mk=>{const a=mk(press(0)),b=mk(press(1)),q=of(b,'SW')[0];if(a.broken||b.broken||!q)return false;const m=of(b,'MO')[0],n=of(a,'MO')[0];if(!m||Math.abs(m.i)<.04||!off({i:Math.abs(n.i)}))return false;return Math.abs(q.i)<.01||'ボタンに 電気が 流れすぎ。トランジスターを 使おう'}}],[
 {id:'y21',t:'明るいと 光る',V:3,p:[{k:'CDS'},R(100),L('緑')],ans:[[4,3,0],[3,5,0],[4,9,0]],w:[[0,3,3,3],[5,10,1,10]],h:'光センサーは 明るいと 電気を 通す',use:'CDS',test:mk=>{const a=mk(lux(BRIGHT)),b=mk(lux(DARK)),l=of(a,'LED')[0];return!!l&&!a.broken&&!b.broken&&l.i>5e-4&&of(b,'LED')[0].i<5e-5}},
 {id:'y22',t:'暗くなると つく ライト',V:3,p:[R(22000),{k:'CDS'},TR(),R(100),L('黄')],ans:[[4,4,0],[3,8,0],[2,6,0],[5,3,0],[4,1,0]],pic:1,w:[],h:'明るいと 電気は センサーへ',use:'CDS',test:mk=>{const a=mk(lux(BRIGHT)),b=mk(lux(DARK)),l=of(b,'LED')[0];return!!l&&!a.broken&&!b.broken&&l.i>=.004&&l.i<.021&&of(a,'LED')[0].i<5e-5}}],[
 {id:'y31',pic:1,t:'あけると 鳴る 箱',V:3,p:[{k:'CDS'},R(22000),TR(),{k:'MEL'},{k:'PZ'}],ans:[],w:[],h:'明るくなると トランジスターが 開く',use:'CDS',test:mk=>{const ok=s=>{const m=of(s,'MEL')[0],z=of(s,'PZ')[0];if(!m||!z)return 0;const g=new Set([m.n[0]+'|'+m.n[2],m.n[2]+'|'+m.n[0]]);return m.pw>1.5&&g.has(z.n.join('|'))},a=mk(lux(BRIGHT)),b=mk(lux(DARK));return!a.broken&&!b.broken&&!!ok(a)&&!ok(b)}},
 {id:'y32',pic:1,t:'かわりばんこに 光る',V:3,p:[TR(),{k:'TR',v:190},R(100),R(100),L(),L('緑'),R(47000),R(47000),{k:'C',v:1e-5},{k:'C',v:1e-5}],fix:[0,1,2,3,4,5],ans:[],w:[],h:'コンデンサーの ＋は LEDの がわ',test:mk=>{const s=mk(null,.1);if(s.broken||of(s,'TR').length<2||of(s,'C').length<2)return false;const l=of(s,'LED'),n=[0,0],o=[0,0];s.run(7,.02,()=>l.forEach((p,i)=>{const v=p.i>.003?1:p.i<5e-4?0:o[i];if(v!==o[i]){n[i]++;o[i]=v}}));return!s.broken&&n[0]>5&&n[1]>5}}]];
function mixR(a){return a.map(R)}
// お手本(部品の 多い 物)
{const s=(id,ans,w,fw=0)=>{const t=[...YAKU.flat()].find(t=>t.id===id);t.ans=ans;t.w=w;t.fw=fw};
 // + → R22k(3-7) → B=列7。Tr E5 C6 B7。CdS 7-9 → −。+ → R100(9-13) → LED 13→14 → C(線で 6へ)
 s('y22',[[4,3,0],[5,7,0],[3,5,0],[9,1,0],[10,5,0]],[[0,3,3,3],[4,9,1,9],[2,5,1,5],[12,1,10,1],[9,6,5,6]]);
 // + → CdS(3-5)=B。R22k 5→9 → −。Tr E3? B=5: E3 C4 B5 なので CdS は 5-7
 s('y31',[[4,5,0],[8,5,0],[3,3,0],[3,9,0],[4,9,0]],[[0,7,3,7],[6,5,7,5],[11,9,13,9],[4,3,1,3],[0,10,5,10],[5,4,5,11]]);
 // 非安定: Q1 E2 C3 B4 / Q2 E10 C11 B12。LED1: + → R(下 0-4) → LED(4→5) → C1(線)。
 s('y32',[[3,2,0],[3,10,0],[8,0,0],[8,8,0],[9,4,0],[9,12,0],[2,4,0],[2,12,0],[5,5,0],[5,13,0]],[[12,0,9,0],[12,8,9,8],[10,5,6,3],[10,13,6,11],[4,2,1,2],[4,10,1,10],[0,8,3,8],[0,16,3,16],[4,3,4,5],[4,6,4,12],[4,11,4,13],[4,14,5,4]],8)}
export const TASKS=[...BREAD.flat(),...YAKU.flat()],TASK=Object.fromEntries(TASKS.map(t=>[t.id,t]));
export const judge=(t,P,W)=>{const mk=maker(P,W,{V:t.V});let r;try{r=t.test(mk)}catch(e){return{ok:false,err:e}}return r===true?{ok:true}:{ok:false,say:typeof r==='string'?r:''}};
export const sample=t=>({P:t.p.map((p,i)=>({...p,at:t.ans[i]||null})),W:t.w});
export const listOf=t=>{const o=[t.V===5?'USBの 5V電源':'単3電池 2本(3V)'],m={};(t.need?t.need.map(i=>t.p[i]):t.p).forEach(p=>{const s=p.k==='R'?`抵抗 ${ohm(p.v)}（${bands(p.v).map(b=>CC[b]).join('・')}・金）`:p.k==='C'?`電解コンデンサー ${far(p.v)}`:p.k==='LED'?`LED ${p.c}（2V 20mA）`:p.k==='TR'?'トランジスター 2SC1815':p.k==='CDS'?'光センサー（CdS GL5528）':p.k==='MEL'?'メロディIC（UM66T）':p.k==='PZ'?'圧電スピーカー':p.k==='BZ'?'電子ブザー（3V）':p.k==='MO'?'小さい モーター（100mAより 小さい物）':'押しボタン（タクトスイッチ）';m[s]=(m[s]||0)+1});for(const k in m)o.push(k+(m[k]>1?` ×${m[k]}`:''));return o};
// ---- テスター
export const meter=(P,W,o,mode,a,b)=>{if(!a||!b)return null;if(mode==='V'){const s=new Sim(net(P,W),o).run(.6);const v=s.volt(a),w=s.volt(b);return v===null||w===null?0:v-w}if(o.on!==false)return'on';const L=net(P,W).concat({k:'R',v:1,n:['P','_x'],i:-9}),s=new Sim(L,{V:.3,ri:1000,on:true});/* 小さな 電気を 流して はかる: a を P に つなぎかえる */const q=x=>x===a?'P':x===b?'N':x==='P'?'_p':x==='N'?'_n':x,s2=new Sim(net(P,W).map(p=>({...p,n:p.n.map(q)})),{V:.3,ri:1000});s2.run(.2);const v=s2.volt('P'),i=(.3-v)/1000;return a===b?0:i<3e-8?Infinity:Math.max(0,v/i)};
// 動かない 回路: わるい所を 1つ
export const FAULT=[{id:'wire',nm:'切れた 線'},{id:'led',nm:'逆の LED'},{id:'bat',nm:'へった 電池'},{id:'res',nm:'大きすぎる 抵抗'}];
export const faulty=(t,f)=>{const s=sample(t),P=s.P.filter(p=>p.at),W=s.W.map(w=>[...w]),o={V:t.V};let bad;if(f==='wire'){const i=RND()*W.length|0;W[i].bad=1;bad='w'+i}if(f==='led'){const i=P.findIndex(p=>p.k==='LED'),[r,c]=P[i].at;P[i].at=[r,c+1,2];bad='p'+i}if(f==='bat'){o.V=1.1;bad='bat'}if(f==='res'){const i=P.findIndex(p=>p.k==='R');P[i]={...P[i],v:100000,lie:1};bad='p'+i}return{P,W,o,bad}};
// ---- はんだ付け。1つの 足の 熱と はんだの 量
export const MELT=220,TIP=350;
export class Joint{constructor(o={}){Object.assign(this,{Tp:25,Tl:25,sol:0,wet:0,hotT:0,burn:false,n:0},o)}
 step(dt,{pad=0,lead=0,feed=0,tip=0,wick=0}={}){const k=(T,on,a)=>T+(on?(TIP-T)*(1-Math.exp(-dt/a)):(25-T)*(1-Math.exp(-dt/1.4)));this.Tp=k(this.Tp,pad,.75);this.Tl=k(this.Tl,lead,.85);const hot=this.Tp>MELT&&this.Tl>MELT,iron=pad||lead;this.hot=hot;this.feeding=0;
  if(feed&&hot){this.sol+=dt*.8;this.feeding=1}else if(feed&&tip&&iron){/* こての 先だけで とかす: 足に なじまない */this.sol+=dt*.8;this.wet=this.sol?this.wet*(1-dt):0;this.feeding=2}
  if(hot&&this.sol>0)this.wet+=(1-this.wet)*(1-Math.exp(-dt/.45));if(this.feeding===1)this.wet*=1-dt*.7;if(hot)this.hotT+=dt;else if(!iron)this.hotT=Math.max(0,this.hotT-dt);if(this.hotT>8)this.burn=true;
  if(wick&&hot){this.sol=Math.max(0,this.sol-dt*1.6);if(this.sol<1.2)this.br=0}return this}
 get st(){return this.burn?'burn':this.sol<.05?'none':this.wet<.75?'imo':this.br?'br':this.sol<.55?'less':this.sol>1.7?'much':'ok'}}
export const JN={none:'まだ',less:'はんだが 少ない',imo:'いもはんだ',much:'はんだが 多い',br:'となりと くっついた',burn:'あつく しすぎた',ok:'きれいな 山'};
export const bridge=J=>{for(let i=0;i<J.length;i++){const a=J[i],b=J[i+1];if(a.sol>2)a.br=1;if(b&&!a.far&&a.sol+b.sol>3.5)a.br=b.br=1}};
// ---- マイコン: 命令の ブロック
export const BLK={on:{nm:'LEDを つける',c:0xe8503a},off:{nm:'LEDを けす',c:0x5a6478},wait:{nm:'1秒 まつ',c:0xd8a020},loop:{nm:'ずっと くりかえす',c:0x3a7ae8},x4:{nm:'4回 くりかえす',c:0x3a7ae8},x3:{nm:'3回 くりかえす',c:0x3a7ae8},end:{nm:'ここまで',c:0x2a5ab0},G:{nm:'緑だけ',c:0x2a9a4a},Y:{nm:'黄だけ',c:0xc8a020},Rr:{nm:'赤だけ',c:0xd8382e},dark:{nm:'もし 暗いなら',c:0x7a4ac0},lite:{nm:'もし 明るいなら',c:0x7a4ac0},fwd:{nm:'前へ',c:0x2a9a6a},lt:{nm:'左を 向く',c:0x2a8ab0},rt:{nm:'右を 向く',c:0x2a8ab0},wall:{nm:'もし 前が かべなら',c:0x7a4ac0},sl:{nm:'もし 左が 黒なら',c:0x7a4ac0},sr:{nm:'もし 右が 黒なら',c:0x7a4ac0},tl:{nm:'少し 左へ',c:0x2a8ab0},tr:{nm:'少し 右へ',c:0x2a8ab0},go:{nm:'少し 前へ',c:0x2a9a6a}};
const IF=['dark','lite','wall','sl','sr'],LP={loop:1e9,x4:4,x3:3};
// 命令を 1つずつ 出す。world.is(もし)=true/false
export function*exec(B,w){let guard=0;function*seq(a,b){for(let i=a;i<b;i++){const k=B[i];if(!k||k==='end')continue;if(LP[k]){let j=b,d=0;if(k!=='loop'||B.includes('end'))for(let q=i+1;q<b;q++){if(LP[B[q]])d++;if(B[q]==='end'&&!d--){j=q;break}}if(!B.slice(i+1,j).some(x=>x&&x!=='end'))return;for(let n=0;n<LP[k];n++){yield{i,k:'tick'};if(++guard>5e4)return;yield*seq(i+1,j)}i=j;continue}if(IF.includes(k)){const t=w.is(k);yield{i,k:'if',t};if(!t)i++;continue}yield{i,k}}}yield*seq(0,B.length)}
// ロボット。マス目(まえ=1マス) か、線の 上(少しずつ)
export const DIR=[[0,-1],[1,0],[0,1],[-1,0]];
export const MAP={m1:{g:['.....','...G.','.....','.S...','.....'],d:0},m2:{g:['*..*','....','....','S..*'],d:0},m3:{g:['....G','...*.','..*..','.*...','S....'],d:0}};
MAP.m4={g:['######','#....#','#.##.#','#.#G.#','#S#..#','######'],d:0};
export class Grid{constructor(m){const M=MAP[m];this.w=M.g[0].length;this.h=M.g.length;this.c=M.g.map(r=>[...r]);this.d=M.d;this.star=0;this.hit=0;this.c.forEach((r,y)=>r.forEach((k,x)=>{if(k==='S'){this.x=x;this.y=y;this.sx=x;this.sy=y}if(k==='*')this.star++;if(k==='G')this.goal=1}))}
 at(x,y){return this.c[y]?.[x]??'#'}is(k){const[a,b]=DIR[this.d];return k==='wall'&&this.at(this.x+a,this.y+b)==='#'}
 act(k){if(k==='lt')this.d=(this.d+3)%4;if(k==='rt')this.d=(this.d+1)%4;if(k==='fwd'){const[a,b]=DIR[this.d];if(this.at(this.x+a,this.y+b)==='#'){this.hit++;return'hit'}this.x+=a;this.y+=b;const q=this.at(this.x,this.y);if(q==='*'){this.c[this.y][this.x]='.';this.star--;return'star'}}return''}
 get done(){return this.star===0&&(!this.goal||this.at(this.x,this.y)==='G')}}
// 線の コース: 丸みのある 四角を 1しゅう
export const line=(x,y)=>{const a=.30,b=.17,r=.12,px=Math.max(Math.abs(x)-(a-r),0),py=Math.max(Math.abs(y)-(b-r),0);return Math.abs(Math.hypot(px,py)+Math.min(Math.max(Math.abs(x)-(a-r),Math.abs(y)-(b-r)),0)-r)};
export class Trace{constructor(){this.x=0;this.y=.17;this.a=0;this.sum=0;this.n=0;this.off=0;this.pa=Math.atan2(this.y,this.x)}
 sens(s){const c=Math.cos(this.a),n=Math.sin(this.a),f=.034,q=.021*s;return line(this.x+c*f-n*q,this.y+n*f+c*q)<.0115}
 is(k){return k==='sl'?this.sens(-1):k==='sr'?this.sens(1):false}
 act(k){if(k==='tl')this.a-=.2;if(k==='tr')this.a+=.2;if(k==='go'){this.x+=Math.cos(this.a)*.012;this.y+=Math.sin(this.a)*.012;const p=Math.atan2(this.y,this.x);let d=p-this.pa;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;this.sum+=d;this.pa=p;if(line(this.x,this.y)>.04)this.off++}this.n++;return this.off>3?'off':''}
 get done(){return Math.abs(this.sum)>Math.PI*2-.05&&this.off<=3}}
export const MICON=[[
 {id:'m11',t:'LEDを ちかちか させる',w:'led',b:['loop','on','wait','off'],n:5,ans:['loop','on','wait','off','wait'],h:'まつ が 無いと 速すぎて 見えない'},
 {id:'m12',t:'ロボットを 旗まで',w:'m1',b:['fwd','lt','rt'],n:6,ans:['fwd','fwd','rt','fwd','fwd'],h:'1つずつ 順番に 動く'}],[
 {id:'m21',t:'信号機を 作る',w:'sig',b:['loop','G','Y','Rr','wait'],n:7,ans:['loop','G','wait','Y','wait','Rr','wait'],h:'緑 → 黄 → 赤'},
 {id:'m22',t:'4つの 星を 集める',w:'m2',b:['x4','fwd','rt','lt','end'],n:6,ans:['x4','fwd','fwd','fwd','rt'],h:'くりかえすと 短く 書ける'},
 {id:'m23',t:'階だんを のぼる',w:'m3',b:['x4','fwd','rt','lt','end'],n:6,ans:['x4','fwd','rt','fwd','lt'],h:'1段ぶんを くりかえす'}],[
 {id:'m31',t:'暗くなると つく ライト',w:'night',b:['loop','dark','lite','on','off','wait'],n:5,ans:['loop','dark','on','lite','off'],h:'もし の 下の 1つだけ する かどうか'},
 {id:'m32',t:'かべで 曲がる ロボット',w:'m4',b:['loop','wall','fwd','rt','lt'],n:4,ans:['loop','wall','rt','fwd'],h:'前が かべか しらべる センサー'},
 {id:'m33',t:'線の 上を 走る ロボット',w:'line',b:['loop','sl','sr','tl','tr','go'],n:6,ans:['loop','sl','tl','sr','tr','go'],h:'左と 右の 目で 黒い 線を 見る'}]];
// 画面なしで 結果を 見る。led: 時間の 記録
export const tryRun=(q,B)=>{if(MAP[q.w]){const g=new Grid(q.w);let n=0;for(const a of exec(B,g)){if(a.k==='tick'||a.k==='if')continue;g.act(a.k);if(g.done)return{ok:true};if(++n>400)break}return{ok:false}}
 if(q.w==='line'){const g=new Trace();let n=0;for(const a of exec(B,g)){if(a.k==='tick'||a.k==='if'){if(++n>2e4)break;continue}if(g.act(a.k)==='off')return{ok:false};if(g.done)return{ok:true};if(++n>2e4)break}return{ok:false}}
 const see=[];let led=null,t=0,dark=0,n=0;const w={is:k=>k==='dark'?dark:!dark};let ph=0;const out={};for(const a of exec(B,w)){if(++n>3000)break;if(q.w==='night'&&n>200){if(!ph){out.a=led;ph=1;dark=1;n=0}else if(ph===1){out.b=led;ph=2;dark=0;n=0}else{out.c=led;break}}if(a.k==='wait'){see.push(led);t++;if(t>40&&q.w!=='night')break}if(['on','off','G','Y','Rr'].includes(a.k))led=a.k}
 if(q.w==='night')return{ok:out.a!=='on'&&out.b==='on'&&out.c==='off'};if(see.length<20)return{ok:false,fast:n>2000};const s=see.slice(4,16);if(q.w==='led')return{ok:s.every((v,i)=>v&&(!i||v!==s[i-1]))};const u=s.filter((v,i)=>!i||v!==s[i-1]);return{ok:u.length>=3&&u.every((v,i)=>!i||{G:'Y',Y:'Rr',Rr:'G'}[u[i-1]]===v)}};
export const MT=Object.fromEntries(MICON.flat().map(q=>[q.id,q]));

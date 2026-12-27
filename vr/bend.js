// 関節の動き: 骨は かたいまま、筋肉は 関節のまわりで なめらかに 曲げる。左がわの座標で計算し、右は うら返す
import{THREE,V}from'./base.js';
const ss=(x,a,b)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},HAND=['shukon','chushu','shikotsu'],FORE=['tou','shaku',...HAND],FOOT=['kyo','sokkon','chusoku','ashiyubi'],SHANK=['kei','hi',...FOOT],HEAD=['zentou','toucho','koutou','sokutou','chouke','kyoko','jogaku','bikotsu','kagaku'];
const X=new THREE.Vector3(1,0,0),Y=new THREE.Vector3(0,1,0),Z=new THREE.Vector3(0,0,1),Q=()=>new THREE.Quaternion(),q0=(a,t)=>Q().setFromAxisAngle(a,t);
const one=L=>Object.fromEntries(L.map(k=>[k,1]));
// 関節: 中心(左) と、だれが どれだけ 動くか(1=全部、式=筋肉の場所で かわる)
const J={elbow:{p:V(.215,1.112,.066),w:{...one(FORE),nitou:(x,y)=>ss(-y,-1.13,-1.09),santou:(x,y)=>ss(-y,-1.125,-1.10),joowan:(x,y)=>ss(-y,-1.13,-1.09)}},
 shoulder:{p:V(.165,1.385,.077),w:{...one(['jowan',...FORE,'joowan']),nitou:(x,y)=>ss(-y,-1.41,-1.32),santou:(x,y)=>ss(-y,-1.39,-1.31),sankaku:(x,y)=>ss(-y,-1.41,-1.30),daikyo:(x,y)=>ss(x,.10,.18)*ss(y,1.22,1.36),kyokka:x=>ss(x,.12,.18)}},
 ankle:{p:V(.07,.078,.078),w:{...one(FOOT),katai:(x,y)=>ss(-y,-.14,-.07),achilles:(x,y)=>ss(-y,-.13,-.05),zenkei:(x,y)=>ss(-y,-.13,-.07)}},
 knee:{p:V(.073,.452,.074),w:{...one([...SHANK,'zenkei']),shitsugai:.45,katai:(x,y)=>ss(-y,-.50,-.43),achilles:1,shitou:(x,y)=>ss(-y,-.485,-.415),ham:(x,y)=>ss(-y,-.49,-.42),hoko:(x,y)=>ss(-y,-.48,-.41)}},
 hip:{p:V(.083,.888,.08),w:{...one(['daitai','shitsugai',...SHANK,'zenkei','katai','achilles']),shitou:(x,y)=>ss(-y,-.94,-.86),ham:(x,y)=>ss(-y,-.85,-.79),hoko:(x,y)=>ss(-y,-.96,-.86),naiten:(x,y)=>ss(-y,-.88,-.80),daiden:(x,y)=>ss(-y,-.96,-.80),chuden:(x,y)=>ss(-y,-1.0,-.89)}}};
const MID={neck:{p:V(0,1.47,.065),w:{...one(HEAD),keitsui:(x,y)=>ss(y,1.44,1.55),tsuikan:(x,y)=>ss(y,1.44,1.55),kyosa:(x,y)=>ss(y,1.41,1.56),sobo:(x,y)=>ss(y,1.44,1.56)}},trunk:{p:V(0,1,.065),w:null}},tr=(x,y)=>ss(y,.99,1.22);
const base=i=>/[LR]$/.test(i)&&i!=='R'?i.slice(0,-1):i;
export function bender(ME,GEO){const C={},v=new THREE.Vector3(),n=new THREE.Vector3(),u=new THREE.Vector3(),q=Q(),I=Q();let used=new Set();
 // 部品ごとの 重さの表
 const wt=(id,j)=>{const k=id+j;if(k in C)return C[k];const b=base(id),sd=id.endsWith('R')?-1:1,g=GEO[id],w=j==='trunk'?(/^(daitai|kei|hi|kankotsu|senkotsu|shitsugai|kyo$|sokkon|chusoku|ashiyubi|shitou|ham|hoko|naiten|daiden|chuden|katai|achilles|zenkei)/.test(b)?0:g.boundingBox.min.y>1.22?1:tr):(J[j]||MID[j]).w[b];if(!w)return C[k]=0;if(typeof w==='number')return C[k]=w;const p=g.attributes.position,a=new Float32Array(p.count);for(let i=0;i<p.count;i++)a[i]=w(p.getX(i)*sd,p.getY(i),p.getZ(i));return C[k]=a};
 // A={関節: 回転}
 const apply=A=>{const js=['elbow','shoulder','ankle','knee','hip','neck','trunk'].filter(j=>A[j]);for(const id in ME){const m=ME[id],sd=id.endsWith('R')&&/[a-z]R$/.test(id)?-1:1,L=js.map(j=>[j,wt(id,j)]).filter(a=>a[1]);if(!L.length&&!A.up&&!used.has(id))continue;used.add(id);const src=GEO[id],shrug=A.up&&/^(sakotsu|kenko|jowan|tou|shaku|shukon|chushu|shikotsu|sankaku|nitou|santou|joowan|kyokka)[LR]$/.test(id)?A.up:0;
   if(L.every(a=>typeof a[1]==='number')){/* かたい物: 置き場所と向きだけ */v.set(0,0,0);q.identity();for(const[j,w]of L){const s=(J[j]||MID[j]),r=I.clone().slerp(A[j],w);if(J[j]&&sd<0){r.y*=-1;r.z*=-1}u.copy(s.p);if(J[j])u.x*=sd;v.sub(u).applyQuaternion(r).add(u);q.premultiply(r)}m.position.copy(v);m.position.y+=shrug;m.quaternion.copy(q);continue}
   if(m.geometry===src){m.geometry=src.clone();m.userData.keepG=0}const P=src.attributes.position,N=src.attributes.normal,O=m.geometry.attributes.position,M=m.geometry.attributes.normal;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);n.fromBufferAttribute(N,i);let mv=0;for(const[j,w0]of L){const w=typeof w0==='number'?w0:w0[i];if(w<.002)continue;mv=1;const s=J[j],k=(s||MID[j]).p;q.copy(I).slerp(A[j],w);if(s&&sd<0){q.y*=-1;q.z*=-1}u.copy(k);if(s)u.x*=sd;v.sub(u).applyQuaternion(q).add(u);n.applyQuaternion(q)}v.y+=shrug;/* ちぢむ筋肉は ふくらむ */O.setXYZ(i,v.x,v.y,v.z);M.setXYZ(i,n.x,n.y,n.z)}O.needsUpdate=M.needsUpdate=true}};
 return{set(d,k){const A=d.f(k);apply(A);if(d.m)for(const s of['L','R']){const e=ME[d.m+s];if(e?.material.emissive)e.material.emissive.setRGB(.5*(A.on||0),.12*(A.on||0),0)}},
  off(){for(const id of used){const m=ME[id];if(!m)continue;m.position.set(0,0,0);m.quaternion.identity();if(m.geometry!==GEO[id]){m.geometry.dispose();m.geometry=GEO[id];m.userData.keepG=1}m.material.emissive?.setRGB(0,0,0)}used=new Set()}}}
const R=Math.PI/180,w2=k=>Math.sin(Math.min(1,k)*Math.PI*2-Math.PI/2)*.5+.5,twice=k=>w2(k*2%1.0001)*(k<1?1:0),hold=k=>ss(k,0,.25)*(1-ss(k,.8,1));
// 2回 くり返す。on=ちぢんでいる 強さ
const D=(m,ms,f)=>({m,ms,f});
export const DEMO={
 nitou:D('nitou',3200,k=>{const a=twice(k);return{elbow:q0(X,-115*R*a),on:a}}),santou:D('santou',3400,k=>{const h=hold(k),a=twice(ss(k,.12,.88)*.9999);return{shoulder:q0(X,-70*R*h),elbow:q0(X,-105*R*h*(1-a)),on:a*h}}),
 sankaku:D('sankaku',3200,k=>{const a=twice(k);return{shoulder:q0(Z,82*R*a),on:a}}),daikyo:D('daikyo',3600,k=>{const h=hold(k),a=twice(ss(k,.12,.88)*.9999);return{shoulder:q0(Y,-78*R*h*a).multiply(q0(Z,78*R*h)),on:a*h}}),
 shitou:D('shitou',3400,k=>{const h=hold(k),a=twice(ss(k,.12,.88)*.9999);return{hip:q0(X,-75*R*h),knee:q0(X,85*R*h*(1-a)),on:a*h}}),ham:D('ham',3200,k=>{const a=twice(k);return{knee:q0(X,100*R*a),on:a}}),
 daiden:D('daiden',3400,k=>{const h=hold(k),a=twice(ss(k,.1,.9)*.9999);return{hip:q0(X,(-45*(1-a)+12*a)*R*h),on:a*h}}),katai:D('katai',3000,k=>{const a=twice(k);return{ankle:q0(X,38*R*a),on:a}}),zenkei:D('zenkei',3000,k=>{const a=twice(k);return{ankle:q0(X,-20*R*a),on:a}}),
 kyosa:D('kyosa',3600,k=>{const a=Math.sin(k*Math.PI*2);return{neck:q0(Y,52*R*a),on:Math.abs(a)}}),gaifuku:D('gaifuku',3800,k=>{const a=Math.sin(k*Math.PI*2);return{trunk:q0(Y,34*R*a),on:Math.abs(a)}}),sobo:D('sobo',3000,k=>{const a=twice(k);return{up:.035*a,on:a}}),
 wave:{f:k=>{const h=hold(k);return{shoulder:q0(Z,95*R*h),elbow:q0(Z,(65+22*Math.sin(k*30))*R*h),neck:q0(Y,14*R*h*Math.sin(k*12))}}}};
for(const[a,b]of[['m1','nitou'],['m2','santou'],['m3','daikyo'],['m4','shitou'],['m5','katai']])DEMO[a]=DEMO[b];DEMO.m6={...DEMO.katai,m:'achilles'};DEMO.achilles=DEMO.m6;

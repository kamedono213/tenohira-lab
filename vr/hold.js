// 手でつかむ・はなす・落ちる。物(it)={o:形(root の子), r:つかめる広さ, S:持った時の大きさ, can, on, move, drop, sp:つかむだけで動かない(ダイヤルなど)}
import{THREE,V,hands,buzz,se,panels,oops,moving,cl,lerp,out}from'./base.js';
const M=new THREE.Matrix4(),M2=new THREE.Matrix4(),Q=new THREE.Quaternion(),Q2=new THREE.Quaternion(),P=V(),L=V(),B=new THREE.Box3(),ray=new THREE.Ray(),rc=new THREE.Raycaster();
const boxOf=o=>{if(o.userData.bb)return o.userData.bb;const b=new THREE.Box3(),i=new THREE.Matrix4();o.updateWorldMatrix(true,true);i.copy(o.matrixWorld).invert();o.traverse(m=>{if(!m.geometry||m.isSprite||m.userData.nobox)return;m.geometry.boundingBox||m.geometry.computeBoundingBox();b.union(B.copy(m.geometry.boundingBox).applyMatrix4(M.multiplyMatrices(i,m.matrixWorld)))});return o.userData.bb=b};
export class Holder{constructor(root,T,o={}){this.root=root;this.T=T;this.L=[];this.F=[];this.floor=o.floor||(()=>0);this.far=o.far??2.6;
  this.halo=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.86,1,40),new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.9,depthTest:false,depthWrite:false,side:THREE.DoubleSide,fog:false}));m.renderOrder=38;m.visible=false;root.add(m);return m})}
 add(it){this.L.push(it);it.o.userData.bb=null;return it}
 del(it){const i=this.L.indexOf(it);if(i>=0)this.L.splice(i,1);for(const h of hands)if(h.held===it)h.held=null;this.F=this.F.filter(f=>f.it!==it)}
 // 手から物までの近さ
 dist(it,p){const b=boxOf(it.o);it.o.updateWorldMatrix(true,false);M.copy(it.o.matrixWorld).invert();L.copy(p).applyMatrix4(M);const s=it.o.getWorldScale(P).x;const d=b.distanceToPoint(L)*s;return d}
 center(it,v=V()){return boxOf(it.o).getCenter(v).applyMatrix4(it.o.matrixWorld)}
 size(it){const b=boxOf(it.o),s=it.o.getWorldScale(P).x;return b.getSize(L).length()*s/2}
 find(h){let b=null;for(const it of this.L){if(it.can&&!it.can(h)||!it.o.visible)continue;if(hands.some(q=>q!==h&&q.held===it)&&it.sp)continue;const d=this.dist(it,h.G);if(d<(it.r??.07)){const k=d+this.center(it).distanceTo(h.G)*.35+(it.w||0);if(!b||k<b.k)b={it,k}}}if(b)return b;
  if(this.far<=0)return null;let f=null;for(const it of this.L){if(it.can&&!it.can(h)||it.near||!it.o.visible)continue;it.o.updateWorldMatrix(true,false);M.copy(it.o.matrixWorld).invert();ray.origin.copy(h.o);ray.direction.copy(h.d);ray.applyMatrix4(M);const s=it.o.getWorldScale(P).x;B.copy(boxOf(it.o)).expandByScalar(.02/s);const x=ray.intersectBox(B,L);if(!x)continue;const d=x.applyMatrix4(it.o.matrixWorld).distanceTo(h.o);if(d<this.far&&(!f||d<f.d))f={it,d,far:1}}return f}
 // 板のほうを指しているか
 onPanel(h){rc.set(h.o,h.d);rc.far=20;return panels.some(q=>q.p.mesh.visible&&rc.intersectObject(q.p.mesh,false)[0])}
 take(h,it,far){const o=hands.find(q=>q!==h&&q.held===it);if(o)o.held=null;h.held=it;it.h=h;this.F=this.F.filter(f=>f.it!==it);if(!it.sp){it.o.updateWorldMatrix(true,false);h.grip.updateWorldMatrix(true,false);it.rel=M.copy(h.grip.matrixWorld).invert().multiply(it.o.matrixWorld).clone();it.pull=far?0:1;const c=this.center(it,V()).applyMatrix4(M.copy(h.grip.matrixWorld).invert());it.c0=c;const z=this.size(it)*(it.S?it.S/it.o.scale.x:1);it.c1=far?V(0,.0,-Math.min(.05+z*.55,.2)):c.clone()}buzz(h,.45,30);se('grab');try{it.on?.(h,far)}catch(e){oops(e)}}
 let(h){const it=h.held;h.held=null;if(it){it.h=null;try{it.drop?.(h,h.P.clone())}catch(e){oops(e)}}}
 update(dt){const modal=panels.some(q=>q.modal);for(const h of hands){const H=this.halo[h.i];H.visible=false;const on=h.trig>.5||h.sq>.5;if(h.held){if(!h.on||!on||moving){if(!moving)this.let(h);h.near=null;continue}h.down=h.gd=false;const it=h.held;if(!it.sp)this.follow(h,it,dt);try{it.move?.(h,dt)}catch(e){oops(e)}h.near=null;continue}
   if(!h.on||modal||moving||this.off){h.near=null;continue}const f=this.find(h);if(f&&f.far&&this.onPanel(h)){h.near=null;continue}if(f?.it!==h.near){h.near=f?.it||null;if(h.near){buzz(h,.15,12)}}
   if(f){H.visible=f.it.halo!==0;this.center(f.it,H.position);H.scale.setScalar(cl(this.size(f.it)*(f.it.halo??.95),.035,.4));H.lookAt(h.o.x*.3+EYE.x*.7,EYE.y,EYE.z);if(h.down||h.gd){h.down=h.gd=false;this.take(h,f.it,f.far);H.visible=false}}}
  for(const f of[...this.F]){f.v.y-=9.8*dt;const o=f.it.o;o.position.addScaledVector(f.v,dt);o.rotateOnAxis(f.ax,f.w*dt);f.t+=dt;const y=this.floor(o.position.x,o.position.z);if(o.position.y<=y&&f.v.y<0){o.position.y=y;if(!f.hit){se(f.it.se||'clack')}f.hit=(f.hit||0)+1;f.v.multiplyScalar(.35);f.v.y=Math.abs(f.v.y)*.8;f.w*=.4}if(f.hit&&f.t>.75||f.t>2.6){this.F.splice(this.F.indexOf(f),1);f.done?.()}}}
 follow(h,it,dt){const o=it.o;if(it.pull<1)it.pull=Math.min(1,it.pull+dt*5.5);const k=out(it.pull);h.grip.updateWorldMatrix(true,false);if(it.S&&Math.abs(o.scale.x-it.S)>1e-5)o.scale.setScalar(lerp(o.scale.x,it.S,Math.min(1,dt*12)));
  it.rel.decompose(P,Q,L);const s=o.scale.x;P.copy(it.c0).lerp(it.c1,k);/* つかんだ所(まん中)を手に残す */const c=boxOf(o).getCenter(L).multiplyScalar(s).applyQuaternion(Q);P.sub(c);M.compose(P,Q,L.setScalar(1)).premultiply(h.grip.matrixWorld);M.decompose(o.position,o.quaternion,L)}
 // 投げる・落とす。止まったら done
 fall(it,v,done){this.F.push({it,v:v.clone().clampLength(0,5),ax:V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),w:3,t:0,done})}
 free(){for(const h of hands){h.held=null;h.near=null}this.L=[];this.F=[]}}
export const EYE=V(0,1.5,0);
// 弧をえがいて place へもどる。to={p,q,s}
export const hop=(T,o,to,ms=420,h=.14)=>{const p=o.position.clone(),q=o.quaternion.clone(),s=o.scale.x;return T.tw(ms,k=>{const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;o.position.lerpVectors(p,to.p,e);o.position.y+=Math.sin(k*Math.PI)*h;if(to.q)o.quaternion.slerpQuaternions(q,to.q,e);if(to.s)o.scale.setScalar(lerp(s,to.s,e))})};

// 景色の部品づくり。箱・つつ・玉を、色つきの1つの形にまとめる(描く回数を少なくする)
import*as THREE from'./lib/three.module.js';
export const rng=s=>{s=(s*7919+13)%2147483647||7;return(a=1,b)=>{s=s*16807%2147483647;const k=s/2147483647;return b===undefined?k*a:a+(b-a)*k}};
const C=new THREE.Color(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),n1=new THREE.Vector3(),n2=new THREE.Vector3();
export class Mk{constructor(seed=1){this.p=[];this.c=[];this.n=[];this.r=rng(seed);this.ox=0;this.oy=0;this.oz=0;this.ry=0;this.k=1;this.lit=0;this.p2=[];this.c2=[]}
 // 置く場所をきめる
 at(x,y,z,ry=0,k=1){this.ox=x;this.oy=y;this.oz=z;this.ry=ry;this.k=k;this.cs=Math.cos(ry);this.sn=Math.sin(ry);return this}
 tri(a,b,c,col,j=.08){const w=[a,b,c].map(([x,y,z])=>{x*=this.k;y*=this.k;z*=this.k;const s=this.sn||0,k=this.cs??1;return[this.ox+x*k+z*s,this.oy+y,this.oz-x*s+z*k]});n1.set(w[1][0]-w[0][0],w[1][1]-w[0][1],w[1][2]-w[0][2]);n2.set(w[2][0]-w[0][0],w[2][1]-w[0][1],w[2][2]-w[0][2]);n1.cross(n2).normalize();C.set(col).multiplyScalar(1-j+this.r(j*2));if(this.lit){for(const p of w){this.p2.push(...p);this.c2.push(C.r,C.g,C.b)}return}for(const p of w){this.p.push(...p);this.n.push(n1.x,n1.y,n1.z);this.c.push(C.r,C.g,C.b)}}
 quad(a,b,c,d,col,j){const r=this.r;this.r=()=>.5;const m=j??.08;C.set(col).multiplyScalar(1-m+r(m*2));const h=C.getHex();this.tri(a,b,c,h,0);this.tri(a,c,d,h,0);this.r=r}
 rot(pts,rx,ry,rz){if(!rx&&!ry&&!rz)return pts;q.setFromEuler(e.set(rx||0,ry||0,rz||0));return pts.map(p=>{v.set(...p).applyQuaternion(q);return[v.x,v.y,v.z]})}
 // 中心の下 (x,y,z) に、はば w 高さ h 奥行 d
 box(x,y,z,w,h,d,col,ry=0,rx=0,rz=0,top){const a=w/2,b=d/2,t=top??1;let P=[[-a,0,-b],[a,0,-b],[a,0,b],[-a,0,b],[-a*t,h,-b*t],[a*t,h,-b*t],[a*t,h,b*t],[-a*t,h,b*t]];P=this.rot(P,rx,ry,rz).map(o=>[o[0]+x,o[1]+y,o[2]+z]);const Q=(i,j,k,l)=>this.quad(P[i],P[j],P[k],P[l],col);Q(4,7,6,5);Q(3,2,6,7);Q(1,0,4,5);Q(2,1,5,6);Q(0,3,7,4);if(rx||rz)Q(0,1,2,3)}
 // つつ・とんがり r0=下 r1=上
 cyl(x,y,z,r0,r1,h,col,n=7,o={}){const ph=o.ph??this.r(6),L=[],U=[];for(let i=0;i<n;i++){const a=ph+i/n*6.283,j=1+(o.j||0)*(this.r(2)-1);L.push([Math.cos(a)*r0*j,0,Math.sin(a)*r0*j]);U.push([Math.cos(a)*r1*j,h,Math.sin(a)*r1*j])}const T=s=>this.rot(s,o.rx,o.ry,o.rz).map(p=>[p[0]+x,p[1]+y,p[2]+z]),l=T(L),u=T(U),[t]=T([[0,h,0]]);for(let i=0;i<n;i++){const k=(i+1)%n;if(r1<.01)this.tri(l[k],l[i],t,col);else{this.quad(l[k],l[i],u[i],u[k],col);this.tri(u[k],u[i],t,o.top||col)}}}
 // ごつごつした玉
 ball(x,y,z,r,col,o={}){const sy=o.sy??1,N=o.n||6,M=o.m||4,P=[];for(let i=0;i<=M;i++){const t=i/M*Math.PI,R=[];for(let k=0;k<N;k++){const a=k/N*6.283+i*.4,j=1+(o.j??.18)*(this.r(2)-1),s=Math.sin(t)*r*j;R.push([x+Math.cos(a)*s,y+Math.cos(t)*r*sy*j,z+Math.sin(a)*s])}P.push(R)}for(let i=0;i<M;i++)for(let k=0;k<N;k++){const l=(k+1)%N;if(i>0)this.tri(P[i][k],P[i][l],P[i+1][k],col,o.cj??.1);if(i<M-1)this.tri(P[i][l],P[i+1][l],P[i+1][k],col,o.cj??.1)}}
 // 自分で光る部品
 glow(f){this.lit=1;f();this.lit=0}
 geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));this.p=this.n=this.c=[];return g}
 mesh(){const m=new THREE.Mesh(this.geo(),new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));m.matrixAutoUpdate=false;if(this.p2.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p2,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c2,3));const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));q.matrixAutoUpdate=false;m.add(q)}return m}}

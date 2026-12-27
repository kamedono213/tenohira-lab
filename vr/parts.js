// 木・岩・家などの部品。m=Mk。(0,0,0)が根もと。x,z は m.at で決めてから呼ぶ
const pick=(m,a)=>a[m.r(a.length)|0];
export const P={
 broad(m,c=[0x4f9a45,0x3f8a3c,0x68ad4e],t=0x6b4a30){const h=m.r(1.3,2.4);m.cyl(0,0,0,.2,.13,h,t,6);for(let i=0;i<4;i++)m.ball(m.r(-.8,.8),h+m.r(-.1,.9),m.r(-.8,.8),m.r(.75,1.15),pick(m,c),{sy:.8})},
 sakura(m){P.broad(m,[0xf7b8cf,0xffd3e2,0xf093b8],0x5a3a30)},
 maple(m){P.broad(m,[0xe0562c,0xf09030,0xc8382c,0xf0c040],0x5a3a28)},
 pine(m,c=[0x2f6b46,0x3a7a4c],snow=0){const h=m.r(2.6,5);m.cyl(0,0,0,.16,.1,h*.4,0x5a4030,5);const k=pick(m,c);for(let i=0;i<4;i++){const y=h*(.22+i*.2),r=(1.25-i*.27)*h*.28;m.cyl(0,y,0,r,.02,h*.36,k,7,{j:.08});if(snow)m.cyl(0,y+h*.13,0,r*.62,.01,h*.235,0xf4faff,7)}},
 snowpine(m){P.pine(m,[0x3a6a5a,0x2f5a50],1)},darkpine(m){P.pine(m,[0x23382f,0x2c4238,0x1f2f2c])},
 birch(m){const h=m.r(3,4.6);m.cyl(0,0,0,.13,.08,h,0xe8e4da,6);for(let i=1;i<5;i++)m.box(0,h*i*.18,.1,.16,.05,.06,0x3a3430);for(let i=0;i<4;i++)m.ball(m.r(-.6,.6),h*.75+i*.3,m.r(-.6,.6),m.r(.5,.8),pick(m,[0xd8b850,0xc8cf60,0xe8c860]))},
 palm(m){const h=m.r(3,5),b=m.r(-.12,.12);let x=0;for(let i=0;i<6;i++){m.cyl(x,h*i/6,0,.17-.012*i,.15-.012*i,h/6+.04,i%2?0x9a7448:0x86633c,6,{rz:-b*.6});x+=b*i*.45}for(let i=0;i<8;i++){const a=i*.785+m.r(.3);let px=x,pz=0,y=h;for(let k=0;k<3;k++){m.box(px+Math.cos(a)*.42,y-.05,pz-Math.sin(a)*.42,.95,.05,.4-.1*k,pick(m,[0x4fa04a,0x3f8c40]),a,0,[.35,-.15,-.6][k]);px+=Math.cos(a)*.8;pz-=Math.sin(a)*.8;y+=[.24,-.12,-.42][k]}}for(let i=0;i<3;i++)m.ball(x+m.r(-.2,.2),h-.2,m.r(-.2,.2),.13,0x7a4a26,{n:5,m:3})},
 acacia(m){const h=m.r(2.6,3.8);m.cyl(0,0,0,.18,.1,h,0x6f5136,6,{rz:m.r(-.1,.1)});for(let i=0;i<3;i++)m.cyl(m.r(-.9,.9),h+i*.18-.1,m.r(-.9,.9),m.r(1.3,1.9),m.r(.9,1.2),.35,pick(m,[0x7f9a3c,0x92a944,0x6d8834]),9,{j:.15})},
 cactus(m){const h=m.r(1.6,3);m.cyl(0,0,0,.24,.2,h,0x4f8a4a,8);for(const s of[-1,1])if(m.r()<.8){const y=h*m.r(.35,.6);m.cyl(s*.2,y,0,.12,.12,.5,0x4f8a4a,6,{rz:-s*1.57});m.cyl(s*.62,y-.05,0,.12,.1,h*.35,0x589452,6)}},
 root(m){const h=m.r(7,12);m.cyl(0,0,0,1,.7,h,0x7d6a52,9,{j:.12});for(let i=0;i<7;i++){const a=i*.9+m.r(.4);let x=Math.cos(a)*.8,z=Math.sin(a)*.8,y=1.8;for(let k=0;k<4;k++){const L=.9;m.box(x,y-.75,z,.42-.05*k,.95,.42-.05*k,k%2?0x86735a:0x776550,-a,0,-.75);x+=Math.cos(a)*L*.72;z+=Math.sin(a)*L*.72;y-=.55}}for(let i=0;i<7;i++)m.ball(m.r(-2.4,2.4),h+m.r(-.4,1.6),m.r(-2.4,2.4),m.r(1.4,2.3),pick(m,[0x2f6f38,0x3c8140,0x4b9148]),{sy:.7})},
 pillar(m){let y=0,r=m.r(1.3,2.4);const h=m.r(9,24);while(y<h){const s=m.r(1.6,3.4);m.cyl(m.r(-.15,.15),y,m.r(-.15,.15),r,r*m.r(.85,1.02),s,pick(m,[0xb8a48c,0xa8937c,0xc2b098]),7,{j:.14});if(m.r()<.45)m.ball(r*.8*(m.r()<.5?-1:1),y+s,m.r(-.6,.6),m.r(.5,.9),0x4c8248,{sy:.6});y+=s-.05;r*=m.r(.9,1)}for(let i=0;i<4;i++)m.ball(m.r(-r,r)*.7,h+.6,m.r(-r,r)*.7,m.r(.7,1.2),pick(m,[0x3f7a40,0x558f4a]),{sy:.7});P0(m,h+.5)},
 rock(m,c=[0x8d8880,0x7a766f]){m.ball(0,.2,0,m.r(.4,1.2),pick(m,c),{sy:m.r(.6,1),j:.3})},
 redrock(m){P.rock(m,[0xc0633c,0xa9502f])},blackrock(m){P.rock(m,[0x37343a,0x4a464c])},moss(m){m.ball(0,.05,0,m.r(.5,1.3),pick(m,[0x6f8f3e,0x86a34a,0x3f3b40]),{sy:.45,j:.25})},
 mesa(m){let y=-2,r=m.r(3,6);const n=m.r(3,6)|0;for(let i=0;i<n;i++){const s=m.r(1.4,3);m.cyl(0,y,0,r,r*.96,s,[0xc8683c,0xe08a52,0xa84c2c,0xd97a48][i%4],10,{j:.12});y+=s;r*=m.r(.82,.98)}},
 arch(m){for(const s of[-1,1])m.cyl(s*2.6,0,0,1,.7,4,0xc8683c,7,{j:.15});for(let i=0;i<7;i++){const a=i/6*Math.PI;m.ball(Math.cos(a)*2.6,4+Math.sin(a)*1.6,0,.85,i%2?0xd97a48:0xc0603a,{j:.15})}},
 grass(m,c=[0x7fb850,0x6aa544]){for(let i=0;i<5;i++)m.cyl(m.r(-.25,.25),0,m.r(-.25,.25),.05,.005,m.r(.18,.42),pick(m,c),3,{rz:m.r(-.35,.35),rx:m.r(-.35,.35)})},
 dry(m){P.grass(m,[0xd8bd66,0xc4a552])},darkgrass(m){P.grass(m,[0x4a5f4a,0x3a4c44])},
 flower(m,c=[0xffffff,0xffd84a,0xff8aa8,0xa890ff]){for(let i=0;i<4;i++){const x=m.r(-.3,.3),z=m.r(-.3,.3),h=m.r(.16,.32);m.cyl(x,0,z,.015,.012,h,0x5a9a45,3);m.ball(x,h+.03,z,.06,pick(m,c),{n:5,m:2,j:0})}},
 lavender(m){for(let i=0;i<7;i++){const x=(i-3)*.3;m.ball(x,.12,m.r(-.05,.05),.2,0x6f8f5a,{n:5,m:3});for(let k=0;k<2;k++)m.cyl(x+m.r(-.1,.1),.2,m.r(-.1,.1),.05,.02,m.r(.28,.4),pick(m,[0x9a78d8,0x7f5cc4,0xb494ea]),4)}},
 mush(m,big=0){const h=big?m.r(2.4,6):m.r(.2,.6),r=h*m.r(.35,.55),c=pick(m,[0x4fe0c0,0x7a8cff,0xd070ff,0x8aff9a]);m.cyl(0,0,0,h*.09,h*.06,h,0xd8d0e8,6);m.glow(()=>{m.cyl(0,h*.92,0,r,r*.2,r*.55,c,9,{j:.05});for(let i=0;i<5;i++)m.ball(Math.cos(i*1.26)*r*.55,h+r*.22,Math.sin(i*1.26)*r*.55,r*.12,0xffffff,{n:4,m:2})})},
 bigmush(m){P.mush(m,1)},
 coral(m){const c=pick(m,[0xff7a8a,0xffb04a,0xe060c0,0xff5a5a,0xf0e070,0x9a7aff]),n=m.r(4,8)|0;for(let i=0;i<n;i++){const a=i/n*6.283,h=m.r(.5,1.7);m.cyl(Math.cos(a)*.18,0,Math.sin(a)*.18,.12,.07,h,c,5,{rz:-Math.cos(a)*.35,rx:Math.sin(a)*.35});m.ball(Math.cos(a)*(.18+h*.33),h*.97,Math.sin(a)*(.18+h*.33),.12,c,{n:5,m:3})}},
 brain(m){m.ball(0,.15,0,m.r(.4,1),pick(m,[0x9ad070,0xe0a0c8,0xd8c060]),{sy:.7,n:9,m:5,j:.08})},kelp(m){const h=m.r(1.6,4);for(let i=0;i<4;i++){const x=m.r(-.3,.3),z=m.r(-.3,.3);for(let k=0;k<5;k++)m.box(x+Math.sin(k*1.3+i)*.12,h*k/5,z,.16,h/5+.03,.05,k%2?0x3f9a5a:0x55b06a,m.r(1),0,Math.sin(k+i)*.2)}},
 ice(m){const n=m.r(2,5)|0;for(let i=0;i<n;i++)m.cyl(m.r(-.6,.6),-.1,m.r(-.6,.6),m.r(.25,.55),.02,m.r(1,3.2),pick(m,[0xbfe8ff,0x9ad4f8,0xe4f6ff]),5,{rz:m.r(-.25,.25),rx:m.r(-.25,.25)})},
 berg(m){m.ball(0,0,0,m.r(2,5),pick(m,[0xe6f4fc,0xcfe8f6]),{sy:m.r(.6,1.1),j:.35,n:7})},
 bone(m){for(let i=0;i<6;i++)for(const s of[-1,1]){const h=2.4-Math.abs(i-2.5)*.35;m.cyl(s*1.1,0,i*.8-2,.13,.1,h,0xe6e0cf,5,{rz:s*.18});m.cyl(s*.68,h-.1,i*.8-2,.1,.06,.9,0xe6e0cf,5,{rz:s*1.1})}m.box(0,2.6,0,.4,.3,5.4,0xdcd5c2)},
 vent(m){m.cyl(0,0,0,.9,.35,m.r(1.6,3.2),0x4a3c44,7,{j:.2});m.glow(()=>m.ball(0,2,0,.45,0xff8a3c,{sy:.5}))},
 column(m,c=0xd8c090){const h=m.r()<.35?m.r(1.2,2.4):4.2;m.box(0,0,0,1.2,.3,1.2,c);m.cyl(0,.3,0,.45,.4,h,c,9,{j:.02});if(h>4){m.cyl(0,.3+h,0,.42,.7,.4,c,9,{j:0});m.box(0,.7+h,0,1.3,.3,1.3,c)}else m.box(1,0,.4,.7,.4,.5,c,.5)},
 ruin(m){m.box(0,0,0,1.6,m.r(.5,1.6),1.2,pick(m,[0x8f8c7c,0x7c7a6c]),m.r(1));m.box(1,0,.6,.9,.5,.8,0x86836f,m.r(1));if(m.r()<.5)m.ball(0,1.2,0,.5,0x5f8a48,{sy:.5})},
 tower(m){let y=0;for(const[w,h]of[[3.4,2.2],[2.6,1.8],[2,1.6],[1.3,1.4]]){m.box(0,y,0,w,h,w,pick(m,[0x8f8c7c,0x9a9786,0x7f7d6d]),0,0,0,.92);m.box(0,y+h*.92,0,w*1.02,.18,w*1.02,0x6f6d5f);y+=h}m.cyl(0,y,0,.6,.02,1.1,0x8f8c7c,6)},
 pyramid(m){const n=9,w=m.r(11,17);for(let i=0;i<n;i++)m.box(0,i*w*.068,0,w*(1-i/n),w*.07,w*(1-i/n),pick(m,[0xe0c07a,0xd6b46c,0xe8cb88]))},
 obelisk(m){m.box(0,0,0,1.4,.4,1.4,0xc9aa66);m.box(0,.4,0,.9,5,.9,0xdcbf7c,0,0,0,.6);m.cyl(0,5.4,0,.38,.01,.6,0xffe08a,4,{ph:.785})},
 dune(m){m.ball(0,-.6,0,m.r(3,6),pick(m,[0xe6c581,0xdcb870]),{sy:.32,j:.08,n:10})},
 lantern(m){m.box(0,0,0,.5,.2,.5,0x8a8780);m.cyl(0,.2,0,.12,.12,.8,0x96938b,6,{j:0});m.box(0,1,0,.5,.1,.5,0x8a8780);m.glow(()=>m.box(0,1.1,0,.32,.32,.32,0xffe9a0));m.cyl(0,1.42,0,.5,.05,.3,0x7a776f,4,{ph:.785})},
 lamp(m){m.cyl(0,0,0,.07,.05,2.6,0x2f2f38,6);m.glow(()=>m.box(0,2.6,0,.3,.4,.3,0xffe9a0));m.cyl(0,3,0,.28,.02,.25,0x2f2f38,4,{ph:.785})},
 fence(m,c=0x9a7448){for(const x of[-.9,.9])m.box(x,0,0,.12,.9,.12,c);m.box(0,.3,0,2,.1,.06,c);m.box(0,.65,0,2,.1,.06,c)},
 pumpkin(m){m.ball(0,.22,0,m.r(.25,.45),0xf08a2c,{sy:.75,n:8});m.cyl(0,.4,0,.05,.03,.2,0x4a6a30,4)},
 grave(m){m.box(0,0,0,.6,.9,.16,0x77747f,m.r(-.2,.2),m.r(-.1,.1),m.r(-.1,.1))},
 cypress(m){const h=m.r(3.5,6);m.cyl(0,0,0,.12,.1,.5,0x5a4030,5);m.ball(0,.4+h/2,0,.6,pick(m,[0x2f5a38,0x386842]),{sy:h/1.2,n:7,m:6,j:.08})},
 crate(m){m.box(0,0,0,.7,.6,.7,0xa87a48,m.r(1));if(m.r()<.5)m.box(.1,.6,0,.5,.45,.5,0xb88a56,m.r(1))},
 barrel(m){m.cyl(0,0,0,.28,.28,.75,0x9a6a3c,8,{j:0});m.cyl(0,.2,0,.31,.31,.08,0x4a4a50,8,{j:0});m.cyl(0,.5,0,.31,.31,.08,0x4a4a50,8,{j:0})},
 stall(m){const c=pick(m,[0xe05a4a,0x4a8ae0,0xf0b03c,0x5ab06a]);for(const x of[-1.2,1.2])for(const z of[-.7,.7])m.box(x,0,z,.1,2.1,.1,0x8a6238);m.box(0,.0,.2,2.3,.85,1,0xb08450);for(let i=0;i<6;i++)m.box(-1.1+i*.44,2.05,0,.44,.1,1.9,i%2?0xfff4e0:c,0,.18);for(let i=0;i<5;i++)m.ball(-.9+i*.45,.95,.2,.15,pick(m,[0xff7a3c,0xffd24a,0xd83c3c,0x7ac050]),{n:5,m:3})},
 ballon(m){m.ball(0,9,0,1.8,pick(m,[0xe8564a,0x4a9ae0,0xf2b83c]),{n:10,m:7,j:0,sy:1.1});m.box(0,6,0,.7,.5,.7,0x9a6a3c)},
 banner(m,c=0xd84a3c){m.cyl(0,0,0,.06,.05,4,0x8a6a40,5,{j:0});m.box(.45,2.2,0,.8,1.6,.05,c);m.box(.45,2.8,0,.4,.4,.07,0xffe08a)},
 // 家。k=土地の形
 house(m,k){const R=m.r;if(k==='jp'){const w=3.6;m.box(0,0,0,w+.3,.3,3,0x8a8780);m.box(0,.3,0,w,1.9,2.7,0xf2e8d4);for(const x of[-1.7,-.6,.6,1.7])m.box(x,.3,1.36,.12,1.9,.08,0x6a4630);m.box(0,.3,1.37,1,1.6,.05,0xd8c8a0);roof(m,2.2,w+1,3.8,1.3,0x3f5068);return}
  if(k==='cn'){m.box(0,0,0,3.8,.3,3.4,0x9a938a);m.box(0,.3,0,3.2,2,2.6,0xb8412f);for(const x of[-1.7,1.7])m.cyl(x,.3,1.5,.12,.12,2.1,0xc8492f,7,{j:0});roof(m,2.4,4.6,4.2,1.2,0x3f7a5a,1);m.box(0,.3,1.33,.9,1.5,.05,0x5a2a20);return}
  if(k==='kh'){for(const x of[-1.3,1.3])for(const z of[-1,1])m.cyl(x,0,z,.1,.1,1.4,0x7a5a3a,5);m.box(0,1.3,0,3.2,.14,2.6,0x9a7448);m.box(0,1.44,0,2.7,1.4,2.1,0xb98f56);roof(m,2.8,3.6,3.2,1.5,0xc9a860);for(let i=0;i<4;i++)m.box(0,i*.33,1.5+(3-i)*.24,.8,.08,.26,0x9a7448);return}
  if(k==='eg'||k==='in'){const w=R(2.8,3.6);m.box(0,0,0,w,R(2,3),2.8,pick(m,[0xe2c48c,0xd8b478,0xecd4a0]),0,0,0,.97);m.box(.4,2,-.2,w*.6,1.2,1.7,0xe8cc94);m.box(0,0,1.4,.8,1.5,.06,0x7a5230);m.box(-1,1.3,1.4,.4,.5,.06,0x5a4030);if(k==='in'){m.cyl(.4,3.1,-.2,.75,.75,.2,0xe8a04a,10,{j:0});m.ball(.4,3.5,-.2,.7,0xf0b45a,{n:10,m:6,j:0});m.box(0,1.65,1.75,1.5,.06,.8,0xd8483c,0,.3)}else m.box(0,1.7,1.8,1.4,.06,.8,0x3f8ab0,0,.25);return}
  if(k==='ro'||k==='gb'||k==='fr'||k==='it'){const b=k==='gb'?0x9a5040:k==='fr'?pick(m,[0xf6d8c0,0xd8ecf4,0xf8efb8,0xf4c8d8]):k==='it'?pick(m,[0xe8b87a,0xe0a070,0xf0d8a8]):0x9a9088,rf=k==='gb'?0x4a4c58:k==='it'?0xb8593a:k==='fr'?0x5a78b0:0x5a3a3a,h=k==='gb'?3.4:2.5;m.box(0,0,0,3,h,2.8,b);if(k==='ro'||k==='fr')for(const x of[-1.45,0,1.45])m.box(x,0,1.42,.12,h,.06,0x5a3e2c);m.box(-.7,0,1.43,.75,1.6,.06,0x5a3420);for(const x of k==='gb'?[-.8,.8]:[.75])m.glow(()=>m.box(x,h-1.05,1.43,.6,.7,.06,0xffe9a8));m.glow(()=>m.box(.75,.8,1.43,.6,.7,.06,0xffe9a8));roof(m,h,3.6,3.3,k==='it'?.8:1.7,rf);m.box(1,h+.6,-.6,.4,1.5,.4,k==='gb'?0x8a4434:0x7a6a60);return}
  if(k==='ru'||k==='is'||k==='ca'||k==='aq'){const b=k==='is'?pick(m,[0xc8503c,0x3f78a8,0xe8c04a]):0x9a6a40;m.box(0,0,0,3.4,2,2.8,b);if(k!=='is')for(let i=0;i<5;i++)m.box(0,i*.4+.15,0,3.5,.1,2.9,0x7f5532);m.box(0,0,1.43,.8,1.5,.08,0x4a3020);m.glow(()=>m.box(1.1,.8,1.43,.6,.6,.08,0xffe9a8));roof(m,2,4,3.4,1.5,k==='ca'?0x3f6a50:k==='is'?0x4f6a40:0xf2f8fc);return}
  if(k==='us'){m.box(0,0,0,3.4,2.4,2.8,pick(m,[0xb07a4c,0xa06a44,0xc08c58]));m.box(0,2.4,1.35,3.6,1.1,.16,0x9a6238);m.box(0,1.9,2,3.6,.1,1.3,0x8a5630);for(const x of[-1.6,1.6])m.box(x,0,2.5,.12,1.9,.12,0x7a4c2c);m.box(0,0,1.43,.9,1.6,.08,0x5a3420);m.box(0,2.7,1.45,1.9,.45,.06,0xf4e4b8);return}
  if(k==='br'||k==='hw'||k==='ke'||k==='au0'){m.cyl(0,0,0,1.6,1.5,1.7,k==='ke'?0xc08a58:0xa87c4a,10,{j:.02});m.cyl(0,1.6,0,2.3,.1,1.9,k==='ke'?0xc9a860:0xb89a50,10,{j:.06});m.box(0,0,1.52,.8,1.3,.1,0x4a3020);return}
  if(k==='au'){m.ball(0,1.1,0,1.7,pick(m,[0xffd8c8,0xffe8b0,0xd8e0ff]),{n:9,m:6,j:.05});m.cyl(0,2.5,0,.4,.02,1,0xff9aa8,7);m.box(0,0,1.55,.8,1.4,.2,0x4a6a8a);m.ball(-1,1.6,1.2,.25,0xfff4b0,{n:7,m:4,j:0});m.ball(1,1.6,1.2,.25,0xfff4b0,{n:7,m:4,j:0});return}
  if(k==='pe'){m.box(0,0,0,3.2,1.9,2.6,0xa89a86,0,0,0,.95);for(let i=0;i<5;i++)m.box(-1.2+i*.6,i%2*.5+.2,1.31,.5,.4,.05,0x978a78);m.box(0,0,1.32,.7,1.3,.06,0x4a3828);roof(m,1.8,3.8,3.2,1.5,0xc9a860);return}
  m.box(0,0,0,3,2.4,2.6,0xb0a898);roof(m,2.4,3.6,3.2,1.2,0x7a6a80)},
};
const P0=()=>{};
// 屋根(前後にさがる)。curl=はしが上がる
function roof(m,y,w,d,h,c,curl=0){m.quad([-w/2,y,d/2],[w/2,y,d/2],[w/2-.2,y+h,0],[-w/2+.2,y+h,0],c);m.quad([w/2,y,-d/2],[-w/2,y,-d/2],[-w/2+.2,y+h,0],[w/2-.2,y+h,0],c);m.tri([w/2-.2,y,d/2-.25],[w/2-.2,y,-d/2+.25],[w/2-.35,y+h-.05,0],0xe8dcc4);m.tri([-w/2+.2,y,-d/2+.25],[-w/2+.2,y,d/2-.25],[-w/2+.35,y+h-.05,0],0xe8dcc4);m.box(0,y+h-.08,0,w-.2,.2,.3,c);if(curl)for(const s of[-1,1])for(const z of[-1,1])m.cyl(s*w/2*.97,y-.05,z*d/2*.97,.14,.02,.6,c,4,{rz:-s*.6,rx:z*.6})}
export const roofOf=roof;

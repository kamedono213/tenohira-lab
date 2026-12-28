// 料理の理科: 本当の 温度の 計算。長さ m・時間 秒・温度 ℃。値の 出典は credits.html
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
// ---- たまご: 球の 中を 熱が 伝わる(1.4e-7 m²/s)。白身は 70℃30分で 流れなくなる・75〜80℃で 固まる。黄身は 65〜70℃で 固まる
export class Egg{constructor(R=.0225){this.R=R;this.n=16;this.d=R/this.n;this.T=new Float64Array(this.n+1).fill(8);this.s=new Float64Array(this.n+1);this.ry=.69}
 yolk(i){return i/this.n<this.ry}
 step(dt,Tw,h=600){const{n,d,T}=this,a=1.4e-7,m=Math.max(1,Math.ceil(dt/(d*d/a*.16))),k=dt/m,c=a*k/(d*d);for(let q=0;q<m;q++){let p=T[0];T[0]+=6*c*(T[1]-T[0]);for(let i=1;i<n;i++){const o=T[i];T[i]+=c*((T[i+1]-2*o+p)+(T[i+1]-p)/i);p=o}const bi=h*d/.55;T[n]=(T[n-1]+bi*Tw)/(1+bi);for(let i=0;i<=n;i++){const Y=this.yolk(i),r=Y?Math.exp((Math.min(T[i],95)-70)/2.8)/380:Math.exp((Math.min(T[i],95)-70)/2.45)/1500;this.s[i]=Math.min(3,this.s[i]+r*k)}}}
 get white(){let s=0,n=0;for(let i=0;i<=this.n;i++)if(!this.yolk(i)){s+=cl(this.s[i]);n++}return s/n}
 get yk(){let s=0,w=0;for(let i=0;i<=this.n;i++)if(this.yolk(i)){const v=(i+.5)**2;s+=v*cl(this.s[i]);w+=v}return s/w}
 get mid(){return cl(this.s[0])}
 kind(){const w=this.white,y=this.yk,m=this.mid;if(w<.25&&y<.25)return'nama';if(w>.88)return y>.9?'kata':'han';if(y>.5&&w>.12)return'on';return'toro'}}
// なべの 湯: 火の 強さ 0..1、ふっとうは 100℃
export const water=(T,fire,dt)=>Math.min(100,T+dt*.0035*(fire*160-(T-20)));export const panT=(T,fire,dt)=>T+(25+fire*320-T)*(1-Math.exp(-dt/28));
// ---- フライパン: 板の 中を 熱が 伝わる。下が ナベ、上は 空気か ふたの 湯気
export class Slab{constructor(L,{T0=10,a=1.8e-7,k=.45,wet=.62}={}){this.L=L;this.n=12;this.d=L/this.n;this.T=new Float64Array(this.n+1).fill(T0);this.B=[0,0];this.P=0;this.k=k;this.a=a;this.side=0;this.S=[0,0]}
 step(dt,Tp,lid=0){const{n,d,T,a}=this,m=Math.max(1,Math.ceil(dt/(d*d/a*.3))),q=dt/m,c=a*q/(d*d);for(let s=0;s<m;s++){let p=T[0];for(let i=1;i<n;i++){const o=T[i];T[i]=Math.min(100,o+c*(T[i+1]-2*o+p));p=o}
   const hp=320*d/this.k,ht=(lid?260:12)*d/this.k,Ta=lid?98:25;const S=(T[1]+hp*Tp)/(1+hp);T[0]=Math.min(S,100);T[n]=Math.min(100,(T[n-1]+ht*Ta)/(1+ht));
   // 焼き色: 表面の 水が とんで 140℃を こえると 進む
   this.S[this.side]+=(cl(Tp-100,0,60)/60-this.S[this.side])*q/40;const Ts=100+(Tp-100)*.62*this.S[this.side];if(Ts>125)this.B[this.side]+=q*Math.pow(2,(Ts-146)/11)/85;
   const x=this.min;if(x>60)this.P+=q/60*kill(x)}}
 flip(){this.T.reverse();this.side^=1}get mid(){return this.T[this.n/2]}get min(){return Math.min(...this.T.subarray(3,this.n-2))}}
// 食中毒の 予防: 75℃1分と 同じ 効きめ(厚生労働省 70℃3分・69℃4分・68℃5分・67℃8分・66℃11分・65℃15分)
const KT=[[65,15],[66,11],[67,8],[68,5],[69,4],[70,3],[75,1]];
export const mins=T=>{if(T<65)return Infinity;if(T>=75)return 1;for(let i=1;i<KT.length;i++)if(T<=KT[i][0]){const[a,x]=KT[i-1],[b,y]=KT[i];return x+(y-x)*(T-a)/(b-a)}return 1};
export const kill=T=>{const m=mins(T);return m===Infinity?0:1/m};
export const iro=b=>b<.35?'shiro':b<1.9?'kitsune':b<3?'koi':'koge';
// ---- パン: こねる→ふくらむ(こう母)→焼く
export const yeast=T=>T<=2||T>=58?0:T<38?Math.pow((T-2)/36,1):T<45?1-(T-38)*.05:.65*(58-T)/13;
export class Bread{constructor(){this.net=0;this.gas=0;this.live=1;this.T=24;this.over=0;this.crust=0;this.mid=24;this.old=0;this.set=0}
 knead(x){this.net=cl(this.net+x)}
 rise(min,T){for(let q=min;q>0;q-=1){const k=Math.min(1,q);this.T+=(T-this.T)*(1-Math.exp(-k/25));if(this.T>52)this.live=Math.max(0,this.live-k*(this.T-50)/22);this.gas+=k*yeast(this.T)*this.live/46;this.old+=k*yeast(this.T)/46}}
 get size(){const g=Math.min(this.gas,2.4),h=.25+.75*this.net;return 1+g*h*(this.gas>1.75?Math.max(.45,1-(this.gas-1.75)*.9):1)}
 bake(min,To){for(let q=min;q>0;q-=.25){const k=Math.min(.25,q);this.mid+=(99-this.mid)*(1-Math.exp(-k/5*(To/190)));if(this.mid<56)this.gas=Math.min(2.4,this.gas+k*.05*this.live);this.set=cl((this.mid-60)/22);this.crust+=k*Math.pow(2,(To-190)/16)/14*cl((this.mid-45)/25)}}
 kind(){if(this.mid<92)return'nama';if(this.crust>1.7)return'koge';if(this.crust<.35)return'usui';if(this.size<1.6)return'katai';if(this.gas>1.95)return'shibomu';return'ok'}}
// ---- アイス: 氷と 塩。塩水の 凍る温度(23.3%で −21.1℃)
const SL=[[0,0],[5,-3.05],[10,-6.56],[15,-10.9],[20,-16.5],[23.3,-21.1]];
export const brine=w=>{w=cl(w,0,23.3);for(let i=1;i<SL.length;i++)if(w<=SL[i][0]){const[a,x]=SL[i-1],[b,y]=SL[i];return x+(y-x)*(w-a)/(b-a)}return-21.1};
export const saltT=(salt,ice)=>brine(100*salt/(salt+ice));
export class Ice{constructor(){this.T=8;this.f=0;this.air=0;this.big=0;this.still=0}
 step(sec,Tb,shake){const h=(.0011+.0034*shake)*sec;if(this.T>-2||Tb>=-2&&this.f<=0){this.T+=(Tb-this.T)*(1-Math.exp(-h*2.2));if(this.T<-2&&Tb<-2)this.T=-2}else{const T0=-2/(1-Math.min(.85,this.f));this.T=Math.max(T0,-18);const df=(this.T-Tb)*h*.085;const g=Math.max(0,df);this.f=cl(this.f+df,0,.9);if(g){this.big+=g*(1-cl(shake*1.35));this.air=cl(this.air+shake*g*.9)}}}
 get rough(){return this.f?cl(this.big/Math.max(.05,this.f)):0}
 kind(){return this.f<.5?'eki':this.rough>.45?'shari':'ok'}}
// ---- まぜる: 油の つぶの 大きさ(マイクロメートル)
export class Mix{constructor(yolk=1,base=22,jar=0){this.jar=jar;/* びんを ふる 時は、少しずつ 入れなくても まざる */this.y=yolk;this.w=base;this.oil=0;this.free=0;this.d=600;this.split=0}
 pour(ml){this.free+=ml}
 whisk(sec,v){const cap=(this.y?.9:.35)*(3+this.oil*.12)*v*sec*(this.jar?3:1.3),limit=this.w*4.6*(this.y?1:.25);let t=Math.min(this.free,cap,Math.max(0,limit-this.oil));this.free-=t;this.oil+=t;if(this.y&&!this.jar&&this.free>13+this.oil*.6)this.split=cl(this.split+sec*.35);if(this.y&&this.free<2)this.split=cl(this.split-sec*.06*v);const goal=this.split>.5?300:this.y?5:60;this.d+=(goal-this.d)*(1-Math.exp(-sec*v*(this.y?.95:.8)))}
 rest(sec){if(!this.y||this.split>.5){const b=this.oil*(1-Math.exp(-sec/7));this.oil-=b;this.free+=b;this.d+=(600-this.d)*(1-Math.exp(-sec/5))}}
 get frac(){return this.oil/(this.oil+this.w)}
 kind(){return this.split>.5?'split':this.frac>=.65&&this.d<12&&this.free<3?'ok':'yet'}}
// 生クリーム: 冷たいと 油の つぶが あわを ささえる。まぜすぎると バター
export class Cream{constructor(T=5){this.T=T;this.v=0}whisk(sec,v,Tb){this.T+=(Tb-this.T)*(1-Math.exp(-sec/14));this.v+=sec*v*.085*(this.T<10?1:Math.max(.12,1-(this.T-10)*.09))}get size(){return this.v<1.3?1+Math.min(1,this.v):Math.max(1.05,2-(this.v-1.3)*1.9)}kind(){return this.v<.75?'yet':this.v<1.35?'ok':'butter'}}
// ---- お題
export const KIND=['tamago','yaku','pan','ice','maze'],NAME={tamago:'たまご',yaku:'焼く',pan:'パン',ice:'アイス',maze:'まぜる'};
export const DISH={tamago1:'かたゆで たまご',tamago2:'半熟 たまご',tamago3:'温泉 たまご',yaku1:'ホットケーキ',yaku2:'ハンバーグ',yaku3:'ぶあつい ハンバーグ',pan1:'まるパン',pan2:'朝の パン',pan3:'パンの なぞ',ice1:'アイス',ice2:'なめらか アイス',ice3:'アイスの なぞ',maze1:'ドレッシング',maze2:'マヨネーズ',maze3:'ホイップ クリーム'};
export const DISHES=Object.keys(DISH);

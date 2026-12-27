// 電気工作の 記録。done[種類]=[段1,2,3](1=できた 2=まちがいなし) / made[お題]=1 / again[お題]=まちがえた
import{S,save}from'./state.js';import*as D from'./kousaku.js';
const K=()=>S.kousaku,Z=[0,0,0];export const KIND=['bread','yaku','handa','tester','micon'];
export const kou={n:()=>Object.keys(K().made).length,max:D.TASKS.length+D.MICON.flat().length+9,made:id=>!!K().made[id],stars:k=>K().done[k]||Z,
 make(id,m){K().made[id]=1;if(!m)delete K().again[id];save()},miss(id){K().again[id]=1;save()},again:id=>!!K().again[id],
 star(k,L,m){const d=[...(K().done[k]||Z)];d[L-1]=Math.max(d[L-1],m?1:2);K().done[k]=d;save()},
 // その段の お題を、まちがえた → まだ → できた の順に
 order:L=>[...L].sort((a,b)=>(kou.again(b.id)-kou.again(a.id))||(kou.made(a.id)-kou.made(b.id)))};

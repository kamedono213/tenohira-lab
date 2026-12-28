// 料理の理科の 記録。done[種類]=[段1,2,3](1=できた 2=まちがいなし) / made[料理]=作った回数 / again[料理]=まちがえた
import{S,save}from'./state.js';import*as D from'./ryouri.js';
const K=()=>S.ryouri,Z=[0,0,0];
export const ryo={n:()=>Object.keys(K().made).length,max:D.DISHES.length,made:id=>!!K().made[id],stars:k=>K().done[k]||Z,again:id=>!!K().again[id],
 make(id,m){K().made[id]=(K().made[id]||0)+1;if(m)K().again[id]=1;else delete K().again[id];save()},
 star(k,L,m){const d=[...(K().done[k]||Z)];d[L-1]=Math.max(d[L-1],m?1:2);K().done[k]=d;save()}};

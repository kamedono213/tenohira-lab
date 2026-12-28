// 顕微鏡の世界の 記録。done[種類]=[段1,2,3](1=できた 2=まちがいなし) / seen[写真]=1 / again[問題]=まちがえた
import{S,save}from'./state.js';import*as D from'./kenbi.js';
const K=()=>S.kenbi,Z=[0,0,0];
export const ken={n:()=>D.KIND.reduce((a,k)=>a+(K().done[k]||Z).filter(Boolean).length,0),max:15,stars:k=>K().done[k]||Z,seen:id=>!!K().seen[id],again:id=>!!K().again[id],
 see(id){if(!K().seen[id]){K().seen[id]=1;save()}},miss(id,m=1){if(m)K().again[id]=1;else delete K().again[id];save()},
 star(k,L,m){const d=[...(K().done[k]||Z)];d[L-1]=Math.max(d[L-1],m?1:2);K().done[k]=d;save()}};

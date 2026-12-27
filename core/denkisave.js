// 電気の回路の 記録。done[種類]=[段1,2,3](1=できた 2=まちがいなし) / no[問題]=いちばん上の段 / ex[問題]=合格の 秒 / bad[欠陥]=回数 / again[問題]
import{S,save}from'./state.js';import*as D from'./denki.js';import{shuf}from'./dino.js';D.setMix(shuf);
const K=()=>S.denki,up=(o,k,v)=>{o[k]=Math.max(o[k]||0,v)};
export const denki={n:()=>Object.keys(K().no).length+Object.keys(K().ex).length+['denchi','zu'].reduce((a,k)=>a+(K().done[k]||[]).filter(Boolean).length,0),
 miss(n,k){K().bad[k]=(K().bad[k]||0)+1;K().again[n]=1;save()},fail(n){K().again[n]=1;save()},
 star(id,L,m){const d=[...(K().done[id]||[0,0,0])];d[L-1]=Math.max(d[L-1],m?1:2);K().done[id]=d;save()},
 finish(n,L,exam,m,sec){if(exam){const o=K().ex[n];K().ex[n]=o?Math.min(o,Math.round(sec)):Math.round(sec);const c=Object.keys(K().ex).length;this.star('exam',c>=13?3:c>=5?2:1,m);if(c>=5)this.star('exam',1,m)}else{up(K().no,n,L);this.star('hai',L,m)}if(!m)delete K().again[n];save()},
 stars:id=>K().done[id]||[0,0,0],no:n=>K().no[n]||0,ex:n=>K().ex[n]||0,again:n=>!!K().again[n],
 weak:()=>Object.entries(K().bad).sort((a,b)=>b[1]-a[1]).slice(0,3).map(a=>a[0]),
 // つぎの おすすめ: まちがえた → まだ → 番号順
 next(ex){const a=D.Q.map(q=>q.n);return a.find(n=>this.again(n)&&(ex?!K().ex[n]:1))||a.find(n=>ex?!K().ex[n]:!K().no[n])||a[Math.random()*13|0]}};

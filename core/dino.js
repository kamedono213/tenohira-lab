// 恐竜の発掘: 恐竜の数字と、記録・問題。数字と場所の出典は credits.html
import{S,save}from'./state.js';
// len=長さm(見つかった骨や 研究から) ma=何百万年前[古い,新しい] pl=見つかった所 era=時代 rock=地層の色 f=分かる事
export const B={
 tric:{n:'トリケラトプス',len:8.5,ma:[69,66],pl:'アメリカ',st:'ワイオミング州',era:'白亜紀',rock:[0xb8a68a,0x8a7a68,0xcbb898,0x9c8468],f:['名前の 意味は「3本の 角が ある 顔」','首を かこむ 大きな えりかざりは、骨で できている']},
 steg:{n:'ステゴサウルス',len:7,ma:[155,145],pl:'アメリカ',st:'コロラド州',era:'ジュラ紀',rock:[0xb07a5a,0x8a9a86,0xc49a74,0x9a5f4a],f:['背中の 骨の 板は 17〜22まい','しっぽの 先に 長い とげが 4本 ある']},
 kamu:{n:'カムイサウルス',len:8,ma:[72,70],pl:'日本',st:'北海道 むかわ町',era:'白亜紀',rock:[0x8a8f94,0x6a7078,0x9ea4a4,0x5c6068],f:['名前は アイヌ語の「カムイ（神）」から','骨の 重さで 80％が 見つかった']},
 trex:{n:'ティラノサウルス',len:12,ma:[69,66],pl:'アメリカ',st:'サウスダコタ州',era:'白亜紀',rock:[0xa89a80,0x7c7468,0xc4b490,0x8c7c68],f:['いちばん よく 残った「スー」は、頭だけで 1.4m','「スー」は 27〜33才くらいまで 生きた']},
 rapt:{n:'ベロキラプトル',len:1.9,ma:[75,71],pl:'モンゴル',st:'ゴビさばく',era:'白亜紀',rock:[0xd08a54,0xb8683c,0xe0a870,0xa85a34],f:['大きさは 七面鳥くらい','プロトケラトプスと 戦った 形の 化石が ある']},
 fuku:{n:'フクイラプトル',len:4.3,ma:[125,115],pl:'日本',st:'福井県 勝山市',era:'白亜紀',rock:[0x8c8a80,0x6c6c66,0xa8a494,0x5c5a56],f:['名前の 意味は「福井の どろぼう」','手に 大きくて 平たい つめが あった']},
 brac:{n:'ブラキオサウルス',len:20,ma:[154,153],pl:'アメリカ',st:'コロラド州',era:'ジュラ紀',rock:[0xb4826a,0x94a08c,0xcaa488,0xa06a58],f:['後ろ足より 前足の 方が 長い','はじめに 見つかった 骨は、体の 20％だけ']},
 spin:{n:'スピノサウルス',len:14,ma:[100,94],pl:'エジプト',st:'バハリヤ',era:'白亜紀',rock:[0xd8b880,0xb89058,0xe8cc98,0xc8a068],f:['背中の 骨は 1.65m いじょうも のびていた','はじめの 化石は、戦争で なくなった']}};
export const KEYS=Object.keys(B),GROUP=[['tric','steg','kamu'],['trex','rapt','fuku'],['brac','spin']];
export const lv=k=>GROUP.findIndex(g=>g.includes(k))+1;
export const oku=ma=>ma>=100?`${Math.floor(ma/100)}億${ma%100?(ma%100)*100+'万':''}年前`:`${ma*100}万年前`;
export const dino={dug:k=>!!S.dino.dug[k],built:k=>S.dino.built[k]||0,n:()=>KEYS.filter(dino.built).length,
 dig(k,crack){S.dino.dug[k]=Math.max(S.dino.dug[k]||0,crack?1:2);save()},
 // できあがり。組が そろったら 星
 build(k,miss){S.dino.built[k]=Math.max(S.dino.built[k]||0,miss?1:2);const d=[...(S.dino.done.hori||[0,0,0])];GROUP.forEach((g,i)=>{if(g.every(dino.built))d[i]=1});S.dino.done.hori=d;save()},
 finish(id,L,miss){const d=[...(S.dino.done[id]||[0,0,0])];d[L-1]=Math.max(d[L-1],miss?1:2);S.dino.done[id]=d;save()},stars:id=>S.dino.done[id]||[0,0,0]};
export const missed=(k,on)=>{if(on)S.dino.again[k]=1;else delete S.dino.again[k];save()};
export const shuf=(A,r=Math.random)=>{A=[...A];for(let i=A.length-1;i>0;i--){const j=r()*(i+1)|0;[A[i],A[j]]=[A[j],A[i]]}return A};
const ask=(pool,n,r)=>{const L=shuf(pool,r),ag=L.filter(k=>S.dino.again[k]);return[...new Set([...ag,...L])].slice(0,n)};
// 頭の骨・足あと…ではなく 骨の 一部から: だれの 骨?  段1=頭 2=頭と体の一部(5つから) 3=体の一部だけ
export const SAME=[['trex','fuku'],['trex','rapt'],['fuku','rapt']];// 形が にていて 一部では 見分けにくい組
export const clash=(a,b,part)=>SAME.some(p=>p.includes(a)&&p.includes(b));
export const PARTQ={tric:['skull'],steg:['plates','skull'],kamu:['skull'],trex:['skull','arms'],rapt:['skull'],fuku:['skull'],brac:['neck','skull'],spin:['ribs','skull']};
export function quiz(L,r=Math.random){return ask(KEYS,3,r).map(a=>{const n=[3,4,5][L-1],o=[a];for(const k of shuf(KEYS,r))if(o.length<n&&!o.includes(k)&&o.every(q=>!clash(q,k)))o.push(k);const P=PARTQ[a];return{a,part:L===3?P[0]:'skull',opt:shuf(o,r)}})}
// 地層に ならべる: はっきり 時代が ちがう物だけ
export const LAYER=[['tric','trex'],['rapt','kamu'],['spin'],['fuku'],['steg','brac']];
export function strata(L,r=Math.random){const n=[3,4,5][L-1],pick=LAYER.map(g=>{const a=g.filter(k=>S.dino.again['j_'+k]);return shuf(a.length?a:g,r)[0]}),keep=L===3?pick:(()=>{const a=pick.filter(k=>S.dino.again['j_'+k]),q=[...new Set([...a,...shuf(pick,r)])].slice(0,n);return pick.filter(k=>q.includes(k))})();return keep}

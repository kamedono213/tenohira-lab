// 恐竜の発掘: 恐竜の数字と、記録・問題。数字と場所の出典は credits.html
import{S,save}from'./state.js';
// len=長さm(形の 大きさ) lenT=文で 出す長さ ma=何百万年前[古い,新しい] maT=文で 出す時代 pl=国 st=場所 ll=[経度,緯度] yr=見つかった年 no=化石の 名前 hv=見つかった骨
// rock=地層の色 land=土地の 景色 f=分かる事。出典は credits.html
export const B={
 tric:{n:'トリケラトプス',len:8.5,ma:[69,66],pl:'アメリカ',st:'モンタナ州',ll:[-107,47.2],yr:2014,no:'ホリダス',hv:'体の 骨の 85％',era:'白亜紀',rock:[0xb8a68a,0x8a7a68,0xcbb898,0x9c8468],land:'bad',f:['名前の 意味は「3本の 角が ある 顔」','首を かこむ 大きな えりかざりは、骨で できている']},
 steg:{n:'ステゴサウルス',len:7,ma:[155,145],pl:'アメリカ',st:'ワイオミング州 シェル',ll:[-107.8,44.6],yr:2003,no:'ソフィー',hv:'体の 骨の 85％',era:'ジュラ紀',rock:[0xb07a5a,0x8a9a86,0xc49a74,0x9a5f4a],land:'bad',f:['背中の 骨の 板は 17〜22まい','しっぽの 先に 長い とげが 4本 ある']},
 kamu:{n:'カムイサウルス',len:8,ma:[72,70],pl:'日本',st:'北海道 むかわ町',ll:[142.1,42.7],yr:2003,no:'むかわ竜',hv:'骨の 重さで 80％',era:'白亜紀',rock:[0x8a8f94,0x6a7078,0x9ea4a4,0x5c6068],land:'mori',f:['名前は アイヌ語の「カムイ（神）」から','海だった 所の 地層から 見つかった']},
 igua:{n:'イグアノドン',len:9,lenT:'およそ 9〜11m',ma:[130,120],pl:'ベルギー',st:'ベルニサールの 炭鉱',ll:[3.65,50.5],yr:1878,no:'ベルニサールの 群れ',hv:'ほとんど 全部',era:'白亜紀',rock:[0x4a4c50,0x34363a,0x6a665e,0x2a2a2e],land:'mine',f:['地下 322mの 炭鉱で、30頭 いじょう 見つかった','親指が 大きな とげに なっている']},
 nipp:{n:'ニッポニテス',len:.09,lenT:'およそ 5〜10cm',ma:[92,88],pl:'日本',st:'北海道 小平町',ll:[141.8,44.1],yr:1904,no:'アンモナイト',hv:'からが 丸ごと',era:'白亜紀',rock:[0x7c8078,0x5e625c,0x969a90,0x4e524e],land:'mori',small:1,sea:1,f:['名前の 意味は「日本の 石」','10月15日は「化石の日」。ニッポニテスが 発表された日']},
 olen:{n:'オレノイデス',len:.09,lenT:'およそ 5〜9cm',ma:[505,505],maT:'およそ 5億年前',pl:'カナダ',st:'スティーブン山',ll:[-116.4,51.4],yr:1887,yrT:'1887年に 発表',no:'三葉虫',hv:'体が 丸ごと',era:'カンブリア紀',rock:[0x6c7076,0x50545c,0x84888c,0x44484e],land:'yama',small:1,sea:1,f:['三葉虫の なかま。海の 底を 歩いていた','足や しょっかくまで 残った 化石が ある']},
 trex:{n:'ティラノサウルス',len:12,ma:[69,66],pl:'アメリカ',st:'サウスダコタ州 フェイス',ll:[-102,45],yr:1990,no:'スー',hv:'骨の 重さで 90％',era:'白亜紀',rock:[0xa89a80,0x7c7468,0xc4b490,0x8c7c68],land:'bad',f:['いちばん よく 残った「スー」は、頭だけで 1.4m','「スー」は 28才くらいまで 生きた']},
 rapt:{n:'ベロキラプトル',len:1.9,ma:[75,71],pl:'モンゴル',st:'ゴビさばく',ll:[104,44.2],yr:1971,no:'戦う 恐竜',hv:'ほとんど 全部',era:'白亜紀',rock:[0xd08a54,0xb8683c,0xe0a870,0xa85a34],land:'suna',f:['大きさは 七面鳥くらい','プロトケラトプスと 戦った 形の まま 見つかった']},
 fuku:{n:'フクイラプトル',len:4.3,ma:[125,115],pl:'日本',st:'福井県 勝山市',ll:[136.5,36.1],yr:1988,no:'北谷の 化石',hv:'あご・歯・手・足など',era:'白亜紀',rock:[0x8c8a80,0x6c6c66,0xa8a494,0x5c5a56],land:'mori',f:['名前の 意味は「福井の どろぼう」','手に 大きくて 平たい つめが あった']},
 cryo:{n:'クリオロフォサウルス',len:6.5,lenT:'およそ 6〜7m',ma:[190,183],maT:'およそ 1億9000万年前',pl:'南極',st:'カークパトリック山',ll:[166,-84.3],yr:1991,no:'あだ名 エルビサウルス',hv:'頭の うしろ・背骨・足など',era:'ジュラ紀',rock:[0x6e7480,0x565c68,0x868c96,0x4a5058],land:'yuki',f:['名前の 意味は「こおった とさかの トカゲ」','その ころの 南極は、氷の 無い 森だった']},
 futa:{n:'フタバサウルス',len:8,lenT:'およそ 6.4〜9.2m',ma:[85,85],pl:'日本',st:'福島県 いわき市',ll:[140.95,37.15],yr:1968,no:'フタバスズキリュウ',hv:'頭の 一部・胴・ひれ',era:'白亜紀',rock:[0x8a8c86,0x6c6e6a,0xa4a69c,0x5c605c],land:'mori',sea:1,f:['見つけたのは、高校2年生','恐竜では なく、海の は虫類「首長竜」']},
 naum:{n:'ナウマンゾウ',len:4.65,hi:2.5,ma:[.12,.12],maT:'およそ 12万年前',pl:'日本',st:'北海道 幕別町',ll:[143.3,42.5],yr:1969,no:'忠類の ゾウ',hv:'体の 骨 47こ（頭は 無い）',era:'氷河時代',rock:[0x8a7458,0x6a5844,0xa48c6c,0x584a3a],land:'mori',cold:1,f:['道の 工事で、はじめに 歯が 見つかった','日本で 1頭分の 骨が まとまって 出た']},
 brac:{n:'ブラキオサウルス',len:20,ma:[154,153],pl:'アメリカ',st:'コロラド州',ll:[-108.6,39.1],yr:1900,no:'はじめの 1頭',hv:'体の 20％だけ',era:'ジュラ紀',rock:[0xb4826a,0x94a08c,0xcaa488,0xa06a58],land:'bad',f:['後ろ足より 前足の 方が 長い','うでの 骨が 長すぎて、はじめは 足と まちがえた']},
 spin:{n:'スピノサウルス',len:14,ma:[100,94],pl:'エジプト',st:'バハリヤ',ll:[28.9,28.3],yr:1912,no:'はじめの 1頭',hv:'下あご・背骨・あばら',era:'白亜紀',rock:[0xd8b880,0xb89058,0xe8cc98,0xc8a068],land:'suna',f:['背中の 骨は 1.65m いじょうも のびていた','はじめの 化石は、戦争で なくなった']},
 tamb:{n:'タンバティタニス',len:14,ma:[110,110],pl:'日本',st:'兵庫県 丹波市',ll:[135.05,35.07],yr:2006,no:'丹波竜',hv:'しっぽ・あばら・腰など',era:'白亜紀',rock:[0x9a5e4a,0x7a4a3c,0xb47a60,0x6a4034],land:'mori',f:['川の 岸で、2人の 地学 好きが 見つけた','しっぽの 下に 長い とげの 骨が ならぶ']},
 arge:{n:'アルゼンチノサウルス',len:32,lenT:'およそ 30〜35m',ma:[96,92],pl:'アルゼンチン',st:'プラサ・ウインクル',ll:[-69.2,-38.9],yr:1987,no:'はじめの 1頭',hv:'背骨・腰・すねの 骨',era:'白亜紀',rock:[0xb46a4c,0x8e5240,0xcc8a64,0x7a4638],land:'kusa',f:['いちばん 大きな 陸の 動物の ひとつ','見つけた人は、木の 化石だと 思った']},
 mamm:{n:'ケナガマンモス',len:4.4,hi:2.8,ma:[.04,.04],maT:'数万年前',pl:'ロシア',st:'レナ川の 河口',ll:[129.3,71.8],yr:1799,no:'アダムスの マンモス',hv:'きばと 前足 1本の ほか 全部',era:'氷河時代',rock:[0x7c7468,0x5c564e,0xa8b4bc,0x4c4842],land:'kori',cold:2,f:['こおった 地面の 中から、毛や 皮ふも 見つかった','組み立てた時、きばを 左右 まちがえて 付けた']},
 mutt:{n:'ムッタブラサウルス',len:8,ma:[96,96],pl:'オーストラリア',st:'ムッタブラ',ll:[144.5,-22.6],yr:1963,no:'はじめの 1頭',hv:'頭・背骨・腰・足の 一部',era:'白亜紀',rock:[0xb87848,0x94603c,0xd49a68,0x80523a],land:'kusa',f:['牧場の 人が 川の そばで 見つけた','鼻の 上が もり上がっている']}};
export const JP=['kamu','nipp','fuku','futa','naum','tamb'],NOT=['nipp','olen','futa','naum','mamm'];// 日本の 発掘地 / 恐竜では ない
export const KEYS=Object.keys(B),GROUP=[['tric','steg','kamu','igua','nipp','olen'],['trex','rapt','fuku','cryo','futa','naum'],['brac','spin','tamb','arge','mamm','mutt']],OLD=['tric','steg','kamu','trex','rapt','fuku','brac','spin'];
export const lv=k=>GROUP.findIndex(g=>g.includes(k))+1;
export const oku=ma=>ma<1?`${Math.round(ma*100)}万年前`:ma>=100?`${Math.floor(ma/100)}億${ma%100?(ma%100)*100+'万':''}年前`:`${ma*100}万年前`;
export const dino={dug:k=>!!S.dino.dug[k],built:k=>S.dino.built[k]||0,n:()=>KEYS.filter(dino.built).length,sets:()=>GROUP.map(g=>g.every(dino.built)),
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
export function quiz(L,r=Math.random){return ask(OLD,3,r).map(a=>{const n=[3,4,5][L-1],o=[a];for(const k of shuf(OLD,r))if(o.length<n&&!o.includes(k)&&o.every(q=>!clash(q,k)))o.push(k);const P=PARTQ[a];return{a,part:L===3?P[0]:'skull',opt:shuf(o,r)}})}
// 地層に ならべる: はっきり 時代が ちがう物だけ
export const LAYER=[['tric','trex'],['rapt','kamu'],['spin'],['fuku'],['steg','brac']];
export function strata(L,r=Math.random){const n=[3,4,5][L-1],pick=LAYER.map(g=>{const a=g.filter(k=>S.dino.again['j_'+k]);return shuf(a.length?a:g,r)[0]}),keep=L===3?pick:(()=>{const a=pick.filter(k=>S.dino.again['j_'+k]),q=[...new Set([...a,...shuf(pick,r)])].slice(0,n);return pick.filter(k=>q.includes(k))})();return keep}

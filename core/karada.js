// 体の中: 骨・筋肉・内臓の名前と、記録・出題。骨と筋肉の名前・説明は KaradaPuzzle(確かめ済み)から
import{S,save}from'./state.js';import{shuf}from'./dino.js';
// 部品: [名前, 説明, 形の部品…]。形の部品の L/R は「*」で左右 両方
const HEAD=['zentou','toucho','koutou','sokutou','chouke','kyoko','jogaku','bikotsu'];
export const P={
 // 小学生
 h1:['頭の骨','脳を 守っている かたい骨',...HEAD,'kagaku'],h2:['むねの骨','かごの形で 心臓や 肺を 守る','rokkotsu*','rokunan','kyokotsu','kenjo'],h3:['せぼね','小さな骨が たてに つながって 体を ささえる','keitsui','kyotsui','yotsui','tsuikan'],h4:['こしの骨','おなかの下で 内臓を 下から ささえる','kankotsu*','senkotsu'],h5:['うでの骨','かたから ひじまでの 太い骨','jowan*'],h6:['あしの骨','足のつけねから ひざまで。いちばん長い骨','daitai*'],
 // 中学生
 zugai:['頭蓋骨','脳を守る骨。いくつもの骨が 組み合わさっている',...HEAD],kagaku:['下顎骨','下あごの骨。関節で動く','kagaku'],sakotsu:['鎖骨','胸骨と 肩甲骨を つなぐ、ゆるいS字の骨','sakotsu*'],kenko:['肩甲骨','せなか側の 逆三角形の 平たい骨','kenko*'],kyokotsu:['胸骨','むねの まん中の、たてに長い 平たい骨','kyokotsu','kenjo'],rokkotsu:['ろっ骨','左右 12対。心臓と 肺を 守る','rokkotsu*','rokunan'],sebone:['背骨','椎骨が たてに 積み重なった柱','keitsui','kyotsui','yotsui','tsuikan'],kotsuban:['骨盤','たらいのような形。内臓を 下から ささえる','kankotsu*','senkotsu'],jowan:['上腕骨','かたから ひじまでの骨','jowan*'],tou:['橈骨','ひじから手首の2本のうち、親指側','tou*'],shaku:['尺骨','ひじから手首の2本のうち、小指側','shaku*'],shikotsu:['指骨','手の指の骨。親指は2個、ほかは3個ずつ','shikotsu*'],daitai:['大腿骨','ももの骨。いちばん長くて太い','daitai*'],shitsugai:['膝蓋骨','ひざの お皿','shitsugai*'],kei:['脛骨','すねの2本のうち、内側の太い骨','kei*'],hi:['腓骨','すねの2本のうち、外側の細い骨','hi*'],sokkonA:['足根骨','かかとや 足首の 7個の骨','sokkon*','kyo*'],
 // 高校生
 zentou:['前頭骨','おでこの骨','zentou'],sokutou:['側頭骨','頭の横、耳のまわりの骨','sokutou'],kyoko:['頬骨','ほお骨。目の下の 外側','kyoko'],jogaku:['上顎骨','上あごの骨。上の歯が 生えている','jogaku'],bikotsu:['鼻骨','鼻すじの 上の部分の 小さな骨','bikotsu'],keitsui:['頸椎','首の背骨。7個','keitsui'],kyotsui:['胸椎','むねの背骨。12個。ろっ骨と つながる','kyotsui'],yotsui:['腰椎','こしの背骨。5個。いちばん太い','yotsui'],senkotsu:['仙骨','背骨の下の 三角形の骨','senkotsu'],kenjo:['剣状突起','胸骨の いちばん下の とがった部分','kenjo'],rokunan:['肋軟骨','ろっ骨と 胸骨を つなぐ 軟骨','rokunan'],shukon:['手根骨','手首にある 8個の 小さな骨','shukon*'],chushu:['中手骨','手のひらの中の 5本の骨','chushu*'],kankotsu:['寛骨','骨盤の 左右の骨','kankotsu*'],kyo:['距骨','足首の関節を つくる骨。脛骨と 腓骨の下','kyo*'],chusoku:['中足骨','足の甲の 5本の骨','chusoku*'],ashiyubi:['趾骨','足の指の骨','ashiyubi*'],
 // 筋肉
 m1:['うでを 曲げる筋肉','力こぶの筋肉。ちぢんで ふくらむ','nitou*'],m2:['うでを のばす筋肉','うでの うら側','santou*'],m3:['むねの筋肉','うでを 前に だきよせる','daikyo*'],m4:['ももの 前の筋肉','ひざを のばす','shitou*'],m5:['ふくらはぎの筋肉','つま先で 立つ時に 使う','katai*'],m6:['アキレスけん','ふくらはぎと かかとの骨を つなぐ','achilles*'],
 nitou:['上腕二頭筋','ひじを 曲げる','nitou*'],santou:['上腕三頭筋','ひじを のばす','santou*'],sankaku:['三角筋','うでを 横に 上げる','sankaku*'],daikyo:['大胸筋','うでを 前に 閉じる','daikyo*'],shitou:['大腿四頭筋','ひざを のばす','shitou*'],daiden:['大殿筋','股関節を のばす','daiden*'],katai:['下腿三頭筋','つま先立ちで 使う','katai*'],achilles:['アキレス腱','体で いちばん太い腱','achilles*'],kyosa:['胸鎖乳突筋','首を 回す','kyosa*'],gaifuku:['外腹斜筋','体を ひねる・横に 曲げる','gaifuku*'],zenkei:['前脛骨筋','つま先を 上げる','zenkei*'],sobo:['僧帽筋','肩甲骨を 動かす','sobo*'],ham:['ハムストリングス','ひざを 曲げる、股関節を のばす','ham*'],
 // 内臓
 nou:['脳','考える・おぼえる・体を 動かす 命令を 出す','nou','shounou','noukan'],hai:['肺','空気から 酸素を とり入れ、二酸化炭素を 出す','hai*'],shinzo:['心臓','ちぢんで 血液を 全身へ 送る','shinshitsu','shinbo'],i:['胃','胃液を まぜて 食べ物を こなす','i'],shocho:['小腸','養分を とり入れる','shocho','junishi'],daicho:['大腸','水分を とり入れる','daicho','chusui'],daichoB:['大腸','水分を とり入れる','daicho'],kanzo:['かん臓','養分を ためる。体に 悪い物を 分解する','kanzo'],jin:['じん臓','血液から いらない物を こして、にょうを 作る','jin*'],
 kikan:['気管','空気の 通り道','kikan','koto'],shokudo:['食道','口から 胃へ、食べ物の 通り道','shokudo'],suizo:['すい臓','消化を 助ける すい液を 出す','suizo'],tannou:['たんのう','かん臓で 作った たん汁を ためる','tannou'],oukaku:['横隔膜','上下に 動いて 息を 助ける','oukaku'],boukou:['ぼうこう','にょうを ためる','boukou'],
 junishi:['十二指腸','胃の つぎ。すい液と たん汁が まざる','junishi'],shochoB:['小腸(空腸・回腸)','養分を とり入れる 長い管','shocho'],hizo:['ひ臓','古くなった 赤血球を こわす','hizo'],shounou:['小脳','体の つり合いを とる','shounou'],noukan:['脳幹','息や 心臓の動きを 調節する','noukan'],daidou:['大動脈','心臓から 全身へ 出る 太い血管','daidou'],daijou:['大静脈','全身から 心臓へ もどる 太い血管','daijou'],haidou:['肺動脈','心臓から 肺へ 行く 血管','haidou'],chusui:['虫垂','大腸の はじめに ついた 細い ふくろ','chusui'],nyokan:['尿管','じん臓から ぼうこうへ、にょうの 通り道','nyokan*']};
// 段ごとの 出る物。n=1回に 出す数
export const SET={hone:[{n:6,L:['h1','h2','h3','h4','h5','h6']},{n:8,L:['zugai','kagaku','sakotsu','kenko','kyokotsu','rokkotsu','sebone','kotsuban','jowan','tou','shaku','shikotsu','daitai','shitsugai','kei','hi','sokkonA']},{n:10,L:['zentou','sokutou','kyoko','jogaku','bikotsu','kagaku','keitsui','kyotsui','yotsui','senkotsu','kenjo','rokunan','sakotsu','kenko','jowan','tou','shaku','shukon','chushu','shikotsu','kankotsu','daitai','shitsugai','kei','hi','kyo','chusoku','ashiyubi']}],
 kin:[{n:6,L:['m1','m2','m3','m4','m5','m6']},{n:8,L:['nitou','santou','sankaku','daikyo','shitou','daiden','katai','achilles']},{n:10,L:['nitou','santou','sankaku','daikyo','shitou','daiden','katai','achilles','kyosa','gaifuku','zenkei','sobo','ham']}],
 zou:[{n:8,L:['nou','hai','shinzo','i','shocho','daicho','kanzo','jin']},{n:10,L:['nou','hai','shinzo','i','shocho','daicho','kanzo','jin','kikan','shokudo','suizo','tannou','oukaku','boukou']},{n:10,L:['hai','shinzo','i','junishi','shochoB','daichoB','kanzo','jin','suizo','hizo','shounou','noukan','daidou','daijou','haidou','chusui','nyokan','boukou']}]};
export const mesh=id=>P[id].slice(2).flatMap(m=>m.endsWith('*')?[m.slice(0,-1)+'L',m.slice(0,-1)+'R']:[m]),pair=id=>P[id].slice(2).every(m=>m.endsWith('*'))&&!['rokkotsu','hai','kankotsu'].includes(id);
const K=()=>S.karada;export const karada={n:()=>['hone','kin','zou','tabi'].reduce((a,k)=>a+(K().done[k]||[]).filter(Boolean).length,0),got:id=>K().got[id]||0,names:()=>Object.keys(K().got).length,
 put(id,ok){if(ok)K().got[id]=(K().got[id]||0)+1;if(ok)delete K().again[id];else K().again[id]=1;save()},
 finish(id,L,miss){const d=[...(K().done[id]||[0,0,0])];d[L-1]=Math.max(d[L-1],miss?1:2);K().done[id]=d;save()},stars:id=>K().done[id]||[0,0,0]};
// 出題: まちがえた物 → まだ はめていない物 → 回数の少ない物
export function pick(m,L,r=Math.random){const s=SET[m][L-1],w=id=>(K().again[id]?-10:0)+Math.min(9,karada.got(id));return shuf(s.L,r).sort((a,b)=>w(a)-w(b)).slice(0,s.n)}
// はめ終わったあとの たしかめ 3問。まちがえた物が 先
export const shuf3=(L,bad,r=Math.random)=>[...new Set([...shuf(bad,r),...shuf(L,r)])].slice(0,3);
// ---- めぐる: 場所。o=地図で さわる 内臓 / f=ここで 起きる事
export const ST={kuchi:{n:'口',o:'kuchi',f:'歯で くだき、だ液で でんぷんを かえる'},i:{n:'胃',o:'i',f:'胃が 動いて、胃液と 食べ物を まぜる'},shocho:{n:'小腸',o:'shocho',f:'かべの 柔毛から 養分を とり入れる'},daicho:{n:'大腸',o:'daicho',f:'のこりから 水分を とり入れる'},
 migi:{n:'心臓（右心室）',o:'shinzo',f:'体から もどった 血液を、肺へ 送る'},hai:{n:'肺',o:'hai',f:'肺胞で 酸素を もらい、二酸化炭素を わたす'},hidari:{n:'心臓（左心室）',o:'shinzo',f:'かべが 厚い。血液を 全身へ 送る'},kinniku:{n:'筋肉',o:'ude',f:'酸素を わたし、二酸化炭素を もらう'},
 kanzo:{n:'かん臓',o:'kanzo',f:'養分を ためる。体に 悪い物を 分解する'},jin:{n:'じん臓',o:'jin',f:'血液から いらない物を こして、にょうを 作る'}};
export const ROUTE=[['kuchi','i','shocho','daicho'],['migi','hai','hidari','kinniku'],['shocho','kanzo','migi','hai','hidari','jin']],RN=['食べ物の 旅','血液の 旅','養分の 旅'];
export const see=id=>{S.karada.see[id]=1;save()};
export const mix=shuf;

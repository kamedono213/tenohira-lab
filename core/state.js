// 1人分の記録。画面はここをよむだけ
import{SITES}from'./isan-data.js';
export const fresh=()=>({v:1,at:0,id:null,cloudAt:0,cloudOf:0,start:0,isan:{done:{},f:{}},tenkai:{done:{},net:{},cut:{},again:{}},genso:{made:{},none:{},flame:{},done:{},again:{}},kanji:{made:{},hard:{},done:{},again:{}},kara:{done:{},solved:{},again:{},slot:{},used:{}},uchu:{job:{},rock:{},done:{},again:{}},dino:{dug:{},built:{},done:{},again:{}},karada:{done:{},got:{},again:{},see:{}},denki:{done:{},no:{},ex:{},bad:{},again:{}},kousaku:{done:{},made:{},again:{}},ryouri:{done:{},made:{},again:{}},kenbi:{done:{},seen:{},again:{}},ach:{},st:{piece:0,flag:0,warp:0},set:{bgm:.4,se:.8,turn:30,th:0}});
export const fill=o=>{const f=fresh(),r={...f,...o};for(const k of['isan','tenkai','genso','kanji','kara','uchu','dino','karada','denki','kousaku','ryouri','kenbi','ach','st','set'])r[k]={...f[k],...(o?.[k]||{})};return r};
export let S=fresh();let onSave=()=>{};
export const bind=f=>onSave=f,load=o=>{S=fill(o);return S},save=()=>{S.at=Date.now();onSave(S)};
// ---- 世界遺産。done[id]=[段1,段2,段3](0=まだ 1=できた 2=まちがいなし)
export const isan={
 done:id=>S.isan.done[id]||[0,0,0],built:id=>isan.done(id).some(Boolean),n:()=>SITES.filter(s=>isan.built(s.id)).length,stars:()=>SITES.reduce((a,s)=>a+isan.done(s.id).filter(Boolean).length,0),
 finish(id,L,miss){const d=[...isan.done(id)];d[L-1]=Math.max(d[L-1],miss?1:2);S.isan.done[id]=d;save()},
 // 旗の問題: その場所と、わすれたころの場所を2つまで
 quiz(id){const now=Date.now(),L=SITES.map(s=>s.id).filter(k=>k!==id&&isan.built(k)&&(S.isan.f[k]?.t??0)<=now).sort((a,b)=>(S.isan.f[a]?.t??0)-(S.isan.f[b]?.t??0));return[id,...L.slice(0,2)]},
 answer(id,ok){const f=S.isan.f[id]||{b:0,x:0,n:0};f.n++;if(ok){f.b=Math.min(5,f.b+1);S.st.flag++}else{f.b=0;f.x++}f.t=ok?Date.now()+[0,1,3,7,14,30][f.b]*864e5:0;S.isan.f[id]=f;save()},
 flags:()=>Object.keys(S.isan.f).filter(k=>S.isan.f[k].b>0)};
export const ACH=[
 {id:'i1',g:'isan',name:'はじめての建物',tx:'建物を1つ 組み立てる',f:()=>isan.n()>=1},
 {id:'i2',g:'isan',name:'大工さん',tx:'建物を4つ 組み立てる',f:()=>isan.n()>=4},
 {id:'i3',g:'isan',name:'世界の大工さん',tx:'12か所を 全部 組み立てる',f:()=>isan.n()>=12},
 {id:'i4',g:'isan',name:'まよわない手',tx:'まちがえずに 1つ組み立てる',f:()=>Object.values(S.isan.done).some(d=>d.includes(2))},
 {id:'i5',g:'isan',name:'こまかい仕事',tx:'いちばん むずかしい段を 1つ',f:()=>Object.values(S.isan.done).some(d=>d[2])},
 {id:'i6',g:'isan',name:'めいじん',tx:'いちばん むずかしい段を 全部',f:()=>SITES.every(s=>isan.done(s.id)[2])},
 {id:'i7',g:'isan',name:'旗をたてる人',tx:'地球儀の旗を 5本',f:()=>isan.flags().length>=5},
 {id:'i8',g:'isan',name:'世界地図の頭',tx:'地球儀の旗を 12本',f:()=>isan.flags().length>=12},
 {id:'i9',g:'isan',name:'わすれない人',tx:'3か所の場所を 3回つづけて当てる',f:()=>Object.values(S.isan.f).filter(f=>f.b>=3).length>=3},
 {id:'t1',g:'tenkai',name:'はじめての展開図',tx:'箱を 切って ひらく',f:()=>TN('net')>=1},
 {id:'t2',g:'tenkai',name:'展開図 あつめ',tx:'立方体の展開図を 6しゅるい',f:()=>TN('net')>=6},
 {id:'t3',g:'tenkai',name:'11の ひみつ',tx:'立方体の展開図を 11しゅるい 全部',f:()=>TN('net')>=11},
 {id:'t4',g:'tenkai',name:'頭の中で おれる',tx:'おって 組むを まちがいなしで',f:()=>(S.tenkai.done.fold||[]).includes(2)},
 {id:'t5',g:'tenkai',name:'向かいの 名人',tx:'面と辺を さがすを まちがいなしで',f:()=>(S.tenkai.done.face||[]).includes(2)},
 {id:'t6',g:'tenkai',name:'切り口 あつめ',tx:'切り口の形を 6しゅるい',f:()=>TN('cut')>=6},
 {id:'t7',g:'tenkai',name:'切り口 はかせ',tx:'切り口の形を 13しゅるい 全部',f:()=>TN('cut')>=13},
 {id:'t8',g:'tenkai',name:'立体の 達人',tx:'4つの遊びの むずかしい段を 全部',f:()=>['open','fold','face','cut'].every(k=>S.tenkai.done[k]?.[2])},
 {id:'g1',g:'genso',name:'はじめての実験',tx:'新しい物を 1つ作る',f:()=>GN('made')>=1},
 {id:'g2',g:'genso',name:'見ならい 化学者',tx:'10しゅるい 作る',f:()=>GN('made')>=10},
 {id:'g3',g:'genso',name:'一人前の 化学者',tx:'25しゅるい 作る',f:()=>GN('made')>=25},
 {id:'g4',g:'genso',name:'元素の 大はかせ',tx:'40しゅるい 全部 作る',f:()=>GN('made')>=40},
 {id:'g5',g:'genso',name:'花火の 先生',tx:'炎の色を 7つ 全部 出す',f:()=>GN('flame')>=7},
 {id:'g6',g:'genso',name:'何も起きないも 大発見',tx:'反応しない組を 10こ 見つける',f:()=>GN('none')>=10},
 {id:'g7',g:'genso',name:'なぞの粉 たんてい',tx:'なぞの粉を まちがいなしで 当てる',f:()=>S.genso.done.flame?.[2]===2},
 {id:'g8',g:'genso',name:'お題 めいじん',tx:'お題の3つの段を 全部',f:()=>!!S.genso.done.odai?.every(Boolean)},
 {id:'k1',g:'kanji',name:'はじめての 組み立て',tx:'漢字を 1つ 組み立てる',f:()=>KN('made')>=1},
 {id:'k2',g:'kanji',name:'漢字 あつめ',tx:'30字 組み立てる',f:()=>KN('made')>=30},
 {id:'k3',g:'kanji',name:'歩く 辞書',tx:'100字 組み立てる',f:()=>KN('made')>=100},
 {id:'k4',g:'kanji',name:'漢字の 王さま',tx:'300字 組み立てる',f:()=>KN('made')>=300},
 {id:'k5',g:'kanji',name:'習っていない字',tx:'小学校で 習わない字を 1つ 見つける',f:()=>KN('hard')>=1},
 {id:'k6',g:'kanji',name:'大人も びっくり',tx:'小学校で 習わない字を 20こ',f:()=>KN('hard')>=20},
 {id:'k7',g:'kanji',name:'意味で えらぶ',tx:'むずかしい段を まちがいなしで',f:()=>['k12','k34','k56'].some(p=>S.kanji.done[p]?.[2]===2)},
 {id:'k8',g:'kanji',name:'全部の 学年',tx:'1年から 6年まで 全部の段を',f:()=>['k12','k34','k56'].every(p=>S.kanji.done[p]?.every(Boolean))},
 {id:'r1',g:'kara',name:'はじめての からくり',tx:'お題の 旗を 1つ 上げる',f:()=>RN('solved')>=1},
 {id:'r2',g:'kara',name:'からくり 見ならい',tx:'お題を 9つ',f:()=>RN('solved')>=9},
 {id:'r3',g:'kara',name:'からくり 名人',tx:'お題を 27 全部',f:()=>RN('solved')>=27},
 {id:'r4',g:'kara',name:'自分の 頭で',tx:'ヒントなしで お題を 9つ',f:()=>Object.values(S.kara.solved).filter(v=>v===2).length>=9},
 {id:'r5',g:'kara',name:'道具 はかせ',tx:'部品を 13しゅるい 全部 使う',f:()=>RN('used')>=13},
 {id:'r6',g:'kara',name:'発明家',tx:'自由に 作った 装置で 旗を 上げる',f:()=>Object.values(S.kara.slot).some(s=>s.win)},
 {id:'r7',g:'kara',name:'大がかり',tx:'部品を 12こ 使った 装置で 旗を 上げる',f:()=>Object.values(S.kara.slot).some(s=>s.win>=12)},
 {id:'r8',g:'kara',name:'いちばん むずかしい からくり',tx:'3つの 組の むずかしい段を 全部',f:()=>['a','b','c'].every(k=>S.kara.done[k]?.[2])},
 {id:'u1',g:'uchu',name:'はじめての 星',tx:'星へ 行って しごとを 1つ',f:()=>uchuAny()},
 {id:'u2',g:'uchu',name:'月の 博士',tx:'月の しごとを 4つ 全部',f:()=>UF('moon')},
 {id:'u3',g:'uchu',name:'石 あつめ',tx:'星の 石や 雲を 6こ',f:()=>Object.keys(S.uchu.rock).length>=6},
 {id:'u4',g:'uchu',name:'星の 標本 全部',tx:'星の 石や 雲を 12こ 全部',f:()=>Object.keys(S.uchu.rock).length>=12},
 {id:'u5',g:'uchu',name:'地面の 無い 星',tx:'木星・土星・天王星・海王星を しらべる',f:()=>['jupiter','saturn','uranus','neptune'].every(UF)},
 {id:'u6',g:'uchu',name:'太陽系の はかせ',tx:'12の星の しごとを 全部',f:()=>Object.keys(S.uchu.job).filter(UF).length>=12},
 {id:'u7',g:'uchu',name:'大きさが 分かる人',tx:'大きさと 遠さの 3つの段を 全部',f:()=>!!S.uchu.done.narabe?.every(Boolean)},
 {id:'u8',g:'uchu',name:'星の たんてい',tx:'ここは どこの星を まちがいなしで むずかしい段',f:()=>S.uchu.done.doko?.[2]===2},
 {id:'d1',g:'dino',name:'はじめての 発掘',tx:'化石を 1つ ほり出して 組み立てる',f:()=>DN()>=1},
 {id:'d2',g:'dino',name:'そっと ほる手',tx:'骨に ひびを つけずに ほり出す',f:()=>Object.values(S.dino.dug).includes(2)},
 {id:'d3',g:'dino',name:'日本の 恐竜',tx:'カムイサウルスと フクイラプトルを 組み立てる',f:()=>!!(S.dino.built.kamu&&S.dino.built.fuku)},
 {id:'d4',g:'dino',name:'発掘 隊長',tx:'化石を 4つ 組み立てる',f:()=>DN()>=4},
 {id:'d5',g:'dino',name:'化石 博物館',tx:'化石を 8つ 組み立てる',f:()=>DN()>=8},
 {id:'d6',g:'dino',name:'完ぺきな 仕事',tx:'ひび なし・まちがい なしで 3つ',f:()=>Object.keys(S.dino.built).filter(k=>S.dino.built[k]===2&&S.dino.dug[k]===2).length>=3},
 {id:'d7',g:'dino',name:'骨の 目きき',tx:'だれの 骨？を まちがいなしで むずかしい段',f:()=>S.dino.done.dare?.[2]===2},
 {id:'d8',g:'dino',name:'地層を 読む人',tx:'時代の 地層の 3つの段を 全部',f:()=>!!S.dino.done.jidai?.every(Boolean)},
 {id:'d9',g:'dino',name:'日本の 化石 はかせ',tx:'日本の 6つの 発掘地を 全部 ほる',f:()=>['kamu','nipp','fuku','futa','naum','tamb'].every(k=>S.dino.built[k])},
 {id:'da',g:'dino',name:'恐竜だけじゃ ない',tx:'恐竜では ない 化石を 5つ 全部',f:()=>['nipp','olen','futa','naum','mamm'].every(k=>S.dino.built[k])},
 {id:'db',g:'dino',name:'世界の 発掘王',tx:'地球儀の 18か所を 全部 ほる',f:()=>DN()>=18},
 {id:'b1',g:'karada',name:'骨の 組み立て係',tx:'骨を はめる を 1回 やりとげる',f:()=>!!BD('hone').some(Boolean)},
 {id:'b2',g:'karada',name:'力こぶ',tx:'筋肉を はめる を 1回 やりとげる',f:()=>!!BD('kin').some(Boolean)},
 {id:'b3',g:'karada',name:'おなかの 中身',tx:'内臓を はめる を 1回 やりとげる',f:()=>!!BD('zou').some(Boolean)},
 {id:'b4',g:'karada',name:'小さな 船長',tx:'体の中を めぐる で ゴールする',f:()=>!!BD('tabi').some(Boolean)},
 {id:'b5',g:'karada',name:'体の 地図',tx:'体の中の 10の場所を 全部 めぐる',f:()=>Object.keys(S.karada.see).length>=10},
 {id:'b6',g:'karada',name:'骨 はかせ',tx:'骨の 3つの段を まちがいなしで',f:()=>BD('hone').every(v=>v===2)},
 {id:'b7',g:'karada',name:'筋肉 はかせ',tx:'筋肉の 3つの段を まちがいなしで',f:()=>BD('kin').every(v=>v===2)},
 {id:'b8',g:'karada',name:'人体 マスター',tx:'骨・筋肉・内臓・めぐる の 3つの段を 全部',f:()=>['hone','kin','zou','tabi'].every(k=>BD(k).every(Boolean))},
 {id:'e1',g:'denki',name:'はじめての 明かり',tx:'電池と 電球の お題を 1段 やりとげる',f:()=>EL('denchi').some(Boolean)},
 {id:'e2',g:'denki',name:'スイッチ 名人',tx:'電池と 電球の 3つの段を 全部',f:()=>EL('denchi').every(Boolean)},
 {id:'e3',g:'denki',name:'図が 読める',tx:'図を 読む の 3つの段を 全部',f:()=>EL('zu').every(Boolean)},
 {id:'e4',g:'denki',name:'はじめての 配線',tx:'配線の 問題を 1つ しあげる',f:()=>EN('no')+EN('ex')>0},
 {id:'e5',g:'denki',name:'配線の 達人',tx:'13問の 配線を 全部 しあげる',f:()=>EN('no')>=13},
 {id:'e6',g:'denki',name:'欠陥 なし',tx:'ヒントなしの 段を まちがいなしで',f:()=>EL('hai')[2]===2},
 {id:'e7',g:'denki',name:'本番 合格',tx:'40分の 本番で 1つ 合格する',f:()=>EN('ex')>0},
 {id:'e8',g:'denki',name:'13問 全部 合格',tx:'本番の 13問を 全部 合格する',f:()=>EN('ex')>=13},
 {id:'o1',g:'kousaku',name:'はじめての 工作',tx:'回路を 1つ 作る',f:()=>QN()>=1},
 {id:'o2',g:'kousaku',name:'ブレッドボード 名人',tx:'ブレッドボードの 3つの段を 全部',f:()=>QL('bread').every(Boolean)},
 {id:'o3',g:'kousaku',name:'部品 はかせ',tx:'部品の 役目の 3つの段を 全部',f:()=>QL('yaku').every(Boolean)},
 {id:'o4',g:'kousaku',name:'きれいな 山',tx:'はんだ付けを まちがいなしで',f:()=>QL('handa').includes(2)},
 {id:'o5',g:'kousaku',name:'回路の お医者さん',tx:'テスターの 3つの段を 全部',f:()=>QL('tester').every(Boolean)},
 {id:'o6',g:'kousaku',name:'ロボット 博士',tx:'線の 上を 走る ロボットを 作る',f:()=>!!S.kousaku.made.m33},
 {id:'o7',g:'kousaku',name:'工作 マスター',tx:'5つの 台の 3つの段を 全部',f:()=>['bread','yaku','handa','tester','micon'].every(k=>QL(k).every(Boolean))},
 {id:'r1',g:'ryouri',name:'はじめての ひと皿',tx:'料理を 1つ 作る',f:()=>YN()>=1},
 {id:'r2',g:'ryouri',name:'たまご はかせ',tx:'たまごの 3つの段を 全部',f:()=>YL('tamago').every(Boolean)},
 {id:'r3',g:'ryouri',name:'フライパン 名人',tx:'焼く 料理を まちがいなしで',f:()=>YL('yaku').includes(2)},
 {id:'r4',g:'ryouri',name:'パン職人',tx:'パンの 3つの段を 全部',f:()=>YL('pan').every(Boolean)},
 {id:'r5',g:'ryouri',name:'なめらか アイス',tx:'なめらかな アイスを 作る',f:()=>!!S.ryouri.made.ice2},
 {id:'r6',g:'ryouri',name:'まぜる 達人',tx:'マヨネーズと ホイップ クリームを 作る',f:()=>!!S.ryouri.made.maze2&&!!S.ryouri.made.maze3},
 {id:'r7',g:'ryouri',name:'料理の 理科 マスター',tx:'15の 料理を 全部',f:()=>YN()>=15},
 {id:'v1',g:'kenbi',name:'はじめての けんび鏡',tx:'けんび鏡の 1つめの 段を 終える',f:()=>!!ZL('miru')[0]},
 {id:'v2',g:'kenbi',name:'小さな 世界',tx:'水の 1てきの 中に 立つ',f:()=>!!ZL('mizu')[0]},
 {id:'v3',g:'kenbi',name:'水の中 はかせ',tx:'水の 1てきの 3つの段を 全部',f:()=>ZL('mizu').every(Boolean)},
 {id:'v4',g:'kenbi',name:'気孔の 番人',tx:'気孔を まちがいなしで 守る',f:()=>ZL('ha')[1]===2},
 {id:'v5',g:'kenbi',name:'細胞 はかせ',tx:'細胞の 3つの段を 全部',f:()=>ZL('saibo').every(Boolean)},
 {id:'v6',g:'kenbi',name:'小さな アルバム',tx:'けんび鏡の 写真を 18まい 集める',f:()=>Object.keys(S.kenbi.seen).length>=18},
 {id:'v7',g:'kenbi',name:'顕微鏡 マスター',tx:'5つの 台の 3つの段を 全部',f:()=>['miru','mizu','ha','ooki','saibo'].every(k=>ZL(k).every(Boolean))}];
const ZL=k=>S.kenbi.done[k]||[0,0,0];
export const kenbiAny=()=>Object.keys(S.kenbi.done).length>0;
const YL=k=>S.ryouri.done[k]||[0,0,0],YN=()=>Object.keys(S.ryouri.made).length;
export const ryouriAny=()=>YN()>0;
const QL=k=>S.kousaku.done[k]||[0,0,0],QN=()=>Object.keys(S.kousaku.made).length;
export const kousakuAny=()=>QN()>0;
const EL=k=>S.denki.done[k]||[0,0,0],EN=k=>Object.keys(S.denki[k]).length;
const BD=k=>S.karada.done[k]||[0,0,0];
const DN=()=>Object.keys(S.dino.built).length;
const UF=k=>!!S.uchu.job[k]?.every(Boolean);
const RN=k=>Object.keys(S.kara[k]).length;
const KN=k=>Object.keys(S.kanji[k]).length;
const GN=k=>Object.keys(S.genso[k]).length;
const TN=k=>Object.keys(S.tenkai[k]).length;
export const checkAch=()=>{const n=[];for(const a of ACH)if(!S.ach[a.id]&&a.f()){S.ach[a.id]=Date.now();n.push(a.name)}if(n.length)save();return n};

export const tenkaiAny=()=>TN('net')+TN('cut')>0;
export const gensoAny=()=>GN('made')>0;
export const kanjiAny=()=>KN('made')>0;
export const uchuAny=()=>Object.keys(S.uchu.job).length>0;
export const karaAny=()=>RN('solved')>0;
export const dinoAny=()=>DN()>0;
export const karadaAny=()=>Object.keys(S.karada.done).length>0;
export const denkiAny=()=>EN('no')+EN('ex')+Object.keys(S.denki.done).length>0;

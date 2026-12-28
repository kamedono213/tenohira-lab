// 顕微鏡の世界の もとの データ。um=写真の はば(µm)。x=1 は 写真に 物差しが 写っていて 正しく 分かる物、ほかは「やく」
export const PH={
 shio:{n:'塩',um:950,t:'四角い つぶ',e:'さいころの ような 形'},shio2:{n:'塩の 1つぶ',um:480,x:1,el:1,t:'はば やく 0.4mm'},sato:{n:'さとう',um:1600,t:'きらきらの つぶ',e:'角ばった とうめいな つぶ'},
 hane:{n:'チョウの 羽',um:300,t:'かわらの ように ならぶ',e:'小さな りん粉が 重なっている'},hane2:{n:'りん粉',um:250,el:1,t:'はねの 粉の 1まい'},tama:{n:'タマネギの 皮',um:170,t:'へやが ならぶ',e:'細胞が すき間なく ならぶ'},
 ha:{n:'葉の うら',um:290,t:'口の 形の あな',e:'くちびるの ような 気孔'},kujaku:{n:'クジャクの 羽',um:500,t:'虹色の しま',e:'細い 毛に 虹色の しま'},ka:{n:'カの 羽',um:200,el:1,t:'羽にも 毛が ある',e:'羽の ふちに 細長い 毛'},
 kami:{n:'かみの毛',um:94,x:1,el:1,t:'切った 先',e:'太い 柱の ような 形'},kafun:{n:'花粉',um:350,el:1,t:'花ごとに 形が ちがう',e:'とげの ある 丸い つぶ'},me:{n:'ハエの 目',um:120,x:1,el:1,t:'小さな 目が 集まっている',e:'丸い 目が たくさん ならぶ'},
 chi:{n:'赤血球',um:27,el:1,t:'血の 中の つぶ'},kin:{n:'大腸菌',um:5.8,x:1,el:1,t:'細菌の なかま'},yuki:{n:'雪の 結晶',um:0,t:'6つの 角',e:'六角形の 氷'},hoho:{n:'ほおの 内がわ',um:110,t:'人の 細胞'},
 mido:{n:'ミドリムシ',um:70,t:'長さ 0.06mmくらい'},zouri:{n:'ゾウリムシ',um:220,t:'長さ 0.2mmくらい'},vol:{n:'ボルボックス',um:170,t:'中に 子どもの 玉'},mijin:{n:'ミジンコ',um:1900,t:'長さ 1.5mmくらい'},kuma:{n:'クマムシ',um:500,t:'足は 8本'},mika:{n:'ミカヅキモ',um:247,x:1,t:'三日月の 形'},moku:{n:'水草の 葉',um:0,t:'緑の つぶは 葉緑体'}};
export const KIND=['miru','mizu','ha','ooki','saibo'],NAME={miru:'けんび鏡',mizu:'水の 1てき',ha:'葉の 中',ooki:'大きさ くらべ',saibo:'細胞'};
export const LV={miru1:'身近な 物を 見る',miru2:'かみの毛と 花粉',miru3:'なぞの プレパラート',mizu1:'水の 中を さがす',mizu2:'光と 食べ物',mizu3:'大きさを はかる',ha1:'光合成',ha2:'気孔の 番人',ha3:'葉の つくり',ooki1:'大きい じゅん',ooki2:'もっと 小さい',ooki3:'いくつ ならぶ？',saibo1:'植物の 細胞',saibo2:'植物と 動物',saibo3:'だれの 細胞？'};
// けんび鏡で 見る物。3段目は 名前が かくれている
export const MIRU=[['shio','hane','tama','ha'],['kami','sato','kujaku','kafun'],['me','ka','yuki','kafun','shio','kujaku','sato']];
export const ZOOM=[1,1.6,2.6];
// ピント: q=0〜1 の つまみの 角度、z=倍率の 段、a=物ごとの 正しい 所。倍率が 高いほど 合う はばが せまい
export const blur=(q,a,z)=>{const d=Math.abs(q-a),w=[.075,.055,.04][z];return Math.max(0,(d-w)/(1-w))*(1+z*.6)};
// 物差し: はば w(µm)の 絵の 中で、見やすい 長さ(1・2・5の なかま)
export const bar=w=>{let b=.1;for(const k of[.1,1,10,100,1000])for(const m of[1,2,5])if(k*m<=w*.42)b=k*m;return b};
export const size=u=>u>=1000?`${+(u/1000).toFixed(1)}mm`:u<1?`${u}µm`:`${u<10?+u.toFixed(1):Math.round(u)}µm`;
// 水の 1てき: 本当の 大きさ(µm)
export const MIZU=['mido','zouri','vol','mika'],LEN={kin:3,mido:65,vol:150,zouri:240,mika:280,mijin:1500,shio:400,kami:80,chi:7.5,uirusu:.1};
export const OOKI=[['mijin','shio','vol','kami','chi'],['zouri','kami','chi','kin','uirusu']];
export const QS=[{id:'q1',q:'かみの毛の 太さに、赤血球は いくつ ならぶ？',a:10,c:[1,10,1000],big:['かみの毛',80],one:['赤血球',8],k:'chi'},{id:'q2',q:'塩の 1つぶの はばに、かみの毛は 何本 ならぶ？',a:5,c:[5,50,500],big:['塩の 1つぶ',400],one:['かみの毛',80],k:'kami'},{id:'q3',q:'1mmの 中に、ゾウリムシは 何びき ならぶ？',a:4,c:[4,40,400],big:['1mm',1000],one:['ゾウリムシ',250],k:'zouri'},{id:'q4',q:'ミドリムシ 1ぴきの 長さに、大腸菌は いくつ ならぶ？',a:20,c:[2,20,2000],big:['ミドリムシ',60],one:['大腸菌',3],k:'kin'}];
// 気孔: 開けるか、閉じるか
export const TENKI=[{id:'hare',n:'晴れ。水は たっぷり',o:1,w:'二酸化炭素を 入れて、光合成',s:1,m:1},{id:'yoru',n:'夜に なった',o:0,w:'光が ない。水を にがさない',s:0,m:1},{id:'hideri',n:'晴れ。土が からから',o:0,w:'水が 足りない。閉じて 守る',s:1,m:0},{id:'asa',n:'朝日が 出た。水も ある',o:1,w:'光が 来た。開いて はたらく',s:.7,m:1},{id:'kaze',n:'かわいた 風。葉が しおれてきた',o:0,w:'水が どんどん 出る。閉じる',s:.8,m:.15}];
export const HA=[['hyohi','表皮','葉を 守る'],['saku','さく状組織','光を たくさん 受ける'],['myaku','葉脈','水と 養分の 通り道'],['kaimen','海綿状組織','すき間を 空気が 通る'],['kiko','気孔','空気の 出入り口']];
export const PART={kaku:['核','細胞の 中心。せっけい図が 入っている'],mito:['ミトコンドリア','生きる 力を とり出す'],ryoku:['葉緑体','光合成を する'],eki:['大きな 液ほう','水や いらない物を ためる'],heki:['細胞へき','外がわの じょうぶな かべ']};
export const ONLY={ryoku:1,eki:1,heki:1}; // 植物の 細胞だけ
export const DARE=[['tama','タマネギの 皮','しきられた 部屋が ならぶ'],['hoho','ほおの 内がわ','かべが なく、核が 1つ'],['chi','血','まん中が へこんだ 円ばん'],['kin','大腸菌','とても 小さい ぼうの 形'],['moku','水草の 葉','緑の つぶが いっぱい']];
export const mix=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

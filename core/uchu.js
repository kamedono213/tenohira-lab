// 宇宙探検: 星の数字と、記録・問題。数字は NASA の一覧表(credits.html)
import{S,save}from'./state.js';
// dia=直径km g=重力m/s² t=温度℃(平均) d=太陽からの距離(100万km) gas=立てる地面が無い f=分かる事
export const B={
 moon:{n:'月',dia:3475,g:1.6,t:-20,d:149.6,col:0xb8b4ac,rk:'月の石',f:['空気が ほとんど無いので、昼でも 空は 黒い','風も 雨も 無いから、くぼみが 長く 残る']},
 mars:{n:'火星',dia:6792,g:3.7,t:-65,d:228,col:0xc8693a,rk:'さびた石',f:['赤いのは、石や 砂の 鉄が さびているから','オリンポス山は 富士山の 約6倍も 高い']},
 venus:{n:'金星',dia:12104,g:8.9,t:464,d:108.2,col:0xd8a24a,rk:'やけた石',f:['太陽に 近い 水星より 熱い。厚い空気が 熱を にがさない','1日(自転)の方が 1年より 長い']},
 mercury:{n:'水星',dia:4879,g:3.7,t:167,d:57.9,col:0x9a9088,rk:'水星の石',f:['昼は 430℃、夜は −180℃。空気が 無いから','太陽に いちばん近い。1年は 88日']},
 jupiter:{n:'木星',dia:142984,g:23.1,t:-110,d:778.5,gas:1,col:0xd8b48a,rk:'木星の雲',f:['大きな もようは 大赤斑。地球より 大きい あらし','いちばん 大きい 惑星なのに、1日は 10時間']},
 saturn:{n:'土星',dia:120536,g:9,t:-140,d:1432,gas:1,col:0xe2cb94,rk:'土星の雲',f:['輪は、氷や 岩の つぶの 集まり','水より 軽い 惑星。大きな 海が あれば うく']},
 uranus:{n:'天王星',dia:51118,g:8.7,t:-195,d:2867,gas:1,col:0x9adbe0,rk:'天王星の雲',f:['横だおしで 太陽の まわりを 回る','1年は 地球の 84年']},
 neptune:{n:'海王星',dia:49528,g:11,t:-200,d:4515,gas:1,col:0x4a78d8,rk:'海王星の雲',f:['音より 速い 風が ふく','1年は 地球の 164年']},
 io:{n:'イオ',dia:3643,g:1.8,t:-163,d:778.5,of:'木星',col:0xe2cf5a,rk:'いおうの石',f:['木星の 衛星。太陽系で いちばん 火山が さかん','木星の 引く力で もまれて、中が 熱くなる']},
 europa:{n:'エウロパ',dia:3122,g:1.3,t:-171,d:778.5,of:'木星',col:0xdfe6ea,rk:'エウロパの氷',f:['木星の 衛星。表面は ひびわれた 氷','氷の 下に 海が あると 考えられている']},
 titan:{n:'タイタン',dia:5150,g:1.4,t:-179,d:1432,of:'土星',col:0xd8963c,rk:'タイタンの氷',f:['土星の 衛星。メタンの 雨・川・湖が ある','寒すぎて、水の 氷が 石の かわり']},
 pluto:{n:'冥王星',dia:2376,g:.6,t:-225,d:5906.4,col:0xd2b89a,rk:'冥王星の氷',f:['月より 小さい。準惑星と よばれる','1年は 地球の 248年']}};
export const EARTH={n:'地球',dia:12756,g:9.8,t:15,d:149.6,col:0x3a78c8},SUN={dia:1391400};
export const ALL={...B,earth:EARTH},KEYS=Object.keys(B),GROUP=[['moon','mars','venus','mercury'],['jupiter','saturn','uranus','neptune'],['io','europa','titan','pluto']],PLANETS=['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune'];
// 地球を 1.6cm の玉にした時の 直径(m)
export const marble=k=>(ALL[k]||SUN).dia/EARTH.dia*.016,near=(a,b)=>a===b||Math.abs(ALL[a].dia/ALL[b].dia-1)<.06;
export const fall=(h,g)=>Math.sqrt(2*h/g),ratio=k=>(ALL[k].g/9.8).toFixed(1);
// 光が とどく時間(分)
export const light=k=>ALL[k].d*1e6/299792.458/60;
export const JOBS=['drop','temp','rock','hit'];
export const uchu={job:k=>S.uchu.job[k]||[0,0,0,0],full:k=>uchu.job(k).every(Boolean),n:()=>KEYS.filter(uchu.full).length,rocks:()=>KEYS.filter(k=>S.uchu.rock[k]),any:()=>Object.keys(S.uchu.job).length>0||Object.keys(S.uchu.done).length>0,
 // しごとが 1つできた。4つ そろった時だけ true
 did(k,j){const a=[...uchu.job(k)],was=a.every(Boolean);a[j]=1;S.uchu.job[k]=a;if(j===2)S.uchu.rock[k]=S.uchu.rock[k]||Date.now();const all=a.every(Boolean);GROUP.forEach((L,i)=>{if(L.every(uchu.full)){const d=[...(S.uchu.done.tabi||[0,0,0])];d[i]=1;S.uchu.done.tabi=d}});save();return all&&!was},
 finish(id,L,miss){const d=[...(S.uchu.done[id]||[0,0,0])];d[L-1]=Math.max(d[L-1],miss?1:2);S.uchu.done[id]=d;save()},stars:id=>S.uchu.done[id]||[0,0,0]};
const shuf=(A,r=Math.random)=>{A=[...A];for(let i=A.length-1;i>0;i--){const j=r()*(i+1)|0;[A[i],A[j]]=[A[j],A[i]]}return A};export{shuf};
// ---- ここは どこの 星?  まちがえた星は again に入り、次に先に出る
// 数字(重力と温度)で かならず 見分けられる組だけ 出す
export const apart=(a,b)=>Math.abs(B[a].t-B[b].t)>=12||ratio(a)!==ratio(b);
export function quiz(L,r=Math.random){const pool=[GROUP[0],[...GROUP[0],...GROUP[1]],KEYS][L-1],n=[3,4,5][L-1],ag=Object.keys(S.uchu.again).filter(k=>pool.includes(k)),L0=shuf(pool,r),ans=[...new Set([...shuf(ag,r),...L0])].slice(0,3);return ans.map(a=>{const o=[a];for(const k of shuf(pool,r))if(o.length<n&&!o.includes(k)&&o.every(q=>apart(q,k)))o.push(k);return{a,opt:shuf(o,r)}})}
export const missed=(k,on)=>{if(on)S.uchu.again[k]=1;else delete S.uchu.again[k];save()};

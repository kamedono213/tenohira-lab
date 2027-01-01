// 入っているゲーム。足すときは ここに1行
import{isan}from'./state.js';import{SITES}from'./isan-data.js';import{kan,NK}from'./kanji.js';import{kara,NQ}from'./kara.js';import{uchu}from'./uchu.js';import{lab}from'./genso.js';import{dino}from'./dino.js';import{karada}from'./karada.js';import{denki}from'./denkisave.js';import{kou}from'./ksave.js';import{ryo}from'./rsave.js';import{ken}from'./msave.js';import{tenkai}from'./tenkai.js';
export const GAMES=[{id:'isan',name:'世界遺産を 組み立てる',col:'#ffd46a',now:()=>isan.n(),max:SITES.length},
 {id:'tenkai',name:'展開図と 切り口',col:'#8affc0',now:()=>tenkai.n(),max:24},
 {id:'genso',name:'元素の 実験室',col:'#7ad8ff',now:()=>lab.n(),max:47},
 {id:'kanji',name:'漢字を 組み立てる',col:'#ffa0c0',now:()=>kan.n(),max:NK},
 {id:'kara',name:'からくり装置',col:'#ffb070',now:()=>kara.n(),max:NQ},
 {id:'uchu',name:'宇宙探検',col:'#b0a8ff',now:()=>uchu.n(),max:12},
 {id:'dino',name:'世界の 化石ほり',col:'#ffc07a',now:()=>dino.n(),max:18},
 {id:'karada',name:'体の中',col:'#ff9aa0',now:()=>karada.n(),max:12},
 {id:'denki',name:'電気の 回路',col:'#ffe86a',now:()=>denki.n(),max:32},
 {id:'kousaku',name:'電気工作',col:'#a0ffd0',now:()=>kou.n(),max:kou.max},
 {id:'ryouri',name:'料理の 理科',col:'#ffc8a0',now:()=>ryo.n(),max:ryo.max},
 {id:'kenbi',name:'顕微鏡の 世界',col:'#b8f0a0',now:()=>ken.n(),max:ken.max}];

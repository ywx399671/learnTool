import {createTts,createAsr} from "./engine.mjs"
import {polish,join,toMp3} from "./sound.mjs"
import {readFileSync,writeFileSync,mkdirSync} from "node:fs"
const tts=createTts(3),asr=createAsr(1),N="一二三四五六七八九十",F=240
const ref=Object.fromEntries([...N].map((n,i)=>{const b=readFileSync(new URL(`./models/ref-${i+1}.wav`,import.meta.url));const s=new Float32Array((b.length-46)>>1);for(let k=0;k<s.length;k++)s[k]=b.readInt16LE(46+2*k)/32768;return[n,polish(s,24000)]}))
const h=c=>asr({samples:join([{samples:new Float32Array(0),pause:.4},...c.map(samples=>({samples,pause:.3}))],24000),sampleRate:24000})
const segs=(s,gap,th)=>{const r=[];for(let i=0;i<s.length;i+=F){let e=0;for(let j=i;j<Math.min(i+F,s.length);j++)e+=s[j]**2;r.push(Math.sqrt(e/F))}const top=Math.max(...r)*th,o=[];let a=-1,q=0;r.forEach((v,i)=>{if(v>top){if(a<0)a=i;q=0}else if(a>=0&&++q>=gap){o.push([a,i-q+1]);a=-1;q=0}});if(a>=0)o.push([a,r.length]);return o.map(([x,y])=>s.slice(Math.max(0,x-3)*F,(y+4)*F))}
const got={};const t0=Date.now()
outer:for(const [sp,seq] of [[.72,"一二三四五六七八九十"],[.72,"十九八七六五四三二一"],[.72,"三五七五二五八五三"],[.72,"三九二九六九八九三"],[.75,"二四六八十一三五七九"],[.72,"三十八十二十六"],[.78,"十八三十八三十"],[.75,"十九八七六五四三二一"],[.7,"十二三十二三十"]]){
 const a=tts.generate({text:[...seq].join("，")+"。",sid:23,speed:sp}).samples
 for(const [g,th] of [[10,.03],[6,.03],[14,.03],[5,.08]]){const S=segs(a,g,th);let at=0
  for(const x of S){const p=polish(x,24000),d=p.length/24000;if(d<.27||d>.85)continue
   // 按顺序猜它是哪个字
   for(const n of [...new Set(seq)].slice(0)){if(got[n]?.length>=2)continue
    const [l,r]=[...N].filter(m=>m!==n&&!"四十一七".includes(m));if(h([ref[l],p,ref[r]])===l+n+r&&h([ref[r],p,p,ref[l]])===r+n+n+l){(got[n]??=[]).push({p,d,seq,sp});break}}
   at++}}
 console.log("RES",((Date.now()-t0)/1000).toFixed(0)+"s",[...N].map(n=>n+(got[n]?.length??0)).join(" "))
 if([...N].every(n=>got[n]?.length)||Date.now()-t0>95000)break outer}
const pick=[...N].map(n=>got[n]?.sort((a,b)=>Math.abs(a.d-.5)-Math.abs(b.d-.5))[0]);console.log("RES",pick.map((x,i)=>N[i]+(x?x.d.toFixed(2):"缺")).join(" "))
if(pick.every(Boolean)){console.log("RES 乱序",h([3,8,0,6,2,9,5,1,7,4].map(i=>pick[i].p)));mkdirSync(new URL("./wav/23/",import.meta.url),{recursive:true});const d={};pick.forEach((x,i)=>d[N[i]]={pcm:Buffer.from(Int16Array.from(x.p,v=>v*32767).buffer).toString("base64"),mp3:toMp3(x.p,24000,32).toString("base64"),seconds:x.d,errors:0,heard:N[i]});writeFileSync(new URL("./numbers/23.json",import.meta.url),JSON.stringify(d))}

// 机器人试玩熊猫叠叠乐：node panda.test.mjs [天数]
// 查三件事：物理不炸（无 NaN、不穿木架）、熊猫能睡着、每日 24 只的高度分布
import fs from 'fs';
const src=fs.readFileSync(new URL('panda.html',import.meta.url),'utf8').match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const A=new Function(src+';return{newGame,update,drop,ready,TYPES,PW,PH,hash,rng}')();
const FT={},DT={};
const days=+process.argv[2]||20,dt=1/60;
// 三种机器人：aim 是瞄准误差（厘米）
const BOTS={sloppy:{aim:35},ok:{aim:14},careful:{aim:5}};
function target(g,r,b){const B=g.W.bodies.filter(x=>x.st==='rest'&&x.sleep);if(!B.length)return(r()-.5)*b.aim;
 const top=B.reduce((a,x)=>x.y0<a.y0?x:a);return top.cx+(r()-.5)*2*b.aim}
function play(mode,seed,bot,r){const g=A.newGame({mode,seed});let t=0,bad=0,nan=0,sleepT=[],landAt=new Map(),maxT=0;
 while(!g.over&&t<400){if(A.ready(g)){g.x=target(g,r,bot);const b=A.drop(g);if(b)DT[b.t]=(DT[b.t]||0)+1}
  const t0=performance.now();A.update(g,dt);maxT=Math.max(maxT,performance.now()-t0);t+=dt;
  for(const e of g.W.ev){if(e.e==='land')landAt.set(e.b.id,t);if(e.e==='fall')FT[e.b.t]=(FT[e.b.t]||0)+1;if(e.e==='sleep'&&landAt.has(e.b.id)){sleepT.push(t-landAt.get(e.b.id));landAt.delete(e.b.id)}}
  for(const b of g.W.bodies)for(let i=0;i<b.n;i++){const x=b.px[i],y=b.py[i];if(!isFinite(x)||!isFinite(y))nan++;else if(Math.abs(x)<A.PW/2-2&&y>2&&y<A.PH-2)bad++}}
 return{h:g.peak,falls:g.W.falls,time:t,bad,nan,sleepT,maxT,n:g.W.bodies.filter(b=>b.st==='rest').length}}
const q=(a,p)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.floor(p*(s.length-1))]};
let allBad=0,allNan=0;
for(const[k,b]of Object.entries(BOTS)){const H=[],F=[],T=[],S=[],M=[];const r=A.rng(7);
 for(let d=0;d<days;d++){const o=play('daily',A.hash('panda:2027-01-'+String(d+1).padStart(2,'0')),b,r);H.push(o.h/100);F.push(o.falls);T.push(o.time);S.push(...o.sleepT);M.push(o.maxT);allBad+=o.bad;allNan+=o.nan}
 console.log(`${k.padEnd(8)} 每日高度 中位 ${q(H,.5).toFixed(2)}m  [${q(H,.1).toFixed(2)}–${q(H,.9).toFixed(2)}]  掉落中位 ${q(F,.5)}  一局 ${q(T,.5).toFixed(0)}s  落地到睡着 中位 ${q(S,.5).toFixed(2)}s 90% ${q(S,.9).toFixed(2)}s  单帧最慢 ${Math.max(...M).toFixed(1)}ms`)}
{const r=A.rng(9),H=[],N=[];for(let i=0;i<10;i++){const o=play('free',1000+i,BOTS.ok,r);H.push(o.h/100);N.push(o.n)}
 console.log(`自由叠 ok 机器人 高度中位 ${q(H,.5).toFixed(2)}m  熊猫数中位 ${q(N,.5)}`)}
console.log('掉落率 '+Object.keys(DT).map(k=>k+' '+Math.round(100*(FT[k]||0)/DT[k])+'%').join('  '));
console.log(allNan?`✗ NaN ${allNan}`:'✓ 无 NaN',allBad?`✗ 穿进木架的点·帧 ${allBad}`:'✓ 没穿木架');
if(allNan)process.exit(1);

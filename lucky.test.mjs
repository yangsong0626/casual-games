// 机器人试算每夜目标：node lucky.test.mjs。lazy=一有钱就收、见人就招；ok=普通玩家；good=会攒堆
import fs from 'fs';
const src=fs.readFileSync(new URL('lucky.html',import.meta.url),'utf8').match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const A=new Function(src+';return{newNight,press,release,step,fever,radius,nightOf,UPS,LUCK}')();
let sd=1;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
const B={lazy:{react:.45,want:1,see:.3,rmax:.5},ok:{react:.35,want:3,see:.75,rmax:.75},good:{react:.2,want:4,see:.95,rmax:.9}};
function play(night,ups,b){const g=A.newNight({night,ups,total:0},rnd);g.tut=0;let wait=0,goal=null;
 while(!g.over){A.step(g,1/60);if((wait-=1/60)>0)continue;
  if(!g.hold){if(g.luck>=A.LUCK){A.fever(g);wait=b.react;continue}
   const p=g.seats.filter(s=>s.coin).length,free=g.seats.filter(s=>!s.who&&!s.coin).length,rat=g.guests.some(v=>v.type==='rat'&&v.st==='come');
   if(p&&(p>=b.want||!free||(rat&&rnd()<b.see))){A.press(g,'C');goal='C'}
   else if(free&&g.walkers.length){A.press(g,'G');goal='G'}
   wait=.05;continue}
  const r=A.radius(g);
  if(goal==='C'){const m=Math.max(0,...g.seats.filter(s=>s.coin).map(s=>Math.abs(s.u)));if(r>=m){A.release(g);wait=b.react}}
  else{const free=g.seats.filter(s=>!s.who&&!s.coin).length,inn=g.walkers.filter(w=>!w.no&&Math.abs(w.u)<=r),bad=inn.some(w=>w.type==='rat'||w.type==='broke'),n=inn.length;
   if((n>=Math.min(free,b.want===1?1:2)||r>=b.rmax&&n)&&(!bad||rnd()>b.see)){A.release(g);wait=b.react}else wait=.04}}
 return g.coins}
const keys=Object.keys(A.UPS);
for(let n=1;n<=10;n++){const goal=A.nightOf(n).goal;let o=`第${n}夜 目标${goal}`;
 for(const k in B){const r=[];for(let i=0;i<400;i++){const u=[...keys].sort(()=>rnd()-.5).slice(0,Math.min(8,n-1));r.push(play(n,u,B[k]))}r.sort((a,b)=>a-b);o+=` | ${k} 中位${r[200]} 过关${(r.filter(x=>x>=goal).length/4).toFixed(0)}%`}console.log(o)}

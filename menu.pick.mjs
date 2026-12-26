// node menu.pick.mjs 起始 结束 —— 离线给每关挑种子，输出 关:种子:胜率
import fs from 'fs';
const A=new Function(fs.readFileSync(new URL('menu.html',import.meta.url),'utf8').match(/<script id="core">([\s\S]*?)<\/script>/)[1]+';return{build,bot,rng,spec}')();
const[a,b]=process.argv.slice(2).map(Number);
for(let L=a;L<b;L++){const sp=A.spec(L);let best=null;const end=Date.now()+4500;
 for(let s=L*1000+1;Date.now()<end&&s<L*1000+1000;s++){const v=A.build(sp,A.rng(s));if(!v)continue;const Q=A.rng(s+7),all=v.menus.map((_,i)=>i);let k=0,n=0;for(;n<60;n++){if(n==10&&Math.abs(k/10-sp.goal)>.25)break;if(A.bot(v,v.g,all,Q,300))k++}
  if(n<60)continue;const d=Math.abs(k/60-sp.goal);if(!best||d<best.d)best={d,s,r:k/60};if(d<.02)break}
 console.log(`${L}:${best?best.s:0}:${best?best.r.toFixed(2):'none'}`)}

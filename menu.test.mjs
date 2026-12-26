// node menu.test.mjs [起始关] [结束关] —— 虫虫点菜：每关都有解、生成速度、乱走胜率
import fs from 'fs';
const A=new Function(fs.readFileSync(new URL('menu.html',import.meta.url),'utf8').match(/<script id="core">([\s\S]*?)<\/script>/)[1]+';return{make,bot,rng,eat,spec,route,stuck}')();
const[a=0,b=40]=process.argv.slice(2).map(Number);
for(let L=a;L<b;L++){const t=performance.now(),v=A.make(L),ms=performance.now()-t,g=v.g.slice(),used=new Set;
 for(const{w,p}of v.sol){if(used.has(w))throw Error('菜单重复 '+L);used.add(w);if(!v.edges.includes(p[0])||new Set(p).size!=p.length)throw Error('路线不合法 '+L);
  p.forEach((i,k)=>{if(g[i]=='#'||k&&!v.nb[p[k-1]].includes(i))throw Error('断路 '+L)});if(p.map(i=>g[i]).join('')!=v.menus[w].join(''))throw Error('没按菜单吃 '+L);A.eat(g,p)}
 if(g.some(x=>x&&x!='#')||used.size!=v.menus.length)throw Error('没吃光 '+L);
 // “走不通”的误报率：判死之后再用大得多的搜索去找路；同时记最慢一次判断
 let dead=0,wrong=0,slow=0;for(let z=0;z<12;z++){const Q=A.rng(L*50+z),h=v.g.slice();let rest=v.menus.map((_,i)=>i);while(rest.length){const t0=performance.now(),d=A.stuck(v,h,rest,Q);slow=Math.max(slow,performance.now()-t0);
  if(d){dead++;if(rest.some(w=>{for(let k=0;k<20;k++)if(A.route(v,h,v.menus[w],Q,6000).p)return true}))wrong++;break}
  let m=null;for(let k=0;k<80&&!m;k++){const w=rest[Q()*rest.length|0],r=A.route(v,h,v.menus[w],Q,2500);if(r.p)m=[w,r.p]}if(!m)break;A.eat(h,m[1]);rest=rest.filter(x=>x!=m[0])}}
 const R=A.rng(L+99);let k=0;for(let i=0;i<100;i++)if(A.bot(v,v.g,v.menus.map((_,i)=>i),R,300))k++;
 console.log(`关${L+1} ${v.w}x${v.h} 菜单${v.menus.length} 乱走胜率${k}% 目标${(A.spec(L).goal*100).toFixed(0)}% ${ms.toFixed(0)}ms 判死${dead} 误报${wrong} 判断最慢${slow.toFixed(0)}ms`)}

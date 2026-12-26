// node test.mjs —— 抽出三个游戏的 core 逻辑，用机器人批量试玩
import fs from 'fs';
const core=(f,ex)=>new Function(fs.readFileSync(new URL(f,import.meta.url),'utf8').match(/<script id="core">([\s\S]*?)<\/script>/)[1]+`;return{${ex}}`)();
{const A=core('caterpillar.html','makeLevel,bot,rng,pic,PICS');
 for(let i=0;i<A.PICS.length;i++){const p=A.pic(i);console.log(p.name);for(let y=0;y<p.n;y++)console.log(p.g.slice(y*p.n,y*p.n+p.n).map(c=>c||'·').join(' '))}
 for(let L=0;L<40;L++){const t=performance.now(),v=A.makeLevel(L),ms=performance.now()-t,cnt={};v.g.forEach(c=>c&&(cnt[c]=(cnt[c]||0)+1));v.lanes.flat().forEach(s=>cnt[s.c]-=s.n);if(Object.values(cnt).some(x=>x))throw Error('胃口总数不等于方块数 '+L);
  const R=A.rng(L+1);let g=0,r=0;for(let i=0;i<200;i++){g+=A.bot(v,R,.15);r+=A.bot(v,R,1)}console.log('关',L+1,v.name,'虫',v.lanes.flat().length,'较优策略胜率',g/200,'乱点胜率',r/200,ms.toFixed(0)+'ms')}}
{const B=core('light.html','fresh,deal,place,spots,rng,canAll,SH,N');
 const holes=b=>{let h=0;for(let i=0;i<64;i++)if(!b[i]){const x=i%8,y=i>>3;let o=0;if(x==0||b[i-1])o++;if(x==7||b[i+1])o++;if(y==0||b[i-8])o++;if(y==7||b[i+8])o++;h+=o*o}return h+b.filter(x=>x).length*2};
 for(const smart of[1,0])for(const w of[0,3,6]){let win=0,mv=[],bad=0;for(let s=0;s<60;s++){const R=B.rng(s*13+w+1);let b=B.fresh(w,R),lit=new Set,m=0,dead=false;
  while(lit.size<64&&!dead&&m<900){const h=B.deal(b,R);if(!B.canAll(b,h.map(p=>p.s)))bad++;while(h.length){let best=null;h.forEach((p,i)=>B.spots(b,p.s).forEach(([x,y])=>{const r=B.place(b,p.s,x,y,p.col),nl=r.lit.filter(k=>!lit.has(k)).length,sc=smart?nl*2.5-holes(r.b):R();if(!best||sc>best.sc)best={sc,r,i}}));if(!best){dead=true;break}b=best.r.b;best.r.lit.forEach(k=>lit.add(k));h.splice(best.i,1);m++;if(lit.size==64)break}}
  if(lit.size==64){win++;mv.push(m)}}mv.sort((a,b)=>a-b);console.log('窗',w+1,smart?'贪心':'乱放','完成率',win/60,'步数中位',mv[mv.length>>1],'发牌未确认可全放',bad)}}
{const F=core('fox.html','make,solve,holds');
 for(const n of[9,12,15]){let st=0,ms=0,multi=0;for(let s=1;s<=300;s++){const t=performance.now(),P=F.make(n==12?20261200+s:s*7919,n);ms=Math.max(ms,performance.now()-t);st+=P.steps;const r=F.solve(P);if(r.k.some((x,i)=>x!=P.sol[i]))throw Error('推理结果与答案不符');
   let c=0;for(let m=0;m<1<<n;m++){const q=[];let f=0;for(let i=0;i<n;i++){q[i]=m>>i&1;f+=q[i]}if(f!=P.F||q[P.given])continue;if(P.cl.every((cl,i)=>F.holds(cl,q)==!q[i]))c++}if(c!=1)multi++}
  console.log('狐狸',n,'人 300 题，平均推理步',(st/300).toFixed(1),'非唯一解',multi,'最慢生成',ms.toFixed(0)+'ms')}
 console.log(F.make(20261226,12).cl.map(c=>c.x))}

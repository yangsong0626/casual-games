// node good-nose.test.mjs [yards|daily|unique] [from] [to]
import fs from 'fs';
const A=new Function(fs.readFileSync(new URL('good-nose.html',import.meta.url),'utf8').match(/<script id="core">([\s\S]*?)<\/script>/)[1]+';return{make,spec,DAILY,solve,ahead,near}')();
// independent brute-force solver: counts every layout that fits, sharing no code with the game's solver
function layouts(P,cap=2){const N=P.N,at=Array(N*N).fill(false),dog=new Set(P.dogs.map(g=>g.i));let n=0;
 const line=P.dogs.map(g=>{const o=[];let x=g.i%N,y=Math.floor(g.i/N);for(;;){if(g.d==0)y--;if(g.d==1)x++;if(g.d==2)y++;if(g.d==3)x--;if(x<0||y<0||x>=N||y>=N)break;o.push(y*N+x)}return o});
 const by=Array.from({length:N*N},()=>[]);line.forEach((l,k)=>l.forEach(i=>by[i].push(k)));const left=line.map(l=>l.length),c=line.map(()=>0),hi=P.dogs.map(g=>g.n+(g.pup?1:0)),ok=k=>{const g=P.dogs[k];return g.pup?Math.abs(c[k]-g.n)==1:c[k]==g.n};
 const go=(i,b)=>{if(n>=cap||b>P.B||b+N*N-i<P.B)return;if(i==N*N){if(b==P.B)n++;return}
  for(const v of[0,1]){if(v&&(dog.has(i)||i%N&&at[i-1]||i>=N&&at[i-N]))continue;at[i]=!!v;let good=true;for(const k of by[i]){left[k]--;c[k]+=v;if(c[k]>hi[k]||c[k]+left[k]<P.dogs[k].n-(P.dogs[k].pup?1:0)||!left[k]&&!ok(k))good=false}
   if(good)go(i+1,b+v);for(const k of by[i]){left[k]++;c[k]-=v}at[i]=false}};
 go(0,0);return n}
const[what='yards',a=0,b=40]=[process.argv[2],...process.argv.slice(3).map(Number)];let worst=0,out=0,dogs=0;const hard={};
for(let L=a;L<b;L++){const sp=what=='daily'?A.DAILY:A.spec(L),t=performance.now(),P=A.make(what=='daily'?(20813+L)*101+7:L*733+11,sp),ms=performance.now()-t;worst=Math.max(worst,ms);
 if(!P)throw Error('no puzzle '+L);const sol=new Set(P.sol);
 for(const g of P.dogs){const n=A.ahead(P.N,g.i,g.d).filter(i=>sol.has(i)).length;if(g.pup?Math.abs(n-g.n)!=1:n!=g.n)throw Error('false tag '+L);if(g.n<0||sol.has(g.i))throw Error('bad dog '+L)}
 if(sol.size!=sp.B||P.sol.some(i=>A.near(P.N,i).some(j=>sol.has(j))))throw Error('bad bones '+L);
 const s=A.solve(P);if(!s||s.v.some((x,i)=>(x==1)!=sol.has(i)))throw Error('solver disagrees '+L);const k=layouts(P);if(k!=1)throw Error(`${k} layouts `+L);
 if(P.hard<sp.lo||P.hard>sp.hi)out++;hard[P.hard]=(hard[P.hard]||0)+1;dogs+=P.dogs.length;if(what!='daily'&&L<24)console.log(`yard ${L+1} ${P.N}x${P.N} bones ${P.B} dogs ${P.dogs.length} puppies ${P.dogs.filter(g=>g.pup).length} suppose-steps ${P.hard}/${s.steps} tries ${P.tries} ${ms.toFixed(0)}ms`)}
console.log(`${what} ${a}-${b}: all unique and guess-free; avg dogs ${(dogs/(b-a)).toFixed(1)}; suppose-steps ${JSON.stringify(hard)}; off target ${out}; slowest ${worst.toFixed(0)}ms`);

// Run with node tests/workshop.cjs at the project root. No DOM dependency.
const fs=require('node:fs'), assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),html=read('index.html');
let src=[...html.matchAll(/<script defer src="([^"?]+)/g)].map(m=>read(m[1])).join('\n;\n');
const cut=src.lastIndexOf("document.addEventListener('click',e=>");
assert(cut>0);
function checks(assert,html){
 let n=0,qa=0,formula=0,routes=0;
 for(const clientWidth of [245,350,800]){
  const root={clientWidth,nextElementSibling:{children:[],nextElementSibling:{}}};
  const xTicks=Array.from({length:8},(_,k)=>k+2);
  const rows=[{label:'solve',p:xTicks.map(n=>[n,n*1e-17])}];
  chart18(root,{rows,xTicks,axis:'n'});
  const ticks=[...root.innerHTML.matchAll(/<text [^>]*>([^<]+)<\/text>/g)].map(m=>m[1]);
  assert.deepEqual(ticks.slice(-8),xTicks.map(String));
  assert.equal(new Set(ticks.slice(2,7)).size,5);
  chart18(root,{rows:[{label:'large',p:[[0,1e25],[1,1e25]]}]});
  assert(!/NaN|Infinity/.test(root.innerHTML))
 }
 assert.equal(trials18.length,30);
 assert.equal(parts18.length,13);
 for(lang of [0,1])for(let i=0;i<30;i++){
  const t=trials18[i],book=chapters13[i],arg=argumentsByTopic[i];
  assert(!prompt18(i).includes('n = n')&&!prompt18(i).includes('@'));
  assert.equal(t.length,11);assert.equal(reasons18[i].length,3);assert.equal(extensions18[i].length,5);
  math16(extensions18[i][2]);formula++;
  for(const tex of [book[3],book[5],book[9],...arg.slice(2,5).map(a=>a[2])]){
   assert(setInk[tex]);for(const glyph of setInk[tex].matchAll(/<use href="#([^"]+)"/g))assert(html.includes('id="'+glyph[1]+'"'))
  }
  for(let k=2;k<=9;k++){
   const ex=exercise18(i,k);
   assert(mark18(ex,ex.value)[0]);assert(!mark18(ex,NaN)[0]);
   const sequence=checkpoints19(i,k);
   assert.equal(sequence.length,3);assert.equal(sequence[2].value,ex.value);
   for(const step of sequence){
    assert([step.q,step.tex,step.hint,step.key].every(s=>s&&!s.includes('@')), 'Unresolved placeholder in lesson '+(i+1));
    assert(Number.isFinite(step.value)&&mark18(step,step.value)[0]);assert(!mark18(step,NaN)[0]);
    assert(!math16(step.tex).includes('katex-error'));formula++
   }
   assert(!ex.q.includes('@'));qa++
  }
  for(let [id] of parts18){
   location.hash=url18(i,id);
   const part=partContent12(i,'studio');assert(part.includes('data-page="'+id+'"'));assert(!part.includes('undefined'));routes++
  }
  const [lo,hi,step,base,risk]=t.slice(0,5).map(Number);
  for(let v of [base,risk])assert(v>=lo&&v<=hi);
  for(let j=0;j<=Math.round((hi-lo)/step);j++){
   const v=+(lo+j*step).toPrecision(12),model=model18(i,v);
   assert(model.rows.length>=2);assert(model.rows.every(row=>row.p.length>0));
   const root={clientWidth:275,nextElementSibling:{children:[],nextElementSibling:{}}};
   chart18(root,model);
   assert(!/undefined|NaN|Infinity/.test(root.innerHTML+root.nextElementSibling.innerHTML),i+' at '+v);
   n++
  }
 }
 for(let [k,expected] of [[0,[1,2,4]],[1,[1,2,4]],[2,[2,2,4]]]){
  order18(k).rows.forEach((r,j)=>assert(Math.abs(r.orders.at(-1)-expected[j])<.04))
 }
 assert.deepEqual(model18(4,0).rows[0].p.slice(0,4).map(p=>p[1]),[0,1,0,1]);
 assert.equal(model18(9,90).rows[0].p.at(-1)[1],2);
 // Missed prerequisites take priority, even when a dependent lesson was attempted later.
 assert.equal(planData19(4).queue[0].path,'#lesson/2/studio/drill/2');
 attempt19(1,4,-16,'practice',false,0);
 attempt19(4,4,3,'practice',false,0);
 const study=planData19(4);
 assert.equal(study.pending.length,2);
 assert.equal(study.queue[0].path,base19(1,4));
 assert.equal(category19(study.pending[0]),'sign');
 assert.equal(category19({i:4,n:4,step:0,lastWrong:-1/3}),'inverse');
 assert.equal(category19({i:4,n:4,step:0,lastWrong:-30}),'scale');
 assert.equal(category19({i:4,n:4,source:'skip'}),'skip');
 attempt19(1,4,4,'practice',true);
 attempt19(1,4,4,'practice',true);
 assert.equal(today19().keys.length,1);
 assert.equal(planData19(4).pending.length,1);
 assert(!planData19(4).due.includes(1));
 assert.equal(planData19(4).entries['1.4'].misses,1);
 save('exam19.0',{items:Array.from({length:10},(_,k)=>[k*3,2]),answers:Array(10).fill(''),k:4,at:Date.now()});
 assert.equal(planData19(4).queue[0].path,examURL19(4,0));
 assert.equal(planData19(4).drafts[0].k,4);
 console.log({graphs:n,tasks:qa,equations:formula,routes})
}
const data=new Map();
const store={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
Function('location','window','document','assert','html','localStorage',src.slice(0,cut)+'\n;('+checks.toString()+')(assert,html)')({hash:''},{},{},assert,html,store);

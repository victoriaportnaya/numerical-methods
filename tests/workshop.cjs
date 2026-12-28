// Run with node tests/workshop.cjs at the project root. No DOM dependency.
const fs=require('node:fs'), assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),html=read('index.html');
let src=[...html.matchAll(/<script defer src="([^"?]+)/g)].map(m=>read(m[1])).join('\n;\n');
const cut=src.lastIndexOf("document.addEventListener('click',e=>");
assert(cut>0);
function checks(assert,html){
 let n=0,qa=0,formula=0,routes=0;
 assert.equal(trials18.length,30);
 assert.equal(parts18.length,12);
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
   assert(!ex.q.includes('@'));math16(ex.tex);qa++;formula++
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
 console.log({graphs:n,tasks:qa,equations:formula,routes})
}
Function('location','window','document','assert','html',src.slice(0,cut)+'\n;('+checks.toString()+')(assert,html)')({hash:''},{},{},assert,html);

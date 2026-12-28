// Exercise the actual worker's Python path with the bundled WebAssembly interpreter.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
const src=['course','advanced','exercises','trainer19','projects18','notebook18','python'].map(n=>{
 const s=read(n+'.js');return n==='advanced'?s.split('lesson(`')[0]:s
}).join('\n;\n');
const {pythonWorker16,imports18,browserPlots18,cells18,checks20,readCells20,checkpoints19,notebookFile20,setLang}=Function("let lang=0;const L=(en,uk)=>lang?uk:en;"+src+"\nreturn {pythonWorker16,imports18,browserPlots18,cells18,checks20,readCells20,checkpoints19,notebookFile20,setLang:l=>lang=l}")();
async function run(){
 const messages=[];
 const {loadPyodide}=require('../runtime/pyodide.js');
 const self={loadPyodide:opts=>loadPyodide({...opts,indexURL:path.resolve('runtime')+'/'})};
 const init=Function('self','importScripts','postMessage','return ('+pythonWorker16.toString()+')')(
  self,()=>{},data=>messages.push(data)
 );
 init();
 await self.onmessage({data:{files:{'openblas-0.3.26.zip':1},source:imports18+'\n'+browserPlots18,keep:true}});
 assert(messages.at(-1).session,JSON.stringify(messages.at(-1)));
 async function cell(code,number=1,error=false){
  await self.onmessage({data:{code,number}});
  const result=messages.at(-1);
  assert.equal(result.failed,error,result.output);return result.output
 }
 await cell('x20=7');
 assert.equal(await cell('x20**2',2),'49');
 assert.match(await cell('1 / 0',3,true),/ZeroDivisionError/);
 assert.equal(await cell('x20+1',4),'8');
 for(let i=0;i<30;i++){
  for(const l of [0,1]){
   setLang(l);
   const name='Numerics-'+String(i+1).padStart(2,'0')+'-'+(l?'uk':'en');
   const raw=read('exercises/'+name+'-exercise.ipynb');
   const blank=cells18(i,-1,true);
   assert.deepEqual(readCells20(raw),blank);
   assert.deepEqual(JSON.parse(raw),notebookFile20(i,blank,-1,true));
   const pdf=fs.readFileSync('handouts/'+name+'.pdf');
   assert(pdf.subarray(0,5).equals(Buffer.from('%PDF-')));
   assert(pdf.length>15000);
   const built=notebookFile20(i,cells18(i));
   assert.deepEqual(readCells20(JSON.stringify(built)),cells18(i));
  }
  const parts=cells18(i);
  const trace=await cell(parts[0]);
  const nums=trace.split('\n').map(line=>Number(line.split(' = ')[1]));
  const wanted=checkpoints19(i,4);
  assert.equal(nums.length,3);
  nums.forEach((v,j)=>assert(Math.abs(v-wanted[j].value)<1e-10,trace));
  const graph=await cell(parts[1],2);
  assert.equal(graph.split('__graph18').length,3);assert.equal((await cell(parts[2],3)).split('\n').length,8);
  const grade=async()=>JSON.parse((await cell(checks20(i))).split('__tests20')[1]);
  assert((await grade()).every(row=>row[3]));
  assert.match(await cell(checks20(i,true)),/8 \/ 8/);
  await cell(`saved_solve = solve
def solve(n):
    if n == 5:
        raise ZeroDivisionError
    return saved_solve(n)`);
  const partial=await grade();
  assert.equal(partial.filter(row=>row[3]).length,7);
  assert.equal(partial[3][1],'ZeroDivisionError');
  await cell(`def solve(n):
    x = saved_solve(n)
    return [str(x), True, [x], np.array([x]), complex(x), np.nan, np.inf, np.float64(x)][n-2]`);
  const typed=await grade();
  assert.deepEqual(typed.slice(0,7).map(row=>row[1]),[...Array(5).fill('TypeError'),'ValueError','ValueError']);
  assert(typed[7][3]);
  await cell('def solve(n):\n    return None if n == 4 else -123.0');
  const misses=await grade();assert(misses.every(row=>!row[3]));assert.equal(misses[2][1],'TypeError');
  await cell(cells18(i,-1,true)[0]);assert((await grade()).every(row=>row[1]==='NotImplementedError'));
 }
 console.log('30 lessons, 60 PDFs + 60 exercise files, live variable reuse, exceptions, 90 trace values, 240 passing and 480 failing cases, 30 partial failures and 240 return type checks verified.');
}
run().catch(e=>{console.error(e);process.exitCode=1})

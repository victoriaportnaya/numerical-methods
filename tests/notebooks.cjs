// Run from repository root. Exercises the same Pyodide distribution as the course.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const code=['exercises','projects18','notebook18'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n');
const {projects18,exercise18,imports18,browserPlots18,cells18}=Function("const L=(a,b)=>a;\n"+code+"\nreturn {projects18,exercise18,imports18,browserPlots18,cells18}")();
async function run(){
 let output='';
 const py=await require('../runtime/pyodide.js').loadPyodide({indexURL:path.resolve('runtime')+'/',stdout:line=>output+=line+'\n'});
 await py.loadPackage(['numpy','scipy']);
 const runCells=(i,project=-1)=>{
  output='';
  const src=[imports18,browserPlots18,...cells18(i,project)];
  if(project<0){
   const vals=Array.from({length:8},(_,j)=>exercise18(i,j+2).value);
   src.push('np.testing.assert_allclose(ys,ref,rtol=1e-8,atol=1e-10)','np.testing.assert_allclose(ys,'+JSON.stringify(vals)+',rtol=1e-8,atol=1e-10)')
  }
  py.runPython('exec('+JSON.stringify(src.join('\n'))+', {})');
  assert.ok(output.includes('__graph18')&&output.length<30000);
  for(let s of output.split('\n'))if(s.startsWith('__graph18'))JSON.parse(s.slice(9));
  if(project>=0)console.log(project+1,output.split('\n')[0],output.length)
 };
 for(let i=0;i<30;i++)runCells(i);
 console.log('240 solver values and scientific references agree');
 projects18.forEach((p,i)=>{assert.equal(p.length,8);runCells(0,i)});
 assert.equal(output.split('__img18').length,3)
}
run().catch(e=>{console.error(e);process.exitCode=1})

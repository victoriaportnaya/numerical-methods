// Publish a blank, self-contained Python exercise for each topic in both languages.
const fs=require('node:fs');
const src=['course','advanced','exercises','trainer19','projects18','notebook18'].map(n=>{
 const content=fs.readFileSync(n+'.js','utf8');
 return n==='advanced'?content.split('lesson(`')[0]:content
}).join('\n;\n');
fs.mkdirSync('exercises',{recursive:true});
function build(fs){
 if(titles.length!==30)throw Error('Incomplete course');
 for(lang of [0,1])for(let i=0;i<titles.length;i++){
  const nb=notebookFile20(i,cells18(i,-1,true),-1,true);
  fs.writeFileSync('exercises/'+file20(i,'exercise','ipynb'),JSON.stringify(nb,null,2)+'\n')
 }
}
Function('fs',"let lang=0;const L=(en,uk)=>lang?uk:en,pad=v=>String(v).padStart(2,'0');\n"+src+'\n;('+build.toString()+')(fs)')(fs)

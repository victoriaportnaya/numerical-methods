// Run from repository root. Only the course content and its SVG paths are needed.
const fs=require('node:fs'),read=f=>fs.readFileSync(f,'utf8');
const src=['course','advanced','book','analysis','proofs','proof18','algorithms','setting','exercises'].map(n=>n==='advanced'?read('advanced.js').split('lesson(`')[0]:read(n+'.js')).join('\n;\n');
const {titles,chapters13,analysis16,argumentsByTopic,reasons18,procedures,setInk,families18}=Function(src+'\nreturn {titles,chapters13,analysis16,argumentsByTopic,reasons18,procedures,setInk,families18}')();
const defs=new Map([...read('index.html').matchAll(/<path id="([^"]+)" d="([^"]+)"/g)].map(m=>[m[1],m[2]]));
const equations={};
function eq(tex){
 if(!(tex in equations)){
  if(!setInk[tex])throw Error(tex);
  const svg=setInk[tex].split('</svg>')[0].split('>').slice(1).join('>').replace(/<use href="#([^"]+)" x="([^"]+)"\/>/g,(_,id,x)=>{
   if(!defs.has(id))throw Error(id);
   return '<path transform="translate('+x+' 0)" d="'+defs.get(id)+'"/>'
  });
  if(svg.includes('<use'))throw Error(svg.slice(0,170));
  equations[tex]={box:setInk[tex].match(/viewBox="([^"]+)"/)[1],svg}
 }
 return {eq:tex}
}
const lessons=titles.map((t,i)=>{
 const book=chapters13[i],proof=argumentsByTopic[i],a=analysis16[i],problem=families18[i];
 return {title:t,book:book.map(s=>typeof s==='string'?eq(s):s),rate:a.rate,trap:a.trap,proof:proof.slice(0,2),
 steps:proof.slice(2,5).map((s,j)=>[reasons18[i][j],s.slice(0,2),eq(s[2])]),
 methods:procedures.filter(p=>p.i===i).map(p=>({...p,steps:p.steps.map(s=>[s.slice(0,2),eq(s[2])])})),
 problem:problem.slice(1,3).map(s=>s.replaceAll('@','4')),hint:problem.slice(3,5),answer:problem[0](4)[0]}
});
if(lessons.length!==30)throw Error('Incomplete course');
process.stdout.write(JSON.stringify({lessons,equations}));

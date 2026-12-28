
'use strict';
// Only these fields can enter Firestore. Drafts, code, imported files and
// unfinished exam answers never go through the network adapter.
const Progress24=(()=>{
 const sets=['done','solved','savedLessons'],maps=['journal19','field11'];
 const id='(?:[0-9]|[12][0-9])';
 const allowed=new RegExp('^(?:last|module12|bookLast13|limit19|activity19|outcomes19|journal19|field11|done|solved|savedLessons|recent22|(?:checks16|review18|tasks12|case12|bookAt13|spot22|workshop19)\\.'+id+'|drill18\\.'+id+'\\.[2-9]|algorithm\\.'+id+'\\.(?:active|0|1)|step12\\.'+id+'\\.[01]|part12\\.(?:lesson|lab)\\.'+id+')$');
 const int=(x,hi,lo=0)=>Number.isInteger(x)&&x>=lo&&x<=hi;
 const num=x=>Number.isFinite(x)?x:null;
 const nat=x=>int(x,Number.MAX_SAFE_INTEGER)?x:0;
 const validId=(key,n)=>int(n,29)||key==='solved'&&int(n,129,100);
 const hash=(s,i)=>typeof s==='string'&&/^#(?:lab|lesson)\/\d{1,2}\/[a-z0-9./-]{1,140}$/.test(s)&&Number(s.split('/')[1])===i+1;
 const cleanGrade=s=>({attempts:nat(s?.attempts),correct:nat(s?.correct),streak:nat(s?.streak),due:nat(s?.due),missed:!!s?.missed});
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function clean(k,v){
  if(v==null)return;
  const [key,index,tail]=k.split('.'),i=Number(index);
  if(sets.includes(key)&&Array.isArray(v))return [...new Set(v.filter(n=>validId(key,n)))];
  if(key==='journal19'){
   const out={};
   for(const [slot,r] of Object.entries(v)){
    if(!r||!int(r.i,29)||!int(r.n,9,-1)||slot!==r.i+'.'+r.n)continue;
    out[slot]={i:r.i,n:r.n,source:['skip','exam','practice','lesson','guided'].includes(r.source)?r.source:'lesson',ok:r.ok===true,time:nat(r.time),attempts:nat(r.attempts),step:int(r.step,2)?r.step:2,lastWrong:num(r.lastWrong),misses:nat(r.misses)}
   }
   return out
  }
  if(key==='field11'){
   const out={};
   for(const [slot,r] of Object.entries(v)){
    if(!r||!int(+slot,29)||String(+slot)!==slot||!Array.isArray(r.passed))continue;
    out[slot]={chosen:!!r.chosen,pick:int(r.pick,4,-1)?r.pick:-1,variant:int(r.variant,2)?r.variant:0,passed:[...new Set(r.passed.filter(n=>int(n,2)))]}
   }
   return out
  }
  if(key==='outcomes19'&&Array.isArray(v))return v.filter(r=>r&&int(r.mode,3)&&nat(r.at)&&Array.isArray(r.items)&&Array.isArray(r.answers)&&r.items.length===[10,15,30,30][r.mode]&&r.items.length===r.answers.length&&r.items.every(t=>Array.isArray(t)&&int(t[0],29)&&int(t[1],9,2))).slice(0,20).map(r=>({mode:r.mode,at:r.at,score:nat(r.score),items:r.items.map(([a,b])=>[a,b]),answers:r.answers.map(num)}));
  if(key==='recent22'&&Array.isArray(v))return [...new Set(v.filter(n=>int(n,29)))];
  if(key==='activity19'&&typeof v.day==='string'&&/^[\w ]{1,28}$/.test(v.day)&&Array.isArray(v.keys))return {day:v.day,keys:[...new Set(v.keys.filter(s=>typeof s==='string'&&/^(?:\d{1,2}\.-?[0-9]|exam\.\d{1,16})$/.test(s)))].slice(-400)};
  if(key==='checks16'&&Array.isArray(v))return Array.from({length:3},(_,j)=>cleanGrade(v[j]));
  if(key==='review18')return {due:nat(v.due),gap:Math.min(365,nat(v.gap)),turn:nat(v.turn)};
  if(key==='algorithm'&&tail!=='active'&&Array.isArray(v.marked))return {practice:!!v.practice,marked:v.marked.slice(0,40).map(Boolean)};
  if(key==='drill18'&&typeof v==='boolean')return v;
  if(key==='part12'&&typeof v==='string'&&/^(overview|theory|further|algorithm|proof|example|casework|experiment|program|questions|studio)$/.test(v))return v;
  if(['workshop19','spot22'].includes(key)&&hash(v,i))return v;
  const bounds={module12:9,bookLast13:29,last:29,limit19:30,algorithm:1,bookAt13:6,tasks12:3,case12:4,step12:40};
  if(Object.hasOwn(bounds,key)&&int(v,bounds[key],['limit19','bookAt13'].includes(key)?1:0))return v
 }
 // Version individual lesson flags and attempts so independent edits from two
 // devices survive a transaction retry. False flags are explicit removals.
 function store(raw={}){
  const rows=Object.create(null);
  let dirty=false;
  const put=(key,val,at)=>{
   const old=rows[key];
   if(old&&same(old[1],val))return;
   const t=Math.max(old?old[0]+1:1,at);
   rows[key]=[t,val];dirty=true
  };
  function entries(key){
   const a=[],prefix=key+'@';
   for(const k of Object.keys(rows))if(k.startsWith(prefix))a.push([k.slice(prefix.length),rows[k][1],rows[k][0]]);
   return a
  }
  function get(key,fallback){
   if(sets.includes(key))return entries(key).filter(([,on])=>on).map(([j])=>+j);
   if(maps.includes(key))return Object.fromEntries(entries(key).map(([j,r])=>[j,JSON.parse(JSON.stringify(r))]));
   return rows[key]?JSON.parse(JSON.stringify(rows[key][1])):fallback
  }
  function write(key,value,at=Date.now(),guest=false){
   if(!allowed.test(key))return false;
   const v=clean(key,value);
   if(v===undefined)return true;
   if(sets.includes(key)){
    const old=get(key,[]);
    for(const n of new Set([...old,...v])){
     if(guest&&(!v.includes(n)||rows[key+'@'+n]))continue;
     put(key+'@'+n,v.includes(n),at)
    }
   }else if(maps.includes(key)){
    for(const [j,item] of Object.entries(v)){
     const k=key+'@'+j,prev=rows[k]?.[1];
     if(key==='field11'&&prev){
      item.chosen||=prev.chosen;item.passed=[...new Set([...item.passed,...prev.passed])].sort()
     }
     if(guest&&prev&&(key!=='journal19'||prev.time>=item.time))continue;
     put(k,item,guest?item.time||at:at)
    }
   }else if(!guest||!rows[key])put(key,v,at);
   return true
  }
  function merge(incoming){
   for(const [k,tuple] of Object.entries(incoming||{})){
    const [key,slot,extra]=k.split('@');
    if(extra!==undefined||!allowed.test(key)||!Array.isArray(tuple)||!nat(tuple[0]))continue;
    let [stamp,v]=tuple;
    if(sets.includes(key)){
     if(typeof v!=='boolean'||!validId(key,+slot)||String(+slot)!==slot)continue
    }else if(maps.includes(key)){
     if(!slot||!Object.hasOwn(clean(key,{[slot]:v}),slot))continue;
     v=clean(key,{[slot]:v})[slot]
    }else{
     if(slot!==undefined)continue;
     v=clean(key,v);if(v===undefined)continue
    }
    const old=rows[k];
    if(!old){rows[k]=[stamp,v];continue}
    const win=stamp>old[0]||(stamp===old[0]&&JSON.stringify(v)>JSON.stringify(old[1]));
    const a=win?v:old[1],b=win?old[1]:v;
    let merged=a;
    if(key==='outcomes19')merged=Array.from(new Map([...b,...a].map(r=>[r.at,r])).values()).sort((x,y)=>y.at-x.at).slice(0,20);
    if(key==='recent22')merged=[...new Set([...a,...b])];
    if(key==='activity19'&&a.day===b.day)merged={day:a.day,keys:[...new Set([...a.keys,...b.keys])].sort().slice(-400)};
    if(key==='field11')merged={...a,chosen:a.chosen||b.chosen,passed:[...new Set([...a.passed,...b.passed])].sort()};
    rows[k]=[Math.max(stamp,old[0]),merged]
   }
  }
  merge(raw);
  return {write,get,merge,rows,changed(){const d=dirty;dirty=false;return d}}
 }
 return {store,allows:k=>allowed.test(k)}
})();

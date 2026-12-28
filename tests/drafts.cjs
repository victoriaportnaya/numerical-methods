
const fs=require('node:fs'),assert=require('node:assert/strict');
const Drafts=Function(fs.readFileSync('drafts25.js','utf8')+'\nreturn Drafts25;')();
const cloud=new Map(),listeners=new Set();
let online=true;
const snapshot=()=>({metadata:{},docs:[...cloud].map(([id,data])=>({id,data:()=>data}))});
const fire={
 collection:(db,name,user,dir)=>{assert.deepEqual([name,user,dir],['progress','person','drafts']);return 'root'},
 doc:(col,id)=>id,
 serverTimestamp:()=>1,
 onSnapshot:(c,opts,fn)=>{listeners.add(fn);fn(snapshot());return ()=>listeners.delete(fn)},
 getDocsFromServer:async()=>snapshot(),
 runTransaction:async(db,worker)=>{
  if(!online)throw Error('Offline');
  const updates=[];
  const result=await worker({
   get:async k=>({exists:()=>cloud.has(k),data:()=>cloud.get(k)}),
   set:(k,d)=>updates.push(()=>cloud.set(k,d)),delete:k=>updates.push(()=>cloud.delete(k))
  });
  updates.forEach(fn=>fn());
  if(updates.length)listeners.forEach(fn=>fn(snapshot()));
  return result
 }
};
function device(){
 const items=new Map();
 const storage={get length(){return items.size},key:i=>[...items.keys()][i],getItem:k=>items.get(k)??null,setItem:(k,v)=>items.set(k,v),removeItem:k=>items.delete(k)};
 const d={editing:false};
 d.connect=()=>{
  d.app=Drafts.create({api:{db:{},fire},uid:'person',storage,editing:()=>d.editing,notify(){},reload(){}});
  d.app.start()
 };
 d.connect();return d
}
(async()=>{
 for(let i=0;i<30;i++){
  for(const k of ['cells18.','solution20.','import20.','original20.','answer-','py-text-','mat-text-','js-text-','guided25.','reason25.'])assert(Drafts.handles(k+i));
  for(let n=2;n<=9;n++)assert(Drafts.handles(`training19.${i}.${n}`));
  for(let n=0;n<=2;n++)assert(Drafts.handles(`case25.${i}.${n}`));
  assert(Drafts.handles('answer-'+(i+100)))
 }
 assert(!Drafts.handles('authToken'));assert(!Drafts.handles('cells18.30'));
 assert(!Drafts.valid('cells18.0',[{}]));assert(!Drafts.valid('exam19.1',{items:[]}));
 const one=device(),two=device(),key='cells18.2',code=['# Привіт\nx=23','print(x)'];
 one.app.save(key,code);await one.app.flush();assert.deepEqual(two.app.get(key),code);
 two.editing=true;
 one.app.save(key,['x=5']);await one.app.flush();assert.deepEqual(two.app.get(key),code);
 assert(two.app.state().delayed);two.app.save(key,['x=6']);two.editing=false;two.app.applyWaiting();
 assert(two.app.conflicts.has(key));assert.equal(two.app.get(key)[0],'x=6');
 two.app.resolve(key,true);await two.app.flush();assert.equal(one.app.get(key)[0],'x=6');
 const large=Array.from({length:32},()=>('α'.repeat(38000)+'🍀'.repeat(8200)));
 one.app.save(key,large);await one.app.flush();assert(cloud.size>8);assert.deepEqual(two.app.get(key),large);
 for(const doc of cloud.values())assert(Buffer.byteLength(doc.data)<900000&&doc.data.length<=180000);
 one.app.save(key,code);await one.app.flush();assert.equal(cloud.size,1);
 online=false;two.app.save('reason25.3','proof');await two.app.flush();assert(two.app.state().pending);two.app.close();
 online=true;two.connect();await two.app.flush();assert.equal(one.app.get('reason25.3'),'proof');
 one.app.save('reason25.3','');await one.app.flush();assert(!cloud.has('reason25.3'));assert.equal(two.app.get('reason25.3',''),'');
 one.app.save(key,['draft A']);two.app.save(key,['draft B']);await two.app.flush();await one.app.flush();
 assert(one.app.conflicts.has(key));one.app.resolve(key,false);assert.deepEqual(one.app.get(key),['draft B']);
 one.app.close();two.app.close();assert.equal(listeners.size,0);
 console.log('Realtime draft updates, focused editors, conflicts, multipart Unicode notebooks, deletion and offline restore passed')
})().catch(e=>{console.error(e);process.exit(1)});

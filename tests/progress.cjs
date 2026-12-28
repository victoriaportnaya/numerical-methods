
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const source=f=>fs.readFileSync(f,'utf8');
const progress=Function(source('progress24.js')+'\nreturn Progress24')();
const a=progress.store();
for(const key of ['answer-1','cells18.2','py-text-2','original20.1','solution20.1','exam19.1','import20.1','training19.1.2','authToken'])assert(!a.write(key,'private text'));
a.write('done',[1,2],5);a.write('savedLessons',[4],6);
a.write('journal19',{'1.2':{i:1,n:2,time:3,attempts:3,ok:true,step:4,secret:'private text'}});
a.write('field11',{0:{chosen:true,passed:[1]}});
a.write('checks16.1',[{attempts:1,correct:1}]);
assert(!JSON.stringify(a.rows).includes('private text'));
const b=progress.store(a.rows);b.write('done',[1,2,7],8);a.write('done',[1],9);
a.merge(b.rows);b.merge(a.rows);
assert.deepEqual(a.get('done'),[1,7]);assert.deepEqual(a.get('done'),b.get('done'));
a.write('savedLessons',[],10);a.merge(b.rows);assert.deepEqual(a.get('savedLessons'),[]);
const map=new Map();let fail=false,latest;
const fire={
 getFirestore:()=>({}),doc:(db,collection,uid)=>{if(uid===undefined)return db+collection;assert.equal(collection,'progress');return uid},
 collection:(_,name,id,dir)=>id+'/'+dir+'/',
 getDocsFromServer:async path=>({docs:[...map.keys()].filter(k=>k.startsWith(path)).map(k=>({id:k.slice(path.length),data:()=>map.get(k)}))}),
 onSnapshot:(path,opts,cb)=>{fire.getDocsFromServer(path).then(s=>cb({...s,metadata:{}}));return ()=>{}},
 serverTimestamp:()=>99,
 runTransaction:async(db,cb)=>{
  if(fail)throw Error('Disconnected');
  return cb({
   get:async key=>({exists:()=>map.has(key),data:()=>map.get(key)}),
   set:(key,value)=>{assert.equal(value.version,1);assert.equal(value.updated,99);map.set(key,value);if(!key.includes('/'))latest=value},delete:key=>map.delete(key)
  })
 }
};
function device(){
 const dom=new JSDOM(source('index.html'),{url:'https://course.test/#home',runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window,ctx=dom.getInternalVMContext(),q=s=>w.document.querySelector(s),run=s=>vm.runInContext(s,ctx);
 w.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
 w.ResizeObserver=w.IntersectionObserver=class{observe(){} disconnect(){}};
 w.scrollTo=w.HTMLElement.prototype.scrollIntoView=()=>{};
 w.HTMLCanvasElement.prototype.getContext=()=>({});
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
 w.HTMLDialogElement.prototype.close=function(){this.open=false};
 w.confirm=()=>true;
 let callback,uid='alice';
 const auth={
  getAuth:()=>({}),onAuthStateChanged:(auth,fn)=>{callback=fn;fn(null)},
  signOut:async()=>callback(null),GoogleAuthProvider:class{setCustomParameters(){}},
  signInWithPopup:async()=>callback({uid,email:uid+'@test.invalid'})
 };
 w.adapters=[{getApps:()=>[],initializeApp:()=>({})},auth,fire];
 for(const script of w.document.scripts){
  const filename=script.getAttribute('src').split('?')[0];
  let code=source(filename);
  if(filename==='account24.js')code=code.replace(/await Promise\.all\(\['app'.+?;$/m,'await Promise.resolve(window.adapters);');
  vm.runInContext(code,ctx,{filename})
 }
 const tick=()=>new Promise(resolve=>setImmediate(resolve));
 const click=async sel=>{assert(q(sel),sel);q(sel).click();await tick()};
 async function signin(id){uid=id;await click('#account24');await click('.google24');assert(q('.who24').textContent.startsWith(id))}
 return {w,run,q,signin,click,tick}
}
(async()=>{
 const d=device(),second=device();
 d.run("save('done',[3]);save('cells18.3',['guest secret'])");
 await d.signin('alice');
 assert.equal(d.run('done.length'),0);
 await d.click('.import24');await d.click('.sync24');await d.tick();
 assert.equal(d.run('done[0]'),3);
 d.run("save('solved',[5]);save('answer-5','secret');save('spot22.3','#lesson/4/questions');save('cells18.3',['test secret'])");
 await d.click('.sync24');
 assert(!latest.data.includes('secret'));
 await second.signin('alice');
 assert.equal(second.run('done[0]'),3);
 assert.equal(second.run('solved[0]'),5);
 assert.equal(second.run("read('cells18.3')[0]"),'test secret');
 assert.equal(second.run("read('answer-5')"),'secret');
 assert(!map.has('bob/drafts/cells18.3'));
 second.run("save('cells18.3',['two']);save('exam19.0',{items:Array.from({length:10},()=>[2,3]),answers:Array(10).fill('4'),k:4,at:10})");
 await second.click('.sync24');d.run("save('cells18.3',['one'])");await d.click('.sync24');
 assert(d.q('.versions25 details'));
 assert.equal(d.run("read('cells18.3')[0]"),'one');
 assert.equal(d.run("read('exam19.0').k"),4);
 await d.click('.versions25 button:last-child');
 assert.equal(d.run("read('cells18.3')[0]"),'two');
 d.run("save('answer-5','')");await d.click('.sync24');
 assert(!map.has('alice/drafts/answer-5'));
 assert.equal(second.run('resume12(3)'),'#lesson/4/questions');
 second.run("save('done',[3,8])");await second.click('.sync24');
 d.run("save('done',[3,9])");await d.click('.sync24');
 assert.equal(d.run("done.sort().join(',')"),'3,8,9');
 fail=true;d.run("save('savedLessons',[5]);save('training19.1.2',{k:1,solo:false,hint:false,answer:'1/3',time:4})");await d.click('.sync24');
 assert(d.q('.warn24'));fail=false;await d.click('.sync24');
 await second.click('.sync24');assert.equal(second.run('savedLessons[0]'),5);
 assert.equal(second.run("read('training19.1.2').answer"),'1/3');
 assert.equal(second.run("read('unfinished19')['1.2'].k"),1);
 const visit=(device,path)=>device.run('history.replaceState(null,"","#lesson/4/'+path+'");render()');
 for(const [route,selector,code] of [
  ['questions','.scratch25 textarea','A proof in progress'],
  ['questions','[data-question="103"] input','2/3'],
  ['studio/book/exercise','.cell20 textarea','# coding on two devices\nx = 4']
 ]){
  visit(d,route);visit(second,route);
  const editor=d.q(selector);assert(editor,selector);
  editor.value=code;editor.dispatchEvent(new d.w.Event('input',{bubbles:true}));
  await d.click('.sync24');await second.click('.sync24');
  assert.equal(second.q(selector).value,code);
  assert(!latest.data.includes(code))
 }
 d.run("save('py-text-3','')");await d.click('.sync24');await second.click('.sync24');
 assert.equal(second.run("read('py-text-3','starter')"),'');
 await d.click('.exit24');assert.equal(d.run("done.join(',')"),'3');
 assert.equal(d.run("read('cells18.3')[0]"),'guest secret');
 await d.signin('bob');assert.equal(d.run('done.length'),0);assert(!d.run("read('cells18.3',null)"));
 d.w.close();second.w.close();
 console.log('Storage allowlist, guest import, two devices, account isolation, retries and sign-out passed')
})().catch(e=>{console.error(e);process.exit(1)});

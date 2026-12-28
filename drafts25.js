
'use strict';
// Per-account records are separate from progress. Every save checks the last
// version seen by its editor, including edits queued while a device was offline.
const Drafts25=(()=>{
 const lesson='(?:[0-9]|[12][0-9])';
 const allowed=new RegExp('^(?:(?:cells18|solution20|import20|original20)\\.(?:p[0-7]|'+lesson+')|(?:py|js|mat)-text-'+lesson+'|answer-(?:'+lesson+'|1[0-2][0-9])|(?:reason25|guided25)\\.'+lesson+'|case25\\.'+lesson+'\\.[0-2]|training19\\.'+lesson+'\\.[2-9]|exam19\\.[0-3])$');
 const handles=k=>allowed.test(k),isBook=k=>/^(cells18|solution20|import20|original20)\./.test(k);
 const copy=x=>JSON.parse(JSON.stringify(x)),same=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 const integer=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
 const stamp=()=>crypto.randomUUID();
 function valid(k,v){
  if(!handles(k))return false;
  if(v===null)return true;
  if(isBook(k))return Array.isArray(v)&&v.length>0&&v.length<=32&&v.every(c=>typeof c==='string');
  if(k.startsWith('training19.'))return v&&integer(v.k,2)&&typeof v.answer==='string'&&v.answer.length<=64&&typeof v.hint==='boolean'&&typeof v.solo==='boolean'&&Number.isFinite(v.time);
  if(k.startsWith('guided25.'))return v&&integer(v.n,2)&&typeof v.answer==='string';
  if(k.startsWith('exam19.')){
   const n=[10,15,30,30][Number(k.split('.')[1])];
   return v&&integer(v.k,n-1)&&Number.isFinite(v.at)&&Array.isArray(v.answers)&&v.answers.length===n&&v.answers.every(a=>typeof a==='string')&&Array.isArray(v.items)&&v.items.length===n&&v.items.every(t=>Array.isArray(t)&&t.length===2&&integer(t[0],29)&&integer(t[1],9)&&t[1]>=2)
  }
  return typeof v==='string'
 }
 // Split on UTF-16 boundaries without splitting a pair. A multipart notebook
 // is committed atomically. The manifest and every part share the same revision.
 function split(v){
  const data=JSON.stringify(v),out=[];
  for(let i=0;i<data.length;){
   let end=Math.min(data.length,i+170000);
   if(end<data.length&&/[\uD800-\uDBFF]/.test(data[end-1]))end--;
   out.push(data.slice(i,end));i=end
  }
  if(out.length>48)throw Error('Capacity');
  return out
 }
 const part=(key,j)=>j?key+'~'+j:key;
 function decode(key,all){
  const head=all.get(key);
  if(!head)return {rev:'',value:null};
  if(!integer(head.count,48)||!head.count||typeof head.rev!=='string'||!head.rev)throw Error('Corrupt');
  let text='';
  for(let j=0;j<head.count;j++){
   const doc=all.get(part(key,j));
   if(!doc||doc.version!==1||doc.rev!==head.rev||doc.count!==head.count||typeof doc.data!=='string')throw Error('Corrupt');
   text+=doc.data
  }
  const value=JSON.parse(text);
  if(!valid(key,value))throw Error('Corrupt');
  return {rev:head.rev,value}
 }
 function backend({fire,db},uid){
  const collection=fire.collection(db,'progress',uid,'drafts');
  const ref=(key,j=0)=>fire.doc(collection,part(key,j));
  const unpack=snap=>new Map(snap.docs.map(doc=>[doc.id,doc.data()]));
  return {
   listen(next,failed){
    return fire.onSnapshot(collection,{includeMetadataChanges:true},snap=>{
     if(!snap.metadata.hasPendingWrites&&!snap.metadata.fromCache)next(unpack(snap))
    },failed)
   },
   async pull(){return unpack(await fire.getDocsFromServer(collection))},
   async commit(key,base,value,token){
    const pieces=value===null?[]:split(value);
    return fire.runTransaction(db,async tx=>{
     const snap=await tx.get(ref(key)),head=snap.exists()?snap.data():null;
     if(head&&(!integer(head.count,48)||!head.count||typeof head.rev!=='string'))throw Error('Corrupt');
     if((head?.rev||'')!==base){
      const map=new Map();
      if(head){
       map.set(key,head);
       for(let j=1;j<head.count;j++)map.set(part(key,j),(await tx.get(ref(key,j))).data())
      }
      const remote=decode(key,map);
      return {rev:remote.rev,conflict:!same(remote.value,value),value:remote.value}
     }
     pieces.forEach((data,j)=>tx.set(ref(key,j),{data,rev:token,version:1,count:pieces.length,updated:fire.serverTimestamp()}));
     for(let j=pieces.length;j<(head?.count||0);j++)tx.delete(ref(key,j));
     return {rev:pieces.length?token:''}
    })
   }
  }
 }
 function create({api,uid,storage,notify,reload,editing,transport}){
  const path='nm24.account.'+uid+'.',local=path+'draft25.',legacy=path+'device.';
  const io=transport||backend(api,uid);
  const records=new Map(),conflicts=new Map(),deferred=new Map(),unsafe=new Set();
  const dirty=()=>[...records].filter(([k,r])=>r.dirty&&!conflicts.has(k));
  let closed=false,ready=false,unsubscribe=null,timer,retry,flushing=null,issue='',retries=0;
  function readRaw(key){
   try{return JSON.parse(storage.getItem(key))}catch{return null}
  }
  function list(prefix){
   const keys=[];
   try{
    for(let i=0;i<storage.length;i++){
     const k=storage.key(i);
     if(k?.startsWith(prefix)&&handles(k.slice(prefix.length)))keys.push(k.slice(prefix.length))
    }
   }catch{}
   return keys
  }
  function put(k,r){
   records.set(k,r);
   try{
    storage.setItem(local+k,JSON.stringify(r));unsafe.delete(k)
   }catch{unsafe.add(k)}
  }
  for(const key of list(local)){
   const item=readRaw(local+key);
   if(item&&typeof item.rev==='string'&&typeof item.token==='string'&&valid(key,item.value))records.set(key,item)
  }
  function get(k,fallback){
   const v=records.has(k)?records.get(k).value:readRaw(legacy+k);
   return v!=null&&valid(k,v)?copy(v):fallback
  }
  function unsent(){
   const out=readRaw(legacy+'unfinished19')||{};
   for(const [key,r] of records){
    if(!key.startsWith('training19.'))continue;
    const slot=key.slice(11),[i,n]=slot.split('.').map(Number),v=r.value;
    if(v)out[slot]={i,n,k:v.solo?2:v.k,time:v.time};else delete out[slot]
   }
   return out
  }
  function pending(){return dirty().length>0||!!flushing}
  function schedule(ms=1250){
   if(closed)return;
   clearTimeout(timer);timer=setTimeout(()=>flush(),ms)
  }
  function save(k,value){
   if(closed||!valid(k,value))return false;
   const old=records.get(k),v=value===''&&!k.includes('-text-')?null:copy(value);
   if(old&&same(old.value,v))return true;
   const r={rev:old?.rev||'',token:stamp(),dirty:true,value:v};
   if(deferred.has(k)){conflicts.set(k,deferred.get(k));deferred.delete(k)}
   put(k,r);schedule();notify();return true
  }
  function apply(k,remote,force=false){
   const record=records.get(k);
   if(record?.dirty&&!force)return false;
   if(!force&&record?.rev===remote.rev)return false;
   if(!record&&!remote.rev&&!force)return false;
   if(!force&&editing(k)){
    deferred.set(k,remote);return false
   }
   deferred.delete(k);
   const changed=!same(get(k,null),remote.value);
   put(k,{...remote,token:'',dirty:false});
   return changed
  }
  function applyWaiting(){
   const changed=[];
   for(const [k,v] of deferred)if(!editing(k)&&apply(k,v))changed.push(k);
   if(changed.length)reload(changed);
   notify()
  }
  function receive(all){
   if(closed)return;
   const changed=[];
   try{
    ready=true;
    const keys=new Set([...records.keys(),...all.keys()].filter(handles));
    for(const k of keys){
     const record=records.get(k),head=all.get(k);
     if(!record?.dirty&&record?.rev===(head?.rev||''))continue;
     const remote=decode(k,all);
     if(record?.dirty){
      if(conflicts.has(k))conflicts.set(k,remote);
      continue
     }
     if(apply(k,remote))changed.push(k)
    }
    if(!flushing)issue='';
    retries=0
   }catch{issue='Corrupt'}
   if(changed.length)reload(changed);notify()
  }
  function failed(err){
   if(closed)return;
   issue=['Capacity','Corrupt'].includes(err?.message)?err.message:err?.code==='permission-denied'?'Denied':'Offline';
   clearTimeout(retry);
   if(issue==='Offline')retry=setTimeout(()=>flush(true),Math.min(120000,5000*2**(retries++)));
   notify()
  }
  function listen(){
   unsubscribe?.();unsubscribe=io.listen(receive,e=>{unsubscribe=null;failed(e)})
  }
  async function send(k,r){
   const result=await io.commit(k,r.rev,r.value,r.token);
   if(closed)return;
   const latest=records.get(k);
   if(result.conflict){
    conflicts.set(k,{rev:result.rev,value:result.value});return
   }
   const next={...latest,rev:result.rev,dirty:latest.token!==r.token};
   put(k,next);
   if(!next.dirty)try{storage.removeItem(legacy+k)}catch{}
  }
  async function flush(force=false){
   clearTimeout(timer);
   if(closed)return;
   if(flushing){await flushing;if(closed||!force&&!dirty().length)return}
   const job=async()=>{
    try{
     if(!unsubscribe)listen();
     let blocked=null;
     for(const [k,item] of dirty()){
      if(closed)return;
      if(records.get(k)!==item)continue;
      try{await send(k,item)}
      catch(e){
       if(!['Capacity','Corrupt'].includes(e.message))throw e;
       blocked=e
      }
     }
     if(closed)return;
     issue='';retries=0;
     if(force)receive(await io.pull());
     if(blocked)failed(blocked)
    }catch(e){failed(e)}
   };
   flushing=job();notify();
   try{await flushing}finally{
    flushing=null;
    if(!closed){
     if(dirty().length&&!issue)schedule(450);
     notify()
    }
   }
  }
  function resolve(k,ours){
   const other=conflicts.get(k),record=records.get(k);
   if(!other||!record)return;
   conflicts.delete(k);
   if(ours){put(k,{...record,rev:other.rev,token:stamp(),dirty:true});schedule(0)}
   else if(apply(k,other,true))reload([k]);
   notify()
  }
  function oldKeys(guest=false){
   const source=guest?'nm.':legacy;
   return list(source).filter(k=>{
    const v=readRaw(source+k);
    return v!=null&&valid(k,v)&&!same(records.get(k)?.value,v)
   })
  }
  function bring(guest){
   const changed=[];
   for(const k of oldKeys(guest)){
    const value=readRaw((guest?'nm.':legacy)+k),existing=records.get(k);
    if(existing?.dirty||conflicts.has(k))continue;
    if(existing?.value!=null)conflicts.set(k,{rev:existing.rev,value:existing.value});
    if(save(k,value))changed.push(k)
   }
   if(changed.length)reload(changed);notify()
  }
  function start(){
   if(closed)return;
   listen();if(dirty().length)schedule(50)
  }
  return {start,get,save,flush,pending,unsent,conflicts,resolve,oldKeys,bring,applyWaiting,
   state:()=>({ready,issue,unsafe:unsafe.size>0,delayed:deferred.size,conflicts:conflicts.size,pending:pending()}),
   close(){closed=true;clearTimeout(timer);clearTimeout(retry);unsubscribe?.()}
  }
 }
 return {create,handles,valid,backend,split,decode}
})();


function scratch25(i){
 return `<label class="scratch25">${L('Solution draft','Чернетка розв’язання')}<textarea data-scratch25="reason25.${i}" rows="4" placeholder="${L('Write the steps of your argument…','Запишіть кроки міркування…')}"></textarea></label>`
}
function draftPage25(keys){
 const open=Array.from(document.querySelectorAll('main [data-draft25]'),el=>el.dataset.draft25);
 if(document.querySelector('.notebook20'))open.push('import20.'+(open.find(k=>/^(cells18|solution20|import20)\./.test(k))||'').split('.')[1]);
 return keys.some(k=>open.includes(k)||k.startsWith('exam19.')&&document.querySelector('.examNav19')||k.startsWith('training19.')&&document.querySelector('.trainer19'))
}
function draftBusy25(k){
 return draftPage25([k])&&!!document.querySelector('main :is(input,textarea):focus,main .busy20,main #run:disabled')
}
function draftReload25(keys){
 if(draftPage25(keys)||document.querySelector('.atelier18[data-page="plan"]')&&keys.some(k=>/^(training19|exam19)\./.test(k))){
  render(true)
 }
}
function draftName25(k){
 const [kind,slot,variant]=k.split('.');
 const id=slot||k.split('-').pop();
 const i=Number(id)%100;
 if(kind==='exam19')return examNames19[+slot][lang];
 const title=id.startsWith('p')?L('Project ','Проєкт ')+(+id.slice(1)+1):L('Lesson ','Урок ')+(i+1);
 const names={cells18:L('Example','Приклад'),solution20:L('My solution','Мій розв’язок'),import20:L('Imported cells','Імпортовані комірки'),original20:L('Initial import','Початковий імпорт'),case25:L('Case','Кейс'),training19:L('Practice','Тренажер'),guided25:L('Guided solution','Кроки'),reason25:L('Reasoning','Міркування')};
 const type=names[kind]||(k.startsWith('answer-')?(+id>=100?L('Application','Застосування'):L('Calculation','Обчислення')):k.split('-')[0].toUpperCase());
 return title+' · '+type+(variant?' '+(kind==='case25'?+variant+1:+variant-1):'')
}
function draftPanel25(panel,controller){
 const row=panel.querySelector('.draftPanel25');
 const list=row.querySelector('.versions25');
 const key=Array.from(controller.conflicts.keys()).join('|')+':'+lang;
 if(key!==list.dataset.key){
  list.replaceChildren();list.dataset.key=key;
  for(const [k] of controller.conflicts){
   const block=document.createElement('details');
   block.innerHTML=`<summary></summary><p>${L('Two versions changed separately. Copy anything you need before choosing which one to keep.','Дві версії змінено окремо. Скопіюйте потрібне, перш ніж вибрати одну з них.')}</p>`;
   block.querySelector('summary').textContent=draftName25(k);
   for(const ours of [true,false]){
    const label=document.createElement('label'),area=document.createElement('textarea'),button=document.createElement('button');
    label.textContent=ours?L('This device','Цей пристрій'):L('Account','Обліковий запис');
    area.readOnly=true;area.rows=4;area.spellcheck=false;label.append(area);
    button.type='button';button.textContent=ours?L('Keep this device’s version','Залишити версію з пристрою'):L('Use account version','Взяти версію з профілю');
    button.onclick=()=>{if(confirm(L('Replace the other version with this one?','Замінити іншу версію цією?')))controller.resolve(k,ours)};
    block.append(label,button)
   }
   list.append(block)
  }
 }
 list.hidden=!controller.conflicts.size;
 let index=0;
 for(const [k,other] of controller.conflicts){
  const areas=list.children[index++].querySelectorAll('textarea');
  [controller.get(k,null),other.value].forEach((v,j)=>{
   const text=v===null?L('(cleared)','(очищено)'):Array.isArray(v)?v.join('\n\n'):typeof v==='string'?v:JSON.stringify(v,null,2);
   if(areas[j].value!==text)areas[j].value=text
  })
 }
 for(const b of row.querySelectorAll('[data-bring25]')){
  const guest=b.dataset.bring25==='guest',keys=controller.oldKeys(guest);
  b.hidden=!keys.length;b.disabled=!controller.state().ready;
  b.onclick=()=>{
   const now=controller.oldKeys(guest);
   const explanation=guest?L('Only import your own guest drafts.','Імпортуйте лише власні гостьові чернетки.'):L('Include older drafts saved locally in this profile.','Додати попередні локальні чернетки цього профілю.');
   if(confirm(explanation+' '+L('Upload code and drafts to this account?','Завантажити код і чернетки в цей профіль?')+' ('+now.length+')\n\n'+now.slice(0,8).map(draftName25).join('\n')+(now.length>8?'\n…':'')))controller.bring(guest)
  }
 }
}
function draftLabel25(session){
 const d=session?.drafts?.state();
 if(!d)return L('Guest · saved in this browser','Гість · збережено в браузері');
 if(d.conflicts)return L('Choose a version in My account','Оберіть версію в профілі');
 if(d.issue==='Capacity')return L('Too large to sync · export a copy','Завеликий розмір · збережіть копію');
 if(d.issue==='Denied')return L('Draft sync unavailable. Sign in again.','Синхронізація чернеток недоступна. Увійдіть знову.');
 if(d.issue==='Corrupt')return L('Cannot read a cloud draft','Не вдалося прочитати чернетку');
 if(d.unsafe&&(d.issue||d.pending))return L('Storage full · keep this tab open','Сховище заповнене · не закривайте вкладку');
 if(d.issue||navigator.onLine===false)return L('Saved locally · waiting to sync','На пристрої · очікує синхронізації');
 if(d.delayed)return L('New version · leave the editor to load it','Нова версія · вийдіть з поля редагування');
 if(!d.ready||d.pending)return L('Syncing drafts…','Синхронізація чернеток…');
 return L('Drafts synced','Чернетки синхронізовано')
}

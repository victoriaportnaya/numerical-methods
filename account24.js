
'use strict';
// Firebase web app identifiers are public. Authorization lives in firestore.rules.
const account24=(()=>{
 const cfg={apiKey:'AIzaSyDMCM7SN0tk6yOuhI4z3kh7RnOgwTzaDHE',authDomain:'numerical-methods-course.firebaseapp.com',projectId:'numerical-methods-course',appId:'1:255160500067:web:78be21e286bd4b4b579d56'};
 const root='https://www.gstatic.com/firebasejs/13.5.1/';
 const shared=/^(lang|size|night|foldMenu|reading16)$/;
 const hint='nm24.restore',prefix=uid=>'nm24.account.'+uid+'.';
 let session=null,client=null,loading=null,login=false,failure='',restoring=false;
 function raw(name,fallback){
  try{return JSON.parse(localStorage.getItem(name))??fallback}catch{return fallback}
 }
 function persist(name,value){
  try{localStorage.setItem(name,JSON.stringify(value));return true}catch{return false}
 }
 function localKey(k){return session&&!shared.test(k)?prefix(session.uid)+'device.'+k:'nm.'+k}
 function read(k,fallback){
  if(session?.drafts){
   if(Drafts25.handles(k))return session.drafts.get(k,fallback);
   if(k==='unfinished19')return session.drafts.unsent()
  }
  return session&&Progress24.allows(k)?session.store.get(k,fallback):raw(localKey(k),fallback)
 }
 function save(k,v){
  const s=session;
  if(s?.drafts&&Drafts25.handles(k)){s.drafts.save(k,v);return}
  if(!s||!s.store.write(k,v)){persist(localKey(k),v);return}
  if(!s.store.changed())return;
  s.revision++;cache(s);s.pending=true;queue(s,950);paint()
 }
 function cache(s){s.cached=persist(prefix(s.uid)+'progress',s.store.rows)}
 function getGuest(){
  const model=Progress24.store();
  try{
   for(let n=0;n<localStorage.length;n++){
    const k=localStorage.key(n);
    if(!k?.startsWith('nm.')||!Progress24.allows(k.slice(3)))continue;
    model.write(k.slice(3),raw(k,null),1,true)
   }
  }catch{}
  return model
 }
 function absorbGuest(){
  if(!session)return;
  const s=session,guest=getGuest();
  s.store.merge(guest.rows);
  s.revision++;s.pending=true;cache(s);persist(prefix(s.uid)+'joined',true);
  refresh(true);queue(s,0);paint()
 }
 function refresh(full=false){
  done=read('done',[]);solved=read('solved',[]);savedLessons=read('savedLessons',[]);localField=undefined;
  if(full||['home','syllabus','saved',''].includes(route()[0])){
   render(true)
  }else{
   syncHubProgress();
   if($('#complete'))syncDone12(active);
   document.querySelectorAll('[data-save-topic]').forEach(el=>el.setAttribute('aria-pressed',String(savedLessons.includes(+el.dataset.saveTopic))))
  }
 }
 function queue(s,delay){
  if(s!==session)return;
  clearTimeout(s.timer);s.timer=setTimeout(()=>sync(s),delay)
 }
 async function exchange(api,uid,local){
  const {db,fire}=api,doc=fire.doc(db,'progress',uid);
  return fire.runTransaction(db,async tx=>{
   const snapshot=await tx.get(doc);
   const stored=snapshot.exists()?snapshot.data():null;
   if(stored&&(stored.version!==1||typeof stored.data!=='string'))throw Error('Version');
   const cloud=stored?JSON.parse(stored.data):{};
   if(!cloud||typeof cloud!=='object'||Array.isArray(cloud))throw Error('Invalid progress');
   const merged=Progress24.store(cloud);merged.merge(local);
   const data=JSON.stringify(merged.rows);
   if(data.length>250000)throw Error('Capacity');
   if(stored?data!==stored.data:data!=='{}'){
    tx.set(doc,{version:1,data,updated:fire.serverTimestamp()})
   }
   return merged.rows
  })
 }
 async function sync(s=session){
  if(!s||s!==session)return false;
  clearTimeout(s.timer);
  if(s.syncing){s.again=true;return s.syncing}
  const rev=s.revision;
  s.issue='';s.busy=true;paint();
  s.syncing=(async()=>{
   try{
    const result=await exchange(client,s.uid,JSON.parse(JSON.stringify(s.store.rows)));
    if(session!==s)return false;
    const before=JSON.stringify(s.store.rows);
    s.store.merge(result);s.pending=rev!==s.revision;
    s.synced=Date.now();s.retries=0;
    if(before!==JSON.stringify(s.store.rows)){cache(s);refresh()}
    return true
   }catch(e){
    if(session===s){
     s.issue=e.message==='Capacity'?'capacity':e.code==='permission-denied'?'denied':'offline';
     if(s.issue==='offline')queue(s,Math.min(180000,5000*2**(s.retries++)))
    }
    return false
   }finally{
    s.syncing=null;s.busy=false;
    if(session===s){
     if(s.again||s.revision!==rev){s.again=false;queue(s,500)}
     paint()
    }
   }
  })();
  return s.syncing
 }
 function changeUser(user){
  restoring=false;login=false;failure='';
  if((session?.uid||null)===(user?.uid||null)){
   persist(hint,!!user);paint();return
  }
  if(session){clearTimeout(session.timer);session.drafts?.close()}
  // Tear down timers before switching storage namespaces.
  dispose();dispose=()=>{};
  session=user?{uid:user.uid,email:user.email||'',store:Progress24.store(raw(prefix(user.uid)+'progress',{})),revision:0,cached:true,retries:0}:null;
  if(session){
   const owner=session;
   session.drafts=Drafts25.create({api:client,uid:owner.uid,storage:localStorage,
    notify:()=>{if(session===owner)paint()},
    editing:draftBusy25,reload:keys=>{if(session===owner)draftReload25(keys)}
   })
  }
  persist(hint,!!session);
  refresh(true);
  if(session){session.drafts.start();sync(session)}
  paint()
 }
 function connect(){
  if(loading)return loading;
  loading=(async()=>{
   const [app,auth,fire]=await Promise.all(['app','auth','firestore'].map(part=>import(root+'firebase-'+part+'.js')));
   const project=app.getApps().find(a=>a.name==='numerics')||app.initializeApp(cfg,'numerics');
   const instance=auth.getAuth(project);
   client={instance,auth,fire,db:fire.getFirestore(project)};
   auth.onAuthStateChanged(instance,changeUser,()=>{restoring=false;failure='session';paint()});
   return client
  })().catch(()=>{restoring=false;loading=null;failure='load';paint();return null});
  return loading
 }
 async function signin(){
  if(!client||login)return;
  failure='';login=true;paint();
  try{
   const provider=new client.auth.GoogleAuthProvider();
   provider.setCustomParameters({prompt:'select_account'});
   await client.auth.signInWithPopup(client.instance,provider)
  }catch(e){
   if(!session){
    login=false;
    failure=e.code==='auth/popup-blocked'?'blocked':/popup-closed|cancelled-popup/.test(e.code)?'closed':'session';paint()
   }
  }
 }
 async function signout(){
  const s=session;if(!s)return;
  if(s.busy||s.pending||s.drafts.pending())await Promise.race([Promise.all([sync(s),s.drafts.flush()]),new Promise(ok=>setTimeout(ok,5500))]);
  if(s!==session)return;
  if((s.pending||s.busy||s.drafts.pending()||s.drafts.conflicts.size)&&!confirm(L('Changes have not reached Google yet. Sign out anyway?','Зміни ще не синхронізовано. Усе одно вийти?')))return;
  try{await client.auth.signOut(client.instance)}
  catch{failure='session';paint()}
 }
 function start(){
  if(raw(hint,false)){restoring=true;connect();paint()}
  window.addEventListener('online',()=>{if(session){sync();session.drafts.flush(true)}});
  window.addEventListener('offline',paint);
  document.addEventListener('focusout',()=>{if(session?.drafts?.state().delayed)setTimeout(()=>session?.drafts?.applyWaiting(),120)});
  window.addEventListener('pagehide',()=>{if(session?.drafts?.pending())session.drafts.flush()});
  window.addEventListener('storage',e=>{
   const s=session;
   if(e.key===hint&&e.newValue==='true'&&!client)connect();
   if(s&&e.key===prefix(s.uid)+'progress'&&e.newValue){
    try{s.store.merge(JSON.parse(e.newValue));refresh();paint()}catch{}
   }
  });
  document.addEventListener('visibilitychange',()=>{
   if(!session)return;
   if(document.hidden){if(session.pending)sync();if(session.drafts.pending())session.drafts.flush()}
   else if(Date.now()-(session.synced||0)>30000)sync()
  })
 }

 const person=`<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="7.7" r="4.2"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2" stroke-linecap="round"/></svg>`;
 const google=`<svg width="20" height="20" viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.205c0-.638-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.717v2.26h2.909c1.702-1.566 2.683-3.873 2.683-6.617z"/><path fill="#34A853" d="M9 18c2.43 0 4.468-.806 5.957-2.178l-2.91-2.26c-.805.54-1.835.86-3.047.86-2.344 0-4.328-1.584-5.037-3.711H.956v2.332A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.963 10.711A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.281-1.71V4.957H.956A9 9 0 0 0 0 9c0 1.452.347 2.827.956 4.043z"/><path fill="#EA4335" d="M9 3.58c1.322 0 2.508.454 3.44 1.346l2.582-2.581A8.65 8.65 0 0 0 9 0 9 9 0 0 0 .956 4.957L3.963 7.29C4.672 5.162 6.656 3.58 9 3.58z"/></svg>`;
 function status(){
  if(failure==='load')return L('Could not load Google sign-in. Check your connection and retry.','Не вдалося завантажити вхід через Google. Перевірте з’єднання й спробуйте ще раз.');
  if(failure==='blocked')return L('Allow pop-ups for this site, then try again.','Дозвольте спливні вікна для цього сайту й повторіть спробу.');
  if(failure==='closed')return L('Sign-in cancelled. You are still a guest.','Вхід скасовано. Ви залишилися в режимі гостя.');
  if(failure)return L('Could not verify your account. Try again.','Не вдалося підтвердити обліковий запис. Спробуйте ще раз.');
  if(!session)return login?L('Choose an account in the Google window.','Виберіть обліковий запис у вікні Google.'):!client||restoring?L('Connecting…','З’єднання…'):L('Guest progress stays in this browser.','Прогрес гостя зберігається в цьому браузері.');
  const s=session;
  const d=s.drafts?.state();
  if(d&&(d.issue||d.pending||!d.ready||d.delayed||d.conflicts||navigator.onLine===false))return draftLabel25(s);
  if(!s.cached&&(s.issue||s.pending))return L('Storage full. Stay here and retry sync.','Сховище заповнене. Повторіть синхронізацію перед виходом.');
  if(s.issue==='capacity')return L('Cloud document is too large. Saved locally.','Перевищено розмір запису. Зміни збережено локально.');
  if(s.issue==='denied')return L('Sync unavailable. Sign in again.','Синхронізація недоступна. Увійдіть ще раз.');
  if(s.issue)return L('Saved on this device. Will retry automatically.','Збережено на пристрої. Повторимо синхронізацію автоматично.');
  if(s.busy||s.pending||!s.synced)return L('Syncing…','Синхронізація…');
  return L('Synced at ','Синхронізовано о ')+new Date(s.synced).toLocaleTimeString(lang?'uk-UA':'en-GB')
 }
 function paint(){
  const b=$('#account24'),s=session,draft=s?.drafts?.state();
  const warning=!!(s?.issue||draft?.issue||draft?.conflicts||navigator.onLine===false);
  document.querySelectorAll('[data-save20],[data-save25]').forEach(el=>{
   const text=draftLabel25(s);if(el.textContent!==text)el.textContent=text;
   el.classList.toggle('alert25',!!s&&warning);
   if(el.matches('button'))el.onclick=open
  });
  const title=s?L('My account','Мій профіль'):L('Sign in','Увійти');
  if(b){
   b.innerHTML=person+'<span>'+title+'</span><i></i>';
   b.dataset.state=s?warning?'warning':s.busy||s.pending||draft?.pending?'sync':'ok':restoring?'sync':'guest';
   b.setAttribute('aria-label',s?title:L('Sign in with Google','Увійти через Google'));
   b.title=s?status():L('Sign in to sync progress','Увійдіть, щоб зберігати прогрес у хмарі');
   b.onclick=open
  }
  const d=$('#profile24');
  if(!d?.open)return;
  const panel=d.querySelector('section'),mode=(s?.uid||'guest')+lang;
  if(panel.dataset.view!==mode){
   panel.dataset.view=mode;
   panel.innerHTML=`<h2 id="profileTitle24">${s?title:L('Save your progress','Зберігайте свій прогрес')}</h2>
    ${s?`<strong class="who24">${esc(s.email)}</strong>
     <div class="summary24">${L('Completed lessons','Завершені уроки')} <b data-total24></b></div>`:
     `<p>${L('Pick up on another device with your completed lessons, results, bookmarks and last page.','Продовжуйте з того ж місця на іншому пристрої. Зберігайте пройдені уроки, результати й закладки.')}</p>`}
    <p class="state24" role="status"></p>
    ${s?`<button class="sync24" type="button">${L('Sync now','Синхронізувати')}</button>
     <button class="import24" type="button">${L('Add guest progress from this browser','Додати прогрес гостя з цього браузера')}</button>
     <div class="draftPanel25">
      <div class="versions25"></div>
      <button type="button" data-bring25="legacy">${L('Add previous local drafts','Додати попередні локальні чернетки')}</button>
      <button type="button" data-bring25="guest">${L('Add guest code and drafts','Додати код і чернетки гостя')}</button>
     </div>
     <button class="exit24" type="button">${L('Sign out','Вийти')}</button>`:
     `<button class="google24" type="button">${google}${L('Sign in with Google','Увійти через Google')}</button>
      <button class="guest24" type="button">${L('Continue as guest','Продовжити як гість')}</button>`}
    <small>${L('Google sign-in uses Firebase. Only your account can access its synced progress in the course. After sign-in, new edits to code and solution drafts sync automatically, including code cells imported from .ipynb. Never include passwords or API keys.','Вхід через Google працює за допомогою Firebase. На сайті лише ви маєте доступ до свого прогресу. Після входу зміни коду й чернеток синхронізуються автоматично, включно з імпортованими комірками коду .ipynb. Не додавайте паролі або ключі API.')}</small>`;
   if(s){
    panel.querySelector('.sync24').onclick=()=>Promise.all([sync(),s.drafts.flush(true)]);
    panel.querySelector('.exit24').onclick=signout;
    panel.querySelector('.import24').onclick=()=>{
     if(confirm(L('Add the guest’s results and bookmarks to this account? Only continue if they are yours.','Додати результати та закладки гостя до цього профілю? Продовжуйте, лише якщо це ваш прогрес.')))absorbGuest()
    }
   }else{
    panel.querySelector('.google24').onclick=()=>{if(client)signin();else{failure='';connect();paint()}};
    panel.querySelector('.guest24').onclick=()=>d.close()
   }
  }
  const message=panel.querySelector('.state24');message.textContent=status();message.classList.toggle('warn24',!!failure||!!s&&warning);
  if(s){
   draftPanel25(panel,s.drafts);
   panel.querySelector('[data-total24]').textContent=done.length+' / 30';
   panel.querySelector('.sync24').disabled=!!s.busy;
   panel.querySelector('.import24').hidden=raw(prefix(s.uid)+'joined',false)||!Object.keys(getGuest().rows).length
  }else{
   const go=panel.querySelector('.google24');
   go.disabled=login||restoring||!client&&!failure;
   if(!client&&failure)go.textContent=L('Retry connection','Повторити з’єднання');
   if(client&&!go.querySelector('svg'))go.innerHTML=google+L('Sign in with Google','Увійти через Google')
  }
 }
 function open(){
  hideMenu();
  let dialog=$('#profile24');
  if(!dialog){
   dialog=document.createElement('dialog');dialog.id='profile24';dialog.setAttribute('aria-labelledby','profileTitle24');
   dialog.innerHTML=`<button class="close24" type="button">${icon('close')}</button><section></section>`;
   dialog.querySelector('button').onclick=()=>dialog.close();
   dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
   document.body.append(dialog)
  }
  dialog.querySelector('.close24').setAttribute('aria-label',L('Close','Закрити'));
  dialog.showModal();paint();
  if(!client)connect()
 }
 return {start,save,read,paint,draftLabel:()=>draftLabel25(session),open,signed:()=>!!session,settle:()=>session?.drafts?.applyWaiting()}
})();

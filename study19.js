// Local learning history, shared by the exam, workshop and dashboard.
// Retain the last incorrect numerical answer per variant. Never persist free-form exam text here.
const examNames19=[['Diagnostic','Діагностика'],['Midterm','Проміжний іспит'],['Final','Підсумковий іспит'],['Oral exam','Усний іспит']];
// Reserved activity ids cover the lesson exercises. Generated problems use 2 through 9.
const base19=(i,n)=>n<=1?link16(i,'questions/'+['apply','solo','steps'][n+1]):url18(i,'drill')+'/'+n;
const activity19=n=>n<=1?[L('Application','Застосування'),L('Calculation','Обчислення'),L('Guided example','Приклад за кроками')][n+1]:L('Variant ','Варіант ')+(n-1);
const today19=()=>{const day=new Date().toDateString(),log=read('activity19',{});return log.day===day?log:{day,keys:[]}};
function credit19(key){
 const log=today19();if(!log.keys.includes(key)){log.keys.push(key);save('activity19',log)}
}
const examURL19=(i,m=0)=>url18(i,'test')+'/'+m;
const slot19=(i,n)=>i+'.'+n;
const journal19=()=>read('journal19',{});
const outcomes19=()=>read('outcomes19',[]);
function attempt19(i,n,value,source,ok,step=2){
 const entries=journal19(),key=slot19(i,n),old=entries[key]||{};
 const record={...old,i,n,source,ok,time:Date.now(),attempts:(old.attempts||0)+1};
 if(!ok){record.step=step;record.lastWrong=Number.isFinite(value)?value:null;record.misses=(old.misses||0)+1}
 entries[key]=record;save('journal19',entries);
 if(n>1&&source!=='skip')save('drill18.'+key,ok);
 if(ok&&source!=='exam')credit19(key);
 if(ok&&n>1){
  save('training19.'+key,null);
  const open=read('unfinished19',{});delete open[key];save('unfinished19',open)
 }
 const card=read('review18.'+i,{});
 if(!ok)save('review18.'+i,{...card,due:0,gap:0});
 else if(!Object.values(entries).some(s=>s.i===i&&!s.ok)&&(!card.due||card.due<=Date.now())){
  const gap=Math.min(30,card.gap?card.gap*2:1);
  save('review18.'+i,{...card,due:Date.now()+gap*86400000,gap})
 }
}
function activeExam19(m){
 const s=read('exam19.'+m,null);
 return s&&Array.isArray(s.items)&&s.items.length===[10,15,30,30][m]&&s.items.every(([i,n])=>Number.isInteger(i)&&i>=0&&i<30&&Number.isInteger(n)&&n>=2&&n<=9)&&Number.isInteger(s.k)&&s.k>=0&&s.k<s.items.length&&Array.isArray(s.answers)?s:null
}
function planData19(i){
 const entries=journal19(),now=Date.now(),pending=[],seen=new Set(),due=[],passed=new Set(),started=new Set(),history=outcomes19();
 for(let j=0;j<30;j++){
  for(let n=-1;n<=9;n++){
   const key=slot19(j,n),record=entries[key];
   const ok=record?record.ok:n>1?read('drill18.'+key,null):n<1&&solved.includes(j+(n<0?100:0))?true:null;
   if(ok===null)continue;
   if(ok)passed.add(j)
   else pending.push(record||{i:j,n,time:0,ok:false});
   seen.add(key);started.add(j)
  }
  const card=read('review18.'+j,null);
  if(card&&card.due<=now)due.push(j);
 }
 pending.sort((a,b)=>(a.source==='skip')-(b.source==='skip')||b.time-a.time);
 const focus=new Set(pending.map(r=>r.i));
 const remedial=Array.from(focus).flatMap(j=>need18[j].map(k=>k-1)).filter(j=>focus.has(j));
 const priority=[...new Set([...remedial.sort((a,b)=>a-b),...focus])];
 pending.sort((a,b)=>priority.indexOf(a.i)-priority.indexOf(b.i));
 const drafts=examNames19.flatMap((_,m)=>{const s=activeExam19(m);return s?[{m,...s}]:[]}).sort((a,b)=>b.at-a.at);
 const unfinished=Object.values(read('unfinished19',{})).sort((a,b)=>b.time-a.time);
 const limit=read('limit19',3),queue=[],used=new Set();
 function add(j,path,reason,action){
  if(used.has(j)||queue.length>=limit)return;
  used.add(j);queue.push({j,path,reason,action})
 }
 if(drafts.length){let s=drafts[0];add(s.items[s.k][0],examURL19(i,s.m),examNames19[s.m][lang]+' · '+(s.k+1)+' / '+s.items.length,L('Resume','Продовжити'))}
 for(const r of pending)add(r.i,base19(r.i,r.n),activity19(r.n)+(r.source==='skip'?L(' · skipped',' · пропущено'):r.n>0?L(' · step ',' · крок ')+((r.step??2)+1):L(' · retry',' · повторити')),L('Retry','Повторити'));
 for(const r of unfinished)add(r.i,base19(r.i,r.n),L('Paused at step ','Зупинка на кроці ')+(r.k+1)+' / 3',L('Resume','Продовжити'));
 for(const j of due)add(j,url18(j,'cards'),L('A card is due','Час повторити картку'),L('Review','Повторити'));
 const steps=titles.flatMap((_,j)=>mastery16(j).some(x=>x.attempts&&(x.missed||now>=x.due))?[j]:[]);
 for(const j of steps)add(j,link16(j,'questions/steps'),L('Review a guided example','Повторіть розібраний приклад'),L('Review','Повторити'));
 for(const j of [...need18[i].map(k=>k-1),i,...titles.map((_,k)=>k)]){
  if(queue.length>=limit)break;
  if(!passed.has(j)&&!need18[j].some(k=>focus.has(k-1)))add(j,base19(j,2),need18[i].includes(j+1)?L('Foundation for lesson ','Основа для уроку ')+pad(i+1):L('Try a new calculation','Спробуйте нове обчислення'),L('Practise','Тренуватися'))
 }
 if(queue.length<limit)for(let j=0;j<30;j++){
  const n=[2,3,4,5,6,7,8,9].find(n=>!seen.has(slot19(j,n)));
  if(n)add(j,base19(j,n),L('New variant','Новий варіант'),L('Practise','Тренуватися'))
 }
 return {queue,drafts,history,pending,due,steps,started,passed,entries,unfinished,limit}
}
function plan19(root,i){
 const {queue,drafts,history,pending,due,steps,started,passed,entries,unfinished,limit}=planData19(i);
 const tabs=[L('Today','Сьогодні'),L('Mistakes','Помилки')+' · '+pending.length,L('History','Історія')];
 let tab=route()[4]==='errors'?1:route()[4]==='history'?2:0;
 const heading=j=>pad(j+1)+' · '+esc(titles[j][lang]).replaceAll('"','&quot;');
 const item=(url,name,desc,action)=>`<a class="row19" href="${url}"><span><b>${name}</b><small>${desc}</small></span><strong>${action} →</strong></a>`;
 const date=t=>new Date(t).toLocaleDateString(lang?'uk-UA':'en-GB',{day:'numeric',month:'short',year:'numeric'});
 const empty=msg=>`<div class="empty19">${msg}</div>`;
 function today(){
  const suggestTest=!started.size&&!due.length&&!unfinished.length&&!drafts.length&&!history.length;
  const count=today19().keys.length;
  const topics=titles.map((t,j)=>{
   const error=pending.some(r=>r.i===j),ok=passed.has(j),kind=error?'retry':ok?'pass':started.has(j)||unfinished.some(r=>r.i===j)||done.includes(j)?'seen':'new';
   const r=pending.find(r=>r.i===j)||unfinished.find(r=>r.i===j);
   return `<a href="${r?base19(j,r.n):url18(j,'drill')}" data-kind="${kind}" aria-label="${heading(j)}" title="${heading(j)}">${pad(j+1)}${error?' !':ok?' ✓':''}</a>`
  }).join('');
  return `<div class="pulse19">
    <div><span>${L('Completed today','Виконано сьогодні')}</span><b>${count} / ${limit} ${count>=limit?'✓':''}</b><progress max="${limit}" value="${Math.min(count,limit)}" aria-label="${L('Daily goal','Денна ціль')}"></progress></div>
    <div><span>${L('Lessons with solutions','Уроків із розв’язками')}</span><b>${passed.size} / 30</b><progress max="30" value="${passed.size}" aria-label="${L('Lessons with solutions','Уроків із розв’язками')}"></progress></div>
    <a href="${url18(due[0]??i,'cards')}"><span>${L('Cards due','Карток на повторення')}</span><b>${due.length} ↗</b></a></div>
    <div class="planGrid19"><section><div class="trainTop19"><h3>${count>=limit?L('Extra practice','Додаткова практика'):L('Next steps','Наступні кроки')}</h3><label>${L('Daily goal','Денна ціль')} <select data-limit19>${[1,3,5].map(v=>`<option ${v===limit?'selected':''}>${v}</option>`).join('')}</select></label></div>
    ${!suggestTest?'':item(examURL19(i),L('Check your starting point','Визначте свій рівень'),L('One question from each of ten modules','По одному запитанню з кожного з десяти модулів'),L('Start','Почати'))}
    ${queue.slice(0,Math.max(0,(count>=limit?limit:limit-count)-(suggestTest?1:0))).map(q=>item(q.path,heading(q.j),q.reason,q.action)).join('')||(queue.length?'':empty(L('You have checked every topic. Try a final.','Усі теми перевірено. Спробуйте підсумковий іспит.')))}
    <small>${L('Each completed exercise, test or rated card counts once a day. Unfinished tests and mistakes in prerequisite lessons come first.','Кожна виконана вправа, завершений тест або оцінена картка зараховується раз на день. Спершу незавершені тести й помилки в базових темах.')}</small>
    </section><section><h3>${L('Practice by lesson','Практика за уроками')}</h3>
    <div class="tiles19">${topics}</div><small>${L('✓ Solved at least one calculation · ! To revisit. Choose a lesson to practise.','✓ Виконано хоча б одне обчислення · ! Варто повторити. Оберіть урок для практики.')}</small>
    <div class="line18">${link18(i,'map')} ${link18(due[0]??i,'cards')} ${link18(i,'test')}</div>
    ${steps.length?`<details><summary>${L('Guided steps due','Кроки на повторення')} · ${steps.length}</summary>${steps.map(j=>`<a class="row19" href="#lesson/${j+1}/questions/steps">${heading(j)} →</a>`).join('')}</details>`:''}
    </section></div>`
 }
 let filter='all',page=0;
 function errors(){
  if(!pending.length)return empty(L('No open mistakes. Wrong answers from practice and exams will appear here.','Немає невиправлених помилок. Тут з’являться хибні відповіді з вправ та іспитів.'))+link18(i,'drill');
  const names={all:L('All','Усі'),sign:L('Sign','Знак'),inverse:L('Reciprocal','Порядок ділення'),scale:L('Scale','Масштаб'),round:L('Precision','Точність'),method:L('Method','Метод'),other:L('Calculation','Обчислення'),skip:L('Skipped','Пропущено')};
  const tagged=pending.map(r=>({...r,tag:category19(r)}));
  const rows=tagged.filter(r=>filter==='all'||r.tag===filter);
  const controls=Object.keys(names).map(id=>{
   const size=id==='all'?pending.length:tagged.filter(r=>r.tag===id).length;
   return size?`<button data-filter19="${id}" aria-pressed="${id===filter}">${names[id]} · ${size}</button>`:''
  }).join('');
  const pages=Math.ceil(rows.length/8);
  const pager=pages>1?`<div class="line18"><button data-page19="-1" ${page?'':'disabled'}>← ${L('Previous','Назад')}</button>${page+1} / ${pages}<button data-page19="1" ${page+1===pages?'disabled':''}>${L('Next','Далі')} →</button></div>`:'';
  return `<small>${L('Choose what to check. Categories are suggestions based on your numerical answer. Solve the same problem to move it to history.','Оберіть, що перевірити. Категорії підказують можливу причину за числовою відповіддю. Розв’яжіть задачу повторно, щоб перенести її в історію.')}</small><div class="line18">${controls}</div>`+rows.slice(8*page,8*page+8).map(({i:j,n,lastWrong:v,source,step=2,tag})=>{
   const reason=source==='skip'?L('Skipped','Пропущено'):n<1?L('Incorrect','Помилка'):L('Step ','Крок ')+(step+1);
   return `<details><summary>${heading(j)} · ${activity19(n)} · ${reason}${tag==='skip'?'':' · '+names[tag]}</summary>${explanation19(j,n,v,step)}<div class="line18"><a href="${base19(j,n)}">${L('Try again','Спробувати ще раз')} →</a>${link18(j,'film')} <a href="#lesson/${j+1}/theory/1">${L('Textbook','Підручник')} ↗</a></div></details>`
  }).join('')+pager
 }
 function past(){
  const corrected=Object.values(entries).filter(s=>s.ok&&s.misses);
  const inProgress=drafts.map(s=>item(examURL19(i,s.m),examNames19[s.m][lang],L('In progress','У процесі')+' · '+(s.k+1)+' / '+s.items.length,L('Resume','Продовжити'))).join('');
  const rows=history.map(r=>item(examURL19(i,r.mode)+'/result/'+r.at,examNames19[r.mode][lang],date(r.at)+' · '+(r.mode===3?L('Self-assessment','Самооцінка'):r.score+' / '+r.items.length),L('View','Переглянути'))).join('');
  return `<div class="read18">${inProgress+rows||empty(L('No exam attempts yet.','Ще немає спроб іспиту.'))}${corrected.length?`<details><summary>${L('Corrected mistakes','Виправлені помилки')} · ${corrected.length}</summary>${corrected.map(s=>item(base19(s.i,s.n),heading(s.i),activity19(s.n)+' · '+date(s.time),L('Review','Згадати'))).join('')}</details>`:''}${link18(i,'test')}</div>`
 }
 function show(){
  root.innerHTML=`<div class="line18 tabs18">${tabs.map((t,k)=>`<button data-tab19="${k}" aria-pressed="${k===tab}">${t}</button>`).join('')}</div>${[today,errors,past][tab]()}<small>${L('Progress is stored on this device in this browser. Up to 20 completed exams are retained.','Прогрес зберігається в цьому браузері на пристрої. Залишаються останні 20 завершених іспитів.')}</small>`;
  root.querySelectorAll('[data-filter19]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter19;page=0;show()});
  root.querySelectorAll('[data-page19]').forEach(b=>b.onclick=()=>{page+=+b.dataset.page19;show();root.scrollIntoView({block:'start'})});
  const size=root.querySelector('[data-limit19]');if(size)size.onchange=()=>{save('limit19',+size.value);plan19(root,i)};
  root.querySelectorAll('[data-tab19]').forEach(b=>b.onclick=()=>{tab=+b.dataset.tab19;remember19(i,'plan',['','errors','history'][tab]);show()})
 }show()
}
function remember19(i,page,detail=''){
 if(tool18()[0]!==page)return;
 const dest=url18(i,page)+(detail?'/'+detail:'');
 if(location.hash!==dest)try{history.replaceState(null,'',dest)}catch{}
 save('workshop19.'+i,dest);rememberSpot22(i)
}
function savedTool19(i){
 const dest=read('workshop19.'+i,''),base='#lesson/'+(i+1)+'/studio/';
 return typeof dest==='string'&&dest.startsWith(base)&&/^[a-z0-9/]+$/.test(dest.slice(base.length))&&parts18.some(x=>x[0]===dest.split('/')[3])?dest:null
}

// These categories describe numerical patterns, not guesses about the learner's reasoning.
function category19({i,n,step=2,lastWrong:v,source}){
 if(source==='skip')return 'skip';
 if(!Number.isFinite(v))return 'other';
 const s=n>1?checkpoints19(i,n)[step]:n===1?walks16[i].steps[step]:{value:n===0?notes[i][2]:cases[i][2]};
 const t=s.value;
 if(t!==0&&v*t<0&&Math.abs(1+v/t)<=.001)return 'sign';
 if(Math.abs(v*t-1)<.001&&Math.abs(v-t)>.001*Math.abs(t))return 'inverse';
 if(t&&v/t>0){
  const p=Math.log10(v/t);
  if(Math.round(p)!==0&&Math.abs(p-Math.round(p))<.00045)return 'scale'
 }
 if(s.trap!==undefined&&Math.abs(v-s.trap)<1e-7)return 'method';
 if(t&&Math.abs(v-t)<.03*Math.abs(t))return 'round';
 return 'other'
}

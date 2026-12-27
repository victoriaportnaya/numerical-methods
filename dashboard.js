/* A self-contained learning dashboard. All counts use local course activity. */
let planFilter='all';
function dashboardGlyphs(){
 Object.assign(glyphsNM,{
  home:'M3 3h7v7H3zM14 3h7v5h-7zM3 14h7v7H3zM14 12h7v9h-7z',
  saved:'M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5z',
  explore:'M9 3h6m-3 0v3M3 13a9 9 0 1 0 18 0 9 9 0 1 0-18 0m5 4 2-6 6-2-2 6z',
  sun:'M12 7a5 5 0 1 0 0 10 5 5 0 1 0 0-10M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon:'M20.8 14.4A9.2 9.2 0 0 1 9.6 3.2a9.2 9.2 0 1 0 11.2 11.2Z',
  cap:'M2 9l10-5 10 5-10 5zM6 11v6q6 4 12 0v-6m4-2v7',
  lessons:'M4 5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1-2-2zm0 14q0-2 2-2h14M8 3v8l2-1.5 2 1.5V3',
  steps:'M3 19h6v-6h6V7h6M15 3h6v6',
  layers:'M2 7l10-5 10 5-10 5zm0 5 10 5 10-5M2 17l10 5 10-5',
  code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  done:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6'
 })
}
dashboardGlyphs();
function hubSyncTheme(){
 document.documentElement.className=[enlarged?'large':'',nightView?'night':''].filter(Boolean).join(' ');
 const b=$('#nightMode');
 b.innerHTML=nmGlyph(nightView?'sun':'moon');b.setAttribute('aria-pressed',!!nightView);
 label(b,nightView?L('Light theme','Світла тема'):L('Dark theme','Темна тема'))
}
function topicPin(i){
 const pressed=savedLessons.includes(i);
 const text=pressed?L('Remove from saved','Вилучити зі збережених'):L('Save lesson','Зберегти урок');
 return `<button class="learn-pin" data-save-topic="${i}" aria-pressed="${pressed}" aria-label="${text} · ${esc(titles[i][lang])}" title="${text}">${nmGlyph('saved')}</button>`
}
function bindTopicPins(){
 document.querySelectorAll('[data-save-topic]').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.saveTopic,isSaved=!savedLessons.includes(i);
  savedLessons=isSaved?[...savedLessons,i]:savedLessons.filter(n=>n!==i);
  save('savedLessons',savedLessons);
  document.querySelectorAll('[data-save-topic="'+i+'"]').forEach(el=>{
    const name=isSaved?L('Remove from saved','Вилучити зі збережених'):L('Save lesson','Зберегти урок');
    el.setAttribute('aria-pressed',isSaved);el.title=name;el.setAttribute('aria-label',name+' · '+titles[i][lang])
  });
  document.querySelectorAll('[data-saved-size]').forEach(el=>el.textContent=savedLessons.length);
  if($('#dashboardPlan')&&planFilter==='saved')$('#lookup').oninput()
 })
}
function orbitMark(){
 // Project the same height field as the first interactive 3D example.
 const grid=14,angle=.84,tilt=.52,sa=Math.sin(angle),ca=Math.cos(angle);
 const mesh=Array.from({length:grid+1},(_,j)=>Array.from({length:grid+1},(_,i)=>{
   const u=i*2/grid-1,v=j*2/grid-1;
   const z=.80*Math.exp(-6.1*(u*u+v*v))+.28*Math.sin(3.95*u+2.7*v)*Math.cos(3.5*v)+.16*Math.cos(3*u-4.6*v)-.075;
   const x=56+35.2*(ca*u-sa*v),y=57+39*(Math.sin(tilt)*(sa*u+ca*v)-Math.cos(tilt)*z);
   return {xy:x.toFixed(1)+' '+y.toFixed(1),z}
 }));
 let ink='';
 for(let j=0;j<grid;j++)for(let i=0;i<grid;i++){
   const quad=[mesh[j][i],mesh[j][i+1],mesh[j+1][i+1],mesh[j+1][i]];
   const z=quad.reduce((s,a)=>s+a.z,0)/4,shine=Math.min(1,Math.max(0,(z+.32)*.83));
   const shade=[Math.round(26+76*shine),Math.round(51+183*shine),Math.round(193+60*shine)];
   ink+=`<path d="M${quad.map(a=>a.xy).join(' ')}Z" fill="rgb(${shade})"/>`
 }
 return `<svg width="100" height="100" viewBox="0 0 112 112" aria-hidden="true"><circle cx="56" cy="56" r="56" fill="#e1eaff"/><g stroke-linejoin="round" stroke="#e2f3ff" stroke-opacity=".72" stroke-width=".72">${ink}</g></svg>`
}

function statData(m=-1){
 const inRange=i=>m<0||Math.floor(i/3)===m,units=m<0?30:3;
 const tally={};
 let steps=0,checked=0;
 for(const method of procedures){
  const i=method.i;if(!inRange(i))continue;
  const j=tally[i]||0;tally[i]=j+1;
  const flags=read('algorithm.'+i+'.'+j,{});
  steps+=method.steps.length;
  checked+=method.steps.filter((_,n)=>flags?.marked?.[n]===true).length
 }
 return [[done.filter(inRange).length,units],[checked,steps],[solved.filter(n=>inRange(n>=100?n-100:n)).length,units*2]]
}
function hubProfile(paper){
 const status=!paper&&done.length===titles.length?L('Completed','Завершено'):L('Active','Активний');
 const entries=[['layers',L('10 modules','10 модулів')],['lessons',L('30 lessons','30 уроків')],['steps',L('40 algorithms','40 алгоритмів')],['practice',L('90 problems','90 задач')]];
 const text=L('Open interactive 3D surface','Відкрити інтерактивну 3D-поверхню');
 return `<div class="learn-status"><span>${status}</span>${paper?'':`<button class="about">${nmGlyph('info')}${L('Course details','Про курс')}</button>`}</div>
 <section class="learn-profile">
 <div class="learn-identity">${paper?orbitMark():`<button id="showSurface" title="${text}" aria-label="${text}">${orbitMark()}<b>3D</b></button>`}
 <div class="learn-name"><h1>${L('Numerical Methods','Чисельні методи')}</h1><p>${L('Interactive course in numerical analysis','Інтерактивний курс із чисельного аналізу')}</p>
 <div class="learn-facts">${entries.map(([key,tag])=>`<span>${nmGlyph(key)}${tag}</span>`).join('')}</div></div></div>
 <div class="learn-languages"><span>JavaScript</span><span>MATLAB</span></div>
 </section>`
}
function intro(paper=false){
 if(paper)return `<div class="hub-sheet learn-paper">${hubProfile(true)}<div class="paper-actions"><a href="#read-${lang}-0">${L('First lesson','Перший урок')} ${arrowRight}</a><a href="#index-${lang}">${L('Syllabus','Програма курсу')} ↓</a></div></div>`;
 const next=nextTopic(),i=Math.max(0,next),m=Math.floor(i/3);
 const started=read('last',-1)>=0||done.length>0;
 const total=statData(),mod=statData(m);
 const tags=[L('Lessons completed','Пройдено уроків'),L('Algorithm steps','Кроки алгоритмів'),L('Auto-checked problems','Задачі з перевіркою')];
 const miniLabels=[L('Lessons','Уроки'),L('Steps','Кроки'),L('Problems','Задачі')];
 const go=['#syllabus',linkLesson(i)+'/algorithm',linkLesson(i,'practice')];
 const resume=next<0?L('Review course','Повторити курс'):started?L('Continue','Продовжити'):L('Start course','Почати курс');
 return freshDashboard(i,m,next,started,total,mod,resume,tags,go,miniLabels)
}
function planModule(m){
 const count=done.filter(i=>Math.floor(i/3)===m).length;
 const current=Math.floor(Math.max(0,nextTopic())/3)===m;
 return `<details class="plan-group" data-group="${m}" ${current?'open':''} id="unit-${lang}-${m}">
 <summary><span class="plan-icon">${mini(m)}</span><span class="plan-title"><small>${L('Module','Модуль')} ${pad(m+1)}</small><strong>${modules[m][lang]}</strong></span>
 <span class="plan-count">${count===3?nmGlyph('done'):''}${count} / 3</span>${nmGlyph('angle')}</summary>
 <div class="plan-rows">${[0,1,2].map(j=>{
  const i=3*m+j,ok=done.includes(i);
  return `<div class="learn-row" data-topic="${i}"><a class="entry" href="${linkLesson(i)}"><span class="learn-check${ok?' ok':''}">${ok?nmGlyph('done'):nmGlyph('lesson')}</span><span class="learn-number">${m+1}.${j+1}</span><span>${titles[i][lang]}</span>${arrowRight}</a><a class="to-case11" href="${caseLink(i)}" aria-label="${L('Case study','Кейс')} ${i+1}" title="${esc(fieldCases[i][0][lang])}">${nmGlyph(fieldDone(i)?'done':'cases')}<span>${L('Case','Кейс')}</span></a>${topicPin(i)}</div>`
 }).join('')}</div></details>`
}
function syllabus(paper=false){
 if(paper)return `<section class="wrap syllabus" id="index-${lang}"><h2>${L('Study plan','Навчальний план')}</h2><div class="nm-list">${modules.map((_,i)=>lessonList(i,true)).join('')}</div></section>`;
 const filters=[['all',L('All','Усі')],['todo',L('Remaining','Залишилося')],['done',L('Completed','Завершені')],['saved',L('Saved','Збережені')]];
 return `<section class="hub-sheet learn-syllabus" id="syllabus">
 <div class="plan-heading" id="dashboardPlan"><h2>${L('Study plan','Навчальний план')}</h2>${searchBox()}</div>
 <div class="plan-tabs"><div role="group" aria-label="${L('Filter lessons','Фільтр уроків')}">${filters.map(([k,t])=>`<button data-plan="${k}" aria-pressed="${k===planFilter}">${t}${k==='saved'?` <span data-saved-size>${savedLessons.length}</span>`:''}</button>`).join('')}</div>
 <button id="foldPlan">${L('Expand all','Розгорнути всі')}${nmGlyph('angle')}</button></div>
 <div id="found" role="status"></div><div hidden id="empty"><span id="planMessage"></span> <button class="under" id="resetsearch">${L('Show all lessons','Показати всі уроки')}</button></div>
 <div class="plan-units">${modules.map((_,m)=>planModule(m)).join('')}</div></section>`
}
function bindStudyPlan(){
 const input=$('#lookup'),all=[...document.querySelectorAll('.learn-row')],groups=[...document.querySelectorAll('.plan-group')],tabs=[...document.querySelectorAll('[data-plan]')],fold=$('#foldPlan');
 let old=null;
 const toggleLabel=()=>{
  const expanded=groups.filter(g=>!g.hidden).every(g=>g.open);
  fold.setAttribute('aria-expanded',expanded);
  fold.innerHTML=(expanded?L('Collapse all','Згорнути всі'):L('Expand all','Розгорнути всі'))+nmGlyph('angle')
 };
 groups.forEach(g=>g.ontoggle=toggleLabel);
 fold.onclick=()=>{const open=groups.some(g=>!g.hidden&&!g.open);groups.forEach(g=>{if(!g.hidden)g.open=open});toggleLabel()};
 function apply(){
  const q=simplify(input.value||''),filtered=!!q||planFilter!=='all';
  if(filtered&&!old)old=groups.map(g=>g.open);
  let count=0;
  tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.plan===planFilter));
  for(const row of all){
   const i=+row.dataset.topic;
   const pass=planFilter==='all'||(planFilter==='saved'?savedLessons.includes(i):done.includes(i)===(planFilter==='done'));
   row.hidden=!pass||!!q&& !(/^\d+$/.test(q)?+q===i+1:matches(i,q));
   if(!row.hidden)count++
  }
  groups.forEach((g,j)=>{
   g.hidden=!g.querySelector('.learn-row:not([hidden])');
   if(filtered)g.open=!g.hidden;else if(old)g.open=old[j]
  });
  if(!filtered)old=null;
  $('#found').textContent=filtered&&count?L('Lessons found','Знайдено уроків')+' · '+count:'';
  $('#empty').hidden=count!==0;fold.hidden=count===0;
  $('#planMessage').textContent=planFilter==='saved'&&!savedLessons.length?L('Use the bookmark next to a lesson to save it here.','Щоб додати урок сюди, натисніть значок закладки біля його назви.'):planFilter==='done'&&!done.length?L('Mark a lesson complete at the bottom of its page.','Позначте урок як завершений наприкінці його сторінки.'):planFilter==='todo'&&done.length===30?L('All lessons completed.','Усі уроки пройдено.'):L('No matching topics.','За запитом нічого не знайдено.');
  toggleLabel()
 }
 function selectFilter(key){
  if((route()[0]==='saved')!==(key==='saved')){
   try{history.replaceState(null,'',key==='saved'?'#saved':'#syllabus')}catch{}
  }
  planFilter=key;apply();
  document.querySelectorAll('.nm-section[href="#saved"],.nm-section[href="#syllabus"],.nm-section[href="#home"]').forEach(link=>{
   if(link.hash===(key==='saved'?'#saved':'#syllabus'))link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')
  })
 }
 tabs.forEach(b=>b.onclick=()=>selectFilter(b.dataset.plan));
 input.oninput=apply;
 input.onkeydown=e=>{if(e.key==='Enter'){const first=all.find(el=>!el.hidden);if(first){e.preventDefault();first.querySelector('a').click()}}};
 $('#resetsearch').onclick=()=>{input.value='';selectFilter('all');input.focus()};
 const jump=e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)&&!$('#modal').open){e.preventDefault();input.focus();input.select();input.scrollIntoView({block:'center'})}};
 document.addEventListener('keydown',jump);
 if(groups.length)apply();
 return ()=>document.removeEventListener('keydown',jump)
}

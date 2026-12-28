// Keep one return point per lesson. Browsing previews never changes study history.
function recent22(){
 const ids=read('recent22',[]),last=read('last',-1);
 return [...new Set([last,...(Array.isArray(ids)?ids:[])])].filter(i=>Number.isInteger(i)&&i>=0&&i<titles.length)
}
function spot22(i,hash){
 if(typeof hash!=='string'||!/^#(lesson|lab)\/\d+\/[a-z0-9./-]{1,140}$/.test(hash))return '';
 const [page,num,id,tool]=hash.slice(1).split('/');
 if(+num!==i+1||!parts12(page).some(p=>p[0]===id))return '';
 if(id==='studio'&&!parts18.some(p=>p[0]===tool))return '';
 return hash
}
function rememberSpot22(i){
 const hash=spot22(i,location.hash);
 if(!hash)return;
 save('spot22.'+i,hash);
 save('recent22',[i,...recent22().filter(j=>j!==i)].slice(0,titles.length))
}
function place22(hash){
 const [page,num,id,detail,sub]=hash.slice(1).split('/');
 if(id==='studio'){
  const label=label12(parts18.find(p=>p[0]===detail)||parts18[0]);
  if(detail==='book'&&sub)return label+' · '+(sub==='exercise'?L('My solution','Мій розв’язок'):L('Imported file','З файлу'));
  if(detail==='drill'&&/^[2-9]$/.test(sub))return label+' · n = '+sub;
  if(detail==='plan'&&sub==='errors')return L('Mistake review','Розбір помилок');
  return label
 }
 if(id==='theory')return label12(lessonParts12[1])+' · '+L('p. ','с. ')+bookAt13(+num-1);
 return label12(lessonParts12.find(p=>p[0]===id)||lessonParts12[0])
}
function launch22(i,target){
 if(target==='resume')return resume12(i);
 if(target==='theory')return bookLink13(i);
 if(target==='formulas')return linkLesson(i,'formulas');
 if(target==='cases')return caseLink(i);
 if(parts18.some(x=>x[0]===target)){
  const prev=savedTool19(i);
  return prev?.split('/')[3]===target?prev:url18(i,target)
 }
 return unitLink12(i,target)
}
function lessonPanel22(i){
 const url=resume12(i),visited=recent22().includes(i);
 const links=[
  ['theory','lesson',L('Textbook','Підручник')],['algorithm','steps',L('Algorithm','Алгоритм')],
  ['experiment','lab',L('Experiment','Експеримент')],['drill','practice',L('Practice','Тренажер')],['book','code','Python']
 ];
 const context=visited?`<a href="${url}" class="spotLink22">${L('Resume','Продовжити')} · ${esc(place22(url))} ${nmGlyph('angle')}</a>`:prose(esc(contrasts[i].question[lang]));
 return `<div class="switch22">
  <button type="button" class="pick22" data-pick22 aria-haspopup="dialog" title="${L('Choose a lesson','Вибрати урок')}">${nmGlyph('syllabus')} ${L('Lesson','Урок')} ${pad(i+1)} <span>/ ${titles.length}</span> ${nmGlyph('angle')}</button>
  <div>${topicPin(i)}<button type="button" data-turn22="-1" aria-label="${L('Previous lesson','Попередній урок')}">${nmGlyph('angle')}</button><button type="button" data-turn22="1" aria-label="${L('Next lesson','Наступний урок')}">${nmGlyph('angle')}</button></div>
 </div>
 <div class="caption22" aria-live="polite" aria-atomic="true"><h2><a class="bookmark" href="${url}">${esc(titles[i][lang])} ${nmGlyph('diag')}</a></h2><div class="why22">${context}</div></div>
 <div role="navigation" class="tiles22" aria-label="${L('Lesson shortcuts','Швидкий доступ до матеріалів')}">
 ${links.map(([key,g,name])=>`<a href="${launch22(i,key)}" data-go22="${key}">${nmGlyph(g)}${name}</a>`).join('')}
 ${pdfLink20(i,nmGlyph('lessons')+'PDF')}
 </div>`
}
function modules22(i){
 const k=Math.floor(i/3);
 return `<div class="modules22"><div class="moduleName22" aria-live="polite"><span>${L('Module','Модуль')} ${pad(k+1)}</span> ${esc(modules[k][lang])}</div>
 <div role="group" aria-label="${L('Choose module','Вибрати модуль')}">${modules.map((m,j)=>{
  const count=done.filter(id=>Math.floor(id/3)===j).length;
  const title=pad(j+1)+' · '+esc(m[lang])+' · '+count+'/3';
  return `<button type="button" data-module22="${j}" title="${title}" aria-label="${title}" aria-pressed="${k===j}" style="--fraction:${count/3*100}%">${j+1}</button>`
 }).join('')}</div></div>`
}
function bindDesk22(){
 const root=$('.desk11'),panel=root.querySelector('.next11'),start=Math.max(0,nextTopic());
 let i=start;
 const primary=root.querySelector('.actions11 .primary'),original=primary.innerHTML;
 const modulePanel=root.querySelector('[data-panel11="1"]'),toggle=root.querySelector('[data-level11="1"]');
 function preview(n,focus){
  i=(n+titles.length)%titles.length;
  const m=Math.floor(i/3);
  panel.innerHTML=lessonPanel22(i);
  bindTopicPins();
  primary.innerHTML=i===start?original:L('Open lesson','До уроку')+arrowRight;
  primary.href=resume12(i);
  primary.nextElementSibling.href=url18(i,'plan');
  const spot=root.querySelector('.spot11'),selected=i===start&&fieldDone(i)?nextCase(i):i;
  spot.href=caseLink(selected);
  spot.querySelector('small').textContent=L('Case studies · Case ','Практикум · Кейс ')+pad(selected+1);
  spot.querySelector('strong').textContent=fieldCases[selected][0][lang];
  root.querySelector('[data-panel11="0"] a:nth-child(2)').href=unitLink12(i,'algorithm');
  root.querySelector('[data-panel11="0"] a:nth-child(3)').href=linkLesson(i,'practice');
  root.querySelector('.modules22').outerHTML=modules22(i);
  toggle.textContent=L('Module','Модуль')+' '+pad(m+1);
  const stats=statData(m);
  const urls=['#syllabus/'+(m+1),unitLink12(i,'algorithm'),linkLesson(i,'practice')];
  modulePanel.querySelectorAll('a').forEach((row,j)=>{
   const [value,total]=stats[j],meter=row.querySelector('progress');
   row.href=urls[j];row.querySelector('b').innerHTML=value+' <em>/ '+total+'</em>';
   meter.max=total;meter.value=value
  });
  if(focus)root.querySelector(focus)?.focus({preventScroll:true})
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-turn22'))preview(i+Number(b.dataset.turn22),'[data-turn22="'+b.dataset.turn22+'"]');
  if(b.hasAttribute('data-pick22'))quickSearch('preview',n=>preview(n,'[data-pick22]'));
  if(b.hasAttribute('data-module22')){
   const k=+b.dataset.module22,first=k*3,ids=[first,first+1,first+2];
   preview(ids.find(n=>!done.includes(n))??first,'[data-module22="'+k+'"]');
   toggle.click();
   if(panel.getBoundingClientRect().top<55)panel.scrollIntoView({block:'center'})
  }
 });
 panel.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return;
  const d=e.key==='ArrowLeft'?-1:1;e.preventDefault();preview(i+d,'[data-turn22="'+d+'"]')
 }
}

// The lesson picker and the global search share matching, history and keyboard controls.
function dialog22(title,content){
 hideMenu();
 const d=$('#modal');
 d.innerHTML=`<div class="navigator22"><div class="head22"><h2 id="dialogTitle22">${title}</h2><button type="button" aria-label="${L('Close','Закрити')}">${icon('close')}</button></div>${content}</div>`;
 const box=d.firstElementChild;
 d.setAttribute('aria-labelledby','dialogTitle22');
 box.querySelector('.head22 button').onclick=()=>d.close();
 box.addEventListener('click',e=>{if(e.target.closest('a'))d.close()});
 const outside=e=>{if(e.target===d)d.close()};
 d.addEventListener('click',outside);
 d.addEventListener('close',()=>{d.removeEventListener('click',outside);d.removeAttribute('aria-labelledby')},{once:true});
 d.showModal();return box
}
function quickSearch(area,onSelect){
 const preview=area==='preview';
 const heading=preview?L('Choose a lesson','Вибрати урок'):area==='formulas'?L('Find a formula','Пошук формули'):L('Find a lesson','Пошук уроку');
 const filters=[['all',L('All','Усі')],['recent',L('Recent','Нещодавні')],['saved',L('Saved','Збережені')],['todo',L('Unfinished','Незавершені')]];
 const options=[['resume',L('Last section','Останній розділ')],['theory',L('Textbook','Підручник')],['algorithm',L('Algorithm','Алгоритм')],['experiment',L('Experiment','Експеримент')],['book',L('Python notebook','Блокнот Python')],['drill',L('Practice','Тренажер')],['formulas',L('Formulas','Формули')],['film',L('Visual explanation','Візуальне пояснення')],['cases',L('Case study','Практикум')]];
 let target=area==='formulas'?'formulas':'resume',filter='all';
 const recent=recent22();
 const box=dialog22(heading,`<label class="query22">${loupe}<input id="globalSearch" aria-label="${heading}" type="search" autocomplete="off" placeholder="${L('Topic, method or lesson number','Тема, метод або номер уроку')}"></label>
 <div class="filters22">${filters.map(([key,t])=>`<button type="button" data-filter22="${key}" aria-pressed="${filter===key}">${t}</button>`).join('')}</div>
 <div class="target22"><span role="status"></span>${preview?'':`<label>${L('Open in','Відкрити')}<select aria-label="${L('Open in','Відкрити розділ')}">${options.map(([id,label])=>`<option value="${id}" ${target===id?'selected':''}>${label}</option>`).join('')}</select></label>`}</div>
 <div class="hits22" id="hits"></div>`);
 const field=box.querySelector('input'),hits=box.querySelector('#hits');
 function paint(){
  const q=simplify(field.value).replace(/^(lesson|урок)\s+(?=\d+$)/,'');
  const number=/^\d+$/.test(q);
  const ordered=filter==='recent'?recent:titles.map((_,j)=>j);
  const items=[];
  for(const i of ordered){
   if(filter==='saved'&&!savedLessons.includes(i)||filter==='todo'&&done.includes(i))continue;
   const priority=titles[i].some(t=>simplify(t).includes(q))?0:simplify(aliases[i]).includes(q)?1:2;
   const match=!q||matches(i,q,false);
   const onlyCase=!match&&!matches(i,q)&&q.split(' ').every(w=>simplify(fieldCases[i][0].join(' ')).includes(w));
   if(number?+q!==i+1:!match&&!matches(i,q)&&!onlyCase)continue;
   const deep=!match&&!onlyCase&&!number;
   const dest=target==='resume'&&!number&&onlyCase?'cases':target==='resume'&&deep?'further':target;
   const url=launch22(i,dest);
   const sub=dest==='cases'?fieldCases[i][0][lang]:dest==='further'?moreTheory[i][0][lang]:dest==='resume'&&recent.includes(i)?place22(url):modules[Math.floor(i/3)][lang];
   const tag=preview?'button':'a',attr=preview?'type="button"':'href="'+url+'"';
   items.push({priority,html:`<${tag} ${attr} data-result22="${i}"><b>${pad(i+1)}</b><span>${esc(titles[i][lang])}<small>${esc(sub)}</small></span>${done.includes(i)?nmGlyph('done'):savedLessons.includes(i)?nmGlyph('saved'):nmGlyph('angle')}</${tag}>`})
  }
  if(q&&!number)items.sort((a,b)=>a.priority-b.priority);
  box.querySelector('[role=status]').textContent=L('Lessons','Уроків')+' · '+items.length;
  const reason=q?L('No matching lessons.','Уроків за цим запитом немає.'):filter==='saved'?L('Use the bookmark on a lesson to save it here.','Додайте урок за допомогою значка закладки.'):filter==='recent'?L('Open a lesson to see it here.','Тут з’являться відкриті уроки.'):L('You finished all lessons.','Ви завершили всі уроки.');
  hits.innerHTML=items.map(x=>x.html).join('')||`<div class="empty22">${reason}<button type="button" data-reset22>${L('Show all lessons','Показати всі уроки')}</button></div>`;
  hits.scrollTop=0
 }
 function changeFilter(key){
  filter=key;
  box.querySelectorAll('[data-filter22]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter22===key));paint()
 }
 field.oninput=paint;
 const choice=box.querySelector('select');
 if(choice)choice.onchange=()=>{target=choice.value;paint()};
 box.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-filter22'))changeFilter(b.dataset.filter22);
  if(b.hasAttribute('data-reset22')){field.value='';changeFilter('all');field.focus()}
  if(preview&&b.hasAttribute('data-result22')){$('#modal').close();onSelect(+b.dataset.result22)}
 };
 box.onkeydown=e=>{
  if(e.isComposing)return;
  const rows=[...hits.querySelectorAll('[data-result22]')],k=rows.indexOf(e.target);
  if(!rows.length||e.target!==field&&k<0)return;
  if(e.target===field&&e.key==='Enter'){e.preventDefault();rows[0].click();return}
  if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();const next=e.key==='ArrowDown'?rows[k+1]:k===-1?rows.at(-1):rows[k-1];
   (next||field).focus()
  }
 };
 paint();field.focus()
}
function directory22(i,id){
 const tabs=[L('Lesson sections','Розділи уроку'),L('Workshop','Майстерня')];
 const box=dialog22(L('Lesson ','Урок ')+pad(i+1)+' · '+esc(titles[i][lang]),`<div class="filters22">${tabs.map((t,k)=>`<button type="button" data-view22="${k}">${t}</button>`).join('')}</div><div class="directory22"></div><div class="notes23">${pdfLink20(i)}</div>`);
 const content=box.querySelector('.directory22');
 const categories=[
  [L('Understanding','Основи'),['overview','theory','further']],
  [L('Method','Метод'),['algorithm','proof','example']],
  [L('Application','Застосування'),['casework','experiment','program','questions','studio']]
 ];
 const icons={film:'play22',deep:'lessons',notes:'lesson',compare:'lab',order:'steps',space:'layers',book:'code',project:'cases',drill:'practice',cards:'layers',test:'done',plan:'steps',map:'explore'};
 function display(mode){
  box.querySelectorAll('[data-view22]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.view22)===mode));
  const groups=mode?groups20.map(row=>[row[lang],row[2]]):categories;
  content.innerHTML=groups.map(([name,ids])=>`<section><h3>${name}</h3><div>${ids.map(key=>{
   const item=(mode?parts18:lessonParts12).find(row=>row[0]===key);
   const current=mode?id==='studio'&&tool18()[0]===key:id===key;
   const url=key==='studio'?(savedTool19(i)||url18(i)):launch22(i,key);
   return `<a href="${url}" ${current?'aria-current="page"':''}>${nmGlyph(mode?icons[key]:item[3])}<span>${label12(item)}</span></a>`
  }).join('')}</div></section>`).join('');
  content.scrollTop=0
 }
 box.querySelectorAll('[data-view22]').forEach(b=>b.onclick=()=>display(+b.dataset.view22));display(1);
 box.querySelector('[data-view22="1"]').focus({preventScroll:true})
}

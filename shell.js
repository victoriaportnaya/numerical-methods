const markNM='<svg class="nm-symbol" viewBox="0 0 94 42" width="78" height="36" fill="currentColor" aria-hidden="true"><path d="M0 41V1h10l20 25V1h10v40H30L10 16v25zm47 0V1h11l12.5 19L83 1h11v40H84V16L70.5 36 57 16v25z"/></svg>';
function brand(url='#home'){return `<a class="brand nm-brand" href="${url}" aria-label="${L('Numerical Methods','Чисельні методи')}">${markNM}<strong>${L('Numerical<br>Methods','Чисельні<br>методи')}</strong></a>`}
const glyphsNM={
home:'M3 11 12 3l9 8v10h-6v-7H9v7H3z',
syllabus:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
lab:'M8 3h8M10 3v7L4 19a1.4 1.4 0 0 0 1.3 2h13.4a1.4 1.4 0 0 0 1.3-2l-6-9V3M8 14h8',
practice:'M9 5h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4M8 3h8v4H8zM8 14l3 3 5-6',
formulas:'M18 8V4H5l8 8-8 8h14v-4',
lesson:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2Zm0 0v15',
angle:'m9 6 6 6-6 6', diag:'M4 20 20 4M6 4h14v14',
info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5M12 8v.1',
menu:'M4 6h16M4 12h16M4 18h16'
};
const nmGlyph=k=>`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${glyphsNM[k]}"/></svg>`;
function nextTopic(){const last=read('last',-1);return last>=0&&last<titles.length&&!done.includes(last)?last:titles.findIndex((_,j)=>!done.includes(j))}
function progressBar(){
 return `<button class="statsBtn16" data-progress16>${nmGlyph("layers")} ${L("Review & results","Повторення і результати")}</button><div class="nm-meter"><div><strong>${L('My progress','Мій прогрес')}</strong><span data-course-progress>${done.length} / 30</span></div><div class="nm-track"><b style="width:${100*done.length/30}%"></b></div></div>`
}
function syncHubProgress(){
 document.querySelectorAll('[data-course-progress]').forEach(el=>{el.textContent=done.length+' / 30';el.parentNode.nextElementSibling.firstElementChild.style.width=(100*done.length/30)+'%'});
 document.querySelectorAll('[data-rail-lesson]').forEach(el=>el.classList.toggle('passed',done.includes(+el.dataset.railLesson)));
}
function quickSearch(area){
 const formulas=area==='formulas';
 hideMenu();
 const d=$('#modal'),t=formulas?L('Find a formula','Пошук формули'):L('Find a lesson','Пошук уроку');
 d.innerHTML=`<div class="nm-find"><div class="row"><strong>${t}</strong><button class="circle" aria-label="${L('Close','Закрити')}" onclick="this.closest('dialog').close()">${icon('close')}</button></div>
 <label>${loupe}<input type="search" id="globalSearch" autocomplete="off" aria-label="${t}" placeholder="${L('Method, topic or lesson number','Метод, тема або номер уроку')}"></label><div class="nm-hits" id="hits"></div></div>`;
 const field=$('#globalSearch'),list=$('#hits');
 const fill=()=>{
  const q=simplify(field.value);
  list.innerHTML=titles.map((title,j)=>{
   const number=/^\d+$/.test(q);
   if(q&&!(number?+q===j+1:matches(j,q))){
    if(!number&&q.length>2&&q.split(' ').every(w=>simplify(fieldCases[j][0].join(' ')).includes(w)))
     return `<a href="${formulas?linkLesson(j,"formulas"):caseLink(j)}"><b>${pad(j+1)}</b><span>${esc(fieldCases[j][0][lang])}<small>${L('Case study','Практикум')} · ${title[lang]}</small></span>${arrowRight}</a>`;
    return ''
   }
   const extra=q&&!number&&!matches(j,q,false);
   return `<a href="${formulas?linkLesson(j,'formulas'):linkLesson(j)+(extra?'/further':'')}"><b>${pad(j+1)}</b><span>${title[lang]}${extra?`<small>${esc(moreTheory[j][0][lang])}</small>`:''}</span>${arrowRight}</a>`
  }).join('')||`<p>${L('No matching lessons.','Уроків за цим запитом немає.')}</p>`;
  list.scrollTop=0
 };
 field.value='';fill();field.oninput=fill;
 list.onclick=e=>{if(e.target.closest('a'))d.close()};
 field.onkeydown=e=>{if(e.key==='Enter'||e.key==='ArrowDown'){const a=list.querySelector('a');if(a){e.preventDefault();e.key==='Enter'?a.click():a.focus()}}};
 d.showModal();field.focus()
}
function hubBar(page,toolsNM,toggle,find){
 const isLesson=page==='lesson'||page==='lab',section=isLesson?Math.floor(active/3):-1;
 const destinations=[['home',L('My dashboard','Мій кабінет')],['syllabus',L('Study plan','Навчальний план')],['cases',L('Case studies','Практикум')],['practice',L('Problems','Задачі')],['lab',L('Laboratory','Лабораторія')],['formulas',L('Formulas','Формули')],['explore',L('Experiments','Експерименти')],['saved',L('Saved','Збережені')]];
 const current=page==='lesson'?L('Lesson','Урок'):destinations.find(([k])=>k===page)?.[1]||'';
 const labTarget=isLesson||['cases','practice','formulas'].includes(page)?active:Math.max(0,nextTopic());
 const here=page==='lesson'?'syllabus':page;
 return `<div class="nm-dock hub-header${railCollapsed?' rail-off':''}">
 <div class="nm-top">${toggle}<a class="hub-mobile-title" href="#home">${markNM}</a>
 ${page==='home'?`<strong class="top11">${current}</strong>`:`<a class="nm-crumb" href="#home">${L('My dashboard','Мій кабінет')}</a>${nmGlyph('angle')}<strong>${current}${isLesson?' '+pad(active+1):''}</strong>`}
 ${isLesson?`<button type="button" id="read16"></button>`:''}${toolsNM}<button id="mobileSearch"  aria-label="${find}">${loupe}</button>
 <button id="nightMode" aria-pressed="${nightView}">${nmGlyph(nightView?'sun':'moon')}</button>
 <button class="about nm-info" aria-label="${L('Course details','Про курс')}" title="${L('Course details','Про курс')}">${nmGlyph('cap')}</button></div>
 <button id="railShade" tabindex="-1" aria-label="${L('Close menu','Закрити меню')}"></button>
 <div class="nm-rail" id="nav" role="navigation" aria-label="${L('Course navigation','Навігація курсом')}">
 <div class="rail-logo">${brand()}<button id="closeRail" aria-label="${L('Close','Закрити')}">${icon('close')}</button></div>
 <button id="findTopic">${loupe} ${L('Find a lesson…','Знайти урок…')} <kbd>⌘K</kbd></button>
 <div class="nm-scroll">
 ${isLesson?`<div class="backRail12"><a href="#home">${nmGlyph('home')} ${L('Home','Головна')}</a><a href="#syllabus/${section+1}">${nmGlyph('syllabus')} ${L('Plan','План')}</a></div>${rail12(page)}`:''}
 <details class="dock-group" ${isLesson?'':'open'}><summary>${L('Main','Головне')}${nmGlyph('angle')}</summary><div>
 <a class="nm-section" href="${url18(labTarget,'plan')}">${nmGlyph("steps")}${L("My study plan","Мій план")}</a>
 <a class="nm-section" href="${url18(labTarget,'compare')}">${nmGlyph("explore")}${L("Workshop","Майстерня")}</a>
 <a class="nm-section" href="${isLesson?bookLink13(active):bookResume13()}">${nmGlyph("lesson")}${L("Textbook","Підручник")}</a>
 ${destinations.map(([k,t])=>`<a class="nm-section" href="${k==='lab'?linkLesson(labTarget,'lab'):k==='cases'?caseLink(isLesson?active:nextCase()):isLesson&&['practice','formulas'].includes(k)?linkLesson(active,k):'#'+k}" ${here===k?'aria-current="page"':''}>${nmGlyph(k)}${t}${k==='saved'?`<small data-saved-size>${savedLessons.length}</small>`:''}</a>`).join('')}
 </div></details>
 <details class="dock-group" ><summary>${L('Course modules','Модулі курсу')}${nmGlyph('angle')}</summary>
 <div>${modules.map((m,j)=>`<details class="nm-unit" ${j===section?'open':''}><summary><span>${pad(j+1)}</span><span>${m[lang]}</span>${nmGlyph('angle')}</summary>
 <div>${[0,1,2].map(k=>{const n=3*j+k;return `<a href="${linkLesson(n,page==='lab'?'lab':'lesson')}" data-rail-lesson="${n}" class="hub-lesson${done.includes(n)?' passed':''}" ${isLesson&&n===active?'aria-current="page"':''}><i>${icon('check')}</i>${titles[n][lang]}</a>`}).join('')}</div></details>`).join('')}
 </div></details>
 <details class="dock-group"><summary>${L('Course resources','Матеріали курсу')}${nmGlyph('angle')}</summary><div>
 <a class="nm-section" href="${linkLesson(labTarget)}/further">${nmGlyph('lessons')}${L('Further theory','Поглиблена теорія')}</a>
 <a class="nm-section" href="${linkLesson(labTarget)}/algorithm">${nmGlyph('steps')}${L('Algorithm','Алгоритм')}</a>
 <a class="nm-section" href="${linkLesson(labTarget)}/proof">${nmGlyph('lesson')}${L('Visual proof','Доведення')}</a>
 <a class="nm-section" href="${linkLesson(labTarget)}/program">${nmGlyph('code')}${L('Example code','Приклад коду')}</a></div></details>
 <button class="about dock-about">${nmGlyph('info')}${L('About this course','Про курс')}</button>
 </div>
 ${progressBar()}</div></div>`
}
function header(page){
 const title=L('Numerical Methods','Чисельні методи'),find=L('Search lessons','Пошук уроків');
 const toolsNM=`<div class="nm-tools"><button id="fontSize" aria-pressed="${!!enlarged}">A+</button><div class="nm-lang"><button aria-label="English" aria-pressed="${!lang}" data-lang="0">EN</button><span>/</span><button aria-label="Українська" aria-pressed="${!!lang}" data-lang="1">UA</button></div></div>`;
 const toggle=`<button id="menu" aria-label="${L('Menu','Меню')}" aria-expanded="false" aria-controls="nav">${nmGlyph('menu')}</button>`;
 $('header').innerHTML=hubBar(page,toolsNM,toggle,find);
 $('#nightMode').onclick=()=>{nightView=!nightView;save('night',nightView);hubSyncTheme()};
 const magnify=()=>{const b=$('#fontSize');b.textContent=enlarged?'A−':'A+';b.setAttribute('aria-pressed',!!enlarged);
    label(b,enlarged?L('Standard text size','Звичайний розмір тексту'):L('Enlarge text','Збільшити текст'));
    hubSyncTheme()};
 $('#fontSize').onclick=()=>{enlarged=!enlarged;save('size',enlarged);magnify()};magnify();
 const dock=$('.nm-dock'),menu=$('#menu'),wide=()=>matchMedia('(min-width: 1051px)').matches;
 const updateMenu=visible=>{
  dock.classList.toggle('is-open',visible);
  menu.setAttribute('aria-expanded',wide()?!railCollapsed:visible);
  menu.innerHTML=visible?icon('close'):nmGlyph('menu');
  if(visible){
   const on=$('.parts12 [aria-current]')||$('.hub-lesson[aria-current]'),box=$('.nm-scroll');
   if(on&&on.offsetTop>box.clientHeight-60)box.scrollTop=on.offsetTop-box.clientHeight/2
  }
 };
 menu.onclick=()=>{
  if(wide()){railCollapsed=!railCollapsed;save("foldMenu",railCollapsed);dock.classList.toggle('rail-off',railCollapsed);updateMenu(false)}
  else{const show=!dock.classList.contains('is-open');updateMenu(show);if(show)$('#closeRail').focus()}
 };
 $('#findTopic').onclick=quickSearch;
 { $('#mobileSearch').onclick=quickSearch;$('#closeRail').onclick=$('#railShade').onclick=()=>hideMenu(true);
  if(wide())menu.setAttribute('aria-expanded',!railCollapsed);
  $('#nav').onkeydown=e=>{
    if(e.key!=='Tab'||!dock.classList.contains('is-open'))return;
    const items=Array.from($('#nav').querySelectorAll('a,button,summary')).filter(el=>el.getClientRects().length);
    const first=items[0],last=items[items.length-1];
    if(e.shiftKey&&e.target===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
  };
  const on=$('.parts12 [aria-current]')||$('.hub-lesson[aria-current]'),box=$('.nm-scroll');
  if(on&&on.offsetTop>box.clientHeight-60)box.scrollTop=on.offsetTop-box.clientHeight/2;
 }
 document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{if(lang===+b.dataset.lang)return;const y=scrollY;lang=+b.dataset.lang;save('lang',lang);render(true);scrollTo(0,y)});
 $('footer').innerHTML=`<div class="wrap foot">${brand()}<span>${done.length} / 30 ${L('lessons complete','уроків пройдено')}</span><button class="about">${L('Course information','Про курс')}</button></div>`;
 document.documentElement.lang=L('en','uk');document.title=(page==='lesson'?titles[active][lang]:page==='cases'?fieldCases[active][0][lang]:title)+' · Numerics';
}
function hideMenu(focus=false){
 const dock=$('.nm-dock'),m=$('#menu');
 if(dock&&dock.classList.contains('is-open')){dock.classList.remove('is-open');m.setAttribute('aria-expanded',false);m.innerHTML=nmGlyph('menu');if(focus)m.focus()}
}

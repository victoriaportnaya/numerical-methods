/* Lesson workspace. Dashboard, laboratory and lesson share the same local progress. */
function moduleSummary(i,lab){
 const m=Math.floor(i/3),ids=[0,1,2].map(j=>j+m*3),n=ids.filter(j=>done.includes(j)).length;
 const state=lab?L('Playground','Лабораторія'):done.includes(i)?L('Completed','Завершено'):L('Lesson','Урок');
 return `<div class="course-id">${mini(m)}</div><div class="room-name">
 <div class="room-meta"><span class="unit-state ${done.includes(i)?'passed':''}">${state} ${pad(i+1)}</span>${modules[m][lang]}</div>
 <h1>${titles[i][lang]}</h1></div>
 <div class="module-count"><div>${L('Module','Модуль')} ${pad(m+1)} <b>${n} / 3</b></div>
 <div class="room-links" role="group" aria-label="${L('Lessons in this module','Уроки модуля')}">${ids.map(j=>{
 const label=pad(j+1)+' · '+titles[j][lang]+(done.includes(j)?' · '+L('Completed','Завершено'):'');
 return `<a href="${linkLesson(j,lab?'lab':'lesson')}" ${j===i?'aria-current="page"':''} title="${esc(label).replaceAll('"','&quot;')}" aria-label="${esc(label).replaceAll('"','&quot;')}" class="${done.includes(j)?'is-done':''}"><span></span></a>`
 }).join('')}</div></div>`
}
function lessonNav(i,lab){
 const list=(lab?[]:[['overview',L('Overview','Огляд')],['theory',L('Theory','Теорія')],['algorithm',L('Algorithm','Алгоритм')],['proof',L('Proof','Доведення')],['example',L('Example','Приклад')]]).concat([['experiment',L('Experiment','Експеримент')],['program',L('Code','Код')]],lab?[]:[['questions-'+i,L('Practice','Задачі')]]);
 return `<aside aria-label="${L('Lesson sections','Розділи уроку')}">${lab?'':`<select id="section-picker" aria-label="${L('Lesson sections','Розділи уроку')}">${list.map(([id,label])=>`<option value="${id}">${label}</option>${id==='example'?`<option value="casework">${L('Case study','Кейс')}</option>`:''}`).join('')}</select>`}${list.map(([id,s])=>`<button type="button" data-jump="${id}">${s}</button>`).join('')}
 ${lab?'':`<a class="under jump-case11" href="${linkLesson(i)}/casework">${nmGlyph('cases')} ${L('Case','Кейс')}</a>`}<a class="under section-mode" href="${linkLesson(i,lab?'lesson':'lab')}">${nmGlyph(lab?'lesson':'lab')}${lab?L('Read lesson','До уроку'):L('Lab','Лабораторія')}</a>${lab?`<a class="under" href="${linkLesson(i)}/algorithm">${nmGlyph('steps')}${L('Algorithm','Алгоритм')}</a>`:''}</aside>`
}
function frameHead(title){
 return `<div class="scope-head"><strong>${title}</strong><button type="button" data-zoom-frame aria-pressed="false">${L('Zoom','Масштаб')} 1×</button><button type="button" class="circle" data-dismiss aria-label="${L('Close','Закрити')}">${icon('close')}</button></div>`
}
function frameTools(d,scroll){
 const zoom=d.querySelector('[data-zoom-frame]');
 d.querySelector('[data-dismiss]').onclick=()=>d.close();
 zoom.onclick=()=>{
   const larger=zoom.getAttribute('aria-pressed')!=='true';
   zoom.setAttribute('aria-pressed',String(larger));
   zoom.textContent=L('Zoom','Масштаб')+(larger?' 2×':' 1×');
   scroll.classList.toggle('wide-view',larger);
   scroll.scrollLeft=larger?(scroll.scrollWidth-scroll.clientWidth)/2:0;
 };
}
function inspectComparison(el,i){
 const q=contrasts[i],d=$('#modal'),options=Array.from(el.querySelectorAll('[data-variant]'));
 d.innerHTML=`<div class="compare-scope">${frameHead(titles[i][lang])}<p class="scope-question">${prose(esc(q.question[lang]))}</p>
 <div class="case-switch">${[0,1].map(k=>`<button data-choice="${k}"><span>${k?'B':'A'}</span> ${compareLabel(i,k)}</button>`).join('')}</div>
 <div class="plate-panel" data-large-plot></div><p class="scope-caption" aria-live="polite"></p></div>`;
 const box=d.querySelector('[data-large-plot]'),buttons=d.querySelectorAll('[data-choice]');
 function show(k){
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));
   const older=box.querySelector('.plate-ink'),x=older?older.scrollLeft:0,y=older?older.scrollTop:0;
   box.innerHTML=plateView(i,k);
   box.querySelector('.plate-ink').scrollLeft=x;box.querySelector('.plate-ink').scrollTop=y;
   d.querySelector('.scope-caption').innerHTML=prose(esc(q.words[k][lang]));
 }
 buttons.forEach((b,k)=>b.onclick=()=>{options[k].click();show(k)});
 show(contrastsChosen.get(i)??0);
 frameTools(d,box);
 const zoom=d.querySelector('[data-zoom-frame]'),resize=zoom.onclick;
 zoom.onclick=()=>{resize();const area=box.querySelector('.plate-ink');area.scrollLeft=(area.scrollWidth-area.clientWidth)/2};
 d.showModal();
}
function setupLesson(i){
 const symbols={further:'lessons',theory:'lesson',algorithm:'steps',proof:'layers',example:'formulas',experiment:'lab',program:'code'};
 document.querySelectorAll('.lesson-room article>.part').forEach(section=>{
   const heading=section.querySelector('h2');
   if(heading)heading.insertAdjacentHTML('afterbegin',`<span class="lesson-symbol">${nmGlyph(symbols[section.id]||'practice')}</span>`);
 });
 document.querySelectorAll('[data-expand-plot]').forEach(button=>button.onclick=()=>inspectComparison(button.closest('[data-compare]'),i));
 document.querySelectorAll('[data-expand-lab]').forEach(button=>{
   const content=$('#labContent'),scope=$('#labScope'),viewport=content.querySelector('.plot-scroll');
   button.onclick=()=>{
     scope.innerHTML=frameHead(titles[i][lang]);
     scope.append(content);scope.showModal();frameTools(scope,viewport);
   };
   scope.onclose=()=>{
     viewport.classList.remove('wide-view');viewport.scrollLeft=0;viewport.scrollTop=0;
     scope.parentElement.insertBefore(content,scope);
     button.focus({preventScroll:true});
   }
 });
}
function metricValue(z){
 if(typeof z!=='number'||!Number.isFinite(z)||z===0||Math.abs(z)>=.001&&Math.abs(z)<1e5)return esc(fmt(z));
 const [digits,power]=z.toExponential(4).split('e');
 return `${+digits} × 10<sup>${Number(power).toString().replace('-','−')}</sup>`;
}

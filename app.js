const $=q=>document.querySelector(q),pad=n=>String(n).padStart(2,'0'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function read(key,fallback){return account24.read(key,fallback)}
function save(key,v){account24.save(key,v)}
let lang=read('lang',1),L=(a,b)=>lang?b:a,done=read('done',[]),solved=read('solved',[]),opened=new Set(),dispose=()=>{},active=0,mode='py',filter=-1;
const svgs={play:'<path fill="currentColor" stroke="none" d="M6 3v18l15-9z"/>',pause:'<path stroke-width="3.5" d="M8 5v14m8-14v14"/>',expand:'<path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/>',shrink:'<path d="M10 4v6H4m10-6v6h6M4 14h6v6m4 0v-6h6"/>',plus:'<path d="M12 3v18M3 12h18"/>',close:'<path d="M5 5l14 14M5 19L19 5"/>',check:'<path d="m4 12 5 5L20 6"/>',menu:'<path d="M2 8h20M2 16h20"/>',rotate:'<path d="M4 5v5h5M4 10a8 8 0 1 1 1 7"/>',orbit:'<ellipse cx="12" cy="12" rx="11" ry="4.7" transform="rotate(-32 12 12)"/><circle cx="12" cy="12" r="7.7"/>'};
const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">'+svgs[k]+'</svg>',label=(el,t)=>{el.title=t;el.setAttribute('aria-label',t)};
const route=()=>location.hash.slice(1).split('/');
const navs=()=>[['home',L('Overview','Огляд')],['syllabus',L('Syllabus','Програма')],['lab',L('Lab','Лабораторія')],['practice',L('Practice','Задачі')],['formulas',L('Formulas','Формули')]];
function info(){
  $('#modal').innerHTML=`<div class="row"><span class="eyebrow">${L('Course information','Про курс')}</span><button class="circle" aria-label="${L('Close','Закрити')}" onclick="this.closest('dialog').close()">${icon('close')}</button></div>
  <h2>${L('Numerical Methods','Чисельні методи')}</h2>
  <p>${L('How can we solve a problem when an exact formula is unavailable or too costly to evaluate? Work through ten modules to design algorithms, analyze their error and convergence, and test them against known solutions.','Як розв’язати задачу, коли точної формули немає або її обчислення надто складне? У десяти модулях ви навчитеся будувати алгоритми, аналізувати їхні похибки й збіжність та перевіряти результати на відомих розв’язках.')}</p>
  <h3>${L('Prerequisites','Необхідна підготовка')}</h3><p>${L('Linear Algebra II, Multivariate Analysis, Differential Equations.','Лінійна алгебра II, математичний аналіз функцій багатьох змінних, диференціальні рівняння.')}</p>
  <h3>${L('Case studies','Практикум')}</h3><p>${L('Each lesson has a case study with a worked solution, a model you can adjust, and three calculations. Choose the correct answer and solve at least one calculation. The 30 cases are tracked separately from the 90 problems.','У кожному уроці є кейс із розв’язанням, інтерактивною моделлю та трьома розрахунками. Виберіть правильну відповідь і виконайте хоча б один розрахунок. Прогрес у 30 кейсах і 90 задачах обліковується окремо.')}</p>
  <h3>${L('Studying here','Як працювати з курсом')}</h3><p>${L('Edit and run Python or JavaScript in your browser or copy the companion scripts into MATLAB. Sign in with Google to sync progress, code and solution drafts. Guest work stays in this browser until you choose to import it. Use the button by the lesson title to mark it complete.','Редагуйте й запускайте Python або JavaScript у браузері або скопіюйте відповідні скрипти в MATLAB. Увійдіть через Google, щоб синхронізувати прогрес, код і чернетки розв’язків. Гостьові записи зберігаються в браузері до їх імпорту. Позначайте пройдені уроки кнопкою біля назви уроку.')}</p>
  <p>${L('Additional topics follow the syllabus of Jeffrey R. Chasnov’s','Додаткові теми дібрано за програмою курсу Джеффрі Р. Часнова')} <a class="under" target="_blank" rel="noopener" href="https://www.coursera.org/learn/numerical-methods-engineers">Numerical Methods for Engineers</a> (HKUST, Coursera). ${L('This course is independent.','Це незалежний курс.')}</p>`;
  $('#modal').showModal()
}
const linkLesson=(i,p='lesson')=>'#'+p+'/'+(i+1);
const book='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2Zm0 0v15"/></svg>';
const loupe='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><circle cx="10" cy="10" r="6.6"/><path d="M15 15l6 6"/></svg>';
let enlarged=read('size',false);
let railCollapsed=read('foldMenu',false);
let nightView=read('night',false),savedLessons=read('savedLessons',[]);

function courseNote(){
 return `<div class="wrap course-note"><div>${L('About the course','Про курс')}</div><div><p>${L('Compare two cases in each lesson, follow 40 algorithms, then test your reasoning with 90 problems. All experiments and editable JavaScript examples run offline.','У кожному уроці порівняй два випадки. Досліди 40 алгоритмів і перевір свої міркування на 90 задачах. Усі експерименти й приклади JavaScript працюють без інтернету.')}</p><button class="under about">${L('Prerequisites and course details','Підготовка та опис курсу')} ↗</button></div></div>`
}
function mini(i){
  const dots=(p)=>p.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" stroke="none" fill="currentColor"/>`).join('');
  const shapes=[
    '<path opacity=".6" stroke-dasharray="3 4" d="M4 55 94 5"/><path d="M4 58H21V45H39V31H58V23H74V8H94"/>'+dots([[21,45],[39,31],[58,23],[74,8]]),
    '<path d="M4 55C69 58 56 2 94 3"/><path d="M2 35H96M32 60 81 3" stroke-width="1.5"/>'+dots([[54,35],[65,22]]),
    '<path d="M8 6h-5v52h5M89 6h5v52h-5"/>'+dots(seq(12,k=>[19+19*(k%4),13+19*Math.floor(k/4)])),
    '<ellipse cx="49" cy="32" rx="43" ry="16" transform="rotate(-29 49 32)"/><path d="M3 57 95 7M35 6 63 58"/>'+dots([[49,32],[86,12]]),
    '<path d="M3 42C26-34 63 102 95 14"/>'+dots([[3,42],[20,18],[50,36],[78,42],[95,14]]),
    '<path d="M2 58Q17 0 48 8T94 58H2Z" fill="currentColor" fill-opacity=".08"/><path d="M16 27V58M32 11V58M48 8V58M64 15V58M80 31V58"/>',
    '<path d="M2 6Q80 10 94 55M2 6Q67 24 94 55M2 6Q48 47 94 55M2 6Q25 56 94 55"/>',
    seq(6,k=>`<path d="M5 ${21+7*k}Q26 ${-12+7*k} 49 ${17+7*k}T94 ${15+7*k}"/>`).join('')
    ,'<ellipse cx="49" cy="32" rx="45" ry="17" transform="rotate(-27 49 32)" fill="currentColor" fill-opacity=".08"/><path d="M9 52 89 12M37 8 61 56" stroke-dasharray="3 4"/>'+dots([[49,32],[9,52],[89,12]]),
    seq(4,j=>'<ellipse transform="rotate(-22 49 32)" cx="49" cy="32" rx="'+(44-10*j)+'" ry="'+(24-5.5*j)+'" opacity="'+(.4+.17*j)+'"/>').join('')+'<path d="M9 4 26 42 28 17 40 36 42 26 49 32"/>'+dots([[49,32],[9,4]])
  ];
  return `<svg class="mini" width="100" height="64" viewBox="0 0 98 64" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${shapes[i]}</svg>`
}
const arrowRight='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
function searchBox(){
  const what=L('Search by method or topic','Пошук за методом або темою');
  return `<label class="finder"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input id="lookup" type="search" aria-label="${what}" placeholder="${what}" autocomplete="off"><kbd>/</kbd></label>`
}
const aliases=['binary64 epsilon machine precision точність','condition number sensitivity похибка','MATLAB chaos біфуркація','interval halving бісекція','fractals Newton Raphson Ньютон','secant хорди січні','gauss elimination гаус','LU permutation','jacobi seidel сор релаксація','spectral eigenvectors спектр','jacobian якобіан','Lorenz equilibria Лоренц','Chebyshev Runge Чебишов','spline сплайн','least squares regression МНК регресія','Richardson Taylor Річардсон Тейлор','Simpson trapezoidal midpoint Сімпсон трапеції','Legendre Bessel Simpson Гаус Бессель','forward backward явний Ейлер','RK4 RK2 адаптивний','Kepler Verlet energy Верле Кеплер','крайова задача boundary value BVP','laplace PDE harmonic гармонічна','Crank Nicolson heat теплота FTCS','Gram Schmidt Householder ортогональний Хаусхолдер','SVD low rank singular values стиснення','CG Krylov SPD квадратична Крилов','golden ratio мінімум','learning rate descent gradient градієнт','Monte Carlo integration variance random випадкові'];
const simplify=s=>s.toLowerCase().normalize('NFC').replace(/[^a-z0-9а-яїієґα-ω]+/gui,' ').trim();
const furtherIndex=moreTheory.map(row=>simplify([0,1,3,5].flatMap(j=>row[j]).join(' ')));
function matches(i,query,includeTheory=true){
 const a=simplify([...titles[i],...modules[Math.floor(i/3)],...argumentsByTopic[i][0],...contrasts[i].question,...procedures.filter(p=>p.i===i).flatMap(p=>p.name),aliases[i],cases[i][0][0],cases[i][1][0]].join(' '));
 const b=simplify([notes[i][0][1],notes[i][1][1],labs[i][0],labs[i][1]].join(' '));
 return query.split(' ').every(word=>a.includes(word)||(word.length>=4&&b.includes(word)||includeTheory&&word.length>=3&&furtherIndex[i].includes(word)))
}
function bindSearch(){
 const input=$('#lookup'),all=[...document.querySelectorAll('[data-topic]')],groups=[...document.querySelectorAll('[data-group]')];
 function update(){
   const q=simplify(input.value);let found=0;
   for(const row of all){row.hidden=!!q&&!matches(+row.dataset.topic,q)&&!q.split(' ').every(w=>simplify(fieldCases[+row.dataset.topic][0].join(' ')).includes(w));if(!row.hidden)found++}
   for(const g of groups)g.hidden=!g.querySelector('[data-topic]:not([hidden])');
   $('#empty').hidden=found>0||!q;
   $('#found').textContent=q?L('Matches','Збіги')+' · '+found:''
 }
 input.oninput=update;
 input.onkeydown=e=>{if(e.key==='Enter'){const row=all.find(x=>!x.hidden);if(row){e.preventDefault();const link=row.matches('a')?row:row.querySelector('a');link.click()}}};
 $('#resetsearch').onclick=()=>{input.value='';update();input.focus()};
 const jump=e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)&&!$('#modal').open){
    e.preventDefault();input.focus();input.select();input.scrollIntoView({block:'center'})
  }
 };
 document.addEventListener('keydown',jump);
 return ()=>document.removeEventListener('keydown',jump)
}
function searchStatus(){
 return `<div id="found" role="status"></div><div hidden id="empty">${L('No matching topics.','За запитом нічого не знайдено.')} <button class="under" id="resetsearch">${L('Clear search','Очистити пошук')}</button></div>`
}
function lessonList(i,staticMode=false){
  const m=modules[i],complete=done.filter(x=>Math.floor(x/3)===i).length;
  return `<section class="module" data-group="${i}" id="unit-${lang}-${i}">
    <div class="figuremark">${mini(i)}</div><div class="subject"><div class="kicker">${L('Module','Модуль')} ${pad(i+1)}${complete>0&&!staticMode?' · '+complete+'/3 ✓':''}</div><h3>${m[lang]}</h3></div>
    <div class="lessons">${[i*3,i*3+1,i*3+2].map(j=>`<a class="entry" data-topic="${j}" href="${staticMode?'#read-'+lang+'-'+j:linkLesson(j)}"><span class="num">${i+1}.${j%3+1}</span><span>${titles[j][lang]}</span>${done.includes(j)&&!staticMode?'<span class="tick filled">'+icon('check')+'</span>':'<span class="entry-icon">'+arrowRight+'</span>'}</a>`).join('')}</div></section>`
}
function figCaption(){
 return `<div class="fig-line"><span class="figNo">${L('Fig.','Рис.')} 01</span><i>z = f(x, y)</i><span class="spectrum" aria-hidden="true">−<b></b>+</span><button type="button" class="exit22" aria-label="${L('Close 3D model','Закрити 3D-модель')}">${icon('close')}</button></div>`
}
function home(){
  return `${intro()}
  <div class="surface" aria-label="${L('Interactive surface','Інтерактивна поверхня')}">${figCaption()}
   <canvas tabindex="0" aria-label="${L('Wave surface. Drag or use arrow keys to rotate.','Поверхня. Для обертання перетягніть її або натискайте клавіші зі стрілками.')}"></canvas>
   <div class="tools">
    <select name="surface" aria-label="${L('Surface','Поверхня')}"><option value="0">${L('Wave','Хвиля')}</option><option value="1">${L('Saddle','Сідло')}</option><option value="2">${L('Ripple','Брижі')}</option></select>
    <span class="drag">${icon('orbit')}${L('Drag to rotate','Тягніть для обертання')}</span>
    <button class="circle" data-play></button><button class="circle" data-expand></button>
   </div>
   <div class="parameters"><label><span>${L('Grid density','Щільність сітки')} <span aria-hidden="true" data-mesh22>50</span></span><input type="range" name="mesh" min="10" max="96" value="50"></label><label><span>${L('Amplitude','Амплітуда')} <span aria-hidden="true" data-amp22>1.00</span></span><input type="range" name="height" min=".1" max="1.4" step=".05" value="1"></label><button class="under" data-reset>${L('Reset','Скинути')}</button></div>
  </div>`
}

// Individual lesson and reference routes. Only the selected part mounts its controls.
const lessonParts12=[
 ['overview','Intuition','Інтуїція','home'],
 ['theory','Textbook','Підручник','lesson'],
 ['further','Further theory','Поглиблена теорія','lessons'],
 ['algorithm','Algorithm','Алгоритм','steps'],
 ['proof','Visual proof','Доведення','layers'],
 ['example','Worked example','Приклад','formulas'],
 ['casework','Case study','Кейс','cases'],
 ['experiment','Experiment','Експеримент','lab'],
 ['program','Code','Код','code'],
 ['questions','Problems','Задачі','practice'],
 ['studio','Workshop','Майстерня','explore']
];
const label12=row=>row[lang+1];
const parts12=page=>page==='lab'?lessonParts12.slice(7,9):lessonParts12;
const unitLink12=(i,id,page='lesson')=>linkLesson(i,page)+'/'+id;
let here12='overview';
function restorePart12(i,page,id){
 const parts=parts12(page),saved=read('part12.'+page+'.'+i,null);
 if(id&&id.startsWith('questions-'))id='questions';
 return parts.find(k=>k[0]===id)?.[0]||parts.find(k=>k[0]===saved)?.[0]||parts[0][0]
}
function rail12(page){
 const names=parts12(page);
 return `<div role="navigation" class="parts12" aria-label="${L('Lesson sections','Розділи уроку')}"><div>${L('Lesson','Урок')} ${pad(active+1)} · ${L('Contents','Зміст')}</div>
 ${names.map(([id,en,uk,key],n)=>`<a href="${unitLink12(active,id,page)}" class="nm-section" ${here12===id?'aria-current="step"':''}>${nmGlyph(key)}<span>${L(en,uk)}</span><small>${pad(n+1)}</small></a>`).join('')}</div>`
}
function pickTopic12(i,page,id=''){
 const prefix=page==='formulas'?L('Formula','Формула'):L('Lesson','Урок');
 const url=n=>linkLesson(n,page)+(id?'/'+id:'');
 return `<label class="pick12"><span>${prefix} ${pad(i+1)}</span><strong class="topicTitle12" role="heading" aria-level="1">${esc(titles[i][lang])}</strong><select id="choose" aria-label="${L('Choose a topic','Виберіть тему')}">${modules.map((m,k)=>`<optgroup label="${pad(k+1)} · ${esc(m[lang])}">${[0,1,2].map(j=>{const n=3*k+j;return `<option value="${url(n)}" ${n===i?'selected':''}>${esc(titles[n][lang])}</option>`}).join('')}</optgroup>`).join('')}</select>${nmGlyph('angle')}</label>`
}
function stepLink12(i,page,index,direction){
 const list=parts12(page),part=list[index+direction];
 if(page==='lesson'&&list[index][0]==='further'){
  if(route()[3]==='3'&&direction===-1)return [unitLink12(i,'further')+'/2',L('From graph to formula','Від графіка до формули')];
  if(route()[3]==='2'&&direction===1)return [unitLink12(i,'further')+'/3',L('Analysis & limits','Аналіз і межі')];
  if(route()[3]==='2'&&direction===-1)return [unitLink12(i,'further'),L('Foundations','Теорія методу')];
  if(!['2','3'].includes(route()[3])&&direction===1)return [unitLink12(i,'further')+'/2',L('From graph to formula','Від графіка до формули')]
 }
 if(page==='lesson'&&direction<0&&part?.[0]==='further')return [unitLink12(i,'further')+'/3',L('Analysis & limits','Аналіз і межі')];
 if(page==='lesson'&&list[index][0]==='theory'){
  const nextPage=bookAt13(i)+direction;
  if(nextPage>0&&nextPage<=6)return [bookLink13(i,nextPage),bookTitles13()[nextPage-1]];
 }
 if(page==='lesson'&&part?.[0]==='theory')return [bookLink13(i,direction>0?1:6),label12(part)];
 if(part)return [unitLink12(i,part[0],page),label12(part)];
 const next=i+direction;
 if(next<0||next>=30)return ['#syllabus/'+(1+Math.floor(i/3)),L('Study plan','До плану')];
 return [unitLink12(next,direction===1?list[0][0]:list.at(-1)[0],page),L('Lesson','Урок')+' '+pad(next+1)]
}
function lessonBar12(i,page){
 const parts=parts12(page),index=parts.findIndex(v=>v[0]===here12);
 const [prev,pname]=stepLink12(i,page,index,-1),[next,nname]=stepLink12(i,page,index,1);
 const previous=L('Back','Назад'),after=index===parts.length-1?nname:L('Next','Далі');
 const link=(to,name,word,side)=>`<a href="${to}" class="${side}12" title="${name}" aria-label="${word+' · '+name}">${side==='prev'?arrowRight:''}<span>${word}</span>${side==='next'?arrowRight:''}</a>`;
 return `<div role="navigation" class="pager12" aria-label="${L('Navigate this lesson','Навігація уроком')}">
 <div class="stepsTop12">${link(prev,pname,previous,'prev')}
 <label class="choosePart12"><span>${pad(index+1)} / ${pad(parts.length)}</span><select id="section-picker" aria-label="${L('Lesson section','Розділ уроку')}">${parts.map(([id,en,uk],j)=>`<option value="${unitLink12(i,id,page)}" ${j===index?'selected':''}>${j===index&&id==='studio'?label12(tool18()):L(en,uk)}</option>`).join('')}</select>${nmGlyph('angle')}</label>
 ${link(next,nname,after,'next')}</div>
 ${lessonTools20(i,here12)}
 <div class="track12">${parts.map((part,j)=>`<a href="${unitLink12(i,part[0],page)}" aria-label="${pad(j+1)} · ${label12(part)}" title="${pad(j+1)} · ${label12(part)}" ${j===index?'aria-current="step"':''} class="${j<index?'past12':''}"></a>`).join('')}</div>
 </div>
`
}
function subNav12(key,names,chosen,aria){
 return `<div class="subnav12" data-tabs12="${key}" role="group" aria-label="${aria}">${names.map((name,j)=>`<button type="button" data-tab12="${j}" aria-pressed="${j===chosen}">${name}</button>`).join('')}</div>`
}
function wireTabs12(i){
 for(const box of document.querySelectorAll('[data-tabs12]')){
  const key=box.dataset.tabs12;
  const tabs=box.querySelectorAll('[data-tab12]'),frames=document.querySelectorAll('[data-view12="'+key+'"]');
  tabs.forEach((button,j)=>button.onclick=()=>{
   frames.forEach((el,k)=>el.hidden=k!==j);
   tabs.forEach((el,k)=>el.setAttribute('aria-pressed',j===k));
   save(key+'.'+i,j);
   if(key==='tasks12'&&route()[0]==='lesson'&&route()[2]==='questions'){
    const sub=['/solo','/apply','','/steps'][j];
    try{history.replaceState(null,'',link16(i,'questions'+sub));rememberSpot22(i)}catch{}
   }
  })
 }
}
function wireSteps12(i){
 for(const procedure of document.querySelectorAll('[data-procedure]')){
  const n=procedure.dataset.procedure,rows=Array.from(procedure.querySelectorAll('.instruction'));
  const strip=procedure.querySelector('.stepdeck12'),buttons=Array.from(strip.querySelectorAll('button[data-slide12]'));
  const back=strip.querySelector('[data-prev12]'),next=strip.querySelector('[data-next12]'),key='step12.'+i+'.'+n;
  let at=0;
  function move(to){
   at=Math.max(0,Math.min(rows.length-1,to));
   rows.forEach((el,k)=>el.hidden=k!==at);
   buttons.forEach((el,k)=>{
    el.setAttribute('aria-pressed',k===at);
    el.classList.toggle('done12',rows[k].querySelector('input').checked)
   });
   back.disabled=!at;next.disabled=at===rows.length-1;
   save(key,at)
  }
  back.onclick=()=>move(at-1);next.onclick=()=>move(at+1);
  buttons.forEach((b,k)=>b.onclick=()=>move(k));
  procedure.addEventListener('change',()=>move(at));
  procedure.querySelector('[data-clear]').addEventListener('click',()=>move(0));
  move(read(key,0))
 }
}
function stepDeck12(steps){
 const label=L('Step','Крок');
 return `<div class="stepdeck12" role="group" aria-label="${L('Algorithm steps','Кроки алгоритму')}">
 <button type="button" data-prev12 aria-label="${L('Previous step','Попередній крок')}">${nmGlyph('angle')}</button>
 ${steps.map((s,k)=>`<button type="button" data-slide12="${k}" aria-label="${label} ${k+1}">${k+1}</button>`).join('')}
 <button type="button" data-next12 aria-label="${L('Next step','Наступний крок')}">${nmGlyph('angle')}</button></div>`
}
function questions12(i){
 const a=lessonText(i),choices=[L('1 · Calculate','1 · Обчислити'),L('2 · Apply','2 · Застосувати'),L('3 · Prove','3 · Обґрунтувати'),L('Step practice','За кроками')];
 const which=route()[3],at=which==='steps'?3:which==='solo'?0:which==='apply'?1:Math.min(3,read('tasks12.'+i,0));
 const sets=[exerciseBox(i,a[5],a[6],a[7]),application(i),`<p>${a[8]}</p>${scratch25(i)}${detailedSolution(i,2)}`,practice16(i)];
 return `<section class="part questions" id="questions-${i}"><h2>${L('Problems','Задачі')}</h2>
 ${subNav12('tasks12',choices,at,L('Problem type','Тип задачі'))}
 ${sets.map((s,k)=>`<div data-view12="tasks12" ${at!==k?'hidden':''}>${s}</div>`).join('')}</section>`
}
function partContent12(i,id){
 const a=lessonText(i);
 switch(id){
  case 'studio':return studio18(i);
  case 'overview':return lessonOpening(i)+`<div class="bridges16"><a href="${link16(i,'further/2')}">${nmGlyph('lab')}${L('Explore the derivation','Вивести формулу')} →</a><a href="${link16(i,'questions/steps')}">${L('Practice step by step','Практика за кроками')} →</a></div>`;
  case 'theory':return `<section id="theory" class="part">${bookSection13(i,`<h2>${L('Theory','Теорія')}</h2><p class="theory-lead">${a[0]}</p><p>${a[1]}</p>${displayEquation(i,true)}<p>${a[3]}</p>${correction(i)}`)}</section>`;
  case 'further':return `<section id="further" class="part"><h2>${L('Further theory','Поглиблена теорія')}</h2>${explainer14(i)}</section>`;
  case 'proof':return blackboard(i);
  case 'algorithm':return algorithmPanel(i);
  case 'example':{
   const [name,...lines]=a[4].split('|');
   return `<section id="example" class="part"><h2>${L('Worked example','Приклад розв’язання')}</h2><h3>${name}</h3><ol>${lines.map(t=>`<li>${t}</li>`).join('')}</ol></section>`
  }
  case 'casework':return fieldPanel(i);
  case 'program':return codePane(i);
  case 'experiment':return experiment(i);
  case 'questions':return questions12(i);
 }
}
function mountPart12(i,id){
 setupLesson(i);wireTabs12(i);
 switch(id){
  case 'theory':case 'further':case 'example':{
   const terms=mountTerms15(i,id),studio=id==='further'&&route()[3]==='2'?bindStudio16(i):()=>{};
   dispose=()=>{studio();terms()};break
  }
  case 'studio':dispose=mount18(i);break;
  case 'overview':bindOpening();break;
  case 'algorithm':wireAlgorithm(i);wireSteps12(i);break;
  case 'proof':dispose=runBoard(i);break;
  case 'casework':wireField(i);break;
  case 'experiment':dispose=attachPlot(i);break;
  case 'program':dispose=attachEditor(i);break;
  case 'questions':wireProblems();wireChecks16(i);break
 }
}
function syncDone12(i){
 const b=$('#complete'),ok=done.includes(i);
 const text=ok?L('Completed','Завершено'):L('Mark complete','Завершити урок');
 b.setAttribute('aria-pressed',ok);label(b,text);
 b.innerHTML=nmGlyph('done')+'<span>'+text+'</span>';
 b.onclick=()=>{
   done=done.includes(i)?done.filter(n=>n!==i):done.concat(i);
   save('done',done);syncDone12(i);syncHubProgress();
   $('.foot span').textContent=done.length+' / 30 '+L('lessons complete','уроків пройдено')
 }
}
function renderStudy(page){
 const i=active,lab=page==='lab',id=here12,parts=parts12(page);
 const index=parts.findIndex(item=>item[0]===id);
 const [url,next]=stepLink12(i,page,index,1);
 const toPlan='#syllabus/'+(Math.floor(i/3)+1);
 const plan=L('Study plan','Навчальний план');
 const cross=lab?`<a href="${unitLink12(i,id)}">${nmGlyph('lesson')}${L('Read lesson','До уроку')}</a>`:`<a href="${toPlan}">${nmGlyph('syllabus')}${plan}</a>`;
 const body=partContent12(i,id);
 $('main').innerHTML=`<div class="wrap study lesson-room book12">
 <div class="title12">${pickTopic12(i,page,id==='studio'?'studio/'+tool18()[0]:'')}${topicPin(i)}${lab?'':'<button id="complete" class="mark12" type="button"></button>'}</div>
 ${lessonBar12(i,page)}
 <div class="reading" data-current12="${id}" role="region" aria-label="${label12(parts[index])}">${id==='overview'?body:`<article>${body}</article>`}</div>
 ${bar18(i,id)}
 <div class="foot12">${cross}<a href="${url}">${index<parts.length-1?L('Next','Далі')+' · ':''}${next} ${arrowRight}</a></div>
 </div>`;
 document.title=titles[i][lang]+' · '+(id==='theory'?bookTitles13()[bookAt13(i)-1]:label12(parts[index]))+' · Numerics';
 $('#choose').onchange=e=>location.hash=e.target.value;
 $('#tools18').onclick=()=>directory22(i,id);
 $('#section-picker').onchange=e=>location.hash=e.target.value;
 if(!lab)syncDone12(i);
 mountPart12(i,id);
 mountLesson23(i,id);
 if(id==='studio')save('workshop19.'+i,location.hash);
 save('part12.'+page+'.'+i,id);save('last',i);rememberSpot22(i);
 save('lastView12',{i,page,id,detail:id==='further'&&route()[3]==='2',chapter:id==='further'&&route()[3]==='3'});save('module12',Math.floor(i/3));
}
function resume12(i){
 const exact=spot22(i,read('spot22.'+i,''));if(exact)return exact;
 const item=read('lastView12',null);
 if(item?.i===i&&item.page==='lesson'&&item.id==='studio'&&savedTool19(i))return savedTool19(i);
 return item?.i===i&&item.page==='lab'?unitLink12(i,restorePart12(i,'lab',item.id),'lab'):unitLink12(i,restorePart12(i,'lesson'))+(item?.i===i&&item.chapter?'/3':item?.i===i&&item.detail?'/2':'')
}
function singleTopic12(i,page,content){
 const prev=i>0?linkLesson(i-1,page):'#syllabus',next=i<29?linkLesson(i+1,page):'#syllabus';
 const left=L('Previous topic','Попередня тема'),right=L('Next topic','Наступна тема');
 const go=`<a href="${linkLesson(i)}">${nmGlyph('lesson')} ${L('Read lesson','До уроку')}</a>`;
 const resources=page==='formulas'?`<button id="lookup12">${loupe} ${L('Find a topic','Знайти тему')}</button>`:`<span id="score">${score()}</span>`;
 return `<div class="wrap study lesson-room library12"><div class="libraryLinks12">${resources}${go}</div>
 <div class="topic12"><a href="${prev}" aria-label="${left}" title="${left}">${nmGlyph('angle')}</a>${pickTopic12(i,page)}<a href="${next}" aria-label="${right}" title="${right}">${nmGlyph('angle')}</a></div>
 <div class="reading"><article>${content}</article></div>
 <div class="foot12"><a href="${caseLink(i)}">${nmGlyph('cases')} ${L('Case study','Кейс')}</a><a href="${next}">${i<29?right:L('Study plan','Навчальний план')}${arrowRight}</a></div></div>`
}
function library12(page){
 const i=active,practice=page==='practice';
 const content=practice?questions12(i):`<section class="part panelFormula12"><h2>${L('Formulas','Формули')}</h2>
 <p class="theory-lead">${prose(notes[i][lang][0])}</p>${displayEquation(i,true)}
 <div class="shortcuts11">${[['algorithm','steps',L('Algorithm','Алгоритм')],['proof','layers',L('Proof','Доведення')],['further','lessons',L('Further theory','Поглиблена теорія')]].map(([id,key,s])=>`<a href="${unitLink12(i,id)}">${nmGlyph(key)} ${s}</a>`).join('')}</div>
 <details class="formcase11"><summary>${nmGlyph('cases')} ${esc(fieldCases[i][0][lang])} ${nmGlyph('angle')}</summary>${mathBlock(fieldCases[i][8])}<a href="${caseLink(i)}">${L('Solve the case','Розв’язати кейс')} ${arrowRight}</a></details></section>`;
 $('main').innerHTML=singleTopic12(i,page,content);
 $('#choose').onchange=e=>location.hash=e.target.value;
 if(practice){wireTabs12(i);wireProblems();wireChecks16(i)}else $('#lookup12').onclick=()=>quickSearch('formulas');
 save(page+'.topic12',i);setupLesson(i);
 document.title=titles[i][lang]+' · '+L(practice?'Problems':'Formulas',practice?'Задачі':'Формули')+' · Numerics'
}


let planModule12=-1,planQ12='';
function planPick12(mode,q){
 const tokens=simplify(q);
 const byIndex=/^\d+$/.test(tokens);
 return titles.map((_,i)=>i).filter(i=>{
   if(mode==='saved'&&!savedLessons.includes(i)||mode==='done'&&!done.includes(i)||mode==='todo'&&done.includes(i))return false;
   return !tokens||(byIndex?i+1===+tokens:matches(i,tokens)||tokens.split(' ').every(w=>simplify(fieldCases[i][0].join(' ')).includes(w)))
 })
}
function moduleBlock12(m,ids){
 const all=ids.filter(i=>Math.floor(i/3)===m);
 if(!all.length)return '';
 return `<section class="moduleView12" data-module12="${m}">
 <div class="moduleTop12"><div class="plan-icon">${mini(m)}</div><div><small>${L('Module','Модуль')} ${pad(m+1)} / 10</small><h2>${esc(modules[m][lang])}</h2></div></div>
 ${all.map(i=>`<div class="line12" data-topic="${i}"><a class="item12" href="${unitLink12(i,restorePart12(i,'lesson'))}"><span class="lineId12 ${done.includes(i)?'passed12':''}">${done.includes(i)?nmGlyph('done'):pad(i+1)}</span><strong>${esc(titles[i][lang])}</strong>${nmGlyph('angle')}</a>${topicPin(i)}
 <div class="lineTools12">${[[unitLink12(i,'theory'),'lesson',L('Textbook','Підручник')],[unitLink12(i,'algorithm'),'steps',L('Algorithm','Алгоритм')],[caseLink(i),'cases',L('Case','Кейс')],[unitLink12(i,'experiment','lab'),'lab',L('Lab','Лабораторія')]].map(([link,key,text])=>`<a href="${link}">${nmGlyph(key)}${text}</a>`).join('')}</div></div>`).join('')}</section>`
}
function planBody12(){
 const ids=planPick12(planFilter,planQ12),available=[...new Set(ids.map(i=>Math.floor(i/3)))];
 const m=available.includes(planModule12)?planModule12:available[0];
 if(!ids.length)return `<div class="noHits12"><p>${planFilter==='saved'&&!savedLessons.length?L('Use the bookmark beside a lesson to save it here.','Щоб зберегти урок, натисніть закладку біля його назви.'):L('No matching lessons.','За цим запитом немає уроків.')}</p><button id="all12">${L('Show all lessons','Показати всі уроки')}</button></div>`;
 return `<div class="map12"><div class="list12" role="group" aria-label="${L('Choose a module','Виберіть модуль')}">
 ${available.map(k=>`<button data-module-choice="${k}" aria-pressed="${k===m}"><b>${pad(k+1)}</b><span>${esc(modules[k][lang])}</span>${nmGlyph('angle')}</button>`).join('')}</div>
 <label class="moduleChoice12">${L('Module','Модуль')}<select id="which12">${available.map(k=>`<option value="${k}" ${k===m?'selected':''}>${pad(k+1)} · ${esc(modules[k][lang])}</option>`).join('')}</select></label>
 ${moduleBlock12(m,ids)}</div>`
}
function plan12(){
 const filters=[['all',L('All','Усі')],['todo',L('Remaining','Залишилося')],['done',L('Completed','Завершені')],['saved',L('Saved','Збережені')]];
 const title=planFilter==='saved'?L('Saved lessons','Збережені уроки'):L('Study plan','Навчальний план');
 return `<section class="hub-sheet learn-syllabus plan12" id="syllabus">
 <div class="plan-heading" id="dashboardPlan"><h2>${title}</h2>${searchBox()}</div>
 <div class="plan-tabs"><div role="group" aria-label="${L('Filter lessons','Фільтр уроків')}">${filters.map(([k,t])=>`<button data-plan="${k}" aria-pressed="${k===planFilter}">${t}${k==='saved'?` <span data-saved-size>${savedLessons.length}</span>`:''}</button>`).join('')}</div>
 <span id="found" role="status"></span></div><div id="result12">${planBody12()}</div></section>`
}
function mountPlan12(page,num,keep){
 const last=Math.floor(Math.max(0,nextTopic())/3);
 if(!keep){
  planModule12=num?Math.max(0,Math.min(9,parseInt(num,10)-1||0)):read('module12',last);
  planFilter=page==='saved'?'saved':'all';planQ12=''
 }
 $('main').innerHTML=plan12();
 const input=$('#lookup'),results=$('#result12'),tabs=document.querySelectorAll('[data-plan]');
 const choose=k=>{
  planModule12=k;save('module12',k);
  try{history.replaceState(null,'',`#${planFilter==='saved'?'saved':'syllabus'}/${k+1}`)}catch{}
  refresh();
 };
 function refresh(replace=true){
  if(replace){results.innerHTML=planBody12();bindTopicPins()}
  tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.plan===planFilter));
  const count=planPick12(planFilter,planQ12).length;
  $('#found').textContent=count+' / 30';
  document.querySelectorAll('[data-module-choice]').forEach(b=>b.onclick=()=>{choose(+b.dataset.moduleChoice);$('[data-module-choice][aria-pressed="true"]')?.focus({preventScroll:true})});
  document.querySelectorAll('#which12').forEach(b=>b.onchange=()=>choose(+b.value));
  document.querySelectorAll('#all12').forEach(b=>b.onclick=()=>{if(planFilter==='saved'){location.hash='#syllabus';return}input.value=planQ12='';planFilter='all';refresh()});
 }
 tabs.forEach(b=>b.onclick=()=>{
  const key=b.dataset.plan;
  if(key==='saved'&&planFilter!=='saved'){location.hash='#saved';return}
  if(planFilter==='saved'&&key!=='saved'){
   try{history.replaceState(null,'','#syllabus')}catch{}
   header('syllabus');
   $('#dashboardPlan h2').textContent=L('Study plan','Навчальний план')
  }
  planFilter=key;refresh()
 });
 input.value=planQ12;
 input.oninput=()=>{planQ12=input.value;refresh()};
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('.line12 .item12')?.click()}};
 const find=e=>{if(e.key==='/'&&!$('dialog[open]')&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();input.focus();input.select()}};
 document.addEventListener('keydown',find);dispose=()=>document.removeEventListener('keydown',find);
 refresh(false)
}
function render(keep=false){
 dispose();dispose=()=>{};
 const [area,num,id]=route(),page=['lesson','lab','practice','formulas','syllabus','saved','explore','cases'].includes(area)?area:'home';
 const common=page==='lesson'||page==='lab';
 active=Math.min(29,Math.max(0,parseInt(num,10)-1||0));
 if(!num&&page==='cases')active=nextCase();
 if(!num&&(page==='formulas'||page==='practice'))active=read(page+'.topic12',Math.max(0,nextTopic()));
 if(common)here12=restorePart12(active,page,id);
 // A bare lesson link resumes once. Give the history entry its own section so Back works.
 if((common&&!id)||(!num&&['practice','formulas','cases'].includes(page))){
   try{history.replaceState(null,'',common?unitLink12(active,here12,page):linkLesson(active,page))}catch{}
 }
 if(page==='lesson'&&here12==='studio'&&!route()[3]){
   try{history.replaceState(null,'',savedTool19(active)||url18(active))}catch{}
 }
 if(page==='lesson'&&here12==='theory')bookSave13(active);
 header(page);
 if(common)renderStudy(page);
 else if(page==='cases'){$('main').innerHTML=casePage(active);wireField(active);wireTabs12(active)}
 else if(page==='formulas'||page==='practice')library12(page);
 else if(page==='syllabus'||page==='saved')mountPlan12(page,num,keep);
 else if(page==='explore'){$('main').innerHTML=showcase();bindShowcase()}
 else{
   $('main').innerHTML=home();
   dispose=mountSurface($('.surface'));wireProgress11();
   $('#showSurface').onclick=()=>{$('.surface [data-expand]').click();$('.surface canvas').focus()}
 }
 bindTopicPins();bindRoom16(common);account24.paint();
 if(!keep){
   const main=$('main');main.setAttribute('tabindex','-1');
   if(area)main.focus?.({preventScroll:true});
   scrollTo(0,0)
 }
}


document.addEventListener('click',e=>{
  if(!e.composedPath().includes($('.nm-dock'))||e.target.closest('.about,a'))hideMenu();
  const line=e.target.closest('.engraved');if(line){inspectMath(line);return}
  if(e.target.closest('.about'))info();
  const a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash){e.preventDefault();render()}
});
document.addEventListener('keydown',ev=>{
 if(!ev.defaultPrevented&&ev.key==='/'&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&!['TEXTAREA','INPUT','SELECT'].includes(ev.target.tagName)&&!ev.target.isContentEditable&&!$('dialog[open]')&&!$('.surface.full')&&!$('#lookup')){
  ev.preventDefault();quickSearch();return
 }
 if(!ev.defaultPrevented&&!ev.metaKey&&!ev.altKey&&!ev.ctrlKey&&!ev.shiftKey&&['ArrowRight','ArrowLeft'].includes(ev.key)&&!['SELECT','TEXTAREA','INPUT','BUTTON','A','SUMMARY'].includes(ev.target.tagName)&&!ev.target.isContentEditable&&!$('dialog[open]')&&!$('.nm-dock.is-open')&&!window.getSelection()?.toString()){
   const link=$(ev.key==='ArrowLeft'?'.pager12 .prev12':'.pager12 .next12');
   if(link){ev.preventDefault();link.click();return}
 }
 if(ev.key==='Escape'&&reading16&&$('#read16')&&!document.querySelector('dialog[open]')&&!ev.defaultPrevented)$('#read16').click();if(ev.key==='Escape')hideMenu(true);if((ev.metaKey||ev.ctrlKey)&&ev.key.toLowerCase()==='k'&&!$('dialog[open]')&&!$('.surface.full')&&!['TEXTAREA','INPUT'].includes(ev.target.tagName)){ev.preventDefault();quickSearch()}});
window.addEventListener('hashchange',()=>render());try{history.scrollRestoration='manual'}catch{}
render();account24.start();

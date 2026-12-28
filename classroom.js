// Shared chapter controls. Hash links carry an explicit parameter and, for
// the power method, the iteration and starting angle. Reading never changes
// the saved settings of a free experiment.
const link16=(i,page)=>'#lesson/'+(i+1)+'/'+page;
const int16=(x,a,b,d)=>Number.isFinite(+x)?Math.max(a,Math.min(b,Math.round(+x))):d;
function location16(i){
 const r=route(),isLab=r[2]==='experiment'&&r[3]==='from',isGuide=r[2]==='further'&&r[3]==='2';
 const v=isLab||isGuide?snap16(i,parseFloat(r[4])):walks16[i].v;
 return {v,k:int16(r[5],0,100,i===9&&isGuide?3:7),angle:int16(r[6],-90,90,45),step:int16(r[7],0,2,0),isLab}
}
function linkLab16(i,s,back=false){
 return link16(i,(back?'further/2/':'experiment/from/')+[s.v,s.k,s.angle,s.step].join('/'))
}
function math16(tex){
 const colors={A:'#1652BD',B:'#AA4600',C:'#067050'};
 const colored=tex.replace(/\\([ABC])\{/g,(_,k)=>'\\textcolor{'+colors[k]+'}{');
 return katex.renderToString(colored,{displayMode:true,throwOnError:true,output:'htmlAndMathml',trust:false})
}
function studyNav16(i,old){
 const pane=int16(route()[3],1,3,1),q=analysis16[i],w=walks16[i];
 const nav=`<div role="navigation" class="sub14 studyTabs16" aria-label="${L('Theory sections','Підрозділи теорії')}">${[L('Foundations','Теорія методу'),L('From graph to formula','Від графіка до формули'),L('Analysis & limits','Аналіз і межі')].map((t,n)=>`<a ${n+1===pane?'aria-current="page"':''} href="${link16(i,'further'+(n?'/'+(n+1):''))}">${t}</a>`).join('')}</div>`;
 if(pane===1)return nav+advancedTheory(i,true);
 if(pane===3)return nav+`<div class="notes16"><div class="cost16"><strong>${esc(q.cost)}</strong><span>${L('Computational cost','Обчислювальні витрати')}</span></div>
 ${[L('When the method works','Коли метод працює'),L('Counterexample or limitation','Контрприклад або обмеження'),L('In practice','На практиці')].map((t,j)=>`<section><h3>${t}</h3><p>${prose(esc([q.rate,q.trap,q.use][j][lang]))}</p></section>`).join('')}
 <a class="jump14" href="${link16(i,'casework')}">${esc(fieldCases[i][0][lang])} →</a></div>`;
 const s=location16(i),labels=[L('Set up','Умова'),L('Transform','Перехід'),L('Conclude','Висновок')];
 return nav+`<div class="studio16" id="studio16">
 <div class="work16"><h3>${esc(w.question[lang])}</h3>
 <div class="stageTabs16" role="group" aria-label="${L('Derivation steps','Кроки виведення')}">${w.steps.map((t,n)=>`<button data-step16="${n}" aria-pressed="${n===s.step}"><b>${n+1}</b>${labels[n]}</button>`).join('')}</div>
 ${w.steps.map((t,n)=>`<section class="der16" data-der16="${n}" ${n!==s.step?'hidden':''}>
 <div class="eq16"><button data-eq16="${n}" aria-label="${L('Enlarge equation','Збільшити рівняння')} ${n+1}">${icon('expand')}</button><div>${math16(t.tex)}</div></div>
 <p>${prose(esc(t.hint[lang]))}</p>
 <details class="value16"><summary>${L('Check','Звірити')} ${esc(t.key)}</summary>${esc(t.key)} = ${val16(t.value)}</details></section>`).join('')}
 <div class="move16"><button data-back16 aria-label="${L('Previous step','Попередній крок')}">←</button>
 <button class="forward16" data-forward16>${L('Next step','Наступний крок')} →</button>
 <a data-test16 hidden href="${link16(i,'questions/steps')}">${L('Try it yourself','Розв’язати самостійно')} →</a></div>
 </div>
 <div class="homeFig16"><div class="canvas16">
 <div class="cap16"><b>${L('Figure','Рисунок')} ${pad(i+1)} · <span data-index16></span></b>
 <div><button data-sweep16 title="${L('Play','Відтворити')}">${icon('play')}</button><button data-restore16 title="${L('Reset to the problem','Відновити умову')}">${icon('rotate')}</button><button data-expand16 title="${L('Full screen','На весь екран')}">${icon('expand')}</button></div></div>
 <div class="drawing16" role="group" aria-label="${L('Drag to change the parameter','Перетягніть для зміни параметра')}"></div><div class="readouts16"></div>
 <div class="sliders16">${control16('v',labs[i][2+lang],...labs[i].slice(4,7),s.v)}
 ${i===9?control16('k',L('Iteration k','Ітерація k'),0,100,1,s.k)+control16('angle',L('Initial angle θ₀','Початковий кут θ₀'),-90,90,1,s.angle):''}
 </div><div class="figFoot16"><span>${i===9?L('Drag the blue vector','Тягніть блакитний вектор'):L('Drag across the plot','Проведіть по графіку')}</span>
 <a data-lab16 href="${linkLab16(i,s)}">${L('Open lab','До експерименту')} →</a></div>
 </div></div></div>
 <dialog class="big16" aria-label="${L('Interactive diagram','Інтерактивна схема')}"></dialog>
 <details class="detail16"><summary>${esc(theory14[i][0][lang])}</summary>${old}</details>`
}
function control16(id,name,min,max,step,value){
 return `<label>${esc(name)}<output data-out16="${id}">${value}</output><input data-axis16="${id}" aria-label="${esc(name)}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`
}
function bindStudio16(i){
 const root=$('#studio16');if(!root?.querySelectorAll||!document.createTreeWalker)return ()=>{};
 const s=location16(i),qa=sel=>Array.from(root.querySelectorAll(sel)),get=sel=>root.querySelector(sel);
 const fig=get('.canvas16'),home=get('.homeFig16'),dlg=$('.big16'),stage=get('.drawing16'),readouts=get('.readouts16');
 const axes=qa('[data-axis16]'),tabs=qa('[data-step16]'),ders=qa('[data-der16]'),back=get('[data-back16]'),next=get('[data-forward16]'),test=get('[data-test16]');
 const expand=get('[data-expand16]'),play=get('[data-sweep16]'),link=get('[data-lab16]'),index=get('[data-index16]');
 let timer=0;
 const draw=()=>{
  const result=geometry16(i,s.v,s.k,s.angle,s.step);
  stage.innerHTML=result.svg;readouts.innerHTML=result.notes;
  axes.forEach(a=>{
   const key=a.dataset.axis16,val=s[key];
   a.value=val;a.parentElement.querySelector('output').textContent=val+(key==='angle'?'°':'');
   a.style.setProperty('--rail16',100*(val-Number(a.min))/(a.max-a.min)+'%')
  });
  index.textContent=s.v===walks16[i].v&&(i!==9||s.angle===45)?L('Example','Приклад'):L('Your settings','Ваші параметри');
  link.href=linkLab16(i,s)
 };
 const stop=()=>{clearInterval(timer);timer=0;play.innerHTML=icon('play');label(play,L('Play','Відтворити'))};
 function select(n,animate=true){
  stop();s.step=n;
  tabs.forEach((b,m)=>{b.setAttribute('aria-pressed',String(n===m));ders[m].hidden=m!==n});
  back.disabled=n===0;next.hidden=n===2;test.hidden=n!==2;
  if(i===9&&animate)s.k=[3,6,7][n];draw()
 }
 tabs.forEach((b,n)=>b.onclick=()=>select(n));back.onclick=()=>select(Math.max(0,s.step-1));next.onclick=()=>select(Math.min(2,s.step+1));
 axes.forEach(input=>input.oninput=()=>{stop();s[input.dataset.axis16]=+input.value;draw()});
 const drag=e=>{
  const b=stage.querySelector('svg').getBoundingClientRect();
  const x=440*(e.clientX-b.left)/b.width,y=228*(e.clientY-b.top)/b.height;
  if(i===9)s.angle=int16(Math.atan2(112-y,Math.max(0,x-127))*180/Math.PI,-90,90,45);
  else s.v=snap16(i,labs[i][4]+(labs[i][5]-labs[i][4])*(x-20)/400);
  draw()
 };
 stage.onpointerdown=e=>{if(e.button===0){stop();stage.setPointerCapture(e.pointerId);drag(e)}};
 stage.onpointermove=e=>{if(stage.hasPointerCapture(e.pointerId))drag(e)};
 get('[data-restore16]').onclick=()=>{stop();Object.assign(s,{v:walks16[i].v,k:i===9?[3,6,7][s.step]:7,angle:45});draw()};
 play.onclick=()=>{
  if(timer){stop();return}
  const power=i===9,lo=power?0:labs[i][4],hi=power?(s.v>=3.5?100:15):labs[i][5],inc=power?1:labs[i][6],key=power?'k':'v';
  const stride=inc*Math.max(1,Math.round((hi-lo)/inc/95));
  s[key]=lo;draw();play.innerHTML=icon('pause');label(play,L('Pause','Пауза'));
  timer=setInterval(()=>{
   s[key]=+Math.min(hi,s[key]+stride).toPrecision(11);draw();
   if(s[key]>=hi)stop()
  },Math.min(1150,Math.max(100,8000*stride/(hi-lo))))
 };
 expand.onclick=()=>{
  if(dlg.open){dlg.close();return}
  dlg.append(fig);dlg.showModal();expand.innerHTML=icon('close');label(expand,L('Close','Закрити'));expand.focus()
 };
 dlg.onclose=()=>{stop();home.append(fig);expand.innerHTML=icon('expand');label(expand,L('Full screen','На весь екран'));expand.focus({preventScroll:true})};
 qa('[data-eq16]').forEach((b,n)=>b.onclick=()=>{
  const d=$('#modal'),t=walks16[i].steps[n];
  d.innerHTML=`<div class="focusedEq16"><button class="circle" aria-label="${L('Close','Закрити')}">${icon('close')}</button>
  <div>${math16(t.tex)}</div><p>${esc(t.hint[lang])}</p><details><summary>LaTeX</summary><pre>${esc(t.tex.replace(/\\[ABC]\{/g,'{'))}</pre></details></div>`;
  d.querySelector('button').onclick=()=>d.close();d.showModal()
 });
 select(s.step,false);
 return ()=>{stop();if(dlg.open){dlg.onclose=null;dlg.close()}}
}


// Keep attempts, first-try results and review dates together.
const day16=86400000;
function mastery16(i){
 const entries=read('checks16.'+i,{});
 return walks16[i].steps.map((_,n)=>entries[n]||{attempts:0,streak:0,correct:0,due:0})
}
function grade16(value,wanted){
 if(!Number.isFinite(value))return 'format';
 if(Math.abs(value-wanted)<=Math.max(1e-19,Math.abs(wanted)*.00005))return 'correct';
 if(wanted===0)return 'zero';
 if(Math.abs(value+wanted)<Math.abs(wanted)*.00005)return 'sign';
 if(value&&Math.abs(value*wanted-1)<.00005)return 'inverse';
 if(value&&Math.abs(Math.log10(Math.abs(value/wanted))-Math.round(Math.log10(Math.abs(value/wanted))))<.00002&&Math.abs(value/wanted-1)>.8)return 'scale';
 return 'hint'
}
function feedback16(result){
 return ({
  format:L('Enter a number, a fraction such as 1/8, or scientific notation such as 1e-5.','Введіть число, дріб на зразок 1/8 або число у вигляді 1e-5.'),
  sign:L('The magnitude is right. Check the sign.','Модуль правильний. Перевірте знак.'),
  inverse:L('You have the reciprocal. Check the order of division.','Вийшло обернене число. Перевірте порядок ділення.'),
  scale:L('The digits match at another scale. Check the exponent and units.','Цифри збігаються за іншого масштабу. Перевірте показник степеня й одиниці.'),
  zero:L('Check whether the terms cancel exactly.','Перевірте, чи члени взаємно знищуються точно.'),
  hint:L('Check the substitution at this step.','Перевірте підстановку в цьому кроці.'),
  correct:L('Correct','Правильно')
 })[result]
}
function practice16(i){
 const w=walks16[i];
 return `<div class="practice16"><div class="trail16"><span>${L('Guided problem','Задача за кроками')}</span><button data-progress16>${L('My results','Мої результати')} ↗</button></div>
 <h3>${esc(w.question[lang])}</h3>
 <div id="steps16"></div><div class="bottom16"><a href="${link16(i,'further/2')}">${L('See the derivation','Переглянути виведення')} →</a><button data-again16>${L('Start again','Ще раз')}</button></div></div>`
}
function wireChecks16(i){
 const box=$('#steps16');if(!box||!document.createTreeWalker)return;
 const w=walks16[i],scores=mastery16(i);
 const key25='guided25.'+i,previous=read(key25,null);
 let n=previous&&[0,1,2].includes(previous.n)?previous.n:0,answers=w.steps.slice(0,n).map(v=>v.value),hint=false;
 function paint(){
  const record=scores.reduce((t,e)=>t+e.attempts,0),correct=scores.reduce((t,e)=>t+e.correct,0);
  const s=w.steps[n];
  box.innerHTML=`<ol class="history16">${w.steps.map((s,j)=>`<li ${j===n?'aria-current="step"':''}>${j<n?'✓':j+1} · ${esc(s.key)}${j<n?' = '+val16(answers[j]):''}</li>`).join('')}</ol>`;
  if(!s){
   box.innerHTML+=`<div class="pass16"><strong>${L('All three steps are correct.','Усі три кроки правильні.')}</strong><p>${L('Correct attempts for this problem','Правильні спроби для цієї задачі')} · ${correct}/${record}</p>
   <a href="${url18(i,'drill')}">${L('Practise a new variant','Новий варіант')} →</a> · <a href="${link16(i,'questions/solo')}">${L('Try an independent calculation','Самостійне обчислення')} →</a></div>`;
   return
  }
  box.innerHTML+=`<div class="prompt16">${L('Calculate','Обчисліть')} <b>${esc(s.key)}</b> · ${n+1}/3</div>
  <p id="instruction16">${esc(s.cue[lang])}</p>
  <form id="check16"><label>${esc(s.key)} = <input name="result" aria-describedby="instruction16" aria-label="${esc(s.key)}" autocomplete="off" required placeholder="${L('Fraction or number','Дріб або число')}"></label>
  <button>${L('Check','Перевірити')}</button></form>
  <small>${L('Use a fraction or at least five significant digits. Scientific notation is accepted.','Введіть дріб або щонайменше п’ять значущих цифр. Можна вводити числа на зразок 1e-5.')}</small>
  <div class="response16" role="status"></div><button data-hint16>${L('Hint','Підказка')}</button>
  <div class="support16" hidden><p>${esc(s.hint[lang])}</p><div>${math16(s.tex)}</div><details><summary>${L('Show the value','Показати значення')}</summary>${esc(s.key)} = ${val16(s.value)}</details></div>`;
  const form=box.querySelector('form'),res=box.querySelector('[role=status]'),tip=box.querySelector('[data-hint16]'),note=box.querySelector('.support16');
  const draft=form.elements.result;draft.dataset.draft25=key25;
  draft.value=read(key25,null)?.answer||'';
  draft.oninput=()=>save(key25,{n,answer:draft.value});
  hint=false;
  tip.onclick=()=>{hint=true;tip.hidden=true;note.hidden=false};
  form.onsubmit=e=>{
   e.preventDefault();const field=form.elements.result,num=answerValue(field.value),key=grade16(num,s.value);
   const good=key==='correct',score=scores[n];res.classList.toggle('ok16',good);
   res.textContent=feedback16(key);
   if(key==='format')return;
   if(!good||n===w.steps.length-1)attempt19(i,1,num,'guided',good,n);
   score.attempts++;score.streak=good&&!hint?score.streak+1:0;
   if(good)score.correct++;
   score.due=good?Date.now()+[.25,1,3,7,14][Math.min(4,score.streak)]*day16:Date.now();
   score.missed=!good||hint;save('checks16.'+i,scores);
   if(!good){tip.click();field.focus();field.select();return}
   answers.push(s.value);n++;save(key25,n<w.steps.length?{n,answer:''}:null);paint();
   const next=box.querySelector('input');if(next)next.focus({preventScroll:true})
  }
 }
 $('.practice16 [data-again16]').onclick=()=>{n=0;answers=[];paint()};paint()
}
function progress16(){
 const d=$('#modal'),now=Date.now(),all=walks16.map((w,i)=>{
  const a=mastery16(i);
  const tries=a.reduce((n,t)=>n+t.attempts,0),good=a.reduce((n,t)=>n+t.correct,0),passed=a.filter(t=>t.correct>0).length;
  const repeat=a.some(t=>t.attempts&&(t.missed||now>=t.due));
  return {i,tries,good,passed,repeat}
 });
 const soon=all.filter(a=>a.repeat),sum=field=>all.reduce((n,a)=>n+a[field],0);
 const t=L('Step practice','Практика за кроками');
 d.innerHTML=`<section class="report16"><div class="trail16"><h2>${t}</h2><button aria-label="${L('Close','Закрити')}">${icon('close')}</button></div>
 <div class="summary16"><div>${sum('passed')}/90<small>${L('Steps solved','Виконано кроків')}</small></div><div>${sum('good')}/${sum('tries')}<small>${L('Correct / attempts','Правильні / спроби')}</small></div><div>${soon.length}<small>${L('Lessons to review','Уроків на повторення')}</small></div></div>
 <p>${L('A mistake or hint puts a lesson in review. Independent successes schedule reviews after 1, 3, 7 and 14 days.','Помилка або підказка додає урок до повторення. Після самостійних відповідей повторення заплановано через 1, 3, 7 і 14 днів.')}</p>
 <div class="reports16">${all.sort((a,b)=>Number(b.repeat)-Number(a.repeat)).map(a=>`<a href="${link16(a.i,'questions/steps')}"><b>${pad(a.i+1)} · ${esc(titles[a.i][lang])}</b><small>${a.repeat?L('Review','Повторити')+' · ':''}${a.passed}/3 →</small></a>`).join('')}</div></section>`;
 d.querySelector('button').onclick=()=>d.close();
 d.querySelectorAll('a').forEach(a=>a.onclick=()=>d.close());d.showModal()
}
let reading16=false;
function bindRoom16(common){
 if(!document.createTreeWalker)return;
 reading16=read('reading16',false);const el=$('#read16');
 document.documentElement.classList.toggle('reading16',!!common&&reading16);
 if(el){
  const sync=()=>{
   el.setAttribute('aria-pressed',String(reading16));
   label(el,reading16?L('Exit reading mode','Вийти з режиму читання'):L('Reading mode','Режим читання'));
   el.innerHTML=nmGlyph(reading16?'menu':'lesson')+'<span>'+L(reading16?'Exit':'Read',reading16?'Вийти':'Читання')+'</span>'
  };
  el.onclick=()=>{reading16=!reading16;save('reading16',reading16);document.documentElement.classList.toggle('reading16',reading16);sync()};sync()
 }
 document.querySelectorAll('[data-progress16]').forEach(b=>b.onclick=progress16)
}


// Algorithm outlines use short bilingual verbs and standard math notation.
const plans16=`
h ← 2^(1−p), 1 ≤ x < 2;z ← (x−1)/h;j ← roundEven(z);OUT 1+jh
s ← √(1+h);a ← s−1;b ← h/(s+1);OUT a, b
FOR k = 1,…,N;  x ← r x (1−x);  SHOW k, x
REQUIRE f(a) f(b) < 0;WHILE b−a > 2ε;  m ← a+(b−a)/2;  IF f(m)=0 → OUT m;  IF sign f(m)=sign f(a) → a ← m;  ELSE b ← m;OUT (a+b)/2
FOR k = 1,…,N;  IF |f(x)| ≤ ε → OUT x;  REQUIRE f′(x) ≠ 0;  x ← x−f(x)/f′(x);CHECK |f(x)| ≤ ε
FOR k = 1,…,N;  IF |f(b)| ≤ ε → OUT b;  REQUIRE f(b) ≠ f(a);  a,b ← b, b−f(b)(b−a)/(f(b)−f(a));CHECK |f(b)| ≤ ε
FOR k = 1,…,n;  p ← argmaxᵢ≥ₖ |aᵢₖ|;  REQUIRE aₚₖ ≠ 0;  SWAP [A,b]ₖ ↔ [A,b]ₚ;  FOR i = k+1,…,n;    Rᵢ ← Rᵢ−(aᵢₖ/aₖₖ)Rₖ;SOLVE Ux=b′
P,L,U ← LU(A), PA=LU;FOR b ∈ B;  SOLVE Lz=Pb;  SOLVE Ux=z;  CHECK ‖Ax−b‖
FOR k = 1,…,N;  z ← x;  FOR i = 1,…,n;    u ← (bᵢ−∑ⱼ≠ᵢ aᵢⱼ xⱼ)/aᵢᵢ;    xᵢ ← (1−ω)zᵢ+ωu;  IF ‖Ax−b‖ < ε → OUT x
v ← v₀/‖v₀‖;FOR k = 1,…,N;  z ← Av;  REQUIRE ‖z‖ > 0;  v ← z/‖z‖;  R ← vᵀAv;  IF ‖Av−Rv‖ < ε → OUT R,v
FOR k = 1,…,N;  IF ‖F(x)‖ ≤ ε → OUT x;  SOLVE J(x)d=−F(x);  x ← x+d;CHECK ‖F(x)‖ ≤ ε
SHOW (0,0,0);IF ρ>1;  a ← √(β(ρ−1));  FOR x ∈ {−a,a};    SHOW (x,x,ρ−1)
IF x=xᵢ → OUT yᵢ;FOR i = 0,…,n;  wᵢ ← 1/∏ⱼ≠ᵢ(xᵢ−xⱼ);  qᵢ ← wᵢ/(x−xᵢ);OUT ∑qᵢyᵢ / ∑qᵢ
hᵢ ← xᵢ₊₁−xᵢ, dᵢ ← (yᵢ₊₁−yᵢ)/hᵢ;M₀ ← 0, Mₙ ← 0;SOLVE hᵢ₋₁Mᵢ₋₁+2(hᵢ₋₁+hᵢ)Mᵢ+hᵢMᵢ₊₁ = 6(dᵢ−dᵢ₋₁);t ← (x−xᵢ)/hᵢ, u ← 1−t;OUT uyᵢ+tyᵢ₊₁+hᵢ²((u³−u)Mᵢ+(t³−t)Mᵢ₊₁)/6
Q,R ← QR(A);REQUIRE rank(R)=n;SOLVE Rβ=Qᵀy;r ← y−Aβ;CHECK ‖Aᵀr‖
FOR h ∈ {h₀,h₀/2,…,hₘ};  REQUIRE x+h ≠ x, x−h ≠ x;  D ← (f(x+h)−f(x−h))/(2h);  SHOW h,D
REQUIRE n mod 2 = 0;h ← (b−a)/n, S ← f(a)+f(b);FOR i = 1,…,n−1;  S ← S+(2+2(i mod 2))f(a+ih);OUT hS/3
I(a,b,ε) →;  m ← (a+b)/2;  T ← S(a,m)+S(m,b);  d ← (T−S(a,b))/15;  IF |d| ≤ ε → OUT T+d;  OUT I(a,m,ε/2)+I(m,b,ε/2)
FOR k = 1,…,n;  y ← y+h f(t,y);  t ← t+h;  SHOW t,y
FOR i = 1,…,n;  a ← f(t,y);  b ← f(t+h/2,y+ha/2);  c ← f(t+h/2,y+hb/2);  d ← f(t+h,y+hc);  y ← y+h(a+2b+2c+d)/6;  t ← t+h
FOR k = 1,…,n;  v ← v+h a(q)/2;  q ← q+hv;  v ← v+h a(q)/2;  SHOW q,v
F(s) ← y(b,s)−B;FOR k = 1,…,N;  IF |F(s)| ≤ ε → OUT s;  REQUIRE F′(s) ≠ 0;  s ← s−F(s)/F′(s);CHECK |F(s)|
FOR k = 1,…,N;  z ← copy(u);  FOR (i,j) ∈ Ω°;    zᵢⱼ ← (uᵢ₋₁ⱼ+uᵢ₊₁ⱼ+uᵢⱼ₋₁+uᵢⱼ₊₁)/4;  IF ‖z−u‖∞ < ε → OUT z;  u ← z
r ← κΔt/Δx², D ← tridiag(1,−2,1);L ← I−rD/2, R ← I+rD/2;FOR k = 1,…,m;  SOLVE Lz=Ru+bₖ;  u ← z
REQUIRE ‖q‖ > 0;q ← q/‖q‖;p ← q(qᵀb);r ← b−p;CHECK qᵀr ≈ 0
U,Σ,Vᵀ ← SVD(A);Aᵣ ← 0;FOR i = 1,…,r;  Aᵣ ← Aᵣ+σᵢuᵢvᵢᵀ;OUT Aᵣ
r ← b−Ax, p ← r;FOR k = 1,…,N;  IF ‖r‖ ≤ ε → OUT x;  z ← Ap, α ← rᵀr/(pᵀz);  x ← x+αp, s ← r−αz;  p ← s+(sᵀs/rᵀr)p;  r ← s
ρ ← (√5−1)/2;c ← b−ρ(b−a), d ← a+ρ(b−a);WHILE b−a > 2ε;  IF f(c) ≤ f(d);    b,d ← d,c;    c ← b−ρ(b−a);  ELSE;    a,c ← c,d;    d ← a+ρ(b−a);OUT (a+b)/2
FOR k = 1,…,N;  g ← ∇f(x);  IF ‖g‖ ≤ ε → OUT x;  x ← x−ηg;CHECK ‖∇f(x)‖
m ← 0, M ← 0, N ≥ 2;FOR n = 1,…,N;  u ∼ Uniform(0,1), z ← u²;  d ← z−m, m ← m+d/n;  M ← M+d(z−m);OUT m, √(M/(N(N−1)))
`.trim().split('\n');
function pseudo16(i){
 const lex={FOR:['for','для'],WHILE:['while','поки'],REQUIRE:['require','вимагати'],SOLVE:['solve','розв’язати'],IF:['if','якщо'],ELSE:['else','інакше'],SHOW:['print','показати'],CHECK:['check','перевірити'],OUT:['return','повернути'],SWAP:['swap','поміняти']};
 const code=plans16[i].split(';').join('\n').replace(/\b(FOR|WHILE|REQUIRE|SOLVE|IF|ELSE|SHOW|CHECK|OUT|SWAP)\b/g,s=>lex[s][lang]);
 return `<details class="codeAlgo16"><summary>${L('Pseudocode','Псевдокод')} · ${esc(titles[i][lang])}</summary><pre>${esc(code)}</pre><a class="jump14" href="${link16(i,'program')}">${L('Open the editor','Відкрити редактор')} →</a></details>`
}

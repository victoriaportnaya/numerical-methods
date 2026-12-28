const need18=[[],[1],[1,2],[2],[2,4],[4,5],[2],[7],[7,8],[7,9],[5,7],[11],[2],[8,13],[7,13],[1,13],[13,16],[17],[16,17],[19],[19,20],[6,20],[9,16],[8,19,23],[7,15],[10,25],[9,25],[4],[10,28],[2,17]];
const random18=()=>2+Math.floor(Math.random()*8);
function mark18(ex,v){
 if(Number.isFinite(v)&&Math.abs(v-ex.value)<=Math.max(1e-10,Math.abs(ex.value)*.001))return [true,L('Correct.','Правильно.')];
 const msg=!Number.isFinite(v)?L('Enter a number or fraction.','Введіть число або дріб.'):
 Math.abs(v-ex.trap)<1e-7?ex.hint:Math.sign(v)!==Math.sign(ex.value)&&v!==0?L('Check the sign of the result.','Перевірте знак результату.'):
 Math.abs(v-ex.value)<Math.abs(ex.value)*.03?L('Keep four significant figures before rounding.','Збережіть чотири значущі цифри перед округленням.'):
 L('Your answer is '+(v>ex.value?'too large.':'too small.'),'Ваша відповідь '+(v>ex.value?'завелика.':'замала.'));
 return [false,msg]
}
const field18=()=>`<label>${L('Your answer','Ваша відповідь')}<input type="text" name="solution" maxlength="64" autocomplete="off" placeholder="0.125, 1/8, 1e-4"></label>`;
function cards18(root,i){
 const due=j=>read('review18.'+j,{due:0,gap:0});
 let id=i;
 function show(){
  const c=walks16[id],a=due(id),step=c.steps[(a.turn||0)%3],all=titles.map((_,j)=>j).filter(j=>read("review18."+j,null)&&due(j).due<=Date.now());
  root.innerHTML=`<div class="read18"><div class="line18"><small>${L('Due now','Час повторити')} · ${all.length} / 30</small><button data-next>${L('Next card','Далі')} →</button></div>
  <a href="#lesson/${id+1}/theory/1">${pad(id+1)} · ${titles[id][lang]}</a><p>${esc(c.question[lang])}</p><h3>${esc(step.cue[lang])}</h3>
  <details><summary>${L('Reveal and rate recall','Відповідь та самооцінка')}</summary><div class="tex18">${math16(step.tex)}</div><p>${esc(step.hint[lang])}</p><div class="line18">${[L('Again · 10 min','Ще раз · 10 хв'),L('Hard · 1 day','Складно · 1 день'),L('Got it','Пам’ятаю')].map((s,j)=>`<button data-grade="${j}">${s}</button>`).join('')}</div></details>
  <small>${L('Next review','Наступне повторення')} · ${a.due>Date.now()?new Date(a.due).toLocaleString(lang?'uk-UA':'en-GB'):L('now','зараз')}</small>${link18(i,'plan')}</div>`;
  root.querySelector('[data-next]').onclick=()=>{id=(id+1)%30;show()};
  for(let b of root.querySelectorAll('[data-grade]'))b.onclick=()=>{
   const level=+b.dataset.grade,gap=[0,1,Math.min(90,Math.max(3,2*(a.gap||0)))][level];
   credit19('card.'+id);
   save('review18.'+id,{due:Date.now()+(gap?gap*86400000:600000),gap,turn:(a.turn||0)+(level===2?1:0)});
   const next=all.find(j=>j!==id);
   if(next===undefined){root.innerHTML=`<p>${L('All due cards reviewed.','Усі заплановані картки повторено.')}</p>${link18(i,'plan')} ${link18(i,'map')}`;return}
   id=next;show()
  }
 }show()
}
function map18(root,i){
 const status=j=>done.includes(j)||Array.from({length:8},(_,k)=>read('drill18.'+j+'.'+(k+2),false)).some(Boolean);
 function show(j){
  let prev=need18[j].map(k=>k-1),next=need18.flatMap((list,k)=>list.includes(j+1)?[k]:[]);
  const group=(ids,label)=>`<div><small>${label}</small>${ids.map(n=>`<button data-card="${n}">${status(n)?'✓ ':''}${pad(n+1)} · ${titles[n][lang]}</button>`).join('')||'<p>—</p>'}</div>`;
  root.innerHTML=`<select aria-label="${L('Focus lesson','Виберіть урок')}">${titles.map((t,k)=>`<option value="${k}" ${j===k?'selected':''}>${pad(k+1)} · ${t[lang]}</option>`).join('')}</select>
  <div class="map18">${group(prev,L('Builds on','Базується на'))}<div><small>${L('Current topic','Обрана тема')}</small><a href="#lesson/${j+1}/theory/1">${pad(j+1)} · ${titles[j][lang]} ↗</a>${link18(j,'drill')}</div>${group(next,L('Useful for','Знадобиться для'))}</div>
  <small>✓ ${L('Lesson completed or a generated problem solved. Select a neighbor to move through the map.','Урок завершено або розв’язано згенеровану задачу. Натисніть на сусідню тему для переходу.')}</small><div class="dots18">${titles.map((t,k)=>`<button data-card="${k}" aria-label="${esc(t[lang])}" aria-pressed="${j===k}" class="${status(k)?'ok18':''}">${pad(k+1)}</button>`).join('')}</div>`;
  root.querySelector('select').onchange=e=>show(+e.target.value);root.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>show(+b.dataset.card))
 }show(i)
}

// A draft belongs to an exam mode, regardless of which lesson opens it.
function exam19(root,i){
 const one=sel=>root.querySelector(sel);
 let mode=0,state;
 function begin(m){
  mode=m;
  state=activeExam19(mode);
  if(!state){
   const ids=Array.from({length:[10,15,30,30][m]},(_,j)=>m===0?3*j+Math.floor(Math.random()*3):m===3?(i+j)%30:j);
   state={items:ids.map(j=>[j,random18()]),answers:ids.map(()=>''),k:0};
  }
  remember19(i,'test',String(mode));show()
 }
 function persist(){state.at=Date.now();save('exam19.'+mode,state)}
 function show(){
  const {items,answers,k}=state,[j,n]=items[k],ex=exercise18(j,n),oral=mode===3,a=argumentsByTopic[j],b=analysis16[j];
  const selected=examNames19.map((label,h)=>`<button data-mode="${h}" aria-pressed="${mode===h}">${label[lang]}${h!==mode&&activeExam19(h)?' •':''}</button>`).join('');
  const model=()=>`<h3>${a[0][lang]}</h3><p>${L('State the assumptions and prove the claim aloud. Explain one case where it fails.','Вголос сформулюйте припущення й доведіть твердження. Наведіть ситуацію, коли воно не виконується.')}</p><details><summary>${L('Compare with the model answer','Звірити зі зразком')}</summary><p>${a[1][lang]}</p>${a.slice(2,5).map((s,h)=>'<b>'+reasons18[j][h][lang]+'</b><p>'+s[lang]+'</p>'+mathBlock(s[2])).join('')}<p>${b.trap[lang]}</p></details>`;
  root.innerHTML=`<div class="line18 tabs18">${selected}</div><div class="read18">
    <div class="trainTop19"><b>${k+1} / ${items.length} · ${titles[j][lang]}</b>${link18(i,'plan')}</div>
    <progress value="${k+1}" max="${items.length}" aria-label="${L('Question','Запитання')}"></progress>
    ${oral?model():`<h3>${esc(ex.q)}</h3>${field18()}<small>${L('Tolerance ±0.1%. Leave blank to skip.','Допуск ±0,1%. Залиште поле порожнім, щоб пропустити.')}</small>`}
    <div class="line18"><button data-back ${k?'':'disabled'}>← ${L('Back','Назад')}</button><button data-next class="primary18">${k===items.length-1?L('Finish','Завершити'):L('Next','Далі')+' →'}</button>${oral?link18(j,'film'):''}</div>
    <div class="status18" role="status"></div>
    <small>${L('Sign in to resume each test across devices. A dot marks a saved attempt.','Увійдіть, щоб продовжувати тести на різних пристроях. Крапка позначає незавершену спробу.')}</small>
    ${oral?'':`<div class="examNav19">${items.map((_,h)=>`<button data-jump19="${h}" aria-pressed="${k===h}" class="${answers[h].trim()?'filled19':''}">${h+1}</button>`).join('')}</div>`}
    <a href="${url18(i,'plan/history')}">${L('Test history','Історія іспитів')} →</a></div>`;
  const input=one('input'),res=one('[role=status]');
  root.querySelector('.read18').dataset.draft25='exam19.'+mode;
  const visit=h=>{state.k=h;persist();show()};
  if(input){
   input.value=answers[k];
   input.oninput=()=>{answers[k]=input.value;res.textContent='';one('[data-jump19][aria-pressed=true]').classList.toggle('filled19',!!input.value.trim());persist()};
   input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();one('[data-next]').click()}}
  }
  root.querySelectorAll('[data-mode]').forEach(btn=>btn.onclick=()=>{if(mode!==+btn.dataset.mode)begin(+btn.dataset.mode)});
  root.querySelectorAll('[data-jump19]').forEach(btn=>btn.onclick=()=>visit(+btn.dataset.jump19));
  one('[data-back]').onclick=()=>visit(k-1);
  one('[data-next]').onclick=()=>{
   const invalid=v=>v.trim()&&!Number.isFinite(answerValue(v));
   if(invalid(answers[k])){res.textContent=feedback16('format');input.focus();return}
   if(k+1<items.length){visit(k+1);return}
   const bad=answers.findIndex(invalid);
   if(bad!==-1){visit(bad);one('[role=status]').textContent=feedback16('format');return}
   const skipped=answers.filter(v=>!v.trim()).length;
   if(skipped&&!oral){
    res.innerHTML=`${L('Unanswered questions','Запитання без відповіді')} · ${skipped}<div class="line18"><button data-return19>${L('Return to first blank','До першого пропуску')}</button><button data-confirm19>${L('Finish with skips','Завершити з пропусками')}</button></div>`;
    one('[data-return19]').onclick=()=>visit(answers.findIndex(v=>!v.trim()));
    one('[data-confirm19]').onclick=finish;return
   }
   finish()
  }
 }
 function finish(){
  const {items}=state,answers=state.answers.map(v=>v.trim()?answerValue(v):null);
  let score=0;
  if(mode!==3)items.forEach(([j,n],h)=>{
   const v=answers[h],ok=mark18(exercise18(j,n),v)[0];
   if(ok)score++;
   attempt19(j,n,v,v===null?'skip':'exam',ok)
  });
  const result={mode,at:Date.now(),items,answers,score};
  credit19('exam.'+result.at);
  save('outcomes19',[result,...outcomes19()].slice(0,20));save('exam19.'+mode,null);
  report(result)
 }
 function report(result){
  const {items,answers,score,at}=result;mode=result.mode;
  remember19(i,'test',mode+'/result/'+at);
  const oral=mode===3,skips=answers.filter(v=>v===null).length;
  const mistakes=oral?'':items.map(([j,n],h)=>{
   const v=answers[h];
   if(mark18(exercise18(j,n),v)[0])return '';
   const solved=journal19()[slot19(j,n)]?.ok;
   return `<details><summary>${pad(j+1)} · ${esc(titles[j][lang])} · ${v===null?L('Skipped','Пропущено'):L('Incorrect','Помилка')}${solved?' ✓':''}</summary>${explanation19(j,n,v)}<div class="line18"><a href="${base19(j,n)}">${L('Practise this variant','Розібрати цей варіант')} →</a>${link18(j,'film')}</div></details>`
  }).join('');
  root.innerHTML=`<div class="read18"><h3>${examNames19[mode][lang]} · ${oral?L('Self-assessment','Самооцінка'):score+' / '+items.length}</h3>
   ${oral?`<p>${L('The oral exam is for self-assessment. Review the proofs you found difficult.','Усний іспит передбачає самооцінку. Повторіть доведення, які викликали труднощі.')}</p>`:`<small>${L('Incorrect','Помилок')} · ${items.length-score-skips}　${L('Skipped','Пропущено')} · ${skips}</small>`}
   <div class="line18"><button>↻ ${activeExam19(mode)?L('Resume','Продовжити'):L('New attempt','Нова спроба')}</button>${link18(i,'plan')} ${link18(i,'plan/history',L('History','Історія'))}</div>
   ${mistakes?'<h3>'+L('Review these topics','Повторіть ці теми')+'</h3>'+mistakes:''}</div>`;
  one('button').onclick=()=>begin(mode)
 }
 const m=Number(route()[4]);
 if(route()[5]==='result'){
  const result=outcomes19().find(r=>r.at===+route()[6]&&r.mode===m);
  if(result)report(result);
  else root.innerHTML=`<p>${L('This report is no longer available in this browser.','Цього звіту вже немає в цьому браузері.')}</p>${link18(i,'plan/history',L('History','Історія'))}`
 }else begin([0,1,2,3].includes(m)?m:0)
}

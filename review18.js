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
const field18=()=>`<label>${L('Your answer','Ваша відповідь')}<input type="text" name="solution" autocomplete="off" placeholder="0.125, 1/8, 1e-4"></label>`;
const worked18=ex=>`<p>${esc(ex.hint)}</p><div class="tex18">${math16(ex.tex)}</div><p>≈ ${val16(ex.value)}</p>`;
function drill18(root,i){
 let n=random18();
 function show(){
  const ex=exercise18(i,n);
  root.innerHTML=`<div class="read18"><small>${L('Variant','Варіант')} ${n-1} / 8 · ±0.1%</small><h3>${esc(ex.q)}</h3><form>${field18()}<div class="line18"><button class="primary18">${L('Check','Перевірити')}</button><button type="button" data-new>↻ ${L('Another problem','Інша задача')}</button></div></form><div class="status18" role="status"></div>
  <details><summary>${L('Hint','Підказка')}</summary><p>${esc(ex.hint)}</p></details>
  <details><summary>${L('Solution','Розв’язання')}</summary>${worked18(ex)}${link18(i,'book')}</details></div>`;
  root.querySelector('form').onsubmit=e=>{e.preventDefault();const v=answerValue(root.querySelector('input').value),[ok,s]=mark18(ex,v);root.querySelector('[role=status]').textContent=(ok?'✓ ':'')+s;
   if(Number.isFinite(v)){save('drill18.'+i+'.'+n,ok);if(!ok)save('review18.'+i,{due:0,gap:0})}
  };
  root.querySelector('[data-new]').onclick=()=>{n=2+((n-2+1+Math.floor(Math.random()*7))%8);show()}
 }show()
}
function cards18(root,i){
 const due=j=>read('review18.'+j,{due:0,gap:0});
 let id=i;
 function show(){
  const c=walks16[id],a=due(id),step=c.steps[(a.turn||0)%3],all=titles.map((_,j)=>j).filter(j=>due(j).due<=Date.now());
  root.innerHTML=`<div class="read18"><div class="line18"><small>${L('Due now','Час повторити')} · ${all.length} / 30</small><button data-next>${L('Next card','Далі')} →</button></div>
  <a href="#lesson/${id+1}/theory/1">${pad(id+1)} · ${titles[id][lang]}</a><p>${esc(c.question[lang])}</p><h3>${esc(step.cue[lang])}</h3>
  <details><summary>${L('Reveal and rate recall','Відповідь та самооцінка')}</summary><div class="tex18">${math16(step.tex)}</div><p>${esc(step.hint[lang])}</p><div class="line18">${[L('Again · 10 min','Ще раз · 10 хв'),L('Hard · 1 day','Складно · 1 день'),L('Got it','Пам’ятаю')].map((s,j)=>`<button data-grade="${j}">${s}</button>`).join('')}</div></details>
  <small>${L('Next review','Наступне повторення')} · ${a.due>Date.now()?new Date(a.due).toLocaleString(lang?'uk-UA':'en-GB'):L('now','зараз')}</small></div>`;
  root.querySelector('[data-next]').onclick=()=>{id=(id+1)%30;show()};
  for(let b of root.querySelectorAll('[data-grade]'))b.onclick=()=>{
   const level=+b.dataset.grade,gap=[0,1,Math.min(90,Math.max(3,2*(a.gap||0)))][level];
   save('review18.'+id,{due:Date.now()+(gap?gap*86400000:600000),gap,turn:(a.turn||0)+(level===2?1:0)});
   const next=all.find(j=>j!==id);
   if(next===undefined){root.innerHTML=`<p>${L('All due cards reviewed.','Усі заплановані картки повторено.')}</p>${link18(i,'map')}`;return}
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
function exam18(root,i){
 const modes=[['Diagnostic','Діагностика'],['Midterm','Проміжний іспит'],['Final','Підсумковий іспит'],['Oral exam','Усний іспит']];
 let mode=0,k=0,qs,answers;
 const begin=m=>{
  mode=m;k=0;
  const ids=[Array.from({length:10},(_,j)=>3*j+Math.floor(Math.random()*3)),Array.from({length:15},(_,j)=>j),Array.from({length:30},(_,j)=>j),Array.from({length:30},(_,j)=>(i+j)%30)][m];
  qs=ids.map(id=>({...exercise18(id,random18()),id}));answers=ids.map(()=>null);show()
 };
 function show(){
  const ex=qs[k],n=ex.id,oral=mode===3,a=argumentsByTopic[n],b=analysis16[n];
  const selected=modes.map((label,j)=>`<button data-mode="${j}" aria-pressed="${mode===j}">${label[lang]}</button>`).join('');
  root.innerHTML=`<div class="line18 tabs18">${selected}</div><div class="read18"><small>${k+1} / ${qs.length} · ${titles[n][lang]} · ${L('Switching tests starts a new attempt.','Зміна тесту починає нову спробу.')}</small>
  ${oral?`<h3>${a[0][lang]}</h3><p>${L('State the assumptions and prove the claim aloud. Give a situation where the method fails.','Вголос сформулюйте припущення й доведіть твердження. Наведіть ситуацію, коли метод не спрацьовує.')}</p><details><summary>${L('Compare with the model answer','Звірити зі зразком')}</summary><p>${a[1][lang]}</p>${a.slice(2,5).map((s,j)=>'<b>'+reasons18[n][j][lang]+'</b><p>'+s[lang]+'</p>'+mathBlock(s[2])).join('')}<p>${b.trap[lang]}</p></details>`:`<h3>${esc(ex.q)}</h3>${field18()}<small>±0.1%</small>`}
  <div class="line18"><button data-back ${k?'':'disabled'}>←</button><button data-next class="primary18">${k===qs.length-1?L('Finish','Завершити'):L('Next','Далі')+' →'}</button>${oral?link18(n,'film'):''}</div></div>`;
  root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(mode!==+b.dataset.mode)begin(+b.dataset.mode)});
  const input=root.querySelector('input');if(input){input.value=answers[k]??'';input.oninput=()=>answers[k]=input.value;input.onkeydown=e=>{if(e.key==='Enter')root.querySelector('[data-next]').click()}};
  root.querySelector('[data-back]').onclick=()=>{k--;show()};
  root.querySelector('[data-next]').onclick=()=>{if(k+1<qs.length){k++;show()}else finish()}
 }
 function finish(){
  let score=0,bad=[];
  if(mode!==3)qs.forEach((e,j)=>{
   const [ok,msg]=mark18(e,answerValue(answers[j]||''));
   if(ok)score++;else{bad.push(`<details><summary>${titles[e.id][lang]}</summary><p>${esc(e.q)}</p>${e.hint===msg?'':'<p>'+msg+'</p>'}${worked18(e)}${link18(e.id,'drill')}</details>`);save('review18.'+e.id,{due:0,gap:0})}
  });
  root.innerHTML=`<div class="read18"><h3>${modes[mode][lang]} · ${mode===3?L('Complete','Завершено'):score+' / '+qs.length}</h3><div class="line18"><button>↻ ${L('New attempt','Нова спроба')}</button>${link18(i,'cards')}</div>${bad.length?'<p>'+L('Review these topics','Повторіть ці теми')+'</p>'+bad.join(''):''}</div>`;root.querySelector('button').onclick=()=>begin(mode)
 }begin(0)
}

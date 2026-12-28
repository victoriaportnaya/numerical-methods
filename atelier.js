// One active tool per lesson. Workshop links also work as direct bookmarks.
const parts18=[
 ['film','Visual explanation','Візуальне пояснення'],['compare','What if…','Що, як…'],['order','Convergence','Збіжність'],['space','3D models','3D-моделі'],
 ['deep','Advanced theory','Вища теорія'],['notes','Lecture notes','Конспект'],['book','Python notebook','Блокнот Python'],['project','Projects','Проєкти'],
 ['plan','My study plan','Мій план'],['drill','Step-by-step practice','Покроковий тренажер'],['cards','Flashcards','Картки'],['test','Exams','Іспити'],['map','Course map','Карта курсу']
];
const tool18=()=>parts18.find(x=>x[0]===route()[3])||parts18[0];
const url18=(i,t='film')=>'#lesson/'+(i+1)+'/studio/'+t;
const link18=(i,t,label)=>`<a href="${url18(i,t)}">${label||parts18.find(x=>x[0]===t)[1+lang]} ↗</a>`;
const groups20=[
 ['Learn','Навчання',['film','deep','notes']],
 ['Experiment','Дослідження',['compare','order','space']],
 ['Python','Python',['book','project']],
 ['Practice','Практика',['drill','cards','test']],
 ['Progress','Прогрес',['plan','map']]
];
function lessonTools20(i,id){
 const page=id==='studio'?tool18()[0]:'';
 const link=(tool,icon,long,short)=>`<a href="${url18(i,tool)}" ${page===tool?'aria-current="page"':''} title="${long}">${nmGlyph(icon)}<span>${long}</span><em>${short}</em></a>`;
 const options=groups20.map(group=>`<optgroup label="${group[lang]}">${group[2].map(t=>{
  const name=parts18.find(row=>row[0]===t)[1+lang];
  return `<option value="${url18(i,t)}" ${page===t?'selected':''}>${name}</option>`
 }).join('')}</optgroup>`).join('');
 return `<div role="navigation" class="fast20" aria-label="${L('Lesson tools','Інструменти уроку')}">
 ${link('plan','steps',L('My study plan','Мій план'),L('Plan','План'))}
 ${link('drill','practice',L('Practice','Тренажер'),L('Practice','Задачі'))}
 ${link('book','code',L('Python notebook','Блокнот Python'),'Python')}
 ${pdfLink20(i,`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg><span>${L('Lecture notes','Конспект')} PDF</span><em>PDF</em>`)}
 <label><span>${L('All tools','Усі інструменти')}</span><em>${L('More','Ще')}</em>⌄<select aria-label="${L('Workshop tools','Інструменти майстерні')}" id="tools18">${page?'':`<option value="" selected disabled>${L('All tools','Усі інструменти')}</option>`}${options}</select></label>
 </div>`
}
function bar18(i,id){
 const links={overview:['film','map'],theory:['deep','notes'],further:['film','order'],proof:['film','deep'],algorithm:['notes'],experiment:['compare','order','space'],program:['project'],questions:['test','cards'],casework:['project']}[id];
 return links?`<div class="shortcut18">${links.map(t=>link18(i,t)).join('')}</div>`:''
}
function studio18(i){
 const part=tool18();
 return `<section class="atelier18" data-page="${part[0]}">
 <div class="heading18"><h2>${part[lang+1]}</h2></div>
 <div class="view18" id="content18"></div></section>`
}
function mount18(i){
 const root=$('.view18'),k=root.parentElement.dataset.page;
 const fn={film:film18,compare:mountCompare18,order:(r,n)=>mountCompare18(r,n,true),space:space18,deep:deep18,notes:notes18,book:notebook18,project:projectsView18,drill:trainer19,plan:plan19,cards:cards18,test:exam19,map:map18}[k];
 return fn(root,i)||(()=>{})
}
const frame18=(i,t)=>i===7?scene(i,t).replace('U(x,y) = (2x + y, 1.45y)     ·     L(x,y) = (x, y + 0.45x)','U(x,y)=(2x+y,1.45y) · L(x,y)=(x,y+0.45x)'):scene(i,t);
// Match the graphical objects to the same colours used by scenes.js.
const objects18=[
 'C1, 1+h;Gx, |fl(x) − x|','Cf(x);PΔx;RΔf;Mf′(1)','Cg(x);Gxₙ;Ma','C[a,b];Gm;M√2','Cf(x);Gx − f(x)/f′(x);M√2','Cf(x);Gxₙ₊₁;M√2',
 'C3x + y = 5;GR₂ − mR₁;M(1,2)','Ce₁;Me₂;Ge₁ + e₂','Gxₖ;Mqᵏ','Gvₖ;Mc₁v₁','Cx² + y² = 2;My = x;Gx + y;RΔx',
 'Gρ;Mx = 0;Cx±','Cf(x);Mp(x);Gf(x) − p(x)','CS₋;MS₊;GS′(0±)','Cŷ = Ac;My;Gr = y − Ac','Cf(x);P2h;RΔf;Mf′(1)',
 'Cf(x);G1 ∶ 4 ∶ 1;R+Δ;M−Δ','Cx²;G±a;M[0,1];P[−1,0]','Ce⁻ᵗ;Gyₙ;R|e(2)|','Ceᵗ;Gk₁;Pk₂;M(k₁+k₂)/2',
 'Cr;Gv;M|r × v|','Cy(t);My(1) = 1;GF(s)','GM;P∂D','Guₖⁿ','Cx;GHx;MP⊥','Gσ₁;Mσ₂',
 'Gp₀;Mp₁;Rx*','C[a,b];Gx₁, x₂;Mτ²','C|1 − η|;P|1 − 9η|;Gq(η)','MI = 1/3;Cx̄;Gσ / √N'
].map(s=>s.split(';').map(x=>[x.slice(1),({C:'#63caff',G:'#ffda67',R:'#ff877e',M:'#58e9c5',P:'#c197ff'})[x[0]]]));
function spotlight18(pic,keys,i){
 let current=null;
 function light(color){
  current=color;
  const targets=[...pic.querySelectorAll('path,circle')],matches=el=>color&&(el.getAttribute('stroke')===color||el.getAttribute('fill')===color);
  const found=color&&targets.some(matches);
  for(let el of targets){
   const match=matches(el);el.classList.toggle('dim18',!!found&&!match);el.classList.toggle('lit18',!!match)
  }
 }
 keys.innerHTML=objects18[i].map(([s,c])=>'<button type="button" style="--c:'+c+'">'+esc(s)+'</button>').join('');
 [...keys.children].forEach((btn,j)=>{
  const c=objects18[i][j][1];
  btn.onpointerenter=btn.onfocus=()=>light(c);
  btn.onclick=()=>{btn.focus({preventScroll:true});light(c)};
  btn.onpointerleave=btn.onblur=()=>light(null);
  btn.onkeydown=e=>{if(e.key==='Escape'){light(null);btn.blur()}}
 });
 return ()=>{if(current)light(current)}
}
function film18(root,i){
 const a=argumentsByTopic[i],labels=[L('Idea','Ідея'),...reasons18[i].map(r=>r[lang])];
 root.innerHTML=`<div class="player18"><div class="stage18"><div class="scene18"></div><div class="symbols18 line18"></div>
 <div class="buttons18"><button data-play18></button><input aria-label="${L('Time','Час')}" type="range" min="0" max="3" value="0" step=".005"><button data-voice aria-pressed="false" title="${L('Browser narration','Озвучення браузером')}">◖)) ${L('Voice','Голос')}</button><button data-big aria-label="${L('Expand','Розгорнути')}">${icon('expand')}</button></div></div>
 <div class="explain18"><div class="line18">${labels.map((x,j)=>`<button data-go="${j}" title="${esc(x)}">${j||x}</button>`).join('')}</div>
 <div class="caption18"></div><small data-message></small></div></div><dialog class="theater18"></dialog><p class="quiet18">${L('Choose a step. Hover, tap or focus a formula below the diagram to highlight its geometry.','Виберіть крок. Наведіть курсор на формулу під схемою, торкніться її або виберіть клавішею Tab, щоб підсвітити відповідний об’єкт.')}</p>`;
 const q=s=>root.querySelector(s),player=q('.player18'),dia=q('dialog'),pic=q('.scene18'),caption=q('.caption18'),time=q('input'),toggle=q('[data-play18]'),voice=q('[data-voice]'),big=q('[data-big]');
 const sync=spotlight18(pic,q('.symbols18'),i),synth=window.speechSynthesis;
 let playing=false,sound=false,t=0,index=-1,last=0,hold=0,af,speaker=null;
 function cancelVoice(){if(speaker&&synth){speaker.onend=speaker.onerror=null;synth.cancel();speaker=null}}
 function speak(){
  cancelVoice();if(!sound)return;
  const u=new SpeechSynthesisUtterance((index?a[index+1]:a[1])[lang]);speaker=u;
  u.lang=lang?'uk-UA':'en-US';u.rate=.95;
  u.onend=()=>{speaker=null};u.onerror=()=>{q('[data-message]').textContent=L('This voice is unavailable. Follow the captions.','Цей голос недоступний. Читайте пояснення.');speaker=null};
  synth.speak(u)
 }
 function draw(z){
  t=Math.max(0,Math.min(3,z));time.value=t;pic.innerHTML=frame18(i,t);sync();
  const j=Math.ceil(t);if(j===index)return;index=j;
  root.querySelectorAll('[data-go]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.go===j));
  caption.innerHTML=j?`<h3>${labels[j]}</h3>${mathBlock(a[j+1][2])}<p>${prose(esc(a[j+1][lang]))}</p><details><summary>${L('Why this step?','Чому цей крок?')}</summary><p>${prose(esc(a[j][lang]))}</p>${j>1?mathBlock(a[j][2]):''}<p>${esc(a[5][lang])}</p></details>`:`<h3>${a[0][lang]}</h3><p>${prose(esc(a[1][lang]))}</p><small>${a[5][lang]}</small>`;
  speak()
 }
 function pause(){cancelAnimationFrame(af);playing=false;cancelVoice();toggle.textContent='▶ '+L('Play','Пуск')}
 function advance(now){
  const dt=last?Math.min(120,now-last):0;last=now;
  if(hold>0)hold-=dt;
  else if(!speaker||t%1!==0){
   if(t===3){pause();return}
   const end=Math.floor(t)+1;if(dt)draw(Math.min(end,t+dt/3200));
   if(t===end)hold=4700
  }
  af=requestAnimationFrame(advance)
 }
 function jump(z){pause();const old=index;draw(z);if(old===index&&sound)speak()}
 toggle.onclick=()=>{if(playing){pause();return}if(t===3)draw(0);playing=true;last=0;hold=t===0?1100:0;toggle.textContent='Ⅱ '+L('Pause','Пауза');speak();af=requestAnimationFrame(advance)};
 voice.disabled=!synth||!window.SpeechSynthesisUtterance;
 voice.onclick=()=>{sound=!sound;voice.setAttribute('aria-pressed',sound);speak()};
 time.oninput=()=>{pause();draw(+time.value)};
 root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>jump(+b.dataset.go));
 big.onclick=()=>{if(dia.open){dia.close();return}dia.append(player);dia.showModal();big.innerHTML='×';big.setAttribute('aria-label',L('Close','Закрити'))};
 dia.onclose=()=>{root.prepend(player);big.innerHTML=icon('expand');big.setAttribute('aria-label',L('Expand','Розгорнути'));big.focus({preventScroll:true})};
 const inactive=()=>{if(document.hidden)pause()};document.addEventListener('visibilitychange',inactive);
 pause();draw([1,2,3].includes(+route()[4])?+route()[4]:0);
 return ()=>{pause();document.removeEventListener('visibilitychange',inactive);if(dia.open)dia.close()}
}
function deep18(root,i){
 const a=extensions18[i],b=analysis16[i],u=argumentsByTopic[i];
 const views=[['Intuition','Інтуїція'],['Derivation','Виведення'],['Proof','Доведення'],['Convergence','Збіжність'],['Limitations','Обмеження'],['Advanced','Поглиблено']];
 let unmount=()=>{};
 const show=k=>{
  unmount();
  const rows=u.slice(2,5).map((step,j)=>`<details ${j===0?'open':''}><summary>${j+1}. ${reasons18[i][j][lang]}</summary>${mathBlock(step[2])}<p>${prose(esc(step[lang]))}</p><a href="${url18(i,'film')}/${j+1}">${L('Animate step','Показати крок')} →</a></details>`).join('');
  root.innerHTML=`<div class="line18 tabs18">${views.map((v,j)=>`<button data-panel="${j}" aria-pressed="${j===k}">${v[lang]}</button>`).join('')}</div><div class="read18">${[
   `<h3>${u[0][lang]}</h3><div class="still18">${frame18(i,2)}</div><p>${u[5][lang]}</p><p>${u[1][lang]}</p>`,
   `<h3>${walks16[i].question[lang]}</h3>${walks16[i].steps.map((s,j)=>`<details ${!j?'open':''}><summary>${j+1} · ${esc(s.cue[lang])}</summary><div class="tex18">${math16(s.tex)}</div><p>${esc(s.hint[lang])}</p></details>`).join('')}${link18(i,'film')}`,
   `<h3>${u[0][lang]}</h3><p>${u[1][lang]}</p>${rows}`,
   `<h3>${views[3][lang]}</h3><p>${b.rate[lang]}</p><b>${L('Cost','Вартість')} · ${esc(b.cost)}</b><p>${b.use[lang]}</p>${link18(i,'order')}`,
   `<h3>${trials18[i][7+lang]}</h3><p>${b.trap[lang]}</p><p>${trials18[i][9+lang]}</p>${link18(i,'compare')}`,
   `<h3>${esc(a[lang])}</h3><div class="tex18">${math16(a[2])}</div><p>${esc(a[3+lang])}</p><p>${esc(b.use[lang])}</p><a href="${bookLink13(i,6)}">${L('Reading list','Джерела')} →</a>`
  ][k]}</div>`;
  root.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>show(+b.dataset.panel));
  unmount=mountTerms15(i,'content18')
 };show(5);return ()=>unmount()
}

function topicPicker(i,area){
  return `<label class="pick"><span class="kicker">${L('Lesson','Урок')}</span><select id="choose" aria-label="${L('Choose a lesson','Виберіть урок')}">${modules.map((m,k)=>`<optgroup label="${pad(k+1)}  ${m[lang]}">${[0,1,2].map(j=>`<option value="${linkLesson(3*k+j,area)}" ${3*k+j===i?'selected':''}>${k+1}.${j+1}  ${titles[3*k+j][lang]}</option>`).join('')}</optgroup>`).join('')}</select></label>`
}
function experiment(i){
  const a=labs[i];
  return `<section class="part" id="experiment"><h2>${L('Experiment','Експеримент')}</h2>
  <div class="lab-intro"><p>${prose(a[lang])}</p><button type="button" class="widen" aria-label="${L('Enlarge','Розгорнути')}" data-expand-lab>${icon('expand')}${L('Enlarge','Розгорнути')}</button></div>
  ${stage14(i)}<dialog id="labScope" aria-label="${L('Experiment','Експеримент')}"></dialog>
  ${i===4?`<details id="basins" class="reveal"><summary>${L('Explore Newton fractals','Дослідити фрактали Ньютона')}${icon('plus')}</summary><p>${L('Each pixel is a complex starting point. Hue identifies the root, darker shades mean slower convergence, and black means unresolved after 40 steps.','Кожен піксель є комплексною початковою точкою. Колір позначає корінь, темніші відтінки відповідають повільнішій збіжності, а чорний — відсутності результату за 40 кроків.')}</p><select id="degree" aria-label="${L('Polynomial','Поліном')}"><option value="3">z³ − 1</option><option value="4">z⁴ − 1</option></select><canvas width="780" height="490" id="fractal"></canvas></details>`:''}
  ${extraExperiment(i)}</section>`
}
function attachPlot(i){
  const s=$('#variable'),box=$('#chart'),play=$('#sweep'),a=labs[i];
  let timer=null,first14=true;
  const state=location16(i),extra=Array.from(document.querySelectorAll('#labContent [data-axis16]'));
  if(state.isLab)s.value=state.v;
  extra.forEach(input=>input.oninput=()=>{stop();state[input.dataset.axis16]=+input.value;update()});
  if(!Number.isFinite(+s.value)||+s.value<a[4]||+s.value>a[5])s.value=a[7];
  const hidden14=new Set();
  const source=i===0?$('#source15'):null;
  if(source){
    source.value=1.3;
    source.oninput=()=>{stop();update()};
    $('#tie15').onclick=()=>{
      stop();
      const h=2**(1-(+s.value)),left=Math.min(2-h,1+Math.floor((+source.value-1)/h)*h);
      source.value=left+h/2;update()
    }
  }
  const keys=$('#key');
  keys.onclick=e=>{
   const button=e.target.closest('[data-series14]');if(!button)return;
   const k=Number(button.dataset.series14),rest=keys.querySelectorAll('[data-series14][aria-pressed="true"]');
   if(hidden14.has(k))hidden14.delete(k);
   else if(rest.length>1)hidden14.add(k);
   else hidden14.clear();
   update();
   keys.querySelector('[data-series14="'+k+'"]')?.focus({preventScroll:true})
  };
  const presets=Array.from(document.querySelectorAll('[data-lab-value]'));
  presets.forEach(b=>b.onclick=()=>{if(source)source.value=1.3;s.value=b.dataset.labValue;s.oninput()});
  function update(){
    const v=+s.value,x=source?Number((+source.value).toFixed(7)):1.3,ds=i===9?guidedData16(i,v,state.k,state.angle):compute(i,v,x);
    extra.forEach(input=>{
     const key=input.dataset.axis16;input.value=state[key];
     input.parentElement.querySelector('output').textContent=state[key]+(key==='angle'?'°':'')
    });
    $('[data-return16]').href=linkLab16(i,{...state,v},true);
    $('[data-preset16]').setAttribute('aria-pressed',String(Math.abs(v-walks16[i].v)<1e-10&&x===1.3&&(i!==9||state.k===7&&state.angle===45)));
    if(source)$('#read15').textContent=String(x);
    $('#value').textContent=fmt(v);
    const size=box.closest?.('.wide-view')?box.clientWidth/2:box.clientWidth;
    const anim=first14&&size>0;
    if(anim){box.setAttribute('data-first14','');first14=false}else box.removeAttribute?.('data-first14');
    box.innerHTML=graph14(ds,size,hidden14)+plotHandles();
    markPlotSamples(box,ds.probe);
    s.style.setProperty?.('--at',100*(v-a[4])/(a[5]-a[4])+'%');
    const list=keys14(i,ds,hidden14);
    if(keys._legend14!==list){keys.innerHTML=list;keys._legend14=list}
    $('#metrics').innerHTML=ds.stats.map(([k,v])=>`<span><span>${formatIndices(k)}</span><strong>${metricValue(v)}</strong></span>`).join('');
    lab23.refresh(v,x,ds.stats);
    $('#minus').disabled=v<=a[4];$('#plus').disabled=v>=a[5];
    const index=x===1.3&&(i!==9||state.angle===45)?contrasts[i].v.findIndex(n=>Math.abs(v-n)<1e-9):-1;
    presets.forEach((b,j)=>b.setAttribute('aria-pressed',String(index===j)));
    const note=$('#conclusion');note.hidden=index<0;
    if(index>=0)note.innerHTML=prose(esc(contrasts[i].words[index][lang]));
    if(i===9){
      const f=power16(v,state.k,state.angle);
      note.hidden=false;note.textContent=L('After '+state.k+' steps the angle to the first axis is '+val16(Math.abs(f.angle))+'°. ', 'Через '+state.k+' кроків кут із першою віссю дорівнює '+val16(Math.abs(f.angle))+'°. ')+
       (Math.abs(state.angle)===90?L('The initial vector has no first component.','Стартовий вектор не має першої компоненти.'):v===4?L('Every direction is an eigendirection.','Кожний напрям є власним.'):Math.abs(f.t)<.01?L('The slope magnitude is below 0.01.','Модуль нахилу менший за 0,01.'):L('The slope magnitude is still at least 0.01.','Модуль нахилу ще не менший за 0,01.'))
    }
    if(source&&index===-1){
      const [[,h],[,fl],[,err]]=ds.stats;
      const tie=err===h/2;
      const explanation=err===0?L('x is a grid point. Rounding leaves it unchanged.','Число x лежить на сітці. Округлення його не змінює.'):
       tie?L('Both neighbors are equally close. The last bit of '+fl+' is 0, so the even rule selects it.','Обидва сусіди однаково близькі. Останній біт числа '+fl+' дорівнює 0, тому правило округлення до парного вибирає його.'):
       L('The nearest grid point is '+fl+'. The amber segment is shorter than half a step.','Найближчий вузол сітки дорівнює '+fl+'. Жовтий відрізок коротший за половину кроку.');
      note.hidden=false;note.textContent=explanation
    }
  }
  function refreshButton(){
    const name=timer===null?L('Play','Відтворити'):L('Pause','Пауза');
    play.innerHTML=icon(timer===null?'play':'pause')+'<span>'+name+'</span>';label(play,name)
  }
  function stop(){
    if(timer!==null){clearInterval(timer);timer=null;refreshButton();save('parameter'+i,+s.value)}
  }
  function step(direction){
    const min=a[4],max=a[5],h=a[6],k=Math.round((+s.value-min)/h)+direction;
    s.value=+Math.min(max,Math.max(min,min+k*h)).toPrecision(12);update();
    if(timer===null)save('parameter'+i,+s.value)
  }
  if(extensions[i])attachExtra(i);
  s.oninput=()=>{stop();save('parameter'+i,+s.value);update()};
  $('#minus').onclick=()=>{stop();step(-1)};$('#plus').onclick=()=>{stop();step(1)};
  play.onclick=()=>{
    if(timer!==null){stop();return}
    if(+s.value>=a[5]){s.value=a[4];update()}
    timer=setInterval(()=>{step(1);if(+s.value>=a[5])stop()},Math.max(55,Math.min(970,8500*a[6]/(a[5]-a[4]))));
    refreshButton()
  };
  $('[data-preset16]').onclick=()=>{stop();if(source)source.value=1.3;state.k=7;state.angle=45;if(i===9)state.step=2;s.value=walks16[i].v;update()};
  $('#restore').onclick=()=>{stop();if(source)source.value=1.3;Object.assign(state,location16(i));s.value=state.isLab?state.v:a[7];if(!state.isLab)save('parameter'+i,+s.value);update()};
  if(i===4){const run=()=>{if($('#basins').open)fractal($('#fractal'),+$('#degree').value)};$('#basins').ontoggle=run;$('#degree').onchange=run}
  const lab23=mountLab23(i,s,state,stop,update);
  update();refreshButton();let lastWidth=box.clientWidth;
  const ro=new ResizeObserver(()=>{if(box.clientWidth!==lastWidth){lastWidth=box.clientWidth;update()}});ro.observe(box);
  return ()=>{stop();ro.disconnect();lab23.dispose()}
}
function codePane(i){
  return `<section class="part" id="program"><h2>${L('Code example','Приклад коду')}</h2>
    <p id="instructions"></p><button type="button" data-save25></button><div class="editor">
    <div class="row tabs"><div><button id="py">Python</button><button id="js">JavaScript</button><button id="mat">MATLAB</button></div>
    <button id="copy">${L('Copy','Копіювати')}</button></div>
    <textarea id="code" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" wrap="off" aria-label="${L('Code editor','Редактор коду')}"></textarea>
    <div class="row commands"><button class="plain" id="resetcode">${icon('rotate')}${L('Reset code','Відновити код')}</button>
    <button class="primary" id="run">${icon('play')}${L('Run code','Запустити')}</button></div>
    <div id="console"><div class="kicker">${L('Output','Результат')}</div><pre id="out" aria-live="polite"></pre></div></div></section>`
}
// Execute edits in an opaque-origin frame with a time-limited worker and no network.
function execute(source,emit){
  const frame=document.createElement('iframe');frame.hidden=true;
  frame.setAttribute('sandbox','allow-scripts');frame.title='Numerics';
  let timer,finished=false;
  function clean(){finished=true;clearTimeout(timer);window.removeEventListener('message',receive);frame.remove()}
  function receive(e){
    if(e.source!==frame.contentWindow||!e.data||finished)return;
    if(e.data.ready){frame.contentWindow.postMessage({source},'*');return}
    if(typeof e.data.output==='string'){emit(e.data.output.slice(0,30000),!!e.data.failed);clean()}
  }
  window.addEventListener('message',receive);
  const bridge=function(){
    const begin=function(){
      const output=[];
      let len=0;
      const format=x=>{if(typeof x==='number')return String(x);if(typeof x==='object'){try{return JSON.stringify(x)}catch{}}return String(x)};
      const log=(...a)=>{if(len>=28000)return;const s=a.map(format).join(' ').slice(0,3000);output.push(s);len+=s.length+1};
      self.console={log,info:log,warn:log,error:log,table:log};self.print=log;
      self.finish=(e)=>postMessage({output:output.join('\n')+(e?'\n'+e:''),failed:!!e});
    };
    window.onmessage=e=>{
      if(e.source!==parent||typeof e.data?.source!=='string')return;
      const send=(output,failed)=>parent.postMessage({output,failed},'*');
      try{
        const text='("use strict");('+begin.toString()+')();\ntry {\n'+e.data.source+'\n;self.finish()\n} catch(reason) {self.finish(String(reason))}';
        const url=URL.createObjectURL(new Blob([text],{type:'text/javascript'})),worker=new Worker(url);
        worker.onmessage=event=>{if(typeof event.data?.output==='string')send(event.data.output,!!event.data.failed);worker.terminate();URL.revokeObjectURL(url)};
        worker.onerror=event=>{send(event.message||'JavaScript error',true);worker.terminate();URL.revokeObjectURL(url)}
      }catch(err){send(String(err),true)}
    };
    parent.postMessage({ready:true},'*')
  };
  frame.srcdoc=`<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' blob:; worker-src blob:; connect-src 'none'"><script>(${bridge.toString()})()<\/script>`;
  timer=setTimeout(()=>{if(!finished){clean();emit(L('Stopped after 4 seconds. Check the loop bounds or browser permissions.','Зупинено через 4 секунди. Перевірте межі циклів або дозволи браузера.'),true)}},4000);
  document.body.append(frame);return clean
}
function attachEditor(i){
  const input=$('#code'),run=$('#run'),output=$('#out'),copy=$('#copy');let stop=()=>{},delay;
  const key=()=>mode+'-text-'+i;
  const silent=()=>L('Run the example to see the result.','Запустіть приклад, щоб побачити результат.');
  const text=()=>mode==='py'?python16[i]:programs[i][mode==='js'?0:1];
  function populate(){
    stop();run.disabled=false;const js=mode==='js',py=mode==='py';run.hidden=$('#console').hidden=mode==='mat';
    $('#py').setAttribute('aria-pressed',py);
    $('#js').setAttribute('aria-pressed',js);$('#mat').setAttribute('aria-pressed',mode==='mat');
    input.dataset.draft25=key();input.value=read(key(),text());input.rows=Math.min(12,Math.max(6,input.value.split('\n').length));
    input.setAttribute('aria-label',L('Code editor','Редактор коду')+' · '+(py?'Python':js?'JavaScript':'MATLAB'));
    $('#instructions').textContent=py?L('Python runs here with the standard library. The first run loads about 14 MB. Press Ctrl or ⌘ + Enter to run.','Python працює у браузері зі стандартною бібліотекою. Перший запуск завантажить близько 14 МБ. Натисніть Ctrl або ⌘ + Enter для запуску.'):js?L('Edit the example and run it here. Use console.log to display values. Ctrl or ⌘ + Enter runs the code.','Змінюйте код і запускайте тут. Виводьте значення через console.log. Для запуску натисніть Ctrl або ⌘ + Enter.'):L('Copy this script into MATLAB or MATLAB Online to run it. The JavaScript tab runs directly here.','Скопіюйте цей скрипт у MATLAB або MATLAB Online для запуску. На вкладці JavaScript код працює тут.');
    output.className='';output.textContent=silent()
  }
  $('#py').onclick=()=>{mode='py';populate()};
  $('#js').onclick=()=>{mode='js';populate()};$('#mat').onclick=()=>{mode='mat';populate()};
  input.oninput=()=>{save(key(),input.value);output.textContent=silent();output.className=''};
  $('#resetcode').onclick=()=>{if(input.value===text()||confirm(L('Replace your edits with the original example?','Замінити ваші зміни початковим прикладом?'))){save(key(),text());populate()}};
  copy.onclick=async()=>{
    let ok=false;try{await navigator.clipboard.writeText(input.value);ok=true}catch{input.focus();input.select();try{ok=document.execCommand('copy')}catch{}}
    copy.textContent=ok?L('Copied','Скопійовано'):L('Use Ctrl / ⌘ + C','Натисніть Ctrl / ⌘ + C');clearTimeout(delay);delay=setTimeout(()=>copy.textContent=L('Copy','Копіювати'),2000)
  };
  run.onclick=()=>{stop();run.disabled=true;output.textContent=mode==='py'&&!pythonFiles16?L('Loading Python…','Завантажуємо Python…'):L('Running…','Виконання…');
    stop=(mode==='py'?runPython16:execute)(input.value,(s,failed)=>{run.disabled=false;setTimeout(()=>account24.settle(),0);output.className=failed?'bad':'';output.textContent=s||L('Finished without output.','Завершено без виводу.')})
  };
  input.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&mode!=='mat'){e.preventDefault();run.click()}};
  populate();return ()=>{stop();clearTimeout(delay)}
}
function answerValue(s){
  const p=s.trim().replaceAll('−','-').replaceAll(',','.').split('/').map(z=>z.trim());
  if(p.length>2||p.some(z=>!/^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$/.test(z)))return NaN;
  return +p[0]/(p.length===2?+p[1]:1)
}
function exerciseBox(id,prompt,hint,solution){
 const answer=read('answer-'+id,'');
 return `<p id="q${id}">${prompt}</p>
    <form data-question="${id}"><input aria-labelledby="q${id}" name="answer" placeholder="${L('Decimal or fraction','Дріб або число')}" autocomplete="off" required value="${esc(answer).replaceAll('"','&quot;')}"><button class="primary">${L('Check answer','Перевірити')}</button></form>
    <div role="status" class="feedback">${solved.includes(id)&&isRight(id,answerValue(answer))?L('Solved ✓','Розв’язано ✓'):''}</div>
    ${reveal(L('Hint','Підказка'),hint)}${detailedSolution(id%100,id>=100?1:0)}`
}
function application(i,staticMode=false){
 const a=cases[i][lang].map(prose);
 return `<div class="application"><div class="kicker">${L('Application','Застосування')}</div><h3>${a[0]}</h3>${staticMode?`<p>${a[1]}</p>${reveal(L('Hint','Підказка'),a[2])}${detailedSolution(i,1,true)}`:exerciseBox(i+100,a[1],a[2],a[3])}</div>`
}
function problems(i,standalone=false){
  const a=lessonText(i);
  return `<section class="part questions" id="questions-${i}">
    ${standalone?`<a class="kicker under" href="${linkLesson(i)}">${Math.floor(i/3)+1}.${i%3+1} · ${titles[i][lang]}</a>`:`<h2>${L('Practice','Задачі')}</h2>`}
    <h3>${L('Calculate','Обчисліть')}</h3>${exerciseBox(i,a[5],a[6],a[7])}
    ${application(i)}
    <h3>${L('Reasoning problem','Задача на міркування')}</h3><p>${a[8]}</p>
    ${detailedSolution(i,2)}</section>`
}
function reveal(title,s){return `<details class="reveal"><summary>${title}${icon('plus')}</summary><p>${s}</p></details>`}
function isRight(i,n){const exact=i>=100?cases[i-100][2]:notes[i][2];return Number.isFinite(n)&&Math.abs(exact-n)<=Math.max(1e-10,Math.abs(exact)*.0005)}
function wireProblems(){
  document.querySelectorAll('[data-scratch25]').forEach(input=>{
    const k=input.dataset.scratch25;input.dataset.draft25=k;
    input.value=read(k,'');input.oninput=()=>save(k,input.value)
  });
  const host=document.querySelector('.questions');
  if(host)host.insertAdjacentHTML('beforeend','<button type="button" data-save25></button>');
  wireSteps();
  document.querySelectorAll('form[data-question]').forEach(f=>{
    const i=+f.dataset.question,s=f.nextElementSibling,answer=f.elements?.answer||f.answer;
    answer.dataset.draft25='answer-'+i;
    answer.oninput=()=>{s.textContent='';save('answer-'+i,answer.value)};
    f.onsubmit=e=>{e.preventDefault();const n=answerValue(answer.value),right=isRight(i,n);
      s.className='feedback'+(right?'':' bad');
      s.textContent=right?L('Correct. Compare your steps with the solution below.','Правильно. Звірте свої кроки з розв’язанням нижче.'):Number.isFinite(n)?L('Try again. Keep at least four significant digits or use a fraction.','Спробуйте ще раз. Залиште хоча б чотири значущі цифри або введіть дріб.'):L('Enter a finite number or a fraction such as 2/3.','Введіть скінченне число або дріб, наприклад 2/3.');
      if(Number.isFinite(n))attempt19(i%100,i>=100?-1:0,n,'lesson',right);
      if(right&&!solved.includes(i)){solved.push(i);save('solved',solved);
       document.querySelectorAll('[data-tally]').forEach(el=>{const j=+el.dataset.tally;el.textContent=(Number(solved.includes(j))+Number(solved.includes(j+100)))+' / 2'});
       if($('#score'))$('#score').textContent=score()}
    }
  })
}
const score=()=>solved.length+' / 60 '+L('calculations solved','обчислень виконано');


'use strict';

// Keep the existing nodes, including glossary triggers and each student's inputs.
function switch23(names,title,change){
 const bar=document.createElement('div');
 bar.className='switch23';
 bar.setAttribute('role','group');
 bar.setAttribute('aria-label',title);
 const buttons=names.map((name,k)=>{
  const button=document.createElement('button');
  button.type='button';button.textContent=name;
  button.onclick=()=>select(k);
  button.onkeydown=e=>{
   const delta={ArrowRight:1,ArrowLeft:-1,Home:-k,End:names.length-1-k}[e.key];
   if(delta===undefined)return;
   e.preventDefault();
   const next=(k+delta+names.length)%names.length;
   buttons[next].focus({preventScroll:true});select(next)
  };
  bar.append(button);return button
 });
 function select(at){
  buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===at)));
  change(at)
 }
 select(0);
 return bar
}

function deck23(before,groups,names){
 if(!before||groups.length<2||groups.some(g=>!g.length))return;
 const bar=switch23([...names,L('All','Усе')],L('Show part of the explanation','Показати частину пояснення'),at=>{
  groups.forEach((g,k)=>g.forEach(n=>n.classList.toggle('hidden23',at!==groups.length&&at!==k)))
 });
 before.before(bar)
}
function mountLesson23(i,id){
 if(id==='theory'){
  const lead=$('#theory .theory-lead');
  if(!lead)return;
  const book=lead.parentElement,items=Array.from(book.children);
  const start=items.indexOf(lead),eq=items.findIndex(e=>e.matches('.formula')),end=items.findIndex(e=>e.matches('.interpret,.bridge13'));
  if(eq<=start||end<=eq)return;
  book.classList.add('overview23');
  deck23(lead,[items.slice(start,eq),items.slice(eq,end),items.slice(end)],
   [L('Idea','Ідея'),L('Formula','Формула'),L('Check','Перевірка')])
 }
 if(id==='further'){
  const notes=Array.from(document.querySelectorAll('#further .notes16 section'));
  if(notes.length===3)deck23(notes[0],notes.map(n=>[n]),[L('Conditions','Умови'),L('Limits','Межі'),L('Practice','Практика')]);
  const studio=$('#studio16');
  if(studio){
   const bar=switch23([L('Graph','Графік'),L('Derivation','Виведення'),L('Both','Разом')],L('Graph and formula','Графік і формула'),at=>{
    studio.dataset.pair23=at;
    if(at===1&&studio.querySelector('[data-sweep16]')?.getAttribute('aria-label')===L('Pause','Пауза'))studio.querySelector('[data-sweep16]').click()
   });
   studio.querySelector('h3').after(bar)
  }
  const body=$('#further .depth-body');
  if(!body)return;
  const list=Array.from(body.children),why=list.findIndex(e=>e.matches('h4')),ex=list.findIndex(e=>e.matches('.depth-case'));
  if(why>0&&ex>why)deck23(list[0],[list.slice(0,why),list.slice(why,ex),list.slice(ex)],
   [L('Setup','Умова'),L('Derivation','Виведення'),L('Example','Приклад')])
 }
 if(id==='example'){
  const ol=$('#example ol'),steps=Array.from(ol.children);
  steps.forEach((li,k)=>li.value=k+1);
  deck23(ol,steps.map(s=>[s]),steps.map((s,k)=>L('Step ','Крок ')+(k+1)))
 }
 if(id==='algorithm'){
  for(const tools of document.querySelectorAll('#algorithm .algorithm-tools'))tools.parentElement.append(tools);
 }
}

function tick23(v){
 if(!Number.isFinite(v))return '—';
 if(v===0)return '0';
 return Math.abs(v)>=1e5||Math.abs(v)<.001?v.toExponential(2).replace(/\.?0+e/,'e').replace('e+','e'):String(+v.toPrecision(4))
}

// All samples use the lesson's own computation at legal slider positions.
// Reuse the series as the main slider moves. Insert the exact active point
// even when a long parameter range was sampled at a coarser resolution.
function sweep23(i,x,state){
 const [,,,,min,max,step]=labs[i];
 const steps=Math.round((max-min)/step),count=Math.min(steps,100);
 return Array.from({length:count+1},(_,j)=>{
  const t=snap16(i,min+step*Math.round(j*steps/count));
  const d=i===9?guidedData16(i,t,state.k,state.angle):compute(i,t,x);
  return {t,stats:d.stats}
 })
}

function drawTrend23(target,rows,active,ref,col,log){
 const W=Math.max(242,target.clientWidth||480),H=Math.round(Math.min(320,Math.max(205,W*.49)));
 const left=72,right=W-21,top=18,bottom=H-32;
 const min=rows[0].t,max=rows[rows.length-1].t;
 const val=row=>row.stats[col]?.[1];
 const data=rows.filter(row=>row.t!==active.t&&row.t!==ref?.t);
 if(ref&&ref.t!==active.t)data.push(ref);
 data.push(active);data.sort((a,b)=>a.t-b.t);
 const x=t=>left+(right-left)*(t-min)/(max-min);
 const f=v=>log?Math.log10(v):v,inv=z=>log?10**z:z;
 const values=data.map(val).filter(Number.isFinite).map(f);
 let lo=values.length?Math.min(...values):0,hi=values.length?Math.max(...values):1;
 const pad=lo===hi?Math.max(.01,Math.abs(lo)*.05):(hi-lo)*.055;
 const nonnegative=!log&&lo>=0,nonpositive=!log&&hi<=0;
 lo-=pad;hi+=pad;
 if(nonnegative&&!nonpositive)lo=Math.max(0,lo);
 if(nonpositive&&!nonnegative)hi=Math.min(0,hi);
 const y=v=>bottom-(bottom-top)*(f(v)-lo)/(hi-lo);
 const line=(x1,y1,x2,y2,stroke,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" ${dash}/>`;
 const label=(x,y,value,anchor)=>`<text x="${x}" y="${y}" fill="#cbdbf8" text-anchor="${anchor}" font-size="12">${value}</text>`;
 let grid='',curve='',dots='',join=false;
 // Prefer readable multiples on the y axis. Log ticks are spaced in decades.
 const raw=(hi-lo)/4,unit=10**Math.floor(Math.log10(raw));
 const interval=[1,1.5,2,2.5,3,4,5,6,8,10].find(n=>n>=raw/unit)||10;
 const stride=unit*interval;
 const first=Math.ceil(lo/stride);
 for(let j=0;j<=5;j++){
  const z=(first+j)*stride;if(z>hi+stride*1e-9)break;
  const py=bottom-(bottom-top)*(z-lo)/(hi-lo);
  const text=tick23(inv(z));
  grid+=line(left,py,right,py,'#c3deff30')+label(left-8,py+4,text.length>8?inv(z).toExponential(1):text,'end')
 }
 const nt=W<425?2:4;
 for(let j=0;j<=nt;j++){
  const t=rows[Math.round(j*(rows.length-1)/nt)].t;
  grid+=line(x(t),top,x(t),bottom,'#c3deff1c')+label(x(t),bottom+21,tick23(t),'middle')
 }
 if(!log&&lo<0&&hi>0)grid+=line(left,y(0),right,y(0),'#bed9ff77');
 for(const p of data){
  const v=val(p);
  if(!Number.isFinite(v)){join=false;continue}
  const px=x(p.t),py=y(v);
  curve+=(join?'L':'M')+px+','+py;join=true;
  if(data.length<34)dots+=`<circle cx="${px}" cy="${py}" r="3.2" fill="#90edff"/>`
 }
 function mark(row,color,r){
  if(!row||!Number.isFinite(val(row)))return '';
  const cx=x(row.t),cy=y(val(row));
  return line(cx,top,cx,bottom,color,'stroke-dasharray="4 4"')+`<circle cx="${cx}" cy="${cy}" r="${r+5}" fill="${color}" fill-opacity=".18"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#122746" stroke="${color}" stroke-width="3"/>`
 }
 const empty=values.length?'':label((left+right)/2,H/2,L('No finite values','Немає скінченних значень'),'middle');
 target.innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${grid}<path d="${curve}" stroke="#62e7ef" stroke-width="2.7" stroke-linejoin="round" fill="none"/>${dots}${mark(ref,'#ffd36d',8)}${mark(active,'#81fbff',5)}${empty}</svg>`;
 target.setAttribute('aria-valuenow',active.t);
 target.setAttribute('aria-valuetext',`${active.t}, ${active.stats[col][0]} ${tick23(val(active))}`);
 return [left,right]
}

function mountLab23(i,slider,state,stop,update){
 const host=$('#labContent'),layout=host.querySelector('.layout14'),stage=host.querySelector('.stage14');
 const intro=$('#experiment .lab-intro'),guide=host.querySelector('.explain14'),metrics=$('#metrics');
 const trend=document.createElement('div');
 trend.className='trend23';
 trend.innerHTML=`<div class="measure23">
  <select aria-label="${L('Quantity on the vertical axis','Величина на вертикальній осі')}"></select>
  <output></output><button type="button" aria-label="${L('Logarithmic scale','Логарифмічна шкала')}" title="${L('Logarithmic scale','Логарифмічна шкала')}" aria-pressed="false">log</button></div>
  <div class="graph23" tabindex="0" role="slider" aria-label="${esc(labs[i][lang+2])}" aria-valuemin="${slider.min}" aria-valuemax="${slider.max}"></div>
  <div class="hint23"><b>${esc(labs[i][lang+2])}</b> · <span>${L('Drag or use ← →','Тягніть точку або ← →')}</span></div>`;
 stage.querySelector('.plot-scroll').after(trend);
 const graph=trend.querySelector('.graph23'),pick=trend.querySelector('select'),out=trend.querySelector('output'),logs=trend.querySelector('button');
 const controls=host.querySelector('.panel14');
 const pin=document.createElement('button');
 pin.type='button';pin.className='pin23';
 pin.setAttribute('aria-pressed','false');
 pin.innerHTML=nmGlyph('layers')+`<span>${L('Save for comparison','Зберегти для порівняння')}</span>`;
 metrics.after(pin);
 guide.firstElementChild.prepend(intro.querySelector('p'));
 guide.firstElementChild.append(controls.querySelector('.jump14'));
 guide.classList.add('guide23');
 let mode=0,series=[],key='',current=null,ref=null,scale=null,bounds=[];
 function showTrend(){
  if(!current||mode!==1)return;
  if(key!==current.key){key=current.key;series=sweep23(i,current.x,state)}
  const col=pick.selectedIndex;
  const values=series.map(row=>row.stats[col]?.[1]).concat(current.stats[col][1]);
  const base=ref?.key===key?ref:null;
  if(base)values.push(base.stats[col][1]);
  const finite=values.filter(Number.isFinite),low=Math.min(...finite),high=Math.max(...finite);
  const possible=low>0&&high>low;
  const log=possible&&(scale??high/low>=1000);
  logs.hidden=!possible;
  logs.setAttribute('aria-pressed',String(log));
  out.innerHTML=metricValue(current.stats[col][1]);
  bounds=drawTrend23(graph,series,current,base,col,log)
 }
 function refresh(t,x,stats){
  current={t,x,stats,key:JSON.stringify([x,state.k,state.angle])};
  if(!pick.length){
   stats.forEach(([name],j)=>pick.add(new Option(name,j)));
   pick.selectedIndex=({2:1,6:1,9:2,10:0,12:1,13:1,25:1})[i]??(stats.length-1)
  }
  stats.forEach(([name],j)=>{if(pick.options[j].text!==name)pick.options[j].text=name});
  if(ref){
   Array.from(metrics.children).forEach((cell,j)=>{
    const [name,v]=ref.stats[j];
    cell.insertAdjacentHTML('beforeend',`<small class="ref23">${name!==stats[j][0]?esc(name)+' · ':L('Saved ','Було ')}${metricValue(v)}</small>`)
   })
  }
  showTrend()
 }
 pin.onclick=()=>{
  stop();
  ref=ref?null:current;
  pin.setAttribute('aria-pressed',String(!!ref));
  pin.querySelector('span').textContent=ref?L('Clear comparison','Скинути порівняння'):L('Save for comparison','Зберегти для порівняння');
  update()
 };
 pick.onchange=()=>{scale=null;showTrend()};
 logs.onclick=()=>{scale=logs.getAttribute('aria-pressed')!=='true';showTrend()};
 function input(t){
  const v=snap16(i,t);
  if(v!==+slider.value){slider.value=v;slider.oninput()}
 }
 graph.onkeydown=e=>{
  const a=labs[i],v=+slider.value;
  const next={ArrowRight:v+a[6],ArrowUp:v+a[6],ArrowLeft:v-a[6],ArrowDown:v-a[6],Home:a[4],End:a[5]}[e.key];
  if(next!==undefined){e.preventDefault();stop();input(next)}
 };
 function drag(e){
  const [l,r]=bounds,f=(e.clientX-graph.getBoundingClientRect().left-l)/(r-l);
  input(+slider.min+f*(slider.max-slider.min))
 }
 graph.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return;
  stop();graph.setPointerCapture(e.pointerId);drag(e)
 };
 graph.onpointermove=e=>{if(graph.hasPointerCapture(e.pointerId))drag(e)};
 const views=switch23([L('Model','Модель'),L('Trend','Динаміка'),L('Guide','Пояснення')],L('Experiment view','Режим експерименту'),at=>{
  mode=at;
  host.dataset.mode23=String(mode);
  if(!current)return;
  stop();update()
 });
 layout.before(views);
 // Keep the same controls in the enlarged dialog, including keyboard access.
 const ro=new ResizeObserver(()=>showTrend());ro.observe(graph);
 return {refresh,dispose(){ro.disconnect()}}
}

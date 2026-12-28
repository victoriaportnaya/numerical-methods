const imports18=`import numpy as np
from scipy import optimize as opt, linalg as la, integrate, interpolate as itp`;
const browserPlots18=`import json
def plot(x,y,label="y"):
    pts=np.column_stack([np.asarray(list(x),dtype=float),np.asarray(list(y),dtype=float)])
    if not len(pts) or pts.shape[1]!=2 or not np.isfinite(pts).all():
        raise ValueError("Expected finite x, y")
    ids=np.linspace(0,len(pts)-1,min(180,len(pts)),dtype=int)
    print("__graph18"+json.dumps([str(label)[:45],pts[ids].tolist()],separators=(',',':')))
def image(a):
    data=np.clip(np.asarray(a)*255,0,255).astype(np.uint8)
    if data.ndim!=2 or data.shape[0]>120 or data.shape[1]>140:
        raise ValueError("Expected a grayscale image up to 120x140")
    import base64
    print("__img18"+json.dumps([list(data.shape),base64.b64encode(data.tobytes()).decode()]))`;
const jupyterPlots18=`import matplotlib.pyplot as plt
def plot(x,y,label="y"):
    plt.plot(list(x),list(y),label=label)
    plt.grid(alpha=.25)
    plt.legend()
def image(a):
    plt.figure()
    plt.imshow(a,cmap="gray",vmin=0,vmax=1)
    plt.axis("off")`;
function projectsView18(root,i){
 const idx=Number(route()[4])-1,p=projects18[idx];
 if(p){
  root.innerHTML=`<div class="line18">${link18(i,'project',L('All projects','Усі проєкти'))} ${p[2].split(' ').map(n=>`<a href="#lesson/${n}/theory/1">${L('Lesson','Урок')} ${n}</a>`).join('')}</div><h3>${p[lang]}</h3><p>${p[3+lang]}</p><details><summary>${L('Research assignment','Завдання дослідження')}</summary><p>${p[5+lang]} ${L('Submit the notebook, a comparison plot, a table of errors and one paragraph on limitations.','Підготуйте блокнот, порівняльний графік, таблицю похибок та абзац про обмеження.')}</p></details><div class="project18"></div>`;
  return notebook18(root.querySelector('.project18'),i,idx)
 }
 root.innerHTML=`<p>${L('Eight reproducible experiments with synthetic data. Edit the code, run the model and export your work.','Вісім відтворюваних дослідів на синтетичних даних. Редагуйте код, запускайте модель та експортуйте результати.')}</p><div class="cards18">${projects18.map((p,j)=>`<a href="${url18(i,'project')}/${j+1}"><small>${pad(j+1)} · ${p[2].split(' ').join(' / ')}</small><b>${p[lang]} ↗</b><span>${p[3+lang]}</span></a>`).join('')}</div>`
}
function prompt18(i){
 const template=families18[i][1+lang];
 const question=template.replace(', n = @.', '.').replace('n = @','n').replaceAll('@','n');
 return question+' '+L('Implement solve(n) for n ∈ {2,…,9}.','Реалізуйте solve(n) для n ∈ {2,…,9}.')
}
// The two named intermediates match the guided trainer for each topic.
const formula20=`
bits = n - 1|gap = 2.0**(-bits)|gap / 2
value = 2**n|slope = n * 2**(n-1)|abs(2 * slope / value)
r = n / 2|factor = 0.5 * (1 - 0.5)|r * factor
parts = 2**n|width = 8 / parts|width / 2
residual = 1**2 - n|correction = residual / 2|1 - correction
left = -n|slope = ((16 - n) - left) / 4|-left / slope
pivot = max(1, n)|below = min(1, n)|below / pivot
separate = n|reused = 1|separate - reused
product = (n / 10)**2|eigenvalue = product**0.5|abs(eigenvalue)
ratio = 2 / 4|previous = ratio**(n - 1)|previous * ratio
rhs = -n|s2 = rhs / 2|-s2 / 2
z = (1 + n) - 1|square = 2 * z|square**0.5
fraction = (1 - 0) / (2 - 0)|change = n - 0|0 + fraction * change
left = n - 0|change = (0 - n) - left|6 * change / 4
total = sum([0, 0, n])|count = len([0, 0, n])|total / count
h = 1 / n|delta = (1 + h)**3 - (1 - h)**3|delta / (2 * h)
h = 1 / n|excess = n * h**3 / 6|1/3 + excess
node_squared = 1 / 3|value = n * node_squared|2 * value
slope = -n * 1|change = 0.2 * slope|1 + change
predictor = 1 + 1/n|mean_slope = (1 + predictor) / 2|1 + mean_slope/n
h = 1 / n|v_half = 0 - h * 1 / 2|1 + h * v_half
delta = n - 1|length = 2 - 0|delta / length
total = sum([0, 0, 0, n])|neighbors = 4|total / neighbors
top = 1 - n|bottom = 1 + n|top / bottom
dot = n * 1 + 0 * 1|norm = (1**2 + 1**2)**0.5|dot / norm
second = n**2|third = 1**2|(second + third)**0.5
rr = 1**2 + 1**2|pAp = 1 + n|rr / pAp
tau = (5**0.5 - 1) / 2|previous = tau**(n - 1)|previous * tau
curvature = n|exact_step = 1 / curvature|2 * exact_step
count = n**2|variance = 1 / count|variance**0.5
`.trim().split('\n').map(line=>line.split('|'));
function demo20(i){
 const [first,second,result]=formula20[i],a=first.split(' ')[0],b=second.split(' ')[0];
 return `def solve(n, trace=False):
    ${first}
    ${second}
    if trace:
        print("${a} =", ${a})
        print("${b} =", ${b})
    return ${result}

print("solve(4) =", solve(4, trace=True))`
}
function reference20(i){
 return `def reference(n):
    return ${exercise18(i,4).ref}`
}
function cells18(i,project=-1,exercise=false){
 if(project>=0)return [projects18[project][7]];
 const starter=`def solve(n):
    # TODO
    raise NotImplementedError("solve(n)")`;
 return [exercise?starter:demo20(i),`${reference20(i)}

xs = list(range(2, 10))
ys = [float(solve(n)) for n in xs]
ref = [float(reference(n)) for n in xs]
errors = np.abs(np.array(ys) - ref)
print("max |solve − NumPy/SciPy| =", max(errors))
plot(xs, ys, "solve")
plot(xs, ref, "NumPy / SciPy")`,`for n, y, target, error in zip(xs, ys, ref, errors):
    print(f"{n}    {y:.8g}    {target:.8g}    {error:.2e}")`]
}
function checks20(i,standalone=false){
 const expected=Array.from({length:8},(_,k)=>exercise18(i,k+2).value);
 return `import numpy as _np
import json as _json
from numbers import Real as _Real
_expected = ${JSON.stringify(expected)}
_results = []
for _n, _expected_y in enumerate(_expected, 2):
    try:
        _value = solve(_n)
        if isinstance(_value, (bool, _np.bool_)) or not isinstance(_value, _Real):
            raise TypeError("solve(n) must return one real number")
        _y = float(_value)
        if not _np.isfinite(_y):
            raise ValueError("NaN / inf")
        _ok = bool(_np.isclose(_y, _expected_y, rtol=1e-6, atol=1e-10))
        _results.append([_n, _y, _expected_y, _ok])
    except Exception as _exc:
        _results.append([_n, type(_exc).__name__, _expected_y, False])
${standalone?`for _n, _y, _target, _ok in _results:
    print(_n, _y, _target, "OK" if _ok else "×")
assert all(row[3] for row in _results)
print("8 / 8")`:`print("__tests20" + _json.dumps(_results))`}`
}
const file20=(i,kind,ext)=>'Numerics-'+pad(i+1)+'-'+(lang?'uk':'en')+(kind?'-'+kind:'')+'.'+ext;
function notebookFile20(i,codes,project=-1,exercise=false){
 const p=projects18[project];
 const md=source=>({cell_type:'markdown',metadata:{},source});
 const cell=(source,kind)=>({cell_type:'code',metadata:kind?{numerics:kind}:{},source,outputs:[],execution_count:null});
 const intro=p?p[3+lang]+'\n\n'+p[5+lang]:prompt18(i);
 const steps=p?'':'\n\n'+checkpoints19(i,4).slice(0,2).map((s,j)=>`${j+1}. ${s.q}`).join('\n');
 const cells=[md('# '+(p?p[lang]:titles[i][lang])+'\n\n'+intro+(p?'':('\n\n**n = 4**'+steps))+'\n\n'+L('Run the cells in order. Requires NumPy, SciPy and Matplotlib.','Виконайте комірки за порядком. Потрібні NumPy, SciPy та Matplotlib.')),
 cell(imports18+'\n'+jupyterPlots18,'setup')];
 codes.forEach((v,j)=>{
  if(exercise&&j===0)cells.push(md(L('Replace the TODO with your algorithm. Return one finite number.','Замініть TODO власним алгоритмом. Поверніть одне скінченне число.')));
  if(exercise&&j===1)cells.push(md(L('Compare your result with the library computation.','Зіставте результат з обчисленням за допомогою бібліотеки.')));
  cells.push(cell(v))
 });
 if(!p)cells.push(md('## '+L('Automatic tests','Автоматичні тести')+' · n = 2,…,9'),cell(checks20(i,true),'tests'));
 return {nbformat:4,nbformat_minor:4,metadata:{kernelspec:{name:'python3',language:'python',display_name:'Python 3'},numerics:{lesson:i+1,project:project+1}},cells}
}
function export20(i,codes,project=-1,exercise=false){
 const kind=project>=0?'project-'+pad(project+1):exercise?'exercise':'notebook';
 download18(JSON.stringify(notebookFile20(i,codes,project,exercise),null,2),'application/x-ipynb+json',file20(i,kind,'ipynb'))
}
function readCells20(text){
 const data=JSON.parse(text);
 if(data.nbformat!==4||!Array.isArray(data.cells))throw Error();
 const cells=data.cells.filter(c=>c.cell_type==='code'&&!['setup','tests'].includes(c.metadata?.numerics)).map(c=>Array.isArray(c.source)?c.source.join(''):c.source);
 if(!cells.length||cells.length>32||!cells.every(s=>typeof s==='string'&&s.length<=60000))throw Error();
 return cells
}

function rowLabels21(table){
 const labels=Array.from(table.tHead.rows[0].cells,th=>th.textContent);
 for(const row of table.tBodies[0].rows){
  for(const [k,cell] of Array.from(row.cells).entries())cell.dataset.label=labels[k]
 }
}
// Only structure the standard four-column trace. Preserve arbitrary print output verbatim.
function trace21(host,body){
 const rows=body.split('\n').map(line=>line.trim().split(/\s+/));
 if(rows.length!==8||!rows.every((row,k)=>row.length===4&&+row[0]===k+2&&row.every(x=>Number.isFinite(Number(x)))))return false;
 const container=document.createElement('div');container.className='table20 trace21';
 const table=document.createElement('table');
 const header=table.createTHead().insertRow();
 for(const label of ['n','solve(n)','NumPy / SciPy','|Δ|']){
  const th=document.createElement('th');th.scope='col';th.textContent=label;header.append(th)
 }
 const tbody=table.createTBody();
 for(const row of rows){
  const tr=tbody.insertRow();
  for(const x of row)tr.insertCell().textContent=x
 }
 rowLabels21(table);container.append(table);host.append(container);
 return true
}
// Never inject Python output or imported notebook contents into the document as markup.
function output20(host,text,failed,redraws,trace=false){
 host.replaceChildren();
 const plots=[],lines=[];
 const block=(tag,body)=>{const el=document.createElement(tag);el.textContent=body;host.append(el);return el};
 for(const line of text.split('\n')){
  try{
   if(line.startsWith('__graph18')){
    const [label,pts]=JSON.parse(line.slice(9));
    if(typeof label==='string'&&plots.length<6&&Array.isArray(pts)&&pts.length&&pts.length<=180&&pts.every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<1e300)))plots.push({label:label.slice(0,65),p:pts});
    continue
   }
   if(line.startsWith('__img18')){
    const [[h,w],data]=JSON.parse(line.slice(7));
    if(!Number.isInteger(h)||!Number.isInteger(w)||h<1||w<1||h>120||w>140)continue;
    const canvas=document.createElement('canvas'),bytes=atob(data);
    if(bytes.length!==w*h)continue;
    canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext('2d'),im=ctx.createImageData(w,h);
    for(let j=0;j<w*h;j++){im.data.fill(bytes.charCodeAt(j),4*j,4*j+3);im.data[j*4+3]=255}
    ctx.putImageData(im,0,0);host.append(canvas);continue
   }
  }catch{}
  lines.push(line)
 }
 const body=lines.join('\n').trim();
 if(body&&!(trace&&!failed&&trace21(host,body)))block('pre',body).className=failed?'error20':'plain20';
 if(!failed&&!plots.length&&!host.children.length)block('small',L('Done · no output','Виконано без виведення'));
 if(!plots.length)return;
 host.insertAdjacentHTML('beforeend',graphBox18());
 const board=host.querySelector('.board18'),box=host.querySelector('.note18');
 // Use the actual input grid for the eight lesson samples, even on mobile.
 const sample=plots.every(({p})=>p.length===8&&p.every(([x],j)=>x===j+2));
 const pair=sample&&plots.length===2&&plots[0].label==='solve'&&plots[1].label==='NumPy / SciPy';
 const deltas=pair?plots[0].p.map(([,y],k)=>Math.abs(y-plots[1].p[k][1])):[];
 const note=L('Move over the plot to inspect values. Use the legend to isolate curves.','Наведіть на графік, щоб побачити значення. Натисніть назву кривої, щоб приховати її.');
 const options={rows:plots,note};
 if(sample){
  let cursor=pair&&Math.max(...deltas)>0?deltas.indexOf(Math.max(...deltas)):7;
  const hint=L('Tap a point or use ← →. Select a label to hide a curve.','Торкніться точки або натисніть ← →. Щоб приховати криву, натисніть її назву.');
  board.setAttribute('role','slider');board.tabIndex=0;
  board.setAttribute('aria-label',L('Compare values for n','Порівняння значень для n'));
  board.setAttribute('aria-valuemin','2');board.setAttribute('aria-valuemax','9');
  board.classList.add('samples21');
  const inspect=idx=>{
   cursor=Math.max(0,Math.min(7,idx));
   const svg=board.querySelector('svg'),{l,r,t,h}=board.axes18;
   const x=l+(r-l)*cursor/7;
   const names=board.nextElementSibling.querySelectorAll('button b');
   const visible=[];
   let marker=`<path d="M${x},${t}V${h}" stroke="#e6f5ff" stroke-dasharray="3 4" opacity=".85"/>`;
   plots.forEach(({label,p},j)=>{
    const y=String(+p[cursor][1].toPrecision(8)).replace(/-/g,'−');
    names[j].textContent=y;
    if(board.hidden18.has(j))return;
    visible.push(label+' = '+y);
    const cy=+svg.querySelectorAll('[data-line18="'+j+'"] circle')[cursor].getAttribute('cy');
    marker+=`<circle cx="${x}" cy="${cy}" r="${7+j}" stroke="${colors18[j%6]}" stroke-width="1.6" fill="none"/>`
   });
   svg.querySelector('[data-probe21]')?.remove();
   svg.insertAdjacentHTML('beforeend',`<g data-probe21="" pointer-events="none">${marker}</g>`);
   const both=pair&&visible.length===2;
   const delta=both?' · |Δ| = '+val16(deltas[cursor]):'';
   const equal=both&&deltas.every(d=>d===0);
   const readout='n = '+(cursor+2)+delta;
   board.setAttribute('aria-valuenow',String(cursor+2));
   board.setAttribute('aria-valuetext',readout+' · '+visible.join(' · '));
   box.textContent=readout+(equal?L(' · Curves coincide',' · Криві збігаються'):'');
   const help=document.createElement('small');help.textContent=hint;box.append(help)
  };
  Object.assign(options,{xTicks:plots[0].p.map(([n])=>n),axis:'n',onDraw:()=>inspect(cursor)});
  board.onkeydown=e=>{
   const next={ArrowLeft:cursor-1,ArrowDown:cursor-1,ArrowRight:cursor+1,ArrowUp:cursor+1,Home:0,End:7}[e.key];
   if(typeof next==='number'){e.preventDefault();inspect(next)}
  };
  board.onpointermove=board.onpointerdown=e=>inspect(Math.round(inputAt(e))-2)
 }else{
  board.onpointermove=board.onpointerdown=e=>{
   const x=inputAt(e);
   box.textContent=plots.flatMap(({label,p},k)=>{
    if(board.hidden18.has(k))return [];
    const [a,b]=p.reduce((q,r)=>Math.abs(q[0]-x)<Math.abs(r[0]-x)?q:r);
    return [label+' ('+val16(a)+') = '+val16(b)]
   }).join('    ·    ')
  }
 }
 function inputAt(e){
  const {W,l,r,a,b}=board.axes18,rect=board.querySelector('svg').getBoundingClientRect();
  if(!rect.width)return a;
  return a+((e.clientX-rect.left)*W/rect.width-l)/(r-l)*(b-a)
 }
 const render=()=>chart18(board,options);
 render();const ro=new ResizeObserver(render);ro.observe(board);redraws.set(host,ro)
}
function result20(root,i,text){
 const marker=text.split('\n').findLast(s=>s.startsWith('__tests20'));
 let data;try{data=JSON.parse(marker.slice(9))}catch{return false}
 if(!Array.isArray(data)||data.length!==8||data.some((r,k)=>!Array.isArray(r)||r[0]!==k+2||!Number.isFinite(r[2])||typeof r[3]!=='boolean'))return false;
 const passed=data.filter(r=>r[3]).length,bad=data.find(r=>!r[3]);
 const head=['n','solve(n)',L('Test target','Еталон тесту'),L('|Δ| vs target','|Δ| до еталона')];
 const hints={
  NotImplementedError:L('Replace the TODO and raise statement with your algorithm. Return its result.','Замініть TODO і рядок raise своїм алгоритмом. Поверніть результат через return.'),
  ZeroDivisionError:L('Check the denominator for this input before dividing.','Перевірте знаменник для цього n перед діленням.'),
  TypeError:L('Check the argument types. Return one real number, not text, a boolean or an array.','Перевірте типи аргументів. Поверніть одне дійсне число замість тексту, логічного значення або масиву.'),
  ValueError:L('Check the domain of each operation. The result must be finite.','Перевірте область визначення кожної операції. Результат має бути скінченним.'),
  NameError:L('Define solve(n) and all the names it needs before testing.','Перед перевіркою визначте solve(n) і всі потрібні змінні та функції.')
 };
 const explain=bad?typeof bad[1]==='number'?mark18(exercise18(i,bad[0]),bad[1])[0]?L('Keep full precision until the final result.','Збережіть повну точність до кінцевого результату.'):feedback19(exercise18(i,bad[0]),bad[1]):hints[bad[1]]||L('Make sure solve(n) returns a number for every input.','Перевірте, чи solve(n) повертає число для кожного аргументу.'):'';
 const pretty=v=>Number.isFinite(v)?String(+v.toPrecision(10)):String(v);
 root.innerHTML=`<div class="grade20 ${bad?'retry20':'pass20'}"><strong>${bad?'':'✓ '}${passed} / 8 · ${L('Tests passed','Пройдено тестів')}</strong><span>${L('Tolerance','Допуск')} 10⁻¹⁰ + 10⁻⁶ |y|</span></div>
 ${bad?`<div class="tip20">n = ${bad[0]} · ${esc(explain)} <a href="${base19(i,bad[0])}">${L('Walk through this input','Розібрати цей випадок')} →</a></div>`:''}
 <details class="rows20" ${bad?'open':''}><summary>${L('Results for each input','Результати для кожного значення')}</summary><p class="target21">${L('Tests use fixed target values. The graph compares solve(n) with NumPy or SciPy. Rounding and solver tolerances can produce small differences.','Тести використовують заздалегідь обчислені еталони. На графіку порівнюємо solve(n) з NumPy або SciPy. Округлення й допуск методу можуть спричинити невеликі розбіжності.')}</p><div class="table20"><table><thead><tr>${head.map(s=>'<th>'+s+'</th>').join('')}</tr></thead><tbody>${data.map(([n,v,w,ok])=>`<tr class="${ok?'':'bad20'}"><th>${ok?'✓':'×'}　${n}</th><td>${esc(pretty(v))}</td><td>${pretty(w)}</td><td>${Number.isFinite(v)?val16(Math.abs(v-w)):'—'}</td></tr>`).join('')}</tbody></table></div></details>`;
 rowLabels21(root.querySelector("table"));
 return true
}
function notebook18(root,i,project=-1){
 const p=projects18[project],identity=p?'p'+project:i;
 const one=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)],values=()=>all('.cells18 textarea').map(t=>t.value);
 const modes=[L('Worked example','Приклад'),L('My solution','Мій розв’язок'),L('Imported file','З файлу')];
 const key=()=>['cells18.','solution20.','import20.'][mode20]+identity;
 const start=route()[4],redraws=new Map();
 let mode20=!p&&start==='exercise'?1:!p&&start==='import'&&read('import20.'+identity,null)?2:0,stop=null,session=null,current=-1,busy=false,runs=0,freshThrough=-1,loadedThrough=-1;
 let list,status,grades,undo=null,visibleCell=0;
 function focusCell(index,align=false){
  const picker=one('[data-cell23]'),cells=all('.cell20');
  visibleCell=Math.min(cells.length-1,Math.max(-1,index));
  cells.forEach((el,j)=>el.classList.toggle('hidden23',visibleCell!==-1&&visibleCell!==j));
  picker.value=String(visibleCell);
  one('[data-earlier23]').disabled=visibleCell<=0;
  one('[data-later23]').disabled=visibleCell>=cells.length-1;
  one('[data-list23]').setAttribute('aria-pressed',String(visibleCell===-1));
  if(align)one('.cellsNav23').scrollIntoView({block:'start'})
 }
 function cellMenu(){
  const picker=one('[data-cell23]');
  picker.replaceChildren(new Option(L('All cells','Усі комірки'),'-1'));
  all('.cellHead20 b').forEach((b,k)=>picker.add(new Option(b.textContent,k)));
  picker.onchange=()=>focusCell(+picker.value,true);
  one('[data-earlier23]').onclick=()=>focusCell(visibleCell-1,true);
  one('[data-later23]').onclick=()=>focusCell(visibleCell+1,true);
  one('[data-list23]').onclick=()=>focusCell(visibleCell===-1?0:-1,true);
  focusCell(visibleCell)
 }
 const bases=()=>mode20===2?read('original20.'+identity,['']):cells18(i,project,mode20===1);
 const valid=a=>Array.isArray(a)&&a.length&&a.length<=32&&a.every(s=>typeof s==='string');
 const remember=()=>{
  const a=values();save(key(),a);
  one('[data-save20]').textContent=JSON.stringify(read(key(),null))===JSON.stringify(a)?account24.draftLabel():L('Storage full. Download your work.','Бракує місця. Завантажте роботу.')
 };
 const info=msg=>{status.textContent=msg};
 function lock(on){
  busy=on;
  all('[data-run20],[data-all],[data-check],[data-op20],[data-extra],[data-original],[data-reset],[data-undo20],[data-tail20],[data-import20],[data-tab20]').forEach(btn=>btn.disabled=on);
  all('.cells18 textarea').forEach(area=>area.readOnly=on);
  one('[data-stop]').hidden=!on;
  one('[data-all]').hidden=on;
  root.classList.toggle('busy20',on);if(!on)setTimeout(()=>account24.settle(),0)
 }
 function stopKernel(){stop?.();stop=null;session=null;freshThrough=loadedThrough=-1;runs=0}
 function dispose(){stopKernel();redraws.forEach(r=>r.disconnect());redraws.clear()}
 function clearFrom(k,end=Infinity,resetGrades=true){
  if(resetGrades)grades.replaceChildren();
  freshThrough=Math.min(freshThrough,k-1);
  all('.cell20').slice(k,end+1).forEach(el=>{
   const out=el.querySelector('.result18');
   redraws.get(out)?.disconnect();redraws.delete(out);
   out.replaceChildren();el.querySelector('output').textContent='';el.classList.remove('running20')
  })
 }
 function add(code){
  const index=list.children.length;
  const box=document.createElement('section');box.className='cell20';
  const name=!p&&mode20!==2?/def solve\s*\(/.test(code)?L('Algorithm','Алгоритм'):code.includes('plot(xs,')?L('Compare and plot','Порівняння і графік'):code.includes('in zip(xs, ys, ref')?L('Intermediate results','Проміжні результати'):L('Code','Код'):L('Code','Код');
  const number=index+1;
  box.innerHTML=`<div class="cellHead20"><button data-run20 aria-label="${L('Run cell ','Виконати комірку ')+number}" title="Shift + Enter">▶</button><b>${pad(number)}　${name}</b><output></output><div class="cellOps20">${[L('Up','Вище'),L('Down','Нижче'),L('Delete','Видалити')].map((label,j)=>`<button data-op20="${j}" title="${label}" aria-label="${label} · ${number}">${['↑','↓','×'][j]}</button>`).join('')}</div></div>
  <div class="code20"><pre aria-hidden="true"></pre><textarea wrap="soft" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" aria-label="Python ${number}"></textarea></div>
  <div class="result18" aria-live="polite"></div>`;
  list.append(box);
  const area=box.querySelector('textarea'),gutter=box.querySelector('pre');
  function numberLines(){
   const n=area.value.split('\n').length;area.rows=Math.min(18,Math.max(3,n));
   gutter.textContent=Array.from({length:n},(_,j)=>j+1).join('\n');gutter.scrollTop=area.scrollTop
  }
  area.value=code;numberLines();area.onscroll=()=>gutter.scrollTop=area.scrollTop;
  area.oninput=()=>{numberLines();if(index<=loadedThrough)stopKernel();clearFrom(index);remember();info(L('Edited · run to update results','Код змінено. Запустіть для оновлення результатів.'))};
  area.onkeydown=e=>{
   if(busy)return;
   if(e.key==='Enter'&&(e.shiftKey||e.ctrlKey||e.metaKey)){e.preventDefault();execute(index);return}
   if(e.key==='Enter'&&!e.isComposing){
    const line=area.value.slice(0,area.selectionStart).split('\n').at(-1);
    const spaces=line.match(/^\s*/)[0]+(line.trimEnd().endsWith(':')?'    ':'');
    if(spaces){e.preventDefault();area.setRangeText('\n'+spaces,area.selectionStart,area.selectionEnd,'end');area.oninput()}
   }
  };
  box.querySelector('[data-run20]').onclick=()=>execute(index);
  box.querySelectorAll('[data-op20]').forEach((b,j)=>b.onclick=()=>{
   const a=values(),to=index+[-1,1,0][j];
   if(to<0||to>=a.length)return;
   undo=a.slice();
   if(j===2){a.splice(index,1);if(!a.length)a.push('')}
   else [a[index],a[to]]=[a[to],a[index]];
   replace(a);remember();if(visibleCell!==-1)focusCell(to);all('textarea')[Math.min(a.length-1,to)].focus({preventScroll:true})
  })
 }
 function updateOps(){
  all('.cell20').forEach((el,j)=>{
   el.querySelector('[data-op20="0"]').hidden=j===0;
   el.querySelector('[data-op20="1"]').hidden=j===list.children.length-1
  });
  one('[data-undo20]').hidden=!undo;cellMenu()
 }
 function replace(codes){
  dispose();list.replaceChildren();grades.replaceChildren();codes.forEach(add);updateOps();info('')
 }
 function append(s){
  if(values().length>=32){info(L('Limit of 32 cells reached.','Досягнуто межі у 32 комірки.'));return}
  add(s);updateOps();if(visibleCell!==-1)focusCell(list.children.length-1);remember();one('.cells18').lastElementChild.querySelector('textarea').focus()
 }
 function execute(last,kind='cell'){
  if(busy)return;
  const codes=values(),boxes=all('.cell20'),check=kind==='test',test=check||(!p&&kind==='all'&&mode20!==2);
  const solver=codes.findLastIndex(c=>/^\s*(?:def\s+solve\s*\(|solve\s*=)/m.test(c));
  if(check)last=solver<0?codes.length-1:solver;
  if(kind!=='cell')stopKernel();
  let pos=Math.min(last,freshThrough+1);
  // Checking the definition does not change the comparison or trace. Edits already
  // invalidate all dependent cells. Only the unmodified demo is deterministic on rerun.
  const demo=kind==='cell'&&!p&&mode20===0&&JSON.stringify(codes)===JSON.stringify(cells18(i));
  clearFrom(pos,check||demo?last:Infinity,!demo);
  let failedCell='';
  lock(true);
  const done=(message,failed=false)=>{
   boxes.forEach(el=>el.classList.remove('running20'));
   current=-1;lock(false);info(message);
   if(failed)stopKernel()
  };
  function showTest(text){
   if(!result20(grades,i,text)){grades.textContent=text.slice(-1200);done(L('Tests could not run','Не вдалося запустити тести'),true);return}
   const plot=one('.result18 .board18');
   if(plot){
    const jump=document.createElement('button');
    jump.textContent=L('View comparison plot ↓','До графіка порівняння ↓');
    jump.onclick=()=>{
     const board=one('.result18 .board18');if(!board)return;
     if(visibleCell!==-1)focusCell(boxes.indexOf(board.closest('.cell20')));
     board.scrollIntoView({block:'center'})
    };
    grades.querySelector('.grade20').append(jump)
   }
   if(failedCell){
    const warning=document.createElement('div');warning.className='tip20 warning21';
    warning.textContent=failedCell+' · '+L('Tests cover solve(n) only. See the cell error below.','Тести перевіряють лише solve(n). Нижче наведено помилку комірки.');
    grades.prepend(warning)
   }
   done('',!!failedCell);
   if(check||kind==='all')grades.scrollIntoView({block:'nearest'})
  }
  const send=()=>{
   if(pos>last){
    if(!test){done(L('Done','Виконано')+' · '+(last+1));return}
    current=-2;info(L('Testing 8 inputs…','Перевіряємо 8 значень…'));session.run(checks20(i),'tests');return
   }
   current=pos;
   boxes[pos].classList.add('running20');
   info(L('Running cell ','Виконується комірка ')+(pos+1)+' / '+codes.length+'…');
   session.run(codes[pos],pos+1)
  };
  const receive=(text,bad)=>{
   if(current===-1){send();return}
   if(current===-2){showTest(text);return}
   const el=boxes[current],out=el.querySelector('.result18');
   el.classList.remove('running20');el.querySelector('output').textContent=bad?'!':'['+(++runs)+']';
   output20(out,text,bad,redraws,!p&&mode20!==2&&codes[current]===cells18(i)[2]);
   if(bad){
    if(visibleCell!==-1)focusCell(current);
    const note=text.includes('NotImplementedError')?L('Replace TODO in solve(n) before running.','Замініть TODO у solve(n) перед запуском.'):L('Check cell ','Перевірте комірку ')+(current+1);
    clearFrom(current+1);
    if(test&&solver>=0&&current>solver){
     failedCell=note;pos=last+1;send();return
    }
    done(note,true);out.scrollIntoView({block:'nearest'});return
   }
   loadedThrough=Math.max(loadedThrough,pos);
   freshThrough=pos++;
   if(kind==='cell'&&pos>last){
    if(visibleCell!==-1)focusCell(current);
    if(out.getBoundingClientRect().top>innerHeight-70)out.scrollIntoView({block:'nearest'})
   }
   send()
  };
  if(session){session.receive=receive;send();return}
  info(L('Loading the Python environment…','Завантаження середовища Python…'));
  session={receive,stage:()=>info(L('Starting NumPy and SciPy…','Запускаємо NumPy та SciPy…'))};
  stop=runPython16(imports18+'\n'+browserPlots18,(text)=>done(text,true),true,session)
 }
 function show(){
  dispose();undo=null;current=-1;busy=false;visibleCell=0;
  const stored=read(key(),null),both=!p&&mode20!==2;
  const first=mode20===1?L('Write your own solve(n) instead of the TODO. Test it on eight inputs, then plot your results.','Замініть TODO у solve(n) власним кодом. Перевірте його на восьми значеннях і побудуйте графік.'):L('Run all cells to see two intermediate values, a comparison plot and eight tests. Change the formula and run again.','Запустіть усі комірки, щоб побачити два проміжні значення, порівняльний графік і вісім тестів. Змініть формулу й повторіть запуск.');
  const tabs=modes.map((name,j)=>(p&&j===1)||(j===2&&!read('import20.'+identity,null))?'':`<button data-tab20="${j}" aria-pressed="${j===mode20}">${name}</button>`).join('');
  root.innerHTML=`<div class="notebook20" data-draft25="${key()}">
    <div class="switch20">${!p||tabs.includes('data-tab20="2"')?`<div class="line18 tabs18">${tabs}</div>`:''}<button type="button" data-save20>${account24.draftLabel()}</button></div>
    ${both?`<div class="task20"><b>${esc(prompt18(i))}</b><details class="taskHelp23"><summary>${L('How to run','Як запустити')}</summary>${first}</details>
     ${mode20===1?`<details><summary>${L('Hints for n = 4','Підказки для n = 4')}</summary>${checkpoints19(i,4).slice(0,2).map(s=>`<p>${esc(s.q)} ${esc(s.hint)}</p>`).join('')}<a href="${base19(i,4)}">${L('Practise this calculation','Розібрати обчислення')} →</a></details>`:''}</div>`:''}
    ${mode20===2?`<div class="task20">${L('Imported code only. Check all cells before running. Only the bundled packages are available.','Імпортовано лише код. Перед запуском перевірте всі комірки. Доступні лише вбудовані пакети.')}</div>`:''}
    <div class="controls20">
    <button class="primary18" data-all>▶　${L('Run all','Запустити все')}</button>
    <button data-stop hidden>■　${L('Stop','Зупинити')}</button>
    ${p?'':`<button data-check>✓　${L('Test solution','Перевірити розв’язок')}</button>`}
    <button data-extra>＋ ${L('Cell','Комірка')}</button>
    <button data-ipynb>↓ ${L('My .ipynb','Мій .ipynb')}</button>
    </div>
    <div class="fileLine20">
     ${p?'':exerciseLink20(i)}
     <button data-import20>↑ ${L('Open .ipynb','Відкрити .ipynb')}</button><input type="file" accept=".ipynb,application/x-ipynb+json" hidden>
     <button data-undo20 hidden>↶ ${L('Undo','Скасувати')}</button>
     <button data-reset>↺ ${L('Reset','Відновити')}</button>
    </div>
    <div class="status18" role="status"></div><div class="checks20" aria-live="polite"></div>
    <div class="cellsNav23">
     <button type="button" data-earlier23 aria-label="${L('Previous cell','Попередня комірка')}">←</button>
     <select data-cell23 aria-label="${L('Choose a cell','Вибрати комірку')}"></select>
     <button type="button" data-later23 aria-label="${L('Next cell','Наступна комірка')}">→</button>
     <button type="button" data-list23>${L('All','Усі')}</button>
    </div>
    <div class="cells18"></div>
    <div class="line18"><button data-tail20>＋ ${L('Add cell','Додати комірку')}</button>${p?'':`<button data-original>＋ ${L('Add full lesson example','Додати приклад з уроку')}</button>`}</div>
    <details class="guide20"><summary>${L('Keyboard shortcuts, plots and packages','Клавіші, графіки й пакети')}</summary>
    <small>${L('Shift + Enter runs a cell. Earlier cells run first if needed. Editing a previously run cell restarts Python on the next run. Run all and Test solution start from scratch. Tests run through the last definition of solve(n). The first launch downloads about 35 MB.','Shift + Enter запускає комірку. За потреби спершу виконуються попередні. Після зміни виконаної комірки Python перезапуститься під час наступного запуску. «Запустити все» й «Перевірити розв’язок» запускають Python з нуля. Для тестів виконується код до останнього визначення solve(n) включно. Для першого запуску потрібно завантажити близько 35 МБ.')}</small>
    <pre>${esc(imports18)}\n\nx = np.linspace(0, 2*np.pi, 100)\nplot(x, np.sin(x), "sin")\nplot(x, np.cos(x), "cos")\nnp.mean(np.sin(x))</pre>
    <small>${L('Use plot(x, y, label) for curves and image(A) for grayscale arrays. The browser includes NumPy and SciPy. Exported notebooks use Matplotlib in Jupyter. Opening a file imports Python cells only.','Для кривих використовуйте plot(x, y, label), для півтонових зображень — image(A). У браузері доступні NumPy та SciPy. Експортовані блокноти використовують Matplotlib у Jupyter. З файлу імпортуються лише комірки Python.')}</small></details></div>`;
  one('[data-save20]').onclick=account24.open;
  list=one('.cells18');grades=one('.checks20');status=one('.status18');
  replace(valid(stored)?stored:bases());
  all('[data-tab20]').forEach(b=>b.onclick=()=>{
   if(+b.dataset.tab20===mode20)return;
   mode20=+b.dataset.tab20;if(!p)remember19(i,'book',mode20===1?'exercise':mode20===2?'import':'');show()
  });
  one('[data-all]').onclick=()=>execute(values().length-1,'all');
  if(!p)one('[data-check]').onclick=()=>execute(0,'test');
  one('[data-stop]').onclick=()=>{stopKernel();current=-1;lock(false);all('.running20').forEach(c=>c.classList.remove('running20'));info(L('Stopped','Зупинено'))};
  one('[data-extra]').onclick=one('[data-tail20]').onclick=()=>{if(!busy)append('')};
  if(!p)one('[data-original]').onclick=()=>append(python16[i]);
  one('[data-reset]').onclick=()=>{undo=values();replace(bases());remember()};
  one('[data-undo20]').onclick=()=>{const prev=undo;undo=null;replace(prev);remember()};
  one('[data-ipynb]').onclick=()=>export20(i,values(),project);
  const input=one('input[type=file]');
  one('[data-import20]').onclick=()=>input.click();
  input.onchange=async()=>{
   const file=input.files[0];input.value='';if(!file)return;
   try{
    if(file.size>2e6)throw Error();
    const imported=readCells20(await file.text());
    if(!input.isConnected||busy)return;
    if(read('import20.'+identity,null)&&!confirm(L('Replace the previous import?','Замінити попередній імпорт?')))return;
    if(account24.signed()&&!confirm(L('Sync the imported Python cells with your account? Only import code you trust and remove any credentials first.','Синхронізувати імпортовані комірки Python із профілем? Імпортуйте лише перевірений код і спочатку видаліть паролі й ключі.')))return;
    save('original20.'+identity,imported);save('import20.'+identity,imported);mode20=2;
    if(!p)remember19(i,'book','import');
    show();replace(imported);remember()
   }catch{info(L('Select a valid .ipynb v4 file of up to 2 MB with 1–32 Python cells.','Виберіть .ipynb версії 4 до 2 МБ із 1–32 комірками Python.'))}
  }
 }
 show();return dispose
}

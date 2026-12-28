const imports18=`import numpy as np
from scipy import optimize as opt, linalg as la, integrate, interpolate as itp`;
const browserPlots18=`import json
def plot(x,y,label="y"):
    pts=np.column_stack([np.asarray(list(x)),np.asarray(list(y))])
    if pts.shape[1]!=2 or not np.isfinite(pts).all():
        raise ValueError("Expected finite x, y")
    ids=np.linspace(0,len(pts)-1,min(180,len(pts)),dtype=int)
    print("__graph18"+json.dumps([str(label)[:45],pts[ids].round(12).tolist()],separators=(',',':')))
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
function cells18(i,project=-1){
 if(project>=0)return [projects18[project][7]];
 const q=exercise18(i,4);
 return [`def solve(n):
    return ${q.user}

print(solve(4))`,`def reference(n):
    return ${q.ref}

xs = list(range(2,10))
ys = [solve(n) for n in xs]
ref = [reference(n) for n in xs]
print("n · solve · NumPy/SciPy")
for n,a,b in zip(xs,ys,ref):
    print(n, float(a), float(b))
plot(xs,ys,"solve")
plot(xs,ref,"NumPy/SciPy")`]
}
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
function notebook18(root,i,project=-1){
 const p=projects18[project],ex=exercise18(i,4),task=p?p[3+lang]+'\n'+p[5+lang]:prompt18(i);
 const key='cells18.'+(p?'p'+project:i),base=cells18(i,project),arr=read(key,base);
 const inputs=Array.isArray(arr)&&arr.length&&arr.every(v=>typeof v==='string')?arr.slice(0,16):base;
 let stop=null,ro=null;
 root.innerHTML=`${p?'':`<p>${esc(task)}</p>`}
 <div class="line18"><button class="primary18" data-all>▶ ${L('Run all','Запустити все')}</button>${p?'':`<button data-check>${L('Test solve','Перевірити solve')}</button>`}<button data-extra>＋ ${L('Cell','Комірка')}</button><button data-ipynb>↓ .ipynb</button><button data-stop hidden>■ ${L('Stop','Стоп')}</button></div>
 <small>${L('Edits stay in this browser. Each run starts fresh and includes preceding cells. First run downloads about 35 MB. Shift + Enter runs through the current cell.','Зміни зберігаються в цьому браузері. Кожен запуск виконує попередні комірки з нуля. Перший запуск завантажить близько 35 МБ. Shift + Enter виконує код до поточної комірки включно.')}</small>
 <details><summary>NumPy · SciPy · plot(x, y, label) · image(A)</summary><pre>${esc(imports18)}\nplot([0,1,2], [1,2,4], "y")</pre><button data-reset>${L('Restore initial cells','Відновити початкові комірки')}</button>
 ${p?'':`<button data-original>＋ ${L('Add the full lesson example','Додати повний приклад уроку')}</button>`}</details>
 <div class="status18" role="status"></div><div class="result18"></div><div class="cells18"></div>`;
 const q=s=>root.querySelector(s),list=q('.cells18'),status=q('.status18'),res=q('.result18');
 const values=()=>[...list.querySelectorAll('textarea')].map(t=>t.value);
 const persist=()=>save(key,values());
 function add(s){
  if(values().length>=16)return;
  const cell=document.createElement('section');
  cell.innerHTML=`<div class="line18"><b>In [${values().length+1}]</b><button>▶ ${L('Run through here','Виконати до цієї')}</button></div><textarea spellcheck="false" autocapitalize="off" aria-label="Python ${values().length+1}" rows="${Math.max(3,Math.min(15,s.split('\n').length))}"></textarea>`;
  const area=cell.querySelector('textarea'),n=values().length;area.value=s;area.oninput=persist;
  area.onkeydown=e=>{if(e.key==='Enter'&&e.shiftKey){e.preventDefault();execute(n)}};
  cell.querySelector('button').onclick=()=>execute(n);list.append(cell)
 }
 inputs.forEach(add);
 q('[data-reset]').onclick=()=>{if(confirm(L('Replace all edits in this notebook?','Замінити всі зміни у цьому блокноті?'))){close();list.replaceChildren();base.forEach(add);persist();res.replaceChildren();status.textContent=''}};
 q('[data-extra]').onclick=()=>{add('');persist();list.lastElementChild.querySelector('textarea').focus()};
 if(!p)q('[data-original]').onclick=()=>{add(python16[i]);persist()};
 q('[data-ipynb]').onclick=()=>{
  const cell=(s,markdown=false)=>({cell_type:markdown?'markdown':'code',metadata:{},source:s,...markdown?{}:{outputs:[],execution_count:null}});
  const nb={nbformat:4,nbformat_minor:4,metadata:{kernelspec:{name:'python3',language:'python',display_name:'Python 3'}},cells:[cell('# '+(p?p[lang]:titles[i][lang])+'\n\n'+task,true),cell(imports18+'\n'+jupyterPlots18),...values().map(s=>cell(s))]};
  download18(JSON.stringify(nb,null,2),'application/x-ipynb+json','Numerics-'+(p?'Project-'+pad(project+1):pad(i+1))+'.ipynb')
 };
 function close(){stop?.();stop=null;q('[data-stop]').hidden=true;ro?.disconnect()}
 q('[data-stop]').onclick=()=>{close();status.textContent=L('Stopped','Зупинено')};
 q('[data-all]').onclick=()=>execute(values().length-1);
 if(!p)q('[data-check]').onclick=()=>execute(0,true);
 function execute(k,check=false){
  close();q('[data-stop]').hidden=false;res.replaceChildren();status.textContent=L('Running Python…','Виконання Python…');
  const expected=Array.from({length:8},(_,j)=>exercise18(i,j+2).value);
  let code=[imports18,browserPlots18,...values().slice(0,k+1)].join('\n\n');
  if(check)code+=`\nfor n, expected in enumerate(${JSON.stringify(expected)},2):
    result = float(solve(n))
    if not np.isclose(result,expected,rtol=1e-6,atol=1e-10):
        print("__fail18", n, result, expected)
        break
else:
    print("__pass18")`;
  stop=runPython16(code,(text,bad)=>{
   stop=null;q('[data-stop]').hidden=true;
   status.textContent=bad?L('Python error','Помилка Python'):L('Finished','Виконано');
   const rows=[],out=[];
   for(let line of text.split('\n')){
    try{
     if(line.startsWith('__graph18')){
      const [label,pts]=JSON.parse(line.slice(9));if(typeof label==='string'&&rows.length<6&&pts.length&&pts.every(a=>a.length===2&&a.every(Number.isFinite)))rows.push({label,p:pts});continue
     }
     if(line.startsWith('__img18')){
      let [[h,w],data]=JSON.parse(line.slice(7));if(!Number.isInteger(h)||!Number.isInteger(w)||h<1||w<1||h>120||w>140)continue;
      const a=document.createElement('canvas');a.width=w;a.height=h;let ctx=a.getContext('2d'),im=ctx.createImageData(w,h),z=atob(data);
      for(let n=0;n<w*h;n++){im.data.fill(z.charCodeAt(n),4*n,4*n+3);im.data[n*4+3]=255}ctx.putImageData(im,0,0);res.append(a);continue
     }
     if(check&&!bad&&line==='__pass18'){status.textContent='✓ 8 / 8';continue}
     if(check&&line.startsWith('__fail18')){let [,n,v,target]=line.split(' ');status.textContent='n = '+n+'   ·   '+v+' ≠ '+target+'. '+ex.hint;continue}
    }catch{}
    out.push(line)
   }
   if(rows.length){res.insertAdjacentHTML('beforeend',graphBox18());const el=res.querySelector('.board18');const redraw=()=>chart18(el,{rows});redraw();ro=new ResizeObserver(redraw);ro.observe(el)}
   if(out.length){const pre=document.createElement('pre');pre.textContent=out.join('\n');res.append(pre)}
   if(status.getBoundingClientRect().top<140)status.scrollIntoView({block:'center'})
  },true)
 }
 return close
}

const colors18=['#63dbff','#ffbc7a','#80eab3','#deb0ff','#f89abe','#e9ee88'];
const graphBox18=()=>'<div class="night18"><div class="board18"></div><div class="keys18"></div><div class="note18"></div></div>';
function chart18(root,data){
 const {rows,dots=[],knob,axis='x',yTitle='y',note=''}=data;
 const hidden=root.hidden18??=new Set();
 if(rows.every((_,j)=>hidden.has(j)))hidden.clear();
 const pts=rows.flatMap((r,j)=>hidden.has(j)?[]:r.p).concat(dots,knob?[knob]:[]);
 if(!pts.length)return;
 const W=Math.max(228,root.clientWidth||610),H=Math.min(385,Math.max(255,W*.54));
 const range=j=>pts.reduce(([a,b],p)=>[Math.min(a,p[j]),Math.max(b,p[j])],[Infinity,-Infinity]);
 let [a,b]=range(0),[c,d]=range(1);
 if(a===b){const pad=Math.abs(a)*.1||.5;a-=pad;b+=pad}
 if(c===d){const pad=Math.abs(c)*.1||.5;c-=pad;d+=pad}
 const l=W<390?64:74,r=W-17,t=34,h=H-46;
 const X=x=>+(l+(r-l)*(x-a)/(b-a)).toFixed(2),Y=y=>+(h-(h-t)*(y-c)/(d-c)).toFixed(2);
 const fmt=(x,gap)=>x===0?'0':Math.abs(x)>=10000||Math.abs(x)<.001?x.toExponential(1):String(+x.toFixed(Math.max(0,Math.min(10,1-Math.floor(Math.log10(Math.abs(gap)))))));
 root.axes18={W,H,l,r,t,h,a,b,c,d};
 let s=`<svg role="img" aria-label="${esc(rows.map(q=>q.label).join(', ')).replaceAll('"','&quot;')}" viewBox="0 0 ${W} ${H}"><text x="${l}" y="19">${esc(yTitle||'y')}</text><text text-anchor="end" x="${r}" y="${H-4}">${esc(axis)}</text>`;
 for(let k=0;k<=4;k++){
  let v=c+(d-c)*k/4,y=Y(v);
  s+=`<path d="M${l},${y}H${r}" stroke="#344769"/><text x="${l-7}" y="${y+4}" text-anchor="end">${data.xTicks&&Math.abs(v)>=.001&&Math.abs(v)<10000?+v.toPrecision(4):fmt(v,(d-c)/4)}</text>`
 }
 const ticks=W<350?2:W<480?3:W<610?4:6;
 const values=data.xTicks||Array.from({length:ticks+1},(_,k)=>a+(b-a)*k/ticks);
 for(const [k,v] of values.entries()){
  const x=X(v);
  s+=`<path d="M${x},${t}V${h}" stroke="#344769"/><text x="${x}" y="${h+20}" text-anchor="${k===values.length-1?'end':!k?'start':'middle'}">${data.xTicks?v:fmt(v,(b-a)/ticks)}</text>`
 }
 if(c<=0&&d>=0)s+=`<path d="M${l},${Y(0)}H${r}" stroke="#9faece"/>`;
 function point(p,col,size=3){return `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${size}" fill="${col}" stroke="#101c3c" stroke-width="1.4"/>`}
 rows.forEach(({p},j)=>{
  if(!p.length||hidden.has(j))return;
  const color=colors18[j%6];
  s+=`<g data-line18="${j}"><path d="M${p.map(([x,y])=>X(x)+','+Y(y)).join('L')}" stroke="${color}" stroke-width="${p.length>900?1.4:2.6}" stroke-linejoin="round" stroke-linecap="round" fill="none"/>${(p.length<=24?p:[p.at(-1)]).map(q=>point(q,color)).join('')}</g>`
 });
 for(let q of dots)s+=point(q,colors18[1],5);
 if(knob)s+=point(knob,'white',6);
 root.innerHTML=s+'</svg>';
 const keys=root.nextElementSibling;
 keys.innerHTML=rows.map(({label,p},j)=>`<button aria-pressed="${!hidden.has(j)}" style="--tone:${colors18[j%6]}" title="${L('Show or hide curve','Показати або приховати криву')}"><i></i>${esc(label)} <b>${esc(val16(p.at(-1)?.[1]??'—'))}</b></button>`).join('');
 const select=j=>root.querySelectorAll('[data-line18]').forEach(g=>g.style.opacity=j===null||+g.dataset.line18===j?1:.16);
 [...keys.children].forEach((b,j)=>{
  b.onmouseenter=()=>{if(!hidden.has(j))select(j)};b.onmouseleave=()=>select(null);
  b.onclick=()=>{
   if(hidden.has(j))hidden.delete(j);else if(rows.filter((_,k)=>!hidden.has(k)).length>1)hidden.add(j);else hidden.clear();
   chart18(root,data);keys.children[j].focus({preventScroll:true})
  }
 });
 keys.nextElementSibling.textContent=note;
 data.onDraw?.()
}
function order18(j){
 let names=['Euler','Heun','RK4'],rows=[];
 for(let i=0;i<3;i++){
  let prev,orders=[],p=[];
  for(let k=1;k<=8;k++){
   let n=2**k,h=1/n,e;
   if(j===0){let r=1+h+(i?h*h/2:0)+(i===2?h**3/6+h**4/24:0);e=Math.abs(r**n-Math.E)}
   else if(j===1){
    names=['D₊','D₀','Richardson'];const c=x=>(Math.sin(1+x)-Math.sin(1-x))/(2*x);
    e=Math.abs([(Math.sin(1+h)-Math.sin(1))/h,c(h),(4*c(h/2)-c(h))/3][i]-Math.cos(1))
   }else{
    names=['Midpoint','Trapezoid','Simpson'];let s=0;
    for(let a=0;a<n;a++){let f=Math.exp(a*h),g=Math.exp((a+1)*h),m=Math.exp((a+.5)*h);s+=h*[m,(f+g)/2,(f+4*m+g)/6][i]}
    e=Math.abs(s-(Math.E-1))
   }
   if(e<1e-13)break;
   if(prev)orders.push(Math.log2(prev/e));prev=e;p.push([k,Math.log10(e)])
  }
  rows.push({label:names[i],p,orders})
 }
 return {axis:'k',yTitle:'log₁₀ |e|',rows}
}
function mountCompare18(root,i,order=false){
 const q=trials18[i],[lo,hi,step,start,risk]=q.slice(0,5).map(Number);
 let v=start,mode=i===15?1:[16,17].includes(i)?2:0,moved=null,drag=null,play=0;
 root.innerHTML=`<div class="split18">${graphBox18()}<div>${order?`<h3>${L('Measured order','Експериментальний порядок')}</h3><select aria-label="${L('Experiment','Експеримент')}"><option>Euler · Heun · RK4</option><option>${L('Differences','Різниці')}</option><option>${L('Quadrature','Квадратури')}</option></select><div class="orders18"></div>`:`<h3>${q[7+lang]}</h3><div class="line18"><button data-base>${L('Baseline','Базове')}</button><button data-risk>${L('Stress test','Граничний випадок')}</button></div>
 <label>${q[5]} = <output></output><input aria-label="${q[5]}" type="range" min="${lo}" max="${hi}" step="${step}" value="${start}"></label>
 ${i===9?'<div class="vector18"></div>':''}<button data-run></button>
 <p>${q[9+lang]}</p><small>${i===12?L('Drag any interior node.','Перетягніть внутрішній вузол.'):i===9?L('Drag the vector tip above.','Перетягніть кінець вектора вгорі.'):L('Drag on the graph or use the slider.','Тягніть на графіку або використовуйте повзунок.')}</small>`}</div></div><small>${L('Numbers show final values. Hover over a label to highlight a curve. Tap to hide it and rescale.','Числа показують кінцеві значення. Наведіть на підпис, щоб виділити криву. Натисніть, щоб приховати її й змінити масштаб.')}</small>`;
 const one=s=>root.querySelector(s),board=one('.board18'),input=one('input'),run=one('[data-run]');
 function draw(){
  const data=order?order18(mode):model18(i,v,moved);chart18(board,data);
  if(order){
   one('.orders18').innerHTML='<p>'+['y′ = y, y(0) = 1 → y(1)','f(x) = sin(x) → f′(1)','∫₀¹ exp(x) dx'][mode]+' · h = 2⁻ᵏ</p>'+math16(String.raw`p_k=\log_2\frac{\lvert e_{k-1}\rvert}{\lvert e_k\rvert}`)+data.rows.map(row=>`<div>${row.label} <b>p ≈ ${row.orders.at(-1).toFixed(3)}</b></div>`).join('')+'<small>'+L('Halving the step reduces the error by about 2ᵖ. We stop before errors fall below 10⁻¹³.','Коли крок зменшується вдвічі, похибка зменшується приблизно у 2ᵖ разів. Зупиняємося перед порогом 10⁻¹³.')+'</small>'
  }else if(i===9){
   let a=v*Math.PI/180;one('.vector18').innerHTML=`<svg viewBox="0 0 120 120"><path d="M10 10V110H110 M10 10 A100 100 0 0 1 110 110" stroke="#7797cb" fill="none"/><path d="M10 110L${10+100*Math.cos(a)} ${110-100*Math.sin(a)}" stroke="#72efc6" stroke-width="3"/><circle cx="${10+100*Math.cos(a)}" cy="${110-100*Math.sin(a)}" r="6" fill="#ffc689"/></svg>`
  }
 }
 function set(x){input.value=String(Math.max(lo,Math.min(hi,lo+step*Math.round((x-lo)/step))).toFixed(8));v=+input.value;one('output').textContent=val16(v);draw()}
 function stop(){clearInterval(play);play=0;if(run)run.textContent='▶ '+L('Animate','Анімувати')}
 const bind=(el,vector=false)=>{
  el.onpointerdown=e=>{stop();el.setPointerCapture(e.pointerId);drag={id:e.pointerId,...board.axes18};el.onpointermove(e)};
  el.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   const box=el.getBoundingClientRect(),u=(e.clientX-box.x)/box.width,y=(e.clientY-box.y)/box.height;
   const {a,b,c,d,l,r,t,h,W,H}=drag,x=a+(u*W-l)*(b-a)/(r-l);
   if(vector)set(Math.atan2(Math.max(0,.917-y),Math.max(0,u-.083))*180/Math.PI);
   else if(i===12||i===0){
    if(i===12&&!drag.k)drag.k=Math.max(1,Math.min(v-2,Math.round((x+1)*(v-1)/2)));
    moved={k:drag.k,x:Math.min(i?1:2,Math.max(i?-1:1,x))};draw()
   }else if([4,13,14].includes(i))set(c+(d-c)*(h-y*H)/(h-t));else set(lo+(hi-lo)*u)
  };el.onlostpointercapture=()=>drag=null
 };
 if(order){one('select').selectedIndex=mode;one('select').onchange=e=>{mode=e.target.selectedIndex;board.hidden18.clear();draw()};draw()}
 else{
  run.onclick=()=>{if(play){stop();return}run.textContent='Ⅱ '+L('Pause','Пауза');let k=0;moved=null;play=setInterval(()=>{set(lo+(hi-lo)*(k++/50));if(k>50)stop()},105)};
  for(const [id,value] of [['base',start],['risk',risk]])one('[data-'+id+']').onclick=()=>{stop();moved=null;board.hidden18.clear();set(value)};
  input.oninput=()=>{stop();moved=null;set(+input.value)};
  bind(board);if(i===9)bind(one('.vector18'),true);stop();set(v)
 }
 const ro=new ResizeObserver(draw);ro.observe(board);return ()=>{stop();ro.disconnect()}
}

const labs=[
['Round numbers in [1, 2] to a binary grid. Add a bit and watch the spacing halve.','Округлюйте числа з [1, 2] на двійковій сітці. Додайте біт і простежте, як крок зменшиться вдвічі.','Significant bits','Значущі біти',2,7,1,4],
['Compare the two expressions for √(1+h) − 1 as h approaches zero. The plot shows the ratio of the direct result to the stable one.','Порівняйте два вирази для √(1+h) − 1 при наближенні h до нуля. Графік показує відношення прямого результату до стійкого.','Exponent k in h = 10⁻ᵏ','Показник k у h = 10⁻ᵏ',1,18,1,15],
['Follow 60 generations from x₀ = 0.21. Look for a fixed point, a two-cycle and chaos.','Простежте 60 поколінь від x₀ = 0,21. Знайдіть нерухому точку, цикл періоду два та хаос.','Growth rate r','Темп зростання r',1,4,.01,3.2],
['Bisect [1,2] for x² − 2. The shaded strip is the surviving bracket.','Діліть навпіл [1,2] для x² − 2. Затінення показує поточний відрізок.','Halvings','Поділи навпіл',0,14,1,2],
['Follow the tangent to x² − 2 from x₀ = 2. Its intercept is the next estimate.','Простежте дотичну до x² − 2 від x₀ = 2. Її перетин з віссю дає наступне наближення.','Step','Крок',1,6,1,1],
['Move the secant through the most recent pair for x² − 2, starting at 1 and 2.','Рухайте січну через останню пару точок для x² − 2 зі стартом у 1 і 2.','Step','Крок',1,6,1,1],
['Eliminate x from ax + y = 1 and x + y = 2. Compare multiplier magnitudes with and without a row swap.','Виключіть x з ax + y = 1 та x + y = 2. Порівняйте модулі множників із перестановкою рядків і без неї.','k in a = 10⁻ᵏ','k у a = 10⁻ᵏ',1,15,1,6],
['Compare the leading operation counts for factoring a dense matrix and for two triangular solves. Both axes use base-10 logarithms.','Порівняйте головні члени кількості операцій для розкладу щільної матриці й двох підстановок. Обидві осі в десяткових логарифмах.','Matrix size n','Розмір матриці n',10,2000,10,500],
['Solve 4x + y = 5 and x + 3y = 4 from zero. Tune SOR and compare the residual norms.','Розв’яжіть 4x + y = 5 і x + 3y = 4 з нуля. Налаштуйте SOR та порівняйте норми нев’язок.','Relaxation ω','Релаксація ω',.1,2.1,.05,1.2],
['Apply diag(4,b) to (1,1) repeatedly. A smaller spectral gap slows convergence.','Повторно застосовуйте diag(4,b) до (1,1). Менший спектральний розрив уповільнює збіжність.','Second eigenvalue b','Друге власне значення b',.1,4,.1,3.2],
['Intersect the circle x² + y² = 2 with x = y. Start at (a,a) and track the full Newton steps.','Перетніть коло x² + y² = 2 з прямою x = y. Почніть з (a,a) і простежте повні кроки Ньютона.','Initial coordinate a','Початкова координата a',.2,3,.1,2],
['The branches show all real equilibrium x coordinates for β = 8/3. Cross ρ = 1 to see new equilibria appear.','Гілки показують усі дійсні координати x рівноваг для β = 8/3. Перетніть ρ = 1 й побачите нові рівноваги.','Parameter ρ','Параметр ρ',0,32,.25,10],
['Approximate 1/(1 + 25x²). Compare equispaced and Chebyshev nodes, especially near the endpoints.','Наблизьте 1/(1 + 25x²). Порівняйте рівномірні вузли з вузлами Чебишова, особливо на краях.','Polynomial degree','Степінь полінома',2,16,1,8],
['Move the center knot of a natural cubic spline through (0,0), (1,a), (2,0).','Переміщуйте центральний вузол природного кубічного сплайна через (0,0), (1,a), (2,0).','Center height a','Висота центра a',-2,2,.05,1],
['Change the last measurement. The fitted line minimizes the sum of squared vertical distances.','Змініть останнє вимірювання. Пряма мінімізує суму квадратів вертикальних відхилень.','Last observation','Останнє спостереження',-2,10,.1,5],
['Differentiate sin(x) at 1. Each step to the right divides h by ten. Look for the error minimum.','Обчисліть похідну sin(x) у 1. Праворуч h зменшується у 10 разів за крок. Знайдіть мінімум похибки.','Exponent k in h = 10⁻ᵏ','Показник k у h = 10⁻ᵏ',1,16,1,5],
['Integrate sin(x) over [0,π]. Watch the trapezoids fill in the area and compare with the exact value 2.','Інтегруйте sin(x) на [0,π]. Стежте за площею трапецій і порівняйте з точним значенням 2.','Subintervals','Підвідрізки',2,50,2,6],
['Integrate 1/(1 + 100(x − 0.4)²) on [0,1]. Each marker is a node of an accepted adaptive Simpson panel.','Інтегруйте 1/(1 + 100(x − 0,4)²) на [0,1]. Точки є вузлами прийнятих панелей адаптивної формули Сімпсона.','Tolerance exponent k (10⁻ᵏ)','Показник допуску k (10⁻ᵏ)',2,9,1,4],
['Advance y′ = −2y from 1. Cross h = 1 to see the numerical solution become unstable.','Розв’яжіть y′ = −2y від 1. Перетніть h = 1, щоб побачити втрату стійкості.','Step size h','Крок h',.05,1.4,.05,.35],
['Solve y′ = y from 1 up to t = 2. Compare Euler, midpoint RK2 and classical RK4.','Розв’яжіть y′ = y від 1 до t = 2. Порівняйте метод Ейлера, середньої точки RK2 та класичний RK4.','Time steps','Часові кроки',1,24,1,3],
['Follow one orbital period with velocity Verlet. Compare the path with the exact circle for μ = 1.','Пройдіть один період орбіти швидкісним методом Верле. Порівняйте траєкторію з точним колом за μ = 1.','Steps per orbit','Кроки за оберт',6,160,1,14],
['Adjust the launch slope for y″ = −2 from y(0) = 0. Hit the target y(1) = 1.','Підберіть початковий нахил для y″ = −2 від y(0) = 0. Влучте у ціль y(1) = 1.','Initial slope s','Початковий нахил s',0,4,.05,2.65],
['Use Jacobi sweeps on a plate heated to 100 along its top edge. The other edges stay at zero.','Застосуйте ітерації Якобі до пластини з нагрітим до 100 верхнім краєм. На решті країв підтримуйте нуль.','Sweeps','Ітерації',0,500,1,50],
['Follow a highest-frequency Fourier error mode with initial amplitude 1 for eight time steps. Compare amplification factors.','Простежте найвищу за частотою моду похибки з початковою амплітудою 1 упродовж восьми кроків. Порівняйте множники підсилення.','Diffusion ratio r','Параметр дифузії r',0,1,.01,.56]
];
const palette=['#143ee5','#bd3e00','#00715d','#8225bb'],seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),
curve=(a,b,f,n=180)=>seq(n+1,i=>{const x=a+(b-a)*i/n;return [x,f(x)]}),
fmt=x=>typeof x!=='number'?x:x!==0&&(Math.abs(x)<.0001||Math.abs(x)>=1e6)?x.toExponential(3):String(+x.toPrecision(7)),
le=x=>Math.log10(Math.max(1e-16,Math.abs(x)));
function gridRound15(x,h){
 const t=(x-1)/h,p=Math.floor(t);
 return 1+h*(t-p===.5&&p%2===0?p:Math.round(t))
}
function compute(i,v,input=1.3){
  if(i>=24)return advancedGraph(i,v);
  let series=[],stats=[],line,band,heat,square=false,X='x',Y='y';
  const add=(name,pts,style='line',c=series.length%4)=>series.push({name,pts,style,c}),
  stat=(...a)=>stats=a,exact=L('Exact','Точно'),err=L('Error','Похибка'),step=L('Step','Крок'),nodes=L('Nodes','Вузли'),est=L('Estimate','Оцінка');
  const f=x=>x*x-2;
  switch(i){
  case 0:{
    const h=2**(1-v),r=x=>gridRound15(x,h);
    add(exact,[[1,1],[2,2]]);add(L('Rounded','Округлено'),curve(1,2,r,1024));
    stat(['Δ',h],['fl('+input+')',r(input)],[err,Math.abs(r(input)-input)]);break}
  case 1:{
    const ratio=k=>{let h=10**(-k),a=Math.sqrt(1+h);return (a-1)*(a+1)/h};
    add(L('Ratio','Відношення'),curve(1,18,ratio,17),'both');add(exact,[[1,1],[18,1]],'dash');line=v;X='k';Y='a / b';
    stat(['h',10**(-v)],['a / b',ratio(v)],[L('Relative error','Відносна похибка'),Math.abs(ratio(v)-1)]);break}
  case 2:{
    let x=.21;const p=seq(61,k=>[k,k?x=v*x*(1-x):x]);add('xₙ',p,'both');X='n';Y='xₙ';
    stat(['x₁',p[1][1]],['x₆₀',x],['g′(1−1/r)',2-v]);break}
  case 3:{
    let a=1,b=2;for(let k=0;k<v;k++){let m=(a+b)/2;if(f(m)<0)a=m;else b=m}
    band=[a,b];const mid=(a+b)/2;
    add('x² − 2',curve(.95,2.05,f));add(L('Midpoint','Середина'),[[mid,f(mid)]],'dots');line=mid;
    stat(['a',a],['b',b],['m',mid],['|m − √2| ≤',(b-a)/2]);break}
  case 4:case 5:{
    let a=1,b=2,c,s;
    for(let k=1;k<=v;k++){
      s=i===4?2*b:(f(b)-f(a))/(b-a);c=b-f(b)/s;
      if(k<v){a=b;b=c}
    }
    add('x² − 2',curve(.7,2.18,f));add(i===4?L('Tangent','Дотична'):L('Secant','Січна'),curve(i===4?1:a-.1,2.1,x=>s*(x-c),1));
    add(est,[[b,f(b)],[c,0]],'dots');line=c;
    stat(['xₙ',b],['xₙ₊₁',c],['|f(xₙ₊₁)|',Math.abs(f(c))]);break}
  case 6:{
    X='k';Y='log₁₀ |m|';line=v;
    add(L('No swap','Без обміну'),[[1,1],[15,15]]);add(L('Pivoting','З вибором'),[[1,-1],[15,-15]]);
    stat(['a',10**(-v)],['|1/a|',10**v],['|m|',10**(-v)]);break}
  case 7:{
    X='log₁₀ n';Y='log₁₀ N';line=le(v);
    add('LU',curve(1,le(2000),x=>le(2/3)+3*x));add(L('Substitution','Підстановки'),curve(1,le(2000),x=>le(2)+2*x));
    stat(['LU ≈',Math.round(2*v**3/3)],['2n²',2*v*v],[L('Ratio','Відношення'),v/3]);break}
  case 8:{
    X='k';Y='log₁₀ ‖r‖';
    const history=(jac,w)=>{let x=0,y=0;return seq(21,k=>{const p=[k,le(Math.hypot(4*x+y-5,x+3*y-4))];let old=x;x+=w*((5-y)/4-x);y+=w*((4-(jac?old:x))/3-y);return p})};
    const a=history(true,1),b=history(false,1),c=history(false,v);add(L('Jacobi','Якобі'),a);add('GS',b);add('SOR',c);
    stat(['log₁₀ ‖r₂₀‖ · J',a[20][1]],['GS',b[20][1]],['SOR',c[20][1]]);break}
  case 9:{
    X='k';Y='λ';const q=k=>(v/4)**(2*k),r=k=>(4+v*q(k))/(1+q(k));
    add(L('Rayleigh quotient','Частка Релея'),curve(0,15,r,15),'both');add('λ₁',[[0,4],[15,4]],'dash');
    stat(['b/4',v/4],['λ̂₁',r(1)],['λ̂₁₅',r(15)]);break}
  case 10:{
    let a=v;const p=seq(7,k=>{if(k)a=(a+1/a)/2;return [a,a]});
    square=true;add('x² + y² = 2',seq(161,k=>[Math.SQRT2*Math.cos(k*Math.PI/80),Math.SQRT2*Math.sin(k*Math.PI/80)]));add('x = y',[[-1.5,-1.5],[3,3]],'dash');add(L('Iterates','Ітерації'),p,'both');
    stat(['x₁',p[1][0]],['x₆',a],['‖F‖',Math.abs(2*a*a-2)]);break}
  case 11:{
    const branch=x=>Math.sqrt(Math.max(0,(x-1)*8/3));X='ρ';line=v;
    add('x = 0',[[0,0],[32,0]]);add('x₊',curve(1,32,branch));add('x₋',curve(1,32,x=>-branch(x)));Y='x';
    stat([L('Equilibria','Рівноваги'),v>1?3:1],['x₊',v>1?branch(v):'—'],['x₋',v>1?-branch(v):'—']);break}
  case 12:{
    const g=x=>1/(1+25*x*x),poly=a=>x=>a.reduce((s,t,j)=>s+g(t)*a.reduce((b,z,k)=>j===k?b:b*(x-z)/(t-z),1),0);
    const a=seq(v+1,j=>2*j/v-1),b=seq(v+1,j=>Math.cos(Math.PI*(2*j+1)/(2*v+2)));
    const u=poly(a),w=poly(b);add('f',curve(-1,1,g));add(L('Uniform','Рівномірні'),curve(-1,1,u,360));add(L('Chebyshev','Чебишова'),curve(-1,1,w,360));add('',a.map(x=>[x,g(x)]),'dots',1);
    stat(['f(0.95)',g(.95)],['Pᵤ(0.95)',u(.95)],['P꜀(0.95)',w(.95)]);break}
  case 13:{
    const pts=[[0,0],[1,v],[2,0]],s=x=>{let a=Math.min(x,2-x);return v*a*(3-a*a)/2};
    add(L('Spline','Сплайн'),curve(0,2,s));add(L('Linear','Лінійна'),pts,'dash');add(nodes,pts,'dots');
    stat(['M₁',-3*v],['S(0.5)',s(.5)],['S′(1)',0]);break}
  case 14:{
    const y=[1,1.7,3.2,3.6,v],m=y.reduce((s,t,k)=>s+(k-2)*t,0)/10,b=y.reduce((s,t)=>s+t,0)/5-2*m,g=x=>b+m*x;
    add(L('Fit','Пряма'),curve(0,4,g));add(L('Samples','Вимірювання'),y.map((t,k)=>[k,t]),'dots');
    y.forEach((t,k)=>add('',[[k,t],[k,g(k)]],'dash',2));stat([L('Slope','Нахил'),m],['b',b],['Σ eᵢ²',y.reduce((s,t,k)=>s+(g(k)-t)**2,0)]);break}
  case 15:{
    X='k';Y='log₁₀ |e|';line=v;
    const d=(k,c)=>{const h=10**(-k);return (Math.sin(1+h)-Math.sin(1-c*h))/((1+c)*h)};
    add(L('Forward','Права'),curve(1,16,k=>le(d(k,0)-Math.cos(1)),15),'both');add(L('Central','Центральна'),curve(1,16,k=>le(d(k,1)-Math.cos(1)),15),'both');
    stat(['h',10**(-v)],['D₀',d(v,1)],['|e₀|',Math.abs(d(v,1)-Math.cos(1))]);break}
  case 16:{
    let h=Math.PI/v,t=0,s=0,m=0;const g=Math.sin;
    for(let k=0;k<v;k++){
      let a=h*k,b=h*(k+1);
      t+=h*(g(a)+g(b))/2;m+=h*g(a+h/2);
      if(k%2===0)s+=h*(g(a)+4*g(b)+g(b+h))/3;
      add('',[[a,0],[a,g(a)],[b,g(b)],[b,0]],'fill',1)
    }
    add('sin(x)',curve(0,Math.PI,g),'line',0);stat([L('Midpoint','Середини'),m],[L('Trapezoids','Трапеції'),t],[L('Simpson','Сімпсон'),s]);break}
  case 17:{
    const g=x=>1/(1+100*(x-.4)**2),S=(a,b)=>(b-a)*(g(a)+4*g((a+b)/2)+g(b))/6,p=new Set();
    function part(a,b,t){
      const m=(a+b)/2,s=S(a,m)+S(m,b),e=(s-S(a,b))/15;
      if(Math.abs(e)<=t){[a,(a+m)/2,m,(b+m)/2,b].forEach(x=>p.add(x));return s+e}
      return part(a,m,t/2)+part(m,b,t/2)
    }
    const r=part(0,1,10**(-v)),q=.5/Math.sqrt(3);
    add('f',curve(0,1,g));add(nodes,[...p].map(x=>[x,g(x)]),'dots');
    stat(['G₂',(g(.5-q)+g(.5+q))/2],['S',r],[nodes,p.size],['|eₛ|',Math.abs(r-(Math.atan(6)+Math.atan(4))/10)]);break}
  case 18:{
    X='t';const n=Math.ceil(6/v);add(exact,curve(0,n*v,t=>Math.exp(-2*t)));add(L('Euler','Ейлер'),seq(n+1,k=>[k*v,(1-2*v)**k]),'both');
    stat(['R',1-2*v],['t',n*v],['yₙ',(1-2*v)**n]);break}
  case 19:{
    X='t';const h=2/v,g=1+h+h*h/2,r=g+h**3/6+h**4/24;
    add(exact,curve(0,2,Math.exp));[1+h,g,r].forEach((a,j)=>add([L('Euler','Ейлер'),'RK2','RK4'][j],seq(v+1,k=>[h*k,a**k]),'both'));
    stat(['h',h],['|e₂|',Math.exp(2)-g**v],['|e₄|',Math.exp(2)-r**v]);break}
  case 20:{
    square=true;let x=1,y=0,u=0,w=1,h=2*Math.PI/v;
    function kick(){const t=-.5*h/Math.hypot(x,y)**3;u+=x*t;w+=y*t}
    const p=seq(v+1,k=>{if(k){kick();x+=h*u;y+=h*w;kick()}return [x,y]});
    add(exact,seq(181,k=>[Math.cos(k*Math.PI/90),Math.sin(k*Math.PI/90)]));add(L('Verlet','Верле'),p,v<40?'both':'line');add(L('Center','Центр'),[[0,0]],'dots');
    stat(['h',h],['|Δr|',Math.hypot(x-1,y)],['|ΔE|',Math.abs((u*u+w*w+1)/2-1/Math.hypot(x,y))]);break}
  case 21:{
    X='t';add('y(t)',curve(0,1,x=>v*x-x*x));add(L('Target','Ціль'),[[1,1]],'dots');add('F(s)',[[1,1],[1,v-1]],'dash');stat(['y(1)',v-1],['F(s)',v-2]);break}
  case 22:{
    const n=19;let u=seq(n,()=>Array(n).fill(0)),res=0;u[0].fill(100);
    for(let k=0;k<v;k++){let a=u.map(r=>r.slice());res=0;for(let j=1;j<n-1;j++)for(let q=1;q<n-1;q++){a[j][q]=(u[j-1][q]+u[j+1][q]+u[j][q-1]+u[j][q+1])/4;res=Math.max(res,Math.abs(a[j][q]-u[j][q]))}u=a}
    heat=u;stat([L('Center','Центр'),u[9][9]],['max |Δu|',v?res:'—']);break}
  case 23:{
    X='n';Y='uₙ';let a=1-4*v,b=1/(1+4*v),c=(1-2*v)/(1+2*v);
    [a,b,c].forEach((g,k)=>add([L('Explicit','Явна'),L('Implicit','Неявна'),'Crank–Nicolson'][k],seq(9,j=>[j,g**j]),'both'));
    stat(['Gₑ',a],['Gᵢ',b],['G꜀ₙ',c]);break}
  }
  return {lesson:i,series,stats,line,band,heat,square,X,Y,input}
}
function chart(data,width=650,interactive=false){
  const {series,heat,square,band,line,X,Y,lesson:i}=data;
  const W=Math.max(250,Math.min(968,Math.round(width)-(width>520?30:14))),H=Math.max(280,Math.min(464,Math.round(W*.59)));
  const ink='#172440',blue='#2244c9',num=z=>Math.round(z*100)/100;
  const start=name=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(name)}" font-family="STIX Two Text, Georgia, serif" font-size="16" fill="${ink}">`;
  const txt=(x,y,s,align='middle',cl='tick-label')=>`<text class="${cl}" text-anchor="${align}" x="${num(x)}" y="${num(y)}">${esc(s).replaceAll('ₙ','<tspan dy="4" font-size="73%">n</tspan>')}</text>`;
  const rule=(d,c,stroke=1,other='')=>`<path d="${d}" stroke="${c}" stroke-width="${stroke}" fill="none" ${other}/>`;
  const circle=(x,y,r,c,ext='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${ext}/>`;
  const mark=(x,y,c,r=5)=>circle(x,y,r+5,c,'opacity=".13"')+circle(x,y,r,c,'stroke="white" stroke-width="1.8"');
  const probes=[];
  if(interactive)data.probe={W,H,points:probes};
  if(heat){
    const size=Math.min(W-88,H-28),n=heat.length,u=size/n,ox=(W-size-54)/2,oy=(H-size)/2;
    const ramp=[[16,25,79],[30,77,187],[20,157,196],[50,199,176],[181,229,151],[253,224,131],[253,140,68],[193,44,52]];
    const color=z=>{
      const f=Math.min(1,Math.max(0,z/100))*(ramp.length-1),k=Math.min(ramp.length-2,Math.floor(f));
      return 'rgb('+ramp[k].map((a,j)=>Math.round(a+(ramp[k+1][j]-a)*(f-k))).join(',')+')'
    };
    let out=start(L('Temperature field','Температурне поле'))+'<g shape-rendering="crispEdges">';
    const rect=(x,y,w,h,c)=>`<rect x="${num(x)}" y="${num(y)}" width="${num(w)}" height="${num(h)}" fill="${c}"/>`;
    heat.forEach((r,j)=>r.forEach((z,k)=>{
      const x=ox+u*k,y=oy+u*j;
      out+=rect(x,y,u+.12,u+.12,color(z));
      if(interactive)probes.push([x+u/2,y+u/2,'('+k+', '+j+')  ·  '+fmt(z),'#111b39',L('Grid point','Вузол сітки')])
    }));
    const sx=ox+size+16;
    for(let k=0;k<120;k++)out+=rect(sx,oy+size*k/120,12,size/120+.28,color(100-100*k/119));
    out+='</g>';
    for(let k=1;k<n;k++)out+=rule('M'+num(ox+u*k)+' '+num(oy)+'v'+num(size)+'M'+num(ox)+' '+num(oy+u*k)+'h'+num(size),'white',.8,'opacity=".18"');
    for(let z of [0,25,50,75,100])out+=txt(sx+19,oy+size*(1-z/100)+5,z,'start');
    return out+'</svg>'
  }
  const pts=series.flatMap(s=>s.pts),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  let a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
  if(i===17)c=Math.min(c,0);
  if(i===13){c=-2;d=2}
  if(i===2){c=0;d=1}
  if(i===14){c=Math.min(-2,c);d=Math.max(10,d)}
  if(c===d){c-=.1;d+=.1}
  const sy=(d-c)*.08;c-=sy;d+=sy;
  const l=W<440?(i===23?63:i===9?60:53):68,r=W-22,t=32,bm=H-56;
  if(square){const unit=Math.max((b-a)/(r-l),(d-c)/(bm-t)),cx=(a+b)/2,cy=(c+d)/2;a=cx-(r-l)*unit/2;b=cx+(r-l)*unit/2;c=cy-(bm-t)*unit/2;d=cy+(bm-t)*unit/2}
  const x=z=>num(l+(z-a)/(b-a)*(r-l)),y=z=>num(bm-(z-c)/(d-c)*(bm-t));
  function ticks(lo,hi,count){
    const raw=(hi-lo)/count,u=10**Math.floor(Math.log10(raw)),inc=[1,2,2.5,5,10].find(m=>m*u>=raw)*u;
    const out=[];for(let j=Math.ceil(lo/inc-1e-8);j<=Math.floor(hi/inc+1e-8)&&out.length<14;j++)out.push(+(j*inc).toPrecision(10));return out
  }
  const tick=v=>(Math.abs(v)>=10000||v&&Math.abs(v)<.001?v.toExponential(1):String(v)).replace(/^-/,'−');
  let out=start([Y,X,...series.map(s=>s.name).filter(Boolean)].join(', '));
  out+=`<rect x="${l}" y="${t}" width="${r-l}" height="${bm-t}" fill="#f6f9ff"/>`;
  const ticksX=ticks(a,b,Math.max(3,Math.min(8,Math.floor((r-l)/60))));
  for(let z of ticksX)out+=rule('M'+x(z)+' '+t+'V'+bm,z?'#d9e2f3':'#7486a6',z?1:1.25)+txt(x(z),bm+25,tick(z));
  for(let z of ticks(c,d,H<350?5:7))out+=rule('M'+l+' '+y(z)+'H'+r,z?'#d9e2f3':'#7486a6',z?1:1.45)+txt(l-13,y(z)+5,tick(z),'end');
  out+=rule('M'+l+' '+t+'V'+bm+'H'+r,'#8494b0',1.18);
  out+=txt(l,19,Y,'start','axis-label')+txt((l+r)/2,H-10,X,'middle','axis-label');
  if(band){
    out+=`<rect x="${x(band[0])}" y="${t}" width="${Math.max(1,x(band[1])-x(band[0]))}" height="${bm-t}" fill="#244de3" opacity=".13"/>`;
    out+=band.map(v=>rule('M'+x(v)+' '+t+'V'+bm,blue,1,'opacity=".58"')).join('')
  }
  if(line!=null)out+=rule('M'+x(line)+' '+t+'V'+bm,'#425679',1.45,'stroke-dasharray="4 5"');
  let marks='',focus='';
  series.forEach(({pts,c:ci,style,name},k)=>{
    const path='M'+pts.map(p=>x(p[0])+','+y(p[1])).join('L'),color=palette[ci];
    const dots=style==='dots'||style==='both',fill=style==='fill';
    if(fill){
      out+=`<path d="${path}Z" fill="#254ade" fill-opacity="${k%2?.115:.19}" stroke="#435cb0" stroke-width=".9"/>`;
      out+=rule('M'+x(pts[1][0])+' '+y(pts[1][1])+'L'+x(pts[2][0])+' '+y(pts[2][1]),palette[1],1.8);
      if(series.length<=22)marks+=circle(x(pts[1][0]),y(pts[1][1]),3.7,palette[1],'stroke="white" stroke-width="1.4"')+(k===series.length-2?circle(x(pts[2][0]),y(pts[2][1]),3.7,palette[1],'stroke="white" stroke-width="1.4"'):'');
      if(interactive)for(const [u,v] of pts.slice(1,3))probes.push([x(u),y(v),fmt(u)+',  '+fmt(v),color,name||L('Trapezoids','Трапеції')]);
      return
    }
    if(i===17&&k===0)out+=`<path d="${path}L${x(1)},${y(0)}H${x(0)}Z" fill="#3156ea" opacity=".10"/>`;
    if(style!=='dots'){
      const weight=style==='dash'?2.1:dots&&pts.length>35?1.9:2.85;
      const attrs='stroke-linejoin="round" stroke-linecap="round"'+(style==='dash'?' stroke-dasharray="7 6"':'');
      out+=rule(path,color,weight,attrs)
    }
    for(let j=0;j<pts.length;j++){
      const [u,v]=pts[j],xx=x(u),yy=y(v);
      if(dots){
        const radius=pts.length>50?2.65:pts.length>24?3.2:pts.length>6?4:5.15;
        if(pts.length<=5)marks+=mark(xx,yy,color,radius);
        else marks+=circle(xx,yy,radius,color,'stroke="white" stroke-width="'+(radius<3?.8:1.45)+'"')
      }
      if(interactive&&(name||i==null))probes.push([xx,yy,fmt(u)+',  '+fmt(v),color,name]);
      if(i===20&&k===1&&j===pts.length-1)focus+=mark(xx,yy,color,5.3);
      if(line!=null&&[1,6,7,11,15].includes(i)&&j>0&&(i!==1||k===0)){
        const [u0,v0]=pts[j-1];
        if(u>u0&&line>=u0&&line<=u&&(j===1||line!==u0)){
          let val=v0+(v-v0)*(line-u0)/(u-u0);
          if(i===11&&k>0)val=(k===1?1:-1)*Math.sqrt((line-1)*8/3);
          focus+=mark(x(line),y(val),color,5.3);
          if(interactive)probes.unshift([x(line),y(val),fmt(line)+',  '+fmt(val),color,name])
        }
      }
    }
  });
  return out+marks+focus+'</svg>'
}
function fractal(canvas,power=3){
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,im=ctx.createImageData(w,h),col=[[255,186,91],[105,155,255],[72,236,202],[224,156,255]];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    let a=(i+.5-w/2)*3.5/h,b=(h/2-j-.5)*3.5/h,k=0;
    for(;k<40;k++){
      let p=a*a-b*b,q=2*a*b;
      if(power===4)[p,q]=[p*a-q*b,p*b+q*a];
      const d=p*p+q*q;if(d<1e-20){k=40;break}
      const dx=(p/d-a)/power,dy=(-q/d-b)/power;
      a+=dx;b+=dy;if(dx*dx+dy*dy<1e-14)break;
    }
    let root=(Math.round(Math.atan2(b,a)*power/(2*Math.PI))+power)%power;
    for(let c=0;c<3;c++)im.data[4*(j*w+i)+c]=k===40?16:col[root][c]*Math.exp(-.083*Math.max(0,k-2));
    im.data[4*(j*w+i)+3]=255
  }
  ctx.putImageData(im,0,0);
}

const extensions={
  2:[['Bifurcation diagram','Біфуркаційна діаграма'],['Each column represents one growth rate r. We drop the first 450 iterates of the logistic map and plot the next 120. Move the left endpoint toward 4 to zoom into the period doublings.','Кожен стовпчик відповідає темпу зростання r. Відкидаємо перші 450 ітерацій логістичного відображення й наносимо наступні 120. Наближайте ліву межу до 4, щоб роздивитися подвоєння періоду.'],['Left endpoint','Ліва межа'],2.5,3.94,.01,2.8],
  11:[['Basins of the Lorenz equilibria','Басейни притягання рівноваг Лоренца'],['Set y = x and solve x(ρ − 1 − z) = 0, x² − βz = 0 by Newton iteration. Horizontal starts range from −15 to 15 in x and vertical starts from 0 to 50 in z. Green reaches x > 0, blue reaches x < 0, peach reaches the origin. Black marks unresolved starts.','Покладіть y = x та розв’яжіть x(ρ − 1 − z) = 0, x² − βz = 0 методом Ньютона. По горизонталі стартові x від −15 до 15, по вертикалі z від 0 до 50. Зелений означає x > 0, блакитний x < 0, персиковий — початок координат. Чорний позначає невизначені старти.'],['Parameter ρ','Параметр ρ'],2,45,1,28],
  17:[['Locate a Bessel zero','Знайти нуль функції Бесселя'],['Approximate J₀(x) by composite Simpson integration of cos(x sin t) on [0,π] divided by π. Then bisect [2,3] for 36 steps. Notice when refining the root alone stops helping. The dashed line marks zero.','Наблизьте J₀(x) складеною формулою Сімпсона для cos(x sin t) на [0,π], поділивши інтеграл на π. Далі зробіть 36 поділів навпіл на [2,3]. Простежте, коли самого уточнення кореня вже недостатньо. Штрихова лінія позначає нуль.'],['Simpson subintervals','Підвідрізки Сімпсона'],4,40,2,6],
  23:[['Two-dimensional diffusion','Двовимірна дифузія'],['Use a unit square with zero edges, 20 intervals on each side and r = 0.7. Initial temperature is sin(πx) sin(πy) + 0.27 sin(3πx) sin(3πy). Each mode k is multiplied per step by (1 − q)/(1 + q), where q = 4r sin²(kπ/40). This applies Crank–Nicolson exactly to these discrete modes. Watch the fine structure fade first.','Візьміть одиничний квадрат із нульовими краями, 20 інтервалами на сторону та r = 0,7. Початкова температура sin(πx) sin(πy) + 0,27 sin(3πx) sin(3πy). На кожному кроці мода k множиться на (1 − q)/(1 + q), де q = 4r sin²(kπ/40). Це точне застосування схеми Кранка–Ніколсон до цих дискретних мод. Дрібні деталі згасають першими.'],['Time steps','Часові кроки'],0,100,1,0]
};
function extraExperiment(i){
  const e=extensions[i];if(!e)return '';
  return `<details class="reveal" id="extension"><summary>${e[0][lang]}${icon('plus')}</summary><p>${e[1][lang]}</p>
  <div class="sliders"><label for="extra">${e[2][lang]}</label><output id="extraNum" for="extra">${e[6]}</output>
  <input class="wide" type="range" id="extra" min="${e[3]}" max="${e[4]}" step="${e[5]}" value="${e[6]}"></div>
  ${i===2||i===11?`<canvas aria-label="${e[0][lang]}" id="extraImg" width="740" height="390"></canvas>`:'<div id="chart2"></div>'}
  <p id="extraInfo" aria-live="polite"></p></details>`
}
function drawExtra(i,v,canvas){
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  ctx.fillStyle='#0d193d';ctx.fillRect(0,0,w,h);
  if(i===2){
    
    for(let j=0;j<w;j++){
      const r=v+(4-v)*j/(w-1);let x=.21;
      const z=j/(w-1);
      ctx.fillStyle='rgba('+Math.round(93+130*z)+','+Math.round(176+66*z)+',255,.47)';
      for(let m=0;m<570;m++){x=r*x*(1-x);if(m>=450)ctx.fillRect(j,(1-x)*(h-2),1.15,1.6)}
    }
    return
  }
  let im=ctx.createImageData(w,h),b=8/3;
  for(let j=0;j<h;j++)for(let k=0;k<w;k++){
    let x=(k/(w-1)-.5)*30,z=(1-j/(h-1))*50,p=(j*w+k)*4;
    let color=[14,16,15],m=0;
    for(;m<36;m++){
      const a=v-1-z,f=x*a,g=x*x-b*z,det=-b*a+2*x*x;
      if(f*f+g*g<1e-14){color=Math.abs(x)<1e-4?[255,174,119]:x>0?[75,235,186]:[115,171,255];break}
      if(Math.abs(det)<1e-13)break;
      const dz=(2*x*f-a*g)/det;
      x+=(b*f-x*g)/det;z+=dz;
    }
    const light=Math.max(.2,1-.045*m);
    for(let c=0;c<3;c++)im.data[p+c]=light*color[c];
    im.data[p+3]=255
  }
  ctx.putImageData(im,0,0)
}
function extraData(i,v){
  if(i===17){
    function J(x){
      let s=2;
      for(let k=1;k<v;k++)s+=(k%2?4:2)*Math.cos(x*Math.sin(k*Math.PI/v));
      return s/(3*v)
    }
    let a=2,b=3;
    for(let k=0;k<36;k++){let m=(a+b)/2;if(J(m)>0)a=m;else b=m}
    const x=(a+b)/2;
    return [{series:[{c:0,pts:curve(0,6,J)},{c:1,style:'dash',pts:[[0,0],[6,0]]},{c:2,style:'dots',pts:[[x,0]]}],X:'x',Y:'J₀',line:x},
      L('First zero','Перший нуль')+' ≈ '+x.toFixed(10)+'   ·   '+L('Absolute error','Абсолютна похибка')+' ≈ '+fmt(Math.abs(x-2.404825557695773))]
  }
  const G=k=>{const q=2.8*Math.sin(k*Math.PI/40)**2;return ((1-q)/(1+q))**v},
  a=G(1),b=.27*G(3),f=(x,k)=>Math.sin(k*x*Math.PI/20);
  const heat=seq(21,y=>seq(21,x=>100/1.27*(a*f(x,1)*f(y,1)+b*f(x,3)*f(y,3))));
  return [{heat},L('Temperature scale is a percentage of the initial peak.','Шкала температури — у відсотках від початкового максимуму.')+'   '+L('Center','Центр')+' ≈ '+fmt(heat[10][10])+'%']
}
function attachExtra(i){
  const h=$('#extension'),input=$('#extra');
  const refresh=()=>{
    if(!h.open)return;
    const v=+input.value;$('#extraNum').textContent=fmt(v);
    if(i===2||i===11){
      drawExtra(i,v,$('#extraImg'));
      $('#extraInfo').textContent=i===2?'r ∈ ['+v+', 4]  ·  x ∈ [0, 1]':'x ∈ [−15, 15]  ·  z ∈ [0, 50]';
    }else{
      const box=$('#chart2'),[data,txt]=extraData(i,v);
      box.innerHTML=chart(data,box.clientWidth,true)+plotHandles();markPlotSamples(box,data.probe);$('#extraInfo').textContent=txt
    }
  };
  h.ontoggle=input.oninput=refresh
}

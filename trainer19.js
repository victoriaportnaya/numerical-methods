// Each pair of intermediate quantities is derived from the same n used by exercise18.
function checkpoints19(i,n){
 const f=exercise18(i,n),numbers=[
  [n-1,2**(1-n)],[2**n,n*2**(n-1)],[n/2,1/4],[2**n,8/2**n],[1-n,(1-n)/2],
  [-n,4],[n,1],[n,1],[(n/10)**2,n/10],[.5,.5**(n-1)],
  [-n,-n/2],[n,2*n],[1/2,n],[n,-2*n],[n,3],
  [1/n,(1+1/n)**3-(1-1/n)**3],[1/n,1/(6*n*n)],[1/3,n/3],[-n,-n/5],[1+1/n,1+.5/n],
  [1/n,-.5/n], [n-1,2],[n,4],[1-n,1+n],[n,Math.SQRT2],
  [n*n,1],[2,1+n],[(Math.sqrt(5)-1)/2,((Math.sqrt(5)-1)/2)**(n-1)],[n,1/n],[n*n,1/n**2]
 ][i];
 const pair=scaffold19[i].map((line,j)=>{
  const [name,en,uk,tex,h,k]=line;
  return {key:name,q:L(en,uk).replaceAll('@',n),tex:tex.replaceAll('@',n),hint:L(h,k).replaceAll('@',n),value:numbers[j]}
 });
 return [...pair,{...f,key:L('Answer','Відповідь'),q:L('Use the two results to answer the original question.','Використайте обидва результати для відповіді на початкове запитання.')}]
}
const scaffold19=String.raw`
n−1~How many fraction bits follow the leading one?~Скільки бітів залишається після старшої одиниці?~b=@-1~Count the leading one only once.~Старшу одиницю враховуємо лише раз.
h~What is the distance between two adjacent grid points?~Яка відстань між сусідніми вузлами сітки?~h=1/2^{@-1}~Each fraction bit doubles the number of equal gaps in [1,2].~Кожен біт дробової частини подвоює кількість проміжків на [1,2].
f(2)~Evaluate the function at 2.~Обчисліть значення функції в точці 2.~f(2)=2^{@}~Raise the base 2 to the power n.~Піднесіть основу 2 до степеня n.
f′(2)~Find the derivative at 2.~Знайдіть похідну в точці 2.~f'(2)=@\cdot2^{@-1}~Reduce the exponent by one and multiply by the original exponent.~Зменште показник на одиницю і помножте на початковий показник.
r~Compute the parameter r.~Обчисліть параметр r.~r=@/2~Use half of @.~Поділіть @ навпіл.
x(1−x)~Find the product before multiplying by r.~Знайдіть добуток перед множенням на r.~x(1-x)=\tfrac12(1-\tfrac12)~The two factors are equal at the given starting point.~У заданій початковій точці обидва множники однакові.
2ⁿ~By what factor does the interval shrink after @ halvings?~У скільки разів звузиться інтервал після @ поділів?~w_0/w_n=2^{@}~Multiply the reduction factors, each equal to 2.~Перемножте коефіцієнти скорочення, кожен дорівнює 2.
wₙ~What is the final interval width?~Яка довжина кінцевого інтервалу?~w_n=8/2^{@}~Divide the initial length by the reduction factor.~Поділіть початкову довжину на коефіцієнт скорочення.
f(1)~Evaluate the residual at the starting point.~Знайдіть нев’язку в початковій точці.~f(1)=1^2-@~Keep the sign of the residual.~Збережіть знак нев’язки.
f / f′~What signed correction will you subtract?~Яку поправку зі знаком треба відняти?~f(1)/f'(1)=(1-@)/2~Differentiate x². The derivative at 1 is 2.~Продиференціюйте x². Похідна в точці 1 дорівнює 2.
f(0)~Find the height at the left point.~Знайдіть висоту в лівій точці.~f(0)=0^2-@~A negative height is valid.~Висота може бути від’ємною.
s~Calculate the secant slope between 0 and 4.~Обчисліть нахил січної між 0 та 4.~s=\frac{(16-@)-(-@)}{4-0}~Divide the change in height by the horizontal displacement.~Поділіть зміну висоти на горизонтальне зміщення.
a₁₁~Which entry becomes the pivot?~Який елемент стане опорним?~a'_{11}=\max(1,@)~Compare magnitudes in the first column.~Порівняйте модулі в першому стовпці.
a₂₁~After swapping, what is directly below the pivot?~Що стоїть під опорним елементом після обміну рядків?~a'_{21}=a_{11}~Swap entire rows before eliminating.~Перед виключенням поміняйте рядки повністю.
N₀~How often would you factor A if you started from scratch for each right-hand side?~Скільки розкладів A потрібно, якщо щоразу починати спочатку?~N_0=@~Count one factorization for each right-hand side.~Рахуйте по одному розкладу для кожної правої частини.
N₁~How many factorizations are needed with reuse?~Скільки розкладів потрібно за повторного використання?~N_1=1~Only the right-hand side changes. Triangular solves are separate operations.~Змінюється лише права частина. Розв’язування трикутних систем рахуємо окремо.
λ²~Compute the product of the off-diagonal entries.~Знайдіть добуток позадіагональних елементів.~\lambda^2=(@/10)^2~Set the characteristic determinant to zero.~Прирівняйте характеристичний визначник до нуля.
λ₊~Find the positive eigenvalue.~Знайдіть додатне власне значення.~\lambda_+=\sqrt{(@/10)^2}~Take the nonnegative square root.~Візьміть невід’ємний квадратний корінь.
q~By what factor does the component ratio change each step?~На який множник змінюється відношення компонент за один крок?~q=\lambda_2/\lambda_1=2/4~Normalization cancels from the ratio.~Нормування скорочується у відношенні.
rₙ₋₁~Find the ratio one step before the requested iteration.~Знайдіть відношення за один крок до потрібної ітерації.~r_{n-1}=q^{@-1}~Start from ratio 1 and apply the factor @−1 times.~Почніть із відношення 1 й застосуйте множник @−1 разів.
−F₂~What is the second entry on the right-hand side?~Який другий елемент правої частини?~(-F)_2=-@~The system uses the negative residual.~У правій частині стоїть нев’язка з протилежним знаком.
s₂~Solve the second triangular equation.~Розв’яжіть друге рівняння трикутної системи.~2s_2=-@~Divide the right-hand side by the second diagonal entry.~Поділіть праву частину на другий діагональний елемент.
z~For a nonzero equilibrium, find z = ρ−1.~Для ненульової рівноваги знайдіть z = ρ−1.~z=(1+@)-1~The two unit terms cancel.~Дві одиниці скорочуються.
x²~Compute x² from the third equilibrium equation.~Обчисліть x² з третього рівняння рівноваги.~x^2=\beta z=2\cdot @~Substitute y=x and β=2 into xy=βz.~Підставте y=x та β=2 у xy=βz.
t~What fraction of the interval lies to the left of 1?~Яка частка відрізка лежить ліворуч від 1?~t=(1-0)/(2-0)~Divide the distance from the left node by the whole width.~Поділіть відстань від лівого вузла на всю ширину.
Δy~Find the change of the endpoint values.~Знайдіть зміну значень на кінцях.~\Delta y=@-0~Subtract the left value from the right value.~Від правого значення відніміть ліве.
d₀~Compute the first divided difference on [0,1].~Обчисліть першу розділену різницю на [0,1].~d_0=(@-0)/(1-0)~Use the first pair of nodes.~Використайте першу пару вузлів.
d₁−d₀~What is the change in slope at x=1?~Яка зміна нахилу в x=1?~d_1-d_0=(0-@)-@~The second slope is negative. Subtract the first slope.~Другий нахил від’ємний. Відніміть перший нахил.
Σy~Sum the three observations.~Знайдіть суму трьох спостережень.~\sum y_j=0+0+@~Both zeros contribute to the count but leave the sum unchanged.~Нулі враховуємо в кількості, суму вони не змінюють.
N~How many squared residuals enter the objective?~Скільки квадратів нев’язок є в цільовій функції?~N=1+1+1~Repeated observations count separately.~Повторення рахуємо окремо.
h~Find the step size.~Знайдіть крок.~h=1/@~Use the reciprocal of @.~Візьміть число, обернене до @.
Δf~Compute f(1+h)−f(1−h).~Обчисліть f(1+h)−f(1−h).~\Delta f=(1+h)^3-(1-h)^3~Cube each argument before subtracting. Keep extra digits.~Піднесіть кожен аргумент до куба перед відніманням. Збережіть додаткові цифри.
h~What is the common panel width?~Яка спільна ширина панелей?~h=(1-0)/@~Divide the interval length by the number of panels.~Поділіть довжину відрізка на кількість панелей.
E~For x² each trapezoid adds h³/6 excess area. Find the total excess.~Для x² кожна трапеція додає зайву площу h³/6. Знайдіть сумарний надлишок.~E=@h^3/6~Sum over all @ panels before adding the exact integral 1/3.~Підсумуйте за всіма панелями, перш ніж додати точний інтеграл 1/3.
a²~Find the square of the positive Gaussian node 1/√3.~Знайдіть квадрат додатного вузла Гаусса 1/√3.~a^2=(1/\sqrt3)^2~Squaring removes the radical.~Піднесення до квадрата прибирає корінь.
f(a)~Evaluate the integrand at the positive node.~Обчисліть значення функції в додатному вузлі.~f(a)=@\cdot a^2~Multiply the squared node by @.~Помножте квадрат вузла на @.
f₀~Find the initial slope.~Знайдіть початковий нахил.~f_0=-@\cdot1~Evaluate the right-hand side at the initial value.~Підставте початкове значення у праву частину.
Δy~Compute the signed change during this step.~Обчисліть зміну зі знаком за один крок.~\Delta y=0.2 f_0~Multiply the slope by the time step.~Помножте нахил на часовий крок.
k₂~Evaluate the slope at the Euler predictor.~Обчисліть нахил у точці прогнозу Ейлера.~k_2=1+1/@~The first slope is 1 and the right-hand side equals y.~Перший нахил дорівнює 1, а права частина дорівнює y.
k̄~Find the mean of both slopes.~Знайдіть середнє двох нахилів.~\bar k=(1+k_2)/2~Give each slope equal weight.~Обидва нахили мають однакову вагу.
h~What is the step size?~Яка величина кроку?~h=1/@~Take the reciprocal of @.~Візьміть число, обернене до @.
v½~Compute the velocity after the first half kick.~Обчисліть швидкість після першого півкроку.~v_{1/2}=0-hq_0/2~Use acceleration −q₀ for half the time step.~Використайте прискорення −q₀ протягом половини кроку.
Δy~Find the required change in y from one boundary to the other.~Знайдіть потрібну зміну y між межами.~\Delta y=@-1~Subtract the initial boundary value.~Відніміть початкове крайове значення.
Δt~How long is the interval?~Яка довжина відрізка?~\Delta t=2-0~The slope is constant because y″=0.~Нахил сталий, бо y″=0.
Σu~Sum the four neighboring values.~Знайдіть суму чотирьох сусідніх значень.~\sum u_j=0+0+0+@~Include the four axial neighbors only.~Враховуйте лише чотирьох сусідів уздовж осей.
N~How many neighbors are averaged?~Скільки сусідів усереднюємо?~N=4~The central node is the unknown.~Центральний вузол є невідомим.
1+z/2~For z=hλ compute the numerator of the amplification factor.~Для z=hλ обчисліть чисельник множника підсилення.~1+z/2=1-@~The product hλ is negative.~Добуток hλ від’ємний.
1−z/2~Compute the denominator of the amplification factor.~Обчисліть знаменник множника підсилення.~1-z/2=1+@~Subtracting a negative quantity increases the denominator.~Віднімання від’ємної величини збільшує знаменник.
uᵀb~Compute the dot product of (1,1) and b before normalization.~Знайдіть скалярний добуток (1,1) та b до нормування.~u^\top b=1\cdot @+1\cdot 0~Multiply matching coordinates and sum.~Помножте відповідні координати й додайте.
‖u‖~Find the Euclidean length of (1,1).~Знайдіть евклідову довжину (1,1).~\lVert u\rVert_2=\sqrt{1^2+1^2}~Use the square root of the sum of squares.~Візьміть корінь із суми квадратів.
σ₂²~Square the largest discarded singular value.~Піднесіть до квадрата найбільше відкинуте сингулярне число.~\sigma_2^2=@^2~Rank one retains the leading value 10.~Ранг один зберігає найбільше значення 10.
σ₃²~Find the square of the remaining discarded singular value.~Знайдіть квадрат останнього відкинутого сингулярного числа.~\sigma_3^2=1^2~The Frobenius error uses every discarded component.~Для похибки Фробеніуса потрібні всі відкинуті компоненти.
rᵀr~Find the squared length of the residual.~Знайдіть квадрат довжини нев’язки.~r^\top r=1^2+1^2~Compute the scalar product with itself.~Знайдіть скалярний добуток вектора із собою.
pᵀAp~Evaluate the quadratic form on the initial direction.~Обчисліть квадратичну форму на початковому напрямі.~p^\top Ap=1+@~First apply the diagonal matrix, then take the dot product with p.~Спочатку застосуйте діагональну матрицю, потім обчисліть добуток із p.
τ~Find the positive root of τ²+τ−1=0.~Знайдіть додатний корінь τ²+τ−1=0.~\tau=(\sqrt5-1)/2~Use the quadratic formula and retain the positive root.~За формулою коренів квадратного рівняння виберіть додатний корінь.
wₙ₋₁~Find the interval length just before the last reduction.~Знайдіть довжину інтервалу перед останнім скороченням.~w_{n-1}=\tau^{@-1}~Raise the unrounded ratio to power @−1.~Піднесіть неокруглене відношення до степеня @−1.
λ~Find the curvature f″(x).~Знайдіть кривину f″(x).~f''(x)=@~Differentiate the quadratic twice.~Двічі продиференціюйте квадратичну функцію.
η*~Find the step making the error multiplier 1−ηλ zero.~Знайдіть крок, за якого множник похибки 1−ηλ дорівнює нулю.~\eta_*=1/@~This optimal step is halfway to the upper stability boundary.~Оптимальний крок лежить на півдорозі до верхньої межі стійкості.
N~How many observations are used?~Скільки спостережень використано?~N=@^2~Square the stated number.~Піднесіть задане число до квадрата.
Var~Compute the variance of the sample mean.~Обчисліть дисперсію вибіркового середнього.~\operatorname{Var}(\bar X)=1/@^2~For independent observations divide the individual variance by N.~Для незалежних спостережень поділіть дисперсію окремої величини на N.
`.trim().split('\n').reduce((all,line,k)=>{if(k%2===0)all.push([]);all.at(-1).push(line.split('~'));return all},[]);

function feedback19(ex,v){
 const [ok,msg]=mark18(ex,v);
 if(ok||!Number.isFinite(v))return msg;
 const target=ex.value;
 if(ex.trap!==undefined&&Math.abs(v-ex.trap)<1e-7)return ex.hint;
 if(target!==0&&Math.abs(v+target)<=.001*Math.abs(target))return feedback16('sign');
 if(Math.abs(v*target-1)<.001)return feedback16('inverse');
 if(target!==0&&v/target>0&&Math.abs(Math.log10(v/target)-Math.round(Math.log10(v/target)))<.0004)return feedback16('scale');
 if(!target)return feedback16('zero');
 return msg
}
function explanation19(i,n,v,step=2){
 if(n<=0){
  const a=lessonText(i),c=cases[i],value=n===0?notes[i][2]:c[2];
  const [q,h]=n===0?[a[5],a[6]]:c[lang].slice(1,3).map(prose);
  return `<p>${q}</p><div class="status18">${L('Your answer','Ваша відповідь')} ${val16(v)} · ${esc(feedback16(grade16(v,value)))}</div><p>${h}</p><details><summary>${L('Answer','Відповідь')}</summary>≈ ${val16(value)}</details>`
 }
 const w=walks16[i],steps=n===1?w.steps.map(s=>({...s,q:s.cue[lang],hint:s.hint[lang]})):checkpoints19(i,n),s=steps[step];
 return `<p>${esc(n===1?w.question[lang]:exercise18(i,n).q)}</p>${step<2?`<b>${step+1} · ${esc(s.q)}</b>`:''}
 ${Number.isFinite(v)?`<div class="status18">${L('Your answer','Ваша відповідь')} ${val16(v)} · ${esc(n===1?feedback16(grade16(v,s.value)):feedback19(s,v))}</div>`:''}
 <details><summary>${L('Show all three steps','Показати всі три кроки')}</summary>${steps.map((x,k)=>`<section class="detail19 ${k===step?'miss19':''}"><b>${k+1} · ${esc(x.key)} ≈ ${val16(x.value)}</b><div class="tex18">${math16(x.tex)}</div><p>${esc(x.hint)}</p></section>`).join('')}</details>`
}
function nextVariant19(i,n=0){
 const variants=Array.from({length:8},(_,j)=>j+2).filter(k=>k!==n),fresh=variants.filter(k=>read('drill18.'+slot19(i,k),null)===null);
 if(!n){
  const interrupted=Object.values(read('unfinished19',{})).filter(r=>r.i===i).sort((a,b)=>b.time-a.time)[0];
  if(interrupted)return interrupted.n
 }
 const choices=fresh.length?fresh:variants;
 return choices[Math.floor(Math.random()*choices.length)]
}
function trainingState19(i,n){
 const s=read('training19.'+slot19(i,n),{});
 return {k:[0,1,2].includes(s.k)?s.k:0,answer:typeof s.answer==='string'?s.answer.slice(0,64):'',hint:!!s.hint,solo:!!s.solo,time:s.time||0}
}
function trainer19(root,i){
 const requested=+route()[4];
 let n=Number.isInteger(requested)&&requested>=2&&requested<=9?requested:nextVariant19(i);
 let state=trainingState19(i,n),finished=false;
 const one=sel=>root.querySelector(sel);
 const persist=()=>{
  state.time=Date.now();save('training19.'+slot19(i,n),state);
  const opened=read('unfinished19',{});
  opened[slot19(i,n)]={i,n,k:state.solo?2:state.k,time:state.time};
  save('unfinished19',opened)
 };
 function launch(number){
  n=number;finished=false;state=trainingState19(i,n);show()
 }
 function show(focus=false){
  remember19(i,'drill',String(n));
  const steps=checkpoints19(i,n),ex=exercise18(i,n),k=state.solo?2:state.k,s=steps[k];
  const header=`<div class="trainTop19"><label>${L('Variant','Варіант')} <select data-variant>${Array.from({length:8},(_,j)=>`<option value="${j+2}" ${j+2===n?'selected':''}>${pad(j+1)}${read('drill18.'+slot19(i,j+2),false)?' ✓':''}</option>`).join('')}</select></label><button data-new>↻ ${L('Another problem','Інша задача')}</button></div>`;
  const trail=`<div class="path19">${steps.map((t,j)=>`<span class="${finished||!state.solo&&j<k?'past19':j===k?'now19':''}">${finished||!state.solo&&j<k?'✓ ':j+1+' · '}${esc(t.key)}${finished||!state.solo&&j<k?' ≈ '+val16(t.value):''}</span>`).join('')}</div>`;
  const question=`<form class="response19"><label>${esc(s.key)}<input type="text" maxlength="64" aria-label="${esc(s.key)}" autocomplete="off" required placeholder="0.125, 1/8, 1e-4"></label><button class="primary18">${L('Check','Перевірити')} →</button></form><small>${L('Enter a number or fraction. Relative tolerance ±0.1%.','Введіть число або дріб. Відносний допуск ±0,1%.')}</small>
  <div class="status18" role="status"></div><details data-hint19 ${state.hint?'open':''}><summary>${L('Hint','Підказка')}</summary><p>${esc(s.hint)}</p><div class="tex18">${math16(s.tex)}</div></details>`;
  const panel=finished?`<div class="success19" role="status">✓ ${L('Correct','Правильно')} · ${val16(ex.value)}</div>${trail}<details><summary>${L('Full solution','Повний розв’язок')}</summary>${steps.map((t,j)=>`<b>${j+1} · ${esc(t.key)} ≈ ${val16(t.value)}</b><p>${esc(t.hint)}</p><div class="tex18">${math16(t.tex)}</div>`).join('')}</details><div class="line18"><button data-again>↻ ${L('Try again','Повторити')}</button>${link18(i,'plan')} ${link18(i,'book')}</div>`:`<div class="line18"><button data-switch19 aria-pressed="${!state.solo}">${L('Step by step','За кроками')}</button><button data-switch19 aria-pressed="${state.solo}">${L('On my own','Самостійно')}</button></div>
  ${state.solo?'':trail+`<p class="cue19">${esc(s.q)}</p>`}${question}
  <div class="line18">${link18(i,'plan')} ${link18(i,'film')} ${link18(i,'plan/errors',L('My mistakes','Мої помилки'))}</div>`;
  root.innerHTML=`<div class="read18 trainer19">${header}<h3>${esc(ex.q)}</h3>${panel}</div>`;
  one('[data-variant]').onchange=e=>launch(+e.target.value);
  one('[data-new]').onclick=()=>launch(nextVariant19(i,n));
  if(finished){one('[data-again]').onclick=()=>launch(n);return}
  const input=one('input'),form=one('form'),hint=one('[data-hint19]'),res=one('[role=status]');
  root.querySelectorAll('[data-switch19]').forEach((b,j)=>b.onclick=()=>{if(state.solo===!!j)return;state.solo=!!j;state.answer='';state.hint=false;persist();show()});
  input.dataset.draft25='training19.'+slot19(i,n);input.value=state.answer;
  input.oninput=()=>{state.answer=input.value;res.textContent='';persist()};
  hint.ontoggle=()=>{if(hint.isConnected&&state.hint!==hint.open){state.hint=hint.open;persist()}};
  form.onsubmit=e=>{
   e.preventDefault();const v=answerValue(input.value),[ok]=mark18(s,v);
   if(!Number.isFinite(v)){res.textContent=feedback19(s,v);return}
   if(!ok){
    attempt19(i,n,v,'practice',false,k);
    const why=feedback19(s,v);
    res.textContent=why===s.hint?why:why+' '+s.hint;state.answer=input.value;persist();input.select();return
   }
   if(k<2){state.k++;state.answer='';state.hint=false;persist();show(true);return}
   attempt19(i,n,v,'practice',true);
   finished=true;show()
  };
  if(focus)input.focus({preventScroll:true})
 }
 show()
}

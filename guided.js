// Two intermediate lines for the first calculation, one for the case, one for the reasoning problem.
const routesToSolution=String.raw`2=1.000_2\cdot2^1~Three digits remain after the leading one. The last digit contributes a power of two scaled by the exponent.~Після старшої цифри залишаються три. Внесок останньої цифри треба помножити на масштаб степеня двійки.~h=2^1\cdot2^{-3}~h(2^{20})=2^{20-19}=2~Locate the two floating-point neighbors around the first sum. Which neighbor has even final bit?~Знайдіть два сусідні машинні числа навколо першої суми. Яке з них має парний останній біт?~2^{53}<10^{16}<2^{54}
f'(x)=3x^2~Divide the linearized change by the magnitude of x³. The remaining coefficient multiplies the relative input error.~Поділіть лінеаризований приріст на модуль x³. Залишений коефіцієнт множить відносну похибку входу.~\left|\frac{x f'(x)}{f(x)}\right|=\left|\frac{3x^3}{x^3}\right|~\frac{dQ}{Q}=\frac{4Cr^3\,dr}{Cr^4}~Introduce a product whose numerator becomes a difference of squares. Keep the original small h in the numerator.~Утворіть добуток, у чисельнику якого з’явиться різниця квадратів. Збережіть мале h у чисельнику.~(\sqrt{1+h}-1)(\sqrt{1+h}+1)=h
x=2.5x(1-x)~Separate the zero solution before division. On the positive branch solve the remaining linear equation.~Відокремте нульовий розв’язок до ділення. На додатній гілці розв’яжіть лінійне рівняння.~1-x=\frac1{2.5}~g'(1-1/r)=r-2r(1-1/r)~Call the four given bifurcation parameters r₁ through r₄. Form three successive gaps before taking any ratios.~Позначте чотири параметри біфуркації через r₁,…,r₄. Перш ніж ділити, знайдіть три послідовні різниці.~d_j=r_{j+1}-r_j,\quad\delta_j=\frac{d_j}{d_{j+1}}
w_n=\frac{8}{2^n}~The bound uses the distance from the center to an endpoint. Impose the tolerance and solve for the first admissible integer.~Межа залежить від відстані від середини до кінця. Підставте допуск і знайдіть перше допустиме ціле число.~\frac{w_n}{2}=\frac4{2^n}\le0.01~w_5=\frac{2.56}{2^5}~Test the signs on either side of the special point. Then check whether the function is defined throughout the interval.~Перевірте знаки по обидва боки особливої точки. Потім перевірте, чи функція визначена на всьому відрізку.~(-h)^2=h^2,\quad\frac1{-h}=-\frac1h
f(2)=4-5=-1~The slope is positive and the residual negative. Subtracting the signed correction moves the iterate to the right.~Нахил додатний, а нев’язка від’ємна. Віднімання поправки зі знаком переміщує наближення праворуч.~f'(2)=4,\quad\frac{f(2)}{f'(2)}=-\frac{1}{4}~\frac{(x-2)^2}{2(x-2)}=\frac{x-2}{2}~Write the derivative before canceling powers. Keep track of the multiplicity m in the denominator.~Запишіть похідну перед скороченням степенів. Залиште кратність m у знаменнику.~f'(x)=m(x-\alpha)^{m-1}
f(1)=-2,\quad f(3)=6~Compute rise over run. The horizontal move needed to cancel the second residual is its negative divided by the slope.~Поділіть приріст функції на приріст аргументу. Для погашення другої нев’язки поділіть її протилежне значення на нахил.~s=\frac{6-(-2)}{3-1},\quad x_2=3-\frac6s~s=\frac{6-(-9)}{20-10},\quad x=20-\frac6s~An even function takes equal values at opposite points. Check the denominator of the proposed step.~Парна функція має однакові значення у протилежних точках. Перевірте знаменник кроку.~f(2)-f(-2)=3-3=0
m_{21}=\frac{2}{4}~Update the complete second row. Its first component must vanish, which checks the multiplier before you read the diagonal.~Оновіть увесь другий рядок. Перша компонента має занулитися. Це перевірка множника перед визначенням діагоналі.~(2,5)-\frac{1}{2}(4,2)=(0,5-1)~m=\frac{0.01}{5}~Keep the same two entries but reverse the pivot choice. Compare the scale of the row that gets subtracted.~Збережіть обидва елементи, але змініть вибір головного. Порівняйте масштаби рядка, який віднімаєте.~m_1=\frac1{10^{-12}},\quad m_2=\frac{10^{-12}}1
C(n)\approx\frac{2}{3} n^3~Substitute 3n for the dimension in every factor of the cubic term. Take a ratio to remove the common constant.~Замініть розмірність на 3n у кожному множнику кубічного члена. Відношення усуває спільну сталу.~\frac{C(3n)}{C(n)}\approx\frac{2(3n)^3}{2n^3}~\frac{2n^3/3}{2n^2}=\frac n3~The factors have L₂₁ = 1/2 and upper rows (4,2), (0,2). Start with the lower system for the new load.~Множники мають L₂₁ = 1/2 та верхні рядки (4,2), (0,2). Почніть із нижньої системи для нового навантаження.~y_1=4,\quad y_2=4-\frac{1}{2} y_1
x_1=\frac{5-y_0}{4}=\frac{5}{4}~Jacobi uses the previous sweep. Insert the first coordinate of sweep one into the second row for sweep two.~Метод Якобі використовує попередню ітерацію. У другий рядок другої ітерації підставте першу координату першої.~3y_2=4-x_1~(u,v)\mapsto(v/2,u/4)\mapsto(u/8,v/8)~Choose off-diagonal entries larger than the diagonal. Track how an error returns to the original coordinate in two steps.~Візьміть позадіагональні елементи більшими за діагональні. Простежте повернення похибки до початкової координати за два кроки.~(u,v)\mapsto(-2v,-2u)\mapsto(4u,4v)
|\lambda_1|=8,\quad|\lambda_2|=2~Divide the second eigencomponent by the first. Common normalization factors cancel and only the ratio of eigenvalues remains.~Поділіть другу власну компоненту на першу. Спільні нормувальні множники скоротяться, залишивши відношення власних значень.~\frac{|c_{2,k}|}{|c_{1,k}|}=\frac{|c_{2,0}|}{|c_{1,0}|}\left(\frac{2}{8}\right)^k~\left(\frac5{10}\right)^4~Apply the matrix twice without normalizing. A vector parallel to the initial one after two steps need not be an eigenvector.~Застосуйте матрицю двічі без нормування. Вектор, паралельний початковому через два кроки, не обов’язково є власним.~(1,1)\mapsto(3,-3)\mapsto(9,9)
F_1=0.5^2+0.5^2-2=-1.5~The second equation is already satisfied. Its linearization requires both increments to be equal.~Друге рівняння вже виконане. Його лінеаризація вимагає однакових приростів.~s_x+s_y=1.5,\quad s_x-s_y=0~x^+=2+\frac{1}{2}(-0.75)~Write the two Jacobian rows (2x,2y) and (1,−1). Compute the determinant by cross multiplication.~Запишіть рядки матриці Якобі (2x,2y) та (1,−1). Обчисліть визначник навхрест.~\det J=(2x)(-1)-(2y)(1)
y=x,\quad z=9-1=8~The third equilibrium equation requires the product xy to balance βz. Select the positive branch when taking the square root.~Третє рівняння рівноваги вимагає рівності xy та βz. Добуваючи квадратний корінь, виберіть додатну гілку.~x^2=\beta z=2\cdot8~\rho=1+\frac{x^2}{\beta}~For ρ greater than one, label the origin and the two other equilibria. Use these three points as candidate destinations for each Newton run.~За ρ понад одиницю позначте початок координат і дві інші рівноваги. Це три можливі кінцеві точки кожного запуску методу Ньютона.~z_\pm=\rho-1,\quad x_\pm=y_\pm=\pm\sqrt{\beta z_\pm}
p(x)=a+bx+cx^2,\quad a=1~Substitute the other two nodes. Subtract twice the first remaining equation from the second to isolate c.~Підставте решту два вузли. Від другого отриманого рівняння відніміть подвоєне перше, щоб знайти c.~b+c=1,\quad 2b+4c=4~\Delta p(0.5)=2\frac{0.5(0.5-1)}{(2-0)(2-1)}~Subtract the constant one from the sum of basis polynomials. A nonzero polynomial of degree at most n cannot have n + 1 distinct roots.~Від суми базисних поліномів відніміть одиницю. Ненульовий поліном степеня не вище n не може мати n + 1 різних коренів.~q(x)=\sum_{j=0}^n\ell_j(x)-1,\quad q(x_i)=0
M_0=M_2=0,\quad h=1~Compute the two successive slopes. Their difference supplies the right-hand side of the only interior equation.~Знайдіть два послідовні нахили. Їхня різниця задає праву частину єдиного внутрішнього рівняння.~d_0=2,\quad d_1=-2,\quad 4M_1=6(d_1-d_0)~\frac{d^2}{dx^2}S(x/2)=\frac{1}{4} S''(x/2)~An exact representation must satisfy the endpoint conditions as well as interpolate all the data. Test the second derivative there.~Точне відтворення має задовольняти крайові умови та інтерполювати всі дані. Перевірте другу похідну на кінцях.~f(x)=x^2,\quad f''(x)=2
\bar x=1,\quad (x_i-\bar x)_{i=1}^3=(-1,0,1)~The centered coordinates sum to zero. The term involving the response mean therefore cancels in the numerator.~Сума центрованих координат дорівнює нулю. Тому доданок із середнім відгуком у чисельнику зникає.~b=\frac{(-1)1+0\cdot3+1\cdot6}{1+0+1}~\Delta b=\frac{(2-1)\cdot1}{1+0+1}~Call the common coordinate d. Shifting the slope by t and the intercept by −dt leaves every prediction unchanged.~Позначте спільну координату d. Зміщення нахилу на t і перетину на −dt залишає прогнози незмінними.~(a-dt)+(b+t)d=a+bd
(1+h)^3=1+3h+3h^2+h^3~Change h to −h and subtract the second expansion. The constant and the even powers cancel.~Замініть h на −h та відніміть другий розклад. Стала й парні степені зникають.~(1+h)^3-(1-h)^3=6h+2h^3~\frac{0.002-(-0.002)}{2\cdot0.02}~Assume an expansion in even powers through a fourth-order remainder. Scale the finer estimate until its quadratic error matches the coarser one.~Припустіть розклад за парними степенями із залишком четвертого порядку. Помножте точнішу оцінку так, щоб її квадратична похибка збіглася з похибкою грубої.~4D(h/2)=4f'+Ch^2+O(h^4)
h=\frac{2-0}{2}=1~Each trapezoid has area equal to its width times the average of its two endpoint heights. The shared height enters twice.~Площа кожної трапеції дорівнює ширині, помноженій на середню висоту кінців. Спільна висота входить двічі.~T=\frac{0+1}{2}+\frac{1+4}{2}~S=\frac{2}{3}(2+4\cdot7+6)~If the leading error is Chᵖ, compare the two grids before substituting the order of a particular rule.~Якщо головна похибка дорівнює Chᵖ, порівняйте дві сітки до підстановки порядку конкретної формули.~\frac{Ch^p}{C(h/2)^p}=2^p
S_1-S_2=2.03-2.00=0.03~Write e for the signed error in the fine approximation. A fourth-order rule gives an error near 16e on the coarse grid. Their difference isolates 15e.~Позначте через e похибку тонкої сітки зі знаком. На грубій сітці формула четвертого порядку дає близько 16e. Різниця виділяє 15e.~16e-e\approx0.03~x_1 x_2=(5-\sqrt3)(5+\sqrt3)~Use 2 and 3 as a candidate bracket. Only accept an endpoint sign when the estimated integration uncertainty is smaller than its absolute value.~Спробуйте 2 та 3 як межі. Використовуйте знак у кінці лише тоді, коли оцінка невизначеності інтегрування менша за модуль значення.~J_0(x)=\frac1\pi\int_0^\pi\cos(x\sin t)\,dt
f(0,2)=0+2=2~Multiply the initial slope by the time increment. This gives a change in height, which must be added to the old value.~Помножте початковий нахил на приріст часу. Це зміна висоти, яку треба додати до старого значення.~\Delta y=0.1\cdot2=0.2~G=1+0.3(-5)~Compare the magnitude of the amplification factor with one. Its sign determines whether successive values alternate.~Порівняйте модуль множника підсилення з одиницею. Його знак визначає, чи чергуються знаки послідовних значень.~G(h)=1-10h
k_1=1,\quad y_p=1+0.5k_1~Reevaluate the slope at the predicted height. Move from the original height using the average of the two slopes.~Переобчисліть нахил на прогнозованій висоті. Рухайтеся від початкової висоти за середнім двох нахилів.~k_2=y_p,\quad \bar k=\frac{1+1.5}2~\frac{|1.5032-1.5002|}{2^4-1}~For one RK4 step the leading local error is proportional to h⁵. Count both half steps when computing the fine error.~Для одного кроку RK4 головна локальна похибка пропорційна h⁵. Для точнішої оцінки врахуйте обидва півкроки.~2C(h/2)^5=\frac{Ch^5}{16}
\frac{v^2}r=\frac{\mu}{r^2}~Cancel one radius and choose the positive root because speed is nonnegative.~Скоротіть один множник радіуса та оберіть додатний корінь, бо швидкість за модулем невід’ємна.~v^2=\frac{\mu}r=\frac{1}{4}~E=\frac{1}{2}\left(\frac1{\sqrt2}\right)^2-\frac{1}{2}~At the escape threshold the speed at infinite separation tends to zero. Set the initial energy equal to that limiting energy.~На межі втечі швидкість на нескінченності прямує до нуля. Прирівняйте початкову енергію до цієї граничної енергії.~\frac{v^2}2-\frac{\mu}r=0
y'(t)=2t+s~Integrate again and use y(0) = 1 to determine the additive constant before evaluating at the right endpoint.~Інтегруйте ще раз та використайте y(0) = 1 для визначення сталої перед підстановкою правого кінця.~y(t)=t^2+st+1,\quad y(2)=4+2s+1~s=3-\frac{1(3-1)}{1-(-3)}~The general solution is a combination of sine and cosine. The left endpoint forces the cosine coefficient to be zero.~Загальний розв’язок є комбінацією синуса та косинуса. Ліва крайова умова зануляє коефіцієнт косинуса.~y(t)=A\cos t+B\sin t,\quad A=0
4u=u_N+u_S+u_E+u_W~Add all four neighbors before dividing. Equal spacing gives all four directions the same weight.~Додайте всі чотири сусідні значення до ділення. Через рівні відстані всі чотири напрями мають однакову вагу.~4u=10+20+30+60=120~16u=4\cdot90+60+u~If M is an interior global maximum, every difference M minus its neighbor is nonnegative. Sum these differences.~Якщо M є внутрішнім глобальним максимумом, кожна різниця між M і сусіднім значенням невід’ємна. Додайте різниці.~4M-\sum_{j=1}^4u_j=0
r=\frac{\kappa\Delta t}{\Delta x^2}~The highest-frequency multiplier is 1 − 4r. Requiring it to stay above −1 or equal to it gives the limiting step.~Множник найвищої частоти дорівнює 1 − 4r. Вимагаючи, щоб він був не нижче −1, одержуємо граничний крок.~1-4r\ge-1\quad\Rightarrow\quad r\le\frac{1}{2}~G=\frac{1-2\cdot1}{1+2\cdot1}~A mode that alternates in both grid directions makes each second difference contribute −4. Add the two contributions before applying the stability test.~Для моди, що чергується в обох напрямах, кожна друга різниця дає −4. Додайте обидва внески перед перевіркою стійкості.~\lambda_D=-4\sin^2(\theta_x/2)-4\sin^2(\theta_y/2)
\lVert q\rVert^2=\frac9{25}+\frac{16}{25}=1~Because q already has length one, the dot product is the signed component. A second multiplication by q would return a vector.~Оскільки довжина q дорівнює одиниці, скалярний добуток є шуканою компонентою зі знаком. Повторне множення на q дало б вектор.~q^\top b=\frac{3}{5}\cdot4+\frac{4}{5}\cdot1~\lVert b-qq^\top b\rVert=\sqrt{0^2+2^2+0^2}~Try transferring an amount from one coefficient to the other identical column. The prediction does not change.~Перенесіть довільну величину з одного коефіцієнта до іншого при однакових стовпцях. Прогноз не зміниться.~a(c_1+t)+a(c_2-t)=a(c_1+c_2)
A_1=12u_1v_1^\top~The remaining rank-one components are orthogonal in the Frobenius inner product. Add their squared lengths before taking the square root.~Залишкові компоненти рангу один ортогональні за скалярним добутком Фробеніуса. До добування кореня додайте квадрати довжин.~\lVert A-A_1\rVert_F^2=4^2+3^2~100\frac{4^2+2^2}{4^2+2^2+1^2}~Try keeping the first coordinate alone and then the second alone. Both errors attain the lower bound from the discarded singular value.~Залиште спершу лише першу, потім лише другу координату. Обидві похибки досягають нижньої межі, заданої відкинутим сингулярним числом.~\lVert I-e_1e_1^\top\rVert_F=\lVert I-e_2e_2^\top\rVert_F=1
p_0=r_0=b-Ax_0=(1,1)^\top~Multiply once by the diagonal matrix. Use dot products to form the scalar numerator and denominator separately.~Виконайте одне множення на діагональну матрицю. Окремими скалярними добутками знайдіть чисельник та знаменник.~Ap_0=(2,6)^\top,\quad p_0^\top Ap_0=8~p^\top A q=1\cdot4+1\cdot4t~Try a nonzero direction that gives equally large positive and negative contributions to the quadratic form.~Виберіть ненульовий напрям, внески якого у квадратичну форму рівні за модулем та протилежні за знаком.~(1,1)A(1,1)^\top=1-1
w_1=8\tau~The second reduction applies to the new interval, so the factor multiplies twice. Use the defining quadratic to avoid rounding τ early.~Друге скорочення діє на оновлений відрізок, тож множник застосовують двічі. Використайте визначальне рівняння, щоб не округлювати τ завчасно.~w_2=8\tau^2,\quad \tau^2=1-\tau~2+(10-1)\cdot1~Keep the two sample values unchanged and imagine a narrow dip inside the discarded interval. The comparison cannot detect that change.~Збережіть обидва пробні значення й уявіть вузьку западину у відкинутому відрізку. Порівняння не здатне виявити цю зміну.~c<d<z,\quad f(z)<f(c)<f(d)
q(\eta)=\max(1-2\eta,8\eta-1)~The first straight line decreases and the second increases. Their intersection is the minimum of the upper envelope.~Перша пряма спадає, друга зростає. Їх перетин є мінімумом верхньої огинальної.~2=(8+2)\eta~\frac{9-1}{9+1}~Isolate an initial error entirely in the eigendirection belonging to L. Substitute the boundary step exactly.~Візьміть початкову похибку лише у власному напрямі, що відповідає L. Підставте точне граничне значення кроку.~1-\frac2L L=-1
\sqrt{900}=30~Use the sample standard deviation directly in the numerator. Dividing by N instead of its square root would underestimate variability.~У чисельник підставте вибіркове стандартне відхилення. Ділення на N замість його квадратного кореня занизило б мінливість.~\mathrm{SE}=\frac{s}{\sqrt N}=\frac{0.6}{30}~N=400\left(\frac{0.04}{0.01}\right)^2~Write the new average using two copies of every term. Cancel the factor two before computing the variance.~Запишіть нове середнє з двома копіями кожного доданка. Скоротіть множник два до обчислення дисперсії.~\frac1{2N}\sum_{i=1}^N2X_i=\frac1N\sum_{i=1}^N X_i`.trim().split('\n').map(r=>r.split('~'));

function detailedSolution(i,kind,staticMode=false){
 const a=notes[i][lang],example=cases[i][lang],v=routesToSolution[i];
 const steps=kind===0?[[a[6],v[0]],[v[1+lang],v[3]],[a[7]]]:kind===1?
 [[example[2]],['',v[4]],[example[3]]]:[[v[5+lang]],['',v[7]],[a[9]]];
 const headers=kind===0?[L('Set up','Постановка'),L('Calculate','Обчислення'),L('Result','Результат')]:kind===1?
 [L('Choose a method','Вибір методу'),L('Substitute','Підстановка'),L('Interpret','Тлумачення')]:
 [L('Idea','Ідея'),L('Key relation','Ключове співвідношення'),L('Conclusion','Висновок')];
 return `<details class="reveal walkthrough"><summary>${L('Step-by-step solution','Покрокове розв’язання')}${icon('plus')}</summary>
 <ol>${steps.map(([s,e],k)=>`<li ${!staticMode&&k?'hidden':''}><strong>${headers[k]}</strong>${s?'<p>'+prose(s)+'</p>':''}${e?mathBlock(e):''}</li>`).join('')}</ol>
 ${staticMode?'':`<div class="walktools"><button data-more>${L('Next step','Наступний крок')} ${arrowRight}</button><button class="under" data-every>${L('Show all','Показати все')}</button><button class="under" data-retry hidden>${L('Back to step one','До першого кроку')}</button><output>1 / 3</output></div>`}</details>`
}
function wireSteps(){
 for(const el of document.querySelectorAll('.walkthrough')){
   const items=Array.from(el.querySelectorAll('li')),more=el.querySelector('[data-more]'),every=el.querySelector('[data-every]'),retry=el.querySelector('[data-retry]');
   let n=1;
   const view=k=>{
     n=k;items.forEach((li,j)=>li.hidden=j>=n);
     more.hidden=every.hidden=n===3;retry.hidden=n<3;
     el.querySelector('output').textContent=n+' / 3';
     const rect=items[k-1].getBoundingClientRect();
     if(rect.bottom>window.innerHeight-60||rect.top<80)items[k-1].scrollIntoView({block:'center'})
   };
   more.onclick=()=>view(Math.min(n+1,3));every.onclick=()=>view(3);retry.onclick=()=>view(1)
 }
}
const visualSteps=new Map();
function blackboard(i,staticMode=false){
 const v=argumentsByTopic[i],at=staticMode?3:visualSteps.get(i)??0;
 const title=L('Visual proof','Наочне доведення');
 const steps=[L('Idea','Ідея'),1,2,3];
 const desc=v[5][lang];
 return `<section class="demonstration${staticMode?' onpaper':' part'}" ${staticMode?'':'id="proof"'}>
 <div class="kicker">${title} · ${pad(i+1)}</div>
 <h2>${v[0][lang]}</h2>
 <p class="claim">${prose(v[1][lang])}</p>
 <div class="chalk">
  <div class="motion-canvas" ${staticMode?'':'id="motionFrame"'}>${scene(i,at)}</div>
  ${staticMode?'':`<div class="transport">
    <button id="motionPlay" aria-label="${L('Play animation','Відтворити анімацію')}">${icon('play')}</button>
    <div class="time-track"><input id="motionTime" type="range" min="0" max="3" step="0.01" value="${at}" aria-label="${L('Animation position','Позиція анімації')}"><i></i><i></i></div>
    <select id="motionRate" aria-label="${L('Playback speed','Швидкість відтворення')}"><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>
    <button id="motionReset" aria-label="${L('Rewind','На початок')}">${icon('rotate')}</button>
    <button id="screenToggle" aria-label="${L('Expand animation','Розгорнути анімацію')}">${icon('expand')}</button>
  </div>`}
  <div class="visual-caption">${prose(desc)}</div>${staticMode?'':'<div id="filmNote" class="film-note"></div>'}
 </div>
 ${staticMode?'':`<div class="proof-tabs" role="group" aria-label="${L('Proof steps','Кроки доведення')}">
 ${steps.map((s,k)=>`<button data-stage="${k}" aria-pressed="${at===k}">${k?'<span>'+L('Step','Крок')+' </span>'+s:s}</button>`).join('')}
 <button aria-pressed="false" id="showProof">${L('All steps','Усі кроки')}</button></div>`}
 ${staticMode?'':`<dialog id="theatre" aria-label="${L('Animation','Анімація')}">
  <div class="theatre-tools"><button id="earlier" aria-label="${L('Previous step','Попередній крок')}">←</button><span id="position"></span><button id="later" aria-label="${L('Next step','Наступний крок')}">→</button><button id="fit" aria-label="${L('Zoom diagram','Масштаб рисунка')}">1×</button><button id="leaveTheatre" aria-label="${L('Close','Закрити')}">${icon('close')}</button></div>
 </dialog>`}
 <div class="explanation" ${staticMode?'':'aria-live="polite"'}>
 ${staticMode?'':`<div data-line="0" ${at!==0?'hidden':''}><p>${L('Play the diagram, drag its timeline or choose a numbered step to connect the picture to the proof.','Запустіть анімацію, пересуньте повзунок або виберіть крок доведення, щоб пов’язати рисунок із формулою.')}</p></div>`}
 ${v.slice(2,5).map((r,k)=>`<div data-line="${k+1}" ${staticMode||at===k+1?'':'hidden'}><div class="stepname">${L('Step','Крок')} ${k+1} / 3</div><p>${prose(r[lang])}</p>${mathBlock(r[2])}</div>`).join('')}
 </div>
 ${staticMode?'':`<div class="step-arrows"><button id="stepBack">← ${L('Back','Назад')}</button><button id="stepNext">${L('Next step','Наступний крок')} →</button></div>`}
 </section>`
}
function runBoard(i){
 const holder=$('#motionFrame'),scrub=$('#motionTime'),play=$('#motionPlay'),rate=$('#motionRate'),back=$('#stepBack'),next=$('#stepNext'),all=$('#showProof');
 const tabs=[...document.querySelectorAll('[data-stage]')],parts=[...document.querySelectorAll('[data-line]')];
 const theatre=$('#theatre'),expand=$('#screenToggle'),frame=$('.chalk'),scale=$('#fit'),earlier=$('#earlier'),later=$('#later');
 const low=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let t=visualSteps.get(i)??0,k=t,playing=false,last=0,af=0,hold=0,expanded=false;
 function labelState(){
   tabs.forEach((el,j)=>el.setAttribute('aria-pressed',String(k===j&&!expanded)));
   parts.forEach((el,j)=>el.hidden=expanded?j===0:j!==k);
   all.setAttribute('aria-pressed',String(expanded));
   back.disabled=k===0;next.disabled=k===3;
   scrub.setAttribute('aria-valuetext',k?L('Step ','Крок ')+k:L('Idea','Ідея'));
   earlier.disabled=k===0;later.disabled=k===3;
   $('#position').textContent=k?L('Step ','Крок ')+k+' / 3':L('Idea','Ідея');
   const tip=argumentsByTopic[i][k?k+1:5][lang];
   $('#filmNote').innerHTML='<span>'+$('#position').textContent+'</span>'+prose(tip);
   visualSteps.set(i,k)
 }
 function draw(position,focus){
   t=Math.max(0,Math.min(position,3));scrub.value=String(t);
   holder.innerHTML=scene(i,t);
   const idx=focus??Math.round(t);if(idx!==k){k=idx;labelState()}
 }
 function changePlay(state){
   cancelAnimationFrame(af);playing=state;
   play.innerHTML=icon(state?'pause':'play');
   label(play,state?L('Pause','Пауза'):L('Play animation','Відтворити анімацію'))
 }
 function advance(now){
   if(!playing)return;
   if(!last)last=now;
   if(now-last<32){af=requestAnimationFrame(advance);return}
   const seconds=Math.min(100,now-last)*Number(rate.value||1)/1000;last=now;
   if(hold>0)hold-=seconds;
   else{
     const dest=Math.min(3,Math.floor(t)+1),pos=Math.min(dest,t+seconds/3);
     if(!low||pos===dest)draw(pos,Math.ceil(pos));
     else t=pos;
     if(pos===dest){hold=4.5;if(pos>=3){changePlay(false);return}}
   }
   af=requestAnimationFrame(advance)
 }
 function select(j){
   changePlay(false);expanded=false;last=0;
   const from=t; k=Math.max(0,Math.min(3,j));labelState();
   if(low||Math.abs(from-k)<.01){draw(k,k);return}
   const go=now=>{
     if(!last)last=now;
     const u=Math.min(1,(now-last)/650);
     draw(from+(k-from)*(u*u*(3-2*u)),k);
     if(u<1)af=requestAnimationFrame(go)
   };
   af=requestAnimationFrame(go)
 }
 // Align on play or when the board returns from fullscreen, never during playback.
 function revealBoard(){
   if(theatre.open)return;
   const pager=$('.pager12'),box=frame.getBoundingClientRect();
   const top=pager&&getComputedStyle(pager).position==='sticky'
     ?(parseFloat(getComputedStyle(pager).top)||0)+pager.offsetHeight
     :Math.max(0,$('.hub-header')?.getBoundingClientRect().bottom||0);
   if(box.top<top||box.bottom>window.innerHeight){
     window.scrollBy({top:Math.round(box.top-top-8),behavior:'instant'})
   }
 }
 play.onclick=()=>{
   if(playing){changePlay(false);return}
   if(t>=2.999)draw(0,0);
   expanded=false;labelState();revealBoard();hold=0;last=0;changePlay(true);af=requestAnimationFrame(advance)
 };
 $('#motionReset').onclick=()=>{changePlay(false);expanded=false;draw(0);labelState()};
 scrub.oninput=()=>{changePlay(false);expanded=false;draw(+scrub.value);labelState()};
 scrub.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(k+(e.key==='ArrowLeft'?-1:1))}};
 tabs.forEach((el,j)=>el.onclick=()=>select(j));
 back.onclick=()=>select(k-1);next.onclick=()=>select(k+1);
 all.onclick=()=>{changePlay(false);expanded=!expanded;labelState()};
 const expandText=L('Expand animation','Розгорнути анімацію');
 label(expand,expandText);
 function normalSize(){
   holder.style.removeProperty('--mag');scale.textContent='1×';holder.scrollLeft=0;holder.scrollTop=0
 }
 function restore(){
   if(frame.parentElement!==theatre)return;
   theatre.parentElement.insertBefore(frame,$('.proof-tabs'));
   normalSize();expand.innerHTML=icon('expand');label(expand,expandText);expand.focus({preventScroll:true});revealBoard()
 }
 scale.onclick=()=>{
   const mag=scale.textContent==='1×'?1.5:scale.textContent==='1.5×'?2:1;
   scale.textContent=mag+'×';holder.style.setProperty('--mag',mag);
   holder.scrollLeft=(holder.scrollWidth-holder.clientWidth)/2;holder.scrollTop=(holder.scrollHeight-holder.clientHeight)/2
 };
 earlier.onclick=()=>select(k-1);later.onclick=()=>select(k+1);
 theatre.onkeydown=e=>{if(e.target===scrub||e.target===rate)return;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){select(k+(e.key==='ArrowRight'?1:-1));e.preventDefault()}};
 expand.onclick=()=>{
   if(theatre.open){theatre.close();return}
   theatre.append(frame);theatre.showModal();
   expand.innerHTML=icon('shrink');label(expand,L('Restore view','Звичайний вигляд'))
 };
 $('#leaveTheatre').onclick=()=>theatre.close();theatre.onclose=restore;
 const stop=()=>{if(document.hidden)changePlay(false)};
 document.addEventListener('visibilitychange',stop);labelState();
 return ()=>{changePlay(false);if(theatre.open){theatre.onclose=null;theatre.close()}document.removeEventListener('visibilitychange',stop)}
}

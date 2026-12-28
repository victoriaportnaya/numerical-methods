// Fixed examples link the three derivation steps, numerical checks and plot presets.
// Lesson number, initial plot parameter, problem (EN/UK), then three rows
// with TeX, the reasoning in each language, checkpoint symbol and its value.
const walks16=String.raw`
1~4~Round 1.3 with four significant binary digits. How far does the stored value move?~Округліть 1,3 до чотирьох значущих двійкових цифр. На скільки зміниться число?
\A{h}=2^{1-p}=\tfrac18~On [1,2) the leading bit is fixed. Three free bits split one unit into eight gaps.~На [1,2) старший біт фіксований. Три вільні біти ділять одиничний проміжок на вісім частин.~h~.125
\B{a}=1+2h=1.25~Divide the distance from 1 by the spacing and round down. This finds the left neighbor.~Поділіть відстань від 1 на крок і візьміть цілу частину. Отримаєте лівого сусіда.~a~1.25
\C{|e|}=\min(x-a,a+h-x)~Compare both distances. The closer endpoint wins. At a tie choose the even last bit.~Порівняйте обидві відстані. Виберіть ближчу межу, а за рівності відстаней округліть до парного.~|e|~.05

2~16~At h = 10⁻¹⁶, evaluate √(1+h) − 1 in binary64. Why can the computed ratio vanish?~Обчисліть √(1+h) − 1 у binary64 за h = 10⁻¹⁶. Чому обчислене відношення може зникнути?
\A{u}=2^{-53}\approx1.11\cdot10^{-16}~Find the halfway distance to the next number above 1. Express it in units of 10⁻¹⁶.~Знайдіть половину відстані до наступного числа після 1. Виміряйте її в одиницях 10⁻¹⁶.~u/10⁻¹⁶~1.1102230246251565
\B{a}=\sqrt{\mathrm{fl}(1+h)}-1~The increment is below that halfway distance. Round the sum before taking its square root.~Приріст менший за знайдену відстань. Округліть суму до обчислення кореня.~a~0
\C{b}=\frac{h}{\sqrt{1+h}+1}~Multiply by the conjugate. Here the rounded denominator equals 2. Express the result in units of h.~Домножте на спряжений вираз. Округлений знаменник дорівнює 2. Виміряйте результат в одиницях h.~b/h~.5

3~2~For r = 2, start the logistic map at x₀ = 0.21. Why does the error shrink so fast?~Для r = 2 почніть ітерації логістичного відображення з x₀ = 0,21. Чому похибка так швидко спадає?
\A{s}=rs(1-s),\quad s=1-1/r~Solve the fixed-point equation for the nonzero solution.~Знайдіть ненульовий розв’язок рівняння нерухомої точки.~s~.5
\B{g'(s)}=r(1-2s)=2-r~The slope multiplies a small displacement to first order. Substitute r.~Похідна множить мале зміщення в першому наближенні. Підставте r.~g′(s)~0
\C{e_1}=(2-r)e_0-re_0^2~Expand g(s+e₀) and subtract s. With the linear term gone, a signed quadratic error remains.~Розкрийте g(s+e₀) і відніміть s. Лінійний член зникає, а квадратичний задає і величину, і знак похибки.~e₁~-.1682

4~9~Bisect [1,2] to locate √2. When is the midpoint error guaranteed to be at most 0.001?~Діліть [1,2] навпіл для пошуку √2. Коли похибка середини гарантовано не перевищить 0,001?
\A{w_k}=(b_0-a_0)2^{-k}~Each sign test retains half the previous width. Compute the width after eight halvings.~Кожна перевірка знака залишає половину попередньої ширини. Обчисліть ширину після восьми поділів.~w₈~.00390625
\B{E_k}=w_k/2~The root cannot lie farther from the midpoint than an endpoint does. Find the bound at step eight.~Корінь не може бути далі від середини, ніж кінець відрізка. Знайдіть межу на восьмому кроці.~E₈~.001953125
\C{k}=\lceil\log_2(1/0.002)\rceil~Solve the inequality for k and round upward. Test one fewer step to prove minimality.~Розв’яжіть нерівність відносно k та округліть угору. Перевірте попередній крок для доведення мінімальності.~k~9

5~2~Start Newton’s method at 2 for x² − 2. Is the error below 0.003 after two steps?~Почніть метод Ньютона з 2 для x² − 2. Чи буде похибка меншою за 0,003 після двох кроків?
\A{f'(x_0)}=2x_0~Differentiate before substituting the starting value. The result is the tangent slope.~Спочатку продиференціюйте, тоді підставте початкове значення. Це нахил дотичної.~f′(x₀)~4
\B{x_1}=x_0-\frac{x_0^2-2}{2x_0}~Intersect the tangent with the horizontal axis. Check that the new estimate stays positive.~Перетніть дотичну з горизонтальною віссю. Перевірте додатність нового наближення.~x₁~1.5
\C{x_2}=\tfrac12(x_1+2/x_1)~Repeat with the new slope. Subtract √2 from the result. The difference is about 0.00245.~Повторіть із новим нахилом. Відніміть √2 від результату. Різниця становить приблизно 0,00245.~x₂~1.4166666666666667

6~1~Use a secant through x = 1 and x = 2 to approximate √2. Which side of the root do you land on?~Наблизьте √2 за допомогою січної через точки з x = 1 та x = 2. З якого боку від кореня опинитеся?
\A{m}=\frac{b^2-a^2}{b-a}=a+b~The constant terms cancel. Divide the difference of two squares by the horizontal distance.~Сталі члени скорочуються. Поділіть різницю квадратів на горизонтальну відстань.~m~3
\B{c}=b-(b^2-2)/m~Start at the right endpoint and use the slope to reach height zero.~Від правого кінця за допомогою нахилу перейдіть до нульової висоти.~c~1.3333333333333333
\C{f(c)}=c^2-2~The residual is signed. A negative value places this positive estimate to the left of √2.~Нев’язка має знак. Від’ємне значення означає, що це додатне наближення лежить ліворуч від √2.~f(c)~-.2222222222222222

7~6~Eliminate x from ax+y=1 and x+y=2 for a=10⁻⁶. How much does a row swap help?~Виключіть x із ax+y=1 та x+y=2 за a=10⁻⁶. Що змінить перестановка рядків?
\A{m_1}=1/a~Without swapping, divide the second coefficient of x by the first. This large multiplier amplifies perturbations.~Без перестановки поділіть другий коефіцієнт при x на перший. Великий множник підсилює збурення.~m₁~1000000
\B{m_2}=a/1~After exchanging both entire rows, repeat the same division with the larger pivot.~Після обміну цілих рядків повторіть ділення з більшим головним елементом.~m₂~.000001
\C{m_1/m_2}=1/a^2~Compare the two multipliers. This ratio describes the elimination step, not the condition number of the system.~Порівняйте множники. Це відношення характеризує крок виключення. Обумовленість системи оцінюють окремо.~m₁/m₂~1e12

8~300~Solve ten systems of size 300 with the same dense matrix. Estimate the work in millions of operations.~Розв’яжіть десять систем порядку 300 з тією самою щільною матрицею. Оцініть роботу в мільйонах операцій.
\A{F}\approx\tfrac23n^3~One LU factorization dominates for large n. Divide the leading operation count by a million.~Для великих n основна робота припадає на LU-розклад. Поділіть головний член на мільйон.~F/10⁶~18
\B{S}\approx2n^2~The two triangular solves cost about n² each. Count one right-hand side in millions.~Два трикутні розв’язання коштують приблизно n² кожне. Порахуйте витрати для однієї правої частини в мільйонах.~S/10⁶~.18
\C{C}=F+10S~Factor once and reuse both triangular factors. Ten separate factorizations and solves would cost 181.8 million.~Виконайте розклад раз і використайте обидва множники повторно. Десять окремих розкладів з розв’язанням коштували б 181,8 млн.~C/10⁶~19.8

9~1~Start Gauss–Seidel at zero for 4x+y=5, x+3y=4. How much residual survives one sweep?~Почніть метод Гауса–Зейделя з нуля для 4x+y=5, x+3y=4. Яка нев’язка залишиться після першого проходу?
\A{x_1}=(5-y_0)/4~Rearrange the first equation and use the old second coordinate.~Виразіть x з першого рівняння та підставте попередню другу координату.~x₁~1.25
\B{y_1}=(4-x_1)/3~Use the freshly computed x₁. Using x₀ instead would give a Jacobi step.~Використайте щойно обчислене x₁. З x₀ замість нього вийшов би крок Якобі.~y₁~.9166666666666666
\C{\|r_1\|_2}=|5-4x_1-y_1|~The second equation is already exact. Only the magnitude of the first residual remains.~Друге рівняння вже виконується точно. Залишається модуль нев’язки першого рівняння.~‖r₁‖₂~.9166666666666666

10~2~Start at (1,1) with A = diag(4,2). When does the tangent of the angle to the first axis fall below 0.01?~Почніть з (1,1) для A = diag(4,2). Коли тангенс кута до першої осі стане меншим за 0,01?
\A{A^kv_0}=\binom{4^k}{b^k}~Each multiplication stretches the coordinates independently. Enter the second coordinate after three steps before normalization.~Кожне множення розтягує координати незалежно. Введіть другу координату після трьох кроків до нормування.~y₃~8
\B{\tan\theta_k}=\frac{b^k}{4^k}=(b/4)^k~Scale by 4ᵏ. The vector becomes (1,t), so the slope is t. Evaluate it after six steps.~Поділіть на 4ᵏ. Вектор набуває вигляду (1,t), а його нахил дорівнює t. Обчисліть його після шести кроків.~t₆~.015625
\C{4-R_k}=\frac{(4-b)t_k^2}{1+t_k^2}~Substitute (1,t) into the Rayleigh quotient. Its error is quadratic in t. Find the first k with t below the threshold, not the first small eigenvalue error.~Підставте (1,t) у частку Релея. Її похибка квадратична за t. Знайдіть перший k, коли саме t стане меншим за поріг.~k~7

11~0.5~Solve x²+y²=2 and x=y. Compare Newton starts (0.5,0.5) and (2,2).~Розв’яжіть x²+y²=2 та x=y. Порівняйте початкові наближення (0,5; 0,5) та (2; 2).
\A{g(a)}=2a^2-2~Both coordinates coincide. Substitute the smaller start into the reduced equation.~Координати збігаються. Підставте менше початкове значення у зведене рівняння.~g(0.5)~-1.5
\B{d}=-g(a)/(4a)~The derivative along the diagonal is 4a. Divide the negative residual by this slope.~Похідна вздовж діагоналі дорівнює 4a. Поділіть нев’язку з протилежним знаком на цей нахил.~d~.75
\C{a+d}=(a+1/a)/2~Reciprocal starts have the same arithmetic mean with their reciprocals. Check it at a=2.~Взаємно обернені старти мають спільне середнє арифметичне. Перевірте за a=2.~x₁~1.25

12~5~For the Lorenz equilibria with β=8/3, how does the positive branch change from ρ=2 to ρ=5?~Для рівноваг системи Лоренца з β=8/3 як зміниться додатна гілка при переході від ρ=2 до ρ=5?
\A{z}=\rho-1~At a nonzero equilibrium y=x. Divide the second equation by x and evaluate z at ρ=5.~У ненульовій рівновазі y=x. Поділіть друге рівняння на x і знайдіть z за ρ=5.~z~4
\B{x^2}=\beta z~The third equation balances xy with βz. Compute the square before taking either root.~У третьому рівнянні xy дорівнює βz. Обчисліть квадрат перед добуванням кореня.~x²~10.666666666666666
\C{\frac{x_+(5)}{x_+(2)}}=\sqrt{4/1}~Divide the positive roots. The common factor β cancels under the radical.~Поділіть додатні корені. Спільний множник β під коренем скорочується.~x₊(5)/x₊(2)~2

13~2~Interpolate f(x)=1/(1+25x²) at −1, 0, 1. Evaluate the uniform quadratic at x=0.5.~Інтерполюйте f(x)=1/(1+25x²) у точках −1, 0, 1. Обчисліть значення полінома в x=0,5.
\A{P(x)}=1+c x^2~Equal endpoint data and symmetric nodes remove the odd term. Evaluate the endpoint value f(1).~Рівні значення на кінцях та симетричні вузли усувають непарний член. Знайдіть f(1).~f(1)~.038461538461538464
\B{c}=f(1)-1~At zero the polynomial equals one. Use the endpoint to determine its curvature coefficient.~У нулі поліном дорівнює одиниці. Використайте крайній вузол для визначення коефіцієнта при квадраті.~c~-.9615384615384616
\C{P(1/2)}=1+c/4~Substitute x=1/2. Compare with f(1/2)=4/29 to see the error between nodes.~Підставте x=1/2. Порівняйте з f(1/2)=4/29, щоб побачити похибку між вузлами.~P(1/2)~.7596153846153846

14~2~Through (0,0), (1,2), (2,0), how far above the broken line is the natural spline at x=0.5?~Через (0;0), (1;2), (2;0) проведено природний сплайн. На скільки він вищий за ламану в x=0,5?
\A{M_1}=-3a~The outer second derivatives vanish. The interior equation is 4M₁=−12a for peak height a.~Крайні другі похідні нульові. Внутрішнє рівняння має вигляд 4M₁=−12a для висоти вершини a.~M₁~-6
\B{S(x)}=a x(3-x^2)/2~Integrate S″=M₁x twice on the first interval and use the endpoint data. Evaluate at 1/2.~Двічі проінтегруйте S″=M₁x на першому відрізку та використайте крайні дані. Підставте 1/2.~S(1/2)~1.375
\C{S(x)-ax}=a x(1-x^2)/2~Subtract the height of the straight segment at the same x.~Відніміть висоту прямолінійної ділянки в тій самій точці.~S−L~.375

15~6~Increase the observation at x=4 from 5 to 6. Which point of the fitted line stays fixed?~Збільште спостереження при x=4 з 5 до 6. У якій точці пряма регресії залишиться нерухомою?
\A{\Delta\bar y}=\delta/5~Only one of five values moves. Its change δ equals one.~Змінюється лише одне з п’яти значень. Його приріст δ дорівнює одиниці.~Δȳ~.2
\B{\Delta m}=\frac{(4-2)\delta}{10}~Center the x values at 2. The sum of their squared deviations is 10.~Центруйте значення x навколо 2. Сума квадратів їхніх відхилень дорівнює 10.~Δm~.2
\C{0}=\Delta\bar y+(x-2)\Delta m~Set the predicted change to zero and isolate x. The two fitted lines cross there.~Прирівняйте зміну прогнозу до нуля та виразіть x. У цій точці прямі перетинаються.~x~1

16~5~Balance the error model E(h)=h²+2ε/h at ε=10⁻¹⁵. What happens if the noise falls a thousandfold?~Збалансуйте оцінку E(h)=h²+2ε/h за ε=10⁻¹⁵. Що зміниться при зменшенні шуму в тисячу разів?
\A{E'(h)}=2h-2\varepsilon/h^2~Set the derivative to zero and multiply by h². Give the resulting h³.~Прирівняйте похідну до нуля і помножте на h². Визначте h³.~h³~1e-15
\B{h_*}=\sqrt[3]{\varepsilon}~The second derivative is positive. The unique positive critical point is a minimum.~Друга похідна додатна. Єдина додатна критична точка є мінімумом.~h*~.00001
\C{h_{\rm new}/h_*}=1000^{-1/3}~Take the cube root of the noise ratio. Actual rounding errors may oscillate around the model.~Добудьте кубічний корінь із відношення рівнів шуму. Реальна похибка округлення може коливатися навколо оцінки.~hₙₑw/h*~.1

17~2~Use two panels to integrate sin x on [0,π]. What area do the trapezoids miss?~Проінтегруйте sin x на [0,π] двома трапеціями. Яку площу вони пропускають?
\A{h}=\pi/n~Split the full length into two equal bases.~Поділіть довжину відрізка на дві рівні основи.~h~1.5707963267948966
\B{T_2}=h(0/2+1+0/2)~Each endpoint is used once with half weight. The center is shared by both panels.~Крайні точки входять з половинною вагою. Центральна точка спільна для обох трапецій.~T₂~1.5707963267948966
\C{I-T_2}=2-T_2~Integrate exactly using −cos x. Concavity puts each chord below the graph.~Знайдіть точний інтеграл за первісною −cos x. Через увігнутість хорди лежать під графіком.~I−T₂~.42920367320510344

18~4~For f(x)=1/(1+100(x−0.4)²) on [0,1], compute the exact area to check adaptive integration.~Для f(x)=1/(1+100(x−0,4)²) на [0,1] знайдіть точну площу для перевірки адаптивного інтегрування.
\A{u}=10(x-0.4)~Shift the peak to the origin and rescale. Compute the lower integration limit.~Перенесіть вершину в початок координат та змініть масштаб. Знайдіть нижню межу інтегрування.~u(0)~-4
\B{dx}=du/10~The upper limit uses the same change of variable. Keep the factor 1/10 outside the integral.~Для верхньої межі застосуйте ту саму заміну. Винесіть множник 1/10 за знак інтеграла.~u(1)~6
\C{I}=\frac{\arctan6+\arctan4}{10}~Use the derivative of arctan and its odd symmetry. Evaluate angles in radians.~Використайте похідну й непарність арктангенса. Кути вимірюйте в радіанах.~I~0.27314653130483024

19~0.25~For y′=−2y with y(0)=1 use h=1/4. What does Euler predict at time 1?~Для y′=−2y та y(0)=1 візьміть h=1/4. Що передбачає метод Ейлера в момент 1?
\A{R}=1-2h~Substitute the right-hand side into the update and factor out yₖ.~Підставте праву частину у формулу кроку й винесіть yₖ за дужки.~R~.5
\B{n}=1/h~Count the intervals, excluding the starting point.~Порахуйте відрізки, не враховуючи початкову точку як окремий крок.~n~4
\C{y_n}=R^ny_0~Apply the same factor on each step. Compare with exp(−2), about 0.1353.~На кожному кроці застосуйте той самий множник. Порівняйте з exp(−2), приблизно 0,1353.~y₄~.0625

20~12~For y′=y on [0,2] and 12 RK4 steps, estimate the error reduction when doubling n.~Для y′=y на [0,2] і 12 кроків RK4 оцініть зменшення похибки при подвоєнні n.
\A{h}=2/n~Compute the distance between consecutive stages of the time grid.~Знайдіть відстань між сусідніми вузлами часової сітки.~h~.16666666666666666
\B{e^h-R_4(h)}=h^5/120+O(h^6)~The fourth-degree Taylor polynomial matches through h⁴. Enter the first missing exponent.~Поліном Тейлора четвертого степеня збігається до h⁴ включно. Введіть перший пропущений показник.~p~5
\C{E(h)/E(h/2)}\to2^{p-1}~Over a fixed interval there are O(1/h) local defects. Find the asymptotic improvement factor.~На фіксованому відрізку накопичуються O(1/h) локальних похибок. Визначте асимптотичний коефіцієнт поліпшення.~E(h)/E(h/2) →~16

21~32~For q=(1,0), v=(0,1), μ=1, take 32 Verlet steps per nominal orbit. What survives the first drift?~Для q=(1,0), v=(0,1), μ=1 візьміть 32 кроки Верле за номінальний оберт. Що зберігає перше зміщення?
\A{h}=2\pi/n~Divide the circular period by the number of steps.~Поділіть період руху по колу на кількість кроків.~h~.19634954084936207
\B{v_{1/2}}=(-h/2,1)~The acceleration is initially (−1,0). Apply half a kick and enter the new horizontal velocity.~Початкове прискорення дорівнює (−1,0). Зробіть півкроку за швидкістю та введіть її нову горизонтальну складову.~vₓ~-0.09817477042468103
\C{L}=\det(q+h v_{1/2},v_{1/2})~Expand the determinant. The two parallel columns in the added term give zero.~Розкрийте визначник. Два пропорційні стовпці додаткового члена дають нуль.~L~1

22~2.65~Shoot from y(0)=0 with slope 2.65 for y″=−2. Which slope reaches y(1)=1?~Почніть з y(0)=0 і нахилу 2,65 для y″=−2. За якого нахилу отримаємо y(1)=1?
\A{y(t)}=st-t^2~Integrate twice using the starting conditions. Evaluate at t=1.~Двічі проінтегруйте з урахуванням початкових умов. Обчисліть значення при t=1.~y(1)~1.65
\B{F(s)}=y(1)-1=s-2~Subtract the target from the endpoint. A positive sign means overshooting.~Відніміть ціль від кінцевого значення. Додатний знак означає перевищення цілі.~F(s)~.65
\C{s_1}=s-F(s)/F'(s)~The endpoint depends linearly on the initial slope with coefficient one. A single Newton update suffices.~Кінцеве значення лінійно залежить від початкового нахилу з коефіцієнтом один. Достатньо одного кроку Ньютона.~s₁~2

23~9~On a 19×19 grid, heat only the top edge to 100. When does Jacobi first change the center?~На сітці 19×19 нагрійте лише верхній край до 100. Коли ітерації Якобі вперше змінять центр?
\A{u^{1}_{1,9}}=(100+0+0+0)/4~Average the four old neighbors in the first interior row.~Усередніть чотири попередні сусідні значення в першому внутрішньому рядку.~u¹₁,₉~25
\B{d}=(19-1)/2~With simultaneous updates a positive value travels at most one edge per sweep. Count the edges to the center.~За одночасного оновлення додатне значення долає щонайбільше одне ребро за прохід. Порахуйте ребра до центру.~d~9
\C{u^d_{9,9}}=100\cdot4^{-d}~Only the straight shortest path has arrived. Every averaging step contributes a factor 1/4.~Дійшов лише прямий найкоротший шлях. Кожне усереднення додає множник 1/4.~u⁹₉,₉~.0003814697265625

24~0.56~Use r=0.56 for the most oscillatory heat mode. Does its amplitude grow after two explicit steps?~Візьміть r=0,56 для найбільш коливальної моди теплопровідності. Чи зросте амплітуда за два явні кроки?
\A{G_E}=1-4r~The alternating mode has sin²(θ/2)=1. Compute the signed multiplier.~Для знакозмінної моди sin²(θ/2)=1. Обчисліть множник зі знаком.~Gₑ~-1.24
\B{u_2}=G_E^2u_0~Start with amplitude 1. Two sign reversals restore the original sign.~Почніть з амплітуди 1. Дві зміни знака повертають початковий знак.~u₂~1.5376
\C{r}=\kappa\,\Delta t/\Delta x^2~Keep r fixed while halving the cell width. Enter the ratio of new to old time step. This preserves the same instability.~Збережіть r, зменшивши ширину комірки вдвічі. Введіть відношення нового кроку часу до старого. Нестійкість залишиться такою самою.~Δt′/Δt~.25

25~0~Project b=(2,1) onto the horizontal line. Why is every other point on it farther away?~Спроєктуйте b=(2,1) на горизонтальну пряму. Чому решта точок цієї прямої розташовані далі?
\A{d}=q^\top b~Use the horizontal unit vector q=(1,0). The dot product gives the coordinate along the line.~Візьміть горизонтальний одиничний вектор q=(1,0). Скалярний добуток дає координату вздовж прямої.~d~2
\B{r}=b-dq~Remove the horizontal component and find the length of the remainder.~Відніміть горизонтальну складову й знайдіть довжину залишку.~‖r‖~1
\C{\|b-tq\|^2}=\|r\|^2+(t-d)^2~The cross term vanishes by orthogonality. Compute the squared distance for t=3.~Перехресний член зникає через ортогональність. Знайдіть квадрат відстані для t=3.~‖b−3q‖²~2

26~0.025~For A=diag(2,0.025), perturb the second data coordinate by 0.01. How large is the solution change?~Для A=diag(2; 0,025) змініть другу координату даних на 0,01. Як зміниться розв’язок?
\A{\kappa_2}=2/s~Divide the largest singular value by the smallest positive one. The matrix is invertible here.~Поділіть найбільше сингулярне число на найменше. Для цього s матриця оборотна.~κ₂~80
\B{\|A-A_1\|_2}=s~The rank-one truncation drops only the short semi-axis. Enter its length.~Наближення рангу один відкидає лише малу піввісь. Введіть її довжину.~‖A−A₁‖₂~.025
\C{\Delta x_2}=\Delta b_2/s~Solving reverses the compression. Divide the data perturbation by the short semi-axis.~Розв’язування обертає стискання. Поділіть збурення даних на довжину малої півосі.~Δx₂~.4

27~3~For A=diag(1,3) and b=(1,1), start at zero. Find the residual norm after eight steepest descent steps.~Для A=diag(1,3) і b=(1,1) почніть з нуля. Знайдіть норму нев’язки після восьми кроків найшвидшого спуску.
\A{\alpha}=\frac{r^\top r}{r^\top Ar}~For the first residual (1,1), divide its squared length by the weighted sum of squares.~Для першої нев’язки (1,1) поділіть квадрат довжини на зважену суму квадратів.~α~.5
\B{r_1}=(1-\alpha,1-3\alpha)~Compute the second signed coordinate. Both magnitudes remain equal, so the same step repeats.~Знайдіть другу координату зі знаком. Модулі обох координат рівні, тому довжина кроку повторюється.~r₁,₂~-.5
\C{\|r_k\|_2}=\sqrt{2}\,(1/2)^k~Each update halves the norm. Multiply by the initial norm after eight halvings.~Кожне оновлення зменшує норму вдвічі. Врахуйте початкову норму після восьми поділів.~‖r₈‖₂~.005524271728019903

28~4~After four golden-section reductions of [0,10], bound the loss in f(x)=(x−3)² at the midpoint.~Після чотирьох скорочень [0,10] золотим перерізом оцініть втрату f(x)=(x−3)² у середині відрізка.
\A{\rho}=(\sqrt5-1)/2~Reuse one interior point by matching the two scales. Choose the positive root of ρ²+ρ−1=0.~Зрівняйте масштаби для повторного використання внутрішньої точки. Виберіть додатний корінь ρ²+ρ−1=0.~ρ~.6180339887498949
\B{w_4}=10\rho^4~Multiply the old width by ρ at every reduction. Keep the full precision of ρ.~На кожному кроці множте ширину на ρ. Зберігайте всі цифри ρ.~w₄~1.458980337503155
\C{f(m)-f(3)}\le(w_4/2)^2~The minimizer stays inside. Square half the width to get an upper bound on the loss.~Мінімум залишається всередині. Піднесіть половину ширини до квадрата для верхньої межі втрати.~(w₄/2)²~.532155906305205

29~0.2~Minimize (x²+9y²)/2 from (1,1) at η=0.2. What is the worst contraction factor?~Мінімізуйте (x²+9y²)/2 зі стартом (1,1) при η=0,2. Який найбільший коефіцієнт стискання?
\A{x_1}=(1-\eta)x_0~The first component of the gradient equals x. Subtract η times that component.~Перша компонента градієнта дорівнює x. Відніміть цю компоненту, помножену на η.~x₁~.8
\B{y_1}=(1-9\eta)y_0~The second curvature is nine times larger. Retain the sign of the update.~Друга кривина в дев’ять разів більша. Збережіть знак оновленої координати.~y₁~-.8
\C{q}=\max(|1-\eta|,|1-9\eta|)~Compare magnitudes. Equal and opposite factors balance the two extreme directions.~Порівняйте модулі. Рівні за модулем множники протилежних знаків урівноважують крайні напрями.~q~.8

30~250~Estimate the integral of x² on [0,1] from uniform draws. How many draws halve the standard error at N=250?~Оцініть інтеграл x² на [0,1] рівномірними вибірками. Скільки спостережень удвічі зменшать стандартну похибку при N=250?
\A{\mathbb E[U^2]}=\int_0^1 x^2\,dx~Integrate the square with uniform density one. This is the mean of one observation.~Проінтегруйте квадрат зі сталою щільністю один. Це середнє одного спостереження.~E[U²]~.3333333333333333
\B{\mathrm{Var}(U^2)}=1/5-(1/3)^2~The second moment of U² is the fourth moment of U. Subtract the squared mean.~Другий момент U² є четвертим моментом U. Відніміть квадрат середнього.~Var(U²)~.08888888888888889
\C{\mathrm{SE}}=\sqrt{4/(45N)}~Independence divides variance by sample size. Halving its square root requires four times as many samples.~За незалежності дисперсія середнього ділиться на обсяг вибірки. Щоб удвічі зменшити її корінь, потрібно вчетверо більше спостережень.~N′~1000
`.trim().split(/\n\s*\n/).map(block=>{
 const [head,...rows]=block.split('\n').map(r=>r.split('~'));
 const [id,v,...question]=head;
 return {id:+id,v:+v,question,steps:rows.map(([tex,en,uk,key,value])=>({tex,hint:[en,uk],key,value:+value}))}
});

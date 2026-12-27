const modules=[
['Error analysis & scientific computing','Аналіз похибок і наукові обчислення'],
['Root finding','Знаходження коренів'],
['Linear systems','Системи лінійних рівнянь'],
['Eigenvalues & nonlinear systems','Власні значення та нелінійні системи'],
['Interpolation & approximation','Інтерполяція та апроксимація'],
['Differentiation & integration','Диференціювання та інтегрування'],
['Ordinary differential equations','Звичайні диференціальні рівняння'],
['Boundary problems & PDEs','Крайові задачі та рівняння з частинними похідними']
];
const titles=[
['Floating-point arithmetic','Арифметика з рухомою комою'],
['Error propagation & conditioning','Поширення похибок та обумовленість'],
['Scientific computing & the logistic map','Наукові обчислення та логістичне відображення'],
['Bisection','Метод бісекції'],
['Newton’s method & fractals','Метод Ньютона і фрактали'],
['The secant method & convergence','Метод січних і збіжність'],
['Gaussian elimination & pivoting','Метод Гауса та вибір головного елемента'],
['LU factorization & operation counts','LU-розклад і кількість операцій'],
['Jacobi, Gauss–Seidel & SOR','Методи Якобі, Гауса–Зейделя та релаксації'],
['The power method','Степеневий метод'],
['Newton’s method for systems','Метод Ньютона для систем'],
['Equilibria of the Lorenz system','Положення рівноваги системи Лоренца'],
['Lagrange interpolation','Інтерполяція Лагранжа'],
['Cubic splines','Кубічні сплайни'],
['Least-squares approximation','Метод найменших квадратів'],
['Finite differences','Скінченні різниці'],
['Composite quadrature rules','Складені квадратурні формули'],
['Gaussian & adaptive quadrature','Квадратури Гауса й адаптивне інтегрування'],
['Euler’s method & stability','Метод Ейлера та стійкість'],
['Runge–Kutta methods','Методи Рунге–Кутти'],
['Systems of ODEs & orbital motion','Системи ЗДР та рух по орбіті'],
['The shooting method','Метод стрільби'],
['Laplace’s equation on a grid','Рівняння Лапласа на сітці'],
['Diffusion & Crank–Nicolson','Дифузія та схема Кранка–Ніколсон']
];
const notes=[];
function lesson(en,uk,answer){notes.push([en.trim().split('\n'),uk.trim().split('\n'),answer])}
lesson(`Why does adding a tiny number to 1 sometimes leave 1 unchanged?
Write a normal binary number as a sign, a leading 1 with fractional bits and a power of two. Binary64 stores 1 sign bit, 11 exponent bits and 52 fraction bits. The implicit leading 1 gives 53 significant bits. Zero and subnormal numbers use a different rule.
x = (−1)ˢ × (1.b₁b₂…)₂ × 2ᵉ   |   ε = 2⁻⁵²
Near 1 the gap to the next larger number is ε. Between adjacent powers of two the gap is constant, then doubles. Rounding to nearest, ties to even, gives relative error at most u = ε/2 for a single correctly rounded operation with a normal result, away from overflow. A finite binary fraction can only have a power of two in its reduced denominator.
Represent 5.25 in binary.|Split it into 4 + 1 + 1/4. The bits in positions 2, 0 and −2 are set.|This gives 101.01₂ = 1.0101₂ × 2². It is exactly representable.|By contrast 0.1 = 1/10 repeats in binary, so 0.1 + 0.2 can differ from 0.3.
With 4 significant binary bits including the leading bit, what is the gap immediately above 2?
At 2 the exponent is 1. Scale the spacing at 1 by two.
The next number after 1.000₂ × 2 is 1.001₂ × 2, a difference of 2 × 2⁻³ = 0.25.
Explain why (10¹⁶ + 1) − 10¹⁶ and (10¹⁶ − 10¹⁶) + 1 differ in binary64.
The spacing at 10¹⁶ is 2. The first addition is a tie and rounds to 10¹⁶, giving 0. In the other order the subtraction is exact and the result is 1. Floating-point addition is not associative.`,
`Чому додавання дуже малого числа до одиниці іноді не змінює результату?
Нормальне двійкове число задають знаком, одиницею з дробовими бітами та степенем двійки. У binary64 маємо 1 біт знака, 11 бітів порядку та 52 біти дробової частини. Разом із неявною старшою одиницею це 53 значущі біти. Нуль і субнормальні числа кодують інакше.
x = (−1)ˢ × (1.b₁b₂…)₂ × 2ᵉ   |   ε = 2⁻⁵²
Відстань від 1 до наступного більшого числа дорівнює ε. Між сусідніми степенями двійки крок сталий, а далі подвоюється. За округлення до найближчого з вибором парного при рівності відстаней відносна похибка однієї правильно округленої операції не перевищує u = ε/2 для нормального результату без переповнення. У нескоротного скінченного двійкового дробу знаменник є степенем двійки.
Запишіть 5,25 у двійковій системі.|Розкладемо число як 4 + 1 + 1/4. Одиниці стоять у розрядах 2, 0 та −2.|Отже, 101.01₂ = 1.0101₂ × 2². Число подається точно.|Дріб 0,1 = 1/10 у двійковій системі періодичний, тому сума 0,1 + 0,2 може відрізнятися від 0,3.
Який крок одразу праворуч від 2 за наявності 4 значущих двійкових бітів разом зі старшою одиницею?
Для 2 порядок дорівнює 1. Подвойте крок біля одиниці.
Після 1.000₂ × 2 іде 1.001₂ × 2. Різниця дорівнює 2 × 2⁻³ = 0,25.
Чому (10¹⁶ + 1) − 10¹⁶ та (10¹⁶ − 10¹⁶) + 1 у binary64 відрізняються?
Крок біля 10¹⁶ дорівнює 2. Перша сума посередині між двома числами округлюється до 10¹⁶ і дає після віднімання 0. За іншого порядку віднімання точне, і відповідь дорівнює 1. Асоціативність додавання порушується.`,.25)
lesson(`How many digits in a computed answer can you trust?
For an estimate a of x, absolute error is |a − x| and relative error is |a − x|/|x| for x ≠ 0. Truncation replaces a limiting process with finitely many operations. Roundoff comes from finite precision. For a differentiable f, Taylor expansion gives Δf ≈ f′(x)Δx.
κ = |x f′(x) / f(x)|   |   |Δf| ≲ Σᵢ |∂ᵢf| |Δxᵢ|
For small perturbations and nonzero x and f(x), the relative condition number κ multiplies relative input error to first order. Conditioning is a property of the problem. A backward stable algorithm solves a nearby problem exactly. Subtracting nearly equal rounded numbers can magnify their earlier errors. Use an absolute tolerance near zero.
Estimate the effect of a radius error on area.|Let r = 10 ± 0.02 and A = πr². The relative input uncertainty is 0.002.|Since A′ = 2πr, κ = 2. Relative area uncertainty is about 0.004.|This is about 1.257 square units. The omitted quadratic term is π(0.02)².
For f(x) = x³ and a relative input error of 0.02, estimate the relative output error to first order as a decimal.
Compute x f′(x)/f(x).
For x ≠ 0 the factor is 3. The estimate is 3 × 0.02 = 0.06.
Rearrange √(1 + h) − 1 for small h. Why is this helpful?
Multiply by the conjugate to obtain h/(√(1 + h) + 1). Even if 1 + h rounds to 1, the numerator retains h and the denominator is close to 2.`,
`Скільком цифрам у результаті обчислень можна довіряти?
Для наближення a числа x абсолютна похибка дорівнює |a − x|, а відносна похибка за x ≠ 0 дорівнює |a − x|/|x|. Похибка зрізання виникає через заміну граничного процесу скінченним числом дій, а похибка округлення — через обмежену точність. Для диференційовної f розклад Тейлора дає Δf ≈ f′(x)Δx.
κ = |x f′(x) / f(x)|   |   |Δf| ≲ Σᵢ |∂ᵢf| |Δxᵢ|
Для малих збурень і ненульових x та f(x) відносне число обумовленості κ показує, у скільки разів зміниться відносна похибка в першому наближенні. Обумовленість є властивістю задачі. Зворотно стійкий алгоритм точно розв’язує близьку задачу. Віднімання близьких округлених чисел може підсилити попередні похибки. Біля нуля використовуйте абсолютний допуск.
Оцініть вплив похибки радіуса на площу.|Нехай r = 10 ± 0,02, A = πr². Відносна невизначеність радіуса становить 0,002.|Оскільки A′ = 2πr, маємо κ = 2. Відносна похибка площі приблизно 0,004.|В абсолютних одиницях це близько 1,257. Ми відкинули доданок π(0,02)².
Для f(x) = x³ відносна похибка аргументу дорівнює 0,02. Оцініть відносну похибку результату в першому наближенні десятковим дробом.
Обчисліть x f′(x)/f(x).
Для x ≠ 0 множник дорівнює 3. Отримуємо 3 × 0,02 = 0,06.
Як перетворити √(1 + h) − 1 для малих h? Чому це корисно?
Домножимо чисельник і знаменник на спряжений вираз. Маємо h/(√(1 + h) + 1). Навіть коли 1 + h округлиться до 1, у чисельнику залишиться h, а знаменник буде близьким до 2.`,.06)
lesson(`Can a one-line recurrence produce chaos?
A script executes commands in order. A function maps inputs to outputs. In MATLAB, x = 0:0.1:1 creates a row vector, A = [1 2; 3 4] a matrix. Use A(2,1) for the entry 3, .* and .^ for elementwise operations and * for matrix products. A for loop repeats a known number of times. A while loop tests a logical condition before each pass. Add a maximum count.
xₙ₊₁ = g(xₙ) = r xₙ(1 − xₙ)   |   0 ≤ r ≤ 4
The unit interval is invariant because x(1 − x) ≤ 1/4 there. Near a fixed point, the error is multiplied by g′. The positive fixed point 1 − 1/r attracts for 1 < r < 3 since |2 − r| < 1. Beyond 3, periods double. Plot the last iterates after discarding transients for many r to see the bifurcation diagram.
Follow a population with r = 2 and x₀ = 0.2.|Apply g once to get 2 × 0.2 × 0.8 = 0.32.|Repeat to get 0.4352. The nonzero fixed point solves 1 = 2(1 − x), giving 0.5.|A line plot against iteration number reveals how fast the initial value is forgotten.
Find the nonzero fixed point for r = 2.5.
Divide the fixed-point equation by x.
1 = 2.5(1 − x), hence x = 0.6. Its derivative is −0.5, so small errors alternate and shrink.
Using successive period doublings at 3, 3.44949, 3.54409 and 3.56441, estimate the Feigenbaum ratio twice.
Divide each parameter gap by the next. The ratios are 0.44949/0.09460 ≈ 4.75 and 0.09460/0.02032 ≈ 4.66. Estimates approach about 4.669 for this cascade. Finite samples alone do not prove the limit.`,
`Чи може рекурентна формула з одного рядка породити хаос?
Скрипт виконує команди послідовно. Функція перетворює вхідні дані на результат. У MATLAB x = 0:0.1:1 створює вектор-рядок, A = [1 2; 3 4] задає матрицю. A(2,1) повертає 3, .* і .^ діють поелементно, а * множить матриці. Цикл for виконує задану кількість кроків, while перевіряє логічну умову перед кожним кроком. Обмежте кількість повторень.
xₙ₊₁ = g(xₙ) = r xₙ(1 − xₙ)   |   0 ≤ r ≤ 4
Відрізок [0, 1] інваріантний, бо на ньому x(1 − x) ≤ 1/4. Біля нерухомої точки похибка множиться приблизно на g′. Додатна нерухома точка 1 − 1/r притягує при 1 < r < 3, адже |2 − r| < 1. Після 3 починаються подвоєння періоду. Для побудови біфуркаційної діаграми переберіть значення r та нанесіть останні ітерації, відкинувши перехідний процес.
Дослідіть популяцію за r = 2 і x₀ = 0,2.|Перша ітерація дає 2 × 0,2 × 0,8 = 0,32.|Друга дає 0,4352. Із рівняння 1 = 2(1 − x) знаходимо ненульову нерухому точку 0,5.|Графік за номером ітерації показує, як швидко зникає вплив початкового стану.
Знайдіть ненульову нерухому точку для r = 2,5.
Поділіть рівняння нерухомої точки на x.
1 = 2,5(1 − x), тому x = 0,6. Похідна дорівнює −0,5, тож малі похибки змінюють знак і зменшуються.
За значеннями параметра подвоєння періоду 3, 3,44949, 3,54409 і 3,56441 двічі оцініть відношення Фейгенбаума.
Поділіть кожну різницю параметрів на наступну. Отримаємо 0,44949/0,09460 ≈ 4,75 та 0,09460/0,02032 ≈ 4,66. Для цього каскаду оцінки наближаються до 4,669. Скінченна вибірка не доводить існування границі.`,.6)
lesson(`How can we guarantee a root stays inside a shrinking interval?
If f is continuous on [a,b] and the endpoint values have opposite signs, the intermediate value theorem guarantees a zero. Check for endpoint zeros first. Evaluate the midpoint and keep the half with a sign change. If f(m) = 0, stop.
m = a + (b − a)/2   |   |mₙ − x★| ≤ (b₀ − a₀)/2ⁿ⁺¹
After n halvings the midpoint is at most half the remaining width from a root in the bracket. Halving the width gives linear convergence of this bound. Stop at the target half-width or when floating-point arithmetic can no longer move the midpoint.
Enclose √2 on [1,2] using f(x) = x² − 2.|f(1.5) = 0.25, so retain [1,1.5].|f(1.25) = −0.4375, so retain [1.25,1.5].|The new midpoint is 1.375 with guaranteed error at most 0.125.
How many halvings of [0,8] ensure a midpoint error at most 0.01?
Solve 4/2ⁿ ≤ 0.01 for an integer n.
2ⁿ must be at least 400. Since 256 < 400 ≤ 512, nine halvings suffice.
Can sign tests locate every root? Consider (x − 1)² and 1/x.
The double root at 1 has no sign change. Across zero, 1/x changes sign but has a pole. The first example defeats detection, the second violates continuity.`,
`Як гарантовано втримати корінь усередині відрізка, що звужується?
Якщо f неперервна на [a,b], а значення на кінцях мають протилежні знаки, за теоремою про проміжні значення існує нуль. Спершу перевірте кінці на рівність нулю. Обчисліть значення в середині й залиште половину зі зміною знака. Якщо f(m) = 0, зупиніться.
m = a + (b − a)/2   |   |mₙ − x★| ≤ (b₀ − a₀)/2ⁿ⁺¹
Після n поділів відстань від середини до кореня у відрізку не перевищує половини його довжини. Межа похибки спадає лінійно. Зупиніться за потрібної точності або якщо округлення вже не дає змінити середину.
Локалізуйте √2 на [1,2] для f(x) = x² − 2.|f(1,5) = 0,25, отже залишаємо [1, 1,5].|f(1,25) = −0,4375, тож далі маємо [1,25, 1,5].|Нова середина дорівнює 1,375 з гарантованою похибкою до 0,125.
Скільки поділів навпіл відрізка [0,8] гарантують похибку середини не більш як 0,01?
Знайдіть ціле n, для якого 4/2ⁿ ≤ 0,01.
Потрібно 2ⁿ ≥ 400. Оскільки 256 < 400 ≤ 512, достатньо дев’яти поділів.
Чи завжди працює перевірка знаків? Розгляньте (x − 1)² та 1/x.
При подвійному корені 1 знак не змінюється. Функція 1/x змінює знак через нуль, де має полюс. У першому випадку корінь можна пропустити, у другому порушено неперервність.`,9)
lesson(`Where does the tangent line cross the horizontal axis?
Replace f(x + s) by f(x) + f′(x)s and set it to zero. For a twice continuously differentiable function near a simple root α and a sufficiently close start, the linear term in the error cancels. Taylor expansion gives quadratic convergence when the leading coefficient is nonzero.
xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)   |   eₙ₊₁ ≈ f″(α)eₙ²/(2f′(α))
A tiny derivative can launch a step far away. Monitor both residual and step size, limit iterations and fall back to bisection if a step leaves a valid bracket. For z³ − 1 in the complex plane, color each initial point by the root reached. The intertwined basin boundaries form a Newton fractal.
Find √2 starting at 2.|Use f = x² − 2 and f′ = 2x, giving xₙ₊₁ = (xₙ + 2/xₙ)/2.|The first two estimates are 1.5 and 17/12.|The third is 577/408 ≈ 1.414216. The residual has dropped below 0.000007.
Take one Newton step for x² − 5 starting at 2.
Subtract the residual divided by 2x.
2 − (4 − 5)/4 = 2.25.
Derive the rate for f(x) = (x − α)ᵐ with integer m ≥ 2.
The correction is (x − α)/m away from α, so eₙ₊₁ = (1 − 1/m)eₙ. Convergence is linear. Multiplying the correction by the known multiplicity reaches α in one step here.`,
`Де дотична перетинає горизонтальну вісь?
Замінимо f(x + s) на f(x) + f′(x)s і прирівняємо до нуля. Для двічі неперервно диференційовної функції поблизу простого кореня α за достатньо близького старту лінійний член похибки зникає. Розклад Тейлора дає квадратичну збіжність за ненульового провідного коефіцієнта.
xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)   |   eₙ₊₁ ≈ f″(α)eₙ²/(2f′(α))
Мала похідна може спричинити надто великий крок. Стежте за нев’язкою й довжиною кроку, обмежте число ітерацій. Якщо крок виходить за відрізок локалізації, скористайтеся бісекцією. Для z³ − 1 розфарбуйте початкові точки комплексної площини за коренем, до якого вони прямують. Межі басейнів притягання утворюють фрактал Ньютона.
Знайдіть √2 зі стартом у 2.|Для f = x² − 2 і f′ = 2x отримуємо xₙ₊₁ = (xₙ + 2/xₙ)/2.|Перші наближення дорівнюють 1,5 і 17/12.|Третє дорівнює 577/408 ≈ 1,414216. Нев’язка вже менша за 0,000007.
Зробіть один крок Ньютона для x² − 5 зі стартом у 2.
Відніміть нев’язку, поділену на 2x.
2 − (4 − 5)/4 = 2,25.
Виведіть швидкість для f(x) = (x − α)ᵐ, де m ≥ 2 ціле.
Поза α поправка дорівнює (x − α)/m, тож eₙ₊₁ = (1 − 1/m)eₙ. Збіжність лінійна. Якщо помножити поправку на відому кратність, у цьому прикладі α знайдемо за один крок.`,2.25)
lesson(`Can two function values replace a derivative?
Use the slope through the latest two points in Newton’s formula. Reuse f at the previous iterate so each new step needs one fresh evaluation. Unlike bisection, a secant step need not preserve a sign change. Nearly equal function values make the denominator unreliable.
xₙ₊₁ = xₙ − f(xₙ)(xₙ − xₙ₋₁)/(f(xₙ) − f(xₙ₋₁))
Order p means |eₙ₊₁|/|eₙ|ᵖ tends to a positive finite constant. Near a simple root with smooth f and nonzero second derivative, the leading error is proportional to eₙeₙ₋₁. Matching powers gives p² = p + 1, hence p ≈ 1.618. This is superlinear.
Use the secant through 1 and 2 for x² − 2.|The values are −1 and 2, so the slope is 3.|Step to 2 − 2/3 = 4/3.|Reuse 2 and 4/3. The next intercept is 7/5 = 1.4.
For x² − 3, find the secant intercept from x₀ = 1 and x₁ = 3.
Evaluate both endpoints before computing the slope.
The slope is (6 + 2)/2 = 4. The intercept is 3 − 6/4 = 1.5.
What happens for x² − 1 with starting values −2 and 2? Suggest a repair.
Both values equal 3, so the secant is horizontal. Replace −2 by 0. The new pair brackets the positive root and has a nonzero slope.`,
`Чи можуть два значення функції замінити похідну?
У формулі Ньютона використаємо нахил прямої через дві останні точки. Збережемо попереднє значення f, тоді кожен крок вимагає лише одного нового обчислення. Метод січних може втратити відрізок зі зміною знака. За майже однакових значень функції знаменник стає ненадійним.
xₙ₊₁ = xₙ − f(xₙ)(xₙ − xₙ₋₁)/(f(xₙ) − f(xₙ₋₁))
Для порядку p відношення |eₙ₊₁|/|eₙ|ᵖ прямує до скінченної додатної сталої. Біля простого кореня гладкої f з ненульовою другою похідною провідний член похибки пропорційний eₙeₙ₋₁. Прирівнюючи степені, маємо p² = p + 1, тобто p ≈ 1,618. Це надлінійна збіжність.
Проведіть січну через 1 і 2 для x² − 2.|Значення дорівнюють −1 та 2, тому нахил дорівнює 3.|Наступна точка 2 − 2/3 = 4/3.|Використовуємо 2 і 4/3. Новий перетин дорівнює 7/5 = 1,4.
Для x² − 3 знайдіть перетин січної з віссю за x₀ = 1 і x₁ = 3.
Спершу обчисліть обидва значення функції.
Нахил дорівнює (6 + 2)/2 = 4. Перетин у точці 3 − 6/4 = 1,5.
Що трапиться для x² − 1 зі стартом у −2 і 2? Як це виправити?
Обидва значення дорівнюють 3, тому січна горизонтальна. Замініть −2 на 0. Нова пара локалізує додатний корінь і дає ненульовий нахил.`,1.5)
lesson(`How do row operations turn a coupled system into a triangular one?
At column k choose the entry of largest absolute value among rows k through n. Swap that row with k, including the right-hand side. For each lower row subtract a multiple of the pivot row to cancel the entry. These operations preserve the solution set.
mᵢₖ = aᵢₖ/aₖₖ   |   Rᵢ ← Rᵢ − mᵢₖ Rₖ
Partial pivoting keeps |mᵢₖ| ≤ 1. A zero pivot column in the remaining square block signals singularity. Once triangular, solve the last equation, substitute upward and check b − Ax in the original system. A small residual can coexist with a large error if A is ill-conditioned.
Solve x + 2y = 5, 3x + y = 5.|Swap the equations to pivot on 3.|Subtract one third of the first row from the second. This leaves (5/3)y = 10/3.|Thus y = 2, then x = (5 − 2)/3 = 1.
After pivoting on 4 in the rows [4,2] and [2,5], what is the second pivot?
Subtract half the first row.
5 − (2/4) × 2 = 4.
Why is a pivot of 10⁻¹² risky when the entry below it is 1?
The multiplier would be 10¹². Intermediate numbers may become huge and lose useful digits on subtraction. Swapping these rows makes the multiplier 10⁻¹².`,
`Як перетворити систему рівнянь на трикутну?
У стовпці k серед рядків від k до n оберіть найбільший за модулем елемент. Переставте його рядок із k-м разом із правою частиною. Від кожного нижнього рядка відніміть кратний головний рядок, щоб занулити елемент. Такі операції зберігають множину розв’язків.
mᵢₖ = aᵢₖ/aₖₖ   |   Rᵢ ← Rᵢ − mᵢₖ Rₖ
Частковий вибір головного елемента забезпечує |mᵢₖ| ≤ 1. Нульовий стовпець у залишковому квадратному блоці вказує на виродженість. Розв’яжіть останнє рівняння, зробіть зворотну підстановку й перевірте b − Ax у початковій системі. Для погано обумовленої A мала нев’язка сумісна з великою похибкою.
Розв’яжіть x + 2y = 5, 3x + y = 5.|Поміняйте рівняння місцями, щоб обрати 3.|Відніміть від другого рядка третину першого. Залишиться (5/3)y = 10/3.|Отже, y = 2, а x = (5 − 2)/3 = 1.
Для рядків [4,2] та [2,5] обрано 4. Яким буде другий головний елемент?
Відніміть половину першого рядка.
5 − (2/4) × 2 = 4.
Чому вибір 10⁻¹² ризикований, якщо під ним стоїть 1?
Множник дорівнюватиме 10¹². Великі проміжні числа можуть призвести до втрати значущих цифр при відніманні. Перестановка рядків зменшує множник до 10⁻¹².`,4)
lesson(`What can be reused when only the right-hand side changes?
Store elimination multipliers below the diagonal of a unit lower triangular matrix L. The final upper triangle is U. P records row swaps. Later swaps also permute previously stored multipliers in the affected rows. Solve first forward and then backward.
PA = LU   |   Ly = Pb   |   Ux = y
Forward substitution computes yᵢ = (Pb)ᵢ − Σ<sub>j&lt;i</sub> Lᵢⱼyⱼ. Work backward for x, subtracting known terms and dividing by the diagonal of U. Updating an m by m block takes about 2m² operations. Summing gives 2n³/3 leading work for dense LU and about n² for each triangular solve. Big O suppresses constants and lower powers.
Factor A with rows [4,2] and [2,3] and solve for b = (6,5).|No swap is needed. The multiplier is 1/2. U has rows [4,2] and [0,2].|Forward substitution gives y = (6,2).|Backward substitution gives x₂ = 1 and x₁ = 1.
By what factor does the leading dense LU cost grow if n triples?
Use the cubic term.
(3n)³/n³ = 27. The constant cancels.
Reuse the factors in the example for b = (4,4).
Forward substitution gives y = (4,2). Backward substitution gives x₂ = 1 and x₁ = (4 − 2)/4 = 0.5. No new elimination is required.`,
`Що можна використати повторно, коли змінюється лише права частина?
Запишіть множники виключення під діагоналлю нижньої трикутної матриці L з одиницями на діагоналі. Остаточна верхня трикутна матриця є U. Матриця P фіксує перестановки рядків. Наступні перестановки також змінюють місцями вже записані множники цих рядків. Виконайте пряму й зворотну підстановки.
PA = LU   |   Ly = Pb   |   Ux = y
Пряма підстановка дає yᵢ = (Pb)ᵢ − Σ<sub>j&lt;i</sub> Lᵢⱼyⱼ. Для x рухайтеся знизу вгору, віднімайте відомі доданки й діліть на діагональний елемент U. Оновлення блоку m на m потребує близько 2m² операцій. Сума дає головний член 2n³/3 для щільного LU та близько n² для кожної підстановки. Позначення O приховує сталі й нижчі степені.
Розкладіть A з рядками [4,2] і [2,3] та розв’яжіть систему для b = (6,5).|Перестановка не потрібна. Множник 1/2. Рядки U дорівнюють [4,2] та [0,2].|Пряма підстановка дає y = (6,2).|Зворотна підстановка дає x₂ = 1 та x₁ = 1.
У скільки разів зросте головний член вартості LU, якщо n потроїти?
Використайте кубічний член.
(3n)³/n³ = 27. Сталий множник скорочується.
Використайте розклад із прикладу для b = (4,4).
Пряма підстановка дає y = (4,2). Потім x₂ = 1 та x₁ = (4 − 2)/4 = 0,5. Повторне виключення не потрібне.`,27)
lesson(`When does repeated correction converge to a solution?
Solve each row for its diagonal unknown. Jacobi reads all other components from the old vector. Gauss–Seidel uses the newest available values as it sweeps. Successive over-relaxation (SOR) blends the old value with the Gauss–Seidel candidate gᵢ. Require nonzero diagonal entries.
gᵢ = (bᵢ − Σⱼ≠ᵢ aᵢⱼxⱼ)/aᵢᵢ   |   xᵢ ← xᵢ + ω(gᵢ − xᵢ)
For x⁺ = Bx + c the error obeys e⁺ = Be. Convergence from every start is equivalent to spectral radius ρ(B) < 1. Strict row diagonal dominance suffices for Jacobi and Gauss–Seidel. For symmetric positive definite A, SOR converges for 0 < ω < 2. Stop on a scaled residual with an iteration cap.
Start at zero for 4x + y = 5, x + 3y = 4.|Jacobi gives (5/4, 4/3).|Gauss–Seidel substitutes the new first value, giving (5/4, 11/12).|The exact solution (1,1) lets us compare errors directly.
For 4x + y = 5 and x + 3y = 4, start Jacobi at zero. What is y after two sweeps?
Use the first component from sweep one.
(4 − 5/4)/3 = 11/12.
Give a system where Jacobi diverges and explain how a row swap helps.
For x + 2y = 3, 2x + y = 3 the iteration matrix has eigenvalues ±2. Swapping the equations makes it strictly diagonally dominant and reduces the spectral radius to 1/2.`,
`Коли послідовні поправки збігаються до розв’язку?
Виразіть із кожного рівняння відповідну діагональну невідому. Метод Якобі читає всі інші компоненти зі старого вектора. Метод Гауса–Зейделя одразу використовує оновлені значення. Метод послідовної верхньої релаксації (SOR) комбінує старе значення з кандидатом gᵢ за Гаусом–Зейделем. Діагональні елементи мають бути ненульовими.
gᵢ = (bᵢ − Σⱼ≠ᵢ aᵢⱼxⱼ)/aᵢᵢ   |   xᵢ ← xᵢ + ω(gᵢ − xᵢ)
Для x⁺ = Bx + c похибка задовольняє e⁺ = Be. Збіжність з будь-якого старту рівносильна умові ρ(B) < 1 для спектрального радіуса. Строгої діагональної переваги за рядками достатньо для методів Якобі та Гауса–Зейделя. Для симетричної додатно визначеної A метод SOR збігається за 0 < ω < 2. Контролюйте нормовану нев’язку й кількість кроків.
Почніть із нуля для 4x + y = 5, x + 3y = 4.|Метод Якобі дає (5/4, 4/3).|Підстановка нового першого значення за Гаусом–Зейделем дає (5/4, 11/12).|Точний розв’язок (1,1) дає змогу порівняти похибки.
Для 4x + y = 5 та x + 3y = 4 почніть метод Якобі з нуля. Яким буде y після двох ітерацій?
Візьміть першу компоненту з першої ітерації.
(4 − 5/4)/3 = 11/12.
Наведіть систему, де метод Якобі розбігається, та поясніть користь перестановки рядків.
Для x + 2y = 3, 2x + y = 3 матриця ітерації має власні значення ±2. Після перестановки рівнянь маємо строгу діагональну перевагу й спектральний радіус 1/2.`,11/12)
lesson(`Which direction survives repeated multiplication by a matrix?
For a real diagonalizable matrix, expand the starting vector in eigenvectors. After k products each coefficient is scaled by λᵏ. If one eigenvalue has strictly largest modulus and its component is present, normalization isolates its direction up to sign.
v⁺ = Av / ‖Av‖₂   |   λ̂ = vᵀAv / (vᵀv)
The leading unwanted component shrinks relative to the dominant one like |λ₂/λ₁|ᵏ. Estimate the eigenvalue by the Rayleigh quotient and monitor ‖Av − λ̂v‖. Stop if Av vanishes. A negative dominant eigenvalue can flip the vector each step.
Take A = diag(4,1) and v = (1,1).|One product gives (4,1). Normalize by √17.|The Rayleigh quotient is (4 × 16 + 1)/17 = 65/17.|After another product the direction is (16,1), closer to the first axis.
For eigenvalues −8, 2 and 1, what is the asymptotic direction error factor for a generic start?
Order by modulus.
The ratio is |2/(−8)| = 0.25.
What goes wrong for diag(3,−3) with initial vector (1,1)?
There is no spectral gap. Directions alternate between (1,1) and (1,−1). The Rayleigh quotient stays zero while the residual for unit vectors stays 3.`,
`Який напрям зберігається при повторному множенні на матрицю?
Для матриці, діагоналізовної над дійсними числами, розкладемо стартовий вектор за власними векторами. Після k множень кожен коефіцієнт множиться на λᵏ. Якщо одне власне значення строго найбільше за модулем і відповідна компонента ненульова, нормування виділяє цей напрям із точністю до знака.
v⁺ = Av / ‖Av‖₂   |   λ̂ = vᵀAv / (vᵀv)
Найбільша побічна компонента відносно головної спадає як |λ₂/λ₁|ᵏ. Оцініть власне значення часткою Релея й контролюйте ‖Av − λ̂v‖. Зупиніться, якщо Av нульовий. Від’ємне головне власне значення може змінювати знак вектора на кожному кроці.
Нехай A = diag(4,1), v = (1,1).|Добуток дорівнює (4,1). Нормуємо на √17.|Частка Релея дорівнює (4 × 16 + 1)/17 = 65/17.|Після наступного множення напрям (16,1) ще ближчий до першої осі.
Для власних значень −8, 2 і 1 знайдіть асимптотичний множник похибки напряму для типового старту.
Упорядкуйте значення за модулем.
Відношення дорівнює |2/(−8)| = 0,25.
Що станеться для diag(3,−3) та старту (1,1)?
Спектрального розриву немає. Напрями чергуються між (1,1) і (1,−1). Частка Релея дорівнює нулю, тоді як норма нев’язки для одиничних векторів залишається рівною 3.`,.25)
lesson(`How do tangent lines generalize to several equations?
For F mapping n variables to n residuals, form the Jacobian Jᵢⱼ = ∂Fᵢ/∂xⱼ. Drop the quadratic remainder in F(x + s) and solve a linear system for the correction. Factor J with pivoting instead of forming its inverse.
J(x)s = −F(x)   |   x⁺ = x + αs
A nonsingular Jacobian at the root, a locally Lipschitz Jacobian and a close start give local quadratic convergence for α = 1. Farther away, try halving α until the residual norm decreases, with a lower step limit. Report failure if the system is singular or no step is accepted.
Intersect x² + y² = 2 and x = y from (2,2).|F = (6,0). The Jacobian rows are (4,4) and (1,−1).|The second row forces equal corrections. The first gives 8s₁ = −6.|The full step gives (1.25,1.25), approaching (1,1).
For x² + y² = 2 and x = y, start at (0.5,0.5). Find the new x after one full Newton step.
The first row is (1,1), and the residual is −1.5.
Both corrections are 0.75, so x⁺ = 1.25.
Which starts make the Jacobian of (x² + y² − 2, x − y) singular? Why?
Its determinant is −2(x + y). On x + y = 0 the two rows are dependent, so the linearization cannot specify a unique correction.`,
`Як узагальнити дотичну на кілька рівнянь?
Для F з n змінними та n нев’язками складемо матрицю Якобі Jᵢⱼ = ∂Fᵢ/∂xⱼ. Відкинемо квадратичний залишок у F(x + s) і розв’яжемо лінійну систему для поправки. Використовуйте розклад J з вибором головного елемента без явного обчислення оберненої матриці.
J(x)s = −F(x)   |   x⁺ = x + αs
За невиродженої матриці Якобі в корені, локальної ліпшицевості J і близького старту крок α = 1 дає локальну квадратичну збіжність. Далі від кореня можна ділити α навпіл до спадання норми нев’язки, задавши нижню межу кроку. Повідомте про невдачу за виродженої системи або відсутності прийнятного кроку.
Знайдіть перетин x² + y² = 2 і x = y зі стартом (2,2).|F = (6,0). Рядки матриці Якобі дорівнюють (4,4) та (1,−1).|Другий рядок вимагає однакових поправок. Перший дає 8s₁ = −6.|Повний крок веде в (1,25; 1,25), ближче до (1,1).
Для x² + y² = 2 та x = y почніть у точці (0,5; 0,5). Знайдіть нову координату x після повного кроку Ньютона.
Перший рядок дорівнює (1,1), нев’язка дорівнює −1,5.
Обидві поправки дорівнюють 0,75, отже x⁺ = 1,25.
За яких стартових значень матриця Якобі для (x² + y² − 2, x − y) вироджена? Чому?
Її визначник дорівнює −2(x + y). На прямій x + y = 0 рядки лінійно залежні, тож лінеаризація не визначає єдиної поправки.`,1.25)
lesson(`Can a chaotic flow have stationary solutions?
The Lorenz equations describe a simplified convection model. Equilibria are zeros of the velocity field. They can be found by solving a nonlinear algebraic system, independently of any time simulation. Assume σ and β are positive.
x′ = σ(y − x)   |   y′ = x(ρ − z) − y   |   z′ = xy − βz
The first equation forces y = x. The third gives z = x²/β. The second now reduces to x(ρ − 1 − x²/β) = 0. The origin is always present. Two more real roots appear for ρ > 1. Near a simple equilibrium the Jacobian governs the growth of small perturbations.
Find all equilibria at β = 8/3 and ρ = 28.|Separate x = 0, giving (0,0,0).|For x ≠ 0, z = 27 and x² = 72.|The other points are (6√2,6√2,27) and (−6√2,−6√2,27).
Take β = 2 and ρ = 9. What is the positive equilibrium x coordinate?
Use x² = β(ρ − 1).
√(2 × 8) = 4.
How could you map the basins of Newton iteration for the equilibria?
Start on a grid of (x,y) values at fixed z. Solve J s = −F repeatedly with rows (−σ,σ,0), (ρ − z,−1,−x), (y,x,−β). Color by the nearest equilibrium only when the residual is small. Mark singular or unfinished points separately. These are basins of the solver, distinct from time trajectories.`,
`Чи може хаотична система мати стаціонарні розв’язки?
Рівняння Лоренца описують спрощену модель конвекції. Положення рівноваги є нулями поля швидкостей. Їх знаходять із нелінійної алгебраїчної системи незалежно від моделювання в часі. Вважатимемо σ та β додатними.
x′ = σ(y − x)   |   y′ = x(ρ − z) − y   |   z′ = xy − βz
Перше рівняння дає y = x, а третє z = x²/β. Друге зводиться до x(ρ − 1 − x²/β) = 0. Початок координат завжди є рівновагою. Ще два дійсні корені виникають за ρ > 1. Біля простої рівноваги матриця Якобі визначає зростання малих збурень у лінійному наближенні.
Знайдіть усі рівноваги за β = 8/3 і ρ = 28.|Окремо беремо x = 0 й отримуємо (0,0,0).|Для x ≠ 0 маємо z = 27 та x² = 72.|Інші точки дорівнюють (6√2,6√2,27) та (−6√2,−6√2,27).
Нехай β = 2 і ρ = 9. Яка додатна координата x рівноваги?
Скористайтеся x² = β(ρ − 1).
√(2 × 8) = 4.
Як побудувати басейни притягання методу Ньютона для рівноваг?
Візьміть сітку стартів (x,y) за фіксованого z. Розв’язуйте J s = −F з рядками (−σ,σ,0), (ρ − z,−1,−x), (y,x,−β). За малої нев’язки надайте колір найближчої рівноваги. Окремо позначте вироджені й незавершені випадки. Це басейни чисельного методу, які слід відрізняти від часових траєкторій.`,4)
lesson(`What polynomial passes through every sample exactly?
For n + 1 distinct nodes xᵢ, construct a basis polynomial ℓᵢ equal to 1 at its own node and 0 at the others. The weighted sum interpolates the data. Uniqueness follows because the difference of two degree-at-most-n interpolants has n + 1 zeros.
p(x) = Σᵢ yᵢ ℓᵢ(x)   |   ℓᵢ(x) = ∏ⱼ≠ᵢ (x − xⱼ)/(xᵢ − xⱼ)
For f with n + 1 continuous derivatives the error is f⁽ⁿ⁺¹⁾(ξ) ∏ᵢ(x − xᵢ)/(n + 1)! for some ξ in the span of the nodes and x. Equispaced nodes can cause large oscillations near the ends. On [−1,1] try Chebyshev nodes cos((2i + 1)π/(2n + 2)).
Interpolate (0,1), (1,3), (2,9) at x = 1.5.|The basis values are (0.5)(−0.5)/2, (1.5)(−0.5)/(−1) and (1.5)(0.5)/2.|These are −1/8, 6/8 and 3/8. They sum to 1.|The answer is (−1 + 18 + 27)/8 = 5.5.
Interpolate (0,1), (1,2), (2,5) at 0.5 with a quadratic.
Recognize the unique polynomial by subtracting 1 from each ordinate.
The data lie on 1 + x². At 0.5 this gives 1.25.
Why must the basis functions sum to one for all x?
Their sum interpolates constant data 1 at every node. The constant polynomial 1 is also an interpolant, so uniqueness implies equality everywhere.`,
`Який поліном точно проходить через усі виміряні точки?
Для n + 1 різних вузлів xᵢ побудуйте базисний поліном ℓᵢ, що дорівнює 1 у своєму вузлі й 0 в інших. Зважена сума інтерполює дані. Єдиність випливає з того, що різниця двох інтерполянтів степеня не вище n має n + 1 нуль.
p(x) = Σᵢ yᵢ ℓᵢ(x)   |   ℓᵢ(x) = ∏ⱼ≠ᵢ (x − xⱼ)/(xᵢ − xⱼ)
Для f з n + 1 неперервними похідними похибка дорівнює f⁽ⁿ⁺¹⁾(ξ) ∏ᵢ(x − xᵢ)/(n + 1)! для деякого ξ на відрізку, що містить вузли та x. Рівновіддалені вузли можуть давати великі коливання на краях. На [−1,1] спробуйте вузли Чебишова cos((2i + 1)π/(2n + 2)).
Інтерполюйте (0,1), (1,3), (2,9) у x = 1,5.|Базисні значення дорівнюють (0,5)(−0,5)/2, (1,5)(−0,5)/(−1) та (1,5)(0,5)/2.|Отримаємо −1/8, 6/8 і 3/8. У сумі це 1.|Відповідь (−1 + 18 + 27)/8 = 5,5.
За точками (0,1), (1,2), (2,5) обчисліть значення квадратичного інтерполянта у 0,5.
Відніміть 1 від кожної ординати й розпізнайте поліном.
Точки лежать на 1 + x². У точці 0,5 маємо 1,25.
Чому сума базисних функцій усюди дорівнює одиниці?
Їхня сума інтерполює сталі дані 1 в кожному вузлі. Сталий поліном 1 також є інтерполянтом. За єдиністю вони всюди рівні.`,1.25)
lesson(`How can neighboring cubic pieces meet smoothly?
Fit a cubic on each interval, matching values, slopes and second derivatives at interior knots. A natural spline sets endpoint curvatures M₀ = Mₙ = 0. A clamped spline prescribes endpoint slopes. Not-a-knot matches third derivatives across the first and last interior knots.
Mᵢ₋₁ + 4Mᵢ + Mᵢ₊₁ = 6(yᵢ₊₁ − 2yᵢ + yᵢ₋₁)/h²
For uniform spacing h this tridiagonal system follows from continuity of slope. With A = (xᵢ₊₁ − x)/h and B = 1 − A, integrate the linear curvature twice to get S = Ayᵢ + Byᵢ₊₁ + h²[(A³ − A)Mᵢ + (B³ − B)Mᵢ₊₁]/6. A tridiagonal solve takes O(n) work.
Build a natural spline through (0,0), (1,1), (2,0).|With h = 1 and zero endpoint curvatures, 4M₁ = −12.|Thus M₁ = −3. On [0,1], S = x − (x³ − x)/2.|At 0.5 the spline gives 0.6875, above the straight chord.
For equally spaced knots 0,1,2 and data 0,2,0 find M₁ of the natural spline.
Only the central curvature remains unknown.
4M₁ = 6(0 − 4 + 0) = −24, so M₁ = −6.
Does natural cubic interpolation always reproduce x² exactly?
No. The exact quadratic has second derivative 2 at both ends, incompatible with zero endpoint curvature. A clamped spline using the exact endpoint slopes does reproduce it.`,
`Як гладко з’єднати сусідні кубічні поліноми?
На кожному відрізку візьміть кубічний поліном і узгодьте значення, перші та другі похідні у внутрішніх вузлах. У природного сплайна крайові другі похідні M₀ = Mₙ = 0. Для затиснутого сплайна задають крайові нахили. Умова not-a-knot узгоджує треті похідні в першому й останньому внутрішніх вузлах.
Mᵢ₋₁ + 4Mᵢ + Mᵢ₊₁ = 6(yᵢ₊₁ − 2yᵢ + yᵢ₋₁)/h²
За рівномірного кроку h ця тридіагональна система випливає з неперервності першої похідної. Нехай A = (xᵢ₊₁ − x)/h і B = 1 − A. Двічі інтегруючи лінійну другу похідну, маємо S = Ayᵢ + Byᵢ₊₁ + h²[(A³ − A)Mᵢ + (B³ − B)Mᵢ₊₁]/6. Тридіагональну систему розв’язуємо за O(n) операцій.
Побудуйте природний сплайн через (0,0), (1,1), (2,0).|Крок h = 1. За нульових крайових других похідних маємо 4M₁ = −12.|Тому M₁ = −3. На [0,1] маємо S = x − (x³ − x)/2.|У точці 0,5 сплайн дає 0,6875, що вище за хорду.
Для вузлів 0,1,2 і даних 0,2,0 знайдіть M₁ природного сплайна.
Невідомою є лише центральна друга похідна.
4M₁ = 6(0 − 4 + 0) = −24, отже M₁ = −6.
Чи завжди природний кубічний сплайн точно відтворює x²?
Ні. Квадратична функція має другу похідну 2 на обох кінцях, що суперечить природним умовам. Сплайн із заданими точними крайовими нахилами відтворює її.`,-6)
lesson(`How should a curve fit noisy observations?
Choose a model linear in its coefficients, for instance p(x) = c₀ + c₁x + c₂x². Form the design matrix with rows (1,xᵢ,xᵢ²). Minimizing the sum of squared vertical residuals makes the residual orthogonal to every column, by differentiating with respect to each coefficient.
min ‖Ac − y‖₂²   |   AᵀAc = Aᵀy
Full column rank gives a unique minimum. Forming the normal equations squares the 2-norm condition number. Prefer a thin QR factorization A = QR and solve Rc = Qᵀy. For a line, the optimal slope is Σ(xᵢ − x̄)(yᵢ − ȳ)/Σ(xᵢ − x̄)² and the intercept is ȳ − c₁x̄.
Fit (0,1), (1,2), (2,2).|The means are 1 and 5/3. The centered cross-product sum is 1 and the sum of squared x deviations is 2.|The line has slope 1/2 and intercept 7/6.|Residuals y − p are −1/6, 1/3, −1/6. Their sum and dot product with x are zero.
Find the slope for (0,1), (1,3), (2,6) with a free intercept.
The centered x values are −1, 0, 1.
The numerator is 6 − 1 = 5 and denominator 2. The slope is 2.5.
What if all observations have the same x coordinate?
The intercept and slope columns are dependent. Only their combined prediction at that x is identifiable, and its optimal value is the mean response. A minimum-norm solution can be chosen by SVD.`,
`Як наблизити зашумлені вимірювання кривою?
Виберіть лінійну за коефіцієнтами модель, наприклад p(x) = c₀ + c₁x + c₂x². Складіть матрицю плану з рядків (1,xᵢ,xᵢ²). Диференціюючи суму квадратів вертикальних відхилень за кожним коефіцієнтом, бачимо, що в мінімумі нев’язка ортогональна кожному стовпцю.
min ‖Ac − y‖₂²   |   AᵀAc = Aᵀy
Повний стовпцевий ранг гарантує єдиний мінімум. У нормальних рівняннях число обумовленості у 2-нормі зводиться в квадрат. Краще застосувати скорочений QR-розклад A = QR та розв’язати Rc = Qᵀy. Для прямої нахил дорівнює Σ(xᵢ − x̄)(yᵢ − ȳ)/Σ(xᵢ − x̄)², а вільний член ȳ − c₁x̄.
Наблизьте прямою (0,1), (1,2), (2,2).|Середні дорівнюють 1 та 5/3. Сума добутків центрованих значень дорівнює 1, сума квадратів відхилень x дорівнює 2.|Нахил дорівнює 1/2, вільний член 7/6.|Нев’язки y − p становлять −1/6, 1/3, −1/6. Їхня сума і скалярний добуток з x нульові.
Знайдіть нахил прямої для (0,1), (1,3), (2,6) з вільним членом.
Центровані x дорівнюють −1, 0, 1.
Чисельник дорівнює 6 − 1 = 5, а знаменник 2. Нахил дорівнює 2,5.
Що зміниться, якщо всі спостереження мають однакову координату x?
Стовпці для вільного члена й нахилу залежні. Однозначно визначено лише прогноз у цьому x, його оптимальне значення дорівнює середньому відгуку. Розв’язок найменшої норми можна вибрати за допомогою SVD.`,2.5)
lesson(`Why can a smaller step make a derivative less accurate?
Taylor expansion gives f(x ± h) = f(x) ± hf′(x) + h²f″(x)/2 ± h³f‴(x)/6 + … . The forward difference has O(h) truncation error. Subtracting the two expansions cancels even terms. Adding them and removing 2f(x) isolates curvature.
D₀f = (f(x+h) − f(x−h))/(2h)   |   D²f = (f(x+h) − 2f(x) + f(x−h))/h²
Both centered formulas are second order for sufficiently smooth f. Roundoff in the first derivative typically scales like u/h for values of order one. Balancing h² with u/h suggests h near u¹ᐟ³ on unit scales. At a left boundary use (−3f₀ + 4f₁ − f₂)/(2h) for second order.
Differentiate x³ at 1 with h = 0.1.|The forward slope is (1.331 − 1)/0.1 = 3.31.|The central slope is (1.331 − 0.729)/0.2 = 3.01.|Against the exact derivative 3 the errors are 0.31 and 0.01.
Find the centered first derivative of x³ at 1 with h = 0.2.
Expand the numerator (1 + h)³ − (1 − h)³.
Dividing 6h + 2h³ by 2h gives 3 + h² = 3.04.
Eliminate the leading error Ch² from two centered estimates.
D(h/2) has leading error Ch²/4. Therefore (4D(h/2) − D(h))/3 cancels it. The next error is O(h⁴) if f has enough derivatives and roundoff is negligible.`,
`Чому менший крок може погіршити точність похідної?
Розклад Тейлора дає f(x ± h) = f(x) ± hf′(x) + h²f″(x)/2 ± h³f‴(x)/6 + … . Права різниця має похибку зрізання O(h). При відніманні розкладів парні члени скорочуються. Якщо додати їх і відняти 2f(x), виділимо другу похідну.
D₀f = (f(x+h) − f(x−h))/(2h)   |   D²f = (f(x+h) − 2f(x) + f(x−h))/h²
Обидві центральні формули мають другий порядок для достатньо гладкої f. Для значень порядку одиниці внесок округлення в першу похідну зазвичай порядку u/h. Баланс h² і u/h дає крок близько u¹ᐟ³ за одиничних масштабів. На лівій межі другий порядок дає (−3f₀ + 4f₁ − f₂)/(2h).
Знайдіть похідну x³ у точці 1 з h = 0,1.|Права різниця (1,331 − 1)/0,1 = 3,31.|Центральна різниця (1,331 − 0,729)/0,2 = 3,01.|Відносно точної похідної 3 абсолютні похибки дорівнюють 0,31 та 0,01.
Знайдіть центральну першу різницю x³ у точці 1 з h = 0,2.
Розкрийте (1 + h)³ − (1 − h)³.
Поділ 6h + 2h³ на 2h дає 3 + h² = 3,04.
Усуньте головну похибку Ch² із двох центральних оцінок.
Для D(h/2) головна похибка дорівнює Ch²/4. Комбінація (4D(h/2) − D(h))/3 її усуває. Наступна похибка має порядок O(h⁴) за достатньої гладкості й малого округлення.`,3.04)
lesson(`How accurately can a sum of simple areas approximate an integral?
Divide [a,b] into n equal panels of width h. The midpoint rule sums h times each midpoint value. Integrating a straight chord gives a trapezoid, with half weight on the two outer endpoints in the composite sum. A quadratic through three consecutive nodes gives Simpson’s rule over two panels.
T = h[(f₀ + fₙ)/2 + Σᵢ₌₁ⁿ⁻¹ fᵢ]   |   S = h(f₀ + 4f₁ + 2f₂ + … + 4fₙ₋₁ + fₙ)/3
Simpson requires even n. For smooth functions the midpoint and trapezoidal errors are bounded by (b − a)h² max|f″| divided by 24 and 12 respectively. Simpson’s bound is (b − a)h⁴ max|f⁽⁴⁾|/180. Symmetry makes Simpson exact even for cubics.
Integrate x² on [0,1] with n = 2.|Midpoints 0.25 and 0.75 give 0.3125.|Trapezoids give 0.5(0.25 + 0.5) = 0.375.|Simpson gives (0 + 4 × 0.25 + 1)/6 = 1/3 exactly.
Apply composite trapezoids to x² on [0,2] with two panels.
The width is 1 and the node values are 0, 1, 4.
1 × (0/2 + 1 + 4/2) = 3.
If you double n, by which factors should errors shrink?
Asymptotically by 4 for midpoint and trapezoidal rules and 16 for Simpson, assuming nonzero leading terms and enough smoothness. Singular endpoints or rounding can change this behavior.`,
`Наскільки точно сума простих площ наближає інтеграл?
Поділіть [a,b] на n рівних відрізків ширини h. Метод середніх прямокутників підсумовує добутки h на значення в серединах. Інтегрування хорди дає трапецію, у складеній формулі крайні вузли мають половинну вагу. Квадратичний поліном через три послідовні вузли дає формулу Сімпсона на двох відрізках.
T = h[(f₀ + fₙ)/2 + Σᵢ₌₁ⁿ⁻¹ fᵢ]   |   S = h(f₀ + 4f₁ + 2f₂ + … + 4fₙ₋₁ + fₙ)/3
Для Сімпсона потрібне парне n. Для гладких функцій межі похибок середніх прямокутників і трапецій дорівнюють (b − a)h² max|f″|, поділеному на 24 і 12 відповідно. Для Сімпсона межа дорівнює (b − a)h⁴ max|f⁽⁴⁾|/180. Завдяки симетрії формула точна навіть для кубічних поліномів.
Проінтегруйте x² на [0,1] за n = 2.|Середини 0,25 і 0,75 дають 0,3125.|Трапеції дають 0,5(0,25 + 0,5) = 0,375.|Сімпсон дає (0 + 4 × 0,25 + 1)/6 = 1/3 точно.
Застосуйте складену формулу трапецій до x² на [0,2] з двома відрізками.
Ширина дорівнює 1, а значення у вузлах 0, 1, 4.
1 × (0/2 + 1 + 4/2) = 3.
У скільки разів мають зменшитися похибки при подвоєнні n?
Асимптотично в 4 рази для прямокутників і трапецій та в 16 для Сімпсона за ненульових головних членів і достатньої гладкості. Особливості на кінцях або округлення можуть змінити поведінку.`,3)
lesson(`Should an integrator choose its nodes or refine its mesh?
An m-point Gauss–Legendre rule on [−1,1] uses the roots of the degree-m Legendre polynomial and integrates polynomials through degree 2m − 1 exactly. For two nodes, matching the constant and quadratic moments gives equal weights 1 at ±1/√3. Map to [a,b] using center c and half-width d.
G₂ = d[f(c − d/√3) + f(c + d/√3)]   |   E ≈ (S₂ − S₁)/15
Adaptive Simpson compares one panel pair S₁ with two half-sized pairs S₂. Fourth-order scaling predicts a 16-fold reduction. Accept S₂ + E when |E| is below tolerance. Otherwise recurse with half the tolerance on each side. Cap depth and flag nonconvergence. A narrow peak missed by all samples can fool the estimate.
Integrate x³ on [0,2] with two Gaussian nodes.|Here c = d = 1. Put q = 1/√3.|Add (1 − q)³ + (1 + q)³ = 2 + 6q².|This equals 4, matching the exact integral.
If S₁ = 2.03 and S₂ = 2.00, estimate the absolute error in S₂.
Divide the absolute change by 15.
0.03/15 = 0.002. The corrected estimate is 1.998.
How could you find the first positive zero of J₀(x) = (1/π)∫<sub>0</sub><sup>π</sup> cos(x sin t) dt?
Compute the integral by adaptive quadrature with a tighter tolerance than the root target. Values at 2 and 3 are roughly 0.224 and −0.260. Bisect that interval and refine quadrature near uncertain signs. The root is about 2.404826.`,
`Коли обирати спеціальні вузли, а коли згущувати сітку?
Квадратура Гауса–Лежандра з m вузлами на [−1,1] використовує корені полінома Лежандра степеня m й точно інтегрує поліноми до степеня 2m − 1. Для двох вузлів узгодження моментів степенів 0 і 2 дає ваги 1 у точках ±1/√3. Для [a,b] використайте середину c та півдовжину d.
G₂ = d[f(c − d/√3) + f(c + d/√3)]   |   E ≈ (S₂ − S₁)/15
Адаптивний метод Сімпсона порівнює одну пару відрізків S₁ із двома парами вдвічі меншого кроку S₂. Четвертий порядок передбачає зменшення похибки в 16 разів. Прийміть S₂ + E, якщо |E| менша за допуск. Інакше повторіть на обох половинах із половинним допуском. Обмежте глибину й повідомляйте про незбіжність. Вузький пік між вузлами може спотворити оцінку.
Проінтегруйте x³ на [0,2] за двома вузлами Гауса.|Тут c = d = 1. Позначимо q = 1/√3.|Сума (1 − q)³ + (1 + q)³ = 2 + 6q².|Отримаємо 4, як і для точного інтеграла.
Якщо S₁ = 2,03 та S₂ = 2,00, оцініть абсолютну похибку S₂.
Поділіть модуль різниці на 15.
0,03/15 = 0,002. Уточнене наближення дорівнює 1,998.
Як знайти перший додатний нуль J₀(x) = (1/π)∫<sub>0</sub><sup>π</sup> cos(x sin t) dt?
Застосуйте адаптивну квадратуру з жорсткішим допуском, ніж для кореня. Значення у 2 і 3 близькі до 0,224 та −0,260. Застосуйте бісекцію на цьому відрізку й уточнюйте інтеграл, якщо знак сумнівний. Корінь приблизно 2,404826.`,.002)
lesson(`Why might a computed decay grow instead?
For y′ = f(t,y), y(t₀) = y₀, advance along the current tangent. Taylor expansion leaves a local one-step error O(h²). Under a Lipschitz condition in y and bounded second derivatives, O(1/h) steps on a fixed interval accumulate global error O(h). This is first-order convergence.
yₙ₊₁ = yₙ + h f(tₙ,yₙ)   |   R(z) = 1 + z,   z = hλ
For y′ = λy each step multiplies the solution by R. Decay requires |R| < 1, so for real λ < 0 use 0 < h < 2/|λ|. Stability controls error amplification. Accuracy additionally requires small truncation errors. Stiff problems can force tiny explicit steps even when the visible solution varies slowly.
Solve y′ = −2y, y(0) = 1 with h = 0.25.|The amplification factor is 1 − 2 × 0.25 = 0.5.|Two steps give y(0.5) ≈ 0.25.|The exact value is exp(−1) ≈ 0.36788. The method is stable but overestimates the decay.
Take one Euler step for y′ = t + y from y(0) = 2 with h = 0.1.
Evaluate the slope at the left endpoint.
2 + 0.1 × (0 + 2) = 2.2.
For λ = −10 compare h = 0.1, 0.2 and 0.25.
The multipliers are 0, −1 and −1.5. The first kills the numerical mode immediately. The second oscillates without decay. The third oscillates with growing magnitude.`,
`Чому чисельний розв’язок може зростати замість згасати?
Для y′ = f(t,y), y(t₀) = y₀ рухаємося вздовж поточної дотичної. За розкладом Тейлора локальна похибка кроку має порядок O(h²). За умови Ліпшиця за y й обмеженості другої похідної на фіксованому проміжку O(1/h) кроків дають глобальну похибку O(h). Це перший порядок збіжності.
yₙ₊₁ = yₙ + h f(tₙ,yₙ)   |   R(z) = 1 + z,   z = hλ
Для y′ = λy кожен крок множить розв’язок на R. Згасання потребує |R| < 1, тому для дійсного λ < 0 обирайте 0 < h < 2/|λ|. Стійкість контролює підсилення похибок. Для точності потрібна ще й мала похибка зрізання. У жорстких задачах явні схеми можуть вимагати малих кроків навіть для повільних змін розв’язку.
Розв’яжіть y′ = −2y, y(0) = 1 із h = 0,25.|Множник підсилення дорівнює 1 − 2 × 0,25 = 0,5.|Два кроки дають y(0,5) ≈ 0,25.|Точне значення exp(−1) ≈ 0,36788. Метод стійкий, проте переоцінює згасання.
Виконайте крок Ейлера для y′ = t + y з y(0) = 2 та h = 0,1.
Обчисліть нахил на лівому кінці.
2 + 0,1 × (0 + 2) = 2,2.
Для λ = −10 порівняйте h = 0,1, 0,2 та 0,25.
Множники дорівнюють 0, −1 та −1,5. Перший одразу зануляє чисельну моду. Другий дає коливання без згасання. Третій дає коливання зі зростанням амплітуди.`,2.2)
lesson(`How do several slope evaluations improve a time step?
Let k₁ = f(t,y). The midpoint RK2 uses f(t+h/2,y+hk₁/2) for the whole step. Modified Euler (Heun) averages k₁ with f(t+h,y+hk₁). Both are globally second order. For classical RK4 compute k₂ at (t+h/2,y+hk₁/2), k₃ at (t+h/2,y+hk₂/2) and k₄ at (t+h,y+hk₃).
y⁺ = y + h(k₁ + 2k₂ + 2k₃ + k₄)/6
For smooth problems RK4 has local error O(h⁵) and global error O(h⁴). Embedded methods like the 4/5 pair in ode45 reuse stages to estimate local error E. Compare |E| with τ = atol + rtol |y|, reject oversized errors and rescale h by a bounded factor near 0.9(τ/|E|)¹ᐟ⁵. If E vanishes use the maximum growth factor.
Advance y′ = y from 1 with h = 0.2.|RK4 slopes are 1, 1.1, 1.11 and 1.222.|The weighted increment is 0.2214.|The exact value exp(0.2) ≈ 1.22140276 differs by less than 0.000003.
Use Heun for y′ = y, y(0) = 1 with h = 0.5. Find the new value.
Predict with Euler before averaging the two slopes.
The prediction is 1.5. The corrected value is 1 + 0.5(1 + 1.5)/2 = 1.625.
How can you estimate the fine-step RK4 error without an exact solution?
Compare one step of length h with two of h/2. Their leading local errors have ratio 2⁵/2 = 16. Divide the absolute difference by 15 to estimate the finer error, assuming smoothness and a small step.`,
`Як кілька обчислень нахилу покращують часовий крок?
Нехай k₁ = f(t,y). Метод середньої точки RK2 бере f(t+h/2,y+hk₁/2) для всього кроку. Модифікований метод Ейлера (Гойна) усереднює k₁ та f(t+h,y+hk₁). Обидва мають другий глобальний порядок. Для класичного RK4 обчисліть k₂ у (t+h/2,y+hk₁/2), k₃ у (t+h/2,y+hk₂/2) і k₄ у (t+h,y+hk₃).
y⁺ = y + h(k₁ + 2k₂ + 2k₃ + k₄)/6
Для гладких задач RK4 має локальну похибку O(h⁵) і глобальну O(h⁴). Вкладені методи, як пара 4/5 в ode45, використовують спільні стадії для оцінки локальної похибки E. Порівняйте |E| з τ = atol + rtol |y|. Відхиліть крок за завеликої похибки й помножте h на обмежений множник близько 0,9(τ/|E|)¹ᐟ⁵. За E = 0 візьміть найбільше дозволене збільшення.
Зробіть крок для y′ = y від 1 з h = 0,2.|Нахили RK4 дорівнюють 1, 1,1, 1,11 та 1,222.|Зважений приріст становить 0,2214.|Точне exp(0,2) ≈ 1,22140276 відрізняється менш ніж на 0,000003.
Методом Гойна для y′ = y, y(0) = 1 з h = 0,5 знайдіть нове значення.
Спрогнозуйте за Ейлером, потім усередніть нахили.
Прогноз дорівнює 1,5. Уточнене значення 1 + 0,5(1 + 1,5)/2 = 1,625.
Як оцінити похибку дрібнішого кроку RK4 без точного розв’язку?
Порівняйте крок h з двома кроками h/2. Відношення головних локальних похибок дорівнює 2⁵/2 = 16. Поділіть модуль різниці на 15, якщо крок малий і розв’язок гладкий.`,1.625)
lesson(`How do we integrate an orbit while checking the physics?
Turn a second-order equation into a first-order system by introducing velocity. For two gravitating bodies use relative position r and μ = G(m₁ + m₂). Advance all components from the same intermediate state at each Runge–Kutta stage. The force is singular at a collision.
r′ = v   |   v′ = −μr/‖r‖³   |   E = ‖v‖²/2 − μ/‖r‖
Exact specific energy E and angular momentum r × v stay constant. Monitor both to detect drift. Velocity Verlet takes a half velocity step using the old acceleration, a full position step using that velocity and a half velocity step with the new acceleration. It is second order and symplectic for this separable system.
Take μ = 1, r = (1,0), v = (0,1).|Acceleration is (−1,0). Circular motion has period 2π and energy −0.5.|With h = 0.1 the half-step velocity is (−0.05,1).|The new position is (0.995,0.1). Recompute acceleration there before completing velocity.
Find the circular speed at radius 4 when μ = 1.
Balance v²/r and μ/r².
v = √(μ/r) = 0.5.
At radius 1 with μ = 1 what tangential speed gives the escape threshold? How could you check numerically?
Set E = 0 to get √2. Run trajectories slightly below and above this speed. Halve the time step to check energy drift is much smaller than the energy difference from zero.`,
`Як інтегрувати орбіту й перевіряти фізичні закони?
Введіть швидкість, щоб звести рівняння другого порядку до системи першого. Для двох тіл із гравітаційною взаємодією візьміть відносне положення r та μ = G(m₁ + m₂). На кожній стадії Рунге–Кутти всі компоненти оновлюйте з одного проміжного стану. При зіткненні сила сингулярна.
r′ = v   |   v′ = −μr/‖r‖³   |   E = ‖v‖²/2 − μ/‖r‖
Точна питома енергія E і питомий момент імпульсу r × v зберігаються. Контролюйте їхній дрейф. Швидкісний метод Верле робить пів кроку швидкості зі старим прискоренням, повний крок положення з цією швидкістю та пів кроку швидкості з новим прискоренням. Для цієї роздільної системи він симплектичний і має другий порядок.
Візьміть μ = 1, r = (1,0), v = (0,1).|Прискорення (−1,0). Коловий рух має період 2π й енергію −0,5.|За h = 0,1 проміжна швидкість дорівнює (−0,05; 1).|Нове положення (0,995; 0,1). Переобчисліть там прискорення перед завершенням кроку швидкості.
Знайдіть швидкість на коловій орбіті радіуса 4 за μ = 1.
Прирівняйте v²/r і μ/r².
v = √(μ/r) = 0,5.
Яка дотична швидкість на радіусі 1 за μ = 1 дає поріг втечі? Як перевірити це чисельно?
Покладіть E = 0 й отримайте √2. Побудуйте траєкторії зі швидкостями трохи нижче й вище порога. Зменште крок удвічі й перевірте, що дрейф енергії значно менший за її відстань від нуля.`,.5)
lesson(`How can a boundary condition become a root-finding problem?
For y″ = f(t,y,y′) with y(a) = A and y(b) = B, guess the missing initial slope s. Integrate the system y′ = v, v′ = f(t,y,v) from (A,s). The endpoint mismatch is a scalar function of s. Find its zero by bisection or secant iteration.
F(s) = y(b;s) − B   |   s⁺ = s₂ − F(s₂)(s₂ − s₁)/(F(s₂) − F(s₁))
Keep the integration error smaller than the target mismatch. Strongly growing modes can make single shooting sensitive to small errors. Multiple shooting instead solves shorter trajectories and enforces continuity at their junctions. Nonlinear problems may have several slopes or none.
Solve y″ = −2, y(0) = 0, y(1) = 1.|With slope s the trajectory is st − t². Thus F(s) = s − 2.|Slopes 0 and 3 give mismatches −2 and 1.|The secant intercept is 2. The solution is 2t − t².
For y″ = 2, y(0) = 1 and y(2) = 9, find the starting slope.
Integrate twice to get y(t) = 1 + st + t².
The endpoint equation is 5 + 2s = 9. Thus s = 2.
Why can shooting fail for y″ + y = 0, y(0) = 0, y(π) = 1?
Every shot has the form s sin t, hence every endpoint equals zero. The mismatch is constant −1, so there is no solution and no usable secant slope.`,
`Як перетворити крайову умову на задачу пошуку кореня?
Для y″ = f(t,y,y′) з y(a) = A та y(b) = B виберіть невідомий початковий нахил s. Проінтегруйте систему y′ = v, v′ = f(t,y,v) від (A,s). Відхилення на правому кінці є скалярною функцією s. Знайдіть її нуль бісекцією або методом січних.
F(s) = y(b;s) − B   |   s⁺ = s₂ − F(s₂)(s₂ − s₁)/(F(s₂) − F(s₁))
Похибка інтегрування має бути меншою за цільову нев’язку. Швидко зростаючі моди роблять стрільбу чутливою до малих похибок. Множинна стрільба будує коротші траєкторії й узгоджує їх у точках з’єднання. У нелінійній задачі може існувати кілька нахилів або жодного.
Розв’яжіть y″ = −2, y(0) = 0, y(1) = 1.|За нахилу s траєкторія має вигляд st − t². Отже, F(s) = s − 2.|Нахили 0 і 3 дають нев’язки −2 і 1.|Січна перетинає вісь у 2. Розв’язок дорівнює 2t − t².
Для y″ = 2, y(0) = 1 та y(2) = 9 знайдіть початковий нахил.
Двічі інтегруючи, отримуємо y(t) = 1 + st + t².
Рівняння на правому кінці 5 + 2s = 9. Отже, s = 2.
Чому метод стрільби не спрацює для y″ + y = 0, y(0) = 0, y(π) = 1?
Усі траєкторії мають вигляд s sin t, тому на правому кінці завжди нуль. Нев’язка стала й дорівнює −1. Розв’язку немає, нахил січної нульовий.`,2)
lesson(`How does a hot edge affect a plate at equilibrium?
Laplace’s equation uₓₓ + uᵧᵧ = 0 is elliptic. Dirichlet conditions specify values on the boundary, while Neumann conditions prescribe normal derivatives. With equal grid spacing in both directions, centered differences give a five-point stencil with second-order truncation error for smooth u.
4uᵢⱼ = uᵢ₋₁,ⱼ + uᵢ₊₁,ⱼ + uᵢ,ⱼ₋₁ + uᵢ,ⱼ₊₁
Number the m by m interior points row by row using k = i + mj with indices starting at zero. Put 4 on each diagonal and −1 for each interior neighbor. Move known boundary values to the right. Solve the sparse system directly or iterate local averages. Red–black Gauss–Seidel updates even i+j first and odd second, enabling parallel work within each color.
Use a 2 by 2 interior grid with top boundary 100 and the other edges zero.|By symmetry let the two upper values be a and the two lower ones b.|Then 3a − b = 100 and 3b − a = 0.|Hence a = 37.5 and b = 12.5. All values lie inside the boundary range.
A single interior node has neighbors 10, 20, 30 and 60. Find its equilibrium.
Apply the discrete mean value property.
(10 + 20 + 30 + 60)/4 = 30.
Why can the discrete solution never exceed the largest prescribed boundary value?
An interior maximum above that value could equal its neighbor average only if every neighbor shared it. Repeating the argument along the connected grid reaches the boundary, a contradiction.`,
`Як нагрітий край впливає на температуру пластини в рівновазі?
Рівняння Лапласа uₓₓ + uᵧᵧ = 0 є еліптичним. Умови Діріхле задають значення на межі, а умови Неймана — похідні за нормаллю. За однакових кроків в обох напрямках центральні різниці дають п’ятиточковий шаблон із другим порядком апроксимації для гладкої u.
4uᵢⱼ = uᵢ₋₁,ⱼ + uᵢ₊₁,ⱼ + uᵢ,ⱼ₋₁ + uᵢ,ⱼ₊₁
Пронумеруйте m на m внутрішніх вузлів за рядками k = i + mj з індексами від нуля. Поставте 4 на діагоналі й −1 для кожного внутрішнього сусіда. Відомі межові значення перенесіть праворуч. Розв’яжіть розріджену систему прямо або ітераціями усереднення. У червоно-чорному методі Гауса–Зейделя спершу оновлюють парні i+j, потім непарні, паралельно в межах кольору.
Візьміть 2 на 2 внутрішні вузли, зверху 100, на решті країв 0.|За симетрією верхні значення позначимо a, нижні b.|Отже, 3a − b = 100 і 3b − a = 0.|Тому a = 37,5 та b = 12,5. Усі значення в межах заданого діапазону.
Єдиний внутрішній вузол має сусідів 10, 20, 30 та 60. Знайдіть рівновагу.
Застосуйте дискретну властивість середнього.
(10 + 20 + 30 + 60)/4 = 30.
Чому дискретний розв’язок не перевищує найбільшого заданого крайового значення?
Внутрішній максимум вище цієї межі дорівнював би середньому сусідів, лише якби всі вони також мали цей максимум. Повторюючи аргумент уздовж зв’язної сітки, дійдемо до межі й отримаємо суперечність.`,30)
lesson(`How can heat flow be simulated without numerical blow-up?
For uₜ = κuₓₓ with initial and boundary data, put r = κΔt/Δx² and let D be the unscaled second-difference matrix [1,−2,1] on each row. With fixed zero boundary data the explicit step is u⁺ = (I + rD)u. Backward Euler solves (I − rD)u⁺ = u. Crank–Nicolson averages both fluxes.
(I − rD/2)u⁺ = (I + rD/2)u   |   G = (1 − 2r sin²(θ/2))/(1 + 2r sin²(θ/2))
Von Neumann analysis inserts a Fourier mode exp(ijθ). Its D eigenvalue is −4 sin²(θ/2). Explicit growth is bounded for all modes when r ≤ 1/2. Crank–Nicolson has |G| ≤ 1 for every r ≥ 0 and error O(Δt² + Δx²) for smooth data. Large r can still cause sign oscillations. Factor the tridiagonal left side once for fixed steps.
Consider the highest grid frequency θ = π and r = 1.|Explicit amplification is 1 − 4r = −3. The error triples in magnitude.|Backward Euler gives 1/(1 + 4r) = 0.2.|Crank–Nicolson gives (1 − 2r)/(1 + 2r) = −1/3. It damps with alternating sign.
For κ = 2 and Δx = 0.2, find the maximum stable explicit Δt on a 1D uniform grid using the Fourier bound.
Set r = 1/2.
Δt = Δx²/(2κ) = 0.04/4 = 0.01.
Extend the stability bound and Crank–Nicolson scheme to two dimensions with equal spacing.
Add the x and y second differences to form the five-point D. The worst Fourier eigenvalue is −8, hence |1 − 8r| ≤ 1 requires r ≤ 1/4 for the explicit step. In Crank–Nicolson use the same matrix equation with the new sparse D. For zero flux, mirror boundary ghost values and check conservation of the appropriately weighted total heat.`,
`Як моделювати теплопровідність без чисельного вибуху?
Для uₜ = κuₓₓ з початковими та крайовими умовами введемо r = κΔt/Δx² і матрицю D других різниць із шаблоном [1,−2,1] без ділення на крок. За нульових крайових умов явний крок u⁺ = (I + rD)u. Неявний Ейлер розв’язує (I − rD)u⁺ = u. Схема Кранка–Ніколсон усереднює потоки двох часових шарів.
(I − rD/2)u⁺ = (I + rD/2)u   |   G = (1 − 2r sin²(θ/2))/(1 + 2r sin²(θ/2))
В аналізі фон Неймана підставляємо моду Фур’є exp(ijθ). Власне значення D дорівнює −4 sin²(θ/2). Для явної схеми всі моди обмежені за r ≤ 1/2. Для Кранка–Ніколсон |G| ≤ 1 за всіх r ≥ 0, а похибка O(Δt² + Δx²) для гладких даних. Велике r все ж може спричиняти зміну знака. За сталих кроків розкладіть тридіагональну матрицю зліва один раз.
Розгляньте найвищу частоту θ = π за r = 1.|Явний множник 1 − 4r = −3. Модуль похибки потроюється.|Неявний Ейлер дає 1/(1 + 4r) = 0,2.|Кранк–Ніколсон дає (1 − 2r)/(1 + 2r) = −1/3. Згасання супроводжується зміною знака.
Для κ = 2 і Δx = 0,2 знайдіть найбільший стійкий явний крок Δt на одновимірній рівномірній сітці за оцінкою Фур’є.
Покладіть r = 1/2.
Δt = Δx²/(2κ) = 0,04/4 = 0,01.
Узагальніть межу стійкості та схему Кранка–Ніколсон на два виміри з однаковими кроками.
Додайте другі різниці за x і y, отримавши п’ятиточкову D. Найменше власне значення Фур’є дорівнює −8, тому |1 − 8r| ≤ 1 вимагає r ≤ 1/4 для явного кроку. У схемі Кранка–Ніколсон використайте те саме матричне рівняння з новою розрідженою D. Для нульового потоку віддзеркальте фіктивні вузли й перевірте збереження зваженої сумарної теплоти.`,.01)

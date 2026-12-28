// Cost model, reliability condition, failure case and applied interpretation.
const analysis16=`
O(n)~For n rounded operations with small nu, same-sign summation has relative error bounded by (n−1)u/(1−(n−1)u) in the usual normal-range model.~Для n доданків одного знака за звичайної моделі без переповнення та втрати порядку відносна похибка послідовної суми обмежена (n−1)u/(1−(n−1)u), якщо (n−1)u < 1.
At 2⁵³, adding one in binary64 with ties to even leaves the stored value unchanged. Try adding the small terms first.~У binary64 при додаванні одиниці до 2⁵³ з округленням до парного число не зміниться. Спочатку підсумуйте малі доданки.
For a transaction ledger compare a floating sum with integer cents. Specify when rounding occurs, per transaction or at settlement.~Для реєстру платежів порівняйте суму в рухомій комі із сумою в копійках. Уточніть момент округлення для окремого платежу та для всього розрахунку.

O(1)~The relative condition number of √(1+h)−1 tends to 1 as h approaches zero from above. The loss comes from cancellation after the square root.~Відносне число обумовленості √(1+h)−1 прямує до 1 при h→0 справа. Точність втрачається через віднімання після обчислення кореня.
When 1+h rounds to 1, the direct difference is zero. The equivalent quotient retains h in the numerator.~Коли 1+h округлюється до 1, пряма різниця дорівнює нулю. Рівносильний дріб зберігає h у чисельнику.
For a small log return r, compare exp(r)−1 with math.expm1(r) at r=10⁻¹⁶. Check relative error against the first Taylor term.~Для малої логарифмічної дохідності r порівняйте exp(r)−1 та math.expm1(r) при r=10⁻¹⁶. Оцініть відносну похибку за першим членом ряду Тейлора.

O(k)~For 1 < r < 3 the positive fixed point attracts nearby iterates. The asymptotic linear factor is |2−r| except for the quadratic case r=2.~При 1 < r < 3 додатна нерухома точка притягує близькі ітерації. Асимптотичний лінійний множник дорівнює |2−r|, за винятком квадратичного випадку r=2.
At r=3.2 the slope has magnitude 1.2. A nearby perturbation grows and a two-cycle can attract the orbit.~При r=3,2 модуль похідної становить 1,2. Мале збурення зростає, а орбіта може прямувати до циклу періоду два.
In a bounded demand model compare two nearly equal initial shares. Keep parameter uncertainty separate from roundoff in the forecast.~У моделі обмеженого попиту порівняйте дві майже однакові початкові частки. Розрізняйте невизначеність параметра і похибку округлення у прогнозі.

O(log₂(w/ε))~Continuity and opposite endpoint signs keep at least one root inside. After k halvings the width is w/2ᵏ, regardless of the derivative.~Неперервність і протилежні знаки на кінцях утримують принаймні один корінь всередині. Після k поділів ширина дорівнює w/2ᵏ незалежно від похідної.
The function 1/x changes sign on [−1,1] but has a pole at zero. An even root of x² gives no sign change.~Функція 1/x змінює знак на [−1,1], але в нулі має полюс. Парний корінь x² не змінює знак.
Bracket a bond yield by evaluating discounted positive payments at two rates above −1. Check the price residual as well as the width.~Для дохідності облігації обчисліть дисконтовані додатні платежі за двох ставок понад −1. Контролюйте і нев’язку ціни, і ширину відрізка.

O(k)~For a simple root with a smooth derivative and a sufficiently close start, Taylor’s remainder gives quadratic local convergence. Each step needs f and f′.~Біля простого кореня за гладкої похідної та близького старту залишок Тейлора дає квадратичну збіжність. Крок потребує f та f′.
For x³−2x+2 a start at 0 jumps to 1 and then back to 0. A bracket can reject the cycling Newton step.~Для x³−2x+2 старт із 0 веде в 1 і знову в 0. Відрізок локалізації допомагає відхилити крок, що зациклюється.
In implied volatility inversion the derivative is vega. When it is tiny, a small pricing discrepancy can cause a large volatility update.~В оберненій задачі для волатильності похідна ціни дорівнює везі. Мала вега перетворює малу нев’язку ціни на великий крок волатильності.

O(k)~Reuse the last two function values. Each new step uses one evaluation. Near a regular simple root the typical order is the golden ratio.~Зберігайте два останні значення функції. Кожен новий крок потребує одного обчислення. Біля регулярного простого кореня типовий порядок дорівнює золотому відношенню.
At −1 and 1 the values of x²−2 coincide. A horizontal secant has no finite intercept here. Switch to a valid bracket.~У −1 та 1 функція x²−2 має однакові значення. Горизонтальна січна тут не перетинає вісь. Візьміть відрізок зі зміною знака.
Calibrate a model parameter using two simulator prices. Compare their difference with simulation noise before dividing by it.~Калібруйте параметр за двома цінами симулятора. Перед діленням порівняйте різницю цін із шумом моделювання.

O(n³)~Dense elimination stores O(n²) entries. Partial pivoting bounds the multipliers by 1, although intermediate entries may grow.~Щільне виключення зберігає O(n²) елементів. Частковий вибір головного елемента обмежує множники одиницею, хоча проміжні елементи можуть зростати.
The matrix with rows (0,1) and (1,1) is invertible, yet a fixed first pivot divides by zero. Swap both the row and its right-hand side.~Матриця з рядками (0,1) та (1,1) оборотна, але перший фіксований крок вимагає ділення на нуль. Переставте й відповідні праві частини.
For a hedge matching factor exposures, scale the columns first. Check the exposures left after solving in the original units.~Для хеджу факторних ризиків спочатку масштабуйте стовпці. Перевірте залишкові експозиції в початкових одиницях.

O(n³+mn²)~Store the pivot permutation with L and U. Reusing them saves the cubic term for each additional right-hand side while A stays fixed.~Зберігайте перестановку разом із L та U. Повторне використання заощаджує кубічний член для кожної додаткової правої частини, поки A стала.
With PA=LU, solving against b instead of Pb solves a different problem if the permutation changes b. Verify Ax−b.~Для PA=LU розв’язання з b замість Pb змінює задачу, коли перестановка змінює b. Перевірте Ax−b.
For many shock vectors under one covariance matrix, reuse one factorization. Refactor after changing the covariance estimate.~Для багатьох векторів шоків з однією коваріаційною матрицею використовуйте один розклад. Після переоцінки матриці побудуйте новий.

O(k·nnz(A))~A sparse sweep visits the stored nonzeros. For a stationary iteration, convergence from every start is equivalent to spectral radius below one.~Прохід розрідженою матрицею відвідує збережені ненульові елементи. Стаціонарна ітерація збігається з кожного старту тоді й лише тоді, коли спектральний радіус менший за одиницю.
For rows (1,2) and (2,1) the Jacobi error matrix has eigenvalues 2 and −2. A unique solution alone does not ensure convergence.~Для рядків (1,2) та (2,1) матриця похибки Якобі має власні значення 2 і −2. Єдиність розв’язку не гарантує збіжності.
For network clearing, plot the normalized flow imbalance after each sweep. Stop when it falls below the tolerance of the units used.~Для мережевих розрахунків побудуйте нормований дисбаланс потоків після кожного проходу. Узгодьте допуск з одиницями даних.

O(k·nnz(A))~For a symmetric matrix with a simple dominant magnitude and a nonzero component along its eigenvector, the direction error decays like |λ₂/λ₁|ᵏ or faster. The Rayleigh error is quadratic in the angle.~Для симетричної матриці з єдиним найбільшим за модулем власним значенням і ненульовою проєкцією старту на його вектор похибка напряму спадає як |λ₂/λ₁|ᵏ або швидше. Похибка частки Релея квадратична за кутом.
For diag(4,2), start at (0,1). The residual is zero but the value is 2. A second start checks which eigenpair was found.~Для diag(4,2) почніть із (0,1). Нев’язка нульова, але значення дорівнює 2. Інший старт допоможе з’ясувати, яку власну пару знайдено.
For a portfolio covariance matrix, compare the first principal component across windows. Near equal leading variances can give very different factor directions.~Для коваріаційної матриці портфеля порівняйте першу головну компоненту в різних вікнах. Майже рівні провідні дисперсії можуть дати дуже різні напрями факторів.

O(kn³)~A Lipschitz Jacobian and an invertible derivative at the root support local quadratic convergence. Each dense solve costs O(n³) beyond building the Jacobian.~Ліпшицевість якобіана й оборотність похідної в корені дають локальну квадратичну збіжність. Щільне розв’язання коштує O(n³) додатково до побудови якобіана.
On x+y=0 the two Jacobian rows become dependent. At (0,0) the linearized circle equation is inconsistent.~На x+y=0 рядки якобіана залежні. У (0,0) лінеаризоване рівняння кола несумісне.
When matching two instrument quotes, inspect the Jacobian columns. Nearly parallel columns indicate two parameters have similar effects.~Під час узгодження двох котирувань порівняйте стовпці якобіана. Майже паралельні стовпці свідчать про схожі ефекти двох параметрів.

O(1)~Eliminating y gives x(ρ−1−z)=0. Separate the zero branch before solving the reduced quadratic. Existence and stability require different tests.~Виключення y дає x(ρ−1−z)=0. Відокремте нульову гілку перед розв’язуванням квадратного рівняння. Існування і стійкість перевіряють окремо.
Dividing by x loses the origin. At ρ=1 the three symbolic branches coincide and count as one point.~Ділення на x губить початок координат. При ρ=1 три символічні гілки збігаються в одній точці.
For thermal convection, follow both signed branches and then check the real parts of the Jacobian eigenvalues for each equilibrium.~У моделі теплової конвекції простежте обидві знакові гілки та перевірте дійсні частини власних значень якобіана в кожній рівновазі.

O(n²) → O(n)~Precompute general barycentric weights in quadratic time. Each evaluation then takes a linear pass. At a node return the data value directly.~Обчисліть загальні барицентричні ваги за квадратичний час. Далі кожне значення потребує лінійного проходу. У вузлі одразу повертайте задане значення.
For 1/(1+25x²) on equally spaced nodes, increasing degree can enlarge endpoint oscillations. Compare with Chebyshev nodes near x=0.95.~Для 1/(1+25x²) на рівновіддалених вузлах зростання степеня може підсилити крайові коливання. Порівняйте з вузлами Чебишова біля x=0,95.
Interpolate a calibration curve, withhold one measurement near an endpoint and compare predictions against that unused point.~Інтерполюйте калібрувальну криву. Вилучіть один вимір біля краю та порівняйте прогноз із цим відкладеним значенням.

O(n)~A natural cubic spline uses a tridiagonal solve. Evaluation costs O(log n) to locate an interval and constant work within it.~Природний кубічний сплайн потребує тридіагонального розв’язання. Пошук відрізка коштує O(log n), обчислення всередині нього має сталу вартість.
Through (0,0),(1,1),(2,1) a natural spline rises above 1 before returning to 1. Smoothness does not guarantee monotonicity.~Через (0,0), (1,1), (2,1) природний сплайн піднімається вище 1 і повертається до 1. Гладкість не гарантує монотонності.
For discount factors, inspect forward rates between maturities. Compare shape-preserving interpolation when monotonicity matters.~Для дисконтних множників перевірте форвардні ставки між строками. За вимоги монотонності порівняйте з інтерполяцією, що зберігає форму.

O(mn²)~For m ≥ n and independent columns, thin QR gives a unique least-squares fit. The residual is orthogonal to every design column.~За m ≥ n і незалежних стовпців скорочений QR-розклад дає єдиний розв’язок задачі найменших квадратів. Нев’язка ортогональна кожному стовпцю плану.
If every x equals 2, only 2m+b is identified in the line mx+b. Report rank deficiency instead of dividing by zero.~Коли всі x дорівнюють 2, для прямої mx+b визначено лише 2m+b. Повідомте про неповний ранг до ділення на нуль.
Estimate a market beta with and without one extreme return. Distinguish a large residual from high leverage in the market variable.~Оцініть ринкову бету з екстремальною дохідністю й без неї. Відрізняйте велику нев’язку від великого впливу через ринкову змінну.

2 f~Central differencing needs two evaluations. With a bounded third derivative the truncation term is O(h²), while bounded data errors contribute O(ε/h).~Центральна різниця потребує двох обчислень. За обмеженої третьої похідної похибка зрізання має порядок O(h²), а збурення даних додають O(ε/h).
At x=1 with a tiny h, both 1+h and 1−h can round to 1. The computed derivative is then zero even for f(x)=x.~У x=1 за достатньо малого h обидва числа 1+h і 1−h можуть округлитися до 1. Тоді чисельна похідна нульова навіть для f(x)=x.
For option delta from simulated prices, use the same draws for both price bumps. Compare changes as h is halved.~Для дельти опціону використайте однакові випадкові числа в обох збурених оцінках ціни. Порівняйте результати при поділі h навпіл.

O(n)~For smooth data, composite trapezoids have second order and Simpson has fourth order on an even number of equal panels. Halving h suggests error factors 4 and 16.~Для гладких даних складені трапеції мають другий порядок, а правило Сімпсона на парній кількості рівних відрізків четвертий. При поділі h навпіл очікуйте зменшення похибки в 4 та 16 разів.
Integrate |x−0.37| on [0,1]. A panel crossing the kink violates the smoothness assumptions. Split at 0.37 first.~Проінтегруйте |x−0,37| на [0,1]. На відрізку зі зламом порушено умову гладкості. Спочатку розділіть відрізок у 0,37.
Integrate a measured power curve to estimate energy. Preserve the actual sampling times if spacing is irregular.~Проінтегруйте виміряну криву потужності для оцінки енергії. При нерівномірній сітці використовуйте фактичні моменти вимірювань.

O(N)~With cached samples each subdivision needs a constant number of new values. The difference divided by 15 estimates local error only in the fourth-order regime.~При збереженні значень кожен поділ вимагає сталої кількості нових обчислень. Різниця, поділена на 15, оцінює локальну похибку лише в режимі четвертого порядку.
For sin²(4πx) on [0,1] the initial five samples vanish in exact arithmetic. The correction is zero, yet the integral is 1/2.~Для sin²(4πx) на [0,1] перші п’ять значень у точній арифметиці нульові. Поправка нульова, хоча інтеграл дорівнює 1/2.
For a payoff with a known strike kink, put a panel boundary at the strike before adaptive refinement.~Для виплати зі зламом у страйку спочатку зробіть страйк межею відрізків, потім адаптивно уточнюйте сітку.

O(T/h)~A Lipschitz right-hand side with a smooth solution gives O(h²) one-step defect and O(h) global error over fixed time. For y′=−2y decay requires 0 < h < 1.~Для ліпшицевої правої частини й гладкого розв’язку локальна похибка кроку O(h²), глобальна O(h) на фіксованому часі. Для y′=−2y згасання потребує 0 < h < 1.
At h=1 Euler alternates between ±1 forever. The continuous solution stays positive and decays.~При h=1 метод Ейлера нескінченно чергує ±1. Неперервний розв’язок додатний та згасає.
In a cooling simulation, compare the observed half-life against the numerical one. Check positivity separately from stability.~У моделі охолодження порівняйте виміряний та чисельний час зменшення вдвічі. Перевірте додатність окремо від стійкості.

4n f~Classical RK4 needs four slope evaluations per step. For a smooth nonstiff problem, comparing n and 2n steps estimates fine-grid error by the difference divided by 15.~Класичний RK4 потребує чотирьох обчислень нахилу на крок. Для гладкої нежорсткої задачі різниця між n і 2n кроками, поділена на 15, оцінює похибку дрібної сітки.
For y′=−100y and h=0.1 the stability polynomial at −10 has magnitude above one. High order alone cannot control stiffness.~Для y′=−100y та h=0,1 модуль полінома стійкості в −10 перевищує одиницю. Високий порядок сам по собі не усуває жорсткість.
Compare Euler with 400 steps to RK4 with 100 on the same trajectory. Both consume 400 evaluations of the right-hand side.~Порівняйте Ейлера з 400 кроками та RK4 зі 100 на одній траєкторії. Обидва витрачають по 400 обчислень правої частини.

O(n)~For smooth central forces, velocity Verlet is second order and preserves angular momentum in exact arithmetic. Reuse the force at a shared endpoint.~Для гладких центральних сил метод Верле за швидкостями має другий порядок і зберігає момент імпульсу в точній арифметиці. Використовуйте силу в спільній точці повторно.
Near the origin the inverse-square acceleration becomes singular. A coarse step may miss a close encounter even if the angular momentum looks correct.~Біля початку координат прискорення за законом обернених квадратів стає сингулярним. Великий крок може пропустити зближення навіть за правильного моменту імпульсу.
For a satellite, compare phase error after one full revolution with the energy error. The two diagnostics reveal different defects.~Для супутника порівняйте похибку фази після повного оберту з похибкою енергії. Вони виявляють різні дефекти.

O(kn)~With n integration steps per shot and k trials, both endpoint accuracy and the slope derivative F′ matter. A small F′ amplifies endpoint noise in the recovered slope.~За n кроків на постріл і k спроб важливі і точність кінцевого значення, і похідна F′. Мала F′ підсилює шум при відновленні нахилу.
For y″+π²y=0 with y(0)=0, every initial slope gives y(1)=0. A target of 1 is impossible and F′=0.~Для y″+π²y=0 та y(0)=0 кожен початковий нахил дає y(1)=0. Ціль 1 недосяжна, а F′=0.
For a heated rod, fit the left heat flux to a right-end temperature. Repeat with half the integration step before accepting the flux.~Для нагрітого стрижня доберіть лівий тепловий потік за температурою правого кінця. Повторіть із удвічі меншим кроком до прийняття результату.

O(kn²)~For an n×n grid each Jacobi sweep reads the previous grid. Dirichlet data give a unique discrete harmonic solution. Smooth low-frequency errors decay slowly.~На сітці n×n кожен прохід Якобі читає попередню сітку. Умови Діріхле дають єдиний дискретний гармонічний розв’язок. Гладкі низькочастотні похибки згасають повільно.
With only zero normal derivatives any constant field solves Laplace’s equation. Fix a mean or a reference value for uniqueness.~За самих нульових нормальних похідних кожне стале поле задовольняє рівняння Лапласа. Для єдиності зафіксуйте середнє або значення в точці.
Use the temperature of a plate center as a diagnostic. Compare two grid resolutions at the same physical coordinates.~Використайте температуру центру пластини як діагностичну величину. Порівняйте дві сітки в однакових фізичних координатах.

O(nm)~In one space dimension with n cells and m time levels, a tridiagonal implicit solve is linear per level. Explicit diffusion needs r≤1/2 for all Fourier modes.~В одному вимірі за n комірок і m часових шарів тридіагональне неявне розв’язання лінійне на кожному шарі. Для всіх мод Фур’є явна дифузія вимагає r≤1/2.
For r>1/2 the fastest Crank–Nicolson mode changes sign even while decaying. Stability permits oscillations.~При r>1/2 найшвидша мода Кранка–Ніколсон змінює знак навіть при згасанні. Стійкість допускає коливання.
In a transformed option pricing PDE, the kink at expiry excites short waves. Compare a few initial implicit Euler steps with immediate Crank–Nicolson.~У перетвореному рівнянні ціни опціону злам при погашенні збуджує короткі хвилі. Порівняйте перші неявні кроки Ейлера з негайним застосуванням Кранка–Ніколсон.

O(mn²)~Householder QR of a tall m×n matrix uses orthogonal transformations that preserve the Euclidean norm. Applying one projection along a unit vector costs O(m).~QR-розклад високої матриці m×n за Гаусхолдером використовує ортогональні перетворення, що зберігають евклідову норму. Одна проєкція на одиничний напрям коштує O(m).
For q=(2,0), qqᵀ doubles the scaling twice. Divide by qᵀq or normalize before projecting.~Для q=(2,0) перетворення qqᵀ двічі подвоює масштаб уздовж осі. Поділіть на qᵀq або нормуйте перед проєктуванням.
Remove the market direction from a vector of centered returns. Verify that the residual dot product with the market is nearly zero.~Вилучіть ринковий напрям із вектора центрованих дохідностей. Перевірте близькість скалярного добутку залишку з ринком до нуля.

O(mn²)~For m≥n the dense thin SVD separates directions by singular value. The smallest achievable rank-r spectral error is σᵣ₊₁.~За m≥n щільний економний SVD розділяє напрями за сингулярними числами. Найменша спектральна похибка наближення рангу r дорівнює σᵣ₊₁.
At s=0 the second coordinate is lost. A pseudoinverse picks a minimum-norm solution and cannot recover that missing information.~При s=0 друга координата втрачається. Псевдообернення вибирає розв’язок найменшої норми й не відновлює втраченої інформації.
For a matrix of yield changes, compare rank-one compression error with reconstruction error on a held-out time window.~Для матриці змін дохідностей порівняйте похибку стискання до рангу один із похибкою відновлення на окремому часовому вікні.

O(k·nnz(A))~On a symmetric positive definite matrix, conjugate gradients minimizes the energy error in successive Krylov spaces. In exact arithmetic at most n steps suffice.~Для симетричної додатно визначеної матриці спряжені градієнти мінімізують енергетичну похибку в послідовних просторах Крилова. У точній арифметиці досить n кроків.
For diag(1,−1) and p=(1,1), pᵀAp=0. The step breaks down even though the matrix is invertible.~Для diag(1,−1) та p=(1,1) маємо pᵀAp=0. Крок неможливий, хоча матриця оборотна.
In a regularized least-squares problem compare iteration counts with and without diagonal preconditioning at the same residual tolerance.~У регуляризованій задачі найменших квадратів порівняйте кількість ітерацій з діагональним передобумовленням і без нього за однакового допуску на нев’язку.

O(log(w/ε))~For a strictly unimodal function each reduction reuses one interior value. The width decreases geometrically by a factor near 0.618.~Для строго унімодальної функції кожне скорочення використовує одне попереднє внутрішнє значення. Ширина спадає геометрично з множником близько 0,618.
Two separated wells can make the first comparison discard the deeper one. Inspect a coarse profile before assuming unimodality.~Дві відокремлені западини можуть призвести до відкидання глибшої при першому порівнянні. Перегляньте грубий профіль перед припущенням унімодальності.
Choose a scalar regularization strength by validation. If scores are noisy, repeat the measurements before discarding an interval.~Виберіть скалярний параметр регуляризації за валідацією. Якщо оцінки зашумлені, повторіть вимірювання до відкидання відрізка.

O(kd)~For the diagonal d-dimensional quadratic, each step costs O(d). All positive eigen-directions contract for 0<η<2/λmax. The slowest direction sets the rate.~Для діагональної квадратичної функції розмірності d крок коштує O(d). Усі напрями з додатними власними значеннями стискаються за 0<η<2/λmax. Темп задає найповільніший напрям.
At η=2/9 the second multiplier equals −1. The second coordinate alternates forever unless its initial value was zero.~При η=2/9 другий множник дорівнює −1. Друга координата нескінченно змінює знак, якщо спочатку вона не дорівнювала нулю.
In a quadratic portfolio objective, rescale variables by typical volatility. Compare the largest eigenvalue and the usable learning rate.~У квадратичній цільовій функції портфеля масштабуйте змінні за типовою волатильністю. Порівняйте найбільше власне значення та допустимий крок.

O(N)~Independent finite-variance samples give standard error σ/√N. A running mean and variance need constant memory. The 95% normal interval is asymptotic.~Незалежні спостереження зі скінченною дисперсією дають стандартну похибку σ/√N. Поточні середнє та дисперсія потребують сталої пам’яті. Нормальний інтервал 95 % асимптотичний.
Repeating each draw four times quadruples the row count while preserving the same sample mean. Treating those copies as independent halves the reported standard error incorrectly.~Повтор кожного спостереження чотири рази вчетверо збільшує число рядків, зберігаючи середнє. Припущення незалежності копій хибно зменшує заявлену стандартну похибку вдвічі.
For a simulated option payoff, report the discounted mean and its standard error. Check coverage across independent runs with an available analytic benchmark.~Для змодельованої виплати опціону наведіть дисконтоване середнє та стандартну похибку. Перевірте покриття в незалежних запусках за наявності аналітичного орієнтира.
`.trim().split(/\n\s*\n/).map(s=>{
 const [line,trap,use]=s.split('\n').map(row=>row.split('~'));
 const [cost,...rate]=line;
 return {cost,rate,trap,use}
});

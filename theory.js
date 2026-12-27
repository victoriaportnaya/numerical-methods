const moreTheory=[
 [
  [
   "How much error can a long sum accumulate?",
   "Як накопичується похибка під час додавання?"
  ],
  [
   "Suppose we sum n numbers from left to right. Let u be the unit roundoff. Assume rounding to nearest, no overflow or underflow, and (n−1)u < 1. Each addition multiplies its exact result by a factor 1 + δ with |δ| ≤ u. For k ≤ n−1 such operations the product differs from one by at most the following quantity.",
   "Додаємо n чисел зліва направо. Нехай u — одиниця округлення. Припустімо, що округлюємо до найближчого числа, без переповнення чи зникнення порядку, а (n−1)u < 1. Кожна операція множить точну суму своїх двох аргументів на 1 + δ, де |δ| ≤ u. Для k ≤ n−1 операцій відхилення добутку таких множників від одиниці обмежене такою величиною."
  ],
  "\\gamma_k=\\frac{ku}{1-ku}",
  [
   "Expand the product. Taking absolute values bounds all terms of degree j by (ku)ʲ in total. Summing the resulting geometric series from degree one gives the bound above. Now expand the computed sum. Each input passes through at most n−1 roundings. Apply the product bound to each coefficient and use the triangle inequality.",
   "Розкриємо добуток. Сума модулів усіх доданків степеня j не перевищує (ku)ʲ. Підсумувавши геометричну прогресію від першого степеня, дістанемо наведену межу. Тепер розкриємо обчислену суму. Кожне число проходить щонайбільше n−1 округлень. Застосуємо оцінку до кожного коефіцієнта та скористаємося нерівністю трикутника."
  ],
  "|\\hat s-s|\\le\\gamma_{n-1}\\sum_{i=1}^n|x_i|",
  [
   "For 1,024 numbers, a balanced tree of pairwise sums has only 10 levels. Replace 1,023 by 10 in the bound. Cancellation still matters. If the true sum is nearly zero, even a small absolute error may correspond to a large relative error.",
   "Для 1 024 чисел попарне додавання у збалансованому дереві дає лише 10 рівнів. Тож в оцінці замість 1 023 беремо 10. Проте взаємне скорочення нікуди не зникає. Якщо точна сума близька до нуля, навіть мала абсолютна похибка може дати велику відносну."
  ]
 ],
 [
  [
   "Can an accurate residual hide a poor answer?",
   "Чи гарантує мала нев’язка точну відповідь?"
  ],
  [
   "Let A be invertible, Ax = b with b nonzero, and let y be a computed solution. Its residual r = b − Ay is the change in the right-hand side, up to sign, that makes y exact. Subtraction gives A(x − y) = r, so the inverse maps residuals to errors.",
   "Нехай A оборотна, Ax = b і b ненульовий. Для наближення y нев’язка r = b − Ay показує, що потрібно відняти від правої частини, аби y стало точним розв’язком. Віднімання дає A(x − y) = r. Отже, обернена матриця перетворює нев’язку на похибку."
  ],
  "x-y=A^{-1}r",
  [
   "Take a vector norm and its induced matrix norm. Bound the numerator by the norm of the inverse times the residual norm. Since the norm of b is at most the norm of A times that of x, division gives a relative error estimate with condition number κ(A).",
   "Візьмемо норму вектора й породжену нею матричну норму. Оцінимо норму похибки добутком норм оберненої матриці та нев’язки. Норма b не перевищує добутку норм A та x. Поділивши оцінки у відповідному напрямі, отримаємо межу відносної похибки з числом обумовленості κ(A)."
  ],
  "\\frac{\\lVert x-y\\rVert}{\\lVert x\\rVert}\\le\\kappa(A)\\frac{\\lVert r\\rVert}{\\lVert b\\rVert}",
  [
   "Take the diagonal matrix with entries 1 and 10⁻⁸ and b = (1, 10⁻⁸). The exact solution is (1, 1). The candidate (1, 0) has residual norm 10⁻⁸ but relative error one in the maximum norm. The bound is attained.",
   "Візьмемо діагональну матрицю з елементами 1 і 10⁻⁸ та b = (1, 10⁻⁸). Точний розв’язок дорівнює (1, 1). Для наближення (1, 0) норма нев’язки становить 10⁻⁸, а відносна похибка в максимум-нормі дорівнює одиниці. Отже, межа досягається."
  ]
 ],
 [
  [
   "How long can two trajectories agree?",
   "Як довго дві траєкторії залишаються близькими?"
  ],
  [
   "For the logistic map g(x) = rx(1 − x), let xₖ and yₖ be two exact trajectories. Subtract the updates and factor the difference of squares. This identity works for any separation, including when a derivative vanishes.",
   "Для логістичного відображення g(x) = rx(1 − x) візьмемо дві точні траєкторії xₖ та yₖ. Віднімемо формули наступного кроку та розкладемо різницю квадратів. Тотожність справджується за будь-якої відстані між точками, навіть коли похідна зникає."
  ],
  "x_{k+1}-y_{k+1}=r(1-x_k-y_k)(x_k-y_k)",
  [
   "For an infinitesimal perturbation, yₖ tends to xₖ. The local multipliers become g′(xₖ). Their product is the derivative of the n-fold composition by the chain rule. Taking logarithms turns this product into a sum. Dividing by n gives the finite-time Lyapunov exponent when no multiplier is zero.",
   "Для нескінченно малого збурення yₖ прямує до xₖ. Локальні множники стають похідними g′(xₖ). За правилом ланцюга їхній добуток є похідною n-кратної композиції. Логарифм перетворює добуток на суму. Поділивши її на n, отримуємо показник Ляпунова за скінченний час, якщо жоден множник не нульовий."
  ],
  "\\lambda_n=\\frac{1}{n}\\sum_{k=0}^{n-1}\\ln|r(1-2x_k)|",
  [
   "At r = 4 the fixed point 0.75 has multiplier −2. A perturbation of 10⁻⁹ grows to roughly 10⁻³ after 20 iterations while the linear model remains valid. A positive exponent over a short window alone cannot establish chaos.",
   "Для r = 4 нерухома точка 0,75 має множник −2. У межах лінійного наближення збурення 10⁻⁹ за 20 кроків зросте приблизно до 10⁻³. Додатного показника на короткому відрізку часу недостатньо, щоб довести хаотичність системи."
  ]
 ],
 [
  [
   "When does a residual certify a root?",
   "Коли нев’язка дає гарантію точності кореня?"
  ],
  [
   "Suppose f is continuous on [a, b], differentiable inside it, and the endpoint values have opposite signs. If |f′| ≥ μ > 0 throughout the interior, Rolle’s theorem excludes two distinct zeros. Call the unique root α and let c be the current midpoint.",
   "Нехай f неперервна на [a, b], диференційовна всередині, а значення на кінцях мають різні знаки. Якщо всюди всередині |f′| ≥ μ > 0, то за теоремою Ролля двох різних нулів бути не може. Позначимо єдиний корінь через α, а середину поточного відрізка через c."
  ],
  "f(c)-f(\\alpha)=f'(\\xi)(c-\\alpha)",
  [
   "Apply the mean value theorem between c and α. Since f(α) = 0, divide by the lower derivative bound. The midpoint is also at most half an interval from any point in the bracket. Both bounds hold simultaneously, so use the smaller one.",
   "Застосуємо теорему Лагранжа між c та α. Оскільки f(α) = 0, поділимо модуль нев’язки на нижню межу модуля похідної. Відстань від середини до будь-якої точки відрізка також не перевищує половини його довжини. Обидві оцінки справджуються одночасно, тож беремо меншу."
  ],
  "|c-\\alpha|\\le\\min\\left(\\frac{b-a}{2},\\frac{|f(c)|}{\\mu}\\right)",
  [
   "For f(x) = x² − 2 on [1, 2], μ = 2. At c = 1.5 the residual bound gives 0.125, improving on 0.5. For f(x) = x³ near zero, a residual of 10⁻⁹ can mean an error of 10⁻³. Keep the bracket bound in this case.",
   "Для f(x) = x² − 2 на [1, 2] маємо μ = 2. У точці c = 1,5 оцінка за нев’язкою дає 0,125 замість 0,5. Для f(x) = x³ біля нуля нев’язці 10⁻⁹ може відповідати похибка 10⁻³. Тут варто спиратися на довжину відрізка."
  ]
 ],
 [
  [
   "Why does Newton slow down at a repeated root?",
   "Чому метод Ньютона сповільнюється біля кратного кореня?"
  ],
  [
   "Write f(x) = (x − α)ᵐ g(x), where m is the multiplicity, g is continuously differentiable and g(α) ≠ 0. Set e = x − α. Differentiate by the product rule and cancel the common power of e at a nearby nonroot.",
   "Запишемо f(x) = (x − α)ᵐ g(x), де m — кратність кореня, g неперервно диференційовна і g(α) ≠ 0. Покладемо e = x − α. Застосуємо правило добутку та скоротимо спільний степінь e у сусідній точці, яка ще не є коренем."
  ],
  "\\frac{f(x)}{f'(x)}=\\frac{e g(x)}{m g(x)+e g'(x)}",
  [
   "The quotient equals e/m plus a term of order e² because g stays away from zero. Subtracting it leaves the fraction 1 − 1/m of the leading error. If m is known, multiply the correction by m. The linear term then cancels, leaving at most a quadratic error.",
   "Оскільки g відокремлена від нуля, частка дорівнює e/m з точністю до доданка порядку e². Після віднімання зберігається частка 1 − 1/m головної похибки. Якщо m відоме, помножимо поправку на m. Лінійний член скоротиться, а похибка буде щонайбільше квадратичного порядку."
  ],
  "x_{n+1}=x_n-m\\frac{f(x_n)}{f'(x_n)}",
  [
   "For (x − 2)³ starting at 5, the ordinary method gives 4 and then 10/3. The corrected step lands at 2 immediately. Test the residual before dividing again. At the root both numerator and denominator vanish.",
   "Для (x − 2)³ зі стартом у 5 звичайний метод дає 4, а потім 10/3. Модифікований крок одразу приводить до 2. Перед наступним діленням слід перевірити нев’язку, бо в корені і чисельник, і знаменник дорівнюють нулю."
  ]
 ],
 [
  [
   "Where does the golden ratio come from?",
   "Звідки у збіжності з’являється золотий переріз?"
  ],
  [
   "Assume a smooth function has a simple root α with nonzero second derivative there. Let Eₙ be the absolute error of a convergent secant iteration with distinct iterates. Divided differences yield an asymptotic error product with positive coefficient C.",
   "Нехай гладка функція має простий корінь α і ненульову другу похідну в ньому. Позначимо через Eₙ абсолютну похибку збіжного процесу січних із різними наближеннями. З поділених різниць отримуємо асимптотичну формулу з додатним коефіцієнтом C."
  ],
  "E_{n+1}\\approx C E_n E_{n-1}",
  [
   "To identify a possible order p, suppose Eₙ behaves like K times the previous error to power p. Substitution gives a power p + 1 of the previous error on the right. Applying the order model twice gives power p² on the left. Equating exponents and choosing the root greater than one yields the order prediction.",
   "Щоб знайти можливий порядок p, припустімо, що Eₙ асимптотично дорівнює K, помноженому на попередню похибку в степені p. Після підстановки праворуч отримаємо степінь p + 1 попередньої похибки. Подвійне застосування моделі порядку ліворуч дає степінь p². Прирівняємо показники й візьмемо корінь, більший за одиницю."
  ],
  "p^2=p+1,\\quad p=\\frac{1+\\sqrt{5}}{2}",
  [
   "With C near one, errors of 10⁻² and 10⁻³ suggest subsequent errors near 10⁻⁵ and 10⁻⁸. This argument identifies the asymptotic exponent. It gives no guarantee from arbitrary starting points. Nearly equal function values can produce a very large step.",
   "Якщо C близьке до одиниці, після похибок 10⁻² та 10⁻³ очікуємо приблизно 10⁻⁵ та 10⁻⁸. Міркування визначає асимптотичний показник. Воно не гарантує збіжності з довільних початкових точок. Майже однакові значення функції можуть спричинити надто великий крок."
  ]
 ],
 [
  [
   "What happens to entries during elimination?",
   "Що відбувається з елементами матриці під час виключення?"
  ],
  [
   "Partial pivoting chooses an entry of largest absolute value in the active column. For a nonzero pivot every elimination multiplier then has absolute value at most one. This controls a single row operation. To understand a sequence of operations, track the largest absolute entry Mₖ of the remaining submatrix.",
   "Частковий вибір головного елемента означає, що в активному стовпці вибираємо найбільший за модулем елемент. Якщо він ненульовий, модулі всіх множників виключення не перевищують одиниці. Для аналізу послідовності операцій стежитимемо за найбільшим модулем елемента Mₖ у підматриці, що залишилася."
  ],
  "a_{ij}^{(k+1)}=a_{ij}^{(k)}-m_{ik}a_{kj}^{(k)}",
  [
   "The triangle inequality bounds each updated magnitude by Mₖ + Mₖ. Applying this bound at most n−1 times gives a worst-case growth factor. Large intermediate entries amplify the absolute rounding errors made during elimination.",
   "За нерівністю трикутника модуль кожного нового елемента не перевищує Mₖ + Mₖ. Застосуємо цю оцінку щонайбільше n−1 разів і дістанемо межу коефіцієнта зростання у найгіршому випадку. Великі проміжні значення збільшують абсолютні похибки округлення."
  ],
  "\\frac{\\max_k\\, M_k}{M_1}\\le 2^{n-1}",
  [
   "For rows (1, 1) and (−1, 1), keeping the first pivot gives the new second row (0, 2). The bound is attained for n = 2. A small multiplier by itself cannot rule out growth. Check the final residual using the original matrix.",
   "Для рядків (1, 1) і (−1, 1) залишимо перший рядок на місці. Після виключення другий рядок дорівнює (0, 2). Для n = 2 межа досягається. Самих лише малих множників замало, щоб виключити зростання. Обчислюйте кінцеву нев’язку за початковою матрицею."
  ]
 ],
 [
  [
   "How does a block elimination step work?",
   "Як працює один крок блочного виключення?"
  ],
  [
   "Split a system into Bx + Cy = f and Dx + Ey = g. Suppose B is invertible. Solve the first block for x in terms of y, then substitute into the second. The matrix of the reduced system is called the Schur complement of B.",
   "Поділимо систему на два блоки Bx + Cy = f і Dx + Ey = g. Припустімо, що B оборотна. Виразимо x через y з першого рівняння та підставимо у друге. Матрицю зведеної системи називають доповненням Шура для блока B."
  ],
  "S=E-DB^{-1}C",
  [
   "The term involving f moves to the right. Once y is known, recover x from the first block. In computation, factor B once and solve systems with the columns of C and the vector f as right-hand sides. Forming a dense inverse wastes that structure.",
   "Доданок із f переносимо праворуч. Знайшовши y, відновлюємо x із першого блока. На практиці один раз розкладаємо B і розв’язуємо системи з правими частинами, якими є стовпці C та вектор f. Явне обчислення оберненої матриці тут зайве."
  ],
  "Sy=g-DB^{-1}f",
  [
   "In 2x + y = 5 and x + 3y = 5, the complement is 3 − 1/2. The reduced right-hand side is also 5/2, so y = 1 and x = 2. Even an invertible full matrix can have a singular leading block. Reorder the variables or rows if needed.",
   "У системі 2x + y = 5 та x + 3y = 5 доповнення дорівнює 3 − 1/2. Зведена права частина теж дорівнює 5/2, тому y = 1 і x = 2. Навіть в оборотної матриці початковий блок може бути виродженим. За потреби переставте рядки або змініть порядок змінних."
  ]
 ],
 [
  [
   "When is the last update small enough?",
   "Коли остання поправка вже достатньо мала?"
  ],
  [
   "Consider a stationary iteration xₖ₊₁ = Bxₖ + c in a norm where the induced norm of B is q < 1. Subtract two consecutive recurrences. Each new update is B times the preceding update, so their norms decrease at least geometrically.",
   "Розглянемо стаціонарну ітерацію xₖ₊₁ = Bxₖ + c у нормі, для якої породжена норма B дорівнює q < 1. Віднімемо два послідовні рівняння. Кожна нова поправка є добутком B на попередню, тому норми поправок спадають щонайменше геометрично."
  ],
  "d_k=x_k-x_{k-1},\\quad d_{k+1}=Bd_k",
  [
   "The difference between the limit and the current iterate is the sum of all future updates. Take norms term by term. The first unseen update is bounded by q times the last observed one. Summing the geometric tail gives a computable stopping test.",
   "Різниця між границею та поточним наближенням дорівнює сумі майбутніх поправок. Оцінимо норму кожного доданка. Перша ще не обчислена поправка не перевищує за нормою q, помноженого на норму останньої відомої поправки. Сума хвоста геометричної прогресії дає критерій зупинки."
  ],
  "\\lVert x_\\ast-x_k\\rVert\\le\\frac{q}{1-q}\\lVert d_k\\rVert",
  [
   "For a last update of 0.001 the error bound is 0.00025 when q = 0.2 and 0.099 when q = 0.99. A ratio estimated from two steps is useful evidence but cannot replace a proved upper bound on the operator norm.",
   "Для останньої поправки з нормою 0,001 межа похибки становить 0,00025 за q = 0,2 та 0,099 за q = 0,99. Відношення норм двох послідовних поправок допомагає оцінити швидкість, але для гарантії потрібна доведена верхня межа норми оператора."
  ]
 ],
 [
  [
   "Why estimate the eigenvalue with a quotient?",
   "Навіщо оцінювати власне значення за допомогою частки?"
  ],
  [
   "Let A be real symmetric and v a unit vector. The scalar μ minimizing the squared Euclidean residual of Av − μv is the orthogonal projection coefficient. Expand the square as a quadratic in μ and set its derivative to zero.",
   "Нехай A — дійсна симетрична матриця, а v — одиничний вектор. Число μ, що мінімізує квадрат евклідової норми нев’язки Av − μv, є коефіцієнтом ортогональної проєкції. Розкриємо квадрат як квадратний тричлен від μ та прирівняємо похідну до нуля."
  ],
  "\\mu=v^\\top Av,\\quad v^\\top(Av-\\mu v)=0",
  [
   "Write v in an orthonormal eigenbasis with coefficients cᵢ. The squared coefficients sum to one. The Rayleigh quotient is a weighted average of eigenvalues. Subtract the largest eigenvalue λ₁. Only squared components outside its direction remain.",
   "Розкладемо v за ортонормованим базисом власних векторів із коефіцієнтами cᵢ. Сума їхніх квадратів дорівнює одиниці. Частка Релея є зваженим середнім власних значень. Віднімемо її від найбільшого власного значення λ₁. Залишаться лише квадрати компонент в інших напрямках."
  ],
  "\\lambda_1-\\mu=\\sum_{i=2}^n(\\lambda_1-\\lambda_i)c_i^2",
  [
   "For a diagonal matrix with entries 5 and 2, a second component of 0.1 in a unit vector gives an eigenvalue error of 0.03. Halving the component quarters that error. The power method itself selects by magnitude, so a large negative eigenvalue can dominate.",
   "Для діагональної матриці з елементами 5 та 2 друга компонента одиничного вектора 0,1 дає похибку власного значення 0,03. Зменшення компоненти вдвічі зменшує похибку вчетверо. Сам степеневий метод відбирає значення за модулем, тому може домінувати велике від’ємне власне значення."
  ]
 ],
 [
  [
   "How can a Newton step be made safer?",
   "Як зробити крок Ньютона надійнішим?"
  ],
  [
   "Let F be continuously differentiable and suppose its Jacobian J is invertible at the current point. Measure progress with half the squared Euclidean norm of F. The chain rule gives its gradient. A Newton direction s solves Js = −F.",
   "Нехай F неперервно диференційовна, а її матриця Якобі J оборотна в поточній точці. Вимірюватимемо якість наближення половиною квадрата евклідової норми F. За правилом ланцюга обчислимо градієнт. Напрям Ньютона s задовольняє рівняння Js = −F."
  ],
  "Q(x)=\\frac{1}{2}\\lVert F(x)\\rVert_2^2,\\quad \\nabla Q=J^\\top F",
  [
   "Take the inner product with s and substitute the Newton equation. Away from a root the directional derivative is strictly negative. Differentiability therefore guarantees a decrease for all sufficiently small positive step lengths, even when a unit step increases the residual.",
   "Візьмемо скалярний добуток із s та підставимо рівняння Ньютона. Поза коренем похідна за напрямом строго від’ємна. Тому диференційовність гарантує спадання для всіх достатньо малих додатних кроків, навіть коли повний крок збільшує нев’язку."
  ],
  "(\\nabla Q)^\\top s=F^\\top Js=-\\lVert F\\rVert_2^2",
  [
   "For F(x) = x² − 1 at x = 0.1, the full correction is 4.95. The full step overshoots, while one quarter of it gives 1.3375 and reduces the absolute residual from 0.99 to about 0.79. Try successive halvings and check the actual decrease.",
   "Для F(x) = x² − 1 у точці x = 0,1 повна поправка становить 4,95. Повний крок перестрибує корінь, а чверть кроку дає 1,3375 і зменшує модуль нев’язки з 0,99 приблизно до 0,79. Діліть крок навпіл і перевіряйте фактичне спадання."
  ]
 ],
 [
  [
   "Why does the origin lose stability?",
   "Чому початок координат втрачає стійкість?"
  ],
  [
   "In the Lorenz system let σ and β be positive. At the origin every quadratic term has zero derivative. The linearized z equation has eigenvalue −β. The remaining two directions form a block with rows (−σ, σ) and (ρ, −1).",
   "У системі Лоренца нехай σ та β додатні. У початку координат усі похідні першого порядку від квадратичних членів дорівнюють нулю. Лінеаризоване рівняння для z має власне значення −β. Решта двох напрямків утворює блок із рядками (−σ, σ) та (ρ, −1)."
  ],
  "\\lambda^2+(\\sigma+1)\\lambda+\\sigma(1-\\rho)=0",
  [
   "The sum of the roots is negative. For ρ < 1 their product is positive, so both real parts are negative. For ρ > 1 the product is negative, forcing one real positive root. This changes the origin from locally asymptotically stable to unstable.",
   "Сума коренів від’ємна. За ρ < 1 добуток додатний, тому дійсні частини обох коренів від’ємні. За ρ > 1 добуток від’ємний, отже, один дійсний корінь додатний. Локально асимптотично стійкий початок координат стає нестійким."
  ],
  "\\rho=1\\quad\\Rightarrow\\quad\\lambda_1=0,\\quad\\lambda_2=-(\\sigma+1)",
  [
   "For σ = 10 and ρ = 2 the quadratic is λ² + 11λ − 10, with positive root about 0.844. At ρ = 1 the zero eigenvalue makes linearization inconclusive. Finding an equilibrium and establishing its stability are separate questions.",
   "За σ = 10 і ρ = 2 маємо тричлен λ² + 11λ − 10 з додатним коренем приблизно 0,844. За ρ = 1 нульове власне значення не дозволяє зробити висновок лише з лінеаризації. Знайти рівновагу й довести її стійкість — дві окремі задачі."
  ]
 ],
 [
  [
   "How do noisy samples affect the interpolant?",
   "Як шум у даних впливає на інтерполянт?"
  ],
  [
   "Keep the nodes fixed and distinct. Change each measured value by δᵢ with |δᵢ| ≤ ε. The Lagrange basis depends only on the nodes. Subtracting the two interpolation formulas therefore gives the exact change at any chosen point x.",
   "Зафіксуємо попарно різні вузли. Змінимо кожне виміряне значення на δᵢ, де |δᵢ| ≤ ε. Базис Лагранжа залежить лише від вузлів. Віднявши дві інтерполяційні формули, отримаємо точну зміну в довільній точці x."
  ],
  "\\Delta p(x)=\\sum_{i=0}^{n}\\delta_i\\ell_i(x)",
  [
   "Use the triangle inequality and factor out ε. The sum of absolute basis values is the Lebesgue function. At a fixed x the bound is sharp. Choose the sign of each perturbation to agree with the corresponding basis value, so every term contributes in the same direction.",
   "Застосуємо нерівність трикутника та винесемо ε за знак суми. Суму модулів базисних функцій називають функцією Лебега. Для фіксованого x оцінка точна. Достатньо вибрати знаки збурень відповідно до знаків базисних функцій, щоб усі доданки підсилювали один одного."
  ],
  "|\\Delta p(x)|\\le\\varepsilon\\sum_{i=0}^{n}|\\ell_i(x)|",
  [
   "For nodes −1, 0, 1 the weights at 0.5 are −1/8, 3/4 and 3/8. They sum to one but their absolute values sum to 1.25. Errors of at most 0.04 can therefore change the prediction by 0.05. This effect is separate from polynomial approximation error.",
   "Для вузлів −1, 0, 1 ваги в точці 0,5 дорівнюють −1/8, 3/4 і 3/8. Їхня сума дорівнює одиниці, а сума модулів — 1,25. Отже, похибки до 0,04 можуть змінити прогноз на 0,05. Цей ефект слід відокремлювати від похибки поліноміального наближення."
  ]
 ],
 [
  [
   "Why is a natural spline the smoothest interpolant?",
   "У якому сенсі природний сплайн найгладший?"
  ],
  [
   "Let S be a natural cubic spline and let g be any twice continuously differentiable interpolant through the same knots. Write g = S + v. Then v vanishes at every knot. Compare the bending energies, defined as the integrals of squared second derivatives.",
   "Нехай S — природний кубічний сплайн, а g — довільний двічі неперервно диференційовний інтерполянт тих самих даних. Запишемо g = S + v. У кожному вузлі v дорівнює нулю. Порівняємо енергії згину, визначені як інтеграли квадратів других похідних."
  ],
  "\\int_a^b S''(x)v''(x)\\,dx=0",
  [
   "Integrate by parts on each interval. Interior boundary terms cancel because S″ and v′ are continuous. At the endpoints S″ vanishes by the natural conditions. The remaining integral involves a constant third derivative on each interval times v′, whose integral is zero. Thus the cross term in the square disappears.",
   "Проінтегруємо частинами на кожному проміжку. Внутрішні крайові члени скоротяться завдяки неперервності S″ та v′. На кінцях S″ дорівнює нулю за природними крайовими умовами. У решті інтеграла третя похідна сплайна стала на кожному проміжку, а інтеграл v′ дорівнює нулю. Тож перехресний член квадрата зникає."
  ],
  "\\int_a^b(g'')^2\\,dx=\\int_a^b(S'')^2\\,dx+\\int_a^b(v'')^2\\,dx",
  [
   "Equality requires v″ = 0, so v is linear and vanishes at two or more knots. Hence v is identically zero. The minimizer is unique. This energy criterion still permits overshoot between data points. It does not enforce monotonicity.",
   "Рівність енергій можлива лише за v″ = 0. Тоді v лінійна й має щонайменше два нулі, отже, тотожно нульова. Мінімізатор єдиний. Водночас критерій енергії допускає вихід за діапазон сусідніх значень і не гарантує монотонності."
  ]
 ],
 [
  [
   "How should measurements of unequal precision be fitted?",
   "Як врахувати різну точність вимірювань?"
  ],
  [
   "Suppose independent observations have mean-zero errors with known positive variances σᵢ². Dividing each residual by its standard deviation puts the discrepancies on a common scale. Let W be diagonal with entries 1/σᵢ². The squared norm of the scaled residual is a weighted quadratic.",
   "Нехай незалежні вимірювання мають похибки з нульовим середнім і відомими додатними дисперсіями σᵢ². Поділивши кожну нев’язку на її стандартне відхилення, отримаємо порівнювані величини. Нехай W — діагональна матриця з елементами 1/σᵢ². Квадрат норми масштабованої нев’язки є зваженою квадратичною формою."
  ],
  "Q(c)=(Ac-y)^\\top W(Ac-y)",
  [
   "Replace c by c + tv and expand in t. At a minimum the linear coefficient must vanish for every direction v. The quadratic coefficient is positive for every nonzero v when the columns of A are independent. This proves uniqueness and gives the weighted normal equations.",
   "Замінимо c на c + tv і розкриємо дужки за степенями t. У мінімумі лінійний коефіцієнт дорівнює нулю для кожного напряму v. Якщо стовпці A незалежні, квадратичний коефіцієнт додатний для кожного ненульового v. Це доводить єдиність і дає зважені нормальні рівняння."
  ],
  "A^\\top WA c=A^\\top Wy",
  [
   "Fit a constant to readings 10 and 14 with standard deviations 1 and 2. The weights are 1 and 1/4, so the estimate is (10 + 3.5)/1.25 = 10.8. For computation, scale the rows and use QR to avoid squaring the condition number.",
   "Наблизимо сталою вимірювання 10 і 14 зі стандартними відхиленнями 1 та 2. Ваги дорівнюють 1 і 1/4, тому оцінка становить (10 + 3,5)/1,25 = 10,8. Для обчислень масштабуйте рядки та застосовуйте QR, щоб уникнути піднесення числа обумовленості до квадрата."
  ]
 ],
 [
  [
   "How can two grids give a better derivative?",
   "Як дві сітки дають точнішу похідну?"
  ],
  [
   "Let D(h) be the centered first difference. If f has five continuous derivatives near x, the symmetric Taylor expansion has a leading error proportional to h². Evaluate it again at half the step. The same unknown coefficient now multiplies one quarter of h².",
   "Позначимо центральну різницю для першої похідної через D(h). Якщо f має п’ять неперервних похідних поблизу x, у симетричному розкладі Тейлора головна похибка пропорційна h². Обчислимо різницю з половинним кроком. Тепер той самий невідомий коефіцієнт множиться на чверть h²."
  ],
  "D(h)=f'(x)+Ch^2+O(h^4)",
  [
   "Multiply the fine-grid expression by four and subtract the coarse-grid expression. The second-order terms cancel and three copies of the derivative remain. Divide by three. This is Richardson extrapolation. It raises the truncation order without evaluating any higher derivative.",
   "Помножимо вираз на дрібнішій сітці на чотири та віднімемо вираз на грубішій. Члени другого порядку скоротяться, а похідна залишиться з коефіцієнтом три. Поділимо на три. Так працює екстраполяція Річардсона. Вона підвищує порядок апроксимації без обчислення вищих похідних."
  ],
  "\\frac{4D(h/2)-D(h)}{3}=f'(x)+O(h^4)",
  [
   "For f(x) = x³ at x = 1, the steps 0.2 and 0.1 give 3.04 and 3.01. The extrapolated result is exactly 3 in real arithmetic. If the data contain noise, the smaller step amplifies it and the cancellation argument no longer describes the total error.",
   "Для f(x) = x³ у точці x = 1 кроки 0,2 та 0,1 дають 3,04 і 3,01. У точній арифметиці після екстраполяції отримуємо рівно 3. Якщо дані зашумлені, менший крок підсилює шум і міркування про скорочення вже не описує повної похибки."
  ]
 ],
 [
  [
   "Why does combining trapezoid rules give Simpson’s rule?",
   "Чому комбінація двох формул трапецій дає формулу Сімпсона?"
  ],
  [
   "Split a uniform grid of spacing h into pairs of intervals. On a single pair let f₀, f₁, f₂ denote the endpoint and midpoint samples in order. Compare the two narrow trapezoids with one wide trapezoid covering the same pair.",
   "Розіб’ємо рівномірну сітку з кроком h на пари інтервалів. На одній парі позначимо послідовні значення на кінцях і в середині через f₀, f₁, f₂. Порівняємо дві вузькі трапеції з однією широкою на тій самій парі."
  ],
  "T_h=\\frac{h}{2}(f_0+2f_1+f_2),\\quad T_{2h}=h(f_0+f_2)",
  [
   "Multiply the first expression by four, subtract the second and divide by three. The endpoint coefficients become h/3 and the midpoint coefficient becomes 4h/3. When panels are added, shared endpoints receive weight two. The cancellation also removes a leading global error proportional to h² for smooth functions.",
   "Помножимо перший вираз на чотири, віднімемо другий і поділимо на три. Коефіцієнти при крайніх значеннях стануть h/3, а при середньому — 4h/3. Після додавання сусідніх панелей спільні вузли дістають вагу два. Для гладких функцій одночасно скорочується головний член глобальної похибки, пропорційний h²."
  ],
  "S_h=\\frac{4T_h-T_{2h}}{3}",
  [
   "On [0, 1] with f(x) = x², one trapezoid gives 1/2 and two give 3/8. Their combination is 1/3. When refining, reuse all old endpoint values. Only the new midpoints require fresh function evaluations.",
   "На [0, 1] для f(x) = x² одна трапеція дає 1/2, а дві — 3/8. Комбінація дорівнює 1/3. Під час згущення сітки зберігайте вже обчислені значення у вузлах. Додатково треба обчислити функцію лише в нових серединах."
  ]
 ],
 [
  [
   "Why divide the adaptive estimate by fifteen?",
   "Чому в адаптивній оцінці ділимо на п’ятнадцять?"
  ],
  [
   "On one interval compare a Simpson estimate S₁ with the sum S₂ of two Simpson estimates on its halves. For a sufficiently smooth integrand the leading local error scales as the fifth power of the interval length. Two halves therefore contribute a factor 2/2⁵ = 1/16.",
   "На одному відрізку порівняємо оцінку Сімпсона S₁ із сумою S₂ двох оцінок на його половинах. Для достатньо гладкої підінтегральної функції головна локальна похибка пропорційна п’ятому степеню довжини відрізка. Дві половини разом дають множник 2/2⁵ = 1/16."
  ],
  "I-S_2\\approx\\frac{I-S_1}{16}",
  [
   "Set the fine error equal to E. Then the coarse error is about 16E, and their difference S₂ − S₁ is about 15E. Solve for E to obtain a signed correction. Compare its absolute value to the local tolerance, splitting that tolerance between children when refining.",
   "Позначимо похибку на дрібнішій сітці через E. На грубішій вона приблизно дорівнює 16E, а різниця S₂ − S₁ — приблизно 15E. Виразимо E та дістанемо поправку зі знаком. Її модуль порівнюємо з локальним допуском, який під час поділу розподіляємо між половинами."
  ],
  "I\\approx S_2+\\frac{S_2-S_1}{15}",
  [
   "For x⁴ on [0, 1] the estimates are 5/24 and 77/384. The correction is −1/1920 and yields exactly 1/5. A narrow peak missed by every sample can make both estimates agree falsely. Split at known singularities or sharp features first.",
   "Для x⁴ на [0, 1] оцінки дорівнюють 5/24 та 77/384. Поправка −1/1920 дає точно 1/5. Якщо ж усі вузли оминули вузький пік, збіг оцінок може бути оманливим. Спочатку розділіть відрізок у відомих особливих точках і місцях різких змін."
  ]
 ],
 [
  [
   "Why is a stable step sometimes impractically small?",
   "Чому стійкий крок іноді надто малий?"
  ],
  [
   "Consider two independent decay modes with rates 1 and 1,000. After a short transient the fast component is negligible in the exact solution. In forward Euler each mode still multiplies numerical perturbations by a factor that depends on its rate λ > 0.",
   "Розглянемо дві незалежні складові, що згасають зі швидкостями 1 і 1 000. Після короткого перехідного процесу швидка складова точного розв’язку майже зникає. Проте в явному методі Ейлера кожна складова й далі множить числові збурення на коефіцієнт, який залежить від її швидкості λ > 0."
  ],
  "y'=-\\lambda y,\\quad y_{n+1}=(1-h\\lambda)y_n",
  [
   "Strict decay requires the magnitude of the factor to be below one, hence h < 2/λ. The fastest mode restricts both components. In backward Euler the derivative is evaluated at the new point. Moving the unknown term to the left produces a multiplier between zero and one for every positive h.",
   "Для строгого згасання модуль множника має бути меншим за одиницю, звідки h < 2/λ. Найшвидша складова обмежує крок для обох. У неявному методі Ейлера похідну обчислюємо в новій точці. Перенесення невідомого члена ліворуч дає множник між нулем та одиницею для будь-якого додатного h."
  ],
  "y_{n+1}=\\frac{y_n}{1+h\\lambda}",
  [
   "At h = 0.01 the fast mode has explicit multiplier −9 and implicit multiplier 1/11. The need to resolve a rapidly decaying mode just to prevent growth is a sign of stiffness. An implicit method removes this stability restriction, but accuracy still needs checking.",
   "За h = 0,01 швидка складова має явний множник −9 та неявний 1/11. Потреба розрізняти швидке згасання лише для запобігання числовому зростанню є ознакою жорсткості. Неявний метод знімає це обмеження стійкості, проте точність усе одно треба перевіряти."
  ]
 ],
 [
  [
   "What does fourth order imply for oscillations?",
   "Що означає четвертий порядок для коливань?"
  ],
  [
   "Apply classical RK4 to y′ = λy and write z = hλ. Substitution into the four stages gives a polynomial multiplier. Its terms match the exponential through degree four. This agreement describes a small-step approximation and does not ensure stability for arbitrary z.",
   "Застосуємо класичний RK4 до y′ = λy та позначимо z = hλ. Після підстановки в чотири стадії дістанемо поліноміальний множник. Його члени збігаються з розкладом експоненти до четвертого степеня включно. Така точність для малих кроків не гарантує стійкості за довільного z."
  ],
  "R(z)=1+z+\\frac{z^2}{2}+\\frac{z^3}{6}+\\frac{z^4}{24}",
  [
   "For an undamped oscillator put z = it with real t and imaginary unit i. The real part is 1 − t²/2 + t⁴/24 and the imaginary part is t − t³/6. Square them and add. All second- and fourth-degree terms cancel, leaving a test for artificial growth.",
   "Для незгасного осцилятора покладемо z = it із дійсним t та уявною одиницею i. Дійсна частина дорівнює 1 − t²/2 + t⁴/24, уявна — t − t³/6. Піднесемо кожну до квадрата й додамо. Члени другого та четвертого степенів скоротяться. Отримаємо умову для виявлення штучного зростання."
  ],
  "|R(it)|^2=1+\\frac{t^6(t^2-8)}{576}",
  [
   "The magnitude is at most one for |t| ≤ √8. At t = 2 the squared magnitude is 5/9, so the numerical orbit loses amplitude even though it is stable. At t = 3 the amplitude grows. Check the phase as well as the amplitude.",
   "Модуль не перевищує одиниці за |t| ≤ √8. При t = 2 квадрат модуля становить 5/9, тож чисельна орбіта втрачає амплітуду, хоча є стійкою. При t = 3 амплітуда зростає. Перевіряйте також фазу коливань."
  ]
 ],
 [
  [
   "How does the order of updates affect an orbit?",
   "Як порядок оновлення змінних впливає на орбіту?"
  ],
  [
   "Use the harmonic oscillator q′ = p, p′ = −q as a model of periodic motion. Forward Euler uses both old values. Expanding the sum of the two new squares cancels the mixed terms and multiplies the energy by 1 + h² on every step.",
   "Візьмемо гармонічний осцилятор q′ = p, p′ = −q як модель періодичного руху. Явний метод Ейлера використовує обидва старі значення. Після розкриття суми квадратів нових значень змішані члени скорочуються, а енергія на кожному кроці множиться на 1 + h²."
  ],
  "E_n=\\frac{q_n^2+p_n^2}{2},\\quad E_{n+1}=(1+h^2)E_n",
  [
   "Instead update momentum first, then use that new momentum for position. The resulting map has matrix rows (1 − h², h) and (−h, 1) in the order (q, p). Its determinant is one. Direct substitution shows that q² + p² − hqp is exactly preserved in real arithmetic.",
   "Оновимо спершу імпульс, а для координати використаємо вже новий імпульс. У порядку (q, p) матриця перетворення має рядки (1 − h², h) та (−h, 1). Її визначник дорівнює одиниці. Пряма підстановка показує, що в точній арифметиці величина q² + p² − hqp зберігається."
  ],
  "p_{n+1}=p_n-hq_n,\\quad q_{n+1}=q_n+hp_{n+1}",
  [
   "For 0 < h < 2 this modified energy is positive definite because 2|qp| ≤ q² + p². Its level sets are bounded ellipses for positive energy. At h = 0.1 ordinary Euler increases energy by a factor of about 2.70 in 100 steps. The modified scheme can still accumulate phase error.",
   "За 0 < h < 2 модифікована енергія додатно визначена, бо 2|qp| ≤ q² + p². Її лінії додатного рівня — обмежені еліпси. За h = 0,1 звичайний метод Ейлера за 100 кроків збільшує енергію приблизно у 2,70 раза. Модифікована схема все одно може накопичувати фазову похибку."
  ]
 ],
 [
  [
   "How sensitive is the endpoint to the initial slope?",
   "Наскільки кінцева точка чутлива до початкового нахилу?"
  ],
  [
   "Consider y″ = f(x, y, y′), with y(a) fixed and y′(a) = s. Assume f is continuously differentiable and the solution exists throughout [a, b] for nearby slopes. To solve y(b) = B by Newton’s method, we need the derivative of the endpoint discrepancy F(s) = y(b) − B.",
   "Розглянемо y″ = f(x, y, y′) із фіксованим y(a) та y′(a) = s. Нехай f неперервно диференційовна, а розв’язок існує на [a, b] для всіх близьких нахилів. Щоб виконати умову y(b) = B методом Ньютона, потрібна похідна кінцевої нев’язки F(s) = y(b) − B."
  ],
  "z=\\frac{\\partial y}{\\partial s},\\quad F'(s)=z(b)",
  [
   "Differentiate the differential equation with respect to s and apply the chain rule. The initial height is fixed, so z(a) = 0. The derivative of the initial slope with respect to itself is one, so z′(a) = 1. Integrate both initial value problems together, evaluating the partial derivatives along the current trajectory.",
   "Продиференціюємо диференціальне рівняння за s і застосуємо правило ланцюга. Початкову висоту зафіксовано, тому z(a) = 0. Похідна початкового нахилу за самим собою дорівнює одиниці, звідки z′(a) = 1. Інтегруємо обидві задачі Коші разом, обчислюючи частинні похідні вздовж поточної траєкторії."
  ],
  "z''=f_y z+f_{y'}z'",
  [
   "For y″ = −y on [0, π] with y(0) = 0, the solution is s sin x. Every slope gives the same endpoint zero. Here z(π) = 0, so no Newton correction exists. A zero target admits infinitely many slopes, while any other target is impossible.",
   "Для y″ = −y на [0, π] з y(0) = 0 розв’язок дорівнює s sin x. За будь-якого нахилу маємо y(π) = 0. Оскільки z(π) = 0, поправка Ньютона не визначена. Для нульового цільового значення існує безліч нахилів, а для ненульового розв’язку немає."
  ]
 ],
 [
  [
   "What quantity does the grid solution minimize?",
   "Яку величину мінімізує сітковий розв’язок?"
  ],
  [
   "Fix the values on the entire boundary of a connected rectangular grid. Give each horizontal or vertical edge a cost equal to half the squared difference of its endpoint values. Sum over the edge set H, counting each edge once.",
   "Зафіксуємо значення на всій межі зв’язної прямокутної сітки. Кожному горизонтальному чи вертикальному ребру припишемо половину квадрата різниці значень на кінцях. Підсумуємо за множиною ребер H, рахуючи кожне один раз."
  ],
  "E(u)=\\frac{1}{2}\\sum_{(i,j)\\in H}(u_i-u_j)^2",
  [
   "An interior value appears in four edge terms. Differentiate with respect to it. Setting the derivative to zero gives the average over the four neighbors N(i). Any nonzero perturbation vanishing on the boundary has a positive sum of squared differences, because a zero sum would force one constant on the whole grid. The minimizer is unique.",
   "Значення у внутрішньому вузлі входить у чотири доданки. Продиференціюємо за ним і прирівняємо похідну до нуля. Отримаємо середнє чотирьох сусідів із множини N(i). Для ненульового збурення, яке зникає на межі, сума квадратів різниць додатна. Інакше збурення було б сталим на всій сітці й дорівнювало б нулю. Отже, мінімізатор єдиний."
  ],
  "\\frac{\\partial E}{\\partial u_i}=4u_i-\\sum_{j\\in N(i)}u_j",
  [
   "If the neighboring temperatures are 0, 20, 40 and 100, the best local update is 40. Replacing one value by this average cannot increase the energy. With only insulated boundaries an additive constant remains undetermined, so uniqueness needs an extra condition.",
   "Якщо температури сусідів дорівнюють 0, 20, 40 і 100, найкраще локальне значення — 40. Заміна одного значення таким середнім не збільшує енергію. Якщо всі межі теплоізольовані, довільна додаткова стала не визначається, тому для єдиності потрібна додаткова умова."
  ]
 ],
 [
  [
   "Why can stable time steps leave visible ripples?",
   "Чому за стійкого кроку можуть залишатися коливання?"
  ],
  [
   "For heat diffusion on a uniform grid let r = αΔt/h². Applying the centered second difference to a discrete sine mode multiplies the mode by −4 sin²(θ/2) before division by h². Put z = 4r sin²(θ/2). A large z corresponds to a rapidly decaying mode.",
   "Для дифузії на рівномірній сітці покладемо r = αΔt/h². Центральна друга різниця до ділення на h² множить дискретну синусоїду на −4 sin²(θ/2). Позначимо z = 4r sin²(θ/2). Великому z відповідає мода, яка швидко згасає."
  ],
  "G_{CN}=\\frac{1-z/2}{1+z/2},\\quad G_{BE}=\\frac{1}{1+z}",
  [
   "Both factors have magnitude at most one for z ≥ 0. Divide the numerator and denominator of the Crank–Nicolson factor by z. For large z the ratio approaches −1, while backward Euler approaches zero. A negative multiplier alternates the sign of a mode between successive times.",
   "Для z ≥ 0 обидва множники за модулем не перевищують одиниці. Поділимо чисельник і знаменник множника Кранка–Ніколсон на z. Для великих z частка прямує до −1, а множник неявного Ейлера — до нуля. Від’ємний множник змінює знак моди на кожному кроці."
  ],
  "z=18\\quad\\Rightarrow\\quad G_{CN}=-0.8,\\quad G_{BE}=\\frac{1}{19}",
  [
   "With discontinuous initial data one can damp fast modes by starting with two backward Euler half-steps. At z = 18 their combined multiplier is 1/100. Continue with Crank–Nicolson and compare with a refined time grid to check temporal accuracy.",
   "Для розривних початкових даних можна пригасити швидкі моди двома півкроками неявного Ейлера. За z = 18 їхній спільний множник дорівнює 1/100. Далі застосовуйте схему Кранка–Ніколсон і порівняйте результат із дрібнішою часовою сіткою для перевірки точності."
  ]
 ],
 [
  [
   "How can QR measure a least-squares residual?",
   "Як за допомогою QR виміряти нев’язку?"
  ],
  [
   "Let A have m rows and n independent columns, with m ≥ n. Complete the thin orthogonal factor Q₁ to a square orthogonal matrix Q = [Q₁, Q₂]. The columns of Q₂ span the orthogonal complement of the column space of A.",
   "Нехай матриця A має m рядків і n незалежних стовпців, причому m ≥ n. Доповнимо скорочений ортогональний множник Q₁ до квадратної ортогональної матриці Q = [Q₁, Q₂]. Стовпці Q₂ утворюють базис ортогонального доповнення до простору стовпців A."
  ],
  "A=Q_1 R,\\quad c=Q_1^\\top b,\\quad d=Q_2^\\top b",
  [
   "Multiply the residual by the transpose of Q. The Euclidean norm is preserved. Its first n coordinates become Rx − c and its remaining coordinates become −d. The second block is independent of x. Since R is nonsingular, a triangular solve eliminates the first block completely.",
   "Помножимо нев’язку на транспоновану матрицю Q. Евклідова норма збережеться. Перші n координат стануть Rx − c, решта дорівнюватимуть −d. Другий блок не залежить від x. Оскільки R невироджена, розв’язання трикутної системи повністю зануляє перший блок."
  ],
  "\\lVert Ax-b\\rVert_2^2=\\lVert Rx-c\\rVert_2^2+\\lVert d\\rVert_2^2",
  [
   "For a single column (1, 1) and data (1, 3) the fitted constant is 2 and the residual norm is √2. In a Householder implementation apply the reflectors directly to b. The trailing coordinates give the minimum residual norm without forming Q₂.",
   "Для одного стовпця (1, 1) та даних (1, 3) оптимальна стала дорівнює 2, а норма нев’язки — √2. У реалізації через відбиття Хаусхолдера застосовуйте їх безпосередньо до b. Останні координати дають мінімальну норму нев’язки без явної побудови Q₂."
  ]
 ],
 [
  [
   "How much information does a truncated SVD retain?",
   "Як оцінити втрати від усічення SVD?"
  ],
  [
   "Consider the singular value expansion of a real matrix of rank r. Distinct rank-one terms are orthogonal under the Frobenius inner product because their left and right singular vectors form orthonormal families. The squared norm of each weighted term equals its squared singular value.",
   "Розглянемо сингулярний розклад дійсної матриці рангу r. Різні доданки рангу один ортогональні відносно скалярного добутку Фробеніуса, бо ліві та праві сингулярні вектори утворюють ортонормовані системи. Квадрат норми кожного зваженого доданка дорівнює квадрату його сингулярного числа."
  ],
  "\\lVert A-A_k\\rVert_F^2=\\sum_{j=k+1}^r\\sigma_j^2",
  [
   "Apply the Pythagorean theorem to the discarded terms. To obtain relative error at most ε for a nonzero matrix, square the target inequality and divide by the total squared norm. The retained fraction must satisfy the following condition.",
   "Застосуємо теорему Піфагора до відкинутих доданків. Щоб відносна похибка для ненульової матриці не перевищувала ε, піднесемо бажану нерівність до квадрата та поділимо на повний квадрат норми. Збережена частка повинна задовольняти наведену нижче умову."
  ],
  "\\frac{\\sum_{j=1}^k\\sigma_j^2}{\\sum_{j=1}^r\\sigma_j^2}\\ge 1-\\varepsilon^2",
  [
   "For singular values 4, 3, 1, retaining two gives 25/26 of the squared norm, about 96.15%. The relative error is still 1/√26, about 19.61%. To require 5% relative error you must retain at least 99.75% of the squared norm.",
   "Для сингулярних чисел 4, 3, 1 збереження двох дає 25/26 квадрата норми, тобто близько 96,15%. Відносна похибка все ще дорівнює 1/√26, приблизно 19,61%. Для відносної похибки до 5% треба зберегти щонайменше 99,75% квадрата норми."
  ]
 ],
 [
  [
   "Why can conjugate gradients finish in very few steps?",
   "Чому спряжені градієнти іноді збігаються за кілька кроків?"
  ],
  [
   "Let A be symmetric positive definite and let r₀ = b − Ax₀. After k steps the conjugate gradient method minimizes the error in the A-norm over the starting point plus the Krylov space generated by r₀, Ar₀ and successive powers up to degree k−1.",
   "Нехай A симетрична й додатно визначена, а r₀ = b − Ax₀. Після k кроків метод спряжених градієнтів мінімізує похибку в A-нормі серед наближень, отриманих додаванням до початкової точки вектора з простору Крилова, породженого r₀, Ar₀ і наступними степенями до k−1."
  ],
  "x_k=x_0+q_{k-1}(A)r_0",
  [
   "If e₀ is the exact solution minus x₀, then r₀ = Ae₀. Thus a candidate error is p(A)e₀ with p(t) = 1 − tq(t). Suppose A has only d distinct eigenvalues. The polynomial below equals one at zero and vanishes at every eigenvalue. In an eigenbasis it annihilates every component of the initial error.",
   "Якщо e₀ — різниця між точним розв’язком і x₀, то r₀ = Ae₀. Отже, можлива похибка має вигляд p(A)e₀, де p(t) = 1 − tq(t). Нехай A має лише d різних власних значень. Наведений поліном дорівнює одиниці в нулі та зникає в кожному власному значенні. У власному базисі він зануляє кожну компоненту початкової похибки."
  ],
  "p(t)=\\prod_{j=1}^{d}\\left(1-\\frac{t}{\\lambda_j}\\right)",
  [
   "Since 1 − p(t) is divisible by t, this zero error is attainable in d steps. A thousand-dimensional diagonal matrix with diagonal entries only 1 and 7 needs at most two iterations in exact arithmetic. Rounding can destroy conjugacy, so monitor the true residual.",
   "Оскільки 1 − p(t) ділиться на t, нульової похибки можна досягти за d кроків. Для діагональної матриці розміру 1 000, у якої на діагоналі лише 1 та 7, у точній арифметиці вистачить двох ітерацій. Округлення може порушити спряженість, тож перевіряйте справжню нев’язку."
  ]
 ],
 [
  [
   "How many function evaluations should you budget?",
   "Скільки обчислень функції потрібно запланувати?"
  ],
  [
   "Assume a strictly unimodal function and reliable comparisons. Each golden-section update retains a fraction τ of the preceding interval, with τ about 0.618. Induction gives the remaining length after k reductions. The midpoint is at most half that length from the minimizer.",
   "Припустімо, що функція строго унімодальна, а порівняння надійні. Кожне оновлення в методі золотого перерізу зберігає частку τ попереднього відрізка, де τ приблизно дорівнює 0,618. За індукцією знайдемо довжину після k скорочень. Відстань від середини до мінімізатора не перевищує половини цієї довжини."
  ],
  "L_k=\\tau^k L_0,\\quad |m_k-x_\\ast|\\le\\frac{L_k}{2}",
  [
   "Require the right-hand side to be at most ε. Taking logarithms and dividing by the negative logarithm of τ reverses the inequality. For a tolerance below half the initial length, round the bound on k upward to the nearest integer.",
   "Вимагаємо, щоб права частина не перевищувала ε. Логарифмуємо та ділимо на від’ємний логарифм τ, через що напрям нерівності змінюється. Якщо допуск менший за половину початкової довжини, округлюємо нижню межу для k до більшого цілого."
  ],
  "k\\ge\\frac{\\ln(2\\varepsilon/L_0)}{\\ln\\tau}",
  [
   "On [0, 1], tolerance 0.001 requires 13 reductions. Two initial evaluations and 12 updates reusing one point cost 14 evaluations if we stop as soon as the last bracket is formed. Noisy comparisons can discard the true minimum, invalidating this guarantee.",
   "На [0, 1] для допуску 0,001 потрібні 13 скорочень. Два початкові обчислення й 12 оновлень із повторним використанням точки дають 14 обчислень, якщо зупинитися одразу після побудови останнього відрізка. Шум у порівняннях може призвести до втрати справжнього мінімуму."
  ]
 ],
 [
  [
   "How much decrease does one gradient step guarantee?",
   "Яке зменшення гарантує один градієнтний крок?"
  ],
  [
   "Assume the gradient of f is Lipschitz with positive constant L along the whole step. Integrate the directional derivative on the segment from x to x + s. After subtracting the linear term, the remaining integrand is bounded by Lt times the squared length of s at fraction t of the step.",
   "Нехай градієнт f задовольняє умову Ліпшиця з додатною сталою L уздовж усього кроку. Проінтегруємо похідну за напрямом на відрізку від x до x + s. Після віднімання лінійного члена підінтегральний вираз у точці з параметром t обмежений добутком Lt на квадрат довжини s."
  ],
  "f(x+s)\\le f(x)+\\nabla f(x)^\\top s+\\frac{L}{2}\\lVert s\\rVert^2",
  [
   "Integration of t over the unit interval explains the factor one half. Substitute s = −ηg, with g the gradient at x. For nonzero g the guaranteed decrease is a concave quadratic in the step size. It is largest at η = 1/L.",
   "Множник одна друга виникає після інтегрування t на одиничному відрізку. Підставимо s = −ηg, де g — градієнт у x. За ненульового g гарантоване зменшення є увігнутим квадратним тричленом від довжини кроку. Його максимум досягається за η = 1/L."
  ],
  "f(x)-f(x-\\eta g)\\ge\\eta(1-L\\eta/2)\\lVert g\\rVert^2",
  [
   "For L = 4 and gradient norm 3, choosing η = 1/4 guarantees a drop of at least 9/8. At η = 1/2 this guarantee becomes zero. A small gradient can also occur at a saddle point, so descent alone cannot certify a minimum without additional assumptions.",
   "За L = 4 та норми градієнта 3 вибір η = 1/4 гарантує спад щонайменше на 9/8. За η = 1/2 гарантована межа стає нульовою. Малий градієнт можливий і в сідловій точці, тому без додаткових припущень самого спадання недостатньо для підтвердження мінімуму."
  ]
 ],
 [
  [
   "How can a known integral reduce sampling noise?",
   "Як відомий інтеграл допомагає зменшити випадкову похибку?"
  ],
  [
   "Let U be uniform on [0, 1]. We want the mean of Y = f(U) and know the mean μ of a correlated variable X = g(U). Assume finite variances and positive variance of X. Subtract a centered control variable with a fixed coefficient c. Its expectation is zero, so the target mean is unchanged.",
   "Нехай U рівномірно розподілена на [0, 1]. Шукаємо середнє Y = f(U) і знаємо середнє μ корельованої величини X = g(U). Припустімо, що дисперсії скінченні, а дисперсія X додатна. Віднімемо центровану контрольну змінну зі сталим коефіцієнтом c. Її сподівання нульове, тому шукане середнє не зміниться."
  ],
  "Z=Y-c(X-\\mu),\\quad \\mathrm{E}[Z]=\\mathrm{E}[Y]",
  [
   "The variance of Z is the variance of Y plus c² times the variance of X minus twice c times their covariance. Differentiate this quadratic in c. At its minimum the variance is multiplied by 1 − ρ², where ρ is the correlation for nonconstant Y.",
   "Дисперсія Z дорівнює дисперсії Y плюс c², помножене на дисперсію X, мінус подвоєний добуток c на коваріацію X та Y. Продиференціюємо цей тричлен за c. У мінімумі дисперсія становить частку 1 − ρ² від початкової, де ρ — кореляція для несталої Y."
  ],
  "c_\\ast=\\frac{\\mathrm{Cov}(X,Y)}{\\mathrm{Var}(X)}",
  [
   "Take Y = U² and X = U. Both the covariance and the variance of X equal 1/12, so choose c = 1. The variance drops from 4/45 to 1/180, a factor of 16. With independent draws the standard error is four times smaller at the same sample size.",
   "Візьмемо Y = U² та X = U. Коваріація і дисперсія X дорівнюють 1/12, тому c = 1. Дисперсія зменшується з 4/45 до 1/180, тобто в 16 разів. Для незалежних спостережень стандартна похибка за того самого обсягу вибірки стає вчетверо меншою."
  ]
 ]
];
function advancedTheory(i,print=false){
 const [title,setup,a,arg,b,example]=moreTheory[i];
 const body=`<div class="depth-body">
  <p>${prose(esc(setup[lang]))}</p>${mathBlock(a)}
  <h4>${L('Derivation','Виведення')}</h4><p>${prose(esc(arg[lang]))}</p>${mathBlock(b)}
  <div class="depth-case"><h4>${L('Example and interpretation','Приклад та інтерпретація')}</h4><p>${prose(esc(example[lang]))}</p></div>
 </div>`;
 if(print)return `<div class="deeper"><h3>${esc(title[lang])}</h3>${body}</div>`;
 return `<details class="deeper" id="further" open><summary><span><span class="depth-label">${L('Further theory','Поглиблена теорія')}</span>${esc(title[lang])}</span>${nmGlyph('angle')}</summary>${body}</details>`
}

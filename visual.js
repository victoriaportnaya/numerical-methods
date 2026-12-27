const theory14=[
 [
  [
   "Why an extra bit may leave the error unchanged",
   "Чому додатковий біт не завжди зменшує похибку"
  ],
  [
   "The lower scale magnifies the grid interval containing x. The blue dot is the input. The amber segment measures the distance to the nearest grid value.",
   "Нижня шкала збільшує інтервал сітки з числом x. Блакитна точка позначає вхідне число, жовтий відрізок — відстань до найближчого вузла."
  ],
  [
   "In [1,2) the leading binary digit is fixed. With p significant bits, the other p − 1 digits give a uniform spacing h = 2¹⁻ᵖ. Let a be the nearest grid value on the left and write x = a + θh with 0 ≤ θ < 1. The distances to the two candidates are θh and (1 − θ)h.",
   "На [1,2) перша двійкова цифра фіксована. За p значущих бітів решта p − 1 цифр задає сталий крок h = 2¹⁻ᵖ. Позначимо найближчий вузол зліва через a і запишемо x = a + θh, де 0 ≤ θ < 1. Відстані до двох кандидатів становлять θh і (1 − θ)h."
  ],
  "|\\mathrm{fl}(x)-x|=h\\min(\\theta,1-\\theta)\\le\\frac{h}{2}",
  [
   "Insert the midpoints. Every old grid point still exists, so nearest rounding cannot get worse. The midpoint wins only when 1/4 < θ < 3/4. Outside this region the old candidate is still as close or closer. Equality at either threshold is a tie in the refined grid.",
   "Додамо середини проміжків. Усі попередні вузли зберігаються, тому округлення до найближчого не може стати гіршим. Середина виграє лише за 1/4 < θ < 3/4. Поза цією областю старий вузол так само близький або ближчий. На порогах обидві відстані однакові."
  ],
  [
   "For x = 1.3, compare p = 3, 4 and 5. At which step does the rounded result first change?",
   "Для x = 1,3 порівняйте p = 3, 4 і 5. Коли вперше зміниться результат?"
  ],
  [
   "At p = 3 and 4 the nearest point is 1.25, at distance 0.05. At p = 5 the new candidate 1.3125 is only 0.0125 away. The worst-case bound halves each time even when the actual error stays fixed.",
   "За p = 3 і 4 найближчим є 1,25 на відстані 0,05. За p = 5 новий кандидат 1,3125 віддалений лише на 0,0125. Верхня межа похибки щоразу ділиться навпіл, навіть коли сама похибка не змінюється."
  ]
 ],
 [
  [
   "Conditioning the difference versus computing it",
   "Обумовленість різниці та її обчислення"
  ],
  [
   "Follow the ratio as h falls. When the direct result is zero, the rationalized expression still resolves a positive answer.",
   "Стежте за відношенням зі зменшенням h. Коли прямий результат нульовий, раціоналізований вираз усе ще дає додатну відповідь."
  ],
  [
   "For h > 0 let g(h) = √(1 + h) − 1. A small relative change ε in h changes the output by approximately εhg′(h). Divide by g(h) to get the relative condition number. Since g′(h) = 1/(2√(1 + h)), rationalizing g gives the identity below.",
   "Для h > 0 нехай g(h) = √(1 + h) − 1. Мала відносна зміна ε аргументу змінює результат приблизно на εhg′(h). Поділимо на g(h), щоб отримати відносне число обумовленості. Оскільки g′(h) = 1/(2√(1 + h)), раціоналізація дає тотожність."
  ],
  "\\kappa(h)=\\frac{h g'(h)}{g(h)}=\\frac{1}{2}+\\frac{1}{2\\sqrt{1+h}}",
  [
   "The condition number tends to one as h approaches zero. The direct algorithm first approximates a quantity near one with absolute error of order u. Subtracting one exposes this error in a result of size h/2. Its relative size can therefore be of order u/h.",
   "Коли h прямує до нуля, число обумовленості прямує до одиниці. Прямий алгоритм спочатку наближує число поблизу одиниці з абсолютною похибкою порядку u. Віднімання одиниці виявляє цю похибку в результаті порядку h/2. Тому відносна похибка може мати порядок u/h."
  ],
  [
   "If 1 + h rounds to 1, what ratio should the plot report for a positive normal h?",
   "Якщо 1 + h округлюється до 1, яке відношення покаже графік для додатного нормального h?"
  ],
  [
   "The direct answer is 0. The stable answer is h/(1 + 1) = h/2, giving ratio 0 and relative discrepancy 1. The input retained enough information until the addition.",
   "Пряма відповідь дорівнює 0. Стійка відповідь h/(1 + 1) = h/2, отже відношення дорівнює 0, а відносна розбіжність дорівнює 1. До додавання вхідні дані ще зберігали потрібну інформацію."
  ]
 ],
 [
  [
   "Reading the slope at a fixed point",
   "Нахил у нерухомій точці"
  ],
  [
   "Compare successive peaks as r passes 3. Alternation can mean convergence or a persistent cycle. The distance between peaks distinguishes them.",
   "Порівняйте сусідні піки, коли r проходить через 3. Чергування може супроводжувати збіжність або стійкий цикл. Їх розрізняє відстань між піками."
  ],
  [
   "For g(x) = rx(1 − x), r > 1, the nonzero fixed point is s = 1 − 1/r. Put xₙ = s + eₙ and expand the quadratic. The constant term cancels since g(s) = s. No remainder is omitted.",
   "Для g(x) = rx(1 − x), r > 1, ненульова нерухома точка s = 1 − 1/r. Покладемо xₙ = s + eₙ і розкриємо квадрат. Сталий доданок скорочується, бо g(s) = s. Залишкового члена немає."
  ],
  "e_{n+1}=(2-r)e_n-r e_n^2",
  [
   "When 1 < r < 3 choose δ > 0 with |2 − r| + rδ < 1. Every error smaller than δ then contracts and stays inside the same neighborhood. For 2 < r < 3 sufficiently small errors change sign as well. At r = 3 the linear test is inconclusive.",
   "За 1 < r < 3 виберемо δ > 0 так, щоб |2 − r| + rδ < 1. Кожна похибка за модулем менша за δ зменшується й залишається в цьому околі. За 2 < r < 3 достатньо малі похибки також змінюють знак. При r = 3 лінійний тест не дає відповіді."
  ],
  [
   "Which value of r gives quadratic local convergence?",
   "За якого r локальна збіжність квадратична?"
  ],
  [
   "Set 2 − r = 0. At r = 2 the new error is exactly −2eₙ². For example an error of 0.1 becomes −0.02 and then −0.0008.",
   "Розв’яжемо 2 − r = 0. При r = 2 нова похибка точно дорівнює −2eₙ². Наприклад, похибка 0,1 стає −0,02, а потім −0,0008."
  ]
 ],
 [
  [
   "How much information does a sign provide?",
   "Скільки інформації дає знак?"
  ],
  [
   "The green band shrinks on the main axes. The lower scale expands just that interval and marks √2, so you can still see the root at late iterations.",
   "Зелена смуга звужується на основному графіку. Нижня шкала розтягує саме цей відрізок і позначає √2, тому корінь видно навіть на пізніх ітераціях."
  ],
  [
   "Assume a continuous strictly increasing function with one root in [a,b]. An oracle answers only whether the root lies left or right of a test point. A query at t leaves a worst-case length max(t − a, b − t). The sum of these lengths is fixed, so their maximum is smallest when they are equal.",
   "Нехай неперервна строго зростаюча функція має корінь на [a,b]. Запит повідомляє лише те, ліворуч чи праворуч від пробної точки лежить корінь. Після запиту в t найгірша довжина становить max(t − a, b − t). Сума довжин стала, тому їхній максимум найменший, коли вони рівні."
  ],
  "\\min_{a\\le t\\le b}\\max(t-a,b-t)=\\frac{b-a}{2}",
  [
   "After n comparisons at most 2ⁿ intervals cover the original interval, so one still has length at least (b − a)/2ⁿ. Bisection attains this bound. The midpoint of the final bracket halves the worst possible position error once more. Exact hits may terminate early.",
   "Після n порівнянь початковий відрізок покривають щонайбільше 2ⁿ відрізків. Довжина хоча б одного з них не менша за (b − a)/2ⁿ. Бісекція досягає цієї межі. Середина останнього відрізка ще вдвічі зменшує найбільшу можливу похибку положення. Точне влучання дозволяє завершити раніше."
  ],
  [
   "Starting from [1,2], how many halvings guarantee midpoint error at most 0.001?",
   "Скільки поділів відрізка [1,2] гарантують похибку середини не більшу за 0,001?"
  ],
  [
   "Require 2⁻⁽ⁿ⁺¹⁾ ≤ 0.001. Eight halvings give 1/512, which is too large. Nine give 1/1024. The actual error may be smaller.",
   "Потрібно 2⁻⁽ⁿ⁺¹⁾ ≤ 0,001. Після восьми поділів маємо 1/512, це забагато. Після дев’яти — 1/1024. Фактична похибка може бути меншою."
  ]
 ],
 [
  [
   "Why the tangent almost doubles the digits",
   "Чому дотична майже подвоює кількість правильних цифр"
  ],
  [
   "The amber tangent meets the horizontal axis at the next iterate. Watch the residual once the two marked points become indistinguishable.",
   "Жовта дотична перетинає горизонтальну вісь у наступному наближенні. Коли позначені точки зливаються, стежте за нев’язкою."
  ],
  [
   "For f(x) = x² − 2 and x > 0, Newton replaces x by (x + 2/x)/2. Write α = √2. Subtract α, put everything over 2x and use α² = 2. The numerator becomes a perfect square.",
   "Для f(x) = x² − 2 та x > 0 метод Ньютона замінює x на (x + 2/x)/2. Позначимо α = √2. Віднімемо α, зведемо до знаменника 2x і використаємо α² = 2. Чисельник стане повним квадратом."
  ],
  "x_{n+1}-\\alpha=\\frac{(x_n-\\alpha)^2}{2x_n}",
  [
   "After one step every positive start lies at or above the root. For x ≥ α the next value is at most x, so the sequence decreases to a fixed point. The only positive fixed point is α. Dividing the new error by the old error squared gives a limiting constant 1/(2α).",
   "Після одного кроку з будь-якого додатного старту опиняємося на корені або вище. За x ≥ α наступне значення не перевищує x, тому послідовність спадає до нерухомої точки. Єдина додатна нерухома точка — α. Відношення нової похибки до квадрата попередньої прямує до 1/(2α)."
  ],
  [
   "Starting at x₀ = 2, can the second iterate already have error below 0.003?",
   "Чи може друга ітерація зі стартом x₀ = 2 уже мати похибку меншу за 0,003?"
  ],
  [
   "The first iterate is 1.5. Its error is below 0.09, so the next error is below 0.09²/3 = 0.0027. This bound uses the actual denominator of the second step.",
   "Перше наближення дорівнює 1,5. Його похибка менша за 0,09, тож наступна менша за 0,09²/3 = 0,0027. Тут використано справжній знаменник другого кроку."
  ]
 ],
 [
  [
   "A secant is a divided difference",
   "Січна як розділена різниця"
  ],
  [
   "Unlike a tangent, the line needs two previous samples. Compare its zero with the next point on the parabola.",
   "Для січної потрібні два попередні значення. Порівняйте її нуль із наступною точкою параболи."
  ],
  [
   "For x² − 2 the divided difference between distinct points a and b is (b² − a²)/(b − a) = a + b. Substituting into the secant update gives c = (ab + 2)/(a + b), provided a + b ≠ 0. Subtract α = √2 and factor the numerator.",
   "Для x² − 2 розділена різниця у різних точках a і b дорівнює (b² − a²)/(b − a) = a + b. Підставивши її в крок січних, отримаємо c = (ab + 2)/(a + b), якщо a + b ≠ 0. Віднімемо α = √2 й розкладемо чисельник на множники."
  ],
  "c-\\alpha=\\frac{(a-\\alpha)(b-\\alpha)}{a+b}",
  [
   "For positive iterates the sign of the new error is the product of the old signs. A pair straddling the root produces an underestimate. As a and b approach each other the simplified slope tends to 2b, avoiding subtraction of two almost equal function values.",
   "Для додатних ітерацій знак нової похибки є добутком попередніх знаків. Пара по різні боки кореня дає занижену оцінку. Коли a та b зближуються, спрощений нахил прямує до 2b без віднімання двох майже рівних значень функції."
  ],
  [
   "What happens at a = −1 and b = 1? Would another pair of distinct points always work?",
   "Що станеться за a = −1 та b = 1? Чи спрацює будь-яка інша пара різних точок?"
  ],
  [
   "Both heights equal −1. The secant is horizontal and has no zero. Any opposite pair a = −b has equal heights, so distinct abscissas alone are insufficient.",
   "Обидві висоти дорівнюють −1. Січна горизонтальна й не має нуля. Для кожної протилежної пари a = −b висоти рівні, тож різних абсцис недостатньо."
  ]
 ],
 [
  [
   "A large multiplier can be a choice",
   "Чому множник залежить від вибору рядка"
  ],
  [
   "The two lines are mirror images because swapping equations replaces a multiplier by its reciprocal. One vertical grid step represents a factor of ten when the labels differ by one.",
   "Прямі дзеркальні, бо обмін рівнянь замінює множник на обернений. Зміна позначки вертикальної осі на одиницю відповідає множенню на десять."
  ],
  [
   "Consider ax + y = 1 and x + y = 2 with a = 10⁻ᵏ. Without pivoting, subtract 1/a times the first equation from the second. The new coefficient of y is 1 − 1/a. Interchanging rows instead gives the equation below.",
   "Розглянемо ax + y = 1 та x + y = 2 з a = 10⁻ᵏ. Без перестановки віднімемо від другого рівняння перше, помножене на 1/a. Новий коефіцієнт при y дорівнює 1 − 1/a. Якщо перед цим обміняти рядки, дістанемо інше рівняння."
  ],
  "(1-a)y=1-2a,\\quad x=\\frac{1}{1-a}",
  [
   "The two reduced equations are exact multiples. In floating point the unpivoted version subtracts numbers near 10ᵏ to recover small corrections. In particular, if y rounds to 1, back substitution gives x = 0 from the original first row. The swapped first row gives x = 2 − y ≈ 1.",
   "Два зведені рівняння пропорційні. У машинній арифметиці без перестановки малі поправки губляться на тлі чисел порядку 10ᵏ. Зокрема, якщо y округлилося до 1, з першого початкового рядка маємо x = 0. Після обміну перший рядок дає x = 2 − y ≈ 1."
  ],
  [
   "If y has absolute error δ, what error reaches x in each order?",
   "Як абсолютна похибка δ у значенні y вплине на x у кожному порядку?"
  ],
  [
   "The slopes of the two back-substitution formulas are −1/a and −1. The respective error magnitudes are δ/a and δ. At k = 6 this is a millionfold difference.",
   "Нахили формул зворотної підстановки дорівнюють −1/a та −1. Відповідні модулі похибок становлять δ/a і δ. За k = 6 різниця мільйонна."
  ]
 ],
 [
  [
   "The price of a second right-hand side",
   "Скільки коштує друга права частина"
  ],
  [
   "In a log–log plot the slope is the power of n. Double n and compare the growth of the two costs.",
   "На графіку з двома логарифмічними осями нахил дорівнює степеню n. Подвойте n й порівняйте зростання обох витрат."
  ],
  [
   "At elimination step k a dense factorization updates a square block of side n − k. Each entry needs one multiplication and one subtraction. Summing twice the squares gives a leading cost of 2n³/3. Once the factors are available, the two triangular solves together cost about 2n² per right-hand side.",
   "На кроці k розкладу щільної матриці оновлюється квадратний блок зі стороною n − k. Для кожного елемента потрібні множення й віднімання. Сума подвоєних квадратів дає провідний член 2n³/3. За готових множників два трикутні розв’язування разом потребують приблизно 2n² операцій на праву частину."
  ],
  "C(n,m)\\approx\\frac{2}{3}n^3+2mn^2",
  [
   "For m different loads on the same system, divide by m. The factorization cost per load becomes 2n³/(3m). When m exceeds n/3, all solves combined cost more than forming the factors. Reuse requires the coefficient matrix to stay fixed.",
   "Для m різних навантажень тієї самої системи поділимо на m. Вартість розкладу на одне навантаження стає 2n³/(3m). Коли m перевищує n/3, сумарна вартість підстановок перевищує вартість розкладу. Повторне використання вимагає незмінної матриці коефіцієнтів."
  ],
  [
   "At n = 300, compare one factorization and ten solves with ten complete factorizations and solves.",
   "За n = 300 порівняйте один розклад і десять підстановок із десятьма повними розкладами та підстановками."
  ],
  [
   "One factorization costs about 18 million operations and a pair of solves 180,000. Reuse costs 19.8 million instead of 181.8 million, a speedup of about 9.18 in operation count.",
   "Один розклад потребує приблизно 18 мільйонів операцій, пара підстановок — 180 тисяч. Повторне використання дає 19,8 мільйона замість 181,8 мільйона. За кількістю операцій виграш становить приблизно 9,18 раза."
  ]
 ],
 [
  [
   "Why the relaxation parameter must stay below two",
   "Чому параметр релаксації має бути меншим за два"
  ],
  [
   "Move ω past 2 and follow the SOR curve. A flat tail near −16 may instead reflect the plotting floor for a tiny residual.",
   "Переведіть ω за 2 і простежте за кривою SOR. Горизонтальна ділянка поблизу −16 може бути наслідком нижньої межі відображення малої нев’язки."
  ],
  [
   "For the displayed system write u and v for the two coordinate errors. A relaxed sweep gives u₊ = (1 − ω)u − ωv/4, then v₊ = (1 − ω)v − ωu₊/3. Regard each assignment as a triangular linear map that changes only one coordinate.",
   "Позначимо через u та v похибки двох координат системи. Крок релаксації дає u₊ = (1 − ω)u − ωv/4, далі v₊ = (1 − ω)v − ωu₊/3. Кожне присвоєння є трикутним лінійним відображенням, що змінює одну координату."
  ],
  "\\det B_\\omega=(1-\\omega)^2,\\quad \\rho(B_\\omega)\\ge|1-\\omega|",
  [
   "Each map has determinant 1 − ω. Multiply the determinants and use the fact that the larger eigenvalue modulus is at least the geometric mean of both moduli. Convergence from every start requires spectral radius below one. This proves the necessity of 0 < ω < 2. The determinant alone does not prove sufficiency.",
   "Визначник кожного відображення дорівнює 1 − ω. Перемножимо визначники та врахуємо, що більший модуль власного значення не менший за геометричне середнє обох модулів. Для збіжності з кожного старту потрібен спектральний радіус менше одиниці. Отже, необхідно 0 < ω < 2. Для доведення достатності самого визначника замало."
  ],
  [
   "What happens at ω = 1 to the second error component?",
   "Як зміниться друга складова похибки при ω = 1?"
  ],
  [
   "Now u₊ = −v/4 and v₊ = −u₊/3 = v/12. After the first sweep the surviving error mode shrinks twelvefold per sweep. The SOR and Gauss–Seidel curves coincide.",
   "Тепер u₊ = −v/4, а v₊ = −u₊/3 = v/12. Після першого кроку збережена мода похибки зменшується у дванадцять разів за ітерацію. Криві SOR та Гауса — Зейделя збігаються."
  ]
 ],
 [
  [
   "The spectral gap sets the time scale",
   "Як спектральний проміжок визначає швидкість"
  ],
  [
   "As b approaches 4, the quotient starts near 4 even though the vector may still be far from the first coordinate axis.",
   "Коли b наближається до 4, частка від самого початку близька до 4, хоча вектор може залишатися далеко від першої координатної осі."
  ],
  [
   "For A = diag(4,b) with 0 < b < 4, starting from (1,1) gives the direction (4ᵏ,bᵏ) after k applications. Scaling a vector never changes its direction or Rayleigh quotient. Divide by 4ᵏ and write t = (b/4)ᵏ. The tangent of the angle to the first axis is t.",
   "Для A = diag(4,b), де 0 < b < 4, старт із (1,1) після k множень дає напрямок (4ᵏ,bᵏ). Масштабування не змінює напрямок або частку Релея. Поділимо на 4ᵏ і позначимо t = (b/4)ᵏ. Тангенс кута з першою віссю дорівнює t."
  ],
  "4-\\frac{4+bt^2}{1+t^2}=\\frac{(4-b)t^2}{1+t^2}",
  [
   "The eigenvalue error contains t², whereas the direction error is first order in t. The factor 4 − b makes the quotient especially insensitive when eigenvalues nearly coincide. At b = 4 every nonzero vector is an eigenvector.",
   "Похибка власного значення містить t², тоді як похибка напрямку має перший порядок за t. Множник 4 − b робить частку особливо нечутливою за близьких власних значень. При b = 4 кожен ненульовий вектор є власним."
  ],
  [
   "For b = 2, how many steps give t below 0.01?",
   "За b = 2 скільки кроків потрібно, щоб t став меншим за 0,01?"
  ],
  [
   "The ratio is 1/2. Six steps give 1/64 and seven give 1/128. At seven the eigenvalue error already equals 2/16385, close to 0.000122.",
   "Відношення дорівнює 1/2. Шість кроків дають 1/64, сім дають 1/128. На сьомому похибка власного значення вже дорівнює 2/16385, приблизно 0,000122."
  ]
 ],
 [
  [
   "Two roots separated by a singular start",
   "Два корені й особлива початкова точка"
  ],
  [
   "Follow the diagonal iterates. A small positive starting coordinate may send the first step far beyond the circle.",
   "Стежте за ітераціями на діагоналі. Мала додатна початкова координата може винести перший крок далеко за межі кола."
  ],
  [
   "The system combines x² + y² = 2 with x − y = 0. The second equation is linear. Its Newton linearization forces the next point onto the diagonal exactly. Starting at (a,a), write the new point as (b,b). Linearizing the first equation gives 2a² + 4a(b − a) = 2.",
   "Система поєднує x² + y² = 2 та x − y = 0. Друге рівняння лінійне, тому його лінеаризація Ньютона точно переносить наступну точку на діагональ. Почнімо з (a,a) і позначимо нову точку (b,b). Лінеаризація першого рівняння дає 2a² + 4a(b − a) = 2."
  ],
  "b=\\frac{a+1/a}{2},\\quad b-1=\\frac{(a-1)^2}{2a}",
  [
   "For positive a the new coordinate is at least 1. Subsequent steps decrease toward 1. The update is odd, so negative starts converge to −1 by reflection. The origin gives a zero first Jacobian row while its first residual is −2. The linear step there is inconsistent.",
   "За додатного a нова координата не менша за 1. Наступні кроки спадають до 1. Відображення непарне, тому від’ємні старти за симетрією збігаються до −1. У початку координат перший рядок якобіана нульовий, а перша нев’язка −2. Лінійна система кроку там несумісна."
  ],
  [
   "Compare starts a = 0.5 and a = 2. How many later iterates differ?",
   "Порівняйте старти a = 0,5 та a = 2. Скільки наступних ітерацій відрізнятимуться?"
  ],
  [
   "The map is unchanged under a ↦ 1/a. Both starts produce 1.25 and every subsequent iterate agrees in exact arithmetic.",
   "Відображення не змінюється за заміни a ↦ 1/a. Обидва старти дають 1,25, після чого в точній арифметиці всі наближення збігаються."
  ]
 ],
 [
  [
   "Why two equilibrium branches emerge together",
   "Чому дві гілки рівноваг з’являються одночасно"
  ],
  [
   "Read a vertical slice at the chosen ρ. The three branches count distinct equilibria only to the right of ρ = 1.",
   "Розгляньте вертикальний переріз для вибраного ρ. Три гілки дають три різні рівноваги лише праворуч від ρ = 1."
  ],
  [
   "At a Lorenz equilibrium with σ, β > 0 the first equation forces y = x. The third gives z = x²/β. Substitution into the second yields x(ρ − 1 − x²/β) = 0. Factoring before dividing by x keeps the origin in the solution set.",
   "У рівновазі системи Лоренца за σ, β > 0 перше рівняння дає y = x. З третього маємо z = x²/β. Після підстановки у друге дістаємо x(ρ − 1 − x²/β) = 0. Винесення x за дужки перед діленням зберігає нульовий розв’язок."
  ],
  "x_\\pm=\\pm\\sqrt{\\beta(\\rho-1)},\\quad z_\\pm=\\rho-1",
  [
   "For ρ > 1 the nonzero branches have identical heights z and opposite x and y. Their distance from the axis scales like the square root of the parameter excess. Differentiating x₊ with respect to ρ gives β/(2x₊), unbounded near the branching point. Existence alone says nothing about stability.",
   "За ρ > 1 ненульові гілки мають однакову висоту z і протилежні x та y. Відстань від осі пропорційна квадратному кореню з перевищення параметра над одиницею. Похідна x₊ за ρ дорівнює β/(2x₊) і необмежена біля розгалуження. Саме існування рівноваги не визначає її стійкості."
  ],
  [
   "If ρ moves from 2 to 5, how do the nonzero x and z coordinates change?",
   "Як зміняться ненульові координати x і z, якщо ρ зросте з 2 до 5?"
  ],
  [
   "The excess ρ − 1 grows from 1 to 4. The magnitude of x doubles while z quadruples. This comparison is independent of σ.",
   "Різниця ρ − 1 зростає від 1 до 4. Модуль x подвоюється, а z зростає вчетверо. Порівняння не залежить від σ."
  ]
 ],
 [
  [
   "Why the placement of nodes matters",
   "Чому розташування вузлів важливе"
  ],
  [
   "Look near x = 0.95. Even when both interpolants agree with the data at their own nodes, they can differ sharply between them. Hide the uniform curve to inspect the other two.",
   "Подивіться на x = 0,95. Обидва поліноми відтворюють дані у своїх вузлах, але між вузлами можуть суттєво різнитися. Приховайте криву для рівномірної сітки й порівняйте решту."
  ],
  [
   "Take n + 1 distinct nodes in [−1,1], let P interpolate a function f with n + 1 continuous derivatives, and set ω(t) = ∏(t − xⱼ). At a point x outside the node set, choose C so that F(t) = f(t) − P(t) − Cω(t) vanishes at x. It already vanishes at every node. Repeated application of Rolle’s theorem gives a point ξ with F⁽ⁿ⁺¹⁾(ξ) = 0.",
   "Візьмемо n + 1 різний вузол на [−1,1]. Нехай P інтерполює функцію f з n + 1 неперервними похідними, а ω(t) = ∏(t − xⱼ). Для точки x між вузлами доберемо C так, щоб F(t) = f(t) − P(t) − Cω(t) дорівнювала нулю в x. У кожному вузлі вона вже нульова. Послідовно застосовуючи теорему Ролля, знайдемо точку ξ, де F⁽ⁿ⁺¹⁾(ξ) = 0."
  ],
  "f(x)-P(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\,\\omega(x)",
  [
   "The derivative of P of that order is zero and that of the monic product is (n + 1)!, which determines C. At Chebyshev roots ω(x) = 2⁻ⁿ cos((n + 1) arccos x). Its maximum magnitude is 2⁻ⁿ. The derivative factor still matters, so this bound alone cannot guarantee convergence for every smooth function.",
   "Похідна такого порядку від P нульова, а від добутку зі старшим коефіцієнтом один дорівнює (n + 1)!, що й визначає C. Для коренів полінома Чебишова ω(x) = 2⁻ⁿ cos((n + 1) arccos x). Максимум модуля становить 2⁻ⁿ. Оскільки залишається множник із похідною, самої цієї оцінки замало для гарантії збіжності для кожної гладкої функції."
  ],
  [
   "Interpolate x² at 0 and 1. What is the signed error halfway between them?",
   "Інтерполюємо x² у 0 та 1. Яка похибка зі знаком посередині?"
  ],
  [
   "P(x) = x. The derivative factor is 2/2! = 1, so ω(1/2) = (1/2)(−1/2) gives −1/4. The chord lies above the graph, exactly as convexity predicts.",
   "P(x) = x. Множник із похідною дорівнює 2/2! = 1, тому ω(1/2) = (1/2)(−1/2) дає −1/4. Хорда лежить вище за графік, як і має бути для опуклої функції."
  ]
 ],
 [
  [
   "A spline determined by symmetry",
   "Як симетрія визначає сплайн"
  ],
  [
   "The dashed line changes slope at the center. The cubic turns smoothly there. Change the sign of a and watch what happens to its curvature.",
   "Штрихова лінія змінює нахил у центрі. Кубічна крива повертає плавно. Змініть знак a й простежте за кривиною."
  ],
  [
   "Consider a natural cubic spline with values 0, a, 0 at 0, 1, 2. Reflection about x = 1 preserves the data and both natural boundary conditions. Uniqueness forces the reflected spline to equal the original, so S′(1) = 0. On the first interval write S(x) = A + Bx + Cx² + Dx³. The conditions S(0) = S″(0) = 0 give A = C = 0.",
   "Розглянемо природний кубічний сплайн зі значеннями 0, a, 0 у точках 0, 1, 2. Відбиття відносно x = 1 зберігає дані й обидві природні крайові умови. За єдиністю відбитий сплайн збігається з початковим, отже S′(1) = 0. На першому відрізку запишемо S(x) = A + Bx + Cx² + Dx³. Умови S(0) = S″(0) = 0 дають A = C = 0."
  ],
  "S(x)=\\frac{a}{2}x(3-x^2),\\quad 0\\le x\\le 1",
  [
   "At the center B + D = a and B + 3D = 0. Subtracting gives D = −a/2 and then B = 3a/2. Replace x by 2 − x to construct the other piece. At the joint both second derivatives equal −3a, while the third derivative jumps from −3a to 3a.",
   "У центрі B + D = a і B + 3D = 0. Віднімання дає D = −a/2, звідки B = 3a/2. Для другої частини замінимо x на 2 − x. У стику обидві другі похідні дорівнюють −3a, а третя похідна стрибком змінюється від −3a до 3a."
  ],
  [
   "For a = 2, how far above the broken line is the spline at x = 1/2?",
   "За a = 2 на скільки сплайн вищий за ламану в x = 1/2?"
  ],
  [
   "The cubic gives 11a/16 and the line a/2. The gap is 3a/16 = 3/8. Reversing a reverses the sign of the gap without changing its size.",
   "Кубічний поліном дає 11a/16, пряма дає a/2. Різниця становить 3a/16 = 3/8. Заміна a на −a змінить знак різниці, зберігши її модуль."
  ]
 ],
 [
  [
   "How one observation moves the entire line",
   "Як одне спостереження зміщує всю пряму"
  ],
  [
   "Raise the last point by one. The line moves up on the right and down on the left. The vertical segments show the residuals whose squares are minimized.",
   "Підніміть останню точку на одиницю. Праворуч пряма підніметься, а ліворуч опуститься. Вертикальні відрізки показують нев’язки, суму квадратів яких мінімізуємо."
  ],
  [
   "For x = 0, 1, 2, 3, 4 the mean is 2 and the sum of squared distances from it is 10. Write the fitted line as c + m(x − 2). In the normal equations the cross term vanishes because the centered inputs sum to zero. Thus c is the mean of the responses and m is the sum of (xᵢ − 2)yᵢ divided by 10.",
   "Для x = 0, 1, 2, 3, 4 середнє дорівнює 2, а сума квадратів відстаней до нього дорівнює 10. Запишемо пряму як c + m(x − 2). У нормальних рівняннях змішаний член зникає, бо сума центрованих аргументів нульова. Тому c є середнім відгуків, а m дорівнює сумі (xᵢ − 2)yᵢ, поділеній на 10."
  ],
  "\\Delta\\hat{y}(x)=\\delta\\left(\\frac{1}{5}+\\frac{2(x-2)}{10}\\right)",
  [
   "Adding δ to the last observation changes c by δ/5 and the slope by 2δ/10. At x = 4 the fitted value absorbs 60% of the change. This fraction is the leverage of the final observation. The remaining 40% changes its residual. Leverage depends only on where the inputs are located.",
   "Додавши δ до останнього відгуку, змінимо c на δ/5, а нахил на 2δ/10. У точці x = 4 прогноз поглинає 60% зміни. Ця частка є важелем впливу останнього спостереження. Решта 40% змінює його нев’язку. Важіль залежить лише від розташування аргументів."
  ],
  [
   "Which point of the fitted line stays fixed for every value of the last observation?",
   "Яка точка прямої залишається нерухомою за будь-якого значення останнього відгуку?"
  ],
  [
   "Set the coefficient of δ to zero. It simplifies to (x − 1)/5, so all the fitted lines cross at x = 1. At x = 0 the response of the line is −δ/5.",
   "Прирівняємо коефіцієнт при δ до нуля. Він спрощується до (x − 1)/5, отже всі прямі перетинаються при x = 1. У точці x = 0 зміна прогнозу становить −δ/5."
  ]
 ],
 [
  [
   "An exact formula for the central difference",
   "Точна формула для центральної різниці"
  ],
  [
   "At first each step to the right drops the central error by nearly two grid units on the logarithmic scale. At very small h the two function values lose their distinguishing digits.",
   "Спочатку кожен крок праворуч зменшує логарифм центральної похибки майже на дві одиниці. За дуже малого h значення функції втрачають цифри, що їх розрізняють."
  ],
  [
   "Use the angle addition formulas to expand sin(1 + h) and sin(1 − h). When subtracting, the terms sin(1) cos(h) cancel and the remaining terms add up to 2 cos(1) sin(h). Division by 2h gives an exact expression for the numerical derivative before floating-point rounding.",
   "Розкладемо sin(1 + h) та sin(1 − h) за формулами додавання. Після віднімання члени sin(1) cos(h) скорочуються, а решта дає 2 cos(1) sin(h). Ділення на 2h дає точний вираз для чисельної похідної до машинного округлення."
  ],
  "D_0(h)-\\cos(1)=\\cos(1)\\left(\\frac{\\sin h}{h}-1\\right)",
  [
   "Taylor expansion gives a leading bias −cos(1)h²/6. If each function value carries absolute uncertainty at most ε, the numerator may have error 2ε. After division the bound has the form Ah² + ε/h, with A = cos(1)/6. Differentiating this model gives the balancing scale h³ = ε/(2A). Observed errors fluctuate around this trend.",
   "За формулою Тейлора головний член похибки дорівнює −cos(1)h²/6. Якщо кожне значення функції відоме з абсолютною похибкою до ε, похибка чисельника може сягати 2ε. Після ділення оцінка має вигляд Ah² + ε/h, де A = cos(1)/6. Диференціюючи модель, дістаємо баланс h³ = ε/(2A). Фактичні похибки коливаються навколо цієї тенденції."
  ],
  [
   "If the uncertainty falls by a factor of 1000, how should the optimal h change?",
   "Як змінити оптимальний крок, якщо невизначеність зменшиться в 1000 разів?"
  ],
  [
   "The cube root gives a tenfold decrease. At the new optimum both terms are 100 times smaller. This predicts the scale of the minimum, not its exact location on a discrete grid.",
   "Добування кубічного кореня дає зменшення вдесятеро. У новому оптимумі обидва доданки менші у 100 разів. Це прогноз масштабу мінімуму, точне положення якого на дискретній сітці може відрізнятися."
  ]
 ],
 [
  [
   "An exact sum of trapezoid areas",
   "Точна сума площ трапецій"
  ],
  [
   "Each amber chord lies below the sine curve. Double the number of panels and compare the distance of the trapezoid sum from 2.",
   "Кожна жовта хорда лежить під синусоїдою. Подвойте кількість панелей і порівняйте відхилення суми трапецій від 2."
  ],
  [
   "On [0,π] set h = π/n. Both endpoint values vanish, leaving T = h times the sum of sin(kh) for k from 1 to n − 1. Multiply each summand by 2 sin(h/2). The product becomes cos((k − 1/2)h) − cos((k + 1/2)h). Every interior cosine cancels against the next term.",
   "На [0,π] покладемо h = π/n. На обох кінцях функція нульова, тому T дорівнює h, помноженому на суму sin(kh) від k = 1 до n − 1. Помножимо кожен доданок на 2 sin(h/2). Добуток дорівнює cos((k − 1/2)h) − cos((k + 1/2)h). Кожен внутрішній косинус скорочується з наступним доданком."
  ],
  "T_n=h\\frac{\\cos(h/2)}{\\sin(h/2)}",
  [
   "The surviving terms give 2 cos(h/2). Expanding the quotient gives T = 2 − h²/6 − h⁴/360 + O(h⁶). The sign agrees with concavity. Combining the fine sum with the coarse sum as (4T₂ₙ − Tₙ)/3 removes the h² term, explaining the fourth order of composite Simpson integration here.",
   "Залишається 2 cos(h/2). Розклад частки дає T = 2 − h²/6 − h⁴/360 + O(h⁶). Знак узгоджується з увігнутістю. Комбінація сум на дрібній і грубій сітках (4T₂ₙ − Tₙ)/3 усуває член з h². Це пояснює четвертий порядок складеної формули Сімпсона в цьому прикладі."
  ],
  [
   "For n = 2, what do the formula and the geometry give?",
   "Що дають формула й геометрія при n = 2?"
  ],
  [
   "Here h = π/2 and the quotient is one. Each triangle has base π/2 and height one, so the two areas add to π/2. The deficit is about 0.4292.",
   "Тут h = π/2, а частка дорівнює одиниці. Основа кожного трикутника дорівнює π/2, висота дорівнює одиниці, тому сума площ становить π/2. Бракує приблизно 0,4292."
  ]
 ],
 [
  [
   "Testing an adaptive error estimate",
   "Як перевірити адаптивну оцінку похибки"
  ],
  [
   "The dots show where panels were accepted. Tighten the tolerance and compare the growth in node count with the true integration error.",
   "Точки показують вузли прийнятих панелей. Зменште допуск і порівняйте приріст кількості вузлів зі зміною справжньої похибки інтегрування."
  ],
  [
   "For the peak centered at 0.4 use u = 10(x − 0.4). Then dx = du/10 and the limits become −4 and 6. Since the derivative of arctan u is 1/(1 + u²), we can check the quadrature against a value obtained independently of all its samples.",
   "Для піка з центром у 0,4 застосуємо заміну u = 10(x − 0,4). Тоді dx = du/10, а межі дорівнюють −4 і 6. Оскільки похідна arctan u дорівнює 1/(1 + u²), можемо звірити квадратуру зі значенням, отриманим незалежно від усіх її вузлів."
  ],
  "I=\\frac{\\mathrm{arctan}(6)+\\mathrm{arctan}(4)}{10}",
  [
   "For a sufficiently smooth integrand on a short panel, the leading Simpson error scales as the fifth power of its width. Two half panels give 2/32 of that error. If S and S₂ denote the coarse and refined results, the estimated correction to S₂ is (S₂ − S)/15. This argument needs the leading term to dominate on both grids.",
   "Для достатньо гладкої функції на короткій панелі головний член похибки Сімпсона пропорційний п’ятому степеню ширини. Дві половини дають 2/32 цієї похибки. Якщо S і S₂ позначають грубу та уточнену суми, оцінка поправки до S₂ дорівнює (S₂ − S)/15. Аргумент потребує переважання головного члена на обох сітках."
  ],
  [
   "Can the estimated correction be zero while the true error is positive?",
   "Чи може оцінена поправка дорівнювати нулю за додатної справжньої похибки?"
  ],
  [
   "Yes. A smooth positive bump entirely between two adjacent sampling nodes can vanish at every node. Both sums are zero although the integral is positive. A known narrow feature is a reason to split the interval around it first.",
   "Так. Гладкий додатний горбок між двома сусідніми вузлами може дорівнювати нулю в усіх вузлах. Обидві суми нульові, хоча інтеграл додатний. Якщо відоме розташування вузького піка, варто заздалегідь поділити відрізок навколо нього."
  ]
 ],
 [
  [
   "Which decay rate does Euler reproduce?",
   "Яку швидкість згасання відтворює метод Ейлера?"
  ],
  [
   "Compare h = 0.25, 0.5 and 0.75. A decreasing magnitude can coexist with sign changes, even though the exact temperature stays positive.",
   "Порівняйте h = 0,25, 0,5 та 0,75. Модуль може спадати одночасно зі зміною знака, хоча точна температура залишається додатною."
  ],
  [
   "For y′ = −2y each Euler step multiplies y by 1 − 2h. If 0 < h < 1/2 this factor is positive. Ask which continuous equation z′ = λz would reproduce exactly those same grid values. Its exact step multiplies by exp(λh), so equating the two factors determines λ.",
   "Для y′ = −2y кожен крок Ейлера множить y на 1 − 2h. За 0 < h < 1/2 цей множник додатний. Яке неперервне рівняння z′ = λz точно відтворить ті самі значення на сітці? Його точний крок множить на exp(λh), тому рівність двох множників визначає λ."
  ],
  "\\lambda_h=\\frac{\\ln(1-2h)}{h}=-2-2h+O(h^2)",
  [
   "Because ln(1 − t) < −t for 0 < t < 1, Euler decays too fast in this regime. At h = 1/2 the state becomes zero immediately. For 1/2 < h < 1 the multiplier is negative with magnitude below one. At h = 1 the magnitude stops shrinking.",
   "Оскільки ln(1 − t) < −t за 0 < t < 1, у цьому режимі метод Ейлера дає надто швидке згасання. За h = 1/2 стан одразу стає нульовим. За 1/2 < h < 1 множник від’ємний і за модулем менший за одиницю. За h = 1 модуль перестає спадати."
  ],
  [
   "Starting at 1, what value does Euler give at time 1 with h = 1/4?",
   "Яке значення дасть метод Ейлера в момент 1 зі стартом у 1 і кроком h = 1/4?"
  ],
  [
   "Four factors of 1/2 give 1/16 = 0.0625. The exact value is exp(−2) ≈ 0.1353. Stability alone leaves room for a large relative error.",
   "Чотири множники 1/2 дають 1/16 = 0,0625. Точне значення exp(−2) ≈ 0,1353. Навіть за стійкості відносна похибка може бути значною."
  ]
 ],
 [
  [
   "From the one-step defect to the final error",
   "Від локального дефекту до похибки в кінці відрізка"
  ],
  [
   "Hide the exact curve and compare RK2 with RK4. Then double the number of steps and compare the two reported errors at t = 2.",
   "Приховайте точну криву й порівняйте RK2 із RK4. Потім подвойте кількість кроків і порівняйте обидві похибки в момент t = 2."
  ],
  [
   "For y′ = y the methods here multiply by the degree p Taylor polynomial B of exp(h), with p = 1, 2, 4 respectively. Let A = exp(h) and nh = 2. All omitted terms are positive, so B < A for h > 0. The local difference is A − B = hᵖ⁺¹/(p + 1)! + O(hᵖ⁺²). To propagate it, factor the difference of powers.",
   "Для y′ = y ці методи множать на поліном Тейлора B функції exp(h) степеня p = 1, 2, 4 відповідно. Нехай A = exp(h) і nh = 2. Усі відкинуті доданки додатні, отже B < A за h > 0. Локальна різниця A − B = hᵖ⁺¹/(p + 1)! + O(hᵖ⁺²). Щоб простежити її поширення, розкладемо різницю степенів."
  ],
  "A^n-B^n=(A-B)\\sum_{j=0}^{n-1}A^{n-1-j}B^j",
  [
   "Each summand lies between 1 and exp(2), and there are 2/h summands. Hence the final error has order hᵖ. In fact B/A = 1 + O(hᵖ⁺¹), so even its nth power tends to one. All summands approach exp(2) uniformly, giving a leading error 2 exp(2)hᵖ/(p + 1)!.",
   "Кожен доданок лежить між 1 і exp(2), а доданків 2/h. Отже, кінцева похибка має порядок hᵖ. До того ж B/A = 1 + O(hᵖ⁺¹), тому навіть його n-й степінь прямує до одиниці. Усі доданки рівномірно прямують до exp(2), що дає головний член похибки 2 exp(2)hᵖ/(p + 1)!."
  ],
  [
   "By what factor does doubling n reduce the final RK4 error for small h?",
   "У скільки разів подвоєння n зменшує кінцеву похибку RK4 за малого h?"
  ],
  [
   "Halving h multiplies the leading global error by 1/16. The local defect drops by 1/32, but there are twice as many steps contributing to the final error.",
   "Зменшення h удвічі множить головний член глобальної похибки на 1/16. Локальний дефект зменшується у 32 рази, проте внесок у кінцеву похибку робить удвічі більше кроків."
  ]
 ],
 [
  [
   "Angular momentum survives each substep",
   "Момент імпульсу зберігається на кожному підкроці"
  ],
  [
   "Compare the last amber point with the start at (1,0). An orbit can nearly recover its initial energy and still miss the starting position.",
   "Порівняйте останню жовту точку зі стартом у (1,0). Енергія орбіти може майже відновитися, хоча кінцева точка ще далека від початкової."
  ],
  [
   "Write position as q = (x,y), velocity as v = (u,w) and angular momentum per unit mass as L = xw − yu. In the central field, acceleration is a scalar multiple of q. A half kick in velocity Verlet replaces v by v + cq, where c depends on the current radius. The drift then replaces q by q + hv using the updated velocity.",
   "Запишемо положення q = (x,y), швидкість v = (u,w) і питомий момент імпульсу L = xw − yu. У центральному полі прискорення кратне q. Півкрок швидкості в методі Верле замінює v на v + cq, де c залежить від поточного радіуса. Далі крок за координатами замінює q на q + hv з оновленою швидкістю."
  ],
  "\\det(q,v+cq)=\\det(q,v)=\\det(q+hv,v)",
  [
   "Bilinearity of the determinant and the zero determinant of repeated columns prove both equalities. The second half kick uses the new position and obeys the same identity. Thus the full step preserves L in exact arithmetic wherever the force is defined. Neither angular position nor total energy follows from this determinant alone.",
   "Обидві рівності випливають із білінійності визначника та його нульового значення для однакових стовпців. Другий півкрок швидкості використовує нове положення й підпорядковується тій самій тотожності. Отже, у точній арифметиці повний крок зберігає L там, де сила визначена. Самого визначника замало, щоб визначити кутове положення чи повну енергію."
  ],
  [
   "With q = (1,0) and v = (0,1), what is L immediately after the first drift?",
   "За q = (1,0) і v = (0,1) чому дорівнює L одразу після першого кроку за координатами?"
  ],
  [
   "The half kick gives v = (−h/2,1). The drift gives q = (1 − h²/2,h). Their determinant is 1 − h²/2 + h²/2 = 1 for any step size.",
   "Півкрок дає v = (−h/2,1), а зміщення дає q = (1 − h²/2,h). Визначник дорівнює 1 − h²/2 + h²/2 = 1 за будь-якого кроку."
  ]
 ],
 [
  [
   "A second equation for the shooting correction",
   "Друге рівняння для поправки методу стрільби"
  ],
  [
   "Watch the gap at t = 1. In this example a change of slope by 0.2 moves the endpoint by exactly 0.2.",
   "Спостерігайте за розривом при t = 1. У цьому прикладі зміна нахилу на 0,2 зміщує кінець траєкторії рівно на 0,2."
  ],
  [
   "Let y(t,s) solve y″ = −2 with y(0,s) = 0 and y′(0,s) = s. Define the mismatch F(s) = y(1,s) − 1. To find its derivative, differentiate the initial value problem with respect to s. The sensitivity w = ∂y/∂s satisfies w″ = 0, w(0) = 0 and w′(0) = 1. Hence w(t) = t.",
   "Нехай y(t,s) розв’язує y″ = −2 з умовами y(0,s) = 0 та y′(0,s) = s. Визначимо нев’язку F(s) = y(1,s) − 1. Для знаходження її похідної продиференціюємо задачу Коші за s. Чутливість w = ∂y/∂s задовольняє w″ = 0, w(0) = 0 і w′(0) = 1. Звідси w(t) = t."
  ],
  "s_{\\mathrm{new}}=s-\\frac{F(s)}{w(1)}=s-(s-2)=2",
  [
   "Integration gives y = st − t², so F is affine. Newton’s tangent coincides with F and one correction suffices from any starting slope. For a nonlinear equation y″ = g(t,y), the sensitivity instead satisfies w″ = gᵧ(t,y)w. A small w(1) means an endpoint error can produce a large slope correction.",
   "Інтегрування дає y = st − t², отже F афінна. Дотична Ньютона збігається з F, і достатньо однієї поправки з будь-якого початкового нахилу. Для нелінійного рівняння y″ = g(t,y) чутливість задовольняє w″ = gᵧ(t,y)w. Мале w(1) означає, що похибка на кінці може спричинити велику поправку нахилу."
  ],
  [
   "Change the forcing to y″ = −t and retain the same boundary data. What slope hits the target?",
   "Змініть рівняння на y″ = −t і залиште крайові умови. Який нахил забезпечить влучання в ціль?"
  ],
  [
   "Twice integrating gives y = st − t³/6. Thus s − 1/6 = 1 and s = 7/6. The sensitivity remains t because the new forcing is still independent of s and y.",
   "Подвійне інтегрування дає y = st − t³/6. Тому s − 1/6 = 1 і s = 7/6. Чутливість залишається рівною t, бо нова права частина так само не залежить від s та y."
  ]
 ],
 [
  [
   "The center temperature without solving the grid",
   "Температура в центрі без розв’язування системи"
  ],
  [
   "Inspect the central cell after a few sweeps and again after 500. The symmetry argument predicts the limiting value before the first sweep.",
   "Перевірте центральну клітинку після кількох ітерацій і після 500. Симетрія дозволяє передбачити граничне значення ще до першої ітерації."
  ],
  [
   "At equilibrium each interior grid value equals the mean of its four neighbors. Imagine four copies of the square, each with a different edge held at 100 and the others at zero. Rotate the first solution to obtain the other three. All four have the same center value c. Adding them preserves the averaging rule and makes every noncorner boundary value 100.",
   "У рівновазі значення в кожному внутрішньому вузлі дорівнює середньому чотирьох сусідів. Уявімо чотири копії квадрата. У кожній інше ребро нагріте до 100, решта мають нульову температуру. Повороти першого розв’язку дають три інші. Усі мають однакове значення c у центрі. Сума зберігає правило усереднення, а на межі поза кутами всюди дає 100."
  ],
  "4c=100\\quad\\Rightarrow\\quad c=25",
  [
   "The constant grid 100 solves that summed problem. To prove uniqueness subtract two solutions. An interior positive maximum of their difference would force all four neighbors to attain the same maximum, propagating it to the zero boundary. Apply the same reasoning to the negative difference. Corner values never enter an interior five-point stencil.",
   "Стала сіткова функція 100 розв’язує сумарну задачу. Для доведення єдиності віднімемо два розв’язки. Додатний внутрішній максимум різниці змусив би всіх чотирьох сусідів досягти того самого максимуму, а отже, він поширився б до нульової межі. Повторимо аргумент для протилежної різниці. Кутові значення не входять до жодного внутрішнього п’ятиточкового шаблону."
  ],
  [
   "Starting from a zero interior, which sweep first makes the center positive on this 19 by 19 grid?",
   "Якщо всередині спочатку нулі, на якій ітерації центр сітки 19 на 19 уперше стане додатним?"
  ],
  [
   "The center is nine edges from the hot row. Each Jacobi sweep reads only the previous grid, advancing positive values by one row. After nine sweeps the first contribution is 100/4⁹.",
   "Від гарячого рядка до центру дев’ять ребер. Кожна ітерація Якобі читає лише попередню сітку, просуваючи додатні значення на один рядок. Після дев’яти ітерацій перший внесок становить 100/4⁹."
  ]
 ],
 [
  [
   "Which spatial oscillation limits the time step?",
   "Яке просторове коливання обмежує крок у часі?"
  ],
  [
   "Compare the signs of the dots for r above 0.5. An alternating sequence can grow or decay depending on its amplification factor.",
   "За r понад 0,5 порівняйте знаки значень у точках. Знакозмінна послідовність може зростати або згасати залежно від множника підсилення."
  ],
  [
   "For a uniform infinite or periodic grid consider a Fourier mode uⱼ = exp(i jθ). Shifting it one cell multiplies it by exp(±iθ). Therefore the centered second difference contributes the factor 2 cos θ − 2 = −4 sin²(θ/2). Write r = DΔt/Δx² with diffusivity D. The explicit update adds r times that difference to the old value.",
   "На рівномірній нескінченній або періодичній сітці розглянемо моду Фур’є uⱼ = exp(i jθ). Зсув на одну клітинку множить її на exp(±iθ). Тому центральна друга різниця дає множник 2 cos θ − 2 = −4 sin²(θ/2). Позначимо r = DΔt/Δx², де D є коефіцієнтом дифузії. Явна схема додає до старого значення цю різницю, помножену на r."
  ],
  "G(\\theta)=1-4r\\sin^2(\\theta/2)",
  [
   "The largest possible sine square is one, attained at θ = π. Requiring |G| ≤ 1 for every mode gives 0 ≤ r ≤ 1/2. For that alternating mode backward Euler gives 1/(1 + 4r) and Crank–Nicolson gives (1 − 2r)/(1 + 2r). Both are stable for positive r, yet only the first damps this mode to zero as r grows without bound.",
   "Найбільше значення квадрата синуса дорівнює одиниці за θ = π. Вимога |G| ≤ 1 для всіх мод дає 0 ≤ r ≤ 1/2. Для цієї знакозмінної моди неявний Ейлер дає 1/(1 + 4r), а схема Кранка — Ніколсон дає (1 − 2r)/(1 + 2r). Обидві стійкі за додатного r, проте лише перша пригнічує цю моду до нуля при необмеженому зростанні r."
  ],
  [
   "If the mesh width is halved, what preserves the same explicit stability margin?",
   "Як зберегти той самий запас стійкості явної схеми, якщо зменшити просторовий крок удвічі?"
  ],
  [
   "Divide Δt by four. Otherwise r quadruples. Exactly at r = 1/2 the alternating mode has G = −1 and persists with no damping.",
   "Поділіть Δt на чотири. Інакше r зросте вчетверо. Точно при r = 1/2 знакозмінна мода має G = −1 і зберігається без згасання."
  ]
 ],
 [
  [
   "Why the shortest residual is perpendicular",
   "Чому найкоротша нев’язка перпендикулярна"
  ],
  [
   "Rotate the line toward b. The green residual shortens and the projected point approaches the tip of b. The small square marks orthogonality.",
   "Повертайте пряму до b. Зелена нев’язка коротшає, а проєкція наближається до кінця b. Малий квадрат позначає прямий кут."
  ],
  [
   "Let q = (cos θ, sin θ) be a unit vector and b = (2,1). Any candidate point on the line has the form tq. Define d = qᵀb and r = b − dq. Because qᵀq = 1 we have qᵀr = 0. Now write b − tq = r + (d − t)q. The cross term in the squared norm vanishes.",
   "Нехай q = (cos θ, sin θ) — одиничний вектор, а b = (2,1). Кожна точка прямої має вигляд tq. Позначимо d = qᵀb і r = b − dq. Оскільки qᵀq = 1, маємо qᵀr = 0. Запишемо b − tq = r + (d − t)q. Змішаний член у квадраті норми зникає."
  ],
  "\\lVert b-tq\\rVert^2=\\lVert r\\rVert^2+(t-d)^2",
  [
   "Only t = d minimizes the distance. The minimum squared residual is 5 − (2 cos θ + sin θ)². The same orthogonal decomposition works for a matrix Q with orthonormal columns. For A = QR, first project b to get Qᵀb, then solve the triangular system Rx = Qᵀb when R is invertible.",
   "Лише t = d мінімізує відстань. Найменший квадрат норми нев’язки становить 5 − (2 cos θ + sin θ)². Такий самий ортогональний розклад діє для матриці Q з ортонормованими стовпцями. Для A = QR спершу знайдемо координати проєкції Qᵀb, а далі, якщо R оборотна, розв’яжемо трикутну систему Rx = Qᵀb."
  ],
  [
   "Why might the slider never give exactly zero residual?",
   "Чому повзунок може так і не дати точно нульову нев’язку?"
  ],
  [
   "The line must contain b, hence tan θ = 1/2. The angle is about 26.565°, between the available settings of 26.5° and 27°. The residual at 26.5° is small and nonzero.",
   "Пряма має містити b, отже tan θ = 1/2. Кут приблизно 26,565° лежить між доступними положеннями 26,5° та 27°. За 26,5° нев’язка мала й ненульова."
  ]
 ],
 [
  [
   "Discarding a direction versus inverting it",
   "Відкидання напряму та обернення оператора"
  ],
  [
   "Shrink s. The ellipse collapses onto the amber segment. Compare the decreasing approximation error with the increasing condition number.",
   "Зменшуйте s. Еліпс стискається до жовтого відрізка. Порівняйте спадання похибки наближення зі зростанням числа обумовленості."
  ],
  [
   "Apply A = diag(2,s) to the unit disk with 0 ≤ s ≤ 2. Horizontal lengths double and vertical lengths are multiplied by s. The area scale is the absolute determinant 2s, so the image has area 2πs. Dropping the short axis leaves diag(2,0). Its error has a single nonzero entry s when s is positive.",
   "Застосуємо A = diag(2,s) до одиничного круга за 0 ≤ s ≤ 2. Горизонтальні довжини подвоюються, вертикальні множаться на s. Площі масштабуються на модуль визначника 2s, тому площа образу дорівнює 2πs. Відкидаючи коротку вісь, отримуємо diag(2,0). За додатного s у матриці похибки є лише один ненульовий елемент s."
  ],
  "\\frac{\\lVert A-A_1\\rVert_F}{\\lVert A\\rVert_F}=\\frac{s}{\\sqrt{4+s^2}}",
  [
   "Every rank-one matrix B annihilates a unit vector z. Thus ‖A − B‖ in the spectral norm is at least ‖Az‖ ≥ s. The Frobenius norm is at least as large, so our truncation is optimal in both norms. When solving Ax = b with s > 0, an error δ in the second datum is instead multiplied by 1/s.",
   "Кожна матриця B рангу один зануляє деякий одиничний вектор z. Тому спектральна норма A − B не менша за ‖Az‖ ≥ s. Норма Фробеніуса не менша за спектральну, отже наше усічення оптимальне в обох нормах. Коли ж розв’язуємо Ax = b за s > 0, похибка δ у другій компоненті даних множиться на 1/s."
  ],
  [
   "At s = 0.025, what does a perturbation of 0.01 in the second component do?",
   "За s = 0,025 як вплине збурення 0,01 у другій компоненті?"
  ],
  [
   "The solution moves by 0.01/0.025 = 0.4. The relative rank-one error is only about 1.25%, yet the condition number is 2/0.025 = 80. These quantities answer different questions.",
   "Розв’язок зміститься на 0,01/0,025 = 0,4. Відносна похибка наближення рангу один становить лише близько 1,25%, хоча число обумовленості дорівнює 2/0,025 = 80. Ці величини відповідають на різні запитання."
  ]
 ],
 [
  [
   "An exact explanation of the zigzag",
   "Точне пояснення зигзага"
  ],
  [
   "The contours are level sets of the quadratic energy. Raise κ and watch steepest descent cross the valley repeatedly while conjugate gradients reaches the center in at most two steps.",
   "Контури є лініями рівня квадратичної енергії. Збільшуйте κ і стежте, як найшвидший спуск перетинає долину знову й знову, а метод спряжених градієнтів досягає центру щонайбільше за два кроки."
  ],
  [
   "For A = diag(1,κ) and b = (1,1), minimize xᵀAx/2 − bᵀx from zero. The residual r = b − Ax is the negative gradient. Differentiating the objective at x + αr gives the minimizing step α = (rᵀr)/(rᵀAr). Initially r = (1,1), so α = 2/(1 + κ).",
   "Для A = diag(1,κ) та b = (1,1) мінімізуємо xᵀAx/2 − bᵀx з нульового старту. Нев’язка r = b − Ax є антиградієнтом. Диференціювання цільової функції в x + αr дає оптимальний крок α = (rᵀr)/(rᵀAr). Спочатку r = (1,1), отже α = 2/(1 + κ)."
  ],
  "r_k=\\rho^k(1,(-1)^k),\\quad \\rho=\\frac{\\kappa-1}{\\kappa+1}",
  [
   "Indeed the update r ← (I − αA)r multiplies the first component by ρ and the second by −ρ. Their magnitudes stay equal, so the same step remains optimal until convergence. Conjugate gradients makes its second direction A-orthogonal to the first. Minimizing along it preserves the first directional optimum, which settles both independent directions in exact arithmetic.",
   "Справді, оновлення r ← (I − αA)r множить першу компоненту на ρ, а другу на −ρ. Модулі залишаються однаковими, тому до збіжності оптимальний крок незмінний. Метод спряжених градієнтів обирає другий напрям A-ортогональним до першого. Мінімізація вздовж нього зберігає оптимум за першим напрямом, тож у точній арифметиці обидва незалежні напрями вичерпано."
  ],
  [
   "For κ = 3, what residual norm remains after eight steepest descent steps?",
   "За κ = 3 яка норма нев’язки залишиться після восьми кроків найшвидшого спуску?"
  ],
  [
   "Here ρ = 1/2. The initial norm √2 is multiplied by (1/2)⁸, leaving √2/256 ≈ 0.00552. At κ = 1 the first step already solves the system.",
   "Тут ρ = 1/2. Початкова норма √2 множиться на (1/2)⁸, отже залишається √2/256 ≈ 0,00552. За κ = 1 уже перший крок розв’язує систему."
  ]
 ],
 [
  [
   "Why one old function value is enough",
   "Чому вистачає одного старого значення функції"
  ],
  [
   "The inset stretches the surviving interval. Its two test points keep the same relative positions even when they merge on the main plot.",
   "Нижня шкала розтягує поточний відрізок. Дві пробні точки зберігають відносні положення, навіть коли на основному графіку вже зливаються."
  ],
  [
   "Normalize the interval to [0,1] and place test points at 1 − ρ and ρ with 1/2 < ρ < 1. For a strictly unimodal function, if the left value is smaller, retain [0,ρ]. The left test point should become the right test point in the new interval. Its new coordinate is (1 − ρ)/ρ, which must equal ρ.",
   "Нормуємо відрізок до [0,1] та розмістимо пробні точки в 1 − ρ і ρ, де 1/2 < ρ < 1. Для строго унімодальної функції, якщо ліве значення менше, залишаємо [0,ρ]. Ліва пробна точка має стати правою на новому відрізку. Її нова координата (1 − ρ)/ρ має дорівнювати ρ."
  ],
  "\\rho^2=1-\\rho\\quad\\Rightarrow\\quad\\rho=\\frac{\\sqrt{5}-1}{2}",
  [
   "Reflection gives the same condition for retaining the right interval. Once the first two evaluations are known, each further comparison needs just one new evaluation. Starting on [0,10], after k contractions the length is 10ρᵏ. The midpoint m therefore satisfies |m − 3| ≤ 5ρᵏ for the quadratic in this lab.",
   "Відбиття дає ту саму умову для правого відрізка. Коли відомі перші два значення функції, кожне наступне порівняння потребує лише одного нового обчислення. Якщо почати з [0,10], після k скорочень довжина дорівнює 10ρᵏ. Для квадратичної функції в цьому досліді середина m тому задовольняє |m − 3| ≤ 5ρᵏ."
  ],
  [
   "What does an interval of width 0.02 guarantee for the value of (m − 3)²?",
   "Що гарантує відрізок завширшки 0,02 для значення (m − 3)²?"
  ],
  [
   "The midpoint is within 0.01 of the minimizer. Squaring gives a function error at most 0.0001. This last bound uses the specific quadratic, whereas the distance bound uses only the bracket.",
   "Середина віддалена від мінімізатора щонайбільше на 0,01. Піднесення до квадрата дає похибку функції до 0,0001. Остання оцінка спирається на конкретну квадратичну функцію, а оцінка відстані випливає із самого відрізка."
  ]
 ],
 [
  [
   "Balancing the slow and fast directions",
   "Як зрівноважити повільний і швидкий напрями"
  ],
  [
   "At η = 0.2 the two magnitudes decrease together. The amber coordinate changes sign each step, so the paths meet at even indices.",
   "За η = 0,2 обидва модулі спадають разом. Жовта координата змінює знак на кожному кроці, тому траєкторії зустрічаються на парних індексах."
  ],
  [
   "For the objective (x² + 9y²)/2 the gradient is (x,9y). A constant step η multiplies the coordinates by 1 − η and 1 − 9η. In the Euclidean norm the worst possible ratio between consecutive error norms is the larger absolute multiplier. Equality is reached by a vector along the corresponding coordinate axis.",
   "Для функції (x² + 9y²)/2 градієнт дорівнює (x,9y). Сталий крок η множить координати на 1 − η та 1 − 9η. У евклідовій нормі найбільше можливе відношення послідовних норм похибки дорівнює більшому модулю множника. Рівність досягається на векторі вздовж відповідної координатної осі."
  ],
  "q(\\eta)=\\max(|1-\\eta|,|1-9\\eta|)",
  [
   "Contraction needs 0 < η < 2/9. Up to η = 1/9 both multipliers decrease. Beyond that point the second magnitude increases, while the first keeps decreasing in the stable range. Their intersection solves 1 − η = 9η − 1. This gives η = 1/5 and q = 4/5, the best uniform factor for a fixed step.",
   "Для стискання потрібно 0 < η < 2/9. До η = 1/9 обидва множники спадають. Далі другий модуль зростає, а перший у межах стійкості продовжує спадати. Точку перетину визначає 1 − η = 9η − 1. Звідси η = 1/5 та q = 4/5, найкращий рівномірний коефіцієнт для сталого кроку."
  ],
  [
   "Would η = 1/9 always be worse than 1/5 for a particular initial point?",
   "Чи завжди для конкретної початкової точки η = 1/9 гірше за 1/5?"
  ],
  [
   "No. At (0,1) the step 1/9 zeroes the only nonzero coordinate immediately. The minimax choice protects against the worst starting direction. The experiment starts at (1,1), where both directions matter.",
   "Ні. У точці (0,1) крок 1/9 одразу зануляє єдину ненульову координату. Мінімаксний вибір захищає від найгіршого початкового напряму. Експеримент починається у (1,1), де важливі обидва напрями."
  ]
 ],
 [
  [
   "How wide should the uncertainty band be?",
   "Якою має бути ширина смуги невизначеності?"
  ],
  [
   "Follow the mean inside the shaded region. The reference line may leave the interval at some sample sizes. Each slider setting extends the same sequence of samples.",
   "Стежте за середнім у затіненій області. Для деяких обсягів вибірки еталонна пряма може вийти за межі інтервалу. Кожне збільшення обсягу продовжує ту саму послідовність спостережень."
  ],
  [
   "Model the samples as independent uniform variables U on [0,1] and set Z = U². Integrating u² gives E[Z] = 1/3. Integrating u⁴ gives E[Z²] = 1/5. Subtract the squared mean to get Var(Z) = 4/45. The N variances add by independence and division of the sum by N divides its variance by N².",
   "Моделюємо вибірку незалежними рівномірними величинами U на [0,1] та покладемо Z = U². Інтегрування u² дає E[Z] = 1/3. Інтегрування u⁴ дає E[Z²] = 1/5. Віднімаючи квадрат середнього, отримуємо Var(Z) = 4/45. Завдяки незалежності N дисперсій додаються, а ділення суми на N ділить дисперсію на N²."
  ],
  "\\mathrm{SE}(\\bar{Z}_N)=\\sqrt{\\frac{4}{45N}}",
  [
   "The plot estimates this standard error from the sample variance. Multiplying by 1.96 gives an approximate 95% half-width for a fixed sufficiently large N by the central limit theorem. Successive estimates reuse earlier observations. Pointwise coverage gives no 95% guarantee that an entire path stays within its limits.",
   "Графік оцінює стандартну похибку через вибіркову дисперсію. За центральною граничною теоремою множення на 1,96 дає наближену півширину 95% інтервалу для фіксованого достатньо великого N. Наступні оцінки повторно використовують попередні спостереження. Поточкове покриття не дає 95% гарантії для всієї траєкторії."
  ],
  [
   "How many samples give half the theoretical standard error at N = 250?",
   "Скільки спостережень потрібно, щоб удвічі зменшити теоретичну стандартну похибку порівняно з N = 250?"
  ],
  [
   "Quadruple the sample size to 1000. The theoretical standard error falls from about 0.01886 to 0.00943. A single observed absolute error can still increase when more samples are added.",
   "Збільште обсяг вибірки вчетверо до 1000. Теоретична стандартна похибка спаде приблизно з 0,01886 до 0,00943. В окремій реалізації абсолютна похибка все ж може зрости після додавання спостережень."
  ]
 ]
];

// Coordinates and hit targets share one SVG viewBox. Always keep the axes
// fixed when a series is hidden, so differences remain visually meaningful.
const hues14=['#62d9ff','#ffbc68','#63eeae','#d9acff'];
// Highlight a quantity that the learner can reproduce from this experiment.
// Anchors are in data coordinates. Hidden series never keep their labels.
function landmark15(data,skip){
 const {series:s,stats,lesson:i,line:k,band}=data;
 const v=j=>stats[j][1],p=j=>s[j].pts;
 const f=n=> (n===0?'0':Math.abs(n)>=10000||Math.abs(n)<.001?n.toExponential(2):String(+n.toPrecision(5))).replace(/-/g,'−');
 const tag=(j,pt,name,n)=>skip(j)||!pt?null:[pt[0],pt[1],s[j].c,name+' '+f(n)];
 const last=(j,label)=>tag(j,p(j).at(-1),label,p(j).at(-1)[1]);
 switch(i){
  case 0:return tag(1,[data.input??1.3,v(1)],'fl(x) =',v(1));
  case 1:return tag(0,[k,v(1)],'a / b =',v(1));
  case 2:return last(0,'x₆₀ =');
  case 3:return tag(1,p(1)[0],'m =',v(2));
  case 4:case 5:return tag(2,p(2)[1],'xₙ₊₁ =',v(1));
  case 6:return tag(0,[k,k],'|1/a| =',v(1))||tag(1,[k,-k],'|m| =',v(2));
  case 7:return tag(0,[k,Math.log10(2/3)+3*k],'LU ≈',v(0));
  case 8:return last(2,'SOR ·')||last(1,'GS ·')||last(0,'J ·');
  case 9:return last(0,'λ̂₁₅ =');
  case 10:return tag(2,p(2)[1],'x₁ =',v(0));
  case 11:return k>1?tag(1,[k,v(1)],'x₊ =',v(1))||tag(2,[k,v(2)],'x₋ =',v(2)):tag(0,[k,0],'x =',0);
  case 12:return tag(1,[.95,v(1)],'Pᵤ =',v(1))||tag(2,[.95,v(2)],'P꜀ =',v(2));
  case 13:return tag(0,[.5,v(1)],'S(½) =',v(1));
  case 14:return tag(1,p(1).at(-1),'y =',p(1).at(-1)[1]);
  case 15:return tag(1,p(1)[k-1],'|e₀| =',v(2));
  case 16:return tag(0,p((s.length-1)/2)[1],'Tₙ ≈',v(1));
  case 17:return tag(1,p(1).reduce((a,b)=>a[1]>b[1]?a:b),L('Nodes','Вузли'),v(2));
  case 18:return tag(1,p(1)[1],'y₁ =',v(0));
  case 19:return last(3,'RK4 ·')||last(2,'RK2 ·')||last(1,'yₙ =');
  case 20:return tag(1,p(1).at(-1),'|Δr| =',v(1));
  case 21:return last(0,'y(1) =');
  case 23:return last(0,'u₈ =')||last(1,'u₈ =')||last(2,'u₈ =');
  case 24:return tag(3,p(3)[0],'qᵀb =',v(0));
  case 25:return tag(1,[0,v(0)],'σ₂ =',v(0));
  case 26:return tag(2,p(2)[0],'x₂* =',p(2)[0][1]);
  case 27:return tag(0,[v(0),(v(0)-3)**2],'m =',v(0));
  case 28:return last(1,'y₁₂ =')||last(0,'x₁₂ =');
  case 29:return last(3,'I ≈');
 }
}

function graph14(data,width=650,hidden=new Set()){
 const {series:input,stats,heat,square,band,line,X,Y,lesson:i}=data;
 const series=input.map(s=>({...s}));
 if(i===5){
  const [[u,v],[r,z]]=series[1].pts,[[u1],[root]]=series[2].pts;
  const slope=(z-v)/(r-u),u0=u+.1;
  series[1].pts=curve(Math.max(.7,Math.min(u0,u1,root)-.12),Math.min(2.18,Math.max(u0,u1,root)+.10),t=>slope*(t-root),56);
  series[2].pts=[...series[2].pts,[u0,u0*u0-2]]
 }
 if(i===12){
  const n=series[3].pts.length;
  series.push({name:'',pts:seq(n,k=>{const x=Math.cos(Math.PI*(2*k+1)/(2*n));return [x,1/(1+25*x*x)]}).reverse(),c:2,style:'dots'})
 }
 const W=Math.max(234,Math.min(1120,Math.round(width||580))),mobile=W<430,small=W<320;
 const zoom=i===0||!!band,room=typeof window!=='undefined'&&window.innerHeight||960;
 const natural=Math.round(Math.max(mobile?229:270,Math.min(404,W*(square?.73:.565))))+(zoom?54:0);
 const H=mobile?natural:Math.min(natural,Math.max(square?335:zoom?320:285,room-442));
 const [blue,gold,green,violet]=hues14,white='#f5faff',soft='#bfd5ee',base='#0c1d39';
 const num=t=>Math.round(t*100)/100,round=t=>String(+t.toPrecision(8));
 const fs=small?11.2:mobile?12:13.2;
 const text14=(u,v,label,align='middle',color=soft,size=fs,math=false)=>`<text x="${num(u)}" y="${num(v)}" text-anchor="${align}" style="--fg:${color};--fs:${size}px;--ff:${math?'var(--serif,Georgia,serif)':'var(--sans,Arial,sans-serif)'}">${esc(label)}</text>`;
 const stroke=(d,color,sw=1,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
 const point=(u,v,rad,color,attr='')=>`<circle cx="${num(u)}" cy="${num(v)}" r="${rad}" fill="${color}" ${attr}/>`;
 const dot=(u,v,color,rad=4.6)=>point(u,v,rad+5,color,'opacity=".16"')+point(u,v,rad,color,'stroke="#0c1d39" stroke-width="1.65"');
 const rect=(x,y,w,h,c,r=0,op=1)=>`<rect x="${num(x)}" y="${num(y)}" width="${num(w)}" height="${num(h)}" rx="${r}" fill="${c}" opacity="${op}"/>`;
 const probes=[];data.probe={W,H,points:probes};
 const skip=j=>hidden.has(i===16&&series[j]?.name?-2:j)||(i===12&&j===4&&hidden.has(2))||(i===16&&series[j]?.style==='fill'&&hidden.has(-1))||(i===12&&j===3&&hidden.has(1))||(i===14&&j>1&&(hidden.has(0)||hidden.has(1)))||(i===29&&j===1&&hidden.has(0));
 const label=heat?L('Temperature field','Температурне поле'):[Y,X,...series.filter((s,j)=>!skip(j)).map(s=>s.name).filter(Boolean)].join(', ');
 let out=`<svg xmlns="http://www.w3.org/2000/svg" class="graph14" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}"><defs>${hues14.map((c,j)=>`<linearGradient id="wash14-${j}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c}" stop-opacity=".31"/><stop offset="1" stop-color="${c}" stop-opacity=".04"/></linearGradient>`).join('')}</defs>`;
 if(heat){
  const size=Math.min(W-74,H-30),n=heat.length,u=size/n,ox=(W-size-47)/2,oy=(H-size)/2;
  const ramp=[[25,45,91],[34,89,163],[31,152,203],[43,204,189],[145,230,160],[255,225,126],[255,156,87],[247,87,73]];
  const color=z=>{
   const j=Math.min(1,Math.max(0,z/100))*(ramp.length-1),k=Math.min(ramp.length-2,Math.floor(j));
   return 'rgb('+ramp[k].map((v,m)=>Math.round(v+(ramp[k+1][m]-v)*(j-k))).join(',')+')'
  };
  heat.forEach((row,j)=>row.forEach((z,k)=>{
   const x=ox+u*k,y=oy+u*j;
   out+=rect(x,y,u-.55,u-.55,color(z),num(u*.13));
   probes.push([x+u/2,y+u/2,'('+k+', '+j+')  ·  '+fmt(z),color(z),L('Grid point','Вузол сітки')])
  }));
  // Isotherms are interpolated on edges between adjacent sample centers.
  let contours='';
  for(const level of [10,25,50,75]){
   for(let j=0;j<n-1;j++)for(let k=0;k<n-1;k++){
    const corners=[[k,j],[k+1,j],[k+1,j+1],[k,j+1]],hits=[];
    for(let r=0;r<4;r++){
     const [x,y]=corners[r],[a,b]=corners[(r+1)%4],lo=heat[y][x],hi=heat[b][a];
     if((lo<level)===(hi<level))continue;
     const f=(level-lo)/(hi-lo);
     hits.push([num(ox+u*(x+.5+f*(a-x))),num(oy+u*(y+.5+f*(b-y)))])
    }
    if(hits.length===2)contours+='M'+hits[0]+'L'+hits[1]
   }
  }
  if(contours)out+=stroke(contours,'#08204a',2.5,'opacity=".36"')+stroke(contours,'#fff',1.3,'opacity=".9"');
  const px=ox+size/2,py=oy+size/2,ty=py+size*.24;
  out+='<g class="callout15">'+stroke('M'+px+' '+(py+u*.5)+'V'+ty,white,1.4);
  out+=rect(px-45,ty-1,90,27,'#081933',7,.95)+text14(px,ty+17,'u = '+Number(stats[0][1].toPrecision(4)),'middle',white,fs)+'</g>';
  const sx=ox+size+15;
  for(let k=0;k<120;k++)out+=rect(sx,oy+size*k/120,9,size/120+.4,color(100-100*k/119));
  for(let z of [0,25,50,75,100])out+=text14(sx+14,oy+size*(1-z/100)+4,z,'start');
  out+=point(ox+size/2,oy+size/2,num(u*.43),'none','stroke="#072449" stroke-width="3"')+point(ox+size/2,oy+size/2,num(u*.43),'none','stroke="white" stroke-width="1.5"');
  return out+'</svg>'
 }
 const pts=series.flatMap(s=>s.pts),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 let a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
 if(i===17)c=0;
 if(i===13){c=-2;d=2}
 if(i===2){c=0;d=1}
 if(i===14){c=Math.min(-2,c);d=Math.max(10,d)}
 if(i===9&&d-c<.01)c=3.99;
 if(c===d){c-=.1;d+=.1}
 if(a===b){a-=.1;b+=.1}
 const padY=(d-c)*.07;c-=padY;d+=padY;
 const l=mobile?(i===23?52:i===9?51:45):60,r=W-(mobile?19:24),t=28,bm=H-(zoom?99:46);
 if(square){
  const unit=Math.max((b-a)/(r-l),(d-c)/(bm-t)),cx=(a+b)/2,cy=(c+d)/2;
  a=cx-(r-l)*unit/2;b=cx+(r-l)*unit/2;c=cy-(bm-t)*unit/2;d=cy+(bm-t)*unit/2
 }
 const x=z=>num(l+(z-a)/(b-a)*(r-l)),y=z=>num(bm-(z-c)/(d-c)*(bm-t));
 const path=p=>'M'+p.map(([u,v])=>x(u)+','+y(v)).join('L');
 const wash=(p,j,opacity=1)=>`<path d="${path(p)}Z" fill="url(#wash14-${j})" opacity="${opacity}"/>`;
 const probe=(u,v,color,name)=>probes.push([x(u),y(v),fmt(u)+',  '+fmt(v),color,name,u]);
 // Compare only common abscissas. Exact references are evaluated analytically,
 // so a cursor between samples never invents a numerical iteration.
 if([0,1,6,7,8,9,11,12,13,14,15,18,19,23,28,29].includes(i)){
  data.probe.compare=idx=>{
   const u=probes[idx]?.[5];
   if(!Number.isFinite(u))return null;
   const rows=[];
   series.forEach(({name,c:color,pts:p},j)=>{
    if(!name||skip(j)||i===29&&j<2)return;
    let z;
    if(i===0)z=j?gridRound15(u,stats[0][1]):u;
    else if(i===1&&j===1)z=1;
    else if(i===6)z=j?-u:u;
    else if(i===7)z=j?Math.log10(2)+2*u:Math.log10(2/3)+3*u;
    else if(i===9&&j===1)z=4;
    else if(i===11)z=j===0?0:u>=1?(j===1?1:-1)*Math.sqrt((u-1)*8/3):null;
    else if(i===12&&j===0)z=1/(1+25*u*u);
    else if(i===13&&j===1)z=p[1][1]*Math.min(u,2-u);
    else if(i===18&&j===0)z=Math.exp(-2*u);
    else if(i===19&&j===0)z=Math.exp(u);
    else if(i===29&&j===2)z=1/3;
    else z=p.find(v=>Math.abs(v[0]-u)<1e-9)?.[1];
    if(Number.isFinite(z))rows.push([name,fmt(z),hues14[color],y(z)])
   });
   return rows.length>=2?[X+' = '+(i===0?round(u):fmt(u)),rows]:null
  };
 }

 function ticks(lo,hi,count){
  const raw=(hi-lo)/count,unit=10**Math.floor(Math.log10(raw)),inc=[1,2,2.5,5,10].find(m=>m*unit>=raw)*unit;
  const list=[];for(let j=Math.ceil(lo/inc-1e-8);j<=Math.floor(hi/inc+1e-8)&&list.length<14;j++)list.push(+(j*inc).toPrecision(10));return list
 }
 const tick=z=>(Math.abs(z)>=10000||z&&Math.abs(z)<.001?z.toExponential(1):String(z)).replace(/^-/,'−');
 const xt=ticks(a,b,Math.max(3,Math.min(9,Math.floor((r-l)/(mobile?49:64))))),yt=ticks(c,d,Math.max(4,Math.min(8,Math.floor((bm-t)/38))));
 out+=`<defs><clipPath id="window14"><rect x="${l}" y="${t}" width="${r-l}" height="${bm-t}"/></clipPath></defs>`;
 out+=rect(l,t,r-l,bm-t,'#b5dcff',5,.024);
 for(const u of xt){
  out+=stroke('M'+x(u)+' '+t+'V'+bm,u?'#9bc5fb29':'#92afcf92',u?.85:1.2);
  out+=text14(x(u),bm+19,tick(u))
 }
 for(const v of yt){
  out+=stroke('M'+l+' '+y(v)+'H'+r,v?'#9bc5fb29':'#9bbce19e',v?.85:1.25);
  out+=text14(l-9,y(v)+fs*.35,tick(v),'end',soft,tick(v).length>5?fs-1.2:fs)
 }
 out+=stroke('M'+l+' '+t+'V'+bm+'H'+r,'#a8c4e661',1);
 out+=text14(l,17,Y,'start',white,fs+3,true)+text14((l+r)/2,bm+37,X,'middle',white,fs+3,true);
 if(band){
  out+=rect(x(band[0]),t,Math.max(1,x(band[1])-x(band[0])),bm-t,green,1,.16);
  band.forEach(v=>out+=stroke('M'+x(v)+' '+t+'V'+bm,green,1.2,'opacity=".78"'))
 }
 const focusX=data.input??1.3;
 const lineX=i===0?focusX:i===12?.95:line;
 if(i===0&&!skip(1)){
  const h=stats[0][1],f=stats[1][1],L0=x(Math.max(1,f-h/2)),R0=x(Math.min(2,f+h/2));
  out+=rect(L0,t,R0-L0,bm-t,gold,1,.105);
  out+=stroke('M'+L0+' '+t+'V'+bm+'M'+R0+' '+t+'V'+bm,gold,1,'opacity=".5" stroke-dasharray="3 5"');
  if(!skip(0)){
   for(let k=0;k<=Math.round(1/h);k++){
    const z=1+k*h,lo=Math.max(1,z-h/2),hi=Math.min(2,z+h/2);
    out+=wash([[lo,z],[hi,z],[hi,hi],[lo,lo]],1,z===f?1:.56)
   }
  }
 }
 if(lineX!=null)out+=stroke('M'+x(lineX)+' '+t+'V'+bm,'#e1eeffaf',1.35,'stroke-dasharray="3 5"');
 if((i===2||i===17)&&!skip(0))out+=wash([...series[0].pts,[b,0],[a,0]],0);
 const pair=({11:[1,2,2],12:[0,1,1],13:[0,1,0],18:[0,1,1],19:[0,1,1],24:[1,3,2],29:[0,1,2]})[i];
 if(pair&&!skip(pair[0])&&!skip(pair[1]))out+=wash([...series[pair[0]].pts,...series[pair[1]].pts.slice().reverse()],pair[2],i===29?1:.73);
 if(i===25&&!skip(1))out+=wash(series[1].pts,0,.84);
 if(i===26){
  const sol=series[2].pts[0],k=1/sol[1],scale=Math.abs(x(1)-x(0));
  out+='<g clip-path="url(#window14)">';
  for(const level of [.08,.17,.29,.44,.63,.85,1.1,1.36,1.72,2.15]){
   out+=`<ellipse cx="${x(1)}" cy="${y(sol[1])}" rx="${num(level*scale)}" ry="${num(level*scale/Math.sqrt(k))}" stroke="#92c2ef" stroke-opacity=".34" fill="#98c9ff" fill-opacity=".022" stroke-width="1.05"/>`
  }
  out+='</g>'
 }
 let marks='',front='';
 if(i===12){
  for(let j=0;j<3;j++)if(!skip(j)){
   const v=stats[j][1];front+=dot(x(.95),y(v),hues14[j],3.6);probe(.95,v,hues14[j],series[j].name)
  }
 }
 if(i===0){
  const h=stats[0][1],fl=stats[1][1];
  if(!skip(0)){series[0].pts=curve(1,2,v=>v,128);front+=dot(x(focusX),y(focusX),blue,4.4);probe(focusX,focusX,blue,series[0].name)}
  if(!skip(1)){front+=dot(x(focusX),y(fl),gold,4.2);probe(focusX,fl,gold,series[1].name)}
  if(!skip(0)&&!skip(1))out+=stroke('M'+x(focusX)+' '+y(focusX)+'V'+y(fl),gold,2.7)
 }
 if((i===4||i===5)&&!skip(2)){
  const [[u,v],[s]]=series[2].pts;
  out+=stroke('M'+x(u)+' '+y(0)+'V'+y(v)+'M'+x(s)+' '+y(0)+'V'+y(s*s-2),green,1.4,'stroke-dasharray="3 4"');
  if(!skip(0))front+=point(x(s),y(s*s-2),3.4,blue,'stroke="#0c1d39" stroke-width="1"')
 }
 series.forEach(({name,style,c:ci,pts:p},j)=>{
  if(skip(j))return;
  const color=hues14[ci],dashed=style==='dash',dots=style==='dots'||style==='both';
  const title=name||(i===16?L('Trapezoids','Трапеції'):i===29?'95%':i===12?series[j===3?1:2].name:'');
  if(style==='fill'){
   out+=`<path d="${path(p)}Z" fill="${gold}" fill-opacity="${j%2?.14:.22}" stroke="${gold}" stroke-opacity=".45" stroke-width=".85"/>`;
   out+=stroke(path(p.slice(1,3)),gold,2.3);
   for(const [u,v] of p.slice(1,3)){
    probe(u,v,gold,title);if(series.length<24)marks+=point(x(u),y(v),3.3,gold,'stroke="#0f2343" stroke-width="1"')
   }
   return
  }
  let trace=path(p);
  if(i===0&&j===1){
   const h=stats[0][1],n=Math.round(1/h);trace='M'+x(1)+','+y(1);
   for(let k=0;k<n;k++){
    const at=1+(k+.5)*h,before=1+k*h,after=before+h;
    trace+='H'+x(at)+'M'+x(at)+','+y(after);
    out+=stroke('M'+x(at)+' '+y(before)+'V'+y(after),gold,1.05,'opacity=".48" stroke-dasharray="2 3"');
    if((r-l)/n>21){
     marks+=point(x(at),y(k%2?before:after),3.2,base,`stroke="${gold}" stroke-width="1.45"`);
     marks+=point(x(at),y(k%2?after:before),3.2,gold)
    }
   }
   trace+='H'+x(2)
  }
  if(style!=='dots'){
   const sw=dashed?(i===29?1.35:1.9):p.length>50&&dots?1.85:mobile?2.25:2.6;
   if(!dashed&&p.length<400)out+=stroke(trace,color,sw+4.3,'opacity=".065"');
   out+=stroke(trace,color,sw,dashed?'stroke-dasharray="6 5"':'class="curve14" pathLength="1"')
  }
  p.forEach(([u,v],k)=>{
   const px=x(u),py=y(v);
   if(title)probe(u,v,color,title);
   if(dots){
    const rad=i===12?3.3:p.length>75?1.85:p.length>32?2.4:p.length>17?3.2:p.length>6?3.8:4.8;
    marks+=p.length<=5?dot(px,py,color,rad):point(px,py,rad,color,'stroke="#0f213e" stroke-width="'+(rad<3?.68:1.3)+'"')
   }
   if(i===20&&j===1&&k===p.length-1)front+=dot(px,py,color,5.7);
   if(line!=null&&[1,6,7,11,15].includes(i)&&k>0&&(i!==1||j===0)){
    const [u0,v0]=p[k-1];
    if(u>u0&&(line>u0||k===1&&line===u0)&&line<=u){
     const z=i===11&&j!==0?(j===1?1:-1)*Math.sqrt((line-1)*8/3):v0+(v-v0)*(line-u0)/(u-u0);
     front+=dot(x(line),y(z),color,5);probe(line,z,color,title)
    }
   }
  })
 });

 if(i===24&&!skip(2)&&!skip(0)){
  const [[u,v],[s,z]]=series[2].pts,px=x(u),py=y(v);
  const dx=x(s)-px,dy=y(z)-py,n=Math.hypot(dx,dy);
  if(n>15){
   const l0=series[0].pts[1],dir=(l0[0]*u+l0[1]*v<0?1:-1);
   const qx=dir*l0[0]/2.5,qy=-dir*l0[1]/2.5,h=Math.min(12,n*.4);
   out+=stroke(`M${num(px+qx*h)} ${num(py+qy*h)}l${num(dx*h/n)} ${num(dy*h/n)}l${num(-qx*h)} ${num(-qy*h)}`,white,1.45)
  }
 }
 if(i===20&&!skip(1)){
  const p=series[1].pts;
  for(const f of [.16,.52,.83]){
   const k=Math.max(1,Math.floor((p.length-1)*f)),[u,v]=p[k-1],[s,z]=p[k];
   const dx=x(s)-x(u),dy=y(z)-y(v),ang=Math.atan2(dy,dx)*180/Math.PI;
   front+=`<path d="M-6 -4L3 0L-6 4" transform="translate(${num(x(u)+dx*.62)} ${num(y(v)+dy*.62)}) rotate(${num(ang)})" fill="none" stroke="${gold}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3"/>`
  }
 }
 if(i===21&&!skip(0)){const [s,z]=series[0].pts.at(-1);marks+=dot(x(s),y(z),blue)}
 if(i===29&&!skip(3)&&series[3].pts.length){const [s,z]=series[3].pts.at(-1);front+=dot(x(s),y(z),blue)}
 out+=marks+front;
 // Pick the closest clear label position, including on narrow phone screens.
 const pin=landmark15(data,skip);
 if(pin){
  const [u,v,hue,label]=pin,px=x(u),py=y(v),color=hues14[hue],font=fs+.55;
  const w=Math.min(r-l-8,Math.max(69,Math.round(label.length*font*.596)+22)),h=mobile?26:30;
  let best=Infinity,bx=0,by=0;
  for(const dx of [1,-1,0])for(const dy of [-1,1,0]){
   if(!dx&&!dy)continue;
   const cx=Math.min(r-w-4,Math.max(l+4,px+dx*(w/2+(mobile?15:27))-w/2));
   const cy=Math.min(bm-h-4,Math.max(t+4,py+dy*(h/2+(mobile?18:26))-h/2));
   const vx=Math.max(0,Math.abs(px-cx-w/2)-w/2),vy=Math.max(0,Math.abs(py-cy-h/2)-h/2);
   if(Math.hypot(vx,vy)<12)continue;
   let score=Math.hypot(vx,vy)+(dx&&dy?0:25);
   for(const [sx,sy] of probes)if(sx>cx-6&&sx<cx+w+6&&sy>cy-6&&sy<cy+h+6)score+=24;
   if(score<best){best=score;bx=cx;by=cy}
  }
  if(Number.isFinite(best)){
   const ex=Math.max(bx+10,Math.min(px,bx+w-10)),ey=Math.max(by+5,Math.min(py,by+h-5));
   out+=`<g class="callout15" pointer-events="none">`;
   out+=stroke(`M${px} ${py}L${ex} ${ey}`,color,1.35,'opacity=".86"');
   out+=point(px,py,10,'none',`class="halo15" stroke="${color}" stroke-width="1.2" opacity=".62"`);
   out+=point(px,py,4.6,color,'stroke="#0d1f3d" stroke-width="1.6"');
   out+=rect(bx,by,w,h,'#081a36',8,.97);
   out+=`<rect x="${bx}" y="${by}" width="${w}" height="${h}" rx="8" fill="${color}" fill-opacity=".065" stroke="${color}" stroke-opacity=".7"/>`;
   out+=text14(bx+w/2,by+h/2+font*.35,label,'middle',color,font)+'</g>';
   if(!probes.some(p=>p[0]===px&&p[1]===py))probe(u,v,color,label);
  }
 }

 if(zoom){
  const h=stats[0][1],low=band?band[0]:Math.min(2-h,1+Math.floor((focusX-1)/h)*h),high=band?band[1]:low+h;
  const exact=i===0?focusX:i===3?Math.SQRT2:3,tag=i===0?round(focusX):i===3?'√2':'3';
  const gap=small?39:mobile?46:60,tx=z=>num(gap+(W-2*gap)*(z-low)/(high-low)),ay=H-30;
  const answer=i===0?stats[1][1]:(low+high)/2,cl=i===0?gold:green;
  out+=rect(10,H-56,W-20,51,'#99c1ff',10,.085);
  out+=stroke('M'+gap+' '+ay+'H'+(W-gap),'#a7c0df',1.6);
  out+=stroke('M'+tx(exact)+' '+ay+'H'+tx(answer),gold,4.4);
  for(const limit of [low,high]){
   out+=stroke('M'+tx(limit)+' '+(ay-5)+'v10',cl,2);
   out+=text14(tx(limit),ay+18,round(limit),'middle',white,small?10.9:fs);
   probes.push([tx(limit),ay,round(limit),cl,i===0?L('Grid value','Вузол сітки'):L('Endpoint','Кінець відрізка')])
  }
  if(i===0){
   const middle=(low+high)/2;
   out+=stroke('M'+tx(middle)+' '+(ay-5)+'v10',soft,1.3);
   if(!skip(1))out+=point(tx(answer),ay,7.6,'none',`stroke="${gold}" stroke-width="2.1"`)
  }
  if(i===27&&!skip(1)){
   for(const [u,v] of series[1].pts){
    out+=point(tx(u),ay,4.2,gold,'stroke="#12284a" stroke-width="1.2"');
    probes.push([tx(u),ay,fmt(u)+', '+fmt(v),gold,series[1].name])
   }
  }else if(i!==27&&!skip(1)){
   out+=dot(tx(answer),ay,gold,4.1);
   probes.push([tx(answer),ay,round(answer),gold,series[1].name])
  }
  out+=dot(tx(exact),ay,blue,4.75)+text14(tx(exact),ay-10,tag,'middle',blue,tag.length>=8?Math.min(11.6,fs):fs);
  probes.push([tx(exact),ay,round(exact),blue,i===0?L('Input','Вхідне число'):i===3?L('Root','Корінь'):L('Minimizer','Мінімізатор')])
 }
 return out+'</svg>'
}

function keys14(i,ds,hidden){
 if(ds.heat)return `<span class="heat14">${L('Temperature field','Температурне поле')}</span>`;
 const a=ds.series.map((s,j)=>[s,i===16&&s.name?-2:j]).filter(([s])=>s.name);
 if(i===16)a.push([{name:L("Trapezoids","Трапеції"),style:'fill',c:1},-1]);
 return a.map(([s,j])=>{
   const k=a.length>1?'button':'span',state=k==='button'?`type="button" data-series14="${j}" aria-pressed="${!hidden.has(j)}" title="${L('Toggle curve','Показати або приховати криву')}"`:'';
   return `<${k} ${state}><i class="key-${s.style}" style="color:${hues14[s.c]}"></i><b>${formatIndices(s.name)}</b></${k}>`
 }).join('');
}
function explainer14(i,paper=false){
 const c=theory14[i],q=j=>prose(esc(c[j][lang]));
 const html=`<div class="derivation14"><h3>${esc(c[0][lang])}</h3><p>${q(2)}</p>${mathBlock(c[3])}<p>${q(4)}</p>
 <div class="check14"><b>${L('Predict the result','Передбачте результат')}</b><p>${q(5)}</p><details><summary>${L('Check the reasoning','Перевірити міркування')}</summary><p>${q(6)}</p></details></div>
 ${paper?'':`<a class="jump14" href="#lesson/${i+1}/experiment">${nmGlyph('lab')}${L('Test it on the graph','Перевірити на графіку')} →</a>`}</div>`;
 if(paper)return `<details class="derivationPaper14"><summary>${L("From graph to formula","Від графіка до формули")}</summary>${html}</details>`;
 const k=route()[3]==='2'?2:1;
 return `<div class="sub14"><a href="#lesson/${i+1}/further" ${k===1?'aria-current="page"':''}>${L('Foundations','Теорія методу')}</a><a href="#lesson/${i+1}/further/2" ${k===2?'aria-current="page"':''}>${L('From graph to formula','Від графіка до формули')}</a></div>${k===1?advancedTheory(i,true):html}`;
}
function controls14(i){
 const a=labs[i];
 return `<div class="panel14"><div class="sliders adjustable">
 <label for="variable">${formatIndices(a[lang+2])}</label><output id="value" for="variable"></output>
 <div class="range-wrap"><button class="circle" id="minus" aria-label="${L('Step back','Крок назад')}">−</button>
 <input id="variable" type="range" min="${a[4]}" max="${a[5]}" step="${a[6]}" value="${read('parameter'+i,a[7])}"><button class="circle" id="plus" aria-label="${L('Step forward','Крок уперед')}">+</button></div>
 <div class="sweep-actions"><button id="sweep"></button><button class="circle" id="restore" aria-label="${L('Reset parameter','Відновити параметр')}" title="${L('Reset parameter','Відновити параметр')}">${icon('rotate')}</button></div></div>
 <div id="metrics" aria-live="polite"></div>
 <div class="lab-variants"><span>${L('Compare settings','Порівняти значення')}</span>${contrasts[i].v.map((n,k)=>`<button type="button" data-lab-value="${n}" aria-pressed="false">${compareLabel(i,k)}</button>`).join('')}</div>
 <a href="#lesson/${i+1}/further/2" class="jump14">${nmGlyph("lesson")}${L("Why it works","Як це працює")} →</a></div>`
}
function stage14(i){
 return `<div id="labContent"><div class="layout14">
 <figure class="plot stage14"><div id="key" role="group" aria-label="${L('Visible series','Видимі ряди')}"></div>
 <div class="plot-scroll"><div id="chart"></div></div>
 ${i===0?`<div class="input15"><label for="source15">x = <output id="read15" for="source15">1.3</output></label>
 <input id="source15" aria-label="${L('Input number x','Вхідне число x')}" type="range" min="1" max="2" step="0.0003125" value="1.3">
 <button id="tie15" type="button">${L('Midpoint','Посередині')}</button></div>`:''}
 <figcaption class="probe-hint">${i===0?L('Move x or select the midpoint to try rounding a tie.','Змініть x або виберіть середину, щоб перевірити округлення на межі.'):L('Select a point to inspect it. Use ← → to move.','Виберіть точку на графіку. Рухайтеся клавішами ← →.')}</figcaption></figure>
 ${controls14(i)}
 <div class="explain14"><div><div class="lab-conclusion" id="conclusion" hidden></div><div class="guide14">${prose(esc(theory14[i][1][lang]))}</div></div></div>
 </div></div>`
}

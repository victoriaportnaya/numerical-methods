const chapters13=[
 [
  [
   "Why a difference can lose every useful digit",
   "Як різниця втрачає всі значущі цифри"
  ],
  [
   "The computer first represents the operands, then performs arithmetic on those representations. Even an exact subtraction cannot restore information lost at the first stage. To locate the source of error, keep the mathematical data and their stored values separate.",
   "Комп’ютер спочатку зберігає наближення операндів, а потім виконує дії над ними. Навіть точне віднімання не відновить інформацію, втрачену під час запису. Щоб знайти джерело похибки, розрізняйте математичні дані та їх збережені значення."
  ],
  [
   "Let x and y be distinct positive numbers. Assume each is stored with relative error at most u. Before any further rounding, the relative error of their difference satisfies the following sharp bound.",
   "Нехай x і y — різні додатні числа. Кожне збережено з відносною похибкою не більшою за u. До наступного округлення відносна похибка їх різниці задовольняє таку точну верхню оцінку."
  ],
  "\\frac{|\\Delta d|}{|d|}\\le u\\frac{x+y}{|x-y|}",
  [
   "Write d = x − y. Multiply each operand by one plus its relative perturbation. Subtract the exact difference from the perturbed one. The original terms cancel, leaving only two error terms.",
   "Позначимо d = x − y. Помножимо кожен операнд на одиницю плюс його відносне збурення. Віднімемо точну різницю від збуреної. Початкові доданки скоротяться, залишивши два доданки похибки."
  ],
  "\\Delta d=x\\delta_1-y\\delta_2",
  [
   "The triangle inequality gives the bound. Choosing opposite perturbations u and −u attains it in this model. When x approaches y, the numerator remains large compared with the answer. This amplification is called cancellation.",
   "З нерівності трикутника дістаємо оцінку. Протилежні збурення u та −u дають рівність у цій моделі. Коли x наближається до y, чисельник залишається великим порівняно з відповіддю. Так виникає втрата значущих цифр."
  ],
  [
   "Compute √(1 + t) − 1 for t = 10⁻¹⁶ in binary64. The gap above 1 is about 2.22 × 10⁻¹⁶. Which operation loses the signal?",
   "Обчислимо √(1 + t) − 1 для t = 10⁻¹⁶ у binary64. Відстань від 1 до наступного числа приблизно дорівнює 2,22 × 10⁻¹⁶. На якому кроці зникає сигнал?"
  ],
  [
   "The increment is less than half a gap. Rounding 1 + t to nearest gives 1. The square root then equals 1 and subtraction returns zero. Instead multiply numerator and denominator by the conjugate.",
   "Приріст менший за половину кроку. Округлення 1 + t до найближчого числа дає 1. Корінь теж дорівнює 1, тож віднімання дає нуль. Помножимо чисельник і знаменник на спряжений вираз."
  ],
  "\\sqrt{1+t}-1=\\frac{t}{\\sqrt{1+t}+1}",
  [
   "The numerator now preserves t. Replacing the denominator by 2 introduces only a tiny relative error. The result is about 5 × 10⁻¹⁷. Check it by multiplying by the denominator, without subtracting nearby numbers again.",
   "Тепер чисельник зберігає t. Заміна знаменника на 2 вносить лише малу відносну похибку. Результат приблизно дорівнює 5 × 10⁻¹⁷. Для перевірки помножте його на знаменник, уникаючи повторного віднімання близьких чисел."
  ],
  [
   "For x = 101 and y = 99, how large can the amplification factor be?",
   "Яким може бути коефіцієнт підсилення для x = 101 та y = 99?"
  ],
  [
   "Their sum is 200 and their gap is 2. The factor is 100. Input errors bounded by 10⁻⁵ can give a relative error of 10⁻³.",
   "Сума дорівнює 200, різниця становить 2. Коефіцієнт дорівнює 100. Відносні похибки даних до 10⁻⁵ можуть дати відносну похибку 10⁻³."
  ],
  [
   "Rewrite 1 − cos t for small t. What is the leading term?",
   "Перетворіть 1 − cos t для малих t. Який головний член?"
  ],
  [
   "Use 2 sin²(t/2). Since sin z divided by z tends to 1, the result behaves like t²/2.",
   "Скористайтеся тотожністю 2 sin²(t/2). Оскільки відношення sin z до z прямує до 1, головний член дорівнює t²/2."
  ]
 ],
 [
  [
   "How to measure backward error",
   "Як виміряти зворотну похибку"
  ],
  [
   "Forward error asks how far a computed answer is from the exact one. Backward error asks which nearby data would make that answer exact. A small backward error is particularly useful when the original problem is well conditioned.",
   "Пряма похибка показує відстань від обчисленої відповіді до точної. Зворотна похибка показує, як мало треба змінити дані, щоб відповідь стала точною. Мала зворотна похибка особливо корисна для добре обумовленої задачі."
  ],
  [
   "Consider Ax = b with A invertible and b nonzero. Fix A and allow only b to change. For an approximation z, define the residual r = b − Az. In any vector norm, the minimum relative change to b is",
   "Розглянемо Ax = b з оборотною A та ненульовим b. Зафіксуємо A й дозволимо змінювати лише b. Для наближення z визначимо нев’язку r = b − Az. У довільній векторній нормі найменша відносна зміна b дорівнює"
  ],
  "\\eta=\\frac{\\lVert r\\rVert}{\\lVert b\\rVert}",
  [
   "Indeed, Az = b + Δb forces Δb = −r. There is exactly one admissible perturbation. Also A(x − z) = r. Apply the inverse and bound the norm of the product using the induced matrix norm.",
   "Справді, з Az = b + Δb маємо Δb = −r. Допустиме збурення єдине. Крім того, A(x − z) = r. Застосуємо обернену матрицю й оцінимо норму добутку за допомогою узгодженої операторної норми."
  ],
  "\\frac{\\lVert x-z\\rVert}{\\lVert x\\rVert}\\le\\lVert A^{-1}\\rVert\\lVert A\\rVert\\eta",
  [
   "For the last step use ‖b‖ ≤ ‖A‖ ‖x‖. The two matrix norms form the condition number. The bound covers the worst direction. A particular residual may point in a much safer direction.",
   "На останньому кроці використаємо ‖b‖ ≤ ‖A‖ ‖x‖. Добуток двох матричних норм є числом обумовленості. Оцінка охоплює найгірший напрям. Конкретна нев’язка може мати значно безпечніший напрям."
  ],
  [
   "Take a diagonal matrix with entries 1 and 0.001, right side (1, 0) and trial solution (1, 0.1). Use the maximum norm throughout.",
   "Візьмемо діагональну матрицю з елементами 1 і 0,001, праву частину (1, 0) та пробний розв’язок (1, 1/10). Скрізь використовуйте максимум модулів координат."
  ],
  [
   "The exact vector is (1, 0). Multiplication scales the second coordinate of the trial down to 0.0001. The residual has only this second component, with a negative sign.",
   "Точний вектор дорівнює (1, 0). Після множення друга координата наближення зменшується до 0,0001. Нев’язка має лише цю другу компоненту з від’ємним знаком."
  ],
  "\\kappa_\\infty(A)\\eta=1000\\cdot10^{-4}=0.1",
  [
   "The bound is attained. Moving the same residual to the first coordinate would produce only 0.0001 of forward error. The direction matters as much as the size.",
   "Маємо рівність в оцінці. Перенесення тієї самої нев’язки на першу координату дало б пряму похибку лише 0,0001. Напрям важить так само, як величина."
  ],
  [
   "What residual ratio certifies a relative error of at most 10⁻⁶ here?",
   "Яка відносна нев’язка гарантує відносну похибку не більш як 10⁻⁶?"
  ],
  [
   "Divide the target by 1000. A ratio at most 10⁻⁹ suffices, provided the residual itself is evaluated reliably.",
   "Поділіть цільову точність на 1000. Достатньо відношення до 10⁻⁹, якщо саму нев’язку обчислено надійно."
  ],
  [
   "What changes when b = 0?",
   "Що змінюється за b = 0?"
  ],
  [
   "Relative normalization fails. Use the absolute bound ‖x − z‖ ≤ ‖A⁻¹‖ ‖r‖ or supply an external scale.",
   "Відносне нормування неможливе. Скористайтеся абсолютною оцінкою ‖x − z‖ ≤ ‖A⁻¹‖ ‖r‖ або задайте зовнішній масштаб."
  ]
 ],
 [
  [
   "How a cycle of period two appears",
   "Як виникає цикл періоду два"
  ],
  [
   "An orbit is the list obtained by repeatedly applying a map. A period-two orbit alternates between distinct values a and b. Each is a fixed point of the twice-composed map, but neither is fixed by a single application.",
   "Орбіта — послідовність значень за повторного застосування відображення. Цикл періоду два чергує різні значення a і b. Обидва є нерухомими точками подвійної композиції, але жодне не є нерухомим за один крок."
  ],
  [
   "For g(x) = rx(1 − x) with 3 < r ≤ 4, the two points of the nontrivial two-cycle are the distinct roots of the following quadratic.",
   "Для g(x) = rx(1 − x) за 3 < r ≤ 4 дві точки нетривіального циклу періоду два є різними коренями такого квадратного рівняння."
  ],
  "r^2x^2-r(r+1)x+r+1=0",
  [
   "Expand g(g(x)) − x. Factoring out x and r − 1 − rx removes the two fixed points of g and leaves the displayed quadratic. Its discriminant is r²(r + 1)(r − 3). The new roots separate when r crosses 3.",
   "Розкриємо g(g(x)) − x. Винесення множників x і r − 1 − rx відокремлює дві нерухомі точки g та залишає наведений квадратний тричлен. Його дискримінант дорівнює r²(r + 1)(r − 3). Нові корені розходяться, коли r переходить через 3."
  ],
  "g'(a)g'(b)=4+2r-r^2",
  [
   "The chain rule gives the product on the left. Substitute g′(x) = r(1 − 2x) and use the sum and product of the two roots. Its magnitude is below one precisely for 3 < r < 1 + √6 in this range. The local error contracts every two steps.",
   "За правилом ланцюга маємо добуток ліворуч. Підставимо g′(x) = r(1 − 2x) і використаємо суму й добуток коренів. На заданому проміжку модуль менший за одиницю саме за 3 < r < 1 + √6. Локальна похибка стискається за два кроки."
  ],
  [
   "Set r = 3.2. Should an iteration stop when consecutive values are close?",
   "Візьмемо r = 3,2. Чи варто зупинятися, коли два послідовні значення близькі?"
  ],
  [
   "By the quadratic formula the points are about 0.513045 and 0.799455. Applying g to either produces the other. The two-step multiplier is 4 + 6.4 − 10.24 = 0.16.",
   "За формулою коренів дістаємо приблизно 0,513045 та 0,799455. Застосування g до кожного значення дає інше. Двокроковий множник дорівнює 4 + 6,4 − 10,24 = 0,16."
  ],
  "|x_{n+2}-x_n|\\to 0",
  [
   "Compare the even and odd subsequences separately. Also check that their limits differ, since a fixed point passes the two-step test as well.",
   "Порівнюйте парну й непарну підпослідовності окремо. Перевірте також, чи різні їхні границі, бо нерухома точка теж проходить двокроковий тест."
  ],
  [
   "At r = 3.5 does this two-cycle attract nearby points?",
   "Чи притягує цей цикл близькі точки за r = 3,5?"
  ],
  [
   "The multiplier is 4 + 7 − 12.25 = −1.25. Its magnitude exceeds one, so nearby deviations grow under the second iterate.",
   "Множник дорівнює 4 + 7 − 12,25 = −1,25. Його модуль перевищує одиницю, тож за подвійного відображення малі відхилення зростають."
  ],
  [
   "Why can an exactly initialized unstable fixed point look stable?",
   "Чому нестійка нерухома точка за точного старту може здаватися стійкою?"
  ],
  [
   "An exact fixed point never moves in exact arithmetic. Test attraction with a perturbation, for instance by adding 10⁻⁶ to the start.",
   "За точної арифметики нерухома точка лишається на місці. Перевірте притягання, додавши, наприклад, 10⁻⁶ до початкового значення."
  ]
 ],
 [
  [
   "Bisection with uncertain function values",
   "Бісекція з неточними значеннями функції"
  ],
  [
   "The argument that halves an interval relies on reliable signs. A black-box function might itself use a numerical integral or a sensor measurement. Write F for the reported value and ε for a certified absolute error at the evaluation point.",
   "Міркування про поділ відрізка спирається на достовірні знаки. Значення функції може бути результатом чисельного інтегрування чи вимірювання. Позначимо через F отримане значення, а через ε гарантовану абсолютну похибку в точці обчислення."
  ],
  [
   "Suppose f is continuous on a bracket with verified opposite endpoint signs. At its midpoint c, a reported value with magnitude greater than ε has the correct sign. Otherwise both directions of the next step may be consistent with the data.",
   "Нехай f неперервна на відрізку з перевіреними протилежними знаками на кінцях. У середині c значення з модулем понад ε має правильний знак. В іншому разі обидва напрями наступного кроку можуть узгоджуватися з даними."
  ],
  "F(c)-\\varepsilon\\le f(c)\\le F(c)+\\varepsilon",
  [
   "If this interval is strictly positive or strictly negative, keep the half with a sign change. If it contains zero, assume additionally that f is differentiable and |f′| ≥ m > 0 throughout. Let α denote the root.",
   "Якщо цей проміжок суто додатний або суто від’ємний, залишимо половину зі зміною знака. Якщо він містить нуль, припустимо додатково диференційовність f і нерівність |f′| ≥ m > 0 на всьому відрізку. Позначимо корінь через α."
  ],
  "|c-\\alpha|\\le\\frac{|F(c)|+\\varepsilon}{m}",
  [
   "By the mean value theorem, |f(c)| is at least m times the distance to α. The triangle inequality bounds the same quantity from above. Intersect the resulting neighborhood with the last verified bracket.",
   "За теоремою Лагранжа |f(c)| не менший за добуток m на відстань до α. Нерівність трикутника обмежує ту саму величину зверху. Перетнемо отриманий окіл з останнім перевіреним відрізком."
  ],
  [
   "A calibration has a root in [1, 3]. At c = 2 the display reads 0.003 with error at most 0.005. The slope is at least 0.4 everywhere.",
   "Корінь калібрувального рівняння лежить на [1, 3]. За c = 2 прилад показує 0,003 з похибкою до 0,005. Нахил скрізь не менший за 0,4."
  ],
  [
   "The interval of possible function values is [−0.002, 0.008]. Discarding the right half based on the displayed plus sign could lose the root.",
   "Можливі значення функції утворюють проміжок [−0,002, 0,008]. Якщо відкинути праву половину за знаком показу, можна втратити корінь."
  ],
  "\\frac{0.003+0.005}{0.4}=0.02",
  [
   "Report [1.98, 2.02]. This certifies a tolerance of 0.03 but cannot certify 0.01. A better measurement or stronger information about the slope would help.",
   "Повідомимо відрізок [1,98, 2,02]. Цього досить для допуску 0,03, а для 0,01 гарантії бракує. Потрібне точніше вимірювання або сильніша оцінка похідної."
  ],
  [
   "What if the new reading is −0.007 with the same uncertainty?",
   "Як діяти, якщо новий показ дорівнює −0,007 за тієї самої невизначеності?"
  ],
  [
   "The upper endpoint is −0.002. The sign is strictly negative. For the increasing calibration function keep the right half.",
   "Верхня межа дорівнює −0,002. Знак гарантовано від’ємний. Для зростаючої функції калібрування залиште праву половину."
  ],
  [
   "Why does a sign change alone fail for 1/x on [−1, 1]?",
   "Чому самої зміни знака для 1/x на [−1, 1] замало?"
  ],
  [
   "The function is undefined at zero and never vanishes. Continuity is what converts endpoint signs into existence of a root.",
   "Функція не визначена в нулі й ніде не дорівнює нулю. Саме неперервність перетворює знаки на кінцях на гарантію існування кореня."
  ]
 ],
 [
  [
   "When a Newton step stays on the correct side",
   "Коли крок Ньютона лишається з правильного боку"
  ],
  [
   "Local convergence estimates say little about where to begin. For a convex graph the tangent line lies below the curve. That geometric inequality can turn the choice of a starting endpoint into a proof of convergence.",
   "Локальні оцінки збіжності мало говорять про вибір старту. Для опуклого графіка дотична лежить під кривою. Ця геометрична нерівність дає змогу обґрунтувати збіжність зі спеціально вибраного кінця відрізка."
  ],
  [
   "Let f be twice continuously differentiable on [a, b], with f(a) < 0 < f(b), f′ ≥ m > 0 and 0 ≤ f″ ≤ M. From x₀ = b, Newton iterates decrease toward the unique root α and never cross it.",
   "Нехай f двічі неперервно диференційовна на [a, b], f(a) < 0 < f(b), f′ ≥ m > 0 і 0 ≤ f″ ≤ M. Зі старту x₀ = b ітерації Ньютона спадають до єдиного кореня α і не перетинають його."
  ],
  "0=f(\\alpha)\\ge f(x)+f'(x)(\\alpha-x)",
  [
   "For x ≥ α, move the tangent term to the other side and divide by the positive derivative. Thus the correction is between zero and x − α. Induction gives a decreasing sequence bounded below. Continuity in the update shows its limit must be a root.",
   "Для x ≥ α перенесемо доданок із похідною та поділимо на додатну похідну. Поправка лежить між нулем та x − α. За індукцією маємо спадну обмежену знизу послідовність. Перехід до границі у формулі кроку показує, що границя є коренем."
  ],
  "0\\le x_{n+1}-\\alpha\\le\\frac{M}{2m}(x_n-\\alpha)^2",
  [
   "Taylor’s formula for f(α) around xₙ adds a remainder f″(ξ)(xₙ − α)²/2 to the tangent. Dividing by f′(xₙ) yields the stated bound. It describes the speed once the error is small.",
   "Формула Тейлора для f(α) навколо xₙ додає до дотичної залишок f″(ξ)(xₙ − α)²/2. Поділивши на f′(xₙ), отримуємо наведену оцінку. Вона описує швидкість за малої похибки."
  ],
  [
   "Find √3 using x² − 3 on [1, 2]. Here m = 2 and M = 2, so half the square of the current error bounds the next one.",
   "Знайдемо √3 для x² − 3 на [1, 2]. Тут m = 2 і M = 2, тому половина квадрата поточної похибки обмежує наступну."
  ],
  [
   "Start at 2. Averaging 2 with 3/2 gives 7/4. Its residual x² − 3 is 1/16. Divide by the slope 7/2 to obtain a correction of 1/56.",
   "Почнемо з 2. Середнє між 2 та 3/2 дорівнює 7/4. Нев’язка рівняння x² = 3 становить 1/16. Поділимо її на нахил 7/2 та одержимо поправку 1/56."
  ],
  "x_2=\\frac{7}{4}-\\frac{1}{56}=\\frac{97}{56}",
  [
   "The new residual is 1/3136. Since f′ ≥ 2, the distance to √3 is at most 1/6272. This check uses only the equation and the bracket.",
   "Нова нев’язка дорівнює 1/3136. Оскільки f′ ≥ 2, відстань до √3 не більша за 1/6272. Для перевірки досить рівняння й відрізка."
  ],
  [
   "For an increasing concave function with the same endpoint signs, which endpoint should you try?",
   "Який кінець обрати для зростаючої вгнутої функції з такими самими знаками на кінцях?"
  ],
  [
   "Start on the left. The tangent now lies above the curve. Its zero falls between the current point and the root when the derivative is positive.",
   "Почніть зліва. Дотична тепер лежить над кривою. За додатної похідної її нуль лежить між поточною точкою та коренем."
  ],
  [
   "Test Newton on x³ − 2x + 2 starting at zero. What fails?",
   "Перевірте метод Ньютона для x³ − 2x + 2 зі стартом у нулі. Що порушується?"
  ],
  [
   "The first two iterates are 1 and 0. The derivative changes sign on [0, 1]. The resulting cycle shows why a maximum iteration count is necessary.",
   "Перші дві ітерації дають 1 і 0. Похідна змінює знак на [0, 1]. Отриманий цикл пояснює необхідність обмеження кількості ітерацій."
  ]
 ],
 [
  [
   "Secants and false position",
   "Січні та метод хибного положення"
  ],
  [
   "Both methods draw a line through two points and use its zero. The secant method retains the two most recent points. False position retains endpoints of opposite sign. This difference in memory changes the convergence guarantee.",
   "Обидва методи проводять пряму через дві точки та використовують її нуль. Метод січних зберігає дві останні точки. Метод хибного положення зберігає кінці з протилежними знаками. Вибір точок змінює гарантію збіжності."
  ],
  [
   "Let f be continuous, strictly increasing and strictly convex, with f(a) < 0 < f(b). In exact arithmetic false position keeps b fixed and moves the left endpoint toward the root α.",
   "Нехай f неперервна, строго зростає і є строго опуклою, а f(a) < 0 < f(b). За точної арифметики метод хибного положення зберігає b і наближає лівий кінець до кореня α."
  ],
  "c=\\frac{f(b)a-f(a)b}{f(b)-f(a)}",
  [
   "The coefficients of a and b are positive and sum to one. Thus c is interior. Strict convexity puts the curve strictly below this chord, so f(c) < 0. The left endpoints increase and are bounded above by α.",
   "Коефіцієнти при a і b додатні та в сумі дають одиницю. Отже, c є внутрішньою точкою. Через строгу опуклість графік лежить строго нижче хорди, тому f(c) < 0. Ліві кінці зростають і обмежені зверху числом α."
  ],
  "c-a=\\frac{-f(a)(b-a)}{f(b)-f(a)}",
  [
   "At the limit the increment vanishes. The interval length stays at least b − α > 0 and the denominator stays finite and positive. Hence f at the limiting left endpoint must vanish.",
   "У границі приріст зникає. Довжина відрізка не менша за b − α > 0, а знаменник залишається скінченним і додатним. Отже, значення f у граничній лівій точці мусить бути нульовим."
  ],
  [
   "Compare the first two updates for f(x) = x² − 2 starting with 0 and 2. The first line has slope 2 and cuts the axis at 1.",
   "Порівняємо перші два оновлення для f(x) = x² − 2 зі стартом 0 та 2. Перша пряма має нахил 2 і перетинає вісь у точці 1."
  ],
  [
   "With the pair 1 and 2, function values are −1 and 2. The next zero is 4/3. False position retains 2. The secant method now uses 1 and 4/3, both on the negative side.",
   "Для пари 1 і 2 значення функції дорівнюють −1 і 2. Наступний нуль дорівнює 4/3. Метод хибного положення зберігає 2. Метод січних тепер бере 1 та 4/3 з одного від’ємного боку."
  ],
  "x_{\\mathrm{sec}}=\\frac{10}{7},\\quad x_{\\mathrm{fp}}=\\frac{7}{5}",
  [
   "The secant crosses the root. False position stays below it. A bracket protects the sign information, but its width need not approach zero. Use bisection periodically if width is your certificate.",
   "Січна переходить через корінь. Метод хибного положення лишається нижче нього. Відрізок зберігає інформацію про знак, проте його ширина може не прямувати до нуля. Якщо потрібна гарантія за шириною, періодично робіть бісекцію."
  ],
  [
   "Recompute the secant slope through 1 and 4/3.",
   "Знайдіть нахил січної через 1 і 4/3."
  ],
  [
   "The change of function values is 7/9 over a distance of 1/3. The slope is 7/3, hence the correction from 1 is 3/7.",
   "Зміна значень функції дорівнює 7/9 на відстані 1/3. Нахил становить 7/3, тож поправка від 1 дорівнює 3/7."
  ],
  [
   "What happens for the pair −1 and 1 in this same equation?",
   "Що станеться для пари −1 та 1 у цьому рівнянні?"
  ],
  [
   "Both values equal −1. The chord is horizontal. Find a different pair before dividing by the difference of function values.",
   "Обидва значення дорівнюють −1. Хорда горизонтальна. Виберіть іншу пару, перш ніж ділити на різницю значень функції."
  ]
 ],
 [
  [
   "Row operations and the determinant",
   "Рядкові операції та визначник"
  ],
  [
   "At column k elimination selects a nonzero pivot, divides each entry beneath it by the pivot, then subtracts that multiple of the pivot row. Apply every operation to the right side too. Each transformation has an inverse, so the solution set is preserved.",
   "У стовпці k вибираємо ненульовий головний елемент, ділимо на нього кожний елемент під ним і віднімаємо відповідне кратне головного рядка. Так само змінюємо праву частину. Кожне перетворення оборотне, тож множина розв’язків зберігається."
  ],
  [
   "Suppose elimination uses s row exchanges and row additions, without scaling rows. If U is the resulting upper triangular matrix, its diagonal gives the determinant up to a sign.",
   "Нехай виключення використовує s перестановок пар рядків та додавання кратних рядків без масштабування. Діагональ отриманої верхньої трикутної матриці U визначає детермінант з точністю до знака."
  ],
  "\\det A=(-1)^s\\prod_{i=1}^n u_{ii}",
  [
   "By multilinearity a row addition introduces an extra determinant with two proportional rows. That term vanishes. Each exchange reverses the sign. In the permutation expansion for U only the identity can contribute because entries below the diagonal vanish.",
   "За полілінійністю додавання кратного рядка породжує додатковий визначник із двома пропорційними рядками. Він нульовий. Кожний обмін змінює знак. У розкладі визначника U за перестановками лише тотожна перестановка може дати ненульовий внесок через нулі під діагоналлю."
  ],
  "|a_{ik}|\\le |a_{kk}|\\Rightarrow|m_{ik}|\\le1",
  [
   "Partial pivoting chooses a largest magnitude in the active column. Dividing by that nonzero value proves the multiplier bound. The bound is local. Entries in later columns can still grow after many updates.",
   "Частковий вибір бере найбільший модуль в активному стовпці. Ділення на цей ненульовий елемент доводить оцінку множника. Оцінка локальна. Після багатьох оновлень елементи наступних стовпців усе ще можуть зростати."
  ],
  [
   "Solve x + 2y = 5 and 3x + 4y = 11. Compute the determinant from the same work.",
   "Розв’яжіть x + 2y = 5 та 3x + 4y = 11. Знайдіть визначник із тих самих обчислень."
  ],
  [
   "Swap the equations. Subtract one third of the new first row from the second. The x terms cancel, the y coefficient is 2 − 4/3 and the right side is 5 − 11/3.",
   "Поміняйте рівняння місцями. Відніміть третину нового першого рядка від другого. Доданки з x зникають, коефіцієнт при y становить 2 − 4/3, а права частина дорівнює 5 − 11/3."
  ],
  "\\frac{2}{3}y=\\frac{4}{3},\\quad \\det A=-3\\cdot\\frac{2}{3}",
  [
   "Thus y = 2 and substitution gives x = 1. The determinant is −2, agreeing with direct expansion. Forgetting the swap would produce the wrong sign even with a correct solution.",
   "Отже, y = 2, а підстановка дає x = 1. Визначник дорівнює −2, що збігається з прямим розкладом. Якщо пропустити обмін, знак буде хибним навіть за правильного розв’язку."
  ],
  [
   "If a pivot row is divided by 5, how does the determinant change?",
   "Як зміниться визначник, якщо поділити головний рядок на 5?"
  ],
  [
   "It is divided by 5. Multiply the final diagonal product by 5 to undo this scaling, also accounting for any exchanges.",
   "Він ділиться на 5. Помножте підсумковий добуток діагональних елементів на 5 і врахуйте знак перестановок."
  ],
  [
   "Does a tiny determinant imply poor conditioning?",
   "Чи означає малий визначник погану обумовленість?"
  ],
  [
   "No. The matrix 0.01 I of size ten has determinant 10⁻²⁰ and condition number one in the Euclidean norm.",
   "Ні. Матриця 0,01 I розміру десять має визначник 10⁻²⁰ і число обумовленості один у евклідовій нормі."
  ]
 ],
 [
  [
   "When LU exists without exchanges",
   "Коли існує LU без перестановок"
  ],
  [
   "An LU factorization stores the elimination history. With ones on the diagonal of L, the factors have a fixed scaling. A leading principal block consists of the first k rows and first k columns.",
   "Розклад LU зберігає історію виключення. Одиниці на діагоналі L фіксують масштаб множників. Головний кутовий блок утворюють перші k рядків і перші k стовпців."
  ],
  [
   "A nonsingular square matrix has a unique factorization A = LU with unit lower triangular L and upper triangular U exactly when every leading principal determinant Dₖ is nonzero. Put D₀ = 1.",
   "Невироджена квадратна матриця має єдиний розклад A = LU з одиничною діагоналлю нижньої трикутної L та верхньою трикутною U тоді й лише тоді, коли всі кутові мінори Dₖ ненульові. Покладемо D₀ = 1."
  ],
  "u_{kk}=\\frac{D_k}{D_{k-1}}",
  [
   "If the factorization exists, triangularity makes the leading block the product of the corresponding leading factors. Its determinant is the product of the first k pivots. Taking consecutive ratios proves the formula.",
   "Якщо розклад існує, через трикутність кутовий блок є добутком відповідних кутових блоків множників. Його визначник дорівнює добутку перших k головних елементів. Відношення послідовних добутків дає формулу."
  ],
  "L_2^{-1}L_1=U_2U_1^{-1}",
  [
   "Conversely, after k − 1 successful eliminations the next pivot equals this ratio by the same determinant argument. Induction prevents breakdown. For uniqueness compare two factorizations. The displayed matrix is both unit lower and upper triangular, hence the identity.",
   "Навпаки, після k − 1 успішних виключень наступний головний елемент дорівнює цьому відношенню за тим самим міркуванням із визначниками. Індукція гарантує всі кроки. Для єдиності порівняємо два розклади. Наведена матриця водночас нижня трикутна з одиничною діагоналлю та верхня трикутна, отже одинична."
  ],
  [
   "Take three equations with diagonal 2, neighboring diagonals −1 and all other entries zero. Find all pivots without forming the inverse.",
   "Візьміть три рівняння з діагоналлю 2, сусідніми діагоналями −1 і нулями решти елементів. Знайдіть усі головні елементи без обчислення оберненої матриці."
  ],
  [
   "Expansion along the last row gives Dₖ = 2Dₖ₋₁ − Dₖ₋₂. Starting from 1 and 2 gives 3 and 4. Taking ratios gives the pivots.",
   "Розклад за останнім рядком дає Dₖ = 2Dₖ₋₁ − Dₖ₋₂. Починаємо з 1 та 2 і отримуємо 3 та 4. Відношення дають головні елементи."
  ],
  "u_{11}=2,\\quad u_{22}=\\frac{3}{2},\\quad u_{33}=\\frac{4}{3}",
  [
   "Only one multiplier per column is needed. Each pivot update takes constant work, so this tridiagonal factorization costs linear time. A dense implementation would waste the zeros.",
   "У кожному стовпці потрібен лише один множник. Обчислення наступного головного елемента потребує сталої кількості дій, тому розклад тридіагональної матриці має лінійну складність. Щільна реалізація марнувала б роботу на нулях."
  ],
  [
   "What is the fourth pivot for the same pattern?",
   "Який четвертий головний елемент за такої самої структури?"
  ],
  [
   "The recurrence gives 2 × 4 − 3 = 5. The ratio is 5/4.",
   "Рекурентне співвідношення дає 2 × 4 − 3 = 5. Відношення дорівнює 5/4."
  ],
  [
   "Give an invertible matrix for which the first step fails.",
   "Наведіть оборотну матрицю, для якої перший крок неможливий."
  ],
  [
   "Exchange the two rows of the 2 × 2 identity. Its first pivot is zero but the determinant is −1. A row exchange repairs the factorization.",
   "Поміняйте місцями рядки одиничної матриці розміру 2 × 2. Перший головний елемент нульовий, а визначник дорівнює −1. Обмін рядків усуває проблему."
  ]
 ],
 [
  [
   "The exact convergence criterion for a stationary iteration",
   "Точний критерій збіжності стаціонарної ітерації"
  ],
  [
   "A splitting A = M − N with invertible M replaces one difficult solve by repeated easy solves with M. The iteration matrix B = M⁻¹N describes how the error moves. Its spectral radius is the largest modulus of its eigenvalues.",
   "Розщеплення A = M − N з оборотною M замінює одну складну систему послідовністю простіших систем з M. Матриця ітерації B = M⁻¹N описує зміну похибки. Спектральний радіус — найбільший модуль її власних значень."
  ],
  [
   "Assume A is nonsingular. The iteration Mxₖ₊₁ = Nxₖ + b converges to the solution for every starting vector exactly when the spectral radius of B is less than one.",
   "Нехай A невироджена. Ітерація Mxₖ₊₁ = Nxₖ + b збігається до розв’язку для кожного початкового вектора тоді й лише тоді, коли спектральний радіус B менший за одиницю."
  ],
  "e_{k+1}=Be_k,\\quad e_k=B^ke_0",
  [
   "Subtract the equation satisfied by the exact solution. An eigenvector with eigenvalue of modulus at least one cannot decay. For a complex eigenvector, at least one of its real and imaginary parts fails to decay under a real matrix.",
   "Віднімемо рівняння точного розв’язку. Власний вектор із власним значенням модуля не менш як один не може згаснути. Для комплексного власного вектора принаймні одна з його дійсної та уявної частин не згасає під дією дійсної матриці."
  ],
  "(\\lambda I+N_0)^k=\\sum_{j=0}^{k} c_{kj}\\lambda^{k-j}N_0^j",
  [
   "For sufficiency, expand a Jordan block by the binomial theorem with binomial coefficients cₖⱼ. In each block the nilpotent part N₀ has only finitely many nonzero powers. Each surviving coefficient grows at most polynomially times a decaying exponential. Blocks at zero vanish after finitely many steps. Transforming back preserves convergence.",
   "Для достатності розкладемо степінь жорданового блока за біномом Ньютона з біноміальними коефіцієнтами cₖⱼ. Нільпотентна частина N₀ кожного блока має лише скінченну кількість ненульових степенів. Кожен відповідний коефіцієнт обмежений добутком полінома на спадну експоненту. Блоки для нуля зникають за скінченну кількість кроків. Обернена заміна базису зберігає збіжність."
  ],
  [
   "Compare Jacobi and Gauss–Seidel for 2x + y = 3 and x + 2y = 3. The solution is (1, 1).",
   "Порівняйте методи Якобі та Гауса — Зейделя для 2x + y = 3 та x + 2y = 3. Розв’язок дорівнює (1, 1)."
  ],
  [
   "Jacobi exchanges the two errors and multiplies each by −1/2. In Gauss–Seidel the new x error is −eᵧ/2 and the new y error uses that updated value, giving eᵧ/4.",
   "Метод Якобі міняє дві похибки місцями й множить кожну на −1/2. У методі Гауса — Зейделя нова похибка x дорівнює −eᵧ/2, а нова похибка y використовує вже оновлене значення й дорівнює eᵧ/4."
  ],
  "\\rho(B_J)=\\frac{1}{2},\\quad \\rho(B_G)=\\frac{1}{4}",
  [
   "The second sweep matrix is triangular with diagonal 0 and 1/4. Its asymptotic factor is smaller in this example. Jacobi allows simultaneous updates of both coordinates.",
   "Матриця другого методу трикутна з діагоналлю 0 і 1/4. У цьому прикладі її асимптотичний множник менший. Натомість у методі Якобі обидві координати можна оновлювати одночасно."
  ],
  [
   "Can the error grow on one step despite convergence?",
   "Чи може похибка зрости на одному кроці попри збіжність?"
  ],
  [
   "Yes. The map (x,y) ↦ (10y,0) sends (0,1) to (10,0) and then to zero. The square of its matrix vanishes.",
   "Так. Відображення (x,y) ↦ (10y,0) переводить (0,1) у (10,0), а тоді в нуль. Квадрат матриці нульовий."
  ],
  [
   "What does SOR with relaxation parameter one do?",
   "Що дає SOR із параметром релаксації один?"
  ],
  [
   "The old coordinate gets weight zero and the fresh Gauss–Seidel value gets weight one. The methods coincide.",
   "Стара координата отримує вагу нуль, а нове значення Гауса — Зейделя вагу один. Методи збігаються."
  ]
 ],
 [
  [
   "Certifying an approximate eigenvalue",
   "Як перевірити наближене власне значення"
  ],
  [
   "The sign of a power iterate may flip at each multiplication. A stopping rule based on the distance between successive vectors then becomes unreliable. Instead test the defining equation directly using a candidate eigenvalue μ and a unit vector v.",
   "Знак вектора у степеневому методі може змінюватися за кожного множення. Тоді відстань між послідовними векторами є ненадійним критерієм зупинки. Перевіримо безпосередньо означення, взявши наближене власне значення μ та одиничний вектор v."
  ],
  [
   "For a real symmetric matrix A there is an eigenvalue within Euclidean distance ‖r‖ of μ, where r = Av − μv. No separation between eigenvalues is required for this statement.",
   "Для дійсної симетричної матриці A знайдеться власне значення на відстані не більш як ‖r‖ від μ, де r = Av − μv і норма евклідова. Для цього твердження не потрібна відокремленість власних значень."
  ],
  "\\min_j|\\lambda_j-\\mu|\\le\\lVert r\\rVert_2",
  [
   "Expand v in an orthonormal eigenbasis with coefficients cⱼ. Their squares sum to one. Applying A − μI multiplies each component by its own signed distance from μ.",
   "Розкладемо v за ортонормованим власним базисом із коефіцієнтами cⱼ. Сума їхніх квадратів дорівнює одиниці. Дія A − μI множить кожну компоненту на відповідну різницю власного значення та μ."
  ],
  "\\lVert r\\rVert_2^2=\\sum_j c_j^2(\\lambda_j-\\mu)^2",
  [
   "This weighted average is at least the smallest squared distance. Taking square roots proves the claim. It certifies proximity to some eigenvalue. Identifying the dominant one requires more information.",
   "Це зважене середнє не менше за найменший квадрат відстані. Добування кореня доводить твердження. Воно гарантує близькість до певного власного значення. Для ідентифікації домінантного потрібні додаткові відомості."
  ],
  [
   "Take diagonal entries 5 and 2. Let v = (4/5, 3/5). Evaluate the Rayleigh quotient and its residual.",
   "Візьмемо діагональні елементи 5 і 2 та v = (4/5, 3/5). Обчислимо частку Релея й нев’язку."
  ],
  [
   "Weight 5 by 16/25 and 2 by 9/25. This gives μ = 98/25. The two differences from μ are 27/25 and −48/25.",
   "Помножимо 5 на 16/25, а 2 на 9/25. Після додавання μ = 98/25. Різниці власних значень та μ дорівнюють 27/25 і −48/25."
  ],
  "\\lVert r\\rVert_2=\\frac{36}{25}",
  [
   "The nearest eigenvalue is 5, at distance 27/25. The bound is conservative. Another power step multiplies the ratio of the second to the first coordinate by 2/5.",
   "Найближче власне значення 5 лежить на відстані 27/25. Оцінка має запас. Наступний степеневий крок помножить відношення другої координати до першої на 2/5."
  ],
  [
   "What if v starts at (0,1)?",
   "Що буде за старту v = (0,1)?"
  ],
  [
   "The residual for μ = 2 is exactly zero. Multiplication never creates the missing first component. The dominant direction remains invisible.",
   "Нев’язка для μ = 2 точно нульова. Множення не створює відсутньої першої компоненти. Домінантний напрям лишається невидимим."
  ],
  [
   "Why normalize v?",
   "Навіщо нормувати v?"
  ],
  [
   "Rescaling v also rescales the residual. For arbitrary nonzero v divide its residual norm by ‖v‖ before applying the test.",
   "Масштабування v змінює й нев’язку. Для довільного ненульового v перед перевіркою поділіть норму нев’язки на ‖v‖."
  ]
 ],
 [
  [
   "A convergence radius for vector Newton iteration",
   "Радіус збіжності векторного методу Ньютона"
  ],
  [
   "For a system F(x) = 0 the derivative is a linear map represented by the Jacobian J. Solving Js = −F removes the linear part of the residual. We now quantify the part left by curvature.",
   "Для системи F(x) = 0 похідна є лінійним відображенням, представленим матрицею Якобі J. Розв’язавши Js = −F, усуваємо лінійну частину нев’язки. Оцінимо залишок, спричинений кривиною."
  ],
  [
   "On a ball centered at a root α suppose ‖J(x)⁻¹‖ ≤ B and ‖J(x) − J(y)‖ ≤ L‖x − y‖. In a compatible norm the full Newton step satisfies",
   "У кулі з центром у корені α нехай ‖J(x)⁻¹‖ ≤ B та ‖J(x) − J(y)‖ ≤ L‖x − y‖. В узгодженій нормі повний крок Ньютона задовольняє оцінку"
  ],
  "\\lVert x^+-\\alpha\\rVert\\le\\frac{BL}{2}\\lVert x-\\alpha\\rVert^2",
  [
   "Put e = x − α. Along the segment from α to x, integrate the derivative of F(α + te). This gives F(x) as the average Jacobian acting on e. Subtract that expression from J(x)e.",
   "Покладемо e = x − α. Уздовж відрізка від α до x проінтегруємо похідну F(α + te). Так отримаємо F(x) як дію середнього якобіана на e. Віднімемо цей вираз від J(x)e."
  ],
  "J(x)e-F(x)=\\int_0^1[J(x)-J(\\alpha+te)]e\\,dt",
  [
   "The integrand has norm at most L(1 − t)‖e‖². Integration contributes one half. Multiply by the inverse Jacobian to recover the new error. If BL‖e₀‖ < 2 inside the ball, errors shrink and all steps stay inside.",
   "Норма підінтегрального виразу не перевищує L(1 − t)‖e‖². Інтегрування дає множник 1/2. Множення на обернений якобіан дає нову похибку. Якщо всередині кулі BL‖e₀‖ < 2, похибки спадають і всі кроки лишаються в кулі."
  ],
  [
   "Intersect the unit circle with the line x = y, starting from (1,1). Take F = (x² + y² − 1, x − y).",
   "Знайдемо перетин одиничного кола з прямою x = y зі старту (1,1). Візьмемо F = (x² + y² − 1, x − y)."
  ],
  [
   "The second row gives equal corrections. The first gives 2s₁ + 2s₂ = −1. Both corrections equal −1/4, so the new point is (3/4, 3/4).",
   "Другий рядок дає рівні поправки. Перший дає 2s₁ + 2s₂ = −1. Обидві поправки дорівнюють −1/4, тому нова точка є (3/4, 3/4)."
  ],
  "2\\left(\\frac{3}{4}\\right)^2-1=\\frac{1}{8}",
  [
   "At the next step the two partial derivatives are 3/2. Each correction is −1/24, giving coordinates 17/24 and a circle residual of 1/288. The linear equation stays exact throughout.",
   "На наступному кроці обидві частинні похідні дорівнюють 3/2. Кожна поправка становить −1/24. Координати дорівнюють 17/24, а нев’язка кола — 1/288. Лінійне рівняння весь час виконується точно."
  ],
  [
   "Where does this Jacobian become singular?",
   "Де цей якобіан стає виродженим?"
  ],
  [
   "Its determinant is −2(x + y). The entire line y = −x is singular, including the origin.",
   "Визначник дорівнює −2(x + y). Уся пряма y = −x складається з особливих точок, зокрема й початок координат."
  ],
  [
   "For B = 3, L = 2 and initial error 0.1, bound two successive errors.",
   "Для B = 3, L = 2 і початкової похибки 0,1 оцініть дві наступні похибки."
  ],
  [
   "The constant is 3. The first error is at most 0.03 and the second at most 3 × 0.03² = 0.0027.",
   "Стала дорівнює 3. Перша похибка не перевищує 0,03, а друга — 3 × 0,03² = 0,0027."
  ]
 ],
 [
  [
   "Symmetry, damping and volume in the Lorenz flow",
   "Симетрія, згасання й об’єм у потоці Лоренца"
  ],
  [
   "The Lorenz vector field has components σ(y − x), x(ρ − z) − y and xy − βz. Solving for its zeros finds stationary states. Following an initial cloud of points asks a different question about the dynamics near and between those states.",
   "Поле Лоренца має компоненти σ(y − x), x(ρ − z) − y та xy − βz. Нулі поля визначають стаціонарні стани. Рух початкової хмари точок описує динаміку поблизу цих станів і між ними."
  ],
  [
   "For positive σ and β, a small volume transported by the exact flow contracts exponentially while the flow exists. Its contraction rate is independent of ρ.",
   "Для додатних σ і β малий об’єм, перенесений точним потоком, стискається експоненційно впродовж існування потоку. Швидкість стискання не залежить від ρ."
  ],
  "V(t)=V(0)e^{-(\\sigma+1+\\beta)t}",
  [
   "A short step maps an infinitesimal displacement through I + hJ plus terms of higher order. Expand its determinant by columns. Terms linear in h select one column of J and identity columns elsewhere, giving the sum of diagonal entries.",
   "За короткий крок нескінченно мале зміщення перетворюється матрицею I + hJ з доданками вищого порядку. Розкладемо визначник за стовпцями. Лінійні за h члени вибирають один стовпець J та решту з одиничної матриці, даючи суму діагональних елементів."
  ],
  "\\frac{dV}{dt}=(-\\sigma-1-\\beta)V",
  [
   "Differentiate each component with respect to its own coordinate. The three diagonal derivatives are −σ, −1 and −β. Divide the volume change by h and take the limit. Integrating this scalar equation gives the formula.",
   "Продиференціюємо кожну компоненту за власною координатою. Діагональні похідні дорівнюють −σ, −1 та −β. Поділимо зміну об’єму на h й перейдемо до границі. Інтегрування скалярного рівняння дає формулу."
  ],
  [
   "Use σ = 10, β = 8/3 and t = 0.1. How much of the initial volume remains?",
   "Нехай σ = 10, β = 8/3 та t = 0,1. Яка частина початкового об’єму залишається?"
  ],
  [
   "Add the rates to obtain 41/3. Multiply by the elapsed time before exponentiating. A single linear approximation 1 − 41/30 would incorrectly predict a negative factor.",
   "Додаємо швидкості й отримуємо 41/3. Множимо на час перед обчисленням експоненти. Одне лінійне наближення 1 − 41/30 помилково дало б від’ємний множник."
  ],
  "\\frac{V(0.1)}{V(0)}=e^{-41/30}\\approx0.255",
  [
   "About one quarter remains. A volume can shrink while one direction stretches. This calculation alone establishes neither chaos nor attraction to a particular equilibrium.",
   "Лишається близько чверті. Об’єм може стискатися, навіть коли один напрям розтягується. Один цей розрахунок не доводить ані хаотичності, ані притягання до конкретної рівноваги."
  ],
  [
   "How does the field change under (x,y,z) ↦ (−x,−y,z)?",
   "Як змінюється поле за перетворення (x,y,z) ↦ (−x,−y,z)?"
  ],
  [
   "The first two components reverse sign and the third stays fixed. A reflected trajectory is another solution, which explains the paired nonzero equilibria.",
   "Перші дві компоненти змінюють знак, третя залишається незмінною. Віддзеркалена траєкторія теж є розв’язком, що пояснює парність ненульових рівноваг."
  ],
  [
   "Find the volume half-life for the same parameters.",
   "Знайдіть час зменшення об’єму вдвічі для тих самих параметрів."
  ],
  [
   "Set the exponential equal to 1/2. Taking logarithms gives 3 ln 2 / 41, about 0.0507 time units.",
   "Прирівняйте експоненту до 1/2. Логарифмування дає 3 ln 2 / 41, приблизно 0,0507 одиниці часу."
  ]
 ],
 [
  [
   "Evaluating an interpolant in barycentric form",
   "Обчислення інтерполянта в барицентричній формі"
  ],
  [
   "An interpolating polynomial is uniquely determined by its values at distinct nodes once its degree is bounded by the number of nodes minus one. Evaluating it repeatedly need not involve expanding powers or solving a Vandermonde system.",
   "Значення у різних вузлах однозначно визначають інтерполяційний многочлен, якщо його степінь менший за кількість вузлів. Для повторних обчислень можна обійтися без розкриття степенів і розв’язання системи Вандермонда."
  ],
  [
   "Let ω(x) be the product of all factors x − xⱼ and define wⱼ = 1/ω′(xⱼ). At any x distinct from every node, the polynomial interpolating the values yⱼ equals the following quotient.",
   "Нехай ω(x) є добутком усіх множників x − xⱼ, а wⱼ = 1/ω′(xⱼ). У точці x, відмінній від усіх вузлів, інтерполянт значень yⱼ дорівнює такій частці."
  ],
  "p(x)=\\frac{\\sum_j w_j y_j/(x-x_j)}{\\sum_j w_j/(x-x_j)}",
  [
   "Differentiate the node product at xⱼ. Only the term differentiating its zero factor survives. Cancel that factor in ω(x) to obtain the jth Lagrange basis polynomial.",
   "Продиференціюємо вузловий добуток у xⱼ. Виживає лише доданок із похідною нульового множника. Скоротимо цей множник в ω(x), щоб дістати j-й базисний многочлен Лагранжа."
  ],
  "\\ell_j(x)=\\frac{w_j\\omega(x)}{x-x_j}",
  [
   "The sum of the basis polynomials equals one because it interpolates the constant one. Divide the Lagrange expansion by this sum and cancel ω. The same uniqueness follows because a degree n difference with n + 1 distinct zeros vanishes identically.",
   "Сума базисних многочленів дорівнює одиниці, бо інтерполює сталу одиницю. Поділимо розклад Лагранжа на цю суму та скоротимо ω. Однозначність випливає з того, що різниця степеня не вище n з n + 1 різними нулями тотожно нульова."
  ],
  [
   "Use nodes −1, 0, 1 with values 1, 0, 1. Evaluate at 1/2 without expanding the polynomial.",
   "Для вузлів −1, 0, 1 зі значеннями 1, 0, 1 обчисліть значення в 1/2 без розкриття многочлена."
  ],
  [
   "The products of the other differences are 2, −1, 2. Invert and scale all weights by two to obtain 1, −2, 1. Dividing by the three distances gives 2/3, −4, −2.",
   "Добутки решти різниць дорівнюють 2, −1, 2. Обернемо їх та помножимо всі ваги на два. Отримаємо 1, −2, 1. Ділення на відповідні різниці дає 2/3, −4, −2."
  ],
  "p(1/2)=\\frac{2/3-2}{2/3-4-2}=\\frac{1}{4}",
  [
   "The answer agrees with x². After quadratic setup work, each evaluation costs only linear work in the number of nodes. At an exact node return the stored value directly.",
   "Результат збігається з x². Після підготовки квадратичної складності кожне обчислення потребує лише лінійної кількості дій. У самому вузлі одразу повертайте збережене значення."
  ],
  [
   "Why may all weights be multiplied by the same nonzero constant?",
   "Чому всі ваги можна домножити на одну ненульову сталу?"
  ],
  [
   "Both numerator and denominator gain the same factor. This freedom helps keep weights within a representable range.",
   "Чисельник і знаменник набувають спільного множника. Так можна втримувати ваги в діапазоні машинних чисел."
  ],
  [
   "If the middle value increases by 0.1, how does the result at 1/2 change?",
   "Як зміниться результат у 1/2, якщо середнє значення зросте на 0,1?"
  ],
  [
   "The normalized middle weight is −4 divided by −16/3, or 3/4. The change is 0.075.",
   "Нормована середня вага дорівнює −4, поділеному на −16/3, тобто 3/4. Зміна дорівнює 0,075."
  ]
 ],
 [
  [
   "How the spline equations become a tridiagonal system",
   "Як рівняння сплайна утворюють тридіагональну систему"
  ],
  [
   "A cubic spline is twice continuously differentiable and cubic at most on each subinterval. Its second derivative is therefore piecewise linear. This suggests solving for knot curvatures Mᵢ instead of four coefficients per interval.",
   "Кубічний сплайн двічі неперервно диференційовний і на кожному відрізку має степінь не вище трьох. Його друга похідна кусково-лінійна. Тому зручно шукати значення Mᵢ другої похідної у вузлах замість чотирьох коефіцієнтів на кожному відрізку."
  ],
  [
   "For equally spaced knots with spacing h > 0, set dᵢ = (yᵢ₊₁ − yᵢ)/h. With natural end conditions M₀ = Mₙ = 0, each interior knot supplies one equation.",
   "Для рівновіддалених вузлів із кроком h > 0 покладемо dᵢ = (yᵢ₊₁ − yᵢ)/h. За природних крайових умов M₀ = Mₙ = 0 кожен внутрішній вузол дає одне рівняння."
  ],
  "M_{i-1}+4M_i+M_{i+1}=\\frac6h(d_i-d_{i-1})",
  [
   "On the interval to the right integrate the linear second derivative twice. Enforce the endpoint values. The right-hand slope at the knot becomes dᵢ − h(2Mᵢ + Mᵢ₊₁)/6. The left interval gives the following slope.",
   "На правому відрізку двічі проінтегруємо лінійну другу похідну. Урахуємо значення на кінцях. Похідна справа у вузлі дорівнює dᵢ − h(2Mᵢ + Mᵢ₊₁)/6. Лівий відрізок дає такий нахил."
  ],
  "S'(x_i^-)=d_{i-1}+\\frac h6(M_{i-1}+2M_i)",
  [
   "Equating the slopes gives the system. In a homogeneous solution choose an entry of largest magnitude R. Its equation implies 4R ≤ 2R, hence R = 0. Thus the square system is invertible.",
   "Прирівняємо нахили й отримаємо систему. В однорідному розв’язку виберемо елемент найбільшого модуля R. Його рівняння дає 4R ≤ 2R, тому R = 0. Отже, квадратна система оборотна."
  ],
  [
   "For unit spacing and successive values 0, 1, 0, 1, calculate both interior second derivatives.",
   "Для одиничного кроку та послідовних значень 0, 1, 0, 1 знайдіть обидві внутрішні другі похідні."
  ],
  [
   "The slopes are 1, −1, 1. The equations are 4M₁ + M₂ = −12 and M₁ + 4M₂ = 12. Adding gives M₁ + M₂ = 0.",
   "Нахили дорівнюють 1, −1, 1. Маємо 4M₁ + M₂ = −12 та M₁ + 4M₂ = 12. Додавання дає M₁ + M₂ = 0."
  ],
  "M_1=-4,\\quad M_2=4",
  [
   "At the first interior knot the left slope is 1 − 8/6 and the right slope is −1 + 4/6. Both give −1/3, checking continuity independently.",
   "У першому внутрішньому вузлі нахил зліва становить 1 − 8/6, а справа −1 + 4/6. Обидва дорівнюють −1/3, що незалежно підтверджує неперервність похідної."
  ],
  [
   "What happens if the data lie on a straight line?",
   "Що відбудеться, якщо дані лежать на прямій?"
  ],
  [
   "All divided slopes agree. The right side vanishes, so uniqueness forces every Mᵢ to vanish. The spline reproduces the line.",
   "Усі нахили збігаються. Права частина нульова, тому за єдиністю всі Mᵢ дорівнюють нулю. Сплайн відтворює пряму."
  ],
  [
   "Does the natural spline reproduce x² at every point?",
   "Чи відтворює природний сплайн x² в усіх точках?"
  ],
  [
   "No. The quadratic has second derivative 2 at both ends, violating the natural conditions. Matching endpoint slopes would remove this obstruction.",
   "Ні. Квадратична функція має другу похідну 2 на обох кінцях і порушує природні умови. Задання правильних крайових нахилів усуне цю перешкоду."
  ]
 ],
 [
  [
   "Why centering stabilizes a line fit",
   "Як центрування поліпшує наближення прямою"
  ],
  [
   "A line with intercept fits data by minimizing the sum of squared vertical residuals. If the inputs are dates near a large common year, the columns of ones and dates point in almost the same direction. Subtracting the mean year separates them.",
   "Пряму з вільним членом підбирають мінімізацією суми квадратів вертикальних нев’язок. Якщо аргументи є датами поблизу великого значення року, стовпці одиниць і дат майже паралельні. Віднімання середнього року розділяє їх."
  ],
  [
   "Given at least two distinct inputs, put tᵢ = xᵢ − x̄. The unique least-squares line y = a + bt has intercept equal to the sample mean of y and slope",
   "За наявності принаймні двох різних аргументів покладемо tᵢ = xᵢ − x̄. Єдина пряма найменших квадратів y = a + bt має вільний член, рівний середньому y, та нахил"
  ],
  "b=\\frac{\\sum_i t_i(y_i-\\bar y)}{\\sum_i t_i^2}",
  [
   "Differentiate the objective with respect to a and b. Both the sum of residuals and their inner product with t must vanish. The sum of centered inputs is zero, so the equations decouple.",
   "Продиференціюємо цільову функцію за a та b. Сума нев’язок та їхній скалярний добуток із t мають дорівнювати нулю. Сума центрованих аргументів нульова, тож рівняння розділяються."
  ],
  "\\Delta S=n(\\Delta a)^2+(\\Delta b)^2\\sum_i t_i^2",
  [
   "Expand the objective around the stationary point. Both linear terms vanish by stationarity and the mixed term vanishes by centering. Both coefficients are positive, proving a strict global minimum.",
   "Розкриємо квадрати навколо стаціонарної точки. Лінійні доданки зникають через стаціонарність, а мішаний — через центрування. Обидва коефіцієнти додатні, отже маємо строгий глобальний мінімум."
  ],
  [
   "Fit readings 2, 4, 9 collected in years 2023, 2024 and 2025. Forecast the fitted value for 2026.",
   "Наблизьте покази 2, 4, 9 за 2023, 2024 і 2025 роки. Знайдіть прогноз для 2026 року."
  ],
  [
   "Centered dates are −1, 0, 1. The mean reading is 5. The slope numerator is 3 + 4 = 7 and the denominator is 2. The fitted readings are 1.5, 5, 8.5.",
   "Центровані дати дорівнюють −1, 0, 1. Середній показ дорівнює 5. Чисельник нахилу становить 3 + 4 = 7, а знаменник 2. Наближені покази дорівнюють 1,5, 5 та 8,5."
  ],
  "\\hat y(2026)=5+3.5\\cdot2=12",
  [
   "The residuals 0.5, −1, 0.5 sum to zero and are orthogonal to the centered dates. These checks validate the fit. Extrapolation still assumes that the trend continues.",
   "Нев’язки 0,5, −1, 0,5 мають нульову суму й ортогональні до центрованих дат. Це перевіряє обчислення. Екстраполяція додатково передбачає продовження тенденції."
  ],
  [
   "Increase the middle reading by 3. What changes?",
   "Збільште середній показ на 3. Що зміниться?"
  ],
  [
   "Its centered date is zero, so the slope stays 3.5. The mean rises by 1, shifting every prediction up by one.",
   "Центрована дата дорівнює нулю, тож нахил лишається 3,5. Середнє зростає на 1, зміщуючи кожний прогноз на одиницю вгору."
  ],
  [
   "Why do identical dates destroy uniqueness?",
   "Чому однакові дати руйнують єдиність?"
  ],
  [
   "All tᵢ vanish. The objective then contains no b, so every slope with the optimal intercept gives the same fit.",
   "Усі tᵢ нульові. Цільова функція не залежить від b, тож кожен нахил з оптимальним вільним членом дає те саме наближення."
  ]
 ],
 [
  [
   "Choosing a step when the data are noisy",
   "Вибір кроку для зашумлених даних"
  ],
  [
   "A centered difference divides a small change in the function by a small distance. Reducing that distance makes a tangent approximation better but magnifies uncertainty in the two readings. The useful step depends on both sources of error.",
   "Центральна різниця ділить малу зміну функції на малу відстань. Зменшення відстані поліпшує наближення дотичної, але підсилює невизначеність двох показів. Корисний крок залежить від обох джерел похибки."
  ],
  [
   "Suppose each value has absolute error at most ε and the third derivative is bounded in magnitude by M on [x − h, x + h]. For h > 0 the measured centered difference Dₕ obeys",
   "Нехай кожне значення має абсолютну похибку до ε, а модуль третьої похідної на [x − h, x + h] не перевищує M. Для h > 0 центральна різниця Dₕ за вимірюваннями задовольняє оцінку"
  ],
  "|D_h-f'(x)|\\le\\frac{Mh^2}{6}+\\frac{\\varepsilon}{h}",
  [
   "Expand both exact samples about x through the quadratic term. Subtraction cancels the even powers. Each Taylor remainder has magnitude at most Mh³/6. Divide their combined bound by 2h. The two measurement errors contribute at most 2ε before division.",
   "Розкладемо обидва точні значення навколо x до квадратичного члена. Віднімання усуває парні степені. Кожна остача Тейлора за модулем не перевищує Mh³/6. Поділимо суму оцінок на 2h. Дві похибки вимірювання до ділення дають щонайбільше 2ε."
  ],
  "h_\\ast^3=\\frac{3\\varepsilon}{M}",
  [
   "Assume both constants are positive and valid over all candidate steps. Differentiate the bound to obtain Mh/3 − ε/h². Its unique positive zero is a minimum because the derivative changes from negative to positive.",
   "Припустимо, що обидві сталі додатні й придатні для всіх розглянутих кроків. Похідна оцінки дорівнює Mh/3 − ε/h². Її єдиний додатний нуль дає мінімум, бо знак змінюється з мінуса на плюс."
  ],
  [
   "Use M = 3 and ε = 10⁻⁶. Compare the optimal step with a tenfold smaller one.",
   "Візьмемо M = 3 та ε = 10⁻⁶. Порівняйте оптимальний крок із удесятеро меншим."
  ],
  [
   "The cube root gives h = 0.01. Substitution yields a truncation bound of 0.00005 and a noise bound of 0.0001.",
   "Кубічний корінь дає h = 0,01. Підстановка дає межу похибки усічення 0,00005 та межу впливу шуму 0,0001."
  ],
  "E(0.01)\\le0.00015",
  [
   "At h = 0.001 the bound becomes 0.0010005. The smaller step has a worse guarantee. These are worst-case bounds, so individual measured errors need not follow them exactly.",
   "За h = 0,001 межа дорівнює 0,0010005. Менший крок дає гіршу гарантію. Це оцінки найгіршого випадку, тому фактичні похибки не зобов’язані точно їх повторювати."
  ],
  [
   "How does the best step change if ε decreases by a factor of eight?",
   "Як зміниться найкращий крок, якщо ε зменшити у вісім разів?"
  ],
  [
   "It halves. Each term in the optimized bound then decreases by a factor of four.",
   "Він зменшиться вдвічі. Обидва доданки оптимізованої оцінки зменшаться вчетверо."
  ],
  [
   "Does the formula apply unchanged at the left endpoint?",
   "Чи можна так само застосувати формулу на лівому кінці?"
  ],
  [
   "Only if values to the left are available. A one-sided stencil needs its own truncation and noise coefficients.",
   "Лише якщо доступні значення лівіше. Однобічна схема потребує власних коефіцієнтів усічення та шуму."
  ]
 ],
 [
  [
   "A rigorous mesh size for the trapezoidal rule",
   "Обґрунтований вибір сітки для правила трапецій"
  ],
  [
   "The composite trapezoidal rule integrates the straight line joining each pair of consecutive data points. A curvature bound controls how far the graph can bow away from that line and therefore how much area can be missed.",
   "Складене правило трапецій інтегрує пряму між кожною парою сусідніх точок. Оцінка кривини обмежує відхилення графіка від цієї прямої, а отже й можливу похибку площі."
  ],
  [
   "Let f have continuous second derivative bounded in magnitude by M. With n equal subintervals of length h = (b − a)/n, the integral I and trapezoidal approximation Tₙ satisfy",
   "Нехай f має неперервну другу похідну з модулем не більше M. Для n рівних відрізків довжини h = (b − a)/n інтеграл I та наближення трапеціями Tₙ задовольняють"
  ],
  "|I-T_n|\\le\\frac{(b-a)Mh^2}{12}",
  [
   "On a single interval put t = x − xᵢ. The linear interpolation remainder has magnitude at most Mt(h − t)/2. This follows from the two-node interpolation formula because both distances are nonnegative inside the cell.",
   "На одному відрізку покладемо t = x − xᵢ. Модуль залишку лінійної інтерполяції не перевищує Mt(h − t)/2. Це випливає з формули інтерполяції за двома вузлами, бо обидві відстані невід’ємні в комірці."
  ],
  "\\frac M2\\int_0^h t(h-t)\\,dt=\\frac{Mh^3}{12}",
  [
   "Integrate the bound, then add n contributions. Using nh = b − a turns the local third power into a global second power. For convex f the chord lies above the graph, so Tₙ overestimates I.",
   "Проінтегруємо оцінку і додамо n внесків. Рівність nh = b − a перетворює локальний третій степінь на глобальний другий. Для опуклої f хорда лежить над графіком, тому Tₙ завищує I."
  ],
  [
   "Choose a grid for integrating x² on [0, 1] with absolute error at most 0.001.",
   "Виберіть сітку для інтегрування x² на [0, 1] з абсолютною похибкою не більш як 0,001."
  ],
  [
   "Here M = 2 and h = 1/n. Solve 1/(6n²) ≤ 0.001. The positive threshold is about 12.91, so round upward to 13.",
   "Тут M = 2 і h = 1/n. Розв’яжемо 1/(6n²) ≤ 0,001. Додатний поріг приблизно дорівнює 12,91, тож округлюємо вгору до 13."
  ],
  "T_{13}-\\frac{1}{3}=\\frac{1}{1014}",
  [
   "The error bound is attained because curvature is constant and all cell errors have the same sign. With twelve cells the error would be 1/864, above tolerance.",
   "Оцінка досягається, бо кривина стала й похибки всіх комірок мають однаковий знак. За дванадцяти комірок похибка становила б 1/864, що перевищує допуск."
  ],
  [
   "How many function evaluations do the thirteen cells require?",
   "Скільки обчислень функції потрібно для тринадцяти комірок?"
  ],
  [
   "Fourteen. The neighboring cells share endpoints. Halving the step would need only thirteen new evaluations.",
   "Чотирнадцять. Сусідні комірки мають спільні кінці. Поділ кроку навпіл потребує лише тринадцяти нових обчислень."
  ],
  [
   "Can one Simpson panel meet the same tolerance?",
   "Чи вистачить однієї панелі Сімпсона для тієї самої точності?"
  ],
  [
   "Yes. The three values are 0, 1/4 and 1. Their weighted sum divided by six is exactly 1/3.",
   "Так. Три значення дорівнюють 0, 1/4 та 1. Їхня зважена сума, поділена на шість, дорівнює точно 1/3."
  ]
 ],
 [
  [
   "Why Gaussian quadrature reaches degree 2m − 1",
   "Чому квадратура Гауса досягає степеня 2m − 1"
  ],
  [
   "The degree of exactness is the largest d for which every polynomial through degree d is integrated exactly. Interpolatory weights integrate the Lagrange basis functions. Gaussian quadrature also chooses the nodes to eliminate a whole family of remainders.",
   "Степінь точності — найбільше d, для якого всі многочлени степеня до d інтегруються точно. Інтерполяційні ваги є інтегралами базисних многочленів Лагранжа. У квадратурі Гауса також добирають вузли для усунення цілого класу залишків."
  ],
  [
   "Take m distinct roots of the degree m Legendre polynomial Pₘ on [−1,1]. Its defining orthogonality says that the integral of Pₘ times any polynomial of smaller degree vanishes. Use interpolatory weights at these roots.",
   "Візьмемо m різних коренів многочлена Лежандра Pₘ степеня m на [−1,1]. За означенням ортогональності інтеграл добутку Pₘ на кожен многочлен меншого степеня нульовий. Використаємо інтерполяційні ваги в цих коренях."
  ],
  "p=P_m q+r",
  [
   "Divide any polynomial p of degree at most 2m − 1 by Pₘ. Both quotient q and remainder r have degree at most m − 1. Orthogonality erases the first term from the integral. The node condition erases it from the quadrature sum.",
   "Поділимо довільний многочлен p степеня не вище 2m − 1 на Pₘ. Частка q та остача r мають степінь не вище m − 1. Ортогональність усуває перший доданок з інтеграла. Вибір вузлів усуває його з квадратурної суми."
  ],
  "\\int_{-1}^1 p(x)\\,dx=\\sum_{j=1}^m w_j r(x_j)",
  [
   "Interpolation integrates r exactly. To see why the degree cannot increase, square the product of all node factors. It has degree 2m, vanishes at every node and has strictly positive integral. This argument applies to any m real nodes.",
   "Інтерполяція точно інтегрує r. Щоб довести неможливість вищого степеня, піднесемо вузловий добуток до квадрата. Він має степінь 2m, нульовий у всіх вузлах і має строго додатний інтеграл. Аргумент працює для будь-яких m дійсних вузлів."
  ],
  [
   "Find the error for x⁴ with two Gauss nodes on [−1,1].",
   "Знайдіть похибку для x⁴ із двома вузлами Гауса на [−1,1]."
  ],
  [
   "Each node has square 1/3. Both fourth powers therefore equal 1/9 and each weight is one. The exact integral from the antiderivative x⁵/5 equals 2/5.",
   "Квадрат кожного вузла дорівнює 1/3. Обидва четверті степені дорівнюють 1/9, кожна вага одинична. Точний інтеграл за первісною x⁵/5 становить 2/5."
  ],
  "I-G_2=\\frac{2}{5}-\\frac{2}{9}=\\frac8{45}",
  [
   "The first degree outside the guarantee already exposes an error. Three Gaussian nodes would integrate this polynomial exactly.",
   "Уже перший степінь за межами гарантії виявляє похибку. Три вузли Гауса проінтегрували б цей многочлен точно."
  ],
  [
   "Show that every Gaussian weight is positive.",
   "Доведіть додатність кожної ваги Гауса."
  ],
  [
   "Integrate the square of a Lagrange basis polynomial. Its degree is at most 2m − 2, so the result equals the corresponding weight and is strictly positive.",
   "Проінтегруйте квадрат базисного многочлена Лагранжа. Його степінь не перевищує 2m − 2, тому результат дорівнює відповідній вазі й строго додатний."
  ],
  [
   "An adaptive rule sees zero at every sampled point. Is zero error guaranteed?",
   "Адаптивне правило бачить нулі в усіх пробних точках. Чи гарантована нульова похибка?"
  ],
  [
   "No. The squared node product is a counterexample for any finite sample set. A reliable bound needs additional assumptions on the function.",
   "Ні. Квадрат вузлового добутку є контрприкладом для кожної скінченної вибірки. Для надійної оцінки потрібні додаткові припущення про функцію."
  ]
 ],
 [
  [
   "Two time scales and one step size",
   "Два масштаби часу й один крок"
  ],
  [
   "A warm object may cool slowly while a sensor adjusts almost instantly. In the model y′ = λy, Re λ < 0, a step of length h multiplies each mode by exp(hλ). Call a numerical mode damped when its multiplier has modulus below one. Write z = hλ.",
   "Тіло може охолоджуватись повільно, а датчик реагувати майже миттєво. У моделі y′ = λy, Re λ < 0, крок h множить кожну моду на exp(hλ). Чисельна мода загасає, якщо модуль її множника менший за одиницю. Позначимо z = hλ."
  ],
  [
   "Forward Euler damps precisely inside the disk of radius one centered at −1. Backward Euler damps throughout the open left half-plane. Its multiplier vanishes as z tends to negative infinity.",
   "Явний метод Ейлера дає загасання точно всередині круга радіуса один із центром у −1. Неявний метод Ейлера забезпечує загасання на всій відкритій лівій півплощині. Його множник прямує до нуля, коли z прямує до мінус нескінченності."
  ],
  "R_F(z)=1+z,\\quad R_B(z)=\\frac{1}{1-z}",
  [
   "Evaluating the derivative at the old point gives y₊ = y + zy. At the new point it gives y₊ = y + zy₊. Solve for y₊ to obtain the two multipliers. For the first, |1 + z| < 1 already describes the disk.",
   "Обчислення похідної в старій точці дає y₊ = y + zy. У новій точці маємо y₊ = y + zy₊. Виражаємо y₊ й отримуємо обидва множники. Для першого нерівність |1 + z| < 1 вже описує потрібний круг."
  ],
  "z=a+ib,\\quad |1-z|^2=(1-a)^2+b^2",
  [
   "For a < 0 the denominator of the implicit multiplier has modulus greater than one. Repeated multiplication gives decay. This argument controls growth but gives no estimate of relative accuracy.",
   "Для a < 0 модуль знаменника неявного множника більший за одиницю. Повторне множення дає загасання. Цей аргумент контролює зростання, проте не оцінює відносну точність."
  ],
  [
   "Two independent modes have rates −1 and −1000. What happens to unit initial values after a step of length 0.01?",
   "Дві незалежні моди мають показники −1 і −1000. Що станеться з одиничними початковими значеннями після кроку 0,01?"
  ],
  [
   "The slow mode gives 0.99 and 1/1.01 ≈ 0.99010. For the fast mode substitute z = −10.",
   "Для повільної моди маємо 0,99 і 1/1,01 ≈ 0,99010. Для швидкої моди підставляємо z = −10."
  ],
  "R_F(-10)=-9,\\quad R_B(-10)=\\frac{1}{11},\\quad e^{-10}\\approx0.0000454",
  [
   "The explicit value changes sign and grows ninefold. The implicit value shrinks but overestimates the transient. To resolve the first instant accurately, reduce the step even with the implicit scheme.",
   "Явне наближення змінює знак і зростає за модулем у дев’ять разів. Неявне зменшується, але завищує залишок швидкої моди. Для точного опису початку процесу варто зменшити крок навіть у неявній схемі."
  ],
  [
   "Which positive steps give strict decay of both explicit modes?",
   "Які додатні кроки забезпечують строге загасання обох явних мод?"
  ],
  [
   "The fast mode requires −1 < 1 − 1000h < 1, hence 0 < h < 0.002. The slow mode allows h < 2. At h = 0.002 the fast multiplier is −1 and only the sign alternates.",
   "Для швидкої моди потрібно −1 < 1 − 1000h < 1, отже 0 < h < 0,002. Повільна допускає h < 2. При h = 0,002 швидкий множник дорівнює −1 і змінюється лише знак."
  ],
  [
   "How would you implement a backward step for y′ = −y³ starting at y > 0?",
   "Як реалізувати неявний крок для y′ = −y³ за початкового y > 0?"
  ],
  [
   "Solve g(u) = u + hu³ − y = 0. Its derivative 1 + 3hu² is positive, and g changes sign between 0 and y. Use bisection there or Newton with u ← u − g(u)/(1 + 3hu²) starting at y.",
   "Розв’яжіть g(u) = u + hu³ − y = 0. Похідна 1 + 3hu² додатна, а g змінює знак між 0 та y. Застосуйте бісекцію на цьому відрізку або метод Ньютона з кроком u ← u − g(u)/(1 + 3hu²), починаючи з y."
  ]
 ],
 [
  [
   "Where Runge–Kutta weights come from",
   "Звідки беруться ваги в методах Рунге — Кутти"
  ],
  [
   "Take two slopes k₁ = f(t,y) and k₂ = f(t + ch, y + chk₁). Form y₊ = y + h(b₁k₁ + b₂k₂). The parameter c places the second evaluation. We seek weights reproducing the Taylor coefficients of every smooth solution.",
   "Візьмемо два нахили k₁ = f(t,y) і k₂ = f(t + ch, y + chk₁). Покладемо y₊ = y + h(b₁k₁ + b₂k₂). Параметр c задає місце другого обчислення. Шукаємо ваги, що відтворюють коефіцієнти Тейлора кожного гладкого розв’язку."
  ],
  [
   "For this family the following conditions are necessary and sufficient for a one-step error O(h³) from exact data for every twice continuously differentiable f.",
   "У цій сім’ї методів наступні умови необхідні й достатні для похибки одного кроку O(h³) за точних початкових даних для кожної двічі неперервно диференційовної f."
  ],
  "b_1+b_2=1,\\quad cb_2=\\frac{1}{2}",
  [
   "Along the exact solution y″ = fₜ + fᵧf by the chain rule. Expanding f in both arguments gives k₂ = y′ + chy″ + O(h²). Insert this in the weighted sum.",
   "Уздовж точного розв’язку за правилом ланцюга y″ = fₜ + fᵧf. Розклад f за двома аргументами дає k₂ = y′ + chy″ + O(h²). Підставимо цей вираз у зважену суму."
  ],
  "y_+-y=h(b_1+b_2)y'+h^2cb_2y''+O(h^3)",
  [
   "The exact coefficients are 1 and 1/2. Matching them proves sufficiency. Testing y′ = 1 and then y′ = t at t = 0 forces both equalities independently. Under a uniform Lipschitz bound, accumulation over a fixed interval gives global order two.",
   "Точні коефіцієнти дорівнюють 1 та 1/2. Збіг коефіцієнтів доводить достатність. Перевірка на y′ = 1, а потім на y′ = t при t = 0 незалежно дає обидві рівності. За рівномірної умови Ліпшиця накопичення на фіксованому відрізку дає другий глобальний порядок."
  ],
  [
   "Compare the midpoint and Heun methods on y′ = y², y(0) = 1, h = 0.2.",
   "Порівняйте метод середньої точки та метод Гойна для y′ = y², y(0) = 1, h = 0,2."
  ],
  [
   "Both start with k₁ = 1. Midpoint uses c = 1/2 and slope 1.1² = 1.21. Heun uses c = 1 and averages 1 with 1.2² = 1.44.",
   "В обох випадках k₁ = 1. Метод середньої точки використовує c = 1/2 і нахил 1,1² = 1,21. Метод Гойна використовує c = 1 й усереднює 1 та 1,2² = 1,44."
  ],
  "y_M=1.242,\\quad y_H=1.244,\\quad y(0.2)=\\frac{1}{1-0.2}=1.25",
  [
   "The errors 0.008 and 0.006 differ despite equal orders. Order describes the rate of decrease as the step shrinks. The leading constant also depends on the equation.",
   "Похибки 0,008 і 0,006 різні попри однаковий порядок. Порядок описує швидкість спадання похибки зі зменшенням кроку. Провідна стала залежить і від рівняння."
  ],
  [
   "Find the weights for c = 2/3. Can we use c = 0?",
   "Знайдіть ваги для c = 2/3. Чи можна взяти c = 0?"
  ],
  [
   "Divide 1/2 by 2/3 to get b₂ = 3/4, then b₁ = 1/4. If c = 0 the second slope repeats the first and cb₂ cannot equal 1/2.",
   "Поділіть 1/2 на 2/3 і отримайте b₂ = 3/4, далі b₁ = 1/4. За c = 0 другий нахил повторює перший, а cb₂ не може дорівнювати 1/2."
  ],
  [
   "Could any c give this explicit two-stage family order three for every equation?",
   "Чи може вибір c забезпечити цій явній двостадійній сім’ї третій порядок для всіх рівнянь?"
  ],
  [
   "On y′ = y the multiplier is always 1 + h + h²/2 once both conditions hold. The exponential has an additional h³/6 term. No free parameter creates this missing term.",
   "На y′ = y після виконання обох умов множник завжди дорівнює 1 + h + h²/2. Експонента має додатковий член h³/6. Жоден вільний параметр не створить цього члена."
  ]
 ],
 [
  [
   "A conserved ellipse for the oscillator",
   "Інваріантний еліпс осцилятора"
  ],
  [
   "For a unit spring q′ = p and p′ = −q. The exact energy E = (q² + p²)/2 stays constant since E′ = qp − pq. Symplectic Euler updates momentum p₊ = p − hq and then position q₊ = q + hp₊. The order matters.",
   "Для одиничної пружини q′ = p і p′ = −q. Точна енергія E = (q² + p²)/2 стала, бо E′ = qp − pq. Симплектичний метод Ейлера спершу оновлює імпульс p₊ = p − hq, потім координату q₊ = q + hp₊. Порядок важливий."
  ],
  [
   "For a fixed step with |h| < 2 the numerical orbit is bounded for arbitrarily many steps in exact arithmetic. It lies on a level set of a modified quadratic invariant.",
   "За сталого кроку |h| < 2 чисельна траєкторія в точній арифметиці обмежена для довільної кількості кроків. Вона лежить на лінії рівня модифікованого квадратичного інваріанта."
  ],
  "Q(q,p)=q^2+p^2-hqp",
  [
   "Write Q(q₊,p₊) as q₊(q₊ − hp₊) + p₊². The bracket equals q, giving q² + hqp₊ + p₊². Combine the last two terms into p₊(p₊ + hq) = p₊p and substitute p₊ = p − hq.",
   "Запишемо Q(q₊,p₊) як q₊(q₊ − hp₊) + p₊². Дужка дорівнює q, тож маємо q² + hqp₊ + p₊². Об’єднаємо останні два доданки в p₊(p₊ + hq) = p₊p і підставимо p₊ = p − hq."
  ],
  "Q(q,p)=(p-\\frac{h}{2}q)^2+(1-\\frac{h^2}{4})q^2",
  [
   "This proves preservation. Completing the square shows the coefficient of q² is positive when |h| < 2. A fixed Q bounds first q, then p. Ordinary energy may oscillate along that ellipse.",
   "Це доводить збереження Q. Після виділення квадрата бачимо, що коефіцієнт при q² додатний за |h| < 2. Стала Q обмежує спершу q, а потім p. Звичайна енергія може коливатися вздовж еліпса."
  ],
  [
   "Start from rest at q = 1 with h = 1/2. Does one step preserve physical energy?",
   "Почніть зі стану спокою в q = 1 за h = 1/2. Чи зберігає один крок фізичну енергію?"
  ],
  [
   "Momentum becomes −1/2. Position becomes 1 + (1/2)(−1/2) = 3/4. Substitute in both quadratic forms.",
   "Імпульс стає −1/2. Координата стає 1 + (1/2)(−1/2) = 3/4. Підставимо значення в обидві квадратичні форми."
  ],
  "E_+=\\frac{13}{32},\\quad Q_+=\\frac{9}{16}+\\frac{1}{4}+\\frac{3}{16}=1",
  [
   "Physical energy decreased from 1/2 while Q retained its initial value. Boundedness alone cannot certify the phase after thousands of oscillations.",
   "Фізична енергія зменшилася з 1/2, а Q зберегла початкове значення. З обмеженості орбіти не можна встановити точність фази через тисячі коливань."
  ],
  [
   "What goes wrong at h = 2 for the same initial point?",
   "Що зміниться за h = 2 для тієї ж початкової точки?"
  ],
  [
   "Now Q = (p − q)². The first two updates give (−3, −2) and (5, 4). By substitution qₙ = (−1)ⁿ(2n + 1) and pₙ = (−1)ⁿ2n. Both coordinates grow in magnitude despite constant Q.",
   "Тепер Q = (p − q)². Перші два кроки дають (−3, −2) та (5, 4). Підстановкою перевіряємо qₙ = (−1)ⁿ(2n + 1) та pₙ = (−1)ⁿ2n. Модулі обох координат зростають за сталого Q."
  ],
  [
   "Why does changing the step invalidate this proof?",
   "Чому зміна кроку руйнує це доведення?"
  ],
  [
   "The mixed term contains h. Each step preserves its own quadratic form, so successive equalities no longer combine. A common bound requires an additional argument.",
   "Змішаний доданок містить h. Кожен крок зберігає власну квадратичну форму, тож рівності сусідніх кроків уже не поєднуються. Для спільної оцінки потрібен додатковий аргумент."
  ]
 ],
 [
  [
   "Shooting near resonance",
   "Метод стрільби поблизу резонансу"
  ],
  [
   "For y″ + ω²y = 0 impose y(0) = 0 and y(L) = b, with ω and L positive. Shooting treats the unknown initial slope s as a control. The terminal mismatch F(s) = y(L;s) − b turns the boundary problem into a scalar equation.",
   "Для y″ + ω²y = 0 задамо y(0) = 0 та y(L) = b, де ω і L додатні. У методі стрільби керуємо невідомим початковим нахилом s. Кінцева нев’язка F(s) = y(L;s) − b перетворює крайову задачу на скалярне рівняння."
  ],
  [
   "There is a unique solution precisely when sin(ωL) ≠ 0. Then the absolute sensitivity of the initial slope to a change in the terminal value equals ω/|sin(ωL)|.",
   "Єдиний розв’язок існує тоді й лише тоді, коли sin(ωL) ≠ 0. Тоді абсолютна чутливість початкового нахилу до зміни кінцевого значення дорівнює ω/|sin(ωL)|."
  ],
  "y(x;s)=\\frac{s}{\\omega}\\sin(\\omega x),\\quad F(s)=\\frac{\\sin(\\omega L)}{\\omega}s-b",
  [
   "The general solution is a cosine plus a sine with independent coefficients. At zero the cosine coefficient must vanish. Differentiation at zero fixes the sine coefficient at s/ω. At L we obtain the affine equation above.",
   "Загальний розв’язок є сумою косинуса й синуса з незалежними коефіцієнтами. У нулі коефіцієнт при косинусі має зникнути. Похідна в нулі визначає коефіцієнт при синусі як s/ω. У точці L отримуємо наведене афінне рівняння."
  ],
  "s=\\frac{\\omega b}{\\sin(\\omega L)},\\quad |\\delta s|=\\frac{\\omega|\\delta b|}{|\\sin(\\omega L)|}",
  [
   "Subtract the equations for b and b + δb to obtain the sensitivity. When the sine vanishes, every slope produces zero at L. There are infinitely many solutions if b = 0 and none otherwise.",
   "Віднімемо рівняння для b і b + δb та отримаємо чутливість. Коли синус нульовий, кожен нахил дає нуль у L. Тоді за b = 0 існує безліч розв’язків, а за b ≠ 0 немає жодного."
  ],
  [
   "Let ω = 1, L = π − 0.01 and b = 1. Does a terminal mismatch below 0.001 guarantee three decimal places in the slope?",
   "Нехай ω = 1, L = π − 0,01 та b = 1. Чи гарантує кінцева нев’язка, менша за 0,001 за модулем, три правильні десяткові знаки нахилу?"
  ],
  [
   "Using sin(π − u) = sin u gives a response of about 0.01 per unit of slope. Divide the tolerance by this response.",
   "З тотожності sin(π − u) = sin u дістаємо зміну кінцевого значення приблизно на 0,01 на одиницю нахилу. Поділимо допуск на цей коефіцієнт."
  ],
  "s\\approx100.00167,\\quad \\frac{0.001}{\\sin(0.01)}\\approx0.100002",
  [
   "The permitted error is roughly one tenth. Even an exact root solver cannot remove error introduced while integrating the initial value problem. Budget that error against the small terminal response.",
   "Допустима похибка становить приблизно одну десяту. Навіть точний пошук кореня не усуне похибку інтегрування задачі Коші. Вибирайте допуск інтегрування з огляду на слабку реакцію кінцевого значення."
  ],
  [
   "Find every solution for ω = 2, L = π/2, b = 0. What changes for b = 1?",
   "Знайдіть усі розв’язки за ω = 2, L = π/2, b = 0. Що зміниться за b = 1?"
  ],
  [
   "Since sin π = 0, every function y(x) = C sin(2x) satisfies the homogeneous data. None reaches 1 at the right endpoint.",
   "Оскільки sin π = 0, кожна функція y(x) = C sin(2x) задовольняє однорідні дані. Жодна з них не досягає 1 на правому кінці."
  ],
  [
   "Why does one secant update from distinct slopes suffice away from resonance in exact arithmetic?",
   "Чому поза резонансом у точній арифметиці достатньо одного кроку січних із двох різних нахилів?"
  ],
  [
   "The secant is the graph of F itself. Its nonzero slope guarantees one intercept. Near resonance, integration errors may make the difference of the terminal values unreliable.",
   "Січна збігається з графіком F. Її ненульовий нахил гарантує єдиний перетин з віссю. Поблизу резонансу похибки інтегрування можуть спотворити різницю кінцевих значень."
  ]
 ],
 [
  [
   "From local residual to global error",
   "Від локальної нев’язки до глобальної похибки"
  ],
  [
   "On a square grid of spacing h, Δₕv is the sum of the four axial neighbors minus four times the center, divided by h². Suppose computed temperatures U and exact grid samples u agree on the boundary of the unit square. How does the interior defect control e = U − u?",
   "На квадратній сітці з кроком h оператор Δₕv дорівнює сумі значень чотирьох осьових сусідів мінус учетверене центральне значення, поділеній на h². Нехай обчислені температури U і точні значення u збігаються на межі одиничного квадрата. Як внутрішня нев’язка контролює e = U − u?"
  ],
  [
   "If |Δₕe| ≤ τ at every interior node and e vanishes on the boundary, the largest absolute nodal error is at most τ/8, independently of the number of nodes.",
   "Якщо |Δₕe| ≤ τ у кожному внутрішньому вузлі, а на межі e дорівнює нулю, то найбільша абсолютна вузлова похибка не перевищує τ/8 незалежно від кількості вузлів."
  ],
  "φ(x,y)=\\frac{x(1-x)}{2},\\quad \\Delta_h φ=-1,\\quad 0\\le φ\\le\\frac{1}{8}",
  [
   "When Δₕv ≥ 0, every interior value is at most the average of its neighbors. An interior maximum therefore forces all four neighbors to share it. Repeating along a grid path reaches the boundary, so the maximum occurs there too.",
   "Коли Δₕv ≥ 0, кожне внутрішнє значення не перевищує середнього значення сусідів. У точці внутрішнього максимуму всі чотири сусіди мають той самий максимум. Рухаючись уздовж сітки, дійдемо до межі, де він також досягається."
  ],
  "\\Delta_h(\\pm e-\\tau φ)=\\pm\\Delta_h e+\\tau\\ge0",
  [
   "Both functions ±e − τφ are nonpositive at the boundary. By the maximum principle both are nonpositive everywhere. Thus |e| ≤ τφ ≤ τ/8. The second difference of a quadratic is exact, making this barrier work on every grid.",
   "Обидві функції ±e − τφ недодатні на межі. За принципом максимуму вони недодатні всюди. Отже, |e| ≤ τφ ≤ τ/8. Друга різниця для квадратичної функції точна, тому цей бар’єр діє на кожній сітці."
  ],
  [
   "Use exact boundary data from u = x⁴ − 6x²y² + y⁴ and solve ΔₕU = 0. Bound the error for h = 0.1.",
   "Візьміть точні крайові дані функції u = x⁴ − 6x²y² + y⁴ та розв’яжіть ΔₕU = 0. Оцініть похибку за h = 0,1."
  ],
  [
   "The continuous second derivatives cancel. The centered second difference of x⁴ is 12x² + 2h² and that of y⁴ contributes another 2h² beyond its exact derivative. The mixed term is quadratic in each variable.",
   "Неперервні другі похідні взаємно компенсуються. Центральна друга різниця x⁴ дорівнює 12x² + 2h², а для y⁴ додається ще 2h² понад точну похідну. Змішаний доданок квадратичний за кожною змінною."
  ],
  "\\Delta_h u=4h^2,\\quad \\max|e|\\le\\frac{4h^2}{8}=0.005",
  [
   "The bound controls every node without locating the maximum. It assumes an exact solve. An iterative solver’s remaining residual must enter the same budget.",
   "Оцінка діє в усіх вузлах без пошуку місця максимуму. Тут припускаємо точний розв’язок дискретної системи. Залишкову нев’язку ітераційного розв’язувача слід врахувати окремо."
  ],
  [
   "If the boundary values have error at most β, how does the bound change?",
   "Як зміниться оцінка, якщо похибка крайових значень не перевищує β?"
  ],
  [
   "Apply the same argument to ±e − τφ − β. A constant has zero discrete Laplacian. The bound becomes β + τ/8.",
   "Застосуйте той самий аргумент до ±e − τφ − β. Дискретний лапласіан сталої нульовий. Отримуємо β + τ/8."
  ],
  [
   "Suppose |ΔₕU| ≤ 0.008 for the polynomial example at h = 0.1. What can you certify?",
   "Нехай у прикладі з поліномом |ΔₕU| ≤ 0,008 за h = 0,1. Що можна гарантувати?"
  ],
  [
   "Use |Δₕe| ≤ |ΔₕU| + |Δₕu| ≤ 0.008 + 0.04. With exact boundary data, divide by eight to obtain 0.006.",
   "За нерівністю трикутника |Δₕe| ≤ |ΔₕU| + |Δₕu| ≤ 0,008 + 0,04. За точних крайових даних ділимо на вісім і отримуємо 0,006."
  ]
 ],
 [
  [
   "Diffusion and the discrete energy law",
   "Дифузія та дискретний закон зміни енергії"
  ],
  [
   "For uₜ = κuₓₓ with κ > 0 and zero endpoint values, let D be the centered second difference divided by h². Crank–Nicolson advances from U to V in time τ by (V − U)/τ = κDW, where W = (V + U)/2. Measure energy by the sum of squared interior values.",
   "Для uₜ = κuₓₓ за κ > 0 і нульових крайових значень позначимо через D центральну другу різницю, поділену на h². Схема Кранка — Ніколсон переходить від U до V за час τ за рівнянням (V − U)/τ = κDW, де W = (V + U)/2. Енергію вимірюємо сумою квадратів внутрішніх значень."
  ],
  [
   "For every positive time step the energy cannot increase. The loss equals a sum of squared edge differences of the time average. Include edges touching endpoints 0 and m.",
   "За будь-якого додатного кроку часу енергія не зростає. Її спад визначається сумою квадратів різниць середніх за часом значень уздовж ребер. Ураховано ребра, що торкаються кінців 0 і m."
  ],
  "\\lVert V\\rVert^2-\\lVert U\\rVert^2=-\\frac{2\\kappa\\tau}{h^2}\\sum_{j=0}^{m-1}(W_{j+1}-W_j)^2",
  [
   "Take the dot product with 2τW. The left side is (V − U)ᵀ(V + U), so cross terms cancel. On the right, each interior pair of neighbors appears twice. Group terms by edge.",
   "Скалярно помножимо рівняння на 2τW. Ліва частина дорівнює (V − U)ᵀ(V + U), тож змішані доданки скорочуються. Праворуч кожна внутрішня пара сусідів зустрічається двічі. Згрупуємо доданки за ребрами."
  ],
  "h^2 W^\\top D W=2\\sum_{j=0}^{m-1}W_jW_{j+1}-2\\sum_{j=1}^{m-1}W_j^2",
  [
   "Expanding the negative sum of squared differences reproduces this expression because W₀ = Wₘ = 0. This is discrete integration by parts. Substitution gives the claimed sign without restricting τ/h².",
   "Розкриття від’ємної суми квадратів різниць відтворює цей вираз, оскільки W₀ = Wₘ = 0. Це дискретне інтегрування частинами. Підстановка дає потрібний знак без обмеження на τ/h²."
  ],
  [
   "Consider a mode with κDU = −μU and μτ = 10. Can it change sign even as energy falls?",
   "Розгляньте моду з κDU = −μU і μτ = 10. Чи може вона змінити знак попри спад енергії?"
  ],
  [
   "Put V = rU. Compare coefficients to get r − 1 = −μτ(r + 1)/2. Move all terms involving r to the left.",
   "Покладемо V = rU. Прирівнявши коефіцієнти при U, дістаємо r − 1 = −μτ(r + 1)/2. Перенесемо доданки з r ліворуч."
  ],
  "r=\\frac{1-\\mu\\tau/2}{1+\\mu\\tau/2}=-\\frac{2}{3},\\quad r^2=\\frac{4}{9}",
  [
   "The mode reverses sign while keeping four ninths of its energy. The exact factor exp(−10) is positive and tiny. A stable computation can exhibit artificial oscillations after a sharp initial change.",
   "Мода змінює знак і зберігає чотири дев’ятих енергії. Точний множник exp(−10) додатний та дуже малий. Тому в стійкому обчисленні після різкої початкової зміни можуть виникнути штучні коливання."
  ],
  [
   "For which μτ ≥ 0 is this multiplier nonnegative?",
   "За яких μτ ≥ 0 множник цієї моди невід’ємний?"
  ],
  [
   "The denominator is positive. Require 1 − μτ/2 ≥ 0, so μτ ≤ 2. At equality the mode disappears after one step.",
   "Знаменник додатний. Вимагаємо 1 − μτ/2 ≥ 0, звідки μτ ≤ 2. За рівності мода зникає після одного кроку."
  ],
  [
   "Compare backward Euler and Crank–Nicolson as μτ grows without bound.",
   "Порівняйте неявний метод Ейлера та схему Кранка — Ніколсон за необмеженого зростання μτ."
  ],
  [
   "Backward Euler gives 1/(1 + μτ), tending to zero. Crank–Nicolson tends to −1, so extremely fast modes alternate with little decay. A few short implicit Euler steps can damp them before switching schemes.",
   "Неявний метод Ейлера дає 1/(1 + μτ), що прямує до нуля. Множник Кранка — Ніколсон прямує до −1, тож дуже швидкі моди чергують знак і майже не загасають. Кілька коротких неявних кроків Ейлера можуть пригасити їх перед зміною схеми."
  ]
 ],
 [
  [
   "What the diagonal of R measures",
   "Що вимірює діагональ R"
  ],
  [
   "Let A have m rows and n independent columns, m ≥ n. A thin QR factorization writes A = QR, where the n columns of Q are orthonormal and R is upper triangular. Each diagonal entry measures the length left after removing earlier directions.",
   "Нехай A має m рядків і n незалежних стовпців, m ≥ n. Скорочений QR-розклад має вигляд A = QR, де n стовпців Q ортонормовані, а R верхня трикутна. Кожен діагональний елемент вимірює довжину залишку після вилучення попередніх напрямків."
  ],
  [
   "With positive diagonal entries in R this factorization exists and is unique. Entry j on the diagonal is the distance from column aⱼ to the span of its predecessors.",
   "За умови додатності діагональних елементів R такий розклад існує та єдиний. Елемент j на діагоналі дорівнює відстані від стовпця aⱼ до лінійної оболонки попередніх стовпців."
  ],
  "v_j=a_j-\\sum_{i=1}^{j-1}(q_i^\\top a_j)q_i,\\quad r_{jj}=\\lVert v_j\\rVert",
  [
   "Project aⱼ onto each earlier unit vector and subtract. Its residual has zero inner product with every earlier vector by orthonormality. Independence makes vⱼ nonzero, so dividing by its length defines qⱼ. This inductively constructs Q and R.",
   "Спроєктуємо aⱼ на кожен попередній одиничний вектор і віднімемо проєкції. Скалярний добуток залишку з кожним попереднім вектором дорівнює нулю через ортонормованість. Незалежність дає vⱼ ≠ 0, тому ділення на довжину визначає qⱼ. Так індуктивно будуємо Q та R."
  ],
  "r_{ij}=q_i^\\top a_j\\quad(i<j),\\quad q_j=\\frac{v_j}{r_{jj}}",
  [
   "Earlier columns force the same projections in any such factorization. The remainder must equal rⱼⱼqⱼ. Its norm and the positive sign fix both factors. By Pythagoras adding any vector in the earlier span cannot shorten this residual.",
   "Попередні стовпці визначають ті самі проєкції в кожному такому розкладі. Залишок мусить дорівнювати rⱼⱼqⱼ. Його норма й додатний знак визначають обидва множники. За теоремою Піфагора додавання вектора з попередньої оболонки не зменшує довжину залишку."
  ],
  [
   "Take columns a₁ = (1, 1, 0) and a₂ = (1, 0, 1). Find the second unit vector and both diagonal entries.",
   "Візьміть стовпці a₁ = (1, 1, 0) та a₂ = (1, 0, 1). Знайдіть другий одиничний вектор та обидва діагональні елементи."
  ],
  [
   "First r₁₁ = √2 and q₁ = a₁/√2. The dot product r₁₂ = 1/√2 removes (1/2, 1/2, 0) from a₂, leaving (1/2, −1/2, 1).",
   "Спершу r₁₁ = √2 і q₁ = a₁/√2. За скалярним добутком r₁₂ = 1/√2 віднімаємо від a₂ вектор (1/2, 1/2, 0) й отримуємо (1/2, −1/2, 1)."
  ],
  "r_{22}=\\sqrt{\\frac{3}{2}},\\quad q_2=\\frac{(1,-1,2)^\\top}{\\sqrt{6}}",
  [
   "The first two coordinates cancel in q₁ᵀq₂. In modified Gram–Schmidt each projection uses the current residual. This gives the same exact result and often reduces loss of orthogonality in floating point.",
   "У q₁ᵀq₂ перші дві координати взаємно компенсуються. У модифікованому методі Грама — Шмідта кожну проєкцію обчислюють за поточним залишком. У точній арифметиці результат той самий, а за округлення часто краще зберігається ортогональність."
  ],
  [
   "Replace a₂ by 3a₁. Which operation fails?",
   "Замініть a₂ на 3a₁. Яка операція стає неможливою?"
  ],
  [
   "The projection equals a₂, so v₂ = 0 and normalization divides by zero. The second column adds no dimension. Test for a small residual relative to the column scale before dividing.",
   "Проєкція дорівнює a₂, тож v₂ = 0 і нормування вимагає ділення на нуль. Другий стовпець не збільшує розмірність. Перед діленням перевіряйте розмір залишку відносно масштабу стовпця."
  ],
  [
   "Why is the diagonal sign convention needed?",
   "Навіщо потрібна домовленість про знак діагоналі?"
  ],
  [
   "Negating column j of Q and row j of R preserves QR and orthonormality. Positivity removes these sign choices for independent columns.",
   "Зміна знака стовпця j у Q та рядка j у R зберігає QR й ортонормованість. За незалежних стовпців додатність усуває цю свободу вибору знаків."
  ]
 ],
 [
  [
   "Choosing among least-squares solutions",
   "Вибір серед розв’язків задачі найменших квадратів"
  ],
  [
   "An inverse problem may leave some components invisible. Let A have rank r and singular triplets (uᵢ, σᵢ, vᵢ) for i = 1,…,r, with σᵢ > 0. A maps each right vector vᵢ to σᵢuᵢ. Vectors in the null space produce no observations.",
   "В оберненій задачі деякі компоненти можуть бути невидимими. Нехай A має ранг r і сингулярні трійки (uᵢ, σᵢ, vᵢ) для i = 1,…,r, де σᵢ > 0. Матриця A переводить правий вектор vᵢ в σᵢuᵢ. Вектори з ядра не дають внеску у спостереження."
  ],
  [
   "Among minimizers of the Euclidean residual norm, the pseudoinverse solution is the unique one of smallest Euclidean norm. Only nonzero singular values enter the sum.",
   "Серед мінімізаторів евклідової норми нев’язки розв’язок через псевдообернену матрицю єдиний має найменшу евклідову норму. До суми входять лише ненульові сингулярні числа."
  ],
  "x_*=\\sum_{i=1}^{r}\\frac{u_i^\\top b}{\\sigma_i}v_i",
  [
   "Write x as a sum of αᵢvᵢ plus a null vector z. Split b into its projections βᵢ = uᵢᵀb and the perpendicular part b⊥. Orthonormality separates the squared residual into scalar terms.",
   "Запишемо x як суму αᵢvᵢ та вектора z з ядра. Розкладемо b за коефіцієнтами βᵢ = uᵢᵀb та перпендикулярною складовою b⊥. Завдяки ортонормованості квадрат норми нев’язки розпадається на скалярні доданки."
  ],
  "\\lVert Ax-b\\rVert^2=\\sum_{i=1}^{r}(\\sigma_i\\alpha_i-\\beta_i)^2+\\lVert b_{⊥}\\rVert^2",
  [
   "Set each adjustable square to zero. This fixes αᵢ = βᵢ/σᵢ and leaves z free. Since z is perpendicular to the retained right vectors, the squared solution norm is the sum of αᵢ² plus ‖z‖², smallest exactly at z = 0.",
   "Прирівняємо до нуля кожен змінний квадрат. Це визначає αᵢ = βᵢ/σᵢ, залишаючи z вільним. Оскільки z ортогональний до збережених правих векторів, квадрат норми розв’язку є сумою αᵢ² та ‖z‖² і найменший саме за z = 0."
  ],
  [
   "A diagonal instrument has gains 1 and 0.001. A signal (1, 1) generates (1, 0.001), but the second reading is 0.003. Compare inversion and truncation at 0.01.",
   "Діагональний прилад має коефіцієнти підсилення 1 і 0,001. Сигнал (1, 1) дає (1, 0,001), проте другий показ становить 0,003. Порівняйте обернення та відсікання за порогом 0,01."
  ],
  [
   "Divide the second observation by 0.001 for the full inverse. Truncation discards the direction below threshold and sets its coefficient to zero.",
   "Для повного обернення поділіть друге спостереження на 0,001. Під час відсікання відкиньте напрямок нижче порога та зануліть його коефіцієнт."
  ],
  "x_*=(1,3)^\\top,\\quad x_{\\mathrm{cut}}=(1,0)^\\top",
  [
   "The exact fit has reconstruction error 2. The truncated estimate has error 1 despite residual norm 0.003. Discarding a direction introduces bias, so the threshold should reflect measurement uncertainty and signal size.",
   "Точне узгодження з даними дає похибку відновлення 2. Після відсікання похибка дорівнює 1 попри норму нев’язки 0,003. Відкидання напрямку створює зміщення, тож поріг має враховувати невизначеність вимірювань і величину сигналу."
  ],
  [
   "For A = diag(2, 0) and b = (6, 4), describe every minimizer and the minimum-norm one.",
   "Для A = diag(2, 0) та b = (6, 4) опишіть усі мінімізатори й той, що має найменшу норму."
  ],
  [
   "The squared residual is (2x₁ − 6)² + 16. Thus (3, t) works for any t. Its squared norm is 9 + t², smallest at t = 0. The residual norm is 4.",
   "Квадрат норми нев’язки дорівнює (2x₁ − 6)² + 16. Підходять усі (3, t). Квадрат норми 9 + t² найменший за t = 0. Норма нев’язки дорівнює 4."
  ],
  [
   "Bound noise amplification if only singular values at least δ > 0 are kept.",
   "Оцініть підсилення шуму, якщо залишити лише сингулярні числа не менші за δ > 0."
  ],
  [
   "Each coefficient is divided by at least δ. Sum squares using orthogonality to bound the output change by ‖Δb‖/δ. The sharp factor is the reciprocal of the smallest retained singular value if one remains.",
   "Кожен коефіцієнт ділимо щонайменше на δ. За ортогональністю сума квадратів дає оцінку зміни результату ‖Δb‖/δ. Точний множник дорівнює оберненому найменшому збереженому сингулярному числу, якщо таке існує."
  ]
 ],
 [
  [
   "Why conjugate directions preserve earlier work",
   "Чому спряжені напрямки зберігають попередній результат"
  ],
  [
   "Let A be real symmetric positive definite. Solving Ax = b is equivalent to minimizing F(x) = xᵀAx/2 − bᵀx. For residual r = b − Ax, the directional derivative along p is −pᵀr. Directions are A-conjugate when pᵢᵀApⱼ = 0 for i ≠ j.",
   "Нехай A дійсна, симетрична та додатно визначена. Розв’язання Ax = b рівносильне мінімізації F(x) = xᵀAx/2 − bᵀx. Для нев’язки r = b − Ax похідна вздовж p дорівнює −pᵀr. Напрямки A-спряжені, якщо pᵢᵀApⱼ = 0 для i ≠ j."
  ],
  [
   "Exact line minimizations along k mutually A-conjugate nonzero directions yield the unique minimum on the starting point plus their span. In exact arithmetic n such directions solve an n-dimensional system.",
   "Точні послідовні мінімізації вздовж k попарно A-спряжених ненульових напрямків дають єдиний мінімум на сумі початкової точки та їхньої лінійної оболонки. У точній арифметиці n таких напрямків розв’язують n-вимірну систему."
  ],
  "\\alpha=\\frac{p^\\top r}{p^\\top Ap},\\quad x_+=x+\\alpha p,\\quad r_+=r-\\alpha Ap",
  [
   "Expand F(x + αp) as F(x) − αpᵀr + α²pᵀAp/2. The curvature is positive. Setting the derivative to zero gives the displayed step and pᵀr₊ = 0. Take any earlier direction q.",
   "Розкладемо F(x + αp) як F(x) − αpᵀr + α²pᵀAp/2. Кривина додатна. Прирівнявши похідну до нуля, дістаємо наведений крок і pᵀr₊ = 0. Візьмемо довільний попередній напрямок q."
  ],
  "q^\\top r_+=q^\\top r-\\alpha q^\\top Ap=0",
  [
   "The first term vanishes by the earlier minimization and the second by conjugacy. Thus the gradient is orthogonal to the entire span. Strict convexity gives uniqueness. Nonzero conjugate vectors are independent, as testing any linear relation against each Apᵢ shows.",
   "Перший доданок нульовий через попередню мінімізацію, другий через спряженість. Отже, градієнт ортогональний усій оболонці. Строга опуклість дає єдиність. Ненульові спряжені вектори незалежні, що видно зі скалярного множення лінійної залежності на кожен Apᵢ."
  ],
  [
   "Take A = diag(1, 2), b = (1, 1), x₀ = 0. Use p = (1, 1) followed by q = (2, −1).",
   "Візьміть A = diag(1, 2), b = (1, 1), x₀ = 0. Рухайтеся спочатку вздовж p = (1, 1), потім уздовж q = (2, −1)."
  ],
  [
   "Check pᵀAq = 2 − 2 = 0. The first step is 2/3, giving x₁ = (2/3, 2/3), r₁ = (1/3, −1/3). Now qᵀr₁ = 1 and qᵀAq = 6.",
   "Перевіримо pᵀAq = 2 − 2 = 0. Перший крок дорівнює 2/3, тож x₁ = (2/3, 2/3), r₁ = (1/3, −1/3). Тепер qᵀr₁ = 1 і qᵀAq = 6."
  ],
  "x_2=x_1+\\frac{1}{6}q=(1,\\frac{1}{2})^\\top,\\quad Ax_2=b",
  [
   "Here pᵀq = 1, so the directions are not Euclidean perpendicular. The geometry comes from A. The conjugate gradient method builds these directions from residuals.",
   "Тут pᵀq = 1, тож напрямки не ортогональні в евклідовому сенсі. Геометрію визначає A. Метод спряжених градієнтів будує ці напрямки з нев’язок."
  ],
  [
   "Does replacing q by −3q change the second point?",
   "Чи зміниться друга точка, якщо замінити q на −3q?"
  ],
  [
   "The numerator is multiplied by −3 and the denominator by 9. The coefficient becomes −1/18, so the displacement is unchanged.",
   "Чисельник множиться на −3, знаменник на 9. Коефіцієнт стає −1/18, тож переміщення не змінюється."
  ],
  [
   "What fails if A = diag(1, −1) and p = (1, 1)?",
   "Що порушиться за A = diag(1, −1) і p = (1, 1)?"
  ],
  [
   "Then pᵀAp = 0 despite p ≠ 0. Along this line the objective is affine. Depending on the slope it is constant or unbounded below, so a unique line minimizer is lost.",
   "Тоді pᵀAp = 0 попри p ≠ 0. На цій прямій цільова функція афінна. Залежно від нахилу вона стала або необмежена знизу, тож єдиного мінімуму на прямій немає."
  ]
 ],
 [
  [
   "Which comparisons survive measurement error?",
   "Яким порівнянням можна довіряти за наявності похибки?"
  ],
  [
   "Golden-section search brackets the minimum of a continuous function that strictly decreases to a single minimum and strictly increases afterwards. At points x₁ < x₂ inside [a,b] we observe Fᵢ = f(xᵢ) + eᵢ with |eᵢ| ≤ ε. A small difference in readings can have the wrong sign.",
   "Метод золотого перерізу локалізує мінімум неперервної функції, яка строго спадає до єдиного мінімуму й далі строго зростає. У точках x₁ < x₂ всередині [a,b] спостерігаємо Fᵢ = f(xᵢ) + eᵢ за |eᵢ| ≤ ε. Мала різниця показів може мати хибний знак."
  ],
  [
   "A measured gap greater than 2ε certifies the ordering. If the left value is reliably smaller, retain [a,x₂]. If the right value is reliably smaller, retain [x₁,b].",
   "Виміряний розрив понад 2ε гарантує правильний порядок. Якщо менше ліве значення, зберігаємо [a,x₂]. Якщо менше праве, зберігаємо [x₁,b]."
  ],
  "F_2-F_1>2\\varepsilon\\quad\\Rightarrow\\quad f(x_1)<f(x_2)",
  [
   "Subtract the measurement equations. Errors of opposite signs add in the worst case. This gives a lower bound on the true difference even if both measurements are biased.",
   "Віднімемо рівняння вимірювань. У найгіршому випадку похибки протилежних знаків додаються за модулем. Це дає нижню оцінку справжньої різниці, навіть якщо обидва вимірювання зміщені."
  ],
  "f(x_2)-f(x_1)=F_2-F_1-e_2+e_1\\ge F_2-F_1-2\\varepsilon",
  [
   "If the minimizer were at or to the right of x₂, strict decrease would imply f(x₁) > f(x₂), a contradiction. Reverse the argument for the other comparison. This uses unimodality, independently of the golden ratio used to reuse an evaluation.",
   "Якби мінімум був у x₂ або правіше, зі строгого спадання випливало б f(x₁) > f(x₂). Це суперечність. Для іншого порівняння міркуємо симетрично. Потрібна унімодальність, а золотий переріз дає змогу повторно використати одне обчислене значення."
  ],
  [
   "Start on [0,10] with ε = 0.02 and readings 1.31 and 1.36 at the golden points. Which interval can be discarded?",
   "Почніть на [0,10] за ε = 0,02 із показами 1,31 і 1,36 у точках золотого перерізу. Яку частину можна відкинути?"
  ],
  [
   "The ratio ρ solves ρ² = 1 − ρ. Its positive value is about 0.618. The two points are 10(1 − ρ) and 10ρ. Compare the smallest possible right value with the largest possible left one.",
   "Відношення ρ задовольняє ρ² = 1 − ρ. Додатний корінь приблизно 0,618. Внутрішні точки дорівнюють 10(1 − ρ) і 10ρ. Порівняємо найменше можливе праве значення з найбільшим можливим лівим."
  ],
  "1.36-0.02=1.34>1.33=1.31+0.02",
  [
   "Keep [0, 10ρ], approximately [0, 6.18034]. The old left point is the new right interior point because 10ρ² = 10(1 − ρ). Only one new evaluation is needed.",
   "Зберігаємо відрізок від 0 до 10ρ, тобто приблизно до 6,18034. Стара ліва точка стає новою правою внутрішньою, оскільки 10ρ² = 10(1 − ρ). Потрібне лише одне нове обчислення."
  ],
  [
   "Can we discard the right side if the readings are 1.31 and 1.34 with the same error bound?",
   "Чи можна відкинути праву частину, якщо покази становлять 1,31 і 1,34 за тієї ж межі похибки?"
  ],
  [
   "The gap 0.03 is below 0.04. True values 1.33 and 1.32 reverse the decision. Retain the bracket and improve measurement precision. Repetition cannot guarantee a smaller deterministic bias.",
   "Розрив 0,03 менший за 0,04. Справжні значення 1,33 та 1,32 змінюють рішення на протилежне. Збережіть відрізок і підвищте точність вимірювань. Повторення не гарантує зменшення систематичного зміщення."
  ],
  [
   "If every comparison is reliable, how many reductions take length 10 below 0.1?",
   "Якщо кожне порівняння надійне, скільки скорочень зменшать довжину 10 до величини, меншої за 0,1?"
  ],
  [
   "Solve 10ρⁿ < 0.1 by taking logarithms. Since log ρ is negative, n > log(0.01)/log ρ ≈ 9.57. Ten reductions suffice.",
   "Прологарифмуйте 10ρⁿ < 0,1. Оскільки log ρ від’ємний, маємо n > log(0,01)/log ρ ≈ 9,57. Достатньо десяти скорочень."
  ]
 ],
 [
  [
   "Exact line search and the zigzag path",
   "Точний пошук кроку та зигзаги траєкторії"
  ],
  [
   "Minimize F(x) = xᵀAx/2 − bᵀx with symmetric positive definite A. The gradient g = Ax − b points in the direction of fastest local increase in Euclidean distance. Choosing −g fixes the direction but leaves the step length open.",
   "Мінімізуємо F(x) = xᵀAx/2 − bᵀx із симетричною додатно визначеною A. Градієнт g = Ax − b вказує напрямок найшвидшого локального зростання в евклідовій метриці. Вибір −g фіксує напрямок, залишаючи відкритим питання довжини кроку."
  ],
  [
   "For g ≠ 0 the unique best step along −g is positive. The next gradient is perpendicular to the current one, even if the minimizer is still far away.",
   "За g ≠ 0 єдиний оптимальний крок уздовж −g додатний. Наступний градієнт ортогональний до поточного, навіть якщо до мінімуму ще далеко."
  ],
  "\\alpha_*=\\frac{g^\\top g}{g^\\top Ag},\\quad g_+^\\top g=0",
  [
   "Define φ(α) = F(x − αg). Differentiate with g fixed during the search. The second derivative gᵀAg is positive, so the unique stationary point is a minimum.",
   "Визначимо φ(α) = F(x − αg). Диференціюємо, утримуючи g сталим під час пошуку. Друга похідна gᵀAg додатна, тому єдина стаціонарна точка є мінімумом."
  ],
  "φ'(\\alpha)=-g^\\top g+\\alpha g^\\top Ag=-g^\\top(g-\\alpha Ag)",
  [
   "Solving φ′ = 0 gives the stated step. The bracket equals the new gradient, proving orthogonality. A narrow valley can force the next perpendicular step back across the same valley, so exact line search may progress slowly.",
   "Розв’язання φ′ = 0 дає вказаний крок. У дужках стоїть новий градієнт, що доводить ортогональність. У вузькій долині наступний перпендикулярний крок може знову перетнути її, тому навіть точний пошук іноді дає повільний поступ."
  ],
  [
   "Use A = diag(1, 4), b = 0 and x₀ = (4, 1). Compute the first two points and the objective decrease.",
   "Візьміть A = diag(1, 4), b = 0 та x₀ = (4, 1). Обчисліть дві наступні точки й спад цільової функції."
  ],
  [
   "Here g₀ = (4, 4), so α₀ = 32/80 = 0.4. Subtracting 0.4g₀ gives x₁ = (2.4, −0.6). Then g₁ = (2.4, −2.4), whose dot product with g₀ vanishes.",
   "Маємо g₀ = (4, 4), тож α₀ = 32/80 = 0,4. Віднявши 0,4g₀, отримуємо x₁ = (12/5, −3/5). Тоді g₁ = (12/5, −12/5), скалярний добуток якого з g₀ нульовий."
  ],
  "\\alpha_1=0.4,\\quad x_2=0.36x_0,\\quad F(x_2)=1.296",
  [
   "The objective falls from 10 to 3.6 to 1.296. The second coordinate changes sign at each step while its magnitude shrinks. Two perpendicular moves have not yet reached zero.",
   "Цільова функція спадає від 10 до 3,6 і далі до 1,296. Друга координата щоразу змінює знак і зменшується за модулем. Після двох перпендикулярних переміщень ітерації ще не досягли нуля."
  ],
  [
   "What if the initial gradient is an eigenvector of A with eigenvalue λ?",
   "Що станеться, якщо початковий градієнт є власним вектором A із власним значенням λ?"
  ],
  [
   "Then gᵀAg = λgᵀg and the step is 1/λ. Thus g₊ = g − Ag/λ = 0 and the minimizer is reached in one step.",
   "Тоді gᵀAg = λgᵀg і крок дорівнює 1/λ. Отже, g₊ = g − Ag/λ = 0 та мінімум досягнуто за один крок."
  ],
  [
   "How can the change of variables z₁ = x₁ and z₂ = 2x₂ eliminate the zigzag? Here subscripts denote coordinates.",
   "Як заміна z₁ = x₁ та z₂ = 2x₂ усуває зигзаг? Тут індекси позначають координати."
  ],
  [
   "In these variables F = (z₁² + z₂²)/2. Its Hessian is the identity, so every nonzero gradient is an eigenvector. A unit step reaches zero. This motivates rescaling variables before optimization.",
   "У цих змінних F = (z₁² + z₂²)/2. Матриця Гессе одинична, тому кожен ненульовий градієнт є власним вектором. Одиничний крок приводить у нуль. На цьому ґрунтується зміна масштабу змінних перед оптимізацією."
  ]
 ],
 [
  [
   "Reducing variance through stratification",
   "Зменшення дисперсії через стратифікацію"
  ],
  [
   "To integrate f on [0,1], sample X uniformly and average Y = f(X). Ordinary sampling can place most points in the same half. Stratification draws exactly N/2 independent uniform points in each half, with even N, and combines the averages with weights 1/2.",
   "Для інтегрування f на [0,1] виберемо X рівномірно й усереднимо Y = f(X). За звичайної вибірки більшість точок може потрапити в одну половину. За стратифікації беремо рівно N/2 незалежних рівномірних точок у кожній половині за парного N та поєднуємо середні з вагами 1/2."
  ],
  [
   "For square-integrable f both estimators are unbiased. If μ₁, μ₂ and σ₁², σ₂² are the conditional means and variances in the halves, proportional stratification removes the following contribution to variance.",
   "Для квадратично інтегровної f обидві оцінки незміщені. Якщо μ₁, μ₂ та σ₁², σ₂² є умовними середніми й дисперсіями у двох половинах, пропорційна стратифікація усуває такий внесок у дисперсію."
  ],
  "\\mathrm{Var}(I_M)-\\mathrm{Var}(I_S)=\\frac{(\\mu_1-\\mu_2)^2}{4N}",
  [
   "The expectation of each estimator is (μ₁ + μ₂)/2 by splitting the integral. Independence makes variances of the two weighted averages add. Each half uses N/2 points and its weight enters squared.",
   "Математичне сподівання кожної оцінки дорівнює (μ₁ + μ₂)/2 за розбиттям інтеграла. Завдяки незалежності дисперсії зважених середніх додаються. Кожна половина містить N/2 точок, а її вага входить у квадраті."
  ],
  "\\mathrm{Var}(I_S)=\\frac{1}{4}(\\frac{2\\sigma_1^2}{N}+\\frac{2\\sigma_2^2}{N})",
  [
   "For ordinary sampling divide Var(Y) by N. Conditional on the half, write Y minus its overall mean as the within-half fluctuation plus the shift of the half mean. The cross term has conditional mean zero. The squared shift in either half is (μ₁ − μ₂)²/4, proving the difference.",
   "Для звичайної вибірки ділимо Var(Y) на N. За фіксованої половини розкладемо відхилення Y від загального середнього на коливання всередині половини й зсув її середнього. Умовне сподівання змішаного доданка нульове. Квадрат зсуву в обох половинах дорівнює (μ₁ − μ₂)²/4, що доводить формулу."
  ],
  [
   "Estimate the integral of f(x) = x with N = 100 evaluations. What is the standard error before and after stratification?",
   "Оцініть інтеграл f(x) = x за N = 100 обчислень. Яка стандартна похибка до й після стратифікації?"
  ],
  [
   "A uniform variable on an interval of width w has variance w²/12 by integrating the squared distance from its midpoint. The full interval gives 1/12, each half 1/48. Both estimates target 1/2.",
   "Рівномірна величина на відрізку довжини w має дисперсію w²/12 за інтегруванням квадрата відстані від середини. На всьому відрізку маємо 1/12, у кожній половині 1/48. Обидва методи оцінюють 1/2."
  ],
  "\\sqrt{\\frac{1}{1200}}\\approx0.02887,\\quad \\sqrt{\\frac{1}{4800}}\\approx0.01443",
  [
   "At equal cost variance falls fourfold and standard error halves. This compares repeated experiments. One particular draw may still favor ordinary sampling.",
   "За тієї самої кількості обчислень дисперсія зменшується вчетверо, а стандартна похибка вдвічі. Це порівняння за повторними експериментами. В окремій реалізації перевага не гарантована."
  ],
  [
   "Take f equal to zero on the left half and one on the right. What variance remains?",
   "Нехай f дорівнює нулю на лівій половині й одиниці на правій. Яка дисперсія залишається?"
  ],
  [
   "Within each half all values agree, so both conditional variances vanish and the estimate equals 1/2 almost surely. Ordinary sampling still has variance 1/(4N).",
   "У межах кожної половини значення збігаються, тож обидві умовні дисперсії нульові, а оцінка майже напевно дорівнює 1/2. За звичайної вибірки дисперсія залишається 1/(4N)."
  ],
  [
   "Give a nonconstant integrand for which splitting at 1/2 gives no improvement.",
   "Наведіть несталу функцію, для якої розбиття в 1/2 не зменшує дисперсію."
  ],
  [
   "Take f(x) = (x − 1/2)². Reflection around 1/2 exchanges the halves and preserves f. The conditional means are equal, so the variance difference is zero.",
   "Візьміть f(x) = (x − 1/2)². Відбиття відносно 1/2 міняє половини місцями й зберігає f. Умовні середні рівні, тож різниця дисперсій нульова."
  ]
 ]
];

const reading13={
 fnc:"algorithms condition-number fixed-point rootproblem newton secant pivoting lu evd power newtonsys systems barycentric splines normaleqns finitediffs integration orthogonal stiffness rk systems tpbvp laplace methodlines qr svd minrescg".split(" "),
 title:["Algorithms","Conditioning of linear systems","Fixed-point iteration","The rootfinding problem","Newton’s method","Interpolation-based methods","Row pivoting","LU factorization","Eigenvalue decomposition","Power iteration","Newton for nonlinear systems","IVP systems","The barycentric formula","Cubic splines","The normal equations","Finite differences","Numerical integration","Orthogonal polynomials","Stiffness","Runge–Kutta methods","IVP systems","Two-point boundary-value problems","Laplace and Poisson equations","The method of lines","The QR factorization","Singular value decomposition","MINRES and conjugate gradients"],
 hk:"1–2 1–2 3–12 13 14,16–19 15–16 24–25 26–29 66–68 30–31 33–34 35 43 44–46 - 61 36–39 40–42,47 48–49 50–54 53,58–59 57 60–68 69–74".split(" "),
 pages:[9,9,13,38,40,42,61,65,151,74,81,85,102,104,0,140,88,96,114,118,123,131,138,156],
 mit:[1,1,4,4,4,4,0,0,0,0,4,5,3,3,3,2,2,7,5,5,5,5]
};
function sources13(i){
 const d=reading13,m=d.mit[i],h=d.hk[i],lines=[];
 const ref=(href,head,desc)=>lines.push(`<a href="${href}" target="_blank" rel="noopener noreferrer"><span><b>${head}</b><small>${desc}</small></span><span aria-hidden="true">↗</span></a>`);
 if(d.fnc[i])ref('https://fncbook.com/matlab/'+d.fnc[i]+'/',d.title[i],"T. A. Driscoll &amp; R. J. Braun · Fundamentals of Numerical Computation");
 if(i>=27)ref("https://cs357.cs.illinois.edu/textbook/notes/"+(i===29?"random-monte-carlo":"optimization")+".html",i===29?"Random Numbers and Monte Carlo":i===28?"Optimization · Steepest descent":"Optimization · Golden section search","University of Illinois · CS 357");
 if(m)ref("https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/resources/mit18_330s12_chapter"+m+"/","MIT 18.330 · "+L("Lectures ","Лекції ")+["","1–2","3–4","5–8","9–10","11–15","","21–25"][m],"Introduction to Numerical Analysis · 2012");
 if([6,7,8,9,24,25,26].includes(i))ref("https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2004/pages/lecture-notes/","MIT 18.330 · "+L("Lectures ","Лекції ")+([9,24,25].includes(i)?"32–39":"24–31"),"Introduction to Numerical Analysis · 2004");
 if(h&&h!=="-")ref("https://www.math.hkust.edu.hk/~machas/numerical-methods-for-engineers.pdf#page="+d.pages[i],"HKUST · "+L("Lectures ","Лекції ")+h.replace(",",", "),"J. R. Chasnov · Numerical Methods for Engineers (PDF)");
 ref("https://ela.kpi.ua/items/0d4dc059-6b9e-4667-b1c8-8c6e8897dd10","КПІ · Чисельні методи","С. П. Вислоух, О. В. Волошко, Г. С. Тимчик, М. В. Філіппова · 2021");
 ref("https://www.coursera.org/learn/numerical-methods-engineers/","Numerical Methods for Engineers","HKUST · Coursera");
 return `<div class="reading13"><h3>${L("Further reading","Для подальшого читання")}</h3><small>${L("External readings require an internet connection.","Для зовнішніх матеріалів потрібен доступ до інтернету.")}</small>${lines.join("")}</div>`;
}
function bookTitles13(){return [L("Concepts","Основи"),L("Theorem","Теорема"),L("Proof","Доведення"),L("Example","Приклад"),L("Exercises","Вправи"),L("Reading","Джерела")]}
function bookAt13(i){
 const r=route(),s=r[0]==='lesson'&&Number(r[1])===i+1&&r[2]==='theory'?r[3]:0;
 return Math.min(6,Math.max(1,parseInt(s||read('bookAt13.'+i,1),10)||1))
}
function bookLink13(i,page){return '#lesson/'+(i+1)+'/theory/'+(page||bookAt13(i))}
function bookResume13(){return bookLink13(Math.max(0,Math.min(29,Number(read("bookLast13",0))||0)))}
function bookSave13(i){
 const page=bookAt13(i);
 save('bookAt13.'+i,page);save('bookLast13',i);
 if(location.hash!==bookLink13(i,page))try{history.replaceState(null,'',bookLink13(i,page))}catch(e){}
}
function bookSection13(i,start,paper=false){
 const c=chapters13[i], all=bookTitles13(), n=paper?1:bookAt13(i);
 const tr=j=>esc(c[j][lang]),p=j=>`<p>${prose(tr(j))}</p>`,eq=j=>`<div class="eq13">${mathBlock(c[j])}</div>`;
 const name=tr(0),header=`<h2>${name}</h2>`;
 const ask=(j,k)=>`<div class="task13"><b>${L("Exercise","Вправа")} ${i+1}.${k}</b>${p(j)}<details><summary>${L("Solution","Розв’язання")}</summary>${p(j+1)}</details></div>`;
 const section=j=>{
  switch(j){
   case 1:return start+`<a class="bridge13" href="${bookLink13(i,2)}"><small>${L("Next theorem","Наступна теорема")}</small><strong>${name} →</strong></a>`;
   case 2:return header+p(1)+`<div class="theorem13"><b>${L("Proposition","Твердження")} ${i+1}.1</b>${p(2)}${eq(3)}</div>`;
   case 3:return header+`<details class="recall13"><summary>${L("Recall the statement","Нагадати умову твердження")}</summary>${p(1)}${p(2)}${eq(3)}</details><b>${L("Proof","Доведення")}</b>${p(4)}${eq(5)}${p(6)}<div class="qed13">□</div>`;
   case 4:return `<h2>${L("Worked example","Розбір прикладу")}</h2>${p(7)}<b>${L("Calculation","Обчислення")}</b>${p(8)}${eq(9)}<b>${L("Interpretation","Як тлумачити результат")}</b>${p(10)}`;
   case 5:return header+ask(11,1)+ask(13,2);
   case 6:return sources13(i);
  }
 };
 if(paper)return `<div class="book13">${start}${all.slice(1).map((t,k)=>`<details class="print13"><summary>${t} · ${k===0?name:L("Chapter ","Розділ ")+(i+1)}</summary>${section(k+2)}</details>`).join("")}</div>`;
 return `<div class="book13" data-book-page="${n}"><div class="top13"><span>${L("Textbook","Підручник")} · ${i+1} / 30</span><span>${L("Page","Сторінка")} ${n} / 6</span></div><div class="tabs13" role="navigation" aria-label="${L("Chapter pages","Сторінки розділу")}">${all.map((t,k)=>`<a href="${bookLink13(i,k+1)}"${n===k+1?' aria-current="page"':''}>${t}</a>`).join("")}</div>${section(n)}${n===6&&i<29?`<a class="bridge13" href="${bookLink13(i+1,1)}"><small>${L("Next chapter","Наступний розділ")}</small><strong>${esc(titles[i+1][lang])} →</strong></a>`:''}</div>`;
}


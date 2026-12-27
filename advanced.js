// The final six lessons build on the prerequisites in the first eight units.
modules.push(['Numerical matrix methods','Чисельні методи лінійної алгебри'],['Optimization & sampling','Оптимізація та вибіркові методи']);
titles.push(['QR factorization & projections','QR-розклад і проєкції'],['Singular values & low-rank models','Сингулярні числа та моделі малого рангу'],['Conjugate gradients','Метод спряжених градієнтів'],['Golden-section search','Метод золотого перерізу'],['Gradient descent & step size','Градієнтний спуск і вибір кроку'],['Monte Carlo integration','Інтегрування методом Монте-Карло']);
lesson(`How can a rotation simplify an overdetermined system?
Let A be an m by n real matrix of full column rank, with m ≥ n. In a thin QR factorization the columns of Q form an orthonormal basis for the column space of A, and R is square, upper triangular and nonsingular. To construct column j by modified Gram–Schmidt, start with column j of A. For each earlier qᵢ, take the inner product with the current remainder, store it in rᵢⱼ and subtract rᵢⱼqᵢ. Normalize the remainder and record its norm on the diagonal.
A=QR
Write b = QQᵀb + (I − QQᵀ)b. The second term is perpendicular to every column of Q. Pythagoras gives ‖Ax − b‖² = ‖Rx − Qᵀb‖² + ‖(I − QQᵀ)b‖². Only the first term depends on x, so back substitution solves the problem. In production, orthogonal Householder reflections avoid the loss of orthogonality possible in Gram–Schmidt. A reflector H = I − 2vvᵀ/(vᵀv) flips the component along v.
Fit b = (1,2,3) to the constant column a = (1,1,1).|The unit vector is q = a/√3, so R = √3.|Compute qᵀb = 6/√3. Back substitution yields x = 2.|The prediction is (2,2,2). Its residual (−1,0,1) sums to zero and is perpendicular to a.
Project (4,1) onto the unit vector (3/5,4/5). What is the signed scalar component?
Take the dot product, without an absolute value.
The component is (12 + 4)/5 = 3.2. Multiply by the unit vector to recover the projection.
What fails if one column of A repeats an earlier column?
The new remainder is zero. Dividing by its norm is impossible and the least-squares coefficients are no longer unique. Pivoted QR or an SVD exposes the missing dimension.`,
`Як поворот координат спрощує перевизначену систему?
Нехай дійсна матриця A має розмір m на n, m ≥ n, а її стовпці лінійно незалежні. У скороченому QR-розкладі стовпці Q утворюють ортонормований базис простору стовпців A. Матриця R квадратна, верхня трикутна й невироджена. У модифікованому процесі Грама–Шмідта беремо стовпець j матриці A. Для кожного попереднього qᵢ обчислюємо скалярний добуток із поточним залишком, записуємо його в rᵢⱼ і віднімаємо rᵢⱼqᵢ. Норму залишку записуємо на діагоналі, а сам залишок нормуємо.
A=QR
Розкладемо b = QQᵀb + (I − QQᵀ)b. Другий доданок ортогональний до кожного стовпця Q. За теоремою Піфагора ‖Ax − b‖² = ‖Rx − Qᵀb‖² + ‖(I − QQᵀ)b‖². Лише перший доданок залежить від x. Залишається виконати зворотну підстановку. Щоб уникнути втрати ортогональності в процесі Грама–Шмідта, на практиці застосовують відбиття Хаусхолдера. Відбиття H = I − 2vvᵀ/(vᵀv) змінює знак складової вздовж v.
Наблизимо b = (1,2,3) кратним сталого стовпця a = (1,1,1).|Одиничний вектор q = a/√3, тому R = √3.|Обчислюємо qᵀb = 6/√3. Зворотна підстановка дає x = 2.|Прогноз дорівнює (2,2,2). Сума координат нев’язки (−1,0,1) дорівнює нулю, отже вона ортогональна до a.
Спроєктуйте (4,1) на одиничний вектор (3/5,4/5). Чому дорівнює скалярна проєкція зі знаком?
Обчисліть скалярний добуток без модуля.
Компонента дорівнює (12 + 4)/5 = 3,2. Помножте її на одиничний вектор, щоб відновити векторну проєкцію.
Що станеться, якщо один стовпець A повторює попередній?
Новий залишок нульовий. Поділити його на норму неможливо, а коефіцієнти наближення вже не єдині. QR-розклад із вибором стовпця або SVD виявить втрату рангу.`,3.2);
lesson(`How much detail can you discard before a matrix changes appreciably?
In a compact singular value decomposition (SVD) the positive singular values are ordered from largest to smallest. The right singular vectors vᵢ are orthonormal eigenvectors of AᵀA. For each positive eigenvalue take its square root σᵢ and set uᵢ = Avᵢ/σᵢ. The uᵢ are orthonormal because their inner products reduce to vᵢᵀAᵀAvⱼ/(σᵢσⱼ). A sends the unit ball to an ellipsoid whose semiaxes have lengths σᵢ.
A=UΣVᵀ
The rank-one matrices uᵢvᵢᵀ are mutually orthogonal under the entrywise inner product. Removing all terms past k therefore costs the sum of their squared singular values in squared Frobenius error. The Eckart–Young theorem says no matrix of rank at most k does better. In a noisy inverse problem, division by a small σᵢ amplifies noise. Truncation limits amplification at the cost of bias. Compute the SVD directly to avoid squaring the condition number.
Compress diag(6,3,2) to rank two.|The coordinate axes are already the singular directions.|Set the last diagonal entry to zero. The discarded matrix has a single entry 2.|The relative Frobenius error is 2/√(36+9+4) = 2/7. The fraction of squared norm kept is 45/49.
The singular values are 12, 4 and 3. What is the smallest Frobenius error of a rank-one approximation?
Discard both smaller components and add their squared lengths.
The error is √(4² + 3²) = 5. The spectral norm of the error would instead be 4.
Is the best rank-one approximation of the two-dimensional identity unique?
No. Any orthogonal projection onto a line through the origin keeps one singular value of 1. Its Frobenius error is 1. The tie at the cutoff allows many optimal directions.`,
`Скільки деталей можна відкинути, перш ніж матриця помітно зміниться?
У компактному сингулярному розкладі (SVD) додатні сингулярні числа впорядковані за спаданням. Праві сингулярні вектори vᵢ є ортонормованими власними векторами AᵀA. Для кожного додатного власного значення беремо його квадратний корінь σᵢ і визначаємо uᵢ = Avᵢ/σᵢ. Вектори uᵢ ортонормовані, бо їхні скалярні добутки зводяться до vᵢᵀAᵀAvⱼ/(σᵢσⱼ). Матриця A переводить одиничну кулю в еліпсоїд із півосями σᵢ.
A=UΣVᵀ
Матриці рангу один uᵢvᵢᵀ попарно ортогональні за поелементним скалярним добутком. Тому квадрат похибки в нормі Фробеніуса після відкидання всіх доданків із номерами понад k дорівнює сумі квадратів відкинутих сингулярних чисел. За теоремою Еккарта–Янга жодна матриця рангу не вище k не дасть меншої похибки. В обернених задачах ділення на малі σᵢ підсилює шум. Усічення обмежує підсилення ціною зміщення. Прямий алгоритм SVD дозволяє уникнути піднесення числа обумовленості до квадрата.
Стиснімо diag(6,3,2) до рангу два.|Координатні осі вже є сингулярними напрямами.|Замінимо останній діагональний елемент нулем. Відкинута матриця має лише один ненульовий елемент 2.|Відносна похибка в нормі Фробеніуса дорівнює 2/√(36+9+4) = 2/7. Збережена частка квадрата норми становить 45/49.
Сингулярні числа дорівнюють 12, 4 і 3. Яка найменша похибка в нормі Фробеніуса для наближення рангу один?
Відкиньте обидві менші компоненти й додайте квадрати їхніх довжин.
Похибка дорівнює √(4² + 3²) = 5. Спектральна норма похибки дорівнювала б 4.
Чи єдине найкраще наближення рангу один для одиничної матриці порядку два?
Ні. Будь-яка ортогональна проєкція на пряму через початок координат зберігає одне сингулярне число 1. Похибка в нормі Фробеніуса дорівнює 1. Рівність сингулярних чисел на межі усічення дає багато оптимальних напрямів.`,5);
lesson(`How do you solve a large sparse system using only matrix–vector products?
For a symmetric positive definite A, solving Ax = b is equivalent to minimizing φ(x) = xᵀAx/2 − bᵀx. Start with r = b − Ax and p = r. Along p the objective is a parabola with curvature pᵀAp. Its minimum lies at α = pᵀr/(pᵀAp). In conjugate gradients (CG), the residual is orthogonal to earlier directions, so the numerator simplifies to rᵀr.
p⁺=r⁺+βp
Update x⁺ = x + αp and r⁺ = r − αAp. Stop if the residual is small. Otherwise compute β and the next direction. Consecutive directions satisfy pᵀAp⁺ = 0, so minimizing along the new one preserves earlier optimality. In exact arithmetic at most n steps suffice in n dimensions. Rounding can destroy conjugacy. Compare the true residual b − Ax with the recurrence periodically and cap the iterations. A positive definite preconditioner can cluster the spectrum.
Use A = diag(1,4), b = (1,1) and x₀ = 0.|Start with r₀ = p₀ = (1,1). Then Ap₀ = (1,4) and α₀ = 2/5.|The new point is (0.4,0.4), with residual (0.6,−0.6). Thus β₀ = 0.72/2 = 0.36.|The direction (0.96,−0.24) has zero A-inner product with p₀. A step of 0.625 reaches (1,0.25).
For A = diag(2,6), b = (1,1) and zero initial guess, find the first CG step length.
Use the initial residual as the search direction.
The numerator is 1² + 1² = 2 and the denominator is 2 + 6 = 8. The step is 1/4.
Why can the method break down on diag(1,−1)?
For p = (1,1) the denominator pᵀAp vanishes. The objective has no positive curvature in this direction. A symmetric indefinite solver such as MINRES is appropriate.`,
`Як розв’язати велику розріджену систему, використовуючи лише добутки матриці на вектор?
Для симетричної додатно визначеної A задача Ax = b рівносильна мінімізації φ(x) = xᵀAx/2 − bᵀx. Почнемо з r = b − Ax і p = r. Уздовж p цільова функція є параболою з кривиною pᵀAp. Мінімум досягається за α = pᵀr/(pᵀAp). У методі спряжених градієнтів нев’язка ортогональна до попередніх напрямів, тому чисельник спрощується до rᵀr.
p⁺=r⁺+βp
Оновимо x⁺ = x + αp та r⁺ = r − αAp. Якщо нев’язка мала, зупиняємося. Інакше обчислюємо β і наступний напрям. Сусідні напрями задовольняють pᵀAp⁺ = 0, тому нова мінімізація зберігає оптимальність у попередніх напрямах. У точній арифметиці вистачить щонайбільше n кроків у просторі розмірності n. Округлення може зруйнувати спряженість. Періодично порівнюйте справжню нев’язку b − Ax із рекурентною та обмежуйте кількість ітерацій. Додатно визначений передобумовлювач може згрупувати власні значення.
Візьмемо A = diag(1,4), b = (1,1) і x₀ = 0.|Маємо r₀ = p₀ = (1,1). Тоді Ap₀ = (1,4), α₀ = 2/5.|Нова точка (0,4; 0,4) має нев’язку (0,6; −0,6). Отже, β₀ = 0,72/2 = 0,36.|Напрям (0,96; −0,24) має нульовий A-скалярний добуток з p₀. Крок 0,625 приводить до (1; 0,25).
Для A = diag(2,6), b = (1,1) та нульового початкового наближення знайдіть довжину першого кроку.
Візьміть початкову нев’язку як напрям пошуку.
Чисельник дорівнює 1² + 1² = 2, знаменник дорівнює 2 + 6 = 8. Крок становить 1/4.
Чому на матриці diag(1,−1) метод може зупинитися аварійно?
Для p = (1,1) знаменник pᵀAp дорівнює нулю. Уздовж цього напряму цільова функція не має додатної кривини. Для симетричної невизначеної матриці доречний, наприклад, метод MINRES.`,.25);
lesson(`How do you minimize an expensive function if derivatives are unavailable?
Assume a continuous function decreases strictly up to a single minimum and then increases strictly on [a,b]. Compare its values at c = b − τ(b − a) and d = a + τ(b − a), where 1/2 < τ < 1. If f(c) ≤ f(d), the minimum cannot lie to the right of d. Keep [a,d]. Otherwise keep [c,b]. Both intervals have length τ(b − a).
τ=(√5−1)/2
Choose τ so that an old point becomes an interior point of the next interval. After keeping [a,d], the old point c must equal a + τ(d − a). This requires 1 − τ = τ², giving the golden ratio conjugate. Store the surviving value. Each further comparison needs one new evaluation. Stop once half the bracket width is below the required position error. Noise can reverse comparisons, so first estimate the resolution of the objective.
Minimize (x − 3)² on [0,10].|The test points are approximately 3.820 and 6.180. Their values are 0.672 and 10.115.|Keep [0,6.180]. Reuse 3.820 on the right and evaluate the new left point 2.361.|Its value is about 0.409. Keep [0,3.820]. Both contractions retain the exact minimizer 3.
Starting from a width of 8, what width remains after two contractions?
Multiply by τ twice and use τ² = 1 − τ.
The new width is 8(1 − τ) ≈ 3.055728.
Could the rule discard the global minimum of a function with two valleys?
Yes. The deeper valley could be narrow and lie beyond d even though the sampled values favor c. A coarse search can suggest several brackets. It cannot certify that no narrow valley was missed.`,
`Як мінімізувати дорогу для обчислення функцію без похідних?
Нехай неперервна функція на [a,b] строго спадає до єдиного мінімуму, а потім строго зростає. Порівняємо значення в точках c = b − τ(b − a) і d = a + τ(b − a), де 1/2 < τ < 1. Якщо f(c) ≤ f(d), мінімум не може лежати праворуч від d. Залишимо [a,d]. Інакше залишимо [c,b]. Довжина обох відрізків дорівнює τ(b − a).
τ=(√5−1)/2
Виберімо τ так, щоб одна стара точка стала внутрішньою точкою наступного відрізка. Після вибору [a,d] стара точка c має дорівнювати a + τ(d − a). Звідси 1 − τ = τ², а τ є числом, оберненим до золотого відношення. Збережемо значення функції у вцілілій точці. Кожне наступне порівняння потребує одного нового обчислення. Зупинимося, коли половина довжини відрізка стане меншою за потрібну точність аргументу. Шум може змінити результат порівняння, тому спершу оцініть точність обчислення цільової функції.
Мінімізуймо (x − 3)² на [0,10].|Пробні точки приблизно дорівнюють 3,820 та 6,180. Значення функції становлять 0,672 та 10,115.|Залишаємо [0; 6,180]. Повторно використовуємо 3,820 праворуч і обчислюємо нову ліву точку 2,361.|Значення в ній приблизно 0,409. Залишаємо [0; 3,820]. Обидва скорочення зберігають точний мінімізатор 3.
Початкова довжина дорівнює 8. Якою вона стане після двох скорочень?
Двічі помножте довжину на τ і використайте τ² = 1 − τ.
Нова довжина 8(1 − τ) ≈ 3,055728.
Чи може метод відкинути глобальний мінімум функції з двома западинами?
Так. Глибша западина може бути вузькою й лежати за d, хоча порівняння надає перевагу точці c. Грубий пошук допоможе намітити кілька відрізків, але може пропустити вузьку западину.`,4*(3-Math.sqrt(5)));
lesson(`Why does a step that works in one direction overshoot in another?
For a differentiable objective, the gradient gives the direction of steepest local increase in Euclidean distance. Subtract a multiple η of it. On a quadratic with a symmetric positive definite Hessian H, the error from the minimizer obeys e⁺ = (I − ηH)e. Resolve e into the orthonormal eigenvectors of H. The component along eigenvector j is multiplied by 1 − ηλⱼ at each step.
x⁺=x−η∇f
All components shrink for every starting point exactly when 0 < η < 2/L, where L is the largest eigenvalue. A negative multiplier causes alternating signs. For eigenvalues in [m,L], equating 1 − ηm with ηL − 1 gives the best worst-case constant step. The contraction factor (L − m)/(L + m) approaches one as L/m grows. Scaling variables can reduce this imbalance. For general smooth objectives use a line search if local curvature is unknown.
Minimize (x² + 9y²)/2 from (1,1) with η = 0.2.|The gradient is (x,9y). The coordinate factors are 0.8 and −0.8.|After one step the point is (0.8,−0.8). The next point is (0.64,0.64).|The distance to zero contracts by 0.8 per step. The objective contracts by 0.64.
If m = 2 and L = 8, what constant step minimizes the worst-case contraction?
Balance the two extreme multipliers in absolute value.
Solve 1 − 2η = 8η − 1. This gives η = 0.2 and the contraction factor is 0.6.
What happens at exactly η = 2/L?
The multiplier for the stiffest component is −1. If present, it alternates without decaying. A run initialized with zero in that component can hide this problem.`,
`Чому крок, що підходить одному напряму, завеликий для іншого?
Для диференційовної функції градієнт задає напрям найшвидшого локального зростання в евклідовій метриці. Віднімемо градієнт, помножений на η. Для квадратичної функції із симетричною додатно визначеною матрицею Гессе H похибка відносно точки мінімуму задовольняє e⁺ = (I − ηH)e. Розкладемо e за ортонормованим базисом власних векторів H. На кожному кроці компонента вздовж вектора j множиться на 1 − ηλⱼ.
x⁺=x−η∇f
Усі компоненти зменшуються для будь-якого старту тоді й лише тоді, коли 0 < η < 2/L, де L є найбільшим власним значенням. Від’ємний множник дає чергування знаків. Для спектра в [m,L] прирівняємо 1 − ηm та ηL − 1 і дістанемо сталий крок, оптимальний у найгіршому випадку. Множник стискання (L − m)/(L + m) прямує до одиниці зі зростанням L/m. Масштабування змінних може зменшити цей дисбаланс. Для загальних гладких функцій із невідомою кривиною можна шукати крок уздовж напряму.
Мінімізуймо (x² + 9y²)/2 із точки (1,1) з η = 0,2.|Градієнт дорівнює (x,9y). Множники координат становлять 0,8 та −0,8.|Після першого кроку отримаємо (0,8; −0,8). Наступна точка (0,64; 0,64).|Відстань до нуля щоразу множиться на 0,8, а значення функції на 0,64.
Якщо m = 2 і L = 8, який сталий крок мінімізує найгірший множник стискання?
Зрівняйте модулі множників на кінцях спектра.
Розв’яжіть 1 − 2η = 8η − 1. Отримаємо η = 0,2 та множник стискання 0,6.
Що станеться за η = 2/L?
Множник для компоненти з найбільшою кривиною дорівнює −1. Якщо вона ненульова, знак чергуватиметься без згасання. Нульове початкове значення цієї компоненти може приховати проблему.`,.2);
lesson(`How does a random sample measure an area, and what does its error bar mean?
Let U be uniform on [0,1]. Then the integral of f over this interval equals the expectation of f(U). Average N independent evaluations. Linearity gives an unbiased estimator. Independence makes variances add, so the variance of the mean is σ²/N if a single value has finite variance σ². On [a,b] sample a + (b − a)U and multiply the resulting mean by b − a.
SE=s/√N
Estimate σ with the sample standard deviation s using the divisor N − 1. For a large independent sample, the central limit theorem motivates the approximate interval given by the mean plus or minus 1.96 standard errors. Its coverage is a long-run frequency. It is not a deterministic error bound. For monotone f, averaging f(U) with f(1 − U) often reduces variance. Compute uncertainty from independent pair averages because observations within each pair are dependent.
Estimate the integral of x² from 0 to 1 using U = 0.2, 0.4, 0.6, 0.8.|The four values are 0.04, 0.16, 0.36, 0.64. Their mean is 0.30.|The sum of squared deviations is 0.2064. Thus s² = 0.0688 and the estimated standard error is about 0.1311.|The exact value is 1/3. Four values illustrate the calculation but do not justify a normal approximation.
With a sample standard deviation of 0.6 and 900 independent samples, what is the estimated standard error?
Divide by the square root of the sample size.
The standard error is 0.6/30 = 0.02. To halve it at the same variance you need four times as many samples.
Why would copying every observation twice give misleading uncertainty?
The duplicates have perfect dependence. The mean is unchanged and the effective number of independent draws is unchanged. Treating the copied rows as new draws artificially shrinks the reported standard error.`,
`Як випадкова вибірка вимірює площу і що означає інтервал похибки?
Нехай U має рівномірний розподіл на [0,1]. Інтеграл функції f на цьому відрізку дорівнює математичному сподіванню f(U). Усереднимо N незалежних значень. За лінійністю отримаємо незміщену оцінку. Завдяки незалежності дисперсії додаються, тому дисперсія середнього дорівнює σ²/N, якщо дисперсія одного значення σ² скінченна. Для [a,b] підставте a + (b − a)U та помножте середнє на b − a.
SE=s/√N
Оцініть σ вибірковим стандартним відхиленням s із дільником N − 1 у дисперсії. Для великої незалежної вибірки центральна гранична теорема обґрунтовує наближений інтервал від середнього мінус 1,96 стандартної похибки до середнього плюс 1,96 стандартної похибки. Його рівень покриття описує частоту в серії дослідів. Це не гарантована межа похибки. Для монотонної f усереднення f(U) та f(1 − U) часто зменшує дисперсію. Оцінюйте невизначеність за незалежними середніми пар, бо значення всередині пари залежні.
Оцінимо інтеграл x² від 0 до 1 для U = 0,2; 0,4; 0,6; 0,8.|Чотири значення дорівнюють 0,04; 0,16; 0,36; 0,64. Середнє становить 0,30.|Сума квадратів відхилень дорівнює 0,2064. Отже, s² = 0,0688, а оцінка стандартної похибки становить близько 0,1311.|Точне значення дорівнює 1/3. Чотири значення ілюструють обчислення, але їх замало для обґрунтування нормального наближення.
Вибіркове стандартне відхилення становить 0,6 для 900 незалежних спостережень. Яка оцінка стандартної похибки?
Поділіть на квадратний корінь із обсягу вибірки.
Стандартна похибка дорівнює 0,6/30 = 0,02. Для її зменшення вдвічі за тієї ж дисперсії потрібно вчетверо більше спостережень.
Чому подвійне копіювання кожного спостереження дасть оманливу оцінку невизначеності?
Копії повністю залежні. Середнє та кількість незалежних вимірювань залишаються незмінними. Якщо рахувати копії як нові незалежні спостереження, оцінка стандартної похибки штучно зменшиться.`,.02);
texEquations.push(...String.raw`A=QR ; Q^\top Q=I ; Rx=Q^\top b
A_k=\sum_{i=1}^k\sigma_i u_i v_i^\top ; \lVert A-A_k\rVert_F^2=\sum_{i>k}\sigma_i^2
\alpha=\frac{r^\top r}{p^\top A p} ; \beta=\frac{(r^+)^\top r^+}{r^\top r} ; p^+=r^++\beta p
\tau=\frac{\sqrt{5}-1}{2} ; b_n-a_n=\tau^n(b_0-a_0)
x^+=x-\eta\nabla f(x) ; \eta_\ast=\frac{2}{L+m}
\hat I_N=\frac{1}{N}\sum_{i=1}^N f(U_i) ; \mathrm{SE}=\frac{s}{\sqrt N}`.split('\n').map(l=>l.split(' ; ')));

labs.push(
['Rotate a line through the origin. The projection of b = (2,1) falls on the line and the residual meets it at a right angle. Find the angle that makes the residual vanish.','Повертайте пряму через початок координат. Проєкція b = (2,1) лежить на прямій, а нев’язка перпендикулярна до неї. Знайдіть кут, за якого нев’язка зникає.','Angle in degrees','Кут у градусах',-90,90,.5,52],
['Apply diag(2,s) to a unit circle. Track the short axis and the relative error of the best rank-one approximation as s approaches zero.','Застосуйте diag(2,s) до одиничного кола. Простежте, як змінюються мала піввісь і відносна похибка найкращого наближення рангу один, коли s прямує до нуля.','Second singular value s','Друге сингулярне число s',0,2,.025,.65],
['Solve diag(1,κ)x = (1,1) from zero. Compare two conjugate directions with eight steepest descent steps, each using an exact line search.','Розв’яжіть diag(1,κ)x = (1,1) з нульового старту. Порівняйте два спряжені напрями з вісьмома кроками найшвидшого спуску з точною мінімізацією вздовж напряму.','Condition number κ','Число обумовленості κ',1,30,1,6],
['Watch the interval for (x − 3)² shrink. The two dots mark the current evaluations. Compare the midpoint error with half the surviving width.','Стежте, як звужується відрізок пошуку мінімуму (x − 3)². Дві точки позначають поточні обчислення. Порівняйте похибку середини з половиною довжини відрізка.','Contractions','Кількість скорочень',0,16,1,2],
['Follow both coordinates for (x² + 9y²)/2. At a step just above 2/9 one coordinate grows even though the other approaches zero.','Простежте обидві координати для (x² + 9y²)/2. За кроку трохи вище 2/9 одна координата зростає за модулем, хоча інша прямує до нуля.','Learning rate η','Довжина кроку η',.01,.26,.005,.2],
['Estimate the integral of x² on [0,1] with a reproducible sample. Dashed curves show the pointwise normal approximation to a 95% interval at each sample size. They do not form a simultaneous confidence band.','Оцініть інтеграл x² на [0,1] за відтворюваною вибіркою. Пунктир показує наближені нормальні 95% інтервали окремо для кожного обсягу вибірки. Вони не утворюють одночасної довірчої смуги.','Sample size N','Обсяг вибірки N',20,1000,10,300]);
function advancedGraph(i,v){
 const series=[],stats=[],add=(name,pts,style='line',c=series.length%4)=>series.push({name,pts,style,c});
 let X='x',Y='y',band,square=i<27;
 if(i===24){
  const t=v*Math.PI/180,x=Math.cos(t),y=Math.sin(t),d=2*x+y,p=[d*x,d*y];
  add(L('Line','Пряма'),[[-2.5*x,-2.5*y],[2.5*x,2.5*y]]);add('b',[[0,0],[2,1]],'both');
  add(L('Residual','Нев’язка'),[p,[2,1]],'dash');add(L('Projection','Проєкція'),[p],'dots');
  stats.push(['qᵀb',d],['‖r‖',Math.hypot(2-p[0],1-p[1])])
 }else if(i===25){
  const ellipse=(a,b)=>seq(181,k=>[a*Math.cos(k*Math.PI/90),b*Math.sin(k*Math.PI/90)]);
  add(L('Unit circle','Одиничне коло'),ellipse(1,1),'dash',2);add(L('Image','Образ'),ellipse(2,v),'line',0);
  add(L('Rank one','Ранг один'),[[-2,0],[2,0]],'both',1);
  stats.push(['σ₂',v],[L('Relative error','Відносна похибка'),v/Math.hypot(2,v)],['κ',v===0?'∞':2/v])
 }else if(i===26){
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1],axpy=(a,s,b)=>a.map((x,j)=>x+s*b[j]);
  function path(cg){
   const pts=[[0,0]];let r=[1,1],p=r;
   for(let k=0;k<(cg?2:8);k++){
    const rr=dot(r,r);if(rr<1e-26)break;
    const q=[p[0],v*p[1]],a=rr/dot(p,q);
    pts.push(axpy(pts.at(-1),a,p));r=axpy(r,-a,q);p=cg?axpy(r,dot(r,r)/rr,p):r
   }
   return pts
  }
  const p=path(true),d=path(false),err=t=>Math.hypot(1-t.at(-1)[0],1-v*t.at(-1)[1]);
  add('CG',p,'both');add(L('Steepest descent','Найшвидший спуск'),d,'both');add(L('Solution','Розв’язок'),[[1,1/v]],'dots');
  X='x₁';Y='x₂';stats.push(['‖r‖ · CG',err(p)],['‖r‖ · SD',err(d)])
 }else if(i===27){
  const tau=(Math.sqrt(5)-1)/2,f=x=>(x-3)**2;let a=0,b=10;
  for(let k=0;k<v;k++){let c=b-tau*(b-a),d=a+tau*(b-a);if(f(c)<=f(d))b=d;else a=c}
  band=[a,b];const p=[b-tau*(b-a),a+tau*(b-a)],m=(a+b)/2;
  add('f',curve(0,10,f));add(L('Test points','Пробні точки'),p.map(x=>[x,f(x)]),'dots');
  stats.push(['m',m],['|m − 3|',Math.abs(m-3)],['(b − a)/2',(b-a)/2])
 }else if(i===28){
  const u=(n,a)=>(1-a*v)**n;X='k';Y=L('Coordinate','Координата');
  add('x',seq(13,k=>[k,u(k,1)]),'both');add('y',seq(13,k=>[k,u(k,9)]),'both');
  stats.push(['1 − η',1-v],['1 − 9η',1-9*v],['‖e₁₂‖',Math.hypot(u(12,1),u(12,9))])
 }else{
  let seed=73,m=0,s=0,se;const p=[],low=[],high=[];X='N';Y=L('Estimate','Оцінка');
  for(let j=1;j<=v;j++){
    seed=seed*16807%2147483647;
    const z=(seed/2147483647)**2,t=z-m;m+=t/j;s+=t*(z-m);
    if(j>=10&&(j%5===0)){se=Math.sqrt(s/(j*(j-1)));p.push([j,m]);low.push([j,m-1.96*se]);high.push([j,m+1.96*se])}
  }
  add('95%',low,'dash',2);add('',high,'dash',2);add('1/3',[[10,1/3],[v,1/3]],'line',1);add(L('Mean','Середнє'),p,'line',0);
  stats.push(['I',m],['SE',se],['|I − 1/3|',Math.abs(m-1/3)])
 }
 return {series,stats,X,Y,square,band,lesson:i}
}
programs.push(
[`// Thin QR by modified Gram–Schmidt
const A = [[1,1,1],[0,1,2]]; // columns
const b = [1,2,2];
const dot = (x,y) => x.reduce((s,a,i)=>s+a*y[i],0);
const Q=[], R=A.map(()=>Array(A.length).fill(0));
for (let j=0; j<A.length; j++) {
  let v=A[j].slice();
  for(let i=0;i<j;i++) {
    R[i][j]=dot(Q[i],v);
    v=v.map((t,k)=>t-R[i][j]*Q[i][k]);
  }
  R[j][j]=Math.hypot(...v);
  if(R[j][j]<1e-12) throw Error("Dependent columns");
  Q.push(v.map(t=>t/R[j][j]));
}
const x=Q.map(q=>dot(q,b));
for(let i=x.length-1;i>=0;i--) {
  for(let j=i+1;j<x.length;j++) x[i]-=R[i][j]*x[j];
  x[i]/=R[i][i];
}
console.log(x);`,String.raw`A = [1 0;1 1;1 2]; b = [1;2;2];
[Q,R] = qr(A,0);
x = R\(Q'*b);
disp(x)
disp(A'*(A*x-b))`],
[`// Given a compact SVD, reconstruct its first k terms.
const U=[[.8,.6],[-.6,.8]]; // columns
const V=[[1,0],[0,1]], s=[6,2], k=1;
const A=Array.from({length:2},(_,i)=>
  [0,1].map(j=>s.slice(0,k).reduce(
    (t,z,r)=>t+z*U[r][i]*V[r][j],0)));
console.log(A);
console.log(Math.hypot(...s.slice(k)));`,`A=[4.8 -1.2;3.6 1.6];
[U,S,V]=svd(A);
k=1;
B=U(:,1:k)*S(1:k,1:k)*V(:,1:k)';
disp(B)
disp(norm(A-B,'fro'))`],
[`const A=([x,y])=>[x,4*y];
const dot=(a,b)=>a.reduce((s,v,j)=>s+v*b[j],0);
const add=(a,t,b)=>a.map((v,j)=>v+t*b[j]);
let x=[0,0], r=[1,1], p=r;
for(let k=0;k<10 && dot(r,r)>1e-24;k++){
  const q=A(p), d=dot(r,r), a=d/dot(p,q);
  x=add(x,a,p);
  r=add(r,-a,q);
  p=add(r,dot(r,r)/d,p);
}
console.log(x);`,`A=diag([1 4]); b=[1;1];
[x,flag,relres,iter]=pcg(A,b,1e-12,10);
disp(x)
disp([flag relres iter])`],
[`const f=x=>(x-3)**2, t=(Math.sqrt(5)-1)/2;
let a=0,b=10,c=b-t*(b-a),d=a+t*(b-a);
let u=f(c),v=f(d);
for(let k=0;k<80 && b-a>1e-9;k++){
  if(u<=v){
    b=d; d=c; v=u; c=b-t*(b-a); u=f(c);
  }else{
    a=c; c=d; u=v; d=a+t*(b-a); v=f(d);
  }
}
console.log((a+b)/2,(b-a)/2);`,`f=@(x)(x-3).^2;
t=(sqrt(5)-1)/2; a=0; b=10;
while b-a>1e-9
    c=b-t*(b-a); d=a+t*(b-a);
    if f(c)<=f(d), b=d; else, a=c; end
end
disp([(a+b)/2 (b-a)/2])`],
[`const eta=.2;
let x=1,y=1;
for(let k=0;k<12;k++){
  x-=eta*x;
  y-=eta*9*y;
  console.log(k+1,x,y,(x*x+9*y*y)/2);
}`,`eta=.2; u=[1;1]; H=diag([1 9]);
for k=1:12
    u=u-eta*H*u;
    disp([k u' u'*H*u/2])
end`],
[`// Running mean and variance, fixed seed
let seed=73,m=0,S=0;
const n=300;
for(let j=1;j<=n;j++){
  seed=seed*16807%2147483647;
  const z=(seed/2147483647)**2;
  const delta=z-m;
  m+=delta/j;
  S+=delta*(z-m);
}
console.log(m, Math.sqrt(S/(n*(n-1))));`,`seed=73; N=300; z=zeros(N,1);
for j=1:N
    seed=mod(seed*16807,2147483647);
    z(j)=(seed/2147483647)^2;
end
disp([mean(z) std(z)/sqrt(N)])`]);

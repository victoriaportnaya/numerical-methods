// Two reproducible cases per experiment. All figures and readouts come from the lesson's own model.
const contrasts=String.raw`3~6~2~p~|e|
Where does 1.3 land on the binary grid?~Куди потрапить число 1,3 на двійковій сітці?
With three significant bits the steps are a quarter apart. The closest level to 1.3 is 1.25, so the rounded value falls below the diagonal.~За трьох значущих бітів крок дорівнює чверті. Найближчий до 1,3 рівень становить 1,25. Округлене значення лежить нижче діагоналі.
Three more bits split each old gap into eight. Now the closest level is 1.3125. The error is smaller and has changed sign.~Ще три біти ділять кожен попередній проміжок на вісім частин. Тепер найближчий рівень дорівнює 1,3125. Похибка зменшилася й змінила знак.
Rounding and truncation differ. Find the neighbours first, compare their distances, and use the even last bit only for an exact tie.~Округлення й відсікання дають різні результати. Спершу знайди сусідів і порівняй відстані. Парний останній біт обирай лише за однакових відстаней.

10~16~2~k~|e| / |b|
Can subtracting one erase the entire answer?~Чи може віднімання одиниці знищити всю відповідь?
At h = 10⁻¹⁰ the direct difference a and the rationalized value b still agree to several digits. Their ratio lies very close to one.~Для h = 10⁻¹⁰ пряма різниця a та раціоналізований вираз b ще збігаються до кількох цифр. Їхнє відношення близьке до одиниці.
At h = 10⁻¹⁶ the sum 1 + h rounds to 1. The direct difference becomes zero, while dividing h by the conjugate still gives about 5 × 10⁻¹⁷.~Для h = 10⁻¹⁶ сума 1 + h округлюється до 1. Пряма різниця стає нулем, а ділення на спряжений вираз усе ще дає близько 5 × 10⁻¹⁷.
A well-conditioned function can have an unstable implementation. Compare both formulas at the same h to isolate the effect of cancellation.~Навіть для добре обумовленої функції реалізація може бути нестійкою. Порівнюй обидві формули при тому самому h, щоб побачити вплив втрати значущих цифр.

2.8~3.2~2~r~g′(x*)
When does one limiting value become two?~Коли замість одного граничного значення з’являються два?
The points alternate above and below the fixed point. The slope there is −0.8, so sufficiently small deviations shrink on each pass.~Точки чергуються над і під нерухомою точкою. Похідна в ній дорівнює −0,8, тому достатньо малі відхилення з кожною ітерацією зменшуються.
The fixed point still exists, but its slope is now −1.2. Nearby errors grow. The orbit settles into an alternation between two distinct values.~Нерухома точка існує й далі, але похідна в ній тепер −1,2. Малі відхилення зростають. Орбіта наближається до циклу з двох різних значень.
To recognize a two-cycle, compare every second iterate after the transient. Confirm that consecutive iterates stay separated.~Щоб розпізнати цикл періоду два, порівнюй значення через одну ітерацію після перехідного процесу. Перевір, що сусідні значення залишаються різними.

1~5~3~n~(b − a) / 2
What can the interval guarantee before you know the root?~Що гарантує відрізок, коли корінь ще невідомий?
The midpoint 1.5 gives a positive value. Keep [1, 1.5]. The root cannot be farther than 0.25 from the new midpoint.~У середині 1,5 значення додатне. Залиш відрізок від 1 до 1,5. Від нової середини до кореня не більше ніж 0,25.
Four more cuts shrink the bracket sixteenfold. The midpoint is now within 0.015625 of the root even if we never evaluate √2.~Ще чотири поділи звужують відрізок у шістнадцять разів. Похибка середини не перевищує 0,015625, навіть якщо ми не обчислювали √2.
A sign change guarantees a zero only with continuity. For example, 1/x changes sign across zero but has no root there.~Зміна знака гарантує нуль лише за неперервності. Наприклад, 1/x змінює знак при переході через нуль, але кореня там немає.

1~3~2~n~|f(xₙ₊₁)|
Why does the tangent give a better estimate?~Чому дотична дає краще наближення?
Start at 2. Follow the tangent down to the horizontal axis. Its intercept 1.5 is the next input, and squaring it still overshoots 2 by 0.25.~Почни з 2. Рухайся дотичною до горизонтальної осі. Точка перетину 1,5 задає наступне наближення. Його квадрат ще перевищує 2 на 0,25.
The tangent is now almost indistinguishable from the curve near the root. Its intercept gives a residual of about six millionths.~Поблизу кореня дотична вже майже збігається з кривою. Її перетин з віссю дає нев’язку близько шести мільйонних.
A small residual and a small distance to the root are different claims. A lower bound on the absolute slope lets you convert one into the other locally.~Мала нев’язка й мала відстань до кореня означають різне. Нижня додатна межа модуля похідної в околі кореня дозволяє оцінити відстань за нев’язкою.

1~3~2~n~|f(xₙ₊₁)|
Can two old values replace the derivative?~Чи можуть два попередні значення замінити похідну?
Join the points above 1 and 2. The line meets the axis at 4/3. Keep the point above 2 and evaluate the curve at 4/3.~З’єднай точки графіка при 1 та 2. Пряма перетинає вісь у 4/3. Збережи точку при 2 та обчисли значення функції у 4/3.
The two latest inputs are 4/3 and 1.4. Their secant predicts 1.414634. Notice that both inputs lie to the left of the root.~Останні два аргументи дорівнюють 4/3 та 1,4. Їхня січна дає 1,414634. Обидва аргументи лежать ліворуч від кореня.
The method retains the last two evaluations even if they have the same sign. If their values nearly coincide, the slope estimate becomes unreliable.~Метод зберігає два останні значення навіть за однакового знака. Коли вони майже збігаються, оцінка нахилу стає ненадійною.

2~9~1~k~1 / |a|
What happens when the pivot is tiny?~Що станеться, якщо головний елемент дуже малий?
With pivot 0.01 the multiplier is 100. Swap the two rows and the multiplier becomes 0.01. The two lines show those choices on a logarithmic scale.~За головного елемента 0,01 множник дорівнює 100. Після обміну рядків він стає 0,01. Дві прямі показують цей вибір у логарифмічному масштабі.
Dividing by a billionth makes the multiplier a billion. Choosing the larger pivot first keeps the multiplier below one and limits growth in this step.~Ділення на мільярдну дає множник у мільярд. Якщо спершу вибрати більший головний елемент, множник буде меншим за одиницю, тож на цьому кроці числа не зростатимуть так різко.
Swapping equations requires swapping their right-hand sides too. Keep the original equations for a residual check.~Разом із рівняннями переставляй їхні праві частини. Початкові рівняння збережи для перевірки нев’язки.

100~1000~2~n~C(LU) / C(solve)
Why keep a factorization after solving once?~Навіщо зберігати розклад після першого розв’язання?
At order 100 the leading cost of factorization is about 33 times the cost of the two triangular solves for one new right side.~Для матриці порядку 100 розклад за провідним доданком коштує приблизно у 33 рази більше, ніж дві трикутні підстановки для нової правої частини.
Ten times the dimension means about a thousand times the factorization work but only a hundred times the substitution work. Reuse matters more here.~Збільшення розмірності вдесятеро збільшує витрати на розклад приблизно в тисячу разів, а на підстановки у сто. Тепер повторне використання ще вигідніше.
Reuse the factors when only b changes. If A changes, first check whether the old factors still represent it.~Використовуй готові множники, коли змінюється лише b. Якщо змінилася A, спершу перевір, чи старі множники досі її відтворюють.

1~2.05~2~ω~log₁₀ ‖r₂₀‖
Can a larger correction slow down a solver?~Чи може більша поправка сповільнити розв’язання?
At ω = 1 the relaxed sweep is Gauss–Seidel. Their traces coincide. The display stops at −16 to keep zero residuals on a finite plot.~При ω = 1 крок релаксації збігається з кроком Гауса–Зейделя. Графіки накладаються. Шкалу обмежено значенням −16, щоб показувати й нульові нев’язки.
At ω = 2.05 each correction overshoots. After twenty sweeps the residual is larger than at the start. Compare the upward trend with the two falling traces.~При ω = 2,05 поправки надмірні. Після двадцяти проходів нев’язка більша за початкову. Порівняй висхідну криву з двома спадними.
Each unit down on a base-ten logarithmic axis means a tenfold drop. A negative plotted value does not mean a negative norm.~На десятковій логарифмічній осі одиниця вниз означає зменшення вдесятеро. Від’ємне значення на осі не робить саму норму від’ємною.

1~3.8~2~b~λ̂₁₅
What controls how quickly the dominant direction emerges?~Від чого залежить швидкість виділення головного напряму?
Each multiplication shrinks the ratio of the unwanted component to the dominant one by a factor of four. The Rayleigh quotient reaches 4 to displayed precision.~Кожне множення зменшує відношення другорядної компоненти до головної вчетверо. Частка Релея досягає 4 з точністю відображення.
The ratio now keeps 95% of its previous value per step. Even an initial estimate near 4 can conceal slow convergence of the direction.~Тепер після кожного кроку зберігається 95 % попереднього відношення. Навіть початкова оцінка, близька до 4, може приховувати повільну збіжність напряму.
Compare the eigenpair residual with a tolerance. Two successive eigenvalue estimates can look identical while the vector is still moving.~Порівнюй нев’язку власної пари з допуском. Дві послідовні оцінки власного значення можуть здаватися однаковими, поки вектор ще змінюється.

1.4~0.2~0~a~x₁
How far does the first Newton step travel?~Наскільки далеко веде перший крок Ньютона?
Starting at (1.4, 1.4), the linearized equations send both coordinates to about 1.057. The target is the positive intersection of the circle and the diagonal.~Зі старту (1.4, 1.4) лінеаризовані рівняння ведуть обидві координати приблизно до 1,057. Ціль — додатна точка перетину кола з діагоналлю.
Near the centre the circle equation changes slowly. The small derivative turns a modest residual into a large step from 0.2 to 2.6 on each axis.~Поблизу центра рівняння кола змінюється повільно. Через малу похідну помірна нев’язка дає великий крок від 0,2 до 2,6 за кожною координатою.
Solve the linear system for the correction. Check the nonlinear residual after adding it. If it grows, try a fraction of the correction.~Розв’язуй лінійну систему відносно поправки. Після її додавання перевір нелінійну нев’язку. Якщо вона зросла, спробуй частину поправки.

0.75~10~0~ρ~N
Where do the two new equilibria come from?~Звідки виникають дві нові рівноваги?
Below ρ = 1 the expression β(ρ − 1) is negative. It cannot be a real square, so only the origin remains.~Нижче ρ = 1 вираз β(ρ − 1) від’ємний. Він не може бути квадратом дійсного числа, тож залишається лише початок координат.
At ρ = 10 the squared x coordinate equals 24. The two signs of its square root give the upper and lower branches. The original zero branch remains.~При ρ = 10 квадрат дорівнює 24. Два знаки квадратного кореня дають верхню й нижню гілки. Початкова нульова гілка залишається.
At ρ = 1 both formulas give zero, so there is a single distinct equilibrium. Counting equilibria alone says nothing about their stability.~При ρ = 1 обидві формули дають нуль, тому маємо одну окрему рівновагу. Самої кількості рівноваг замало для висновку про стійкість.

4~12~1~n~Pᵤ(0.95)
Can adding interpolation nodes make a fit worse?~Чи може додавання вузлів погіршити інтерполяцію?
The degree-four curve hits every uniform node. Between nodes, near x = 0.95, it already goes below zero even though the original function is positive.~Многочлен четвертого степеня проходить через усі рівномірні вузли. Між вузлами поблизу x = 0,95 він уже опускається нижче нуля, хоча функція додатна.
At degree twelve the uniform fit swings sharply near both ends. Clustering the same number of nodes near the ends keeps the Chebyshev fit much closer here.~Многочлен дванадцятого степеня на рівномірній сітці різко коливається біля країв. Та сама кількість вузлів Чебишова зі згущенням біля країв тут дає значно точнішу криву.
To assess an interpolant, sample between the original nodes. Testing only the nodes hides the error by construction.~Для перевірки інтерполянта обчислюй значення між початковими вузлами. Перевірка лише у вузлах приховує похибку за самою побудовою.

1~-1~0~a~M₁
How can one moving knot bend two intervals?~Як рух одного вузла змінює два проміжки?
Raise the centre to 1. The spline bends downward through the peak. It has a single horizontal tangent there, unlike the two straight segments.~Підніми середній вузол до 1. Сплайн вигинається вниз біля вершини. У цій точці є одна горизонтальна дотична, а відрізки ламаної утворюють кут.
Lower the centre to −1. The entire spline reflects across the horizontal axis. Its central second derivative changes from −3 to +3.~Опусти середній вузол до −1. Увесь сплайн віддзеркалюється відносно горизонтальної осі. Друга похідна в центрі змінюється з −3 на +3.
Natural boundary conditions set second derivatives at the endpoints to zero. The endpoint slopes are still free to vary.~Природні крайові умови зануляють другі похідні на кінцях. Нахили на кінцях при цьому можуть змінюватися.

5~9~2~y(4)~Σ eᵢ²
How much can one observation tilt the whole line?~Наскільки одна точка може нахилити всю пряму?
With the last observation at 5 the slope is about one. Each vertical gap is an observed value minus its fitted value.~Коли останнє спостереження дорівнює 5, нахил близький до одиниці. Кожен вертикальний відрізок показує різницю між спостереженням і прогнозом.
Moving just the last point up by four increases the slope by 0.8. The line rotates and several other gaps grow because all five observations share one fit.~Якщо підняти лише останню точку на чотири, нахил збільшиться на 0,8. Пряма повертається, а кілька інших відхилень зростають, бо всі п’ять точок мають спільну модель.
The signed residuals can cancel even for a poor fit. Square each residual before adding, and check the result against the scale of the data.~Знакові залишки можуть взаємно знищитися навіть за поганого наближення. Піднеси кожен залишок до квадрата перед додаванням і зістав результат із масштабом даних.

5~15~2~k~|e₀|
When does a smaller step lose accuracy?~Коли менший крок погіршує точність?
At h = 10⁻⁵ the central difference cancels the leading truncation term. Its error lies near the bottom of the curve.~При h = 10⁻⁵ у центральній різниці скорочується головний член похибки усічення. Її похибка близька до мінімуму на графіку.
At h = 10⁻¹⁵ the sine values agree in almost every stored digit. Subtracting them leaves little precision, then division by a tiny step magnifies the error.~При h = 10⁻¹⁵ значення синуса збігаються майже в усіх збережених цифрах. Після віднімання точних цифр майже не лишається, а ділення на малий крок підсилює похибку.
Move right by one unit of k to divide h by ten. Look for the bottom of the error curve before selecting a step.~Збільшення k на одиницю зменшує h удесятеро. Перш ніж обрати крок, знайди найнижчу ділянку кривої похибки.

4~12~1~n~Tₙ
Why are the trapezoids missing area?~Чому трапеції недобирають площу?
On [0, π] the sine curve bends down. Every chord lies below it. The missing slivers explain why four trapezoids give less than 2.~На [0, π] графік синуса увігнутий. Кожна хорда лежить нижче кривої. Проміжки між хордами й кривою пояснюють, чому чотири трапеції дають менше за 2.
Tripling the panel count reduces the width to one third. The total missing area is roughly nine times smaller, as the second-order error predicts.~Після потроєння числа підінтервалів ширина стає втричі меншою. Сумарна втрачена площа зменшується приблизно в дев’ять разів, як передбачає другий порядок похибки.
For a curve bending in the other direction, trapezoids overestimate instead. Inspect the curvature before assigning the sign of the error.~Для кривої з протилежним напрямом вигину трапеції завищують інтеграл. Визнач напрям вигину перед тим, як установлювати знак похибки.

2~6~2~k~N
Where should the next sample go?~Де варто взяти наступне значення функції?
At tolerance 0.01 only five nodes are used. They miss the peak near 0.4, so the actual error exceeds the requested tolerance.~За допуску 0,01 використано лише п’ять вузлів. Вони пропускають пік поблизу 0,4, тому фактична похибка перевищує заданий допуск.
A tighter test forces subdivision. More samples accumulate where the integrand bends rapidly, resolving the narrow peak.~Суворіша перевірка змушує ділити проміжки далі. Більше вузлів зосереджується там, де крива швидко вигинається, і вузький пік стає помітним.
Two coarse estimates can agree while missing the same feature. If you know the location of a narrow peak, split the interval there first.~Дві грубі оцінки можуть збігатися, пропустивши ту саму особливість. Якщо відоме положення вузького піка, спершу розділи проміжок у цій точці.

0.25~1.1~0~h~R
Can a decaying solution grow on a computer?~Чи може спадний розв’язок зростати на комп’ютері?
Each Euler step multiplies the current value by 0.5. The approximation stays positive and shrinks, just as the true solution does.~Кожен крок Ейлера множить поточне значення на 0,5. Наближення залишається додатним і спадає, як і точний розв’язок.
The multiplier is −1.2. Every step flips the sign and increases the magnitude by 20%. This growth comes entirely from the time step.~Множник дорівнює −1,2. Кожен крок змінює знак і збільшує модуль на 20 %. Причина такого зростання — завеликий часовий крок.
Stability requires the multiplier to have magnitude below one for decay. Preserving a positive sign is a stronger requirement here.~Для чисельного згасання модуль множника має бути меншим за одиницю. Збереження додатного знака тут є сильнішою вимогою.

2~8~2~n~|e₄|
What do four slope evaluations buy us?~Що дають чотири обчислення нахилу?
With only two steps to reach t = 2, Euler uses the starting slope for too long. RK4 also samples the interior, so its endpoint is much closer to the exponential.~За двох кроків до t = 2 метод Ейлера надто довго спирається на початковий нахил. RK4 враховує й проміжні нахили, тож кінцеве значення значно ближче до експоненти.
With eight steps the RK4 curve and the exact curve nearly coincide. Read the endpoint error to see a difference too small for the line thickness.~За восьми кроків крива RK4 майже збігається з точною. Перевір кінцеву похибку чисельно, бо різниця вже менша за товщину лінії.
For a fair cost comparison, count evaluations of the right-hand side. A classical RK4 step uses four evaluations and an Euler step uses one.~Щоб чесно порівняти витрати, рахуй обчислення правої частини. Класичний крок RK4 потребує чотирьох обчислень, а крок Ейлера одного.

8~40~1~n~|Δr|
Does nearly correct energy imply a closed orbit?~Чи означає майже точна енергія, що орбіта замкнулася?
Eight steps give a rough polygon. After one exact period the endpoint is still far from the start, even though the change in energy is small.~Вісім кроків дають грубий багатокутник. Після одного точного періоду кінцева точка ще далеко від початкової, хоча зміна енергії мала.
Forty shorter steps bring the endpoint much closer to the launch point. The last segment back to the start measures the position error after one period.~Сорок коротших кроків наближають кінець траєкторії до точки старту. Відрізок від кінця до початку показує похибку положення після одного періоду.
Track the position at the requested time and a conserved quantity separately. A trajectory can stay near the right circle while arriving at the wrong angle.~Окремо перевіряй положення в заданий момент і величину, що має зберігатися. Траєкторія може залишатися поблизу правильного кола, але приходити під іншим кутом.

1~2~1~s~F(s)
How do we hit a target at the other boundary?~Як влучити в ціль на іншому кінці проміжку?
With initial slope 1 the trajectory returns to zero. The target is one unit higher, so the signed endpoint mismatch is −1.~За початкового нахилу 1 траєкторія повертається до нуля. Ціль на одиницю вище, тож нев’язка на кінці дорівнює −1.
Adding one to the slope raises the endpoint by exactly one in this example. The trajectory now reaches the target and the mismatch vanishes.~У цьому прикладі збільшення початкового нахилу на одиницю піднімає кінцеву точку рівно на одиницю. Траєкторія потрапляє в ціль, і нев’язка зникає.
Keep the left boundary value fixed while adjusting the initial slope. For a nonlinear problem, verify the effect of each new slope by integrating again.~Змінюючи початковий нахил, зберігай значення на лівому кінці. Для нелінійної задачі перевіряй дію нового нахилу повторним інтегруванням.

10~180~0~n~u(0.5, 0.5)
Why is the centre still cold?~Чому центр досі холодний?
After ten sweeps, the upper cells have changed visibly but the centre has barely moved. Each update sees only four immediate neighbours from the previous grid.~Після десяти проходів верхні клітинки вже помітно змінилися, а центр майже ні. Кожне оновлення враховує лише чотирьох безпосередніх сусідів із попередньої сітки.
After 180 sweeps the centre is closer to 25. By symmetry the steady value at the centre is the average of the four edge temperatures.~Після 180 проходів значення в центрі наближається до 25. Через симетрію усталене значення в центрі дорівнює середньому температур чотирьох сторін.
A sweep counts solver iterations for a steady problem. It has no physical time unit. Check the discrete residual before deciding that the plate is in equilibrium.~Прохід є ітерацією розв’язувача стаціонарної задачі й не має одиниці фізичного часу. Перед висновком про рівновагу перевір дискретну нев’язку.

0.3~0.6~0~r~Gₑ
Which time steps amplify a grid-scale error?~Які часові кроки підсилюють похибку на масштабі сітки?
With r = 0.3 the explicit multiplier is −0.2. The sign alternates while the magnitude shrinks to one fifth on each step.~При r = 0,3 явний множник дорівнює −0,2. Знак чергується, а модуль на кожному кроці зменшується вп’ятеро.
With r = 0.6 the explicit multiplier is −1.4. The error grows while the two implicit methods damp this mode.~При r = 0,6 явний множник дорівнює −1,4. Похибка зростає, тоді як обидві неявні схеми гасять цю моду.
Check the absolute multiplier for growth and the sign for alternation. An oscillating sequence can still converge to zero.~Перевір модуль множника для оцінки зростання, а знак для визначення чергування. Коливна послідовність теж може збігатися до нуля.

75~26.5~1~θ~‖r‖
Which point on the line is closest to b?~Яка точка прямої найближча до b?
At 75° the line is steep. Drop a perpendicular from the tip of b to the line. The length of this segment is the residual norm.~При 75° пряма круто нахилена. Опусти перпендикуляр із кінця b на пряму. Довжина цього відрізка дорівнює нормі залишку.
At 26.5° the line nearly contains b = (2, 1). The projection almost reaches the original tip and the residual nearly vanishes.~При 26,5° пряма майже містить b = (2, 1). Проєкція практично досягає кінця початкового вектора, а залишок наближається до нуля.
The scalar qᵀb is a signed coordinate for unit q. Multiply it by q to get the projection vector, then subtract that vector from b.~Для одиничного q скаляр qᵀb є координатою зі знаком. Помнож її на q, щоб отримати вектор проєкції, а потім відніми цей вектор від b.

1.25~0.15~1~σ₂~‖E‖F / ‖A‖F
What disappears in a rank-one approximation?~Що втрачається при наближенні рангу один?
The unit circle becomes a broad ellipse. Collapsing it onto its long axis removes a sizeable vertical component.~Одиничне коло перетворюється на широкий еліпс. Стискання до довгої осі прибирає значну вертикальну компоненту.
The ellipse is now very thin. Keeping the long axis loses little in Frobenius norm, although the short direction is still important when solving an inverse problem.~Еліпс тепер дуже вузький. Збереження довгої осі дає малу похибку за Фробеніусом, хоча короткий напрям досі важливий для оберненої задачі.
Relative error in the Frobenius norm uses the square root of the discarded sum of squares. The discarded energy fraction is the square of that error.~У відносній похибці за Фробеніусом використовують корінь із суми відкинутих квадратів. Частка втраченої енергії дорівнює квадрату цієї похибки.

2~16~1~κ~‖r₈‖
Why do some search directions zigzag?~Чому траєкторія спуску утворює зигзаги?
When the two axis scales are similar, steepest descent approaches the solution quickly. Conjugate gradients need only two directions here.~Коли масштаби обох осей близькі, найшвидший спуск швидко наближається до розв’язку. Методу спряжених градієнтів тут достатньо двох напрямів.
A larger condition number stretches the level curves. Steepest descent crosses the narrow valley repeatedly. The conjugate directions still reach the solution in two steps up to rounding.~Більше число обумовленості видовжує лінії рівня. Найшвидший спуск раз у раз перетинає вузьку долину. Спряжені напрями дають розв’язок за два кроки з точністю до округлення.
The two-step result depends on this two-dimensional positive definite system. For a larger system monitor the residual throughout the run.~Два кроки тут достатні завдяки двовимірності й додатній визначеності системи. Для більшої системи відстежуй нев’язку впродовж усіх ітерацій.

1~6~2~n~(b − a) / 2
How much can we discard without losing the minimum?~Яку частину відрізка можна відкинути, зберігши мінімум?
One comparison removes the right tail. The midpoint happens to be close to 3 already, but the interval is still wide.~Одне порівняння відкидає правий край. Середина випадково вже близька до 3, проте відрізок усе ще широкий.
After six comparisons the surviving interval is short. Each contraction reuses one interior evaluation and requires just one new value here.~Після шести порівнянь залишився короткий відрізок. При кожному скороченні зберігається одне внутрішнє значення й обчислюється лише одне нове.
The midpoint can move away from the minimum on an individual step. It is the interval width that decreases reliably for a strictly unimodal function.~На окремому кроці середина може віддалитися від мінімуму. Для строго унімодальної функції гарантовано зменшується саме ширина відрізка.

0.1~0.23~1~η~1 − 9η
Which coordinate goes unstable first?~Яка координата першою втрачає стійкість?
The x coordinate retains 90% of its value at each step, while y retains just 10%. Both approach zero, but at different speeds.~На кожному кроці координата x зберігає 90 % значення, а y лише 10 %. Обидві прямують до нуля з різними швидкостями.
The multiplier for y is −1.07. The y coordinate changes sign and grows, even while x continues shrinking. The steepest direction limits the step.~Множник для y дорівнює −1,07. Координата y змінює знак і зростає за модулем, хоча x і далі зменшується. Найкрутіший напрям обмежує крок.
Check the factor in every eigendirection. The most restrictive bound comes from the largest eigenvalue of the Hessian.~Перевір множник у кожному власному напрямі. Найсуворіше обмеження задає найбільше власне значення гесіана.

50~800~1~N~SE
How many more draws buy one extra digit?~Скільки додаткових точок потрібно для ще однієї цифри?
With only 50 draws, a few large samples can noticeably move the mean. The band estimates uncertainty around the running mean.~За 50 випробувань кілька великих значень можуть помітно зрушити середнє. Смуга показує оцінку невизначеності навколо поточного середнього.
Sixteen times as many draws should reduce typical sampling error about fourfold. To gain a full decimal digit in typical accuracy takes roughly a hundred times as many draws.~Якщо збільшити вибірку в 16 разів, типова похибка зменшиться приблизно вчетверо. Для виграшу цілої десяткової цифри зазвичай потрібно приблизно у сто разів більше точок.
The band shows pointwise approximate 95% intervals. It does not guarantee that every interval along the full path contains the exact answer.~Смуга показує наближені 95-відсоткові інтервали в окремих точках. Немає гарантії, що кожен інтервал уздовж траєкторії охопить точну відповідь.
`.trim().split(/\n\n+/).map(g=>{
 const [args,question,a,b,check]=g.split('\n').map(r=>r.split('~'));
 return {v:args.slice(0,2).map(Number),metric:+args[2],param:args[3],stat:args[4],question,words:[a,b],check}
});

// Opening illustration. Use a common domain except for sample size. Preserve aspect ratios in geometric problems.
function plate(i,state){
 const q=contrasts[i],v=q.v[state],ds=q.v.map(n=>compute(i,n)),d=ds[state];
 const lime='#66f4ed',sky='#88b9ff',peach='#ffab78',mint='#a4f38d',paper='#ffffff',lav='#e0b3ff',dim='#bbc9e9',back='#090f49';
 const ink=[sky,lime,peach,lav],legend=[];
 const round=x=>+x.toFixed(2),p=a=>a.map(round).join(','),path=a=>'M'+a.map(p).join('L');
 let svg=`<svg viewBox="0 0 604 312" xmlns="http://www.w3.org/2000/svg" font-family="CourseSerif, STIX Two Text, Georgia, serif" role="img" aria-label="${esc(q.question[lang]+' '+q.param+' = '+v)}"><rect width="604" height="312" fill="${back}"/>`;
 const stroke=(a,c,w=2,op=1,dash='',anim=false)=>{
   if(a.length<2)return;
   svg+=`<path ${anim?'class="traced" pathLength="1"':''} d="${path(a)}" stroke="${c}" stroke-width="${w}" opacity="${op}" ${dash?'stroke-dasharray="'+dash+'"':''} stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
 };
 const line=(a,b,...args)=>stroke([a,b],...args);
 const fill=(a,c,op)=>{svg+=`<path d="${path(a)}Z" fill="${c}" opacity="${op}"/>`};
 const dot=([x,y],c,r=5,halo=false)=>{
   if(halo)svg+=`<circle cx="${round(x)}" cy="${round(y)}" r="${round(r+7)}" fill="${c}" opacity=".18"/>`;
   svg+=`<circle cx="${round(x)}" cy="${round(y)}" r="${r}" stroke="${back}" stroke-width="${r<4?.9:1.9}" fill="${c}"/>`
 };
 const text=(x,y,s,anchor='middle',col=dim,size=21)=>svg+=`<text x="${round(x)}" y="${round(y)}" font-size="${size}" text-anchor="${anchor}" fill="${col}">${esc(s)}</text>`;
 const key=(color,name)=>legend.push([color,name]);
 const finish=()=>({svg:svg+'</svg>',legend,d});
 if(d.heat){
   const at=z=>{
     const rgb=[[31,49,63],[50,125,148],[90,209,178],[222,247,130],[255,163,92],[255,101,66]];
     const t=Math.min(4.99999,5*Math.sqrt(z/100)),j=Math.floor(t);
     return 'rgb('+rgb[j].map((a,k)=>Math.round(a+(t-j)*(rgb[j+1][k]-a))).join(',')+')'
   };
   const side=14.6,x=116,y=18;
   d.heat.forEach((r,j)=>r.forEach((z,k)=>{
     svg+=`<rect x="${round(x+k*side)}" y="${round(y+j*side)}" width="14.1" height="14.1" fill="${at(z)}"/>`
   }));
   let u=x+9.5*side,w=y+9.5*side;
   line([u,w],[429,w],paper,1.5,.85,'4 5');dot([u,w],paper,5,true);
   for(let k=0;k<150;k++)svg+=`<rect x="450" y="${round(26+k*1.72)}" width="15" height="1.84" fill="${at(100*(1-k/149))}"/>`;
   [0,25,50,75,100].forEach(z=>text(479,291-2.58*z,z,'start',paper,21));
   key(paper,L('Centre of the plate','Центр пластини'));return finish()
 }
 const getSeries=data=>data.series.flatMap(s=>s.pts);
 const pts=ds.flatMap(getSeries),xx=pts.map(pt=>pt[0]),yy=pts.map(pt=>pt[1]);
 let a=Math.min(...xx),b=Math.max(...xx),c=Math.min(...yy),e=Math.max(...yy);
 if(i===2){c=0;e=1}
 if(i===17)c=0;
 if(i===29){a=0;b=v;c=0;e=.8}
 if(i===9)c=Math.min(c,3.5);
 if(i===25){c=-1.5;e=1.5}
 if(i===26){c=-.1;e=.75}
 const l=i===13?80:69,r=568,t=24,h=265;
 if(d.square&&i!==26){
   const unit=Math.max((b-a)/(r-l),(e-c)/(h-t)),ox=(a+b)/2,oy=(c+e)/2;
   a=ox-unit*(r-l)/2;b=ox+unit*(r-l)/2;c=oy-unit*(h-t)/2;e=oy+unit*(h-t)/2
 }
 const X=z=>l+(z-a)*(r-l)/(b-a),Y=z=>h-(z-c)*(h-t)/(e-c),xy=([x,y])=>[X(x),Y(y)];
 const clean=z=>String(+(+z).toPrecision(3)).replace('-','−');

 const grid=(z,isX)=>{
   const x=isX?X(z):l,y=isX?t:Y(z);
   line([x,y],[isX?x:r,isX?h:y],z===0?dim:'#89978d',z===0?1.4:1,z===0?.62:.21);
 };
 function ticks(a,b,n){
   const step=(b-a)/n,ord=10**Math.floor(Math.log10(step));
   const k=ord*[1,2,2.5,5,10].find(z=>ord*z>=step*.99999),arr=[];
   for(let j=Math.ceil(a/k-1e-8);j<=Math.floor(b/k+1e-8);j++)arr.push(j*k);
   return arr
 }
 const xt=ticks(a,b,6),yt=ticks(c,e,4);
 for(let z of xt){grid(z,true);text(X(z),298,clean(z))}
 for(let z of yt){grid(z,false);text(l-14,Y(z)+7,clean(z),'end')}
 
 const focus=(u,w,color=peach)=>dot(xy([u,w]),color,6,true);
 if(d.band){
   const [x0,x1]=d.band.map(X);
   fill([[x0,t],[x1,t],[x1,h],[x0,h]],lime,.12);
   for(let x of [x0,x1])line([x,t],[x,h],lime,1.7,.85);
   line([x0,t+4],[x1,t+4],lime,4);
   key(lime,L('Retained interval','Збережений відрізок'))
 }
 if(i===0){
   const size=2**(1-v),steps=[[1,1]];
   for(let j=0;j<1/size;j++)steps.push([1+size*(j+.5),1+size*j],[1+size*(j+.5),1+size*(j+1)]);
   steps.push([2,2]);d.series[1].pts=steps;
   line([X(1.3),h],[X(1.3),t],paper,1.6,.65,'4 5')
 }
 if(i===14)d.series.slice(2).forEach(s=>stroke(s.pts.map(xy),peach,3.6,.96));
 if(i===16||i===17){
   const f=i===16?d.series.at(-1).pts:d.series[0].pts;
   fill([[X(a),Y(0)],...f.map(xy),[X(b),Y(0)]],sky,.12)
 }
 if(i===16)key(lime,L('Trapezoids','Трапеції'));
 if(i===19){
   const p=d.series[0].pts.map(xy),z=d.series[1].pts.map(xy).reverse();
   fill([...p,...z],lime,.1)
 }
 if(i===20){const points=d.series[1].pts;line(xy(points[0]),xy(points.at(-1)),peach,3.3,1,'6 5');key(peach,L('Closure error','Похибка замикання'))}
 if(i===25)fill(d.series[1].pts.map(xy),lime,.12);
 if(i===26){
   const k=v;
   for(let m of [.006,.025,.06,.13,.25,.45,.75,1.2,1.8]){
     let buf=[];
     for(let j=0;j<=360;j++){
       const x=1+Math.sqrt(m)*Math.cos(j*Math.PI/180),y=1/k+Math.sqrt(m/k)*Math.sin(j*Math.PI/180);
       if(x>=a&&x<=b&&y>=c&&y<=e)buf.push(xy([x,y]));else{stroke(buf,dim,1.4,.36);buf=[]}
     }
     stroke(buf,dim,1.4,.36)
   }
 }
 if(i===29)fill([...d.series[0].pts,...d.series[1].pts.slice().reverse()].map(xy),mint,.2);
 if(d.line!=null)line([X(d.line),t],[X(d.line),h],paper,1.5,.75,'4 5');
 let top=[];
 const later=(...args)=>top.push(()=>dot(...args));
 d.series.forEach((s,k)=>{
   if(i===14&&k>1)return;
   const color=i===3&&k===1||i===27&&k===1?peach:i===29?(k<2?mint:k===2?peach:lime):i===26?[lime,peach,paper][k]:i===25?[dim,lime,peach][k]:i===8?[sky,lav,lime][k]:i===24?[dim,sky,peach,lime][k]:i===23?[lime,sky,peach][k]:i===16?(s.style==='fill'?lime:sky):ink[s.c];
   if(s.name)key(color,s.name);
   const ps=s.pts.map(xy);
   if(s.style==='fill'){
     fill(ps,lime,.14);stroke(ps,lime,1.55,.76);line(ps[1],ps[2],lime,2.5);later(ps[1],lime,4);later(ps[2],lime,4);return
   }
   const dash=s.style==='dash'&&i!==21;
   if(s.style!=='dots')stroke(ps,color,dash?2.3:(i===29?2.8:3.6),1,dash?'8 7':'',!dash&&ps.length>1);
   if(s.style==='dots'||s.style==='both')ps.forEach((p,n)=>{
     
     const focus=ps.length<=3||i===20&&n===ps.length-1;
     later(p,color,focus?6:ps.length>42?3.1:4.2,focus)
   });
   if(i===1&&k===0||i===15)later(ps[v-1],color,6,true);
   if(i===6)later(xy([v,k?-v:v]),color,6,true);
   if(i===7)later(xy([le(v),le(d.stats[k][1])]),color,6,true);
   if(i===11&&(v>1||!k))later(xy([v,k?d.stats[k][1]:0]),color,6,true);
   if(i===12&&k<3)later(xy([.95,d.stats[k][1]]),color,4.6);
   if(i===29&&k===3)later(ps.at(-1),color,5.8,true)
 });
 if(i===0){focus(1.3,d.stats[1][1]);key(peach,'fl(1.3)')}
 if(i===14)key(peach,L('Residuals','Залишки'));
 if(i===21){focus(1,v-1,sky);if(state===0)dot(xy([1,1]),lime,6,true)}
 if(i===24){
   const to=xy(d.series[3].pts[0]);
   line(xy([0,0]),to,lime,4);
   if(state===0){
     const ang=v*Math.PI/180,dx=13*Math.cos(ang),dy=-13*Math.sin(ang);
     stroke([[-dx,-dy],[-dx-dy,dx-dy],[-dy,dx]].map(p=>[p[0]+to[0],p[1]+to[1]]),peach,2)
   }
 }
 top.forEach(f=>f());
 return finish()
}


const contrastsChosen=new Map();
function compareLabel(i,state){
 const q=contrasts[i],number=q.v[state];
 return formatIndices(q.param)+' = '+number+(i===24?'°':'')
}
function plateView(i,state){
 const {d,svg,legend}=plate(i,state),q=contrasts[i];
 const stat=d.stats[q.metric][1];
 // Use extra significant digits around one and avoid a false zero from display rounding.
 const value=typeof stat==='number'&&stat!==0&&(Math.abs(stat)<.001||Math.abs(stat)>=1e5)
  ?(+stat.toExponential(3).split('e')[0])+' × 10<sup>'+Number(stat.toExponential(3).split('e')[1])+'</sup>':esc(fmt(stat));
 const badge=d.heat?L('Temperature','Температура'):`<span>↑ ${formatIndices(d.Y)}</span><span>→ ${formatIndices(d.X)}</span>`;
 const label=i===7?L('Cost ratio','Відношення витрат'):i===8?'SOR · '+formatIndices(q.stat):i===26?L('Steepest descent','Найшвидший спуск')+' · '+formatIndices(q.stat):i===19?'RK4 · '+formatIndices(q.stat):i===4||i===5?L('Residual','Нев’язка'):i===11?L('Equilibria','Рівноваги'):i===17?L('Nodes','Вузли'):i===22?L('Centre','Центр'):i===25?L('Relative error','Відносна похибка'):formatIndices(q.stat);
 return `<div class="trial-setup">${formatIndices(describeTrial(i))}</div><div class="plate-info"><div class="plate-axis">${badge}</div><div class="plate-value">${label} <span>${value}</span></div></div>
 <div class="plate-ink">${svg}</div>
 <div class="plate-key">${legend.map(([col,title])=>`<span><i data-swatch="${col}" style="background:${col}"></i>${formatIndices(title)}</span>`).join('')}</div>`
}
function correction(i){
 return `<div class="interpret"><strong>${L('What to check','На що звернути увагу')}</strong><p>${prose(esc(contrasts[i].check[lang]))}</p></div>`
}
function paperComparison(i){
 const q=contrasts[i];
 return `<div class="print-pair"><h3>${prose(esc(q.question[lang]))}</h3><div>${[0,1].map(k=>`<div><b>${compareLabel(i,k)}</b><div class="plate-panel">${plateView(i,k)}</div><p>${prose(esc(q.words[k][lang]))}</p></div>`).join('')}</div></div>`
}
function lessonOpening(i,sample=false){
 const q=contrasts[i],m=Math.floor(i/3),sel=contrastsChosen.get(i)??0;
 const title=sample?`<div class="kicker">${L('Explore a lesson','Спробуй урок')} / ${pad(i+1)}</div><h2>${prose(esc(q.question[lang]))}</h2>`:
 `<h2 class="opening-question">${prose(esc(q.question[lang]))}</h2>`;
 return `<div class="opening${sample?' sample':''}" ${sample?'':'id="overview"'} data-compare="${i}">
   <div class="studyhead opening-title">${title}</div>
   <div class="compare-options">
    <div class="compare-label">${L('Compare','Порівняй')} · ${formatIndices(labs[i][2+lang])}</div>
    <div class="case-switch" role="group" aria-label="${esc(labs[i][lang+2])}">${q.v.map((v,k)=>`<button type="button" data-variant="${k}" aria-pressed="${k===sel}"><span>${k?'B':'A'}</span> ${compareLabel(i,k)}</button>`).join('')}</div>
   </div>
   ${sample?'':`<div class="glass-plate"><button type="button" class="widen" data-expand-plot aria-label="${L('Enlarge graph','Збільшити графік')}" title="${L('Enlarge graph','Збільшити графік')}">${icon('expand')}</button>`}<div class="plate-panel" data-plate>${plateView(i,sel)}</div>${sample?'':'</div>'}
   <div class="compare-result"><p data-reading aria-live="polite" aria-atomic="true">${prose(esc(q.words[sel][lang]))}</p>
     ${sample?`<a class="compare-link" href="${unitLink12(i,'overview')}">${titles[i][lang]} ${arrowRight}</a>`:`<button type="button" class="compare-link" data-transfer>${L('Continue in the experiment','Продовжити в експерименті')} →</button>`}
   </div>
 </div>`
}
function activateOpening(el){
 const i=+el.dataset.compare,q=contrasts[i],options=Array.from(el.querySelectorAll('[data-variant]'));
 const arrange=k=>{
    if(contrastsChosen.get(i)===k||contrastsChosen.get(i)==null&&k===0)return;
    contrastsChosen.set(i,k);
    el.querySelector('[data-plate]').innerHTML=plateView(i,k);
    el.querySelector('[data-reading]').innerHTML=prose(esc(q.words[k][lang]));
    options.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));
 };
 options.forEach((button,k)=>{
   button.onclick=()=>arrange(k);
   button.onkeydown=e=>{
     if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
     e.preventDefault();options[1-k].focus();arrange(1-k)
   }
 });
 const go=el.querySelector('[data-transfer]');
 if(go)go.onclick=()=>{
   save('parameter'+i,q.v[contrastsChosen.get(i)??0]);
   location.hash=unitLink12(i,'experiment')
 };
}
function bindOpening(){document.querySelectorAll('[data-compare]').forEach(activateOpening)}
const featureChoices=[18,12,20,22],featureNames=[['Stability','Стійкість'],['Interpolation','Інтерполяція'],['Orbit','Орбіта'],['Heat','Тепло']];
let featureAt=0;
function showcase(){
 return `<section class="wrap gallery" id="explore" aria-label="${L('Visual experiments','Наочні експерименти')}">
   <div class="gallery-line"><div class="gallery-lead">${L('Visual experiments','Наочні експерименти')}</div>
   <div class="pick-figure" role="group" aria-label="${L('Choose an experiment','Вибери експеримент')}">
   ${featureNames.map((t,j)=>`<button type="button" data-feature="${j}" aria-pressed="${featureAt===j}">${t[lang]}</button>`).join('')}
   </div></div>
   <div id="feature">${lessonOpening(featureChoices[featureAt],true)}</div></section>`
}
function bindShowcase(){
 bindOpening();
 const choices=Array.from(document.querySelectorAll('[data-feature]'));
 choices.forEach((b,j)=>b.onclick=()=>{
   if(j===featureAt)return;
   featureAt=j;choices.forEach((el,k)=>el.setAttribute('aria-pressed',String(k===j)));
   $('#feature').innerHTML=lessonOpening(featureChoices[j],true);bindOpening()
 })
}
// Project a moving mathematical surface under the fixed lettering on the cover.
function coverMotion(){
 const paths=[...document.querySelectorAll('.front .fold g[stroke] path')],box=$('.installation');
 if(paths.length!==85||matchMedia('(prefers-reduced-motion: reduce)').matches)return ()=>{};
 let phase=0,target=0,frame=0,last=0;
 const position=(u,v)=>{
   const z=(.8*Math.sin(u*12+v*3.2+.3+phase)+.25*Math.cos(6*u-2*v-phase*.8))*Math.sin(v*2.95)**1.4;
   return (140+810*u+106*v).toFixed(1)+','+(624-352.35*u+105*v-59*z).toFixed(1)
 };
 const paint=now=>{
    if(now-last<35){frame=requestAnimationFrame(paint);return}
    last=now;phase+=.18*(target-phase);
    if(Math.abs(phase-target)<.005)phase=target;
    const pts=seq(19,j=>seq(66,k=>position(k/65,j/18)));
    paths.forEach((el,k)=>el.setAttribute('d','M'+(k<19?pts[k]:pts.map(row=>row[k-19])).join(' ')));
    frame=phase===target?0:requestAnimationFrame(paint)
 };
 const update=val=>{target=val;if(!frame)frame=requestAnimationFrame(paint)};
 box.onpointermove=e=>{const r=box.getBoundingClientRect();if(e.pointerType==='mouse'&&r.width)update(((e.clientX-r.left)/r.width-.5)*3.3)};
 box.onpointerleave=()=>update(0);
 return ()=>{cancelAnimationFrame(frame);box.onpointermove=box.onpointerleave=null}
}


// Short experimental conditions stay next to the visual when either state is selected.
const trials=`x = 1.3,   1 ≤ x < 2
a = √(1 + h) − 1,   b = h / (√(1 + h) + 1)
xₙ₊₁ = r xₙ(1 − xₙ),   x₀ = 0.21
f(x) = x² − 2,   [1, 2]
f(x) = x² − 2,   x₀ = 2
f(x) = x² − 2,   x₀ = 1,   x₁ = 2
ax + y = 1,   x + y = 2,   a = 10⁻ᵏ
2n³ / 3   vs.   2n²
4x + y = 5,   x + 3y = 4
A = diag(4, b),   v₀ = (1, 1)
x² + y² = 2,   x = y,   x₀ = y₀ = a
x(ρ − 1 − x² / β) = 0,   β = 8/3
f(x) = 1 / (1 + 25x²)
(0, 0),   (1, a),   (2, 0)
x = 0, 1, 2, 3, 4
f(x) = sin(x),   x = 1,   h = 10⁻ᵏ
f(x) = sin(x),   0 ≤ x ≤ π,   I = 2
f(x) = 1 / (1 + 100(x − 0.4)²),   0 ≤ x ≤ 1
y′ = −2y,   y(0) = 1
y′ = y,   y(0) = 1,   t = 2
μ = 1,   r₀ = (1, 0),   v₀ = (0, 1),   T = 2π
y″ = −2,   y(0) = 0,   y′(0) = s,   y(1) = 1
19 × 19
u₀ = 1,   uₙ = Gⁿ
q = (cos θ, sin θ),   b = (2, 1)
A = diag(2, σ₂)
A = diag(1, κ),   b = (1, 1)
f(x) = (x − 3)²,   [0, 10]
F(x, y) = (x² + 9y²) / 2,   x₀ = y₀ = 1
f(x) = x²,   0 ≤ x ≤ 1,   I = 1/3`.split('\n');
function describeTrial(i){
 if(i===22)return L('19 × 19 grid, upper edge at 100, other edges at 0','Сітка 19 × 19, верхній край 100, решта країв 0');
 if(i===7)return L('Factorization 2n³/3  ·  Substitution 2n²','Розклад 2n³/3  ·  Підстановки 2n²');
 if(i===14)return L('Fit a line to five observations at x = 0, 1, 2, 3, 4','Пряма за п’ятьма точками при x = 0, 1, 2, 3, 4');
 return trials[i]
}
function markPlotSamples(box,probe){
 const plot=box.querySelector('svg'),tip=box.querySelector('.coordinate'),point=box.querySelector('.point');
 const {points,W,H}=probe;
 if(!points.length)return;
 const hairX=box.querySelector('.probe-x'),hairY=box.querySelector('.probe-y');
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 let cursor=0;
 const close=()=>{tip.hidden=point.hidden=hairX.hidden=hairY.hidden=true;hairX.innerHTML=''};
 const map=()=>{
   const b=plot.getBoundingClientRect(),frame=box.getBoundingClientRect();
   return {w:b.width,h:b.height,x:b.left-frame.left,y:b.top-frame.top,frame}
 };
 const show=(index,m)=>{
   const [u,v,value,color,series]=points[index];
   const left=m.x+u*m.w/W,top=m.y+v*m.h/H;cursor=index;
   tip.hidden=point.hidden=hairX.hidden=hairY.hidden=false;
   hairX.style.cssText='top:'+m.y+'px;height:'+m.h+'px;left:'+left+'px';
   hairY.style.cssText='left:'+m.x+'px;width:'+m.w+'px;top:'+top+'px';
   point.style.cssText='left:'+left+'px;top:'+top+'px;background:'+color;
   tip.textContent=(series?series+'\n':'')+value;tip.style.borderLeftColor=color;
   const shared=probe.compare?.(index);
   hairX.innerHTML='';
   tip.classList.toggle('shared15',!!shared);
   if(shared){
    const [heading,rows]=shared;
    tip.innerHTML='<b>'+esc(heading)+'</b>'+rows.map(([name,z,c])=>
     `<span style="--accent:${c}">${esc(name)}<strong>${esc(z)}</strong></span>`).join('');
    hairX.innerHTML=rows.filter(row=>Math.abs(row[3]-v)>2).map(row=>`<i style="top:${row[3]*100/H}%;background:${row[2]}"></i>`).join('')
   }
   tip.style.left=clamp(left-tip.offsetWidth/2,4,m.frame.width-tip.offsetWidth-4)+'px';
   const side=shared&&Math.max(left,m.frame.width-left)>tip.offsetWidth+23;
   if(side)tip.style.left=(left>m.frame.width/2?left-tip.offsetWidth-15:left+15)+'px';
   tip.style.top=clamp(side?top-tip.offsetHeight/2:top>tip.offsetHeight+16?top-tip.offsetHeight-13:top+13,4,m.frame.height-tip.offsetHeight-4)+'px';
 };
 function seek(ev){
   const m=map();if(!m.w||!m.h)return;
   const x=(ev.clientX-m.frame.left-m.x)*W/m.w,y=(ev.clientY-m.frame.top-m.y)*H/m.h;
   let best=Infinity,k=0;
   points.forEach((p,j)=>{const d=(p[0]-x)**2+(p[1]-y)**2;if(d<best){best=d;k=j}});
   if(best>Math.max(38,W*.1)**2)close();else show(k,m)
 }
 plot.setAttribute('tabindex','0');
 plot.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight ArrowUp ArrowDown Home End Escape');
 plot.onpointermove=plot.onpointerdown=seek;
 plot.onpointerleave=e=>{if(e.pointerType!=='touch')close()};
 plot.onpointercancel=plot.onblur=close;
 plot.onfocus=()=>{if(tip.hidden&&plot.matches?.(':focus-visible'))show(cursor,map())};
 plot.onkeydown=e=>{
   if(e.key==='Escape'){close();return}
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
   e.preventDefault();
   let j=cursor,delta=e.shiftKey?10:1;
   if(e.key==='Home')j=0;
   if(e.key==='End')j=points.length-1;
   if(e.key==='ArrowLeft')j-=delta;
   if(e.key==='ArrowRight')j+=delta;
   if(e.key==='ArrowUp'||e.key==='ArrowDown'){
     const [x,y]=points[cursor],s=e.key==='ArrowUp'?-1:1;
     let best=Infinity;
     points.forEach((pt,k)=>{
       const dx=pt[0]-x,dy=(pt[1]-y)*s;
       if(dy<=.1)return;
       const cost=dx*dx*9+dy*dy;
       if(cost<best){best=cost;j=k}
     })
   }
   show(clamp(j,0,points.length-1),map());
   tip.setAttribute('role','status')
 };
}
function plotHandles(){
 return '<span class="probe-x" hidden></span><span class="probe-y" hidden></span><span hidden class="point"></span><span hidden class="coordinate"></span>'
}

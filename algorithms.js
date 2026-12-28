// Every row pairs a transferable instruction with the arithmetic for this particular input.
const procedures=String.raw`1~Convert to binary64~Перехід до binary64
Write 5.25 in binary64 and recover the original number.~Запиши 5,25 у форматі binary64 і віднови початкове число.
Record the sign bit. Split the magnitude into its integer and fractional parts.~Запиши біт знака. Розділи модуль числа на цілу й дробову частини.~s=0,\quad 5.25=5+0.25
Divide the integer by two until the quotient is zero. The final division of 1 by 2 gives quotient 0 and remainder 1. Read the remainders backwards to get 101.~Діли цілу частину на два до нульової частки. Останнє ділення 1 на 2 дає частку 0 й остачу 1. Прочитай остачі у зворотному порядку й отримай 101.~5=2\cdot2+1,\quad 2=2\cdot1+0
Double the fraction. Record the integer bit, subtract it, then double the remainder. Stop at zero or keep extra bits for rounding. Here the two bits are 0 and 1.~Подвоюй дріб. Щоразу записуй цілу частину й віднімай її перед наступним подвоєнням. Зупинись на нулі або залиш запас бітів для округлення. Тут отримуємо біти 0 та 1.~2\cdot0.25=0.5,\quad 2\cdot0.5=1
Join the bits. For a normal number, shift the point until one leading 1 remains. Count the shifts to obtain the exponent.~З’єднай біти. Для нормального числа пересунь крапку так, щоб перед нею залишилася одна одиниця. Полічи зсуви, щоб знайти показник.~(101.01)_2=(1.0101)_2\cdot2^2
Add the bias to the exponent. Drop the leading 1 and keep 52 fraction bits. Pad with zeros or round to nearest, breaking ties toward the even last bit.~Додай зміщення до показника. Відкинь початкову одиницю й залиш 52 біти дробу. Допиши нулі або округли до найближчого, а за рівності відстаней обери парний останній біт.~E=2+1023=1025,\quad b=0101\ldots
Check by restoring the leading 1, the unbiased exponent and the sign.~Для перевірки поверни початкову одиницю, показник без зміщення та знак.~(1+2^{-2}+2^{-4})\,2^2=5.25

1~Machine epsilon~Машинний епсилон
Find the distance from 1 to the next larger binary64 number using round-to-nearest.~Знайди відстань від 1 до наступного більшого числа binary64 за округлення до найближчого.
Start with a gap that changes the sum.~Почни з доданка, який змінює суму.~h=1,\quad 1+h=2
Compute the sum with half the gap in the target precision. If the result exceeds 1, keep the smaller gap and test again.~Обчисли суму з половиною доданка в потрібній точності. Якщо сума перевищує 1, заміни доданок його половиною й повтори тест.~1+h/2=1.5,\quad h\gets0.5
When the trial sum first rounds to 1, return the last successful gap. Do not halve it again.~Коли пробна сума вперше округлиться до 1, поверни останній успішний доданок без наступного ділення.~\mathrm{fl}(1+2^{-53})=1
Check that the returned gap still changes 1. Unit roundoff for this rounding mode is half the gap.~Перевір, що знайдений доданок змінює 1. Межа відносної похибки округлення для нормальних чисел дорівнює половині цієї відстані.~\varepsilon=2^{-52},\quad u=2^{-53}

2~Propagate a measurement error~Поширення похибки вимірювання
The radius is 10 ± 0.02 cm. Estimate the uncertainty of the area and check the bound directly.~Радіус дорівнює 10 ± 0,02 см. Оціни похибку площі та перевір її межу безпосередньо.
Write the formula and evaluate it at the measured radius. Keep full precision for the next steps.~Запиши формулу та підстав виміряний радіус. Для подальших дій збережи всі цифри.~A(10)=\pi\cdot10^2=100\pi
Differentiate with respect to each uncertain input. Evaluate the derivative at the measured value.~Знайди похідну за кожним неточно відомим параметром. Підстав виміряне значення.~A'(10)=2\pi\cdot10=20\pi
Multiply each absolute derivative by the corresponding error bound and add the products. This gives a first-order estimate in square centimetres.~Помножи модуль кожної похідної на межу відповідної похибки та додай добутки. Отримаєш оцінку першого порядку в квадратних сантиметрах.~|\Delta A|\approx20\pi\cdot0.02=0.4\pi
For a nonzero nominal area divide by its magnitude. Divide this relative error by that of the radius to obtain the relative condition number, here 2.~Якщо номінальна площа ненульова, поділи оцінку на її модуль. Поділи відносну похибку площі на відносну похибку радіуса, щоб отримати відносне число обумовленості. Тут воно дорівнює 2.~\frac{0.4\pi}{100\pi}=0.004=2\cdot0.002
Check both endpoints. Area increases here, so the larger absolute change is a rigorous bound. Keep the quadratic correction.~Перевір обидва кінці інтервалу. Площа тут зростає, тому більша з двох абсолютних змін дає строгу межу. Врахуй квадратичну поправку.~A(10.02)-A(10)=0.4004\pi

2~Avoid cancellation~Як уникнути втрати значущих цифр
Evaluate √(1 + h) − 1 for h = 10⁻¹⁶ in binary64.~Обчисли √(1 + h) − 1 для h = 10⁻¹⁶ у форматі binary64.
Check which digits survive addition. Here the rounded input to the square root is exactly 1.~З’ясуй, які цифри зберігаються після додавання. Тут аргумент кореня після округлення дорівнює одиниці.~\mathrm{fl}(1+h)=1
Multiply numerator and denominator by the conjugate expression. Simplify the numerator symbolically before substituting numbers.~Помнож чисельник і знаменник на спряжений вираз. Спрости чисельник алгебраїчно до підстановки чисел.~(\sqrt{1+h}-1)(\sqrt{1+h}+1)=h
Compute the denominator, then divide the original small input by it. Check the magnitude using the derivative at zero.~Обчисли знаменник і поділи на нього початковий малий доданок. Перевір порядок величини за похідною в нулі.~\frac{h}{\sqrt{1+h}+1}\approx5\cdot10^{-17}

3~Iterate a logistic map~Ітерації логістичного відображення
Start at 0.2 with r = 2. Look for a fixed point to within 10⁻⁸, using at most 100 updates.~Почни з 0,2 при r = 2. Шукай нерухому точку з точністю 10⁻⁸ за щонайбільше 100 оновлень.
Write down the map and the initial value. For r between 0 and 4, all iterates starting in the unit interval stay there.~Запиши відображення й початкове значення. Для r від 0 до 4 усі ітерації з одиничного відрізка залишаються в ньому.~g(x)=2x(1-x),\quad x_0=0.2
Use the same old value in both factors. Keep the new value in a separate variable.~Підстав те саме попереднє значення в обидва множники. Збережи нове значення окремо.~x_1=2\cdot0.2\cdot0.8=0.32
Record the iteration number and the change. Now replace the old value and repeat.~Запиши номер ітерації та величину зміни. Тепер заміни попереднє значення й повтори обчислення.~x_2=0.4352,\quad x_3=0.49160192
Test the fixed-point residual on the new value. If it is still large, continue until the limit. At the limit report the residual.~Обчисли нев’язку рівняння нерухомої точки для нового значення. Якщо вона завелика, продовжуй до ліміту. Після вичерпання ліміту вкажи нев’язку.~|g(x_6)-x_6|<10^{-8}
Solve g(x) = x as a check. Compute the absolute slope at the observed limit to test local attraction.~Для перевірки розв’яжи g(x) = x. Обчисли модуль похідної в знайденій границі, щоб перевірити локальне притягання.~x_\ast=1-1/2=0.5,\quad |g'(0.5)|=0

3~Detect a period-two cycle~Виявлення циклу періоду два
Check the long-run behaviour of the logistic map for r = 3.2 and x₀ = 0.2.~Перевір довготривалу поведінку логістичного відображення для r = 3,2 та x₀ = 0,2.
Compute the next value from the current one. Keep the same parameter throughout the run.~Обчислюй наступне значення з поточного. Не змінюй параметр протягом запуску.~x_1=3.2\cdot0.2\cdot0.8=0.512
Perform 100 updates before recording the tail. These initial updates reduce the influence of the transient.~Виконай 100 оновлень до запису останніх значень. Так ти зменшиш вплив перехідного процесу.~x_{100}\approx0.79945549
Keep the next twenty values. Compare each one with its immediate predecessor and the value two steps back.~Збережи наступні двадцять значень. Порівняй кожне із сусіднім попереднім і зі значенням два кроки тому.~x_{101}\approx0.51304451,\quad x_{102}\approx0.79945549
Check that all two-step differences in the tail are small while adjacent values remain distinct. Repeat with a longer transient before reporting a numerical cycle.~Переконайся, що всі різниці через два кроки малі, а сусідні значення відрізняються. Збільш тривалість перехідного процесу й повтори тест перед висновком про чисельний цикл.~|x_{102}-x_{100}|<10^{-8},\quad |x_{102}-x_{101}|>0.28
For a bifurcation diagram repeat for a grid of r values. Plot the saved tail vertically above each r. Two distinct heights indicate a candidate period-two orbit.~Для біфуркаційної діаграми повтори запуск на сітці значень r. Над кожним r нанеси збережені значення. Дві різні висоти вказують на можливий цикл періоду два.~(r,x_n)\approx(3.2,0.51304),\quad (3.2,0.79946)

4~Bisect a bracket~Поділ відрізка навпіл
Solve x² − 2 = 0 on [1, 2]. Guarantee an absolute error of at most 0.01.~Розв’яжи x² − 2 = 0 на [1, 2]. Гарантуй абсолютну похибку не більш як 0,01.
Check continuity. Evaluate both endpoints and return any exact zero. Otherwise require opposite signs.~Перевір неперервність. Обчисли значення на кінцях і поверни точний корінь, якщо він є. Інакше переконайся, що знаки різні.~f(1)=-1,\quad f(2)=2
Compute the midpoint and evaluate the function there. If it vanishes, return the midpoint immediately.~Знайди середину й обчисли в ній значення функції. Якщо отримано нуль, одразу поверни середину.~m=1+(2-1)/2=1.5,\quad f(m)=0.25
Replace the endpoint with the same sign as the midpoint. Retain both endpoint values for the next pass.~Заміни той кінець, де знак такий самий, як у середині. Збережи обидва крайні значення функції для наступного кроку.~[a,b]\gets[1,1.5]
Repeat the sign test on the new midpoint. If rounding makes it equal to an endpoint before reaching tolerance, report the precision limit.~Повтори перевірку знака для нової середини. Якщо через округлення вона збігається з кінцем до досягнення точності, повідом про межу точності.~f(1.25)=-0.4375,\quad [a,b]\gets[1.25,1.5]
After each update compare half the current length with the tolerance. Here six halvings suffice since the initial half-length drops by a factor of 64.~Після кожного оновлення порівняй половину поточної довжини з допуском. Тут достатньо шести поділів, бо початкова півдовжина зменшується у 64 рази.~[a_6,b_6]=[1.40625,1.421875]
Return the midpoint of the final bracket together with its error bound. Check that the endpoint signs still differ.~Поверни середину останнього відрізка разом із межею похибки. Перевір, що знаки на кінцях досі різні.~m_6=1.4140625,\quad |m_6-\sqrt{2}|\le0.0078125

5~Newton’s method~Метод Ньютона
Find √2 from x₀ = 2. Require both the residual and the last change to be below 10⁻⁸ within 30 iterations.~Знайди √2 з початкового x₀ = 2. Вимагай, щоб і нев’язка, і остання зміна були менші за 10⁻⁸ за щонайбільше 30 ітерацій.
Write the equation as f(x) = 0 and differentiate. Check whether the starting value is already a root.~Запиши рівняння у вигляді f(x) = 0 і знайди похідну. Перевір, чи початкове значення вже є коренем.~f(x)=x^2-2,\quad f'(x)=2x
Compute the value and slope at the same point. If the slope is too small for the scale of the problem, use a bracketed step or change the start.~Обчисли значення й похідну в одній точці. Якщо нахил замалий для масштабу задачі, зроби крок бісекції на відрізку зі зміною знака або зміни старт.~f(2)=2,\quad f'(2)=4
Divide the function value by the slope. Subtract this signed correction from the old value.~Поділи значення функції на похідну. Відніми цю поправку з урахуванням її знака від попереднього наближення.~x_1=2-\frac{2}{4}=1.5
Recompute both quantities at the new point before applying the same rule again.~Заново обчисли обидві величини в новій точці й повтори правило.~x_2=1.5-\frac{0.25}{3}=\frac{17}{12}
Compare the change and the new residual with their tolerances. If either test fails, repeat. Report failure if the limit is reached.~Порівняй зміну та нову нев’язку з допусками. Якщо хоча б одна завелика, повтори крок. Якщо ліміт вичерпано, повідом про незбіжність за відведені ітерації.~|x_5-x_4|<10^{-8},\quad |f(x_5)|<10^{-8}
Check the positive root by squaring the unrounded answer. Round only for display.~Перевір додатний корінь, піднісши до квадрата неокруглене значення. Округли лише для запису відповіді.~x_5\approx1.41421356237

5~Draw Newton basins~Побудова басейнів Ньютона
Colour the starting points for z³ = 1. Trace the pixel whose initial value is −0.5.~Розфарбуй стартові точки для z³ = 1. Простеж піксель із початковим значенням −0,5.
List the target roots and assign each a colour. Map each pixel centre to a complex starting value.~Випиши корені й признач кожному колір. Кожному центру пікселя постав у відповідність початкове комплексне число.~1,\quad \frac{-1\pm i\sqrt{3}}{2}
Check the residual. If it is large and the derivative vanishes, leave the pixel unclassified. Otherwise compute a Newton update.~Перевір нев’язку. Якщо вона велика, а похідна нульова, залиш піксель без класифікації. Інакше зроби крок Ньютона.~z_1=-0.5-\frac{-1.125}{0.75}=1
Repeat until the residual is below 10⁻⁸ or 50 steps have elapsed. Test the last point too.~Повторюй, доки нев’язка не стане меншою за 10⁻⁸ або не мине 50 кроків. Перевір і останню точку.~|z_1^3-1|=0
For converged pixels choose the nearest root and vary brightness with iteration count. Give all unresolved pixels a separate neutral colour.~Для точок, що збіглися, обери найближчий корінь і визнач яскравість за кількістю кроків. Для решти використовуй окремий нейтральний колір.~|z_1-1|=0,\quad n=1

6~Secant method~Метод січних
Solve x² − 2 = 0 starting at 1 and 2 without a derivative. Use tolerance 10⁻⁸ and at most 30 updates.~Розв’яжи x² − 2 = 0 зі стартовими точками 1 і 2 без похідної. Візьми допуск 10⁻⁸ і ліміт у 30 оновлень.
Label the older and newer points. Store both function values and accept any exact root.~Познач попередню й поточну точки. Збережи обидва значення функції та перевір, чи немає точного кореня.~x_0=1,\quad f_0=-1,\quad x_1=2,\quad f_1=2
Subtract in the same order for x and f. When the function difference is numerically zero, choose a new point or use bisection on a valid bracket.~Віднімай в одному порядку для x і f. Якщо різниця значень функції чисельно нульова, обери іншу точку або застосуй бісекцію на відрізку зі зміною знака.~\Delta x=2-1=1,\quad \Delta f=2-(-1)=3
Multiply the newer function value by the ratio of differences and subtract from the newer point.~Помнож поточне значення функції на відношення різниць і відніми добуток від поточної точки.~x_2=2-2\cdot\frac{1}{3}=\frac{4}{3}
Evaluate the function once at the new point. Drop the oldest pair, shift the newer pair back and repeat.~Один раз обчисли функцію в новій точці. Відкинь найстарішу пару, посунь поточну на її місце й повтори крок.~f_2=-\frac{2}{9},\quad x_3=\frac{7}{5}
Stop when both the residual and the change are small. At the iteration limit report the last residual. Check by substitution because the two points need not bracket a root.~Зупинись, коли і нев’язка, і зміна малі. На межі ітерацій вкажи останню нев’язку. Перевір підстановкою, бо дві останні точки можуть не охоплювати корінь.~x\approx1.41421356237,\quad |x^2-2|<10^{-8}

6~Estimate convergence order~Оцінювання порядку збіжності
Estimate the observed order of secant iterations for √2 using the same starting points 1 and 2.~Оціни спостережуваний порядок збіжності методу січних для √2 з тими самими початковими точками 1 та 2.
Save the iterates at full precision. Use a sufficiently accurate reference root and take absolute differences.~Зберігай наближення без проміжного округлення. Візьми достатньо точне еталонне значення кореня й обчисли модулі різниць.~e_k=|x_k-\sqrt{2}|
Select three consecutive errors after the initial transient but before roundoff dominates. Skip zero errors and equal successive errors.~Вибери три послідовні похибки після початкового перехідного процесу, поки не домінує округлення. Пропусти нульові й однакові сусідні похибки.~e_4\approx4.206\cdot10^{-4},\quad e_5\approx2.124\cdot10^{-6}
Form two consecutive error ratios. Use the same order of division each time.~Знайди два послідовні відношення похибок. Обидва рази діли новішу похибку на попередню.~e_6\approx3.158\cdot10^{-10},\quad e_6/e_5\approx0.000149
Divide the logarithm of the newer ratio by the logarithm of the older ratio. Compare with the theoretical order. A single triple only estimates it.~Поділи логарифм новішого відношення на логарифм попереднього. Порівняй із теоретичним порядком. Одна трійка дає лише оцінку.~p\approx\frac{\mathrm{ln}(e_6/e_5)}{\mathrm{ln}(e_5/e_4)}\approx1.67
Check the next error against machine precision before using it. Here stop and use higher precision for further estimates.~Перш ніж використовувати наступну похибку, порівняй її з машинною точністю. Тут зупинись і для подальших оцінок підвищ точність арифметики.~e_7<10^{-15},\quad \frac{1+\sqrt{5}}{2}\approx1.618

7~Eliminate with partial pivoting~Виключення з частковим вибором головного елемента
Solve x + 2y = 5 and 3x + y = 5 by row operations.~Розв’яжи систему x + 2y = 5 і 3x + y = 5 за допомогою перетворень рядків.
Write the coefficients and right side in each row. Keep a copy of the original system.~Випиши в кожному рядку коефіцієнти та праву частину. Збережи копію початкової системи.~R_1=(1,2,5),\quad R_2=(3,1,5)
Find the largest absolute entry in the active column at or below the diagonal. Swap its entire row into the pivot position.~Серед елементів поточного стовпця від діагоналі вниз вибери найбільший за модулем. Перестав увесь його рядок на місце головного.~R_1=(3,1,5),\quad R_2=(1,2,5)
Check the pivot before division. If the whole active column vanishes, a unique solution is impossible. Otherwise compute a multiplier for each lower row.~Перевір головний елемент перед діленням. Якщо весь активний стовпець нульовий, єдиного розв’язку немає. Інакше обчисли множник для кожного нижнього рядка.~m_{21}=\frac{1}{3}
Subtract the scaled pivot row from the lower row, including its right side. Repeat for each remaining column.~Відніми від нижнього рядка головний рядок, помножений на знайдений множник. Онови й праву частину. Повтори для решти стовпців.~R_2\gets R_2-\frac{1}{3}R_1=(0,\frac{5}{3},\frac{10}{3})
Solve from the bottom up. Subtract the known terms in each row and divide by its diagonal entry.~Рухайся знизу вгору. У кожному рядку відніми відомі доданки й поділи залишок на діагональний елемент.~y=2,\quad x=(5-2)/3=1
Substitute in the original equations and compare both right sides.~Підстав результат у початкові рівняння й порівняй обидві праві частини.~1+2\cdot2=5,\quad 3\cdot1+2=5

8~Factor once, solve twice~Один розклад для двох правих частин
Factor the matrix with rows (4, 2) and (2, 3). Solve first for b = (6, 5), then for (4, 4).~Розклади матрицю з рядками (4, 2) та (2, 3). Розв’яжи систему спочатку для b = (6, 5), потім для (4, 4).
Copy A into U. Start L and P as identities. Choose the pivot by magnitude in the active column.~Скопіюй A в U. Почни з одиничних L та P. Вибери головний елемент за модулем в активному стовпці.~U=A,\quad L=P=I
For a swap, exchange rows of U and P and the already filled columns of those rows in L. No swap is needed here. Stop at a zero pivot after pivoting.~При перестановці обміняй рядки U та P і вже заповнені частини цих рядків у L. Тут перестановка не потрібна. Якщо після вибору головний елемент нульовий, зупинись.~|4|>|2|,\quad P=I
Store each multiplier below the diagonal of L. Subtract the corresponding multiple of the pivot row in U. Repeat to triangular form.~Запиши множники під діагоналлю L. Відніми відповідні кратні головного рядка в U. Продовжуй до трикутного вигляду.~L_{21}=2/4,\quad U_{22}=3-0.5\cdot2=2
Permute b using P. Solve Ly = Pb from the first row down, using the unit diagonal.~Перестав компоненти b за допомогою P. Розв’яжи Ly = Pb згори вниз, враховуючи одиничну діагональ.~y_1=6,\quad y_2=5-0.5\cdot6=2
Solve Ux = y from the last row up and check Ax against b.~Розв’яжи Ux = y знизу вгору та порівняй Ax із b.~x_2=2/2=1,\quad x_1=(6-2)/4=1
For the second right side repeat only the permutation and the two triangular solves. Verify by multiplying by A.~Для другої правої частини повтори лише перестановку й два трикутні розв’язання. Перевір множенням на A.~y=(4,2),\quad x=(0.5,1)

8~Count arithmetic operations~Підрахунок арифметичних операцій
Estimate the cost of solving three dense systems of order 300 that share the same matrix. Keep leading terms.~Оціни витрати на розв’язання трьох щільних систем порядку 300 з однією матрицею. Врахуй провідні доданки.
Count one multiplication and one subtraction for each entry in a trailing square block of side m.~Для кожного елемента квадратного блока зі стороною m, який ще треба оновити, порахуй одне множення й одне віднімання.~C_m=2m^2
Sum over decreasing block sizes. Substitute the matrix order into the leading cubic term for one factorization.~Додай витрати для блоків спадного розміру. Підстав порядок матриці у провідний кубічний доданок для одного розкладу.~C_F\approx2n^3/3=18000000
Count a forward and a backward substitution for each right side. Each costs approximately n² arithmetic operations.~Для кожної правої частини порахуй пряму й зворотну підстановки. Кожна потребує приблизно n² арифметичних операцій.~C_S\approx2\cdot300^2=180000
Pay for the factorization once, then add three pairs of substitutions. Compare with factoring afresh for every right side.~Врахуй розклад один раз і додай три пари підстановок. Порівняй з обчисленням розкладу заново для кожної правої частини.~C_F+3C_S\approx18540000
Verify the saving by counting the two avoided factorizations. This is a leading-order operation count, so runtime also depends on memory and implementation.~Перевір економію за двома розкладами, яких вдалося уникнути. Це оцінка кількості операцій за провідним доданком. Час також залежить від пам’яті та реалізації.~3(C_F+C_S)\approx54540000,\quad 2C_F\approx36000000

9~Jacobi iteration~Ітерація Якобі
Solve 4x + y = 5 and x + 3y = 4 from (0, 0). Use a residual tolerance of 10⁻⁸ and at most 100 sweeps.~Розв’яжи 4x + y = 5 та x + 3y = 4 зі стартом (0, 0). Допуск для нев’язки дорівнює 10⁻⁸, ліміт становить 100 проходів.
Check for nonzero diagonal entries. Strict row diagonal dominance guarantees convergence here. Isolate one variable per row.~Перевір ненульову діагональ. Тут строга діагональна перевага за рядками гарантує збіжність. Вирази по одній змінній із кожного рівняння.~x=(5-y)/4,\quad y=(4-x)/3
Freeze the current vector. Write the first result into a separate vector.~Зафіксуй поточний вектор. Запиши перший результат в окремий вектор.~x_1=(5-y_0)/4=1.25
Use the old x even though the new x is available. Replace the old vector only after finishing all rows.~Використай попереднє x, хоча нове вже відоме. Заміни попередній вектор лише після проходу всіх рядків.~y_1=(4-x_0)/3=4/3
Repeat with the saved pair. Check that both new components use values from the same sweep.~Повтори обчислення зі збереженою парою. Переконайся, що обидві нові компоненти використовують дані з одного проходу.~x_2=11/12,\quad y_2=11/12
After each sweep test the largest absolute equation residual. At the limit report whether the tolerance was reached. Verify the limiting pair by substitution.~Після кожного проходу обчисли найбільший модуль нев’язки серед рівнянь. На межі ітерацій вкажи, чи досягнуто допуску. Перевір граничну пару підстановкою.~\max(|5-4x-y|,|4-x-3y|)<10^{-8}
Check the limiting values in both rows. The first sum must be 5 and the second 4.~Перевір граничні значення в обох рядках. Перша сума має дорівнювати 5, а друга 4.~(x,y)\approx(1,1)

9~Gauss–Seidel and SOR~Методи Гауса–Зейделя та релаксації
Use the same equations 4x + y = 5 and x + 3y = 4 from (0, 0). Compare ω = 1 and 1.1.~Для тих самих рівнянь 4x + y = 5 та x + 3y = 4 почни з (0, 0). Порівняй ω = 1 та 1,1.
Check the diagonal. For this symmetric positive definite matrix choose ω between 0 and 2. Setting it to 1 gives Gauss–Seidel.~Перевір діагональ. Для цієї симетричної додатно визначеної матриці візьми ω між 0 і 2. Одиниця дає метод Гаусса — Зейделя.~4>0,\quad \det A=4\cdot3-1=11
Solve the first row for x. Move a fraction ω of the way from the old x to that trial value. Store it immediately.~Вирази x із першого рядка. Додай до попереднього x різницю між пробним і попереднім значеннями, помножену на ω. Одразу запиши результат.~x_1=0+1.1(5/4-0)=1.375
Use this updated x in the second row. Apply the same relaxation to y.~Підстав оновлене x у другий рядок. Застосуй ту саму релаксацію до y.~y_1=1.1(4-1.375)/3=0.9625
Restart with ω = 1 to compare the first sweep. Always use the latest available components.~Для порівняння почни знову з ω = 1. Завжди використовуй найновіші доступні компоненти.~x_1=1.25,\quad y_1=11/12
Continue each run until the maximum absolute residual drops below 10⁻⁸. If 100 sweeps fail, report the residual and revisit ω.~Продовжуй кожен запуск до найбільшої абсолютної нев’язки меншої за 10⁻⁸. Якщо 100 проходів не вистачило, вкажи нев’язку та переглянь ω.~(x,y)\approx(1,1),\quad Ax\approx b

10~Power iteration~Степенева ітерація
Find the dominant eigenpair of the diagonal matrix with entries 4 and 1. Start with (1, 1).~Знайди домінантну власну пару діагональної матриці з елементами 4 та 1. Почни з (1, 1).
Choose a nonzero vector with a component along the dominant direction. Multiply by A.~Вибери ненульовий вектор із компонентою вздовж домінантного напряму. Помнож на A.~w=A v_0=(4,1)
Compute the Euclidean norm. If it vanishes, restart with a different vector. Otherwise divide every component by it.~Обчисли евклідову норму. Якщо вона нульова, зміни стартовий вектор. Інакше поділи кожну компоненту на норму.~v_1=(4,1)/\sqrt{17}
Estimate the eigenvalue using the Rayleigh quotient. For a unit vector the denominator is one.~Оціни власне значення часткою Релея. Для одиничного вектора знаменник дорівнює одиниці.~\lambda_1=v_1^\top A v_1=\frac{65}{17}
Multiply and normalize again. Allow a reversal of sign, since both directions represent the same eigenvector.~Знову помнож і нормуй. Допускай зміну знака, бо обидва напрями задають той самий власний підпростір.~v_2=(16,1)/\sqrt{257}
Compute the residual with the latest pair. Stop below 10⁻⁸ or report failure after 100 steps. Check the dominant magnitude against the diagonal here.~Обчисли нев’язку за найновішою парою. Зупинись, якщо норма менша за 10⁻⁸, або повідом про невдачу після 100 кроків. Тут звір найбільший модуль із діагоналлю.~\lVert Av-\lambda v\rVert_2<10^{-8},\quad \lambda\approx4

11~Newton for a system~Метод Ньютона для системи
Solve x² + y² = 2 and x − y = 0 starting at (2, 2).~Розв’яжи систему x² + y² = 2 та x − y = 0, почавши з (2, 2).
Move all terms to the left. Compute the residual vector and its largest absolute component.~Перенеси всі доданки вліво. Обчисли вектор нев’язки та найбільший модуль його компонент.~F(2,2)=(6,0),\quad \lVert F\rVert_\infty=6
Differentiate each equation with respect to x and y. Put its two derivatives in one Jacobian row.~Знайди частинні похідні кожного рівняння за x та y. Запиши пару похідних в один рядок матриці Якобі.~J_1=(4,4),\quad J_2=(1,-1)
Solve Js = −F by elimination. A singular Jacobian calls for a new start or a different step.~Розв’яжи Js = −F методом виключення. Якщо матриця Якобі вироджена, зміни старт або спосіб вибору кроку.~4s_1+4s_2=-6,\quad s_1=s_2=-0.75
Try adding the full correction. If the residual fails to decrease, halve the step multiplier and try again. Stop if no useful decrease is possible.~Спробуй додати повну поправку. Якщо нев’язка не зменшилася, зменш множник кроку вдвічі й повтори спробу. Зупинись, якщо зменшення недосяжне.~(2,2)+s=(1.25,1.25)
Recompute both F and J at the accepted point. Continue until the residual and step norms fall below 10⁻⁸ or 30 steps pass.~У прийнятій точці заново обчисли F і J. Повторюй до норм нев’язки й кроку менших за 10⁻⁸ або до 30 кроків.~F(1.25,1.25)=(1.125,0)
Check both equations. This starting point selects the positive solution.~Перевір обидва рівняння. Цей старт приводить до додатного розв’язку.~(x,y)\approx(1,1),\quad 1^2+1^2=2

12~Lorenz equilibria~Рівноваги системи Лоренца
Find all steady states for σ = 10, β = 8/3 and ρ = 28.~Знайди всі стани рівноваги для σ = 10, β = 8/3 та ρ = 28.
Set all three time derivatives to zero. As σ is nonzero, solve the first equation for y.~Прирівняй три похідні за часом до нуля. Оскільки σ ненульове, вирази y з першого рівняння.~10(y-x)=0\quad\Rightarrow\quad y=x
Use the third equation to express z through x. Keep x = 0 as a possibility.~Із третього рівняння вирази z через x. Збережи можливість x = 0.~xy=\beta z\quad\Rightarrow\quad z=x^2/\beta
Substitute y into the second equation and factor. Split into cases before dividing by x.~Підстав y у друге рівняння та розклади на множники. Розглянь окремі випадки до ділення на x.~x(28-z)-x=x(27-z)=0
For the zero branch recover y and z. For the other branch set z = 27 and solve for the square of x.~Для нульової гілки віднови y та z. Для іншої поклади z = 27 і знайди квадрат x.~E_0=(0,0,0),\quad x^2=(8/3)\cdot27=72
Take both signs, matching y to x. For positive β, the two extra real states exist only when ρ exceeds 1.~Візьми обидва знаки й надай y той самий знак, що й x. Для додатного β дві додаткові дійсні рівноваги існують лише при ρ понад 1.~E_\pm=(\pm6\sqrt{2},\pm6\sqrt{2},27)
Check all three derivatives at each candidate. A steady state must make each one vanish.~Обчисли всі три похідні в кожній точці. У стані рівноваги кожна має дорівнювати нулю.~x'=0,\quad y'=0,\quad z'=72-72=0

13~Lagrange interpolation~Інтерполяція Лагранжа
Use (0, 1), (1, 3), (2, 9) to estimate the value at 1.5.~За точками (0, 1), (1, 3), (2, 9) знайди значення в точці 1,5.
Check that the abscissas are distinct. If the target equals a node, return its known ordinate.~Переконайся, що абсциси різні. Якщо аргумент збігається з вузлом, поверни відому ординату.~x_0=0,\quad x_1=1,\quad x_2=2
For the first basis function omit the node with index 0. Multiply the target differences for the remaining nodes and divide by the same product evaluated at node zero.~Для першої базисної функції пропусти нульовий вузол. Перемнож різниці аргументу з рештою вузлів і поділи на той самий добуток у нульовому вузлі.~\ell_0=\frac{(1.5-1)(1.5-2)}{(0-1)(0-2)}=-\frac{1}{8}
Repeat, omitting the node whose weight you are computing each time. Keep the negative signs.~Повтори для інших вузлів. Щоразу пропускай вузол, вагу якого обчислюєш. Зберігай знаки різниць.~\ell_1=\frac{6}{8},\quad \ell_2=\frac{3}{8}
Check that the weights add to one. If they do not, inspect the denominator signs.~Перевір, що сума ваг дорівнює одиниці. Якщо ні, перевір знаки у знаменниках.~(-1+6+3)/8=1
Multiply each ordinate by its own weight and sum. Check by substituting the nodes in the resulting polynomial.~Помнож кожну ординату на її вагу й додай добутки. Для перевірки підстав вузли в отриманий многочлен.~p(1.5)=\frac{-1+18+27}{8}=5.5

14~Natural cubic spline~Природний кубічний сплайн
Interpolate (0, 0), (1, 1), (2, 0) at 0.5 using a natural spline.~Побудуй природний сплайн за точками (0, 0), (1, 1), (2, 0) і знайди його значення при 0,5.
Sort the nodes and compute adjacent distances. The simplified system below requires equal positive spacing.~Упорядкуй вузли й знайди відстані між сусідніми. Для спрощеної системи нижче крок має бути сталим і додатним.~h=1-0=2-1=1
Denote the second derivatives at nodes by M. Set both endpoint curvatures to zero for natural boundary conditions.~Познач другі похідні у вузлах через M. Для природних крайових умов прирівняй обидві крайні другі похідні до нуля.~M_0=M_2=0
For each interior node place 1, 4, 1 on the three diagonals. Multiply the second difference by six and divide by the squared spacing.~Для кожного внутрішнього вузла запиши 1, 4, 1 на трьох діагоналях. Другу різницю помнож на шість і поділи на квадрат кроку.~M_0+4M_1+M_2=6(0-2+0)=-12
Solve the tridiagonal system. Locate the interval containing the target and compute its local coordinate t from the left.~Розв’яжи тридіагональну систему. Знайди проміжок із заданою точкою та обчисли локальну координату t від лівого краю.~M_1=-3,\quad t=(0.5-0)/1=0.5
First form the straight line through both endpoints using weights 1 − t and t.~Спочатку побудуй лінійну інтерполяцію між кінцями з вагами 1 − t і t.~L=(1-t)y_0+t y_1=0.5
For each weight w add (w³ − w) times its endpoint second derivative times h²/6. Here only the right endpoint contributes. At either node the corrections vanish.~Для кожної ваги w додай добуток (w³ − w), другої похідної на відповідному кінці та h²/6. Тут внесок дає лише правий кінець. У вузлах обидві поправки нульові.~S=0.5+\frac{(0.5^3-0.5)(-3)}{6}=0.6875

15~Fit a straight line~Апроксимація прямою
Fit y ≈ a + bx to (0, 1), (1, 2), (2, 2) by least squares.~Підбери пряму y ≈ a + bx до точок (0, 1), (1, 2), (2, 2) методом найменших квадратів.
Compute the two sample means separately.~Окремо обчисли середні для обох координат.~\bar x=1,\quad \bar y=5/3
Subtract the corresponding mean from each observation. Sum the squared deviations of x. A zero sum means the slope cannot be identified.~Відніми відповідне середнє від кожного спостереження. Знайди суму квадратів відхилень x. Якщо сума нульова, нахил визначити неможливо.~S_{xx}=(-1)^2+0^2+1^2=2
Multiply paired deviations and add. Divide this sum by the preceding one to get the slope.~Перемнож відхилення попарно й додай. Поділи отриману суму на попередню, щоб знайти нахил.~S_{xy}=2/3+0+1/3=1,\quad b=1/2
Choose the intercept so the line passes through the point of means.~Підбери вільний член так, щоб пряма проходила через точку середніх.~a=\bar y-b\bar x=5/3-1/2=7/6
Subtract each fitted value from its observation. Check that both the residual sum and the x-weighted residual sum vanish.~Від кожного спостереження відніми прогноз. Перевір, що сума залишків і сума їхніх добутків на x дорівнюють нулю.~r=(-1,2,-1)/6,\quad \sum_i x_i r_i=0

16~Differentiate a table~Диференціювання за таблицею
Estimate the first two derivatives of f(x) = x³ at x = 1 with h = 0.1.~Оціни першу й другу похідні f(x) = x³ у точці x = 1 із кроком h = 0,1.
Evaluate one point on either side and the centre. Check the distances are equal.~Обчисли значення в центрі та з обох боків. Перевір рівність відстаней.~f(0.9)=0.729,\quad f(1)=1,\quad f(1.1)=1.331
For a forward difference subtract the centre from the right value and divide by h. Use the backward difference at a right boundary.~Для правої різниці відніми центральне значення від правого й поділи на h. На правій межі застосуй ліву різницю.~D_+=\frac{1.331-1}{0.1}=3.31
With both neighbours available subtract left from right. Divide by the full distance between them.~Якщо доступні обидва сусіди, відніми ліве значення від правого. Поділи на повну відстань між ними.~D_0=\frac{1.331-0.729}{0.2}=3.01
For the second derivative add both neighbours, subtract twice the centre and divide by h squared.~Для другої похідної додай значення обох сусідів, відніми подвоєний центр і поділи на квадрат кроку.~D_2=\frac{1.331-2+0.729}{0.01}=6
Halve h and repeat. For a smooth function divide the change in the central first derivative by three to estimate the finer error. Stop if changes start growing from roundoff.~Зменш h удвічі й повтори. Для гладкої функції поділи зміну центральної оцінки першої похідної на три, щоб оцінити похибку на дрібнішій сітці. Зупинись, якщо округлення збільшує зміни.~D_0(0.05)=3.0025,\quad \frac{0.0075}{3}=0.0025

17~Composite quadrature~Складені квадратурні формули
Integrate x² on [0, 1] using two equal panels. Compare three rules.~Проінтегруй x² на [0, 1] із двома рівними підінтервалами. Порівняй три формули.
Choose an even number of panels for Simpson’s rule. Divide the interval length by this count and list the nodes.~Для формули Сімпсона візьми парну кількість підінтервалів. Поділи довжину відрізка на цю кількість і випиши вузли.~h=1/2,\quad (x_0,x_1,x_2)=(0,0.5,1)
For the midpoint rule evaluate at the centre of every panel, sum and multiply by h.~Для методу середніх прямокутників обчисли функцію посередині кожного підінтервалу. Додай значення й помнож на h.~M_2=0.5(0.25^2+0.75^2)=0.3125
For trapezoids halve the weights of the outer endpoints. Add all interior values once and multiply the total by h.~Для методу трапецій надай крайнім вузлам половинні ваги. Додай усі внутрішні значення по одному разу й помнож суму на h.~T_2=0.5(0/2+0.25+1/2)=0.375
For Simpson’s rule weight the two ends by 1, odd indices by 4 and interior even indices by 2. Multiply by h/3.~Для формули Сімпсона надай кінцям вагу 1, непарним індексам 4, внутрішнім парним 2. Помнож суму на h/3.~S_2=\frac{0.5}{3}(0+4\cdot0.25+1)=\frac{1}{3}
Double the panel count. In the smooth asymptotic regime divide the absolute change by 3 for midpoints or trapezoids and by 15 for Simpson. Compare with tolerance.~Подвой кількість підінтервалів. Для гладкої функції в асимптотичному режимі поділи модуль зміни на 3 для прямокутників чи трапецій і на 15 для Сімпсона. Порівняй із допуском.~T_4=0.34375,\quad S_4=S_2=1/3

18~Two-point Gauss quadrature~Двовузлова квадратура Гаусса
Integrate x³ on [0, 2] with two function evaluations.~Обчисли інтеграл від x³ на [0, 2] за двома значеннями функції.
Compute the midpoint and half-length of the original interval.~Знайди середину й половину довжини початкового проміжку.~c=(0+2)/2=1,\quad d=(2-0)/2=1
Scale the standard nodes by the half-length and shift by the midpoint.~Помнож стандартні вузли на половину довжини й додай середину.~x_{1,2}=c\pm d/\sqrt{3}=1\pm1/\sqrt{3}
Evaluate the integrand at both mapped nodes. Their standard weights are both one.~Обчисли підінтегральну функцію в обох перенесених вузлах. Обидві стандартні ваги дорівнюють одиниці.~f(x_1)+f(x_2)=2+6/3=4
Multiply the weighted sum by the half-length. Check against the antiderivative. This rule integrates every cubic exactly in exact arithmetic.~Помнож зважену суму на половину довжини. Звір із первісною. У точній арифметиці ця формула точна для всіх кубічних многочленів.~I=1\cdot4=2^4/4=4

18~Adaptive Simpson quadrature~Адаптивна формула Сімпсона
Integrate x⁴ on [0, 1] with a target absolute error of 0.001.~Обчисли інтеграл від x⁴ на [0, 1] із бажаною абсолютною похибкою 0,001.
Use the endpoints and midpoint. Multiply the weighted sum with weights 1, 4, 1 by the interval length divided by six.~Візьми кінці й середину. Помнож суму з вагами 1, 4, 1 на довжину проміжку, поділену на шість.~S=\frac{0+4/16+1}{6}=\frac{5}{24}
Bisect the interval. Reuse the three known values, sample both quarter points and add Simpson’s estimates for the two halves.~Поділи проміжок навпіл. Повторно використай три відомі значення, обчисли функцію в точках 1/4 та 3/4 і додай оцінки для обох половин.~S_2=S_L+S_R=77/384
Subtract the coarse result from the fine result. Divide by fifteen and test the magnitude against the local tolerance.~Від уточненого результату відніми грубий. Поділи на п’ятнадцять і порівняй модуль із місцевим допуском.~\delta=(S_2-S)/15=-1/1920
If the test passes, add the signed correction to the finer result. Check the answer using the exact integral here.~Якщо допуск виконано, додай поправку з її знаком до уточненого результату. Тут перевір відповідь за точним інтегралом.~S_2+\delta=1/5=0.2
If the test fails, repeat on each half with half the tolerance, then sum the answers. Flag unresolved intervals at the depth limit.~Якщо допуск перевищено, повтори на кожній половині з половинним допуском і додай відповіді. На межі глибини познач проміжки, де точності не досягнуто.~\tau_L=\tau_R=0.001/2=0.0005

19~Forward Euler~Явний метод Ейлера
Advance y′ = −2y from y(0) = 1 to t = 0.5 with h = 0.25.~Для y′ = −2y та y(0) = 1 знайди значення при t = 0,5 із кроком h = 0,25.
List the starting time, value and number of steps. Shorten the last step if necessary to land exactly on the target.~Випиши початковий час, значення та кількість кроків. За потреби скороти останній крок, щоб точно потрапити в кінцеву точку.~N=(0.5-0)/0.25=2
For this linear decay check that the magnitude of the amplification factor is below one.~Для цього лінійного згасання перевір, що модуль множника переходу менший за одиницю.~|1-2h|=0.5<1
Evaluate the slope at the current point. Multiply by the step and add to the current value.~Обчисли нахил у поточній точці. Помнож його на крок і додай до поточного значення.~y_1=1+0.25(-2)=0.5
Advance time, recalculate the slope and repeat until the final time.~Перейди до наступного моменту, заново обчисли нахил і повторюй до кінцевого часу.~t_2=0.5,\quad y_2=0.5+0.25(-1)=0.25
Check against the exact solution. Rerun from the same start with half the step and compare at the same final time.~Звір із точним розв’язком. Почни заново з удвічі меншим кроком і порівняй у той самий кінцевий момент.~0.75^4\approx0.31641,\quad e^{-1}\approx0.36788

20~Classical RK4~Класичний метод Рунге–Кутти
Take one step for y′ = y from y(0) = 1 with h = 0.2. Use slopes without the factor h.~Зроби один крок для y′ = y з y(0) = 1 при h = 0,2. Записуй нахили без множника h.
Evaluate the right side at the start. Keep the starting time and value fixed while finding all four slopes.~Обчисли праву частину на старті. Збережи початкові час і значення незмінними для обчислення всіх чотирьох нахилів.~k_1=f(0,1)=1
Predict a midpoint using the first slope over half a step. Evaluate the right side there.~Спрогнозуй значення в середині за першим нахилом на пів кроку. Обчисли там праву частину.~k_2=f(0.1,1+0.1k_1)=1.1
Return to the start and make a second midpoint prediction using the second slope.~Повернись до стартового значення та зроби ще один прогноз у середині за другим нахилом.~k_3=f(0.1,1+0.1k_2)=1.11
Use the third slope over a full step to predict the endpoint. Evaluate its slope.~За третім нахилом зроби прогноз на повний крок і знайди нахил у прогнозованій кінцевій точці.~k_4=f(0.2,1+0.2k_3)=1.222
Average with weights 1, 2, 2, 1. Multiply by h, add to the starting value and advance time once.~Усередни нахили з вагами 1, 2, 2, 1. Помнож на h, додай до початкового значення й один раз онови час.~y_1=1+\frac{0.2}{6}(k_1+2k_2+2k_3+k_4)=1.2214
Compare with two half steps from the same start. Divide the absolute difference by 15 to estimate the finer local error. If too large, reduce h and retry.~Порівняй із двома півкроками від того самого старту. Поділи модуль різниці на 15 для оцінки локальної похибки точнішого результату. Якщо вона завелика, зменш h і повтори.~\frac{|1.22140257-1.2214|}{15}\approx1.71\cdot10^{-7}

20~Heun’s second-order method~Метод Гойна другого порядку
Use the same initial value problem y′ = y, y(0) = 1, h = 0.2 to compare two slopes with four.~Візьми ту саму задачу y′ = y, y(0) = 1, h = 0,2 та порівняй два нахили з чотирма.
Compute the slope at the start. Make an Euler prediction for the end without overwriting the initial value.~Обчисли початковий нахил. Зроби прогноз Ейлера для кінця кроку, зберігши початкове значення.~k_1=1,\quad y_p=1+0.2k_1=1.2
Evaluate the second slope at the predicted endpoint and the new time.~Обчисли другий нахил при новому часі й прогнозованому кінцевому значенні.~k_2=f(0.2,1.2)=1.2
Use the mean of the two slopes for the whole step from the original point.~Візьми середнє двох нахилів для повного кроку від початкової точки.~y_1=1+0.2(1+1.2)/2=1.22
Advance time and repeat as needed. Here compare the endpoint with the exact exponential.~Онови час і повторюй за потреби. Тут порівняй кінцеве значення з точною експонентою.~|e^{0.2}-1.22|\approx0.001403

21~Velocity Verlet~Швидкісний алгоритм Верле
Take one orbital step with μ = 1, position (1, 0), velocity (0, 1) and h = 0.1.~Зроби один крок по орбіті з μ = 1, положенням (1, 0), швидкістю (0, 1) і h = 0,1.
Calculate the distance to the centre. Stop at a collision. Otherwise evaluate the acceleration and record the initial specific energy.~Обчисли відстань до центра. Зупинись у разі зіткнення. Інакше знайди прискорення та запиши початкову питому енергію.~a_0=-r_0/|r_0|^3=(-1,0),\quad E_0=-0.5
Update the velocity for half a step using this acceleration.~Онови швидкість на пів кроку з цим прискоренням.~v_{1/2}=v_0+0.05a_0=(-0.05,1)
Advance the position for a full step using the half-step velocity.~Онови положення на цілий крок за швидкістю на півкроці.~r_1=r_0+0.1v_{1/2}=(0.995,0.1)
Recompute the distance and acceleration at the new position. Use the cubed distance in the denominator.~Заново знайди відстань і прискорення в новому положенні. У знаменнику використай куб відстані.~a_1=-r_1/(1.000025)^{3/2}
Complete the second half of the velocity update. Reuse the new acceleration on the next step.~Заверши другу половину оновлення швидкості. На наступному кроці використай уже знайдене нове прискорення.~v_1=v_{1/2}+0.05a_1\approx(-0.09975,0.995)
Check angular momentum with unrounded values. Track energy over the orbit and halve the step if energy excursions are too large.~Перевір момент імпульсу з неокругленими значеннями. Стеж за енергією вздовж орбіти й зменш крок удвічі, якщо її коливання завеликі.~x_1 v_{y,1}-y_1 v_{x,1}=1

22~Shooting method~Метод стрільби
Solve y″ = −2 with y(0) = 0 and y(1) = 1. Find the missing initial slope.~Розв’яжи y″ = −2 за умов y(0) = 0 та y(1) = 1. Знайди невідомий початковий нахил.
Introduce a velocity and call its initial value s. Write two first-order equations.~Введи швидкість і познач її початкове значення через s. Запиши два рівняння першого порядку.~y'=v,\quad v'=-2,\quad v(0)=s
Choose two trial slopes. For each, integrate the initial value problem from 0 to 1 with RK4. Here the exact trajectory provides a check.~Вибери два пробні нахили. Для кожного проінтегруй задачу Коші від 0 до 1 методом RK4. Тут точна траєкторія дає змогу перевірити обчислення.~s_0=0,\quad s_1=3,\quad y(t)=st-t^2
Subtract the required endpoint from the computed endpoint for each trial.~Для кожної спроби від отриманого кінцевого значення відніми задане.~R(s)=y(1)-1,\quad R(0)=-2,\quad R(3)=1
Use a secant step in the slope variable. If the two residuals coincide, choose another trial slope.~Зроби крок методу січних за змінною нахилу. Якщо нев’язки рівні, вибери інший пробний нахил.~s_2=3-\frac{1(3-0)}{1-(-2)}=2
Integrate again from the left with the corrected slope. Repeat with the latest two trials until the endpoint residual is below 10⁻⁸ or the trial limit is reached.~Знову проінтегруй від лівого краю з виправленим нахилом. Повторюй з останніми двома спробами до нев’язки меншої за 10⁻⁸ або до ліміту спроб.~y(t)=2t-t^2,\quad R(2)=0
Check both boundary values and repeat on a finer time grid to check integration error.~Перевір обидві крайові умови й повтори на дрібнішій часовій сітці для контролю похибки інтегрування.~y(0)=0,\quad y(1)=2-1=1

23~Solve Laplace’s equation~Розв’язування рівняння Лапласа
Use a square grid with four interior points in two rows. Set the top edge to 100 and the other edges to zero.~Візьми квадратну сітку з чотирма внутрішніми точками у двох рядках. Задай 100 на верхній межі та нулі на трьох інших.
Create current and next grids. Copy the boundary values into both, initialize the interior to zero and leave the boundary fixed.~Створи поточну й наступну сітки. Запиши крайові значення в обидві, обнули внутрішні вузли й надалі зберігай межу незмінною.~u_{i,j}^{(0)}=0
At each interior node take the mean of its four immediate neighbours on the old grid. Start in the upper left interior corner.~У кожному внутрішньому вузлі знайди середнє чотирьох найближчих сусідів на попередній сітці. Почни у верхньому лівому внутрішньому куті.~u_{1,1}^{(1)}=(100+0+0+0)/4=25
Finish the first sweep before swapping grids. The lower row still sees zeros in the old upper row.~Заверши весь перший прохід до обміну сіток. Нижній рядок ще використовує нулі з попереднього верхнього рядка.~u_{1,2}^{(1)}=25,\quad u_{2,1}^{(1)}=u_{2,2}^{(1)}=0
Swap grids. Apply the same mean again. Symmetry gives equal values within each row.~Обміняй сітки й знову обчисли середні. За симетрією обидва значення в кожному рядку однакові.~u_{1,1}^{(2)}=125/4,\quad u_{2,1}^{(2)}=25/4
On the new grid compute the largest absolute difference between a node and its neighbour mean. Stop below 10⁻⁸ or report failure after 500 sweeps.~На новій сітці знайди найбільший модуль різниці між вузлом і середнім сусідів. Зупинись при значенні меншому за 10⁻⁸ або повідом про невдачу після 500 проходів.~\max_{i,j}|u_{i,j}-\bar u_{i,j}|<10^{-8}
Check both row values by substitution. All interior values must stay between the boundary extremes.~Перевір значення двох рядків підстановкою. Усі внутрішні значення мають залишатися в межах крайових екстремумів.~(100+37.5+12.5)/4=37.5,\quad 37.5/3=12.5

24~Crank–Nicolson step~Крок Кранка–Ніколсон
Advance the 1D heat equation with zero endpoint values and interior data (1, 0). Take diffusivity 1, spacing 0.1 and time step 0.01.~Зроби крок для одновимірного рівняння теплопровідності з нульовими краями та внутрішніми значеннями (1, 0). Візьми коефіцієнт дифузії 1, крок за простором 0,1 і за часом 0,01.
Compute the grid ratio. For forward Euler in one dimension the usual stability bound is 1/2. Here use Crank–Nicolson.~Обчисли сіткове відношення. Для явного методу Ейлера в одному вимірі звичайна межа стійкості дорівнює 1/2. Тут застосуй метод Кранка — Ніколсон.~r=\frac{1\cdot0.01}{0.1^2}=1
Build the left matrix with diagonal 1 + r and neighbouring entries −r/2. Store the three diagonals.~Побудуй ліву матрицю з діагоналлю 1 + r і сусідніми елементами −r/2. Збережи три діагоналі.~A_{ii}=2,\quad A_{12}=A_{21}=-0.5
Form the right side from the old grid. Weight the centre by 1 − r and each neighbour by r/2. Here the endpoints contribute zero.~Склади праву частину за попередньою сіткою. Вага центра дорівнює 1 − r, кожного сусіда r/2. Тут внесок країв нульовий.~b_1=0\cdot1+0.5\cdot0=0,\quad b_2=0.5
Solve the two equations for the new interior values. The first equation expresses the first unknown through the second.~Розв’яжи систему для нових внутрішніх значень. Із першого рівняння вирази першу невідому через другу.~2u_1-0.5u_2=0\quad\Rightarrow\quad u_1=u_2/4
Substitute into the second equation and recover both values. For longer grids use tridiagonal elimination.~Підстав у друге рівняння та віднови обидва значення. Для довших сіток застосуй метод прогонки.~(2-1/8)u_2=1/2,\quad u=(1/15,4/15)
Multiply by the left matrix to verify the right side. Restore the endpoints, advance time and reuse the factorization while the grid ratio stays fixed.~Помнож на ліву матрицю для перевірки правої частини. Поверни крайові значення, онови час і використовуй той самий розклад, доки сіткове відношення стале.~Au=(0,1/2),\quad t_1=0.01

25~Modified Gram–Schmidt and QR~Модифікований процес Грама–Шмідта та QR
Fit b = (1, 2, 2) with columns (1, 1, 1) and (0, 1, 2) using QR.~Апроксимуй b = (1, 2, 2) лінійною комбінацією стовпців (1, 1, 1) та (0, 1, 2) за допомогою QR.
Copy the columns into working vectors. Store the norm of the first in R and divide the column by it to form the first unit vector.~Скопіюй стовпці в робочі вектори. Запиши норму першого в R і поділи на неї стовпець, щоб отримати перший одиничний вектор.~r_{11}=\sqrt{3},\quad q_1=(1,1,1)/\sqrt{3}
Take the dot product with each remaining working column. Store it in the corresponding row of R.~Обчисли скалярний добуток з кожним робочим стовпцем, що залишився. Запиши його у відповідний рядок R.~r_{12}=q_1^\top a_2=(0+1+2)/\sqrt{3}=\sqrt{3}
Subtract the projection immediately. For subsequent projections always use the updated column.~Одразу відніми проєкцію. Для наступних проєкцій завжди використовуй оновлений стовпець.~v_2=a_2-r_{12}q_1=(-1,0,1)
Normalize the next working column. If its norm is negligible compared with the original scale, check rank before dividing. Repeat through all columns.~Нормуй наступний робочий стовпець. Якщо його норма мізерна порівняно з початковим масштабом, перевір ранг до ділення. Повтори для всіх стовпців.~r_{22}=\sqrt{2},\quad q_2=(-1,0,1)/\sqrt{2}
Check orthogonality and project the right side onto the columns of Q.~Перевір ортогональність і спроєктуй праву частину на стовпці Q.~q_1^\top q_2=0,\quad Q^\top b=(5/\sqrt{3},1/\sqrt{2})
Solve the triangular system from the last row up. Check that the residual is orthogonal to both original columns.~Розв’яжи трикутну систему знизу вгору. Перевір ортогональність залишку до обох початкових стовпців.~Rx=Q^\top b,\quad x=(7/6,1/2)

25~Householder reflection~Відбиття Хаусхолдера
Zero the lower entry of the column (3, 4) using a reflection.~Занули нижній елемент стовпця (3, 4) за допомогою відбиття.
Compute the norm of the active column segment. Skip a zero segment. Choose the target sign opposite to the first entry to avoid cancellation.~Знайди норму активної частини стовпця. Пропусти нульову частину. Для уникнення втрати цифр вибери знак цілі протилежним знаку першого елемента.~\lVert x\rVert_2=5,\quad \alpha=-5
Subtract the target vector from the column to get the normal of the reflecting plane.~Відніми від стовпця цільовий вектор, щоб отримати нормаль до площини відбиття.~v=x-\alpha e_1=(8,4)
For each active column compute twice its dot product with v divided by the squared norm of v.~Для кожного активного стовпця поділи його подвоєний скалярний добуток із v на квадрат норми v.~c=\frac{2v^\top x}{v^\top v}=\frac{80}{80}=1
Subtract this multiple of v. Apply the reflection to the right side too, then advance one row and column. Check that the norm is preserved.~Відніми це кратне v. Застосуй відбиття й до правої частини, потім перейди на один рядок і стовпець далі. Перевір збереження норми.~x-cv=(-5,0),\quad \lVert x-cv\rVert_2=5

26~Truncated SVD~Усічений сингулярний розклад
Approximate a diagonal matrix with entries 6, 3 and 2 while retaining at least 90% of its squared Frobenius norm.~Апроксимуй діагональну матрицю з елементами 6, 3 та 2, зберігши принаймні 90 % квадрата її норми Фробеніуса.
Compute the SVD. Sort singular values from largest to smallest, moving the left and right vectors with them. Here the vectors are coordinate axes.~Обчисли SVD. Упорядкуй сингулярні числа за спаданням разом із відповідними лівими й правими векторами. Тут вектори збігаються з координатними осями.~\sigma_1=6,\quad \sigma_2=3,\quad \sigma_3=2
Square the singular values and sum them. If the sum is zero, return the zero matrix directly.~Піднеси сингулярні числа до квадрата й додай. Якщо сума нульова, одразу поверни нульову матрицю.~E=6^2+3^2+2^2=49
Accumulate the squares in order. Choose the first rank whose share reaches the target.~Послідовно додавай квадрати. Вибери найменший ранг, для якого частка досягає цілі.~36/49<0.9,\quad 45/49>0.9,\quad k=2
Sum the retained outer products weighted by their singular values. Here this amounts to setting the third diagonal entry to zero.~Додай збережені зовнішні добутки з вагами, рівними сингулярним числам. Тут достатньо занулити третій діагональний елемент.~A_2=6e_1 e_1^\top+3e_2 e_2^\top
Take the square root of the sum of discarded squares for the absolute Frobenius error. Divide by the original norm for the relative error.~Візьми корінь із суми відкинутих квадратів для абсолютної похибки за Фробеніусом. Поділи на норму початкової матриці для відносної похибки.~\lVert A-A_2\rVert_F=2,\quad 2/\sqrt{49}=2/7

27~Conjugate gradients~Спряжені градієнти
Solve Ax = (1, 1) for diagonal A with entries 1 and 4. Start from zero.~Розв’яжи Ax = (1, 1) для діагональної A з елементами 1 та 4. Почни з нуля.
Check symmetry and positive definiteness. Compute the residual and copy it as the first direction. Stop immediately for zero residual.~Перевір симетричність і додатну визначеність. Знайди нев’язку й скопіюй її як перший напрям. При нульовій нев’язці одразу зупинись.~r_0=b-Ax_0=(1,1),\quad p_0=r_0
Multiply the direction by A once. Divide the squared residual norm by the dot product of the direction with that result. A nonpositive denominator signals a problem.~Один раз помнож напрям на A. Поділи квадрат норми нев’язки на скалярний добуток напряму з результатом. Недодатний знаменник сигналізує про проблему.~Ap_0=(1,4),\quad \alpha_0=\frac{2}{5}=0.4
Add the scaled direction to x and subtract the scaled matrix product from the residual. Keep the old residual norm.~Додай до x напрям, помножений на довжину кроку. Від нев’язки відніми добуток матриці на напрям із тим самим множником. Збережи норму старої нев’язки.~x_1=(0.4,0.4),\quad r_1=(0.6,-0.6)
If the residual is still large, divide its new squared norm by its old squared norm.~Якщо нев’язка ще завелика, поділи квадрат її нової норми на квадрат попередньої.~\beta_0=(0.36+0.36)/2=0.36
Add the scaled old direction to the new residual to get the next direction. Repeat the matrix product and step calculation.~Додай до нової нев’язки попередній напрям, помножений на знайдене число. Повтори множення на матрицю та обчислення кроку.~p_1=r_1+0.36p_0=(0.96,-0.24)
Update once more. Stop for a relative residual below 10⁻⁸ or at the iteration limit. Recompute b − Ax directly before declaring success.~Зроби ще одне оновлення. Зупинись при відносній нев’язці меншій за 10⁻⁸ або на межі ітерацій. Перед висновком про збіжність обчисли b − Ax безпосередньо.~\alpha_1=0.625,\quad x_2=(1,0.25),\quad Ax_2=b

28~Golden-section search~Метод золотого перерізу
Minimize (x − 3)² on [0, 10] to within 0.01 in x.~Знайди мінімум (x − 3)² на [0, 10] із точністю 0,01 за x.
Check that the objective decreases then increases on the interval. Set the contraction factor once.~Переконайся, що функція на відрізку спочатку спадає, а потім зростає. Один раз обчисли коефіцієнт скорочення.~\tau=(\sqrt{5}-1)/2\approx0.618034
From the right endpoint subtract τ times the length to obtain c. From the left endpoint add the same distance to obtain d.~Від правого кінця відніми довжину, помножену на τ, щоб отримати c. До лівого кінця додай цю саму відстань, щоб отримати d.~c\approx3.81966,\quad d\approx6.18034
Evaluate both points. If the left value is smaller, discard the part to the right of d. If the right is smaller, discard the part to the left of c.~Обчисли значення в обох точках. Якщо ліве менше, відкинь частину праворуч від d. Якщо праве менше, відкинь частину ліворуч від c.~f(c)\approx0.672<f(d)\approx10.115
Update the interval and reuse the surviving point and its value. Here the old c becomes the new d. For an exact tie under strict unimodality keep the middle interval and rebuild both points.~Онови відрізок і повторно використай збережену точку та її значення. Тут старе c стає новим d. За точної рівності й строгої унімодальності залиш середній відрізок і побудуй обидві точки заново.~[a,b]\approx[0,6.18034],\quad d\approx3.81966
Evaluate only the missing point in the ordinary one-sided update. Repeat the comparison.~При звичайному однобічному скороченні обчислюй функцію лише в новій точці. Повтори порівняння.~c=b-\tau(b-a)\approx2.36068
Stop when the width is at most twice the target error. Return the midpoint and evaluate the objective there. Check against the known minimum here.~Зупинись, коли ширина не перевищить подвоєної бажаної похибки. Поверни середину й обчисли в ній функцію. Тут звір із відомим мінімумом.~b-a\le0.02\quad\Rightarrow\quad |(a+b)/2-3|\le0.01

29~Gradient descent~Градієнтний спуск
Minimize F = (x² + 9y²)/2 from (1, 1) using step size 0.2.~Мінімізуй F = (x² + 9y²)/2 зі стартом (1, 1) і кроком 0,2.
Differentiate with respect to each coordinate. Evaluate the objective and gradient at the start.~Знайди похідні за кожною координатою. Обчисли функцію та градієнт на старті.~\nabla F=(x,9y),\quad F(1,1)=5
For a positive definite quadratic compare the step with two divided by the largest Hessian eigenvalue.~Для додатно визначеної квадратичної функції порівняй крок із двійкою, поділеною на найбільше власне значення гесіана.~\lambda_{\max}=9,\quad 0<0.2<2/9
Compute every gradient component at the same old point. Subtract the scaled gradient from that point.~Обчисли всі компоненти градієнта в тій самій попередній точці. Відніми від неї градієнт, помножений на крок.~(1,1)-0.2(1,9)=(0.8,-0.8)
Evaluate the new objective. If it increased, halve the step and retry from the old point. A sign change alone need not imply divergence.~Обчисли нове значення функції. Якщо воно зросло, зменш крок удвічі й повтори зі старої точки. Сама зміна знака не означає розбіжності.~F(0.8,-0.8)=3.2<5
Repeat with the new gradient until its norm is below 10⁻⁸ or 200 iterations have elapsed. Verify that both coordinates shrink in magnitude.~Повторюй із новим градієнтом до норми меншої за 10⁻⁸ або до 200 ітерацій. Перевір спадання модулів обох координат.~x_k=0.8^k,\quad y_k=(-0.8)^k

30~Monte Carlo integration~Інтегрування методом Монте-Карло
Estimate the integral of x² on [0, 1]. Use four illustrative draws to check the arithmetic, then plan a larger run.~Оціни інтеграл від x² на [0, 1]. Перевір арифметику на чотирьох демонстраційних значеннях і сплануй більшу вибірку.
Choose the sample size before the run and record the seed. Draw independent uniform numbers and map each to a + (b − a)u. Here the mapping leaves them unchanged.~Вибери обсяг вибірки до запуску та запиши початкове значення генератора. Згенеруй незалежні рівномірні числа й перетвори кожне за правилом a + (b − a)u. Тут числа не змінюються.~x=(0.2,0.4,0.6,0.8)
Evaluate the integrand at each point and keep the values for estimating variance.~Обчисли підінтегральну функцію в кожній точці й збережи значення для оцінки дисперсії.~Y=(0.04,0.16,0.36,0.64)
Average the four values and multiply by the interval length.~Знайди середнє чотирьох значень і помнож на довжину проміжку.~\hat I=(1-0)\frac{1.20}{4}=0.30
Subtract the sample mean from each function value. Square and sum the deviations. Divide by the sample size minus one.~Від кожного значення функції відніми вибіркове середнє. Додай квадрати відхилень. Поділи на обсяг вибірки мінус один.~s^2=\frac{0.2064}{4-1}=0.0688
Multiply the sample standard deviation by interval length and divide by the square root of the sample size. Compare with the exact integral as a check.~Помнож вибіркове стандартне відхилення на довжину проміжку й поділи на корінь з обсягу вибірки. Для перевірки порівняй із точним інтегралом.~\mathrm{SE}=\sqrt{0.0688/4}\approx0.1311,\quad I=1/3
Use a large independent sample for a normal approximation. To halve the expected standard error, plan four times as many draws. Four values alone give an unreliable interval.~Для нормального наближення візьми велику незалежну вибірку. Щоб удвічі зменшити стандартну похибку, заплануй учетверо більше точок. Чотирьох значень замало для надійного інтервалу.~\mathrm{SE}_{4N}\approx\mathrm{SE}_N/2
`.trim().split(/\n\n+/).map(part=>{
 const [[id,...name],goal,...steps]=part.split('\n').map(row=>row.split('~'));
 return {i:Number(id)-1,name,goal,steps}
});


// Keep the two translations on the same step. Checkmarks are separate from course completion.
function algorithmPanel(i,paper=false){
 const list=procedures.filter(m=>m.i===i),heading=L('Step-by-step algorithm','Алгоритм крок за кроком');
 const section=paper?'class="algorithm-sheet"':'id="algorithm" class="part algorithm-sheet"';
 const active=paper?0:read('algorithm.'+i+'.active',0)===1&&list.length>1?1:0;
 const selector=paper||list.length===1?'':`<div class="algorithm-switch" role="group" aria-label="${L('Choose a method','Вибери метод')}">${list.map((method,j)=>`<button type="button" data-method="${j}" aria-controls="algo-${i}-${j}" aria-pressed="${j===active}">${esc(method.name[lang])}</button>`).join('')}</div>`;
 const body=list.map(({name,goal,steps},j)=>{
   const prefix='algo-'+i+'-'+j;
   const flags=paper?{}:read('algorithm.'+i+'.'+j,{});
   const checked=steps.map((s,k)=>flags.marked?.[k]===true);
   const count=checked.filter(Boolean).length;
   const practice=!!flags.practice;
   const controls=paper?'':`<div class="algorithm-tools">
     <button class="calc-mode" type="button" data-practice aria-pressed="${practice}">${practice?L('Show all calculations','Показати всі обчислення'):L('Hide calculations','Сховати обчислення')}</button>
     <div class="mark-status"><output aria-live="polite">${L('Checked','Виконано')} ${count} / ${steps.length}</output><button type="button" class="unmark" data-clear ${count?'':'disabled'}>${L('Clear marks','Зняти позначки')}</button></div>
     <span class="tick-help">${L('Select a step number to mark it as done.', 'Натисни номер кроку, щоб позначити його виконаним.')}</span>
   </div>`;
   const rows=steps.map((s,k)=>{
     const id=prefix+'-'+k;
     const marker=`<span class="instruction-number">${pad(k+1)}</span>`;
     const mark=paper?marker:`<label class="tick-step" title="${L('Mark or unmark this step','Позначити крок або зняти позначку')}"><input type="checkbox" data-tick="${k}" aria-label="${L('Step','Крок')} ${k+1}" aria-describedby="${id}-text" ${checked[k]?'checked':''}>${marker}${icon('check')}</label>`;
     const reveal=paper?'':`<button type="button" data-reveal aria-controls="${id}-math" aria-expanded="false" ${practice?'':'hidden'}>${L('Show calculation','Показати обчислення')}</button>`;
     return `<li class="instruction">${mark}<div class="instruction-text" ${paper?'':'id="'+id+'-text"'}>${prose(esc(s[lang]))}</div>${reveal}
      <div class="instruction-math" ${paper?'':'id="'+id+'-math"'} ${practice?'hidden':''}>${mathBlock(s[2])}</div></li>`
   }).join('');
   return `<div class="procedure" ${paper?'':'id="'+prefix+'" data-procedure="'+j+'"'} ${!paper&&j!==active?'hidden':''}>
     <h3 class="${!paper&&list.length>1?'paper-name':'method-name'}">${esc(name[lang])}</h3>
     <p class="algorithm-goal">${prose(esc(goal[lang]))}</p>${controls}
     ${paper?'':stepDeck12(steps)}<ol class="instructions" role="list">${rows}</ol></div>`
 }).join('');
 return `<section ${section}><h2>${heading}</h2>${paper?'':pseudo16(i)}${selector}${body}</section>`;
}
function wireAlgorithm(i){
 const group='algorithm.'+i+'.';
 const panels=Array.from(document.querySelectorAll('[data-procedure]'));
 const switches=Array.from(document.querySelectorAll('[data-method]'));
 switches.forEach((btn,j)=>btn.onclick=()=>{
   panels.forEach((el,k)=>el.hidden=k!==j);
   switches.forEach((el,k)=>el.setAttribute('aria-pressed',String(k===j)));
   save(group+'active',j)
 });
 panels.forEach((el,j)=>{
   const modeBtn=el.querySelector('[data-practice]'),clear=el.querySelector('[data-clear]'),status=el.querySelector('output');
   const ticks=Array.from(el.querySelectorAll('[data-tick]')),toggles=Array.from(el.querySelectorAll('[data-reveal]'));
   let practice=modeBtn.getAttribute('aria-pressed')==='true';
   function remember(){
     const marked=ticks.map(t=>t.checked),total=marked.filter(Boolean).length;
     status.textContent=L('Checked','Виконано')+' '+total+' / '+ticks.length;
     clear.disabled=!total;
     save(group+j,{practice,marked})
   }
   function show(btn,visible){
     btn.setAttribute('aria-expanded',String(visible));
     btn.textContent=visible?L('Hide calculation','Сховати обчислення'):L('Show calculation','Показати обчислення');
     btn.nextElementSibling.hidden=!visible
   }
   toggles.forEach(t=>t.onclick=()=>show(t,t.nextElementSibling.hidden));
   modeBtn.onclick=()=>{
     practice=!practice;
     modeBtn.setAttribute('aria-pressed',String(practice));
     modeBtn.textContent=practice?L('Show all calculations','Показати всі обчислення'):L('Hide calculations','Сховати обчислення');
     toggles.forEach(t=>{t.hidden=!practice;show(t,!practice)});
     remember()
   };
   ticks.forEach(t=>t.onchange=remember);
   clear.onclick=()=>{ticks.forEach(t=>t.checked=false);if(practice)toggles.forEach(t=>show(t,false));remember()}
 })
}

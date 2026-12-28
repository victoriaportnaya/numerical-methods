const fieldCases=[
 [
  [
   "Lost samples in a sensor log",
   "Загублені відліки датчика"
  ],
  [
   "A binary64 logger adds 1 to a counter at 2⁵³. It rounds to nearest with ties to even. What gets stored?",
   "Лічильник у форматі binary64 досяг 2⁵³. Додаємо 1 з округленням до найближчого парного при рівних відстанях. Що запишеться?"
  ],
  [
   "2⁵³",
   "2⁵³",
   "The lower neighbor has the even last significand bit.",
   "У нижнього сусіда останній біт мантиси парний."
  ],
  [
   "2⁵³ + 1",
   "2⁵³ + 1",
   "At this magnitude consecutive integers are no longer all representable.",
   "На цьому масштабі вже не всі послідовні цілі числа можна подати точно."
  ],
  [
   "2⁵³ + 2",
   "2⁵³ + 2",
   "This is the upper neighbor. Its last significand bit is odd.",
   "Це верхній сусід. Останній біт його мантиси непарний."
  ],
  [
   "Binary64 stores 53 significant bits including the leading one.",
   "У binary64 маємо 53 значущі біти разом із провідною одиницею."
  ],
  [
   "Between 2⁵³ and 2⁵⁴ the gap is two. The exact sum lies halfway between two grid points.",
   "Між 2⁵³ і 2⁵⁴ крок дорівнює двом. Точна сума лежить посередині між вузлами."
  ],
  [
   "The tie goes downward. Accumulate small counts in a separate integer before merging them.",
   "За правилом парності округлюємо вниз. Накопичуйте малі прирости в окремому цілому лічильнику."
  ],
  "h=2^{e-52}",
  [
   "What is the spacing from 2^# to its next larger binary64 neighbor?",
   "Яка відстань від 2^# до наступного більшого числа binary64?"
  ],
  [
   "Subtract 52 from the exponent, then raise 2 to that power.",
   "Відніміть 52 від показника та піднесіть 2 до отриманого степеня."
  ]
 ],
 [
  [
   "A thin coating",
   "Товщина покриття"
  ],
  [
   "A coating thickness is the difference between two readings, 10.04 and 10.00 mm. Each can be off by 0.01 mm. What is the largest absolute error in the difference?",
   "Товщина покриття дорівнює різниці показів 10,04 та 10,00 мм. Кожен має похибку до 0,01 мм. Яка найбільша абсолютна похибка різниці?"
  ],
  [
   "0.02 mm",
   "0,02 мм",
   "Errors of opposite signs reinforce each other under subtraction.",
   "За віднімання похибки протилежних знаків підсилюють одна одну."
  ],
  [
   "0 mm",
   "0 мм",
   "Cancellation needs identical signed errors. These bounds do not imply that.",
   "Похибки скоротяться лише за однакових знаків і значень. Межі цього не гарантують."
  ],
  [
   "0.01 mm",
   "0,01 мм",
   "That bounds one instrument reading only.",
   "Це межа лише одного вимірювання."
  ],
  [
   "The reported thickness is 0.04 mm. Write the error in the difference as δ₁ − δ₂.",
   "Виміряна товщина становить 0,04 мм. Похибка різниці дорівнює δ₁ − δ₂."
  ],
  [
   "Bound its magnitude by the sum of the two error limits.",
   "Оцінимо модуль різниці сумою меж обох похибок."
  ],
  [
   "The possible interval is [0.02, 0.06] mm. Its half-width is 50% of the reported thickness.",
   "Можлива товщина лежить у межах [0,02; 0,06] мм. Півширина інтервалу становить 50% виміряної товщини."
  ],
  "|\\Delta d|\\le\\varepsilon_1+\\varepsilon_2",
  [
   "Each reading now has uncertainty # μm. Find the worst absolute error in the difference, in μm.",
   "Тепер похибка кожного вимірювання до # мкм. Знайдіть найбільшу абсолютну похибку різниці в мкм."
  ],
  [
   "Double the common error limit to allow for opposite signs.",
   "Подвойте спільну межу, врахувавши протилежні знаки."
  ]
 ],
 [
  [
   "Population after a disturbance",
   "Популяція після збурення"
  ],
  [
   "For the logistic map at r = 2.8, what happens to a small perturbation near the nonzero fixed point?",
   "Що відбувається з малим збуренням біля ненульової нерухомої точки логістичного відображення при r = 2,8?"
  ],
  [
   "It alternates and shrinks",
   "Змінює знак і згасає",
   "The multiplier is negative with magnitude below one.",
   "Множник від’ємний і за модулем менший від одиниці."
  ],
  [
   "It grows monotonically",
   "Зростає монотонно",
   "Growth would require a multiplier with magnitude above one.",
   "Для зростання модуль множника мав би перевищити одиницю."
  ],
  [
   "It keeps the same sign",
   "Зберігає знак",
   "A negative derivative reverses the side of a small displacement.",
   "Від’ємна похідна змінює бік малого відхилення."
  ],
  [
   "Solve x = rx(1 − x) for the nonzero equilibrium, x = 1 − 1/r.",
   "Із рівняння x = rx(1 − x) знаходимо ненульову рівновагу x = 1 − 1/r."
  ],
  [
   "Insert it in g′(x) = r(1 − 2x). The local multiplier reduces to 2 − r.",
   "Підставляємо її у g′(x) = r(1 − 2x). Локальний множник спрощується до 2 − r."
  ],
  [
   "For r = 2.8 the multiplier is −0.8. Two iterations retain about 64% of a tiny initial perturbation.",
   "При r = 2,8 множник дорівнює −0,8. Після двох ітерацій залишиться близько 64% малого збурення."
  ],
  "g'(x_\\ast)=2-r",
  [
   "Find the signed local multiplier for r = #.",
   "Знайдіть локальний множник зі знаком для r = #."
  ],
  [
   "Evaluate 2 − r at the new parameter. Keep the sign.",
   "Обчисліть 2 − r для нового параметра. Збережіть знак."
  ]
 ],
 [
  [
   "Calibrating a valve",
   "Калібрування клапана"
  ],
  [
   "The continuous pressure mismatch changes sign across a 16 mm interval. How many bisections guarantee that the midpoint of the remaining interval is within 0.25 mm of a root?",
   "Неперервна різниця тисків змінює знак на відрізку 16 мм. Скільки поділів гарантують, що середина залишкового відрізка віддалена від кореня не більш як на 0,25 мм?"
  ],
  [
   "5",
   "5",
   "Five halvings leave a 0.5 mm interval. Its radius is 0.25 mm.",
   "Після п’яти поділів залишається 0,5 мм. Радіус дорівнює 0,25 мм."
  ],
  [
   "4",
   "4",
   "A 1 mm interval allows a midpoint error up to 0.5 mm.",
   "За довжини 1 мм похибка середини може сягати 0,5 мм."
  ],
  [
   "6 are necessary",
   "Потрібно саме 6",
   "Six steps satisfy the bound, but five already suffice.",
   "Шість кроків дають потрібну точність, проте вистачає п’яти."
  ],
  [
   "Keep the half whose endpoints bracket zero. Stop immediately at an exact zero.",
   "Зберігаємо половину зі зміною знака на кінцях. Якщо знайшли точний нуль, зупиняємося."
  ],
  [
   "After k halvings the width is 16/2ᵏ. The midpoint error is bounded by half that width.",
   "Після k поділів довжина дорівнює 16/2ᵏ. Похибка середини обмежена половиною цієї довжини."
  ],
  [
   "Requiring 8/2ᵏ ≤ 0.25 gives 2ᵏ ≥ 32. The least admissible k is 5.",
   "З умови 8/2ᵏ ≤ 0,25 отримуємо 2ᵏ ≥ 32. Найменше припустиме k дорівнює 5."
  ],
  "|m_k-\\alpha|\\le\\frac{L_0}{2^{k+1}}",
  [
   "Starting with the same interval, what is the midpoint error bound in mm after # halvings?",
   "Яка межа похибки середини в мм після # поділів того самого відрізка?"
  ],
  [
   "Divide the original radius of 8 mm by 2 raised to the number of halvings.",
   "Поділіть початковий радіус 8 мм на 2 у степені кількості поділів."
  ]
 ],
 [
  [
   "A tangent outside the tank",
   "Дотична за межами резервуара"
  ],
  [
   "A normalized fill height must lie in [0, 1]. Solve x² − 0.64 = 0 starting at 0.2. Which first step keeps the estimate inside and reduces the residual?",
   "Нормована висота заповнення лежить у [0, 1]. Розв’язуємо x² − 0,64 = 0 зі стартом 0,2. Який перший крок залишить оцінку в межах і зменшить нев’язку?"
  ],
  [
   "Half the Newton step",
   "Половина кроку Ньютона",
   "The damped estimate 0.95 is admissible and improves the residual.",
   "Зменшений крок дає припустиме значення 0,95 і меншу нев’язку."
  ],
  [
   "Full Newton step",
   "Повний крок Ньютона",
   "This gives 1.7, outside the physical interval.",
   "Вийде 1,7 за межами фізичного інтервалу."
  ],
  [
   "Reverse the step",
   "Крок у протилежний бік",
   "Subtracting the positive correction takes the height below zero.",
   "Віднімання додатної поправки дає від’ємну висоту."
  ],
  [
   "Evaluate the mismatch −0.60 and the slope 0.40. The full correction is +1.50.",
   "Обчислимо нев’язку −0,60 і нахил 0,40. Повна поправка становить +1,50."
  ],
  [
   "Test 0.2 + 1.5 = 1.7. Reject the trial and halve only the correction.",
   "Перевіряємо 0,2 + 1,5 = 1,7. Відхиляємо спробу та ділимо навпіл лише поправку."
  ],
  [
   "At 0.95 the residual magnitude is 0.2625, below 0.60. Accept this step and recompute the slope.",
   "У точці 0,95 модуль нев’язки дорівнює 0,2625, що менше за 0,60. Приймаємо крок і перераховуємо нахил."
  ],
  "x^+=x-\\alpha\\frac{f(x)}{f'(x)}",
  [
   "At the same starting point use damping α = #. What is the trial height before any acceptance check?",
   "У тій самій початковій точці візьміть α = #. Яка пробна висота до перевірки допустимості?"
  ],
  [
   "Multiply 1.5 by the damping factor and add 0.2.",
   "Помножте 1,5 на коефіцієнт зменшення кроку й додайте 0,2."
  ]
 ],
 [
  [
   "Locating a zero crossing",
   "Пошук моменту зміни знака"
  ],
  [
   "A sensor reports −3 V at 2 s and +1 V at 6 s. When does the secant estimate the zero crossing?",
   "Датчик показує −3 В у момент 2 с та +1 В у момент 6 с. Коли за методом січних сигнал перетне нуль?"
  ],
  [
   "5 s",
   "5 с",
   "The line rises by one volt per second and needs three seconds from the first sample.",
   "Пряма зростає на один вольт за секунду. Від першого виміру потрібно три секунди."
  ],
  [
   "4 s",
   "4 с",
   "The midpoint works only when the two values have equal magnitude and opposite signs.",
   "Середина підходить для протилежних за знаком значень однакового модуля."
  ],
  [
   "3 s",
   "3 с",
   "Three seconds is the offset from the first sample, not the clock reading.",
   "Три секунди відраховуємо від першого виміру. Треба врахувати початковий час."
  ],
  [
   "Compute the slope (1 − (−3))/(6 − 2) = 1 V/s.",
   "Обчислимо нахил (1 − (−3))/(6 − 2) = 1 В/с."
  ],
  [
   "Solve the linear model −3 + (t − 2) = 0 for t.",
   "Знайдемо t з лінійної моделі −3 + (t − 2) = 0."
  ],
  [
   "The result lies inside the bracket. Curvature of the signal can shift the actual crossing.",
   "Результат лежить у межах відрізка. Кривина сигналу може змістити справжній момент переходу."
  ],
  "t_\\ast=t_0-\\frac{v_0(t_1-t_0)}{v_1-v_0}",
  [
   "Keep both times and the first voltage. If the second voltage is +# V, find the new crossing time in seconds.",
   "Збережіть обидва моменти й першу напругу. Якщо друга напруга +# В, знайдіть новий час переходу в секундах."
  ],
  [
   "Add 12 divided by the full voltage change to the first time, 2 s.",
   "До першого моменту 2 с додайте 12, поділене на повну зміну напруги."
  ]
 ],
 [
  [
   "Choosing a calibration pivot",
   "Вибір опорного рядка"
  ],
  [
   "The first column of a calibration system is (0.001, −2, 1). Which row does partial pivoting place first?",
   "Перший стовпець калібрувальної системи має вигляд (0,001, −2, 1). Який рядок стане першим за часткового вибору головного елемента?"
  ],
  [
   "Row 2",
   "Рядок 2",
   "Its entry has the largest magnitude.",
   "Його елемент має найбільший модуль."
  ],
  [
   "Row 1",
   "Рядок 1",
   "Keeping it creates a multiplier of magnitude 2,000.",
   "Без перестановки виникне множник із модулем 2 000."
  ],
  [
   "Row 3",
   "Рядок 3",
   "The largest signed entry need not have the largest magnitude.",
   "Найбільший за значенням елемент може поступатися за модулем."
  ],
  [
   "Compare magnitudes 0.001, 2 and 1. Choose −2.",
   "Порівняйте модулі 0,001, 2 і 1. Виберіть −2."
  ],
  [
   "Swap entire rows including their right-hand sides.",
   "Поміняйте місцями цілі рядки разом із правими частинами."
  ],
  [
   "The multipliers are −0.0005 and −0.5. Both have magnitude below one.",
   "Множники дорівнюють −0,0005 та −0,5. Обидва менші за одиницю за модулем."
  ],
  "m_{ik}=\\frac{a_{ik}}{a_{kk}}",
  [
   "With pivot −2, what signed multiplier eliminates an entry of #?",
   "Головний елемент дорівнює −2. Який множник зі знаком усуває елемент #?"
  ],
  [
   "Divide the entry by −2. Subtract that multiple of the pivot row.",
   "Поділіть елемент на −2. Відніміть відповідне кратне головного рядка."
  ]
 ],
 [
  [
   "A bridge under several loads",
   "Міст під різними навантаженнями"
  ],
  [
   "One stiffness matrix and five load vectors are given. Factoring costs 80 ms and one pair of triangular solves costs 4 ms. What is the total time with reuse?",
   "Маємо одну матрицю жорсткості та п’ять векторів навантаження. Розклад займає 80 мс, пара трикутних розв’язань — 4 мс. Який загальний час із повторним використанням розкладу?"
  ],
  [
   "100 ms",
   "100 мс",
   "One factorization covers all five loads.",
   "Одного розкладу вистачить для п’яти навантажень."
  ],
  [
   "420 ms",
   "420 мс",
   "This repeats the expensive factorization five times.",
   "Це час для п’яти окремих розкладів."
  ],
  [
   "84 ms",
   "84 мс",
   "Only one load has been solved for.",
   "Це час для одного навантаження."
  ],
  [
   "Store P, L and U from the first factorization.",
   "Збережіть P, L та U після першого розкладу."
  ],
  [
   "For each b solve Ly = Pb, then Ux = y. Include both solves in the 4 ms cost.",
   "Для кожного b розв’яжіть Ly = Pb, далі Ux = y. Обидва розв’язання разом займають 4 мс."
  ],
  [
   "Compute 80 + 5 × 4 = 100 ms. A change in the stiffness matrix invalidates this reuse.",
   "Отримуємо 80 + 5 × 4 = 100 мс. Після зміни матриці жорсткості цей розклад уже не підходить."
  ],
  "T(k)=T_f+kT_s",
  [
   "How many milliseconds are needed for # loads with the same cost model?",
   "Скільки мілісекунд потрібно на # навантажень за тієї самої моделі витрат?"
  ],
  [
   "Count 80 once and add 4 for each load.",
   "Врахуйте 80 один раз і додайте по 4 за кожне навантаження."
  ]
 ],
 [
  [
   "Stopping a temperature solver",
   "Коли зупинити обчислення температури"
  ],
  [
   "An iteration has a proven contraction factor 0.8. Its last change is 0.02 °C in the maximum norm. What error bound follows for the current iterate?",
   "Для ітерації доведено коефіцієнт стиску 0,8. Остання зміна в максимум-нормі дорівнює 0,02 °C. Яку межу похибки має поточне наближення?"
  ],
  [
   "0.08 °C",
   "0,08 °C",
   "The remaining geometric tail starts at 0.016.",
   "Залишок геометричної прогресії починається з 0,016."
  ],
  [
   "0.02 °C",
   "0,02 °C",
   "The last change alone omits all later corrections.",
   "Остання зміна не враховує наступних поправок."
  ],
  [
   "0.10 °C",
   "0,10 °C",
   "This tail includes the change already made.",
   "Ця сума враховує вже виконану поправку."
  ],
  [
   "The next change is bounded by 0.8 × 0.02 = 0.016.",
   "Наступна зміна не перевищує 0,8 × 0,02 = 0,016."
  ],
  [
   "Successive bounds shrink by the same factor. Sum their geometric series.",
   "Наступні межі спадають із тим самим множником. Додаємо геометричний ряд."
  ],
  [
   "Divide 0.016 by 0.2. A 0.05 °C tolerance is not yet certified.",
   "Ділимо 0,016 на 0,2. Точність 0,05 °C ще не гарантована."
  ],
  "E_k\\le\\frac{q}{1-q}d_k",
  [
   "Keep the last change at 0.02 °C. Compute the error bound for q = #.",
   "Залиште останню зміну 0,02 °C. Обчисліть межу похибки за q = #."
  ],
  [
   "Multiply 0.02 by the ratio q/(1 − q).",
   "Помножте 0,02 на відношення q/(1 − q)."
  ]
 ],
 [
  [
   "A sign-flipping vibration mode",
   "Коливальна мода зі зміною знака"
  ],
  [
   "A symmetric matrix has eigenvalues −6 and 4. Both components of the starting vector are nonzero in its eigenbasis. What does normalized power iteration do?",
   "Симетрична матриця має власні значення −6 та 4. Обидві компоненти початкового вектора у власному базисі ненульові. Що відбувається в нормованому степеневому методі?"
  ],
  [
   "Approaches the −6 axis with sign flips",
   "Наближається до осі для −6 зі зміною знака",
   "The dominant magnitude is six and its sign is negative.",
   "Найбільший модуль дорівнює шести, а знак від’ємний."
  ],
  [
   "Approaches the 4 axis",
   "Наближається до осі для 4",
   "Ordering by signed value misses the faster scaling.",
   "Порівняння без модуля пропускає швидше зростання."
  ],
  [
   "Loses the dominant component",
   "Втрачає домінантну компоненту",
   "Normalization divides both components by the same number.",
   "Нормування ділить обидві компоненти на те саме число."
  ],
  [
   "After k products the coordinates scale by (−6)ᵏ and 4ᵏ.",
   "Після k множень координати масштабуються як (−6)ᵏ та 4ᵏ."
  ],
  [
   "Their absolute ratio in the order smaller over larger contracts by 2/3 per step.",
   "Відношення модулів меншої моди до більшої щоразу множиться на 2/3."
  ],
  [
   "Compare directions up to sign or use the eigenpair residual for stopping.",
   "Для зупинки порівнюйте напрямки з точністю до знака або перевіряйте нев’язку власної пари."
  ],
  "r_k=r_0\\left|\\frac{\\lambda_2}{\\lambda_1}\\right|^k",
  [
   "Starting with equal component magnitudes, what is the absolute ratio after # products?",
   "Початкові модулі компонент однакові. Яким буде відношення модулів після # множень?"
  ],
  [
   "Raise 2/3 to the number of products.",
   "Піднесіть 2/3 до степеня кількості множень."
  ]
 ],
 [
  [
   "A two-axis positioning error",
   "Похибка позиціювання за двома осями"
  ],
  [
   "At a robot’s current position the residual is (4, −3). The Jacobian is diagonal with entries 2 and 3. Which Newton correction should be added?",
   "У поточній позиції робота нев’язка дорівнює (4, −3). Матриця Якобі діагональна з елементами 2 та 3. Яку поправку Ньютона потрібно додати?"
  ],
  [
   "(−2, 1)",
   "(−2, 1)",
   "Multiplication by the Jacobian gives the negative residual.",
   "Множення на матрицю Якобі дає нев’язку з протилежним знаком."
  ],
  [
   "(2, −1)",
   "(2, −1)",
   "This doubles the linearized residual.",
   "Цей крок подвоює лінеаризовану нев’язку."
  ],
  [
   "(−4, 3)",
   "(−4, 3)",
   "That assumes a unit sensitivity in both directions.",
   "Тут чутливість помилково прийнято за одиницю в обох напрямках."
  ],
  [
   "Linearize the residual around the current position.",
   "Лінеаризуйте нев’язку поблизу поточної позиції."
  ],
  [
   "Solve 2s₁ = −4 and 3s₂ = 3 separately.",
   "Окремо розв’яжіть 2s₁ = −4 та 3s₂ = 3."
  ],
  [
   "Add the correction, then evaluate the nonlinear residual again to test the model.",
   "Додайте поправку. Повторно обчисліть нелінійну нев’язку для перевірки моделі."
  ],
  "F(x)+J(x)s=0",
  [
   "Keep the same Jacobian. If the first residual becomes #, find s₁.",
   "Збережіть ту саму матрицю Якобі. Якщо перша компонента нев’язки дорівнює #, знайдіть s₁."
  ],
  [
   "Negate the first residual and divide by the first diagonal entry, 2.",
   "Змініть знак першої компоненти нев’язки та поділіть на перший діагональний елемент 2."
  ]
 ],
 [
  [
   "Convection at a threshold",
   "Конвекція на порозі переходу"
  ],
  [
   "In the Lorenz model take β = 8/3, σ = 10 and ρ = 7. How many distinct real equilibria are there?",
   "У моделі Лоренца β = 8/3, σ = 10 та ρ = 7. Скільки існує різних дійсних положень рівноваги?"
  ],
  [
   "3",
   "3",
   "The origin and a symmetric pair coexist.",
   "Початок координат і симетрична пара існують одночасно."
  ],
  [
   "2",
   "2",
   "Dividing by x too soon loses the origin.",
   "Передчасне ділення на x призводить до втрати початку координат."
  ],
  [
   "1",
   "1",
   "Above ρ = 1 the nonzero branch is real.",
   "За ρ > 1 ненульова гілка має дійсні координати."
  ],
  [
   "From the first stationary equation obtain y = x. Keep the x = 0 branch.",
   "З першого стаціонарного рівняння отримуємо y = x. Зберігаємо гілку x = 0."
  ],
  [
   "For nonzero x the second equation forces z = 6. The third gives x² = 16.",
   "За ненульового x друге рівняння дає z = 6. Із третього маємо x² = 16."
  ],
  [
   "The additional equilibria are (4, 4, 6) and (−4, −4, 6). Their existence alone says nothing about stability.",
   "Додаткові рівноваги — (4, 4, 6) і (−4, −4, 6). Сама їхня наявність не визначає стійкості."
  ],
  "x_\\ast^2=\\beta(\\rho-1)",
  [
   "For ρ = # and the same β, compute x² on the nonzero branch.",
   "Для ρ = # і того самого β обчисліть x² на ненульовій гілці."
  ],
  [
   "Subtract one from ρ and multiply by 8/3. Leave the result squared.",
   "Відніміть від ρ одиницю та помножте на 8/3. Корінь добувати не потрібно."
  ]
 ],
 [
  [
   "Filling a gap in a flight log",
   "Відновлення пропуску в журналі польоту"
  ],
  [
   "At times 0, 1 and 2 the altitudes are 2, 5 and 10 m. What does quadratic interpolation predict at time 1.5?",
   "У моменти 0, 1 і 2 висота дорівнює 2, 5 і 10 м. Яку висоту дає квадратична інтерполяція в момент 1,5?"
  ],
  [
   "7.25 m",
   "7,25 м",
   "All three measurements contribute, including a negative first weight.",
   "Усі три виміри мають внесок, перша вага від’ємна."
  ],
  [
   "7.5 m",
   "7,5 м",
   "That is the linear interpolation of the last two samples.",
   "Це лінійна інтерполяція двох останніх вимірів."
  ],
  [
   "6 m",
   "6 м",
   "Averaging cannot account for the changing slope here.",
   "Усереднення тут не враховує зміну нахилу."
  ],
  [
   "At 1.5 the Lagrange weights are −1/8, 3/4 and 3/8. They sum to one.",
   "При 1,5 ваги Лагранжа дорівнюють −1/8, 3/4 та 3/8. Їхня сума — одиниця."
  ],
  [
   "Multiply the readings by those weights and add −0.25 + 3.75 + 3.75.",
   "Помножте покази на відповідні ваги й додайте −0,25 + 3,75 + 3,75."
  ],
  [
   "The interpolant gives 7.25 m. Verify by evaluating the polynomial t² + 2t + 2.",
   "Отримуємо 7,25 м. Перевірте значення за поліномом t² + 2t + 2."
  ],
  "p(1.5)=\\frac{-y_0+6y_1+3y_2}{8}",
  [
   "If the middle reading is corrected to # m, what is the new prediction at 1.5?",
   "Середній показ виправили на # м. Який новий прогноз у момент 1,5?"
  ],
  [
   "Use the same weights. Only the contribution with coefficient 3/4 changes.",
   "Використайте ті самі ваги. Зміниться лише внесок із коефіцієнтом 3/4."
  ]
 ],
 [
  [
   "Curvature of a rail profile",
   "Кривина профілю рейки"
  ],
  [
   "A natural cubic spline fits heights (0, 2, 0) at equally spaced positions (0, 1, 2). Find its second derivative at the middle knot.",
   "Природний кубічний сплайн проходить через висоти (0, 2, 0) у точках (0, 1, 2). Знайдіть другу похідну в середньому вузлі."
  ],
  [
   "−6",
   "−6",
   "The peak bends downward. The endpoint curvatures vanish.",
   "Вершина вигнута вниз. Другі похідні на кінцях нульові."
  ],
  [
   "−4",
   "−4",
   "This is the raw second difference before the spline system is solved.",
   "Це звичайна друга різниця до розв’язання системи для сплайна."
  ],
  [
   "0",
   "0",
   "Natural boundary conditions constrain the two outer knots.",
   "Природні крайові умови задають значення в крайніх вузлах."
  ],
  [
   "Set M₀ = M₂ = 0 and h = 1.",
   "Покладіть M₀ = M₂ = 0 та h = 1."
  ],
  [
   "The only interior equation is 4M₁ = 6(0 − 4 + 0).",
   "Єдине внутрішнє рівняння має вигляд 4M₁ = 6(0 − 4 + 0)."
  ],
  [
   "Dividing −24 by four gives −6. Doubling the spacing would divide this curvature by four.",
   "Ділимо −24 на чотири й отримуємо −6. Подвоєння кроку зменшило б модуль другої похідної вчетверо."
  ],
  "M_1=\\frac{3(y_0-2y_1+y_2)}{2h^2}",
  [
   "Keep unit spacing and zero endpoints. Find M₁ if the middle height is #.",
   "Залиште одиничний крок і нульові кінці. Знайдіть M₁, якщо середня висота дорівнює #."
  ],
  [
   "Multiply the new height by −3.",
   "Помножте нову висоту на −3."
  ]
 ],
 [
  [
   "Fitting a sensor gain",
   "Оцінка підсилення датчика"
  ],
  [
   "A sensor has no offset. At inputs 1 and 2 the measured outputs are 3 and 5. Which gain minimizes squared residuals for y = ax?",
   "Датчик має нульове зміщення. Входам 1 і 2 відповідають виміряні виходи 3 і 5. Яке підсилення мінімізує суму квадратів нев’язок для y = ax?"
  ],
  [
   "2.6",
   "2,6",
   "The residual is orthogonal to the input column.",
   "Нев’язка ортогональна стовпцю вхідних даних."
  ],
  [
   "2.75",
   "2,75",
   "Averaging the two individual ratios gives both equal weight.",
   "Усереднення окремих відношень надає їм однакової ваги."
  ],
  [
   "2",
   "2",
   "That slope fits both samples if an intercept of 1 is allowed.",
   "Цей нахил узгоджується з даними лише за вільного члена 1."
  ],
  [
   "Minimize (a − 3)² + (2a − 5)² over a.",
   "Мінімізуйте (a − 3)² + (2a − 5)² за a."
  ],
  [
   "The derivative is 2(a − 3) + 4(2a − 5), giving 5a = 13.",
   "Похідна дорівнює 2(a − 3) + 4(2a − 5). Звідси 5a = 13."
  ],
  [
   "At 2.6 the residuals are −0.4 and 0.2. Their inner product with (1, 2) is zero.",
   "При 2,6 нев’язки становлять −0,4 та 0,2. Їхній скалярний добуток із (1, 2) дорівнює нулю."
  ],
  "a=\\frac{\\sum_i x_i y_i}{\\sum_i x_i^2}",
  [
   "Change only the second measured output to #. Find the least-squares gain.",
   "Змініть лише другий виміряний вихід на #. Знайдіть підсилення методом найменших квадратів."
  ],
  [
   "Add twice the new reading to 3 and divide by 5.",
   "До 3 додайте подвоєний новий показ і поділіть суму на 5."
  ]
 ],
 [
  [
   "Velocity from noisy positions",
   "Швидкість за неточними координатами"
  ],
  [
   "Positions at t − h and t + h each have absolute error at most 0.01 m. With h = 0.1 s, what is the worst error in the centered velocity estimate due to measurement noise alone?",
   "Абсолютна похибка кожної координати у моменти t − h і t + h не перевищує 0,01 м. За h = 0,1 с яка найбільша похибка центральної оцінки швидкості лише через шум вимірювань?"
  ],
  [
   "0.1 m/s",
   "0,1 м/с",
   "The worst position difference error is 0.02 m over 0.2 s.",
   "Найбільша похибка різниці координат дорівнює 0,02 м за 0,2 с."
  ],
  [
   "0.05 m/s",
   "0,05 м/с",
   "This includes only one uncertain position.",
   "Враховано похибку лише однієї координати."
  ],
  [
   "0.2 m/s",
   "0,2 м/с",
   "The two timestamps are separated by twice h.",
   "Час між вимірюваннями становить два кроки h."
  ],
  [
   "Write the noise term as the difference of the two errors divided by 2h.",
   "Шумовий член дорівнює різниці двох похибок, поділеній на 2h."
  ],
  [
   "Opposite errors maximize the numerator. Divide 0.02 by 0.2.",
   "Протилежні похибки максимізують чисельник. Поділіть 0,02 на 0,2."
  ],
  [
   "The bound increases as h decreases even though the truncation error typically falls.",
   "Зі зменшенням h ця межа зростає, хоча похибка апроксимації зазвичай спадає."
  ],
  "|\\Delta v|\\le\\frac{2\\varepsilon}{2h}",
  [
   "For the same position accuracy find the noise bound in m/s when h = # s.",
   "За тієї самої точності координат знайдіть межу шуму в м/с за h = # с."
  ],
  [
   "Divide 0.01 by the new half-spacing in seconds.",
   "Поділіть 0,01 на нове значення h у секундах."
  ]
 ],
 [
  [
   "Energy from meter readings",
   "Енергія за показами лічильника"
  ],
  [
   "Power readings at 0, 1 and 2 hours are 2, 8 and 2 kW. What energy does Simpson’s rule estimate?",
   "Покази потужності у моменти 0, 1 і 2 години становлять 2, 8 і 2 кВт. Яку енергію дає формула Сімпсона?"
  ],
  [
   "12 kWh",
   "12 кВт·год",
   "The middle sample carries weight four.",
   "Середній показ має вагу чотири."
  ],
  [
   "10 kWh",
   "10 кВт·год",
   "That is the composite trapezoidal estimate.",
   "Це результат складеної формули трапецій."
  ],
  [
   "6 kWh",
   "6 кВт·год",
   "Six is the estimated average power in kW over two hours.",
   "Шість — оцінка середньої потужності у кВт за дві години."
  ],
  [
   "The sample spacing h is one hour. There are two equal subintervals.",
   "Крок вимірювань h становить одну годину. Маємо два рівні підінтервали."
  ],
  [
   "Form the weighted sum 2 + 4 × 8 + 2 = 36 kW.",
   "Знаходимо зважену суму 2 + 4 × 8 + 2 = 36 кВт."
  ],
  [
   "Multiply by h/3 to get 12 kWh. The peak between samples is unknown.",
   "Множимо на h/3 і отримуємо 12 кВт·год. Пік між вимірюваннями залишається невідомим."
  ],
  "E\\approx\\frac{h}{3}(P_0+4P_1+P_2)",
  [
   "Replace the middle reading by # kW. Find the new energy estimate in kWh.",
   "Замініть середній показ на # кВт. Знайдіть нову оцінку енергії у кВт·год."
  ],
  [
   "Multiply the middle reading by four, add both endpoints and divide by three.",
   "Помножте середній показ на чотири, додайте обидва крайні покази та поділіть на три."
  ]
 ],
 [
  [
   "Integrating a beam load",
   "Інтегрування навантаження на балку"
  ],
  [
   "A load density on [0, 2] is f(x) = x³. Which two equally weighted nodes integrate it exactly by Gauss–Legendre quadrature?",
   "Густина навантаження на [0, 2] дорівнює f(x) = x³. Які два вузли з рівними вагами дають точне значення за формулою Гауса–Лежандра?"
  ],
  [
   "1 ± 1/√3",
   "1 ± 1/√3",
   "The mapped nodes match moments through degree three.",
   "Перетворені вузли відтворюють моменти до третього степеня включно."
  ],
  [
   "0 and 2",
   "0 та 2",
   "These endpoints yield 8 with unit weights.",
   "За одиничних ваг кінцеві точки дають 8."
  ],
  [
   "0.5 and 1.5",
   "0,5 та 1,5",
   "These two midpoints give 3.5 rather than the exact 4.",
   "Ці дві середини дають 3,5 за точного значення 4."
  ],
  [
   "Map the standard interval to [0, 2]. Both the center and half-width equal one.",
   "Переносимо стандартний інтервал на [0, 2]. Центр і півдовжина дорівнюють одиниці."
  ],
  [
   "For paired nodes 1 ± d the sum of cubes is 2 + 6d².",
   "Для пари вузлів 1 ± d сума кубів становить 2 + 6d²."
  ],
  [
   "With d² = 1/3 the result is 4, matching the antiderivative at the bounds.",
   "За d² = 1/3 отримуємо 4. Це збігається з різницею значень первісної на кінцях."
  ],
  "(1-d)^3+(1+d)^3=2+6d^2",
  [
   "For a new load f(x) = x³ + # on the same interval, find the integral.",
   "На тому самому відрізку знайдіть інтеграл для нового навантаження f(x) = x³ + #."
  ],
  [
   "The constant adds its height times the interval length, two, to the original integral of 4.",
   "До початкового інтеграла 4 додайте добуток сталої на довжину відрізка 2."
  ]
 ],
 [
  [
   "Cooling without a sign change",
   "Охолодження без зміни знака"
  ],
  [
   "The temperature excess satisfies y′ = −4y. Forward Euler uses h = 0.4. What does a positive initial excess do?",
   "Перевищення температури задовольняє y′ = −4y. Явний метод Ейлера використовує h = 0,4. Як поводитиметься початково додатне перевищення?"
  ],
  [
   "Alternates and decays",
   "Змінює знак і згасає",
   "The multiplier is −0.6, inside the stability interval.",
   "Множник −0,6 лежить у межах стійкості."
  ],
  [
   "Stays positive",
   "Залишається додатним",
   "The exact solution stays positive, but this step overshoots zero.",
   "Точний розв’язок додатний, але цей крок перескакує через нуль."
  ],
  [
   "Grows without bound",
   "Необмежено зростає",
   "A negative multiplier alone does not cause growth.",
   "Сам від’ємний знак множника не спричиняє зростання."
  ],
  [
   "Factor y out of the update y − 4hy.",
   "Винесіть y за дужки в оновленні y − 4hy."
  ],
  [
   "Compute 1 − 4 × 0.4 = −0.6. Each step retains 60% of the magnitude.",
   "Обчисліть 1 − 4 × 0,4 = −0,6. Кожен крок зберігає 60% модуля."
  ],
  [
   "For nonnegative decay require 0 ≤ 1 − 4h < 1. This gives 0 < h ≤ 0.25.",
   "Для згасання без від’ємних значень потрібно 0 ≤ 1 − 4h < 1. Отже, 0 < h ≤ 0,25."
  ],
  "y_{n+1}=(1-h\\lambda)y_n",
  [
   "For y′ = −#y, what is the largest Euler step preserving nonnegativity?",
   "Для y′ = −#y знайдіть найбільший крок Ейлера, що зберігає невід’ємність."
  ],
  [
   "Set the multiplier to zero and solve for h.",
   "Прирівняйте множник до нуля й знайдіть h."
  ]
 ],
 [
  [
   "Error budget for a reactor",
   "Допустима похибка моделі реактора"
  ],
  [
   "At a fixed final time, RK4 gives 20.32 on a coarse grid and 20.02 after halving the step. Assuming leading fourth-order error, estimate the fine-grid error magnitude.",
   "У фіксований кінцевий момент RK4 дає 20,32 на грубій сітці та 20,02 після поділу кроку навпіл. Оцініть модуль похибки на дрібній сітці за провідного четвертого порядку."
  ],
  [
   "0.02",
   "0,02",
   "The difference is approximately fifteen fine-grid errors.",
   "Різниця приблизно дорівнює п’ятнадцятьом похибкам дрібної сітки."
  ],
  [
   "0.30",
   "0,30",
   "That is the difference of estimates before accounting for order.",
   "Це різниця оцінок без урахування порядку."
  ],
  [
   "0.01875",
   "0,01875",
   "Dividing by sixteen would work for a known coarse error, not for the difference.",
   "Ділення на шістнадцять потребує відомої похибки грубої сітки, а маємо різницю."
  ],
  [
   "Model the two global errors as Ch⁴ and Ch⁴/16.",
   "Подайте дві глобальні похибки як Ch⁴ та Ch⁴/16."
  ],
  [
   "Subtract to get 15Ch⁴/16. Its observed magnitude is 0.30.",
   "Відніміть і отримайте 15Ch⁴/16. Спостережений модуль становить 0,30."
  ],
  [
   "Divide by 15. A third grid can check whether the differences shrink by roughly 16.",
   "Поділіть на 15. На третій сітці перевірте, чи зменшується різниця приблизно у 16 разів."
  ],
  "|e_{h/2}|\\approx\\frac{|y_{h/2}-y_h|}{2^4-1}",
  [
   "For an observed difference of #, estimate the fine-grid error magnitude.",
   "За спостереженої різниці # оцініть модуль похибки дрібної сітки."
  ],
  [
   "Divide the new difference by 15.",
   "Поділіть нову різницю на 15."
  ]
 ],
 [
  [
   "Drift in a simulated orbit",
   "Дрейф змодельованої орбіти"
  ],
  [
   "For q′ = p and p′ = −q start at (1, 0). A forward Euler step has length 0.2. By what percentage does the energy increase?",
   "Для q′ = p і p′ = −q починаємо в (1, 0). Крок явного методу Ейлера дорівнює 0,2. На скільки відсотків збільшиться енергія?"
  ],
  [
   "4%",
   "4%",
   "The energy increases by the fraction h².",
   "Відносне збільшення енергії дорівнює h²."
  ],
  [
   "2%",
   "2%",
   "The absolute increase of 0.02 is relative to an initial energy of 0.5.",
   "Абсолютний приріст 0,02 потрібно поділити на початкову енергію 0,5."
  ],
  [
   "0%",
   "0%",
   "Conservation holds for the exact motion. Forward Euler violates it.",
   "Точний рух зберігає енергію. Явний метод Ейлера порушує цей закон."
  ],
  [
   "Using the old state for both derivatives gives (1, −0.2).",
   "Обчислення обох похідних у старому стані дає (1, −0,2)."
  ],
  [
   "The new energy is (1 + 0.04)/2 = 0.52. Initially it was 0.5.",
   "Нова енергія дорівнює (1 + 0,04)/2 = 0,52. Спочатку вона була 0,5."
  ],
  [
   "Compute 100 × (0.52 − 0.5)/0.5 = 4. Repeated steps compound the drift.",
   "Обчисліть 100 × (0,52 − 0,5)/0,5 = 4. За повторних кроків дрейф накопичується."
  ],
  "\\frac{E_{n+1}-E_n}{E_n}=h^2",
  [
   "For a step of #, enter the energy increase as a percentage, without the percent sign.",
   "За кроку # введіть приріст енергії у відсотках без знака відсотка."
  ],
  [
   "Multiply the square of the step by 100.",
   "Помножте квадрат кроку на 100."
  ]
 ],
 [
  [
   "A cable with fixed endpoints",
   "Трос із закріпленими кінцями"
  ],
  [
   "For y″ = −2, y(0) = 0 and y(3) = 6, which initial slope s reaches the target?",
   "Для y″ = −2, y(0) = 0 та y(3) = 6 який початковий нахил s забезпечує потрібну кінцеву висоту?"
  ],
  [
   "5",
   "5",
   "It offsets both the drop due to curvature and the height difference.",
   "Він враховує і спад через кривину, і різницю висот."
  ],
  [
   "2",
   "2",
   "This would work for a straight line without curvature.",
   "Це нахил прямої без кривини."
  ],
  [
   "3",
   "3",
   "This brings the cable back to its initial height.",
   "Такий нахил повертає трос до початкової висоти."
  ],
  [
   "Integrate once to get y′ = s − 2x and again to get y = sx − x².",
   "Після першого інтегрування y′ = s − 2x, після другого y = sx − x²."
  ],
  [
   "At x = 3 the endpoint residual is 3s − 9 − 6.",
   "У точці x = 3 кінцева нев’язка дорівнює 3s − 9 − 6."
  ],
  [
   "Set the residual to zero. Its nonzero constant slope makes a single secant correction exact.",
   "Прирівняйте нев’язку до нуля. Через її сталий ненульовий нахил вистачає однієї поправки січною."
  ],
  "s=\\frac{B+b^2}{b}",
  [
   "Keep b = 3 and change the target height B to #. Find the new initial slope.",
   "Збережіть b = 3 та змініть кінцеву висоту B на #. Знайдіть новий початковий нахил."
  ],
  [
   "Add 9 to the target and divide by 3.",
   "Додайте до цілі 9 і поділіть на 3."
  ]
 ],
 [
  [
   "Heat across an uneven grid",
   "Тепло на прямокутній сітці"
  ],
  [
   "A plate has horizontal spacing 1 and vertical spacing 2. Left and right temperatures are 100 each. Above and below they are zero. Find the discrete harmonic value at the center.",
   "На пластині горизонтальний крок дорівнює 1, вертикальний — 2. Температури ліворуч і праворуч по 100, зверху та знизу нульові. Знайдіть дискретне гармонічне значення в центрі."
  ],
  [
   "80",
   "80",
   "The closer neighbors carry four times the weight.",
   "Ближчі сусіди мають учетверо більшу вагу."
  ],
  [
   "50",
   "50",
   "Equal weights apply on a square grid.",
   "Однакові ваги відповідають квадратній сітці."
  ],
  [
   "20",
   "20",
   "This reverses the weights of the two directions.",
   "Тут ваги напрямків поміняли місцями."
  ],
  [
   "Divide the horizontal and vertical second differences by 1² and 2² respectively.",
   "Поділіть горизонтальну та вертикальну другі різниці на 1² і 2² відповідно."
  ],
  [
   "The discrete Laplacian is (200 − 2u) + (−2u)/4. Equate it to zero.",
   "Дискретний лапласіан дорівнює (200 − 2u) + (−2u)/4. Прирівняйте його до нуля."
  ],
  [
   "Solve 2.5u = 200. Check that 80 stays within the neighboring temperature range.",
   "Розв’яжіть 2,5u = 200. Значення 80 лежить у межах температур сусідів."
  ],
  "u=\\frac{4(L+R)+T+B}{10}",
  [
   "Replace both horizontal temperatures by #, keeping both vertical temperatures zero. Find u.",
   "Замініть обидві горизонтальні температури на #, а вертикальні залиште нульовими. Знайдіть u."
  ],
  [
   "Multiply the horizontal temperature by 8/10.",
   "Помножте горизонтальну температуру на 8/10."
  ]
 ],
 [
  [
   "Refining a diffusion simulation",
   "Згущення сітки для дифузії"
  ],
  [
   "An explicit one-dimensional heat solver uses r = 0.4. The spatial step is halved. What fraction of the old time step keeps r unchanged?",
   "Явна одновимірна схема теплопровідності має r = 0,4. Просторовий крок зменшили вдвічі. Яку частку старого часового кроку слід взяти, щоб зберегти r?"
  ],
  [
   "1/4",
   "1/4",
   "Time must scale with the square of the spatial step.",
   "Часовий крок масштабується як квадрат просторового."
  ],
  [
   "1/2",
   "1/2",
   "This makes r equal to 0.8, above the explicit stability limit.",
   "Тоді r дорівнюватиме 0,8, що перевищує межу стійкості явної схеми."
  ],
  [
   "1",
   "1",
   "The unchanged time step would make r four times larger.",
   "За незмінного часового кроку r збільшиться вчетверо."
  ],
  [
   "Write r as diffusivity times the time step divided by the square of the spacing.",
   "Запишіть r як добуток коефіцієнта дифузії та часового кроку, поділений на квадрат просторового кроку."
  ],
  [
   "Halving h divides the denominator by four. Divide the numerator by four as well.",
   "Зменшення h удвічі зменшує знаменник учетверо. Поділіть чисельник також на чотири."
  ],
  [
   "Twice as many spatial intervals and four times as many time steps mean about eight times the work in one dimension.",
   "Удвічі більше інтервалів і вчетверо більше кроків за часом дають приблизно восьмикратні витрати в одному вимірі."
  ],
  "r=\\frac{\\alpha\\Delta t}{h^2}",
  [
   "Reduce spatial spacing by a factor of #. By what factor must the number of time steps increase for the same duration and r?",
   "Зменште просторовий крок у # рази. У скільки разів треба збільшити кількість часових кроків за тієї самої тривалості й r?"
  ],
  [
   "Square the spatial refinement factor.",
   "Піднесіть коефіцієнт згущення сітки до квадрата."
  ]
 ],
 [
  [
   "Separating signal and noise",
   "Відокремлення сигналу від шуму"
  ],
  [
   "A unit signal direction is q = (3/5, 4/5). For data b = (5, 0), what is the Euclidean norm of the component perpendicular to q?",
   "Одиничний напрям сигналу q = (3/5, 4/5). Для даних b = (5, 0) знайдіть евклідову норму компоненти, перпендикулярної до q."
  ],
  [
   "4",
   "4",
   "The original, parallel and perpendicular lengths form a 3–4–5 triangle.",
   "Початкова, паралельна та перпендикулярна довжини утворюють трикутник 3–4–5."
  ],
  [
   "3",
   "3",
   "This is the length of the parallel projection.",
   "Це довжина паралельної проєкції."
  ],
  [
   "2",
   "2",
   "Orthogonal lengths combine through squares, not simple addition.",
   "Для ортогональних компонент додаються квадрати довжин."
  ],
  [
   "Verify q has unit length and compute qᵀb = 3.",
   "Перевірте одиничну довжину q й обчисліть qᵀb = 3."
  ],
  [
   "Subtract the squared projection length from the squared data norm to get 25 − 9 = 16.",
   "Від квадрата норми даних відніміть квадрат довжини проєкції. Маємо 25 − 9 = 16."
  ],
  [
   "Take the positive square root. In a QR solve this is the part the single column cannot fit.",
   "Візьміть додатний квадратний корінь. У QR-розв’язанні це частина, яку один стовпець не може відтворити."
  ],
  "\\lVert r\\rVert_2^2=\\lVert b\\rVert_2^2-(q^\\top b)^2",
  [
   "For the same direction and b = (#, 0), find the perpendicular length.",
   "Для того самого напряму та b = (#, 0) знайдіть довжину перпендикулярної компоненти."
  ],
  [
   "Multiply the new positive first coordinate by 4/5.",
   "Помножте нову додатну першу координату на 4/5."
  ]
 ],
 [
  [
   "Compressing a grayscale image",
   "Стиснення зображення у відтінках сірого"
  ],
  [
   "An image matrix has singular values 8, 6, 3 and 0. Keeping only the first two, what is the absolute Frobenius error?",
   "Матриця зображення має сингулярні числа 8, 6, 3 та 0. Яка абсолютна похибка у нормі Фробеніуса, якщо залишити перші два?"
  ],
  [
   "3",
   "3",
   "Only one discarded singular value is nonzero.",
   "Лише одне з відкинутих сингулярних чисел ненульове."
  ],
  [
   "9",
   "9",
   "This is the squared error.",
   "Це квадрат похибки."
  ],
  [
   "10",
   "10",
   "This is the norm of the retained approximation.",
   "Це норма збереженого наближення."
  ],
  [
   "List the discarded singular values 3 and 0.",
   "Запишіть відкинуті сингулярні числа 3 та 0."
  ],
  [
   "The discarded rank-one terms are orthogonal, so their squared norms add to 9.",
   "Відкинуті доданки рангу один ортогональні, тому сума квадратів їхніх норм дорівнює 9."
  ],
  [
   "The resulting error is 3. A relative error would also require dividing by √109.",
   "Похибка дорівнює 3. Для відносної похибки треба додатково поділити на √109."
  ],
  "\\lVert A-A_k\\rVert_F=\\sqrt{\\sum_{j>k}\\sigma_j^2}",
  [
   "Another image has exactly two omitted singular values, 3 and #. Find the absolute Frobenius error.",
   "В іншого зображення відкинули рівно два сингулярні числа 3 та #. Знайдіть абсолютну похибку у нормі Фробеніуса."
  ],
  [
   "Take the square root of nine plus the square of the new value.",
   "Візьміть квадратний корінь із суми дев’яти та квадрата нового значення."
  ]
 ],
 [
  [
   "Balancing a spring network",
   "Рівновага системи пружин"
  ],
  [
   "A symmetric positive definite stiffness matrix is diagonal with entries 2 and 6. Starting at zero with load (1, 1), what first step length does conjugate gradients use?",
   "Симетрична додатно визначена матриця жорсткості діагональна з елементами 2 та 6. Починаємо з нуля з навантаженням (1, 1). Яку довжину першого кроку дає метод спряжених градієнтів?"
  ],
  [
   "1/4",
   "1/4",
   "Both coordinate stiffnesses enter the directional curvature.",
   "У кривині за напрямом враховано обидві жорсткості."
  ],
  [
   "1/6",
   "1/6",
   "This uses only the largest eigenvalue.",
   "Використано лише найбільше власне значення."
  ],
  [
   "1/2",
   "1/2",
   "This would minimize along the first coordinate axis alone.",
   "Це мінімізувало б енергію лише вздовж першої координатної осі."
  ],
  [
   "With zero initial displacement, the residual and the first direction are both (1, 1).",
   "За нульового початкового зміщення нев’язка та перший напрям дорівнюють (1, 1)."
  ],
  [
   "Compute rᵀr = 2 and pᵀAp = 8. The quotient is 1/4.",
   "Обчисліть rᵀr = 2 та pᵀAp = 8. Частка становить 1/4."
  ],
  [
   "The new residual is (0.5, −0.5), orthogonal to the search direction.",
   "Нова нев’язка (0,5, −0,5) ортогональна до напряму пошуку."
  ],
  "\\alpha_0=\\frac{r_0^\\top r_0}{p_0^\\top Ap_0}",
  [
   "Keep the same load and start. Replace the second stiffness by #. Find the first step length.",
   "Збережіть навантаження й початкову точку. Змініть другу жорсткість на #. Знайдіть довжину першого кроку."
  ],
  [
   "Divide 2 by the sum of the two stiffnesses.",
   "Поділіть 2 на суму обох жорсткостей."
  ]
 ],
 [
  [
   "An expensive wind-tunnel test",
   "Дорогий експеримент в аеродинамічній трубі"
  ],
  [
   "A strictly unimodal drag curve on [0, 10] is sampled at 3.82 and 6.18. The first drag is smaller. Which interval can safely be kept when minimizing?",
   "Строго унімодальну криву опору на [0, 10] виміряли при 3,82 та 6,18. Перше значення менше. Який інтервал можна безпечно залишити для мінімізації?"
  ],
  [
   "[0, 6.18]",
   "Від 0 до 6,18",
   "A minimizer farther right would force a decrease between the probes.",
   "За мінімуму правіше значення між пробами мали б спадати."
  ],
  [
   "[3.82, 10]",
   "Від 3,82 до 10",
   "The minimum could still lie left of the first probe.",
   "Мінімум може бути ліворуч від першої проби."
  ],
  [
   "[0, 3.82]",
   "Від 0 до 3,82",
   "This discards possible minima between the two probes.",
   "Так можна втратити мінімум між двома пробами."
  ],
  [
   "If the minimizer were right of both points, the curve would decrease from the first to the second.",
   "Якби мінімум був правіше обох точок, крива спадала б від першої до другої."
  ],
  [
   "The observed order rules this out. Discard the portion beyond 6.18.",
   "Спостережуваний порядок виключає цей випадок. Відкиньте частину правіше 6,18."
  ],
  [
   "For exact golden-section nodes the old first sample becomes the right interior sample of the shorter interval.",
   "За точних вузлів золотого перерізу стара перша проба стає правою внутрішньою пробою коротшого інтервалу."
  ],
  "L_k=L_0\\left(\\frac{\\sqrt{5}-1}{2}\\right)^k",
  [
   "Using the exact golden ratio fraction, find the remaining length after # reductions from length 10.",
   "Використовуючи точну частку золотого перерізу, знайдіть довжину після # скорочень із початкової довжини 10."
  ],
  [
   "Multiply 10 by the retained fraction raised to the number of reductions.",
   "Помножте 10 на частку збереженого інтервалу у степені кількості скорочень."
  ]
 ],
 [
  [
   "Tuning an optimizer",
   "Налаштування оптимізатора"
  ],
  [
   "A quadratic loss has Hessian eigenvalues 2 and 10. Which constant step minimizes the worst contraction magnitude across those two modes?",
   "Гессіан квадратичної функції втрат має власні значення 2 та 10. Який сталий крок мінімізує найбільший модуль множника стиску для цих двох мод?"
  ],
  [
   "1/6",
   "1/6",
   "The two multipliers have opposite signs and equal magnitude.",
   "Множники мають протилежні знаки й однакові модулі."
  ],
  [
   "1/10",
   "1/10",
   "This cancels the fast mode but leaves a multiplier of 0.8 on the slow one.",
   "Швидка мода зануляється, а повільна зберігає множник 0,8."
  ],
  [
   "1/5",
   "1/5",
   "The steepest mode has multiplier −1 and fails to decay.",
   "У найкрутішому напрямі множник −1 не дає згасання."
  ],
  [
   "Each mode of the error is multiplied by 1 − ηλ.",
   "Кожна мода похибки множиться на 1 − ηλ."
  ],
  [
   "Balance the extreme multipliers by solving 1 − 2η = −(1 − 10η).",
   "Зрівняйте модулі крайніх множників, розв’язавши 1 − 2η = −(1 − 10η)."
  ],
  [
   "This gives η = 1/6 and the common magnitude 2/3. A step in either direction worsens one of the modes.",
   "Отримуємо η = 1/6 та спільний модуль 2/3. Зміна кроку в будь-який бік погіршить одну з мод."
  ],
  "\\eta_\\ast=\\frac{2}{\\lambda_{\\min}+\\lambda_{\\max}}",
  [
   "Keep the smaller eigenvalue 2 and set the larger one to #. Compute the optimal step.",
   "Залиште менше власне значення 2, а більше змініть на #. Обчисліть оптимальний крок."
  ],
  [
   "Divide two by the sum of the extreme eigenvalues.",
   "Поділіть два на суму крайніх власних значень."
  ]
 ],
 [
  [
   "Simulation time for a risk estimate",
   "Час моделювання для оцінки ризику"
  ],
  [
   "Independent simulations give a standard error of 0.03 after 4,000 runs. Assuming unchanged variance, how many runs in total target a standard error of 0.01?",
   "Після 4 000 незалежних симуляцій стандартна похибка становить 0,03. За незмінної дисперсії скільки всього запусків потрібно для цільової стандартної похибки 0,01?"
  ],
  [
   "36 000",
   "36 000",
   "Reducing standard error threefold requires nine times the sample size.",
   "Зменшення стандартної похибки втричі потребує вдев’ятеро більшої вибірки."
  ],
  [
   "12 000",
   "12 000",
   "Tripling the sample size reduces standard error only by √3.",
   "Потроєння вибірки зменшує стандартну похибку лише у √3 раза."
  ],
  [
   "32 000",
   "32 000",
   "That counts the additional runs only.",
   "Це кількість лише додаткових запусків."
  ],
  [
   "The estimated standard error scales as the reciprocal square root of the sample size.",
   "Оцінка стандартної похибки обернено пропорційна кореню з обсягу вибірки."
  ],
  [
   "The desired reduction factor is 0.03/0.01 = 3. Square it to get the cost factor 9.",
   "Бажаний коефіцієнт зменшення 0,03/0,01 = 3. Піднесіть його до квадрата та отримайте множник витрат 9."
  ],
  [
   "Multiply 4,000 by 9. This is a planning estimate. Recheck the sample variance after the run.",
   "Помножте 4 000 на 9. Це планова оцінка. Після запуску ще раз перевірте вибіркову дисперсію."
  ],
  "N_2=N_1\\left(\\frac{s_1}{s_2}\\right)^2",
  [
   "Starting with 4,000 independent runs, how many total runs reduce standard error by a factor of #?",
   "Починаємо з 4 000 незалежних запусків. Скільки потрібно всього, щоб зменшити стандартну похибку в # рази?"
  ],
  [
   "Multiply 4,000 by the square of the reduction factor.",
   "Помножте 4 000 на квадрат коефіцієнта зменшення."
  ]
 ]
];

glyphsNM.cases='M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 12v4';
const variations=[
 [[52,54,57],n=>2**(n-52)], [[3,6,9],n=>2*n], [[1.8,2.5,3.2],n=>2-n], [[4,6,8],n=>8/(2**n)], [[.25,.125,.75],n=>.2+1.5*n], [[3,5,9],n=>2+12/(n+3)],
 [[.8,-1.2,.25],n=>-n/2], [[8,12,20],n=>80+4*n], [[.2,.5,.75],n=>.02*n/(1-n)], [[2,3,5],n=>(2/3)**n], [[-6,3,10],n=>-n/2], [[4,10,13],n=>8*(n-1)/3],
 [[4,6,8],n=>(-2+6*n+30)/8], [[1,3,5],n=>-3*n], [[4,6,8],n=>(3+2*n)/5], [[.05,.2,.025],n=>.01/n], [[5,6,11],n=>(4+4*n)/3], [[1,3,6],n=>4+2*n],
 [[2,5,8],n=>1/n], [[.15,.6,1.2],n=>n/15], [[.1,.3,.5],n=>100*n*n], [[3,9,12],n=>(n+9)/3], [[25,60,90],n=>.8*n], [[2,3,4],n=>n*n],
 [[10,15,2.5],n=>.8*n], [[4,2,1],n=>Math.sqrt(9+n*n)], [[3,8,10],n=>2/(2+n)], [[2,3,5],n=>10*((Math.sqrt(5)-1)/2)**n], [[6,8,18],n=>2/(2+n)], [[2,3,4],n=>4000*n*n]
];
let localField;
function fieldState(i){
 if(!localField)localField=read('field11',{});
 return localField[i]||(localField[i]={pick:-1,variant:0,passed:[],chosen:false})
}
const fieldDone=i=>fieldState(i).chosen&&fieldState(i).passed.length>0;
const fieldCount=()=>fieldCases.filter((_,j)=>fieldDone(j)).length;
const caseLink=i=>'#cases/'+(i+1);
function nextCase(from=-1){
 for(let step=1;step<=30;step++){
  const i=(from+step)%30;
  if(!fieldDone(i))return i===from?(from+1)%30:i
 }
 return (from+1)%30
}
function fieldNum(n){return String(+n.toPrecision(9)).replace('.',L('.',',')).replace('-','−')}
function variantData(i,j){
 const [values,computeValue]=variations[i],n=values[j],value=computeValue(n);
 const question=prose(esc(fieldCases[i][9][lang])).replace('2^#','2<sup>#</sup>').replace('#',fieldNum(n));
 return {question,value}
}
function fieldAttempt(i,action,n){
 const s=fieldState(i);
 let pass=false;
 if(action==='pick'){s.pick=n;if(n===0)s.chosen=true;pass=n===0}
 else if(action==='variant'){s.variant=n}
 else if(action==='test'){
  const exact=variantData(i,s.variant).value,v=answerValue(n);
  pass=Number.isFinite(v)&&Math.abs(v-exact)<=Math.max(1e-10,Math.abs(exact)*.0005);
  if(pass&&!s.passed.includes(s.variant))s.passed.push(s.variant)
 }
 save('field11',localField);
 return pass
}
function fieldBadge(i){
 const s=fieldState(i);return (fieldDone(i)?'✓ '+L('Case solved','Кейс розв’язано'):s.chosen?L('Check a calculation','Перевірте розрахунок'):L('Choose an answer','Виберіть відповідь'))+' · '+L('Calculations ','Розрахунки ')+s.passed.length+'/3'
}
function fieldFeedback(i){
 const s=fieldState(i),pick=s.pick;
 if(pick<0)return '';
 return `<div class="explain11 ${pick===0?'yes11':'retry11'}"><strong>${pick===0?L('Correct.','Правильно.'):L('Try again.','Спробуйте ще раз.')}</strong> ${prose(esc(fieldCases[i][pick+2][lang+2]))}</div>`
}
function fieldResult(i,ok){
 const s=fieldState(i),answer=fieldNum(variantData(i,s.variant).value);
 return `<div class="explain11 ${ok?'yes11':'retry11'}">${ok?('✓ '+L('Correct','Правильно')+' · '+answer+'. '+(s.passed.length===3?L('All three calculations are correct.','Усі три розрахунки правильні.'):L('Try another set of data.','Спробуйте інші дані.'))):L('Check your calculation and units. You can use the hint below.','Перевірте обчислення й одиниці вимірювання. Нижче є підказка.')}</div>`
}
function fieldCalc(i){
 const s=fieldState(i),v=s.variant,d=variantData(i,v),ok=s.passed.includes(v);
 return `<div class="calc-title11"><strong>${L('Recalculate with new data','Розрахунок з іншими даними')}</strong>
 <div role="group" aria-label="${L('Data set','Набір даних')}">${[0,1,2].map(j=>`<button type="button" data-set11="${j}" aria-pressed="${v===j}" aria-label="${L('Set ','Варіант ')+(j+1)+(s.passed.includes(j)?L(', solved',', розв’язано'):'')}">${s.passed.includes(j)?'✓ ':''}${j+1}</button>`).join('')}</div></div>
 <div class="caseprompt" id="recalc11">${d.question}</div>
 <form data-recalc><input name="numeric" type="text" aria-labelledby="recalc11" aria-describedby="format11" autocomplete="off" placeholder="${L('Number or fraction','Число або дріб')}" required maxlength="55"><button class="primary">${L('Check','Перевірити')} ${arrowRight}</button></form>
 <small id="format11">${L('Enter a number, e.g. 0.25 or 1/4. Relative tolerance is 0.05%.','Введіть число, наприклад 0,25 або 1/4. Відносний допуск становить 0,05%.')}</small>
 <div data-verdict role="status">${ok?fieldResult(i,true):''}</div>
 <details class="hint11"><summary>${L('Hint','Підказка')} ${icon('plus')}</summary><div>${prose(esc(fieldCases[i][10][lang]))}</div>
 <details><summary>${L('Show answer','Показати відповідь')} ${icon('plus')}</summary><strong>${fieldNum(d.value)}</strong></details></details>`
}
function fieldPanel(i,paper=false,standalone=false){
 const c=fieldCases[i],txt=k=>prose(esc(c[k][lang]));
 const steps=c.slice(5,8).map(a=>prose(esc(a[lang])));
 if(paper){
  const q=variantData(i,0);
  return `<div class="field-print"><h3>${L('Case study','Практикум')} · ${esc(c[0][lang])}</h3><p>${txt(1)}</p>${mathBlock(c[8])}<ol>${steps.map(a=>`<li>${a}</li>`).join('')}</ol><p><strong>${txt(2)}.</strong> ${prose(esc(c[2][lang+2]))}</p><p>${q.question} ${txt(10)} <strong>${fieldNum(q.value)}</strong></p><p>${prose(esc(parameterLabs[i][3][lang]))}</p></div>`
 }
 const s=fieldState(i),order=[[1,0,2],[0,2,1],[2,1,0],[2,0,1],[1,2,0],[0,1,2]][[0,1,2,4,3,5,2,1,4,0,5,3,4,2,0,5,3,1,3,1,0,2,5,4,1,2,5,3,4,0][i]];
 const heading=standalone?'h1':'h2',at=read('case12.'+i,0);
 const names=[L('Question','Умова'),L('Calculation','Розрахунок'),L('Model','Модель')];
 return `<div id="casework" class="field11" data-field="${i}">
 <div class="field-kicker"><span>${nmGlyph('cases')} ${L('Case study','Кейс')} ${pad(i+1)}</span><a href="${standalone?unitLink12(i,"theory"):caseLink(i)}">${standalone?L('Read lesson','До уроку'):L('Open in practice','Відкрити практикум')} ${nmGlyph('diag')}</a></div>
 <${heading} class="field-title">${esc(c[0][lang])}</${heading}>
 ${subNav12('case12',names,at,L('Case sections','Розділи кейсу'))}
 <div data-view12="case12" ${at!==0?'hidden':''}><div class="caseprompt" id="scenario11">${txt(1)}</div>
 <div class="picks11" role="group" aria-labelledby="scenario11">${order.map((k,j)=>`<button type="button" data-pick="${k}" aria-pressed="${s.pick===k}"><b>${'ABC'[j]}</b><span>${txt(k+2)}</span></button>`).join('')}</div>
 <div data-explain role="status">${fieldFeedback(i)}</div>
 <details class="method11"><summary>${nmGlyph('steps')} ${L('Step-by-step solution','Розв’язання крок за кроком')} ${nmGlyph('angle')}</summary>
 ${mathBlock(c[8])}<div role="list" class="steps11">${steps.map((a,j)=>`<div role="listitem"><b>${j+1}</b><span>${a}</span></div>`).join('')}</div></details>
 <button type="button" class="switchCalc12" data-calc12>${names[1]} ${arrowRight}</button></div>
 <div data-view12="case12" ${at!==1?'hidden':''}><details class="hint11 reminder12"><summary>${L('Original question','Початкова умова')} ${icon('plus')}</summary><div>${txt(1)}</div></details><div data-work>${fieldCalc(i)}</div></div>
 <div data-view12="case12" ${at!==2?'hidden':''}>${model11(i)}</div><div class="field-foot"><span data-badge role="status">${fieldBadge(i)}</span><a href="${linkLesson(i,'lab')}">${nmGlyph('lab')}${L('Laboratory','Лабораторія')}</a></div></div>`
}
function caseMeter(i){
 return `<div class="case-line11"><b>${L('Case studies','Практикум')}</b><span>${fieldCount()} / 30</span></div>
 <div class="case-dots11">${fieldCases.map((x,j)=>`<a class="${fieldDone(j)?'ok11':''}" ${i===j?'aria-current="page"':''} href="${caseLink(j)}" aria-label="${pad(j+1)} ${esc(x[0][lang])}" title="${pad(j+1)} · ${esc(x[0][lang])}"></a>`).join('')}</div>`
}
function casePage(i){
 return `<div class="wrap study lesson-room field-page">
 <div class="case-top11"><div data-meter11>${caseMeter(i)}</div>
 <div class="case-switch11"><a href="${caseLink((i+29)%30)}" aria-label="${L('Previous case','Попередній кейс')}">${nmGlyph('angle')}</a>
 <select aria-label="${L('Select a case','Виберіть кейс')}" data-switch11>${modules.map((m,u)=>`<optgroup label="${pad(u+1)} · ${esc(m[lang])}">${[0,1,2].map(k=>{const j=u*3+k;return `<option value="${j}" ${i===j?'selected':''}>${pad(j+1)} · ${esc(titles[j][lang])}</option>`}).join('')}</optgroup>`).join('')}</select>
 <a href="${caseLink((i+1)%30)}" aria-label="${L('Next case','Наступний кейс')}">${nmGlyph('angle')}</a></div>
 <div class="rule11">${L('Choose the right answer and solve at least one calculation to finish each case.','Щоб завершити кейс, виберіть правильну відповідь і виконайте хоча б один розрахунок.')}</div></div>
 ${fieldPanel(i,false,true)}
 <div class="bottom11"><a href="${linkLesson(i)}/algorithm">${nmGlyph('steps')}${L('Review algorithm','Пригадати алгоритм')}</a><a class="primary" data-next11 href="${caseLink(nextCase(i))}">${L('Next case','Наступний кейс')} ${arrowRight}</a></div></div>`
}
function wireField(i){
 document.querySelectorAll('[data-switch11]').forEach(el=>el.onchange=()=>location.hash=caseLink(+el.value));
 document.querySelectorAll('[data-field]').forEach(el=>{
  const find=q=>el.querySelector(q);wireModel11(el,i);
  function bindDraft(){
   const input=find('[data-recalc] input');if(!input)return;
   const key='case25.'+i+'.'+fieldState(i).variant;input.dataset.draft25=key;
   input.value=read(key,'');input.oninput=()=>save(key,input.value)
  }
  bindDraft();
  function sync(){
   find('[data-badge]').textContent=fieldBadge(i);
   document.querySelectorAll('[data-meter11]').forEach(a=>a.innerHTML=caseMeter(i));
   document.querySelectorAll('[data-next11]').forEach(a=>a.href=caseLink(nextCase(i)))
  }
  el.onclick=e=>{
   if(e.target.closest('[data-calc12]')){
     const b=find('[data-tab12="1"]');b.click();b.focus({preventScroll:true});return
   }
   const pick=e.target.closest('[data-pick]'),variant=e.target.closest('[data-set11]');
   if(pick){
    fieldAttempt(i,'pick',+pick.dataset.pick);
    el.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',b===pick));
    find('[data-explain]').innerHTML=fieldFeedback(i);sync()
   }
   if(variant){
    fieldAttempt(i,'variant',+variant.dataset.set11);
    find('[data-work]').innerHTML=fieldCalc(i);bindDraft();
    find('[data-set11][aria-pressed="true"]').focus()
   }
  };
  el.onsubmit=e=>{
   e.preventDefault();
   const pass=fieldAttempt(i,'test',e.target.elements.numeric.value);
   find('[data-verdict]').innerHTML=fieldResult(i,pass);
   if(pass){
    const chosen=find('[data-set11][aria-pressed="true"]'),v=fieldState(i).variant+1;
    chosen.textContent='✓ '+v;chosen.setAttribute('aria-label',L('Set ','Варіант ')+v+L(', solved',', розв’язано'))
   }
   sync()
  }
 })
}


const parameterLabs=[[[52, 59, 1, 54, 1], ["Exponent e", "Показник e"], ["Spacing", "Крок"], ["Each increase of one in the exponent doubles the spacing. How many unit counts fit between two stored numbers at e = 56?", "Кожне збільшення показника на одиницю подвоює крок. Скільки одиничних приростів уміщується між сусідніми числами за e = 56?"]], [[0, 12, 0.25, 4], ["One error limit (μm)", "Межа однієї похибки (мкм)"], ["Worst error (μm)", "Найбільша похибка (мкм)"], ["If the errors have the same sign and size they cancel. This line describes opposite errors of equal magnitude.", "Якщо похибки однакові за знаком і величиною, вони взаємно компенсуються. Пряма описує протилежні за знаком похибки однакового модуля."]], [[1.05, 3.6, 0.05, 2.8], ["Parameter r", "Параметр r"], ["Multiplier", "Множник"], ["Beyond r = 2 the perturbation changes sign. Beyond r = 3 its magnitude grows locally. Look for both thresholds.", "За r > 2 збурення змінює знак. За r > 3 його модуль локально зростає. Знайдіть обидва пороги."]], [[0, 10, 1, 5, 1], ["Halvings", "Поділи навпіл"], ["Radius (mm)", "Радіус (мм)"], ["Tightening the tolerance by a factor of ten costs at most four extra bisections, since 2⁴ = 16.", "Якщо зменшити допуск удесятеро, вистачить щонайбільше чотирьох додаткових поділів, бо 2⁴ = 16."]], [[0, 1, 0.01, 0.5], ["Damping α", "Коефіцієнт α"], ["Trial height", "Пробна висота"], ["At α = 0.4 the trial hits the root exactly. Past 8/15 it leaves the tank. An admissible step still needs a residual check.", "За α = 0,4 ми точно потрапляємо в корінь. Після 8/15 виходимо за межі резервуара. Для допустимого кроку ще треба перевірити нев’язку."]], [[0, 12, 0.1, 1], ["Second voltage (V)", "Друга напруга (В)"], ["Crossing time (s)", "Час переходу (с)"], ["A higher second reading tilts the secant upward. The crossing moves toward the first sample at 2 s.", "Більше друге значення збільшує нахил січної. Точка перетину зміщується до першого вимірювання на 2 с."]], [[-2, 2, 0.05, 0.8], ["Entry", "Елемент"], ["Multiplier", "Множник"], ["The chosen pivot bounds the magnitude of every multiplier by one. Move through zero to see why the sign matters in the row update.", "Вибраний головний елемент обмежує модуль кожного множника одиницею. Перейдіть через нуль і простежте зміну знака в перетворенні рядка."]], [[1, 24, 1, 5, 1], ["Loads", "Навантаження"], ["Total time (ms)", "Час (мс)"], ["At 20 loads the triangular solves together cost as much as the factorization. Beyond that point they dominate.", "Для 20 навантажень сумарний час трикутних розв’язань дорівнює часу факторизації. Далі саме вони займають більшість часу."]], [[0, 0.95, 0.01, 0.8], ["Contraction q", "Коефіцієнт q"], ["Error bound (°C)", "Межа похибки (°C)"], ["For the same last change, moving from q = 0.8 to 0.9 more than doubles the bound. Near one, a small change is weak evidence of accuracy.", "За тієї самої останньої зміни перехід від q = 0,8 до 0,9 більш ніж подвоює межу. Поблизу одиниці мала зміна замало говорить про точність."]], [[0, 12, 1, 4, 1], ["Products", "Множення"], ["Component ratio", "Відношення модулів"], ["The ratio decreases geometrically even while the dominant component flips sign. A signed difference between vectors can be misleading.", "Відношення спадає геометрично, хоча головна компонента змінює знак. Різниця векторів без урахування знака може ввести в оману."]], [[-10, 10, 0.5, 4], ["First residual", "Перша нев’язка"], ["Correction s₁", "Поправка s₁"], ["A diagonal Jacobian decouples the corrections. Changing the first residual leaves the second correction equal to one.", "Діагональний якобіан розділяє поправки. Після зміни першої нев’язки друга поправка й далі дорівнює одиниці."]], [[1, 16, 0.25, 7], ["Parameter ρ", "Параметр ρ"], ["Squared position x²", "Квадрат координати x²"], ["At ρ = 1 the two branches meet at zero. Above one, take both signs of the square root to recover the two positions.", "За ρ = 1 обидві гілки зустрічаються в нулі. Вище одиниці візьміть обидва знаки квадратного кореня, щоб відновити дві координати."]], [[0, 10, 0.25, 5], ["Middle altitude (m)", "Середня висота (м)"], ["Prediction (m)", "Прогноз (м)"], ["A one-metre change in the middle reading moves the prediction by 0.75 m. That slope is exactly the middle Lagrange weight.", "Зміна середнього показу на один метр зсуває прогноз на 0,75 м. Цей нахил дорівнює середній вазі Лагранжа."]], [[-5, 5, 0.25, 2], ["Middle height", "Висота в центрі"], ["Second derivative", "Друга похідна"], ["Moving the central knot above the endpoints bends the curve downward. At height zero the whole natural spline is flat.", "Якщо середній вузол вищий за кінці, крива вигинається донизу. За нульової висоти весь натуральний сплайн стає горизонтальним."]], [[0, 10, 0.25, 5], ["Second reading", "Другий показ"], ["Gain", "Коефіцієнт підсилення"], ["The second observation has twice the effect of the first on the fitted gain. Their input values are 2 and 1.", "Другий показ удвічі сильніше впливає на оцінку коефіцієнта, бо відповідні вхідні значення дорівнюють 2 та 1."]], [[0.01, 0.4, 0.005, 0.1], ["Half-spacing h (s)", "Півкрок h (с)"], ["Noise limit (m/s)", "Межа шуму (м/с)"], ["Doubling h halves the noise bound. For a smooth trajectory the leading truncation error typically grows fourfold, so both errors matter.", "Подвоєння h удвічі зменшує межу шуму. Для гладкої траєкторії головний член похибки усічення зазвичай зростає вчетверо. Враховуйте обидві похибки."]], [[0, 12, 0.25, 8], ["Middle power (kW)", "Потужність у центрі (кВт)"], ["Energy (kWh)", "Енергія (кВт·год)"], ["An extra 1 kW at the middle sample increases the estimate by 4/3 kWh, four times the change from one endpoint.", "Додатковий 1 кВт у центрі збільшує оцінку на 4/3 кВт·год. Це вчетверо більше за вплив такого приросту на одному кінці."]], [[-4, 6, 0.25, 0], ["Constant shift", "Зсув на сталу"], ["Integral", "Інтеграл"], ["At a shift of −2 the signed areas cancel. The quadrature weights must add to the interval length to reproduce this slope.", "За зсуву −2 площі з різними знаками компенсуються. Щоб відтворити цей нахил, сума ваг квадратури має дорівнювати довжині відрізка."]], [[1, 12, 0.25, 4], ["Decay rate λ", "Швидкість згасання λ"], ["Largest h for y ≥ 0", "Граничний крок для y ≥ 0"], ["The stability limit is twice this threshold. Between the thresholds the amplitude decreases but the sign alternates.", "Межа стійкості вдвічі більша за цей поріг. Між порогами амплітуда спадає, але знак чергується."]], [[0, 1.5, 0.01, 0.3], ["Difference magnitude", "Модуль різниці"], ["Estimated error", "Оцінка похибки"], ["The estimate assumes fourth-order behavior. On a third grid, another halving should reduce the successive difference by about sixteen.", "Оцінка спирається на четвертий порядок. На третій сітці ще одне ділення кроку навпіл має зменшити різницю сусідніх наближень приблизно в 16 разів."]], [[0, 1, 0.01, 0.2], ["Step h", "Крок h"], ["Energy growth (%)", "Приріст енергії (%)"], ["Doubling h quadruples the relative gain in one step. Over many steps the energy multipliers compound.", "Подвоєння h учетверо збільшує відносний приріст за один крок. За багато кроків множники енергії перемножуються."]], [[-12, 15, 0.5, 6], ["Target B", "Ціль B"], ["Initial slope", "Початковий нахил"], ["When B = −9, acceleration alone reaches the endpoint. Moving the target up by three adds one to the initial slope.", "Для B = −9 самого прискорення досить, щоб досягти кінцевої точки. Підвищення цілі на три додає одиницю до початкового нахилу."]], [[0, 120, 1, 100], ["Horizontal boundary (°C)", "Бічні межі (°C)"], ["Center (°C)", "Центр (°C)"], ["The horizontal pair carries four fifths of the weight. On a square grid it would carry only half.", "На горизонтальну пару припадає чотири п’ятих ваги. На квадратній сітці їй належала б лише половина."]], [[1, 8, 1, 2, 1], ["Spatial refinement", "Згущення сітки"], ["Time-step count ratio", "Відношення кількості кроків"], ["In one space dimension a fourfold refinement also gives about four times as many cells. Combined with the time cost, this means roughly 64 times the work.", "В одному вимірі чотириразове згущення дає також приблизно вчетверо більше комірок. Разом із витратами часу це приблизно в 64 рази більше роботи."]], [[0, 20, 0.25, 5], ["First coordinate", "Перша координата"], ["Perpendicular length", "Довжина перпендикуляра"], ["Scaling the data scales both components. For a positive input their perpendicular-to-parallel length ratio stays at 4/3.", "Масштабування даних змінює обидві компоненти пропорційно. За додатного входу відношення довжин перпендикулярної компоненти до паралельної дорівнює 4/3."]], [[0, 8, 0.1, 2], ["Omitted value", "Відкинуте значення"], ["Frobenius error", "Похибка Фробеніуса"], ["Even if the adjustable value vanishes, the other omitted singular value leaves a residual norm of three.", "Навіть коли змінне значення дорівнює нулю, друге відкинуте сингулярне значення залишає норму нев’язки рівною трьом."]], [[1, 14, 0.25, 6], ["Second stiffness", "Друга жорсткість"], ["First step length", "Довжина першого кроку"], ["When both stiffnesses are two, the first step solves both equations exactly. Otherwise the residual is perpendicular to the first direction.", "За обох жорсткостей, рівних двом, перший крок точно розв’язує обидва рівняння. В інших випадках нев’язка перпендикулярна до першого напряму."]], [[0, 12, 1, 3, 1], ["Reductions", "Скорочення"], ["Remaining length", "Довжина інтервалу"], ["Five reductions leave less than one tenth of the initial length. Each step reuses one previous function value.", "Після п’яти скорочень залишається менш як десята частина початкової довжини. Кожен крок повторно використовує одне попереднє значення функції."]], [[2, 20, 0.25, 10], ["Largest eigenvalue", "Найбільше власне значення"], ["Optimal step", "Оптимальний крок"], ["When the two eigenvalues coincide, a single step reaches the minimizer of this quadratic. A wider spectrum slows convergence.", "За однакових власних значень один крок приводить у мінімум цієї квадратичної функції. Ширший спектр сповільнює збіжність."]], [[1, 8, 1, 3, 1], ["Precision factor", "Виграш у точності"], ["Total runs", "Усього запусків"], ["Doubling precision requires four times the runs. A tenfold improvement would need 400,000 runs at the same variance.", "Подвоєння точності потребує вчетверо більше запусків. Десятиразове підвищення потребувало б 400 000 запусків за тієї самої дисперсії."]]];

function model11(i){
 const [[start,end,step,initial,discrete],arg,quantity,insight]=parameterLabs[i];
 const n=fieldState(i).model??initial;
 return `<div class="fx11">
 <div class="experiment11">
 <div class="fx-read"><label for="range11">${esc(arg[lang])}<strong data-n11>${fieldNum(n)}</strong></label>
 <div>${esc(quantity[lang])}<output for="range11" data-y11>${fieldNum(variations[i][1](n))}</output></div></div>
 <div data-graph11>${curve11(i,n)}</div>
 <input aria-label="${esc(arg[lang])}" id="range11" type="range" min="${start}" max="${end}" step="${step}" value="${n}">
 <div class="fx-ends"><span>${fieldNum(start)}</span><button data-initial11 type="button">${icon('rotate')} ${L('Reset','Скинути')}</button><span>${fieldNum(end)}</span></div>
 <div class="fx-note">${prose(esc(insight[lang]))}</div></div></div>`
}
function curve11(i,n){
 const [[a,b,h,initial,discrete],arg,quantity]=parameterLabs[i],fn=variations[i][1];
 const l=Math.min(0,fn(a),fn(b)),u=Math.max(0,fn(a),fn(b));
 const X=x=>+(12+(x-a)*456/(b-a)).toFixed(3),Y=y=>+(154-140*(y-l)/(u-l)).toFixed(3);
 const count=discrete?(b-a)/h:180;
 const sequence=Array.from({length:count+1},(_,k)=>{let x=a+(b-a)*k/count;return [X(x),Y(fn(x))]});
 const xy=sequence.map(p=>p.join(' ')).join('L');
 const x=X(n),y=Y(fn(n)),zero=Y(0);
 const line=discrete?sequence.map(([x,y])=>`<path d="M${x} ${zero}V${y}" stroke="currentColor" opacity=".44" stroke-width="4"/><circle cx="${x}" cy="${y}" r="4" fill="currentColor"/>`).join(''):`<path d="M12 ${zero}L${xy}L468 ${zero}Z" fill="currentColor" opacity=".09"/><path d="M${xy}" stroke="currentColor" stroke-linecap="round" stroke-width="3.2" fill="none"/>`;
 return `<span class="scale11">${L('Vertical scale','Вертикальна шкала')} ${fieldNum(l)} … ${fieldNum(u)}</span><svg viewBox="0 0 480 168" role="img" aria-label="${esc(arg[lang])} ${fieldNum(n)}. ${esc(quantity[lang])} ${fieldNum(fn(n))}"><path d="M12 14H468M12 49H468M12 84H468M12 119H468M12 154H468M12 14V154M126 14V154M240 14V154M354 14V154M468 14V154" stroke="currentColor" opacity=".16" fill="none"/>
 <path d="M12 ${zero}H468" stroke="currentColor" opacity=".7" stroke-width="1.6"/>
 ${line}<path d="M${x} 156V${y}H12" stroke="currentColor" stroke-width="1.9" fill="none" stroke-dasharray="4 4"/><circle cx="${x}" cy="${y}" r="9" stroke="white" stroke-width="3" fill="#ec6415"/></svg>`
}
function wireModel11(el,i){
 const slider=el.querySelector('#range11');
 if(!slider)return;
 const update=()=>{
  const n=+slider.value;
  fieldState(i).model=n;
  el.querySelector('[data-y11]').textContent=fieldNum(variations[i][1](n));
  el.querySelector('[data-n11]').textContent=fieldNum(n);
  el.querySelector('[data-graph11]').innerHTML=curve11(i,n)
 };
 slider.oninput=update;
 slider.onchange=()=>save('field11',localField);
 el.querySelector('[data-initial11]').onclick=()=>{slider.value=parameterLabs[i][0][3];update();slider.onchange()}
}


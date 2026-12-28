# Чисельні методи · Numerical Methods

[Відкрити курс · Open the course](https://victoriaportnaya.github.io/numerical-methods/)

Інтерактивний курс українською та англійською. У кожному з 30 уроків є теорія, доведення, приклади, вправи та експерименти. Щоб відкрити першу главу, виберіть [Підручник](https://victoriaportnaya.github.io/numerical-methods/#lesson/1/theory/1). Прогрес і зміни коду зберігаються у вашому браузері.

An interactive course in Ukrainian and English. Choose English in the header to switch languages. Each of the 30 lessons includes theory, proofs, worked examples, exercises and experiments. Open the [first chapter](https://victoriaportnaya.github.io/numerical-methods/#lesson/1/theory/1) or browse the [study plan](https://victoriaportnaya.github.io/numerical-methods/#syllabus). Progress and code edits are saved locally in your browser.

The site uses static HTML, CSS and JavaScript. Open index.html with the supplied assets or serve this directory with a static file server. JavaScript examples run inside the browser. MATLAB examples can be copied into MATLAB.

Inter and STIX fonts are bundled with their license files.

### Python
The Python tab uses [Pyodide 0.27.7](https://github.com/pyodide/pyodide/tree/0.27.7) with CPython's standard library. The unmodified assets in runtime/ come from the pyodide npm distribution. See runtime/LICENSE-pyodide.txt and runtime/LICENSE-python.txt. Serve through HTTP(S) for browser fetch and WebAssembly. Code runs locally in a disposable worker inside a sandboxed frame. The first Python run fetches the runtime from this site. There is no package installer.

The geometric derivations use [KaTeX 0.16.22](https://github.com/KaTeX/KaTeX/tree/v0.16.22) and its bundled WOFF2 fonts, distributed under tex/LICENSE.txt. Theory links retain explicit experimental parameters in the URL. Practice progress is stored in localStorage on the current device.

### Майстерня · Workshop

[Майстерня](https://victoriaportnaya.github.io/numerical-methods/#lesson/1/studio/film) відкривається в кожному уроці. Виберіть крок доведення, перетягніть точку, дослідіть граничний випадок та перевірте себе. Для озвучення потрібен голос вибраної мови в браузері. Текст доступний і без озвучення.

Use `#lesson/1/studio/film` through `#lesson/30/studio/film`. Replace `film` with a path below.

| Path | Activity |
| --- | --- |
| `compare` | Adjust parameters, test difficult cases, toggle curves and rescale the graph |
| `order` | Measure convergence of ODE solvers, differences or quadrature |
| `space` | Rotate the Lorenz system, loss surface or phase portrait |
| `deep`, `notes` | Study a derivation, proof or limitation and download illustrated PDF notes |
| `book`, `project` | Edit Python cells, export Jupyter notebooks or explore eight projects |
| `plan`, `plan/errors`, `plan/history` | Choose a daily goal, review numerical mistakes and resume saved tests |
| `drill`, `drill/4` | Try an unseen problem or reopen the variant with parameter n = 4. Each lesson has eight variants, with two intermediate calculations and a final answer |
| `cards`, `test`, `map` | Review due cards, take practice exams or trace prerequisites |

The voice track uses browser speech synthesis. PDF pages contain images rendered in the browser. The answer checker and review schedule are local study aids. Oral practice uses self-assessment.

Scientific notebooks load NumPy 2.0.2, SciPy 1.14.1 and OpenBLAS 0.3.26 from the bundled Pyodide 0.27.7 distribution. The browser verifies the files against the checksums in `runtime/pyodide-lock.json`. See the licenses in the wheels and `runtime/LICENSE-openblas.txt`. Use HTTPS or localhost. Runs start with fresh state and execute through the selected cell. Exported notebooks use NumPy, SciPy and Matplotlib. Project data are synthetic.

Run `node tests/workshop.cjs` and `node tests/notebooks.cjs` from the repository root. The latter executes all eight projects and checks 240 numerical answers against independent NumPy and SciPy calculations.

### Мій план · My study plan

[Мій план](https://victoriaportnaya.github.io/numerical-methods/#lesson/1/studio/plan) пропонує денну ціль на 1, 3 або 5 завдань. У розділі «Помилки» виберіть можливу причину, перегляньте обчислення і повторіть той самий варіант. Після правильного розв’язання запис переходить в історію. Тренажер має покроковий і самостійний режими.

The study plan prioritizes unfinished exams, prerequisite errors, paused drills and scheduled reviews. Each distinct solved exercise or rated card counts once per local day. A completed exam counts as one activity. Blank responses are listed separately from incorrect answers. Error categories suggest what to check based on the numerical answer.

Drafts, exercise results, review dates and the last 20 exam reports are saved in this browser's local storage only. They do not sync across devices. Clearing site data also clears progress. A report link works only where the attempt is stored.

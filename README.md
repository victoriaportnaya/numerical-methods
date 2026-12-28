# Чисельні методи · Numerical Methods

[Відкрити курс · Open the course](https://victoriaportnaya.github.io/numerical-methods/)

Інтерактивний курс українською та англійською. У кожному з 30 уроків є теорія, доведення, приклади, вправи та експерименти. Щоб відкрити першу главу, виберіть [Підручник](https://victoriaportnaya.github.io/numerical-methods/#lesson/1/theory/1). Прогрес і зміни коду зберігаються у вашому браузері.

An interactive course in Ukrainian and English. Choose English in the header to switch languages. Each of the 30 lessons includes theory, proofs, worked examples, exercises and experiments. Open the [first chapter](https://victoriaportnaya.github.io/numerical-methods/#lesson/1/theory/1) or browse the [study plan](https://victoriaportnaya.github.io/numerical-methods/#syllabus). Progress and code edits are saved locally in your browser.

The site uses static HTML, CSS and JavaScript. Open index.html with the supplied assets or serve this directory with a static file server. JavaScript examples run inside the browser. MATLAB examples can be copied into MATLAB.

Inter and STIX fonts are bundled with their license files.

### Python
The Python tab uses [Pyodide 0.27.7](https://github.com/pyodide/pyodide/tree/0.27.7) with CPython's standard library. The unmodified assets in runtime/ come from the pyodide npm distribution. See runtime/LICENSE-pyodide.txt and runtime/LICENSE-python.txt. Serve through HTTP(S) for browser fetch and WebAssembly. Code runs locally in a disposable worker inside a sandboxed frame. The first Python run fetches the runtime from this site. There is no package installer.

The geometric derivations use [KaTeX 0.16.22](https://github.com/KaTeX/KaTeX/tree/v0.16.22) and its bundled WOFF2 fonts, distributed under tex/LICENSE.txt. Theory links retain explicit experimental parameters in the URL. Practice progress is stored in localStorage on the current device.

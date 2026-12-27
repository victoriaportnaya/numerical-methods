// The equations are stored in TeX. Only this fixed, trusted set is typeset.
const texEquations=String.raw`x=(-1)^s (1.b_1 b_2\ldots)_2\cdot 2^e ; \varepsilon=2^{-52}
\kappa=\left|\frac{x f'(x)}{f(x)}\right| ; |\Delta f|\lesssim\sum_i|\partial_i f|\,|\Delta x_i|
x_{n+1}=g(x_n)=r x_n(1-x_n) ; 0\le r\le 4
m=a+\frac{b-a}{2} ; |m_n-x_\ast|\le\frac{b_0-a_0}{2^{n+1}}
x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)} ; e_{n+1}\approx\frac{f''(\alpha)e_n^2}{2 f'(\alpha)}
x_{n+1}=x_n-\frac{f(x_n)(x_n-x_{n-1})}{f(x_n)-f(x_{n-1})}
m_{ik}=\frac{a_{ik}}{a_{kk}} ; R_i\gets R_i-m_{ik} R_k
PA=LU ; Ly=Pb ; Ux=y
g_i=\frac{b_i-\sum_{j\ne i} a_{ij} x_j}{a_{ii}} ; x_i\gets x_i+\omega(g_i-x_i)
v^+=\frac{Av}{\lVert Av\rVert_2} ; \hat{\lambda}=\frac{v^\top A v}{v^\top v}
J(x)s=-F(x) ; x^+=x+\alpha s
x'=\sigma(y-x) ; y'=x(\rho-z)-y ; z'=xy-\beta z
p(x)=\sum_i y_i\,\ell_i(x) ; \ell_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}
M_{i-1}+4M_i+M_{i+1}=\frac{6(y_{i+1}-2y_i+y_{i-1})}{h^2}
\min_c\lVert Ac-y\rVert_2^2 ; A^\top A c=A^\top y
D_0 f=\frac{f(x+h)-f(x-h)}{2h} ; D^2 f=\frac{f(x+h)-2f(x)+f(x-h)}{h^2}
T=h\left[\frac{f_0+f_n}{2}+\sum_{i=1}^{n-1} f_i\right] ; S=\frac{h}{3}\left(f_0+4 f_1+2 f_2+\cdots+4 f_{n-1}+f_n\right)
G_2=d\left[f\left(c-\frac{d}{\sqrt{3}}\right)+f\left(c+\frac{d}{\sqrt{3}}\right)\right] ; E\approx\frac{S_2-S_1}{15}
y_{n+1}=y_n+h\,f(t_n,y_n) ; R(z)=1+z,\quad z=h\lambda
y^+=y+\frac{h}{6}\left(k_1+2k_2+2k_3+k_4\right)
r'=v ; v'=-\frac{\mu r}{\lVert r\rVert^3} ; E=\frac{\lVert v\rVert^2}{2}-\frac{\mu}{\lVert r\rVert}
F(s)=y(b;s)-B ; s^+=s_2-\frac{F(s_2)(s_2-s_1)}{F(s_2)-F(s_1)}
4u_{i,j}=u_{i-1,j}+u_{i+1,j}+u_{i,j-1}+u_{i,j+1}
\left(I-\frac{rD}{2}\right)u^+=\left(I+\frac{rD}{2}\right)u ; G=\frac{1-2r\sin^2(\theta/2)}{1+2r\sin^2(\theta/2)}`.trim().split('\n').map(s=>s.split(' ; '));
function typeset(src){
  const chars={phi:'φ',gamma:'γ',delta:'δ',pi:'π',xi:'ξ',infty:'∞',eta:'η',tau:'τ',nabla:'∇',varepsilon:'ε',kappa:'κ',Delta:'Δ',partial:'∂',ast:'∗',alpha:'α',ell:'ℓ',lambda:'λ',omega:'ω',sigma:'σ',beta:'β',rho:'ρ',theta:'θ',mu:'μ',top:'⊤'};
  const ops={to:'→',in:'∈',mapsto:"↦",Rightarrow:'⇒',ge:'≥',times:'×',pm:'±',le:'≤',ne:'≠',approx:'≈',lesssim:'≲',gets:'←',lVert:'‖',rVert:'‖',cdot:'⋅',cdots:'⋯',ldots:'…'};
  const tokens=src.match(/\\(?:[a-zA-Z]+|,)|\d+|'+|[^\s]/gu);
  let j=0;
  function atom(){
    const a=tokens[j++];if(a==='{'){let s=rows();if(tokens[j++]!=='}')throw Error(src);return '<mrow>'+s+'</mrow>'}
    if(a==='\\mathrm')return '<mstyle mathvariant="normal">'+atom().replaceAll('<mi>','<mi mathvariant="normal">')+'</mstyle>';
    if(a==='\\frac')return '<mfrac>'+atom()+atom()+'</mfrac>';
    if(a==='\\sqrt')return '<msqrt>'+atom()+'</msqrt>';
    if(a==='\\bar')return '<mover accent="true">'+atom()+'<mo>¯</mo></mover>';
    if(a==='\\ln'||a==='\\det'||a==='\\cos')return '<mi mathvariant="normal">'+a.slice(1)+'</mi>';
    if(a==='\\hat')return '<mover accent="true">'+atom()+'<mo>^</mo></mover>';
    if(a==='\\left'||a==='\\right')return '<mo stretchy="true" fence="true">'+tokens[j++]+'</mo>';
    if(a==='\\quad'||a==='\\,')return '<mspace width="'+(a==='\\quad'?'1em':'0.17em')+'"/>';
    if(a==='\\int')return '<mo largeop="true">∫</mo>';
    if(a==='\\sum'||a==='\\prod')return '<mo largeop="true" movablelimits="true">'+(a==='\\sum'?'∑':'∏')+'</mo>';
    if(a==='\\sin'||a==='\\min'||a==='\\max')return '<mi mathvariant="normal">'+a.slice(1)+'</mi>';
    if(/^\d+$/.test(a))return '<mn>'+a+'</mn>';
    if(/^[A-Za-z]$/.test(a))return '<mi>'+a+'</mi>';
    if(a[0]==='\\'){
      const k=a.slice(1);
      if(chars[k])return '<mi>'+chars[k]+'</mi>';
      if(ops[k])return '<mo>'+ops[k]+'</mo>';throw Error(a+' in '+src);
    }
    return '<mo'+('()[]|'.includes(a)?' stretchy="false"':'')+'>'+(a==='-'?'−':a==='<'?'&lt;':a==='>'?'&gt;':a)+'</mo>'
  }
  function rows(){
    let result='';
    while(j<tokens.length&&tokens[j]!=='}'){
      const large=['\\sum','\\prod','\\min','\\max'].includes(tokens[j]),base=atom();
      let bot='',top='';
      while(['_','^',"'", "''"].includes(tokens[j])){
        const k=tokens[j++];if(k==='_')bot=atom();else if(k==='^')top=atom();else top='<mo>'+(k.length===2?'″':'′')+'</mo>'
      }
      const el=bot&&top?(large?'munderover':'msubsup'):bot?(large?'munder':'msub'):top?(large?'mover':'msup'):'';
      result+=el?'<'+el+'>'+base+bot+top+'</'+el+'>':base
    }
    return result
  }
  const body=rows();if(j!==tokens.length)throw Error(src);
  return '<math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow>'+body+'</mrow></math>';
}
function inkDimensions(svg){
 const widths=Array.from(svg.matchAll(/class="ink [^"]+" width="([\d.]+)em"/g),v=>Number(v[1]));
 const full=widths[0]||12,narrow=widths[1]||full;
 return {full,narrow,threshold:widths.length>1?Math.ceil(full):0}
}
function mathBlock(src){
 const graphic=setInk[src],math=typeset(src);
 if(!graphic)return '<div class="mathline" tabindex="0">'+math+'</div>';
 const caption=L('Enlarge formula','Збільшити формулу');
 return `<div class="mathline engraved" data-break="${inkDimensions(graphic).threshold}" data-equation="${esc(src)}"><div class="unseen">${math}</div>${graphic}<button type="button" class="zoom-equation" aria-label="${caption}" title="${caption}">${icon('expand')}</button></div>`
}
function inspectMath(line){
 const src=line.dataset.equation,d=$('#modal'),caption=L('Formula','Формула'),svg=setInk[src],{full,narrow,threshold}=inkDimensions(svg);
 d.innerHTML=`<div class="lens"><div class="row"><strong>${caption}</strong><button class="circle" aria-label="${L('Close','Закрити')}" onclick="this.closest('dialog').close()">${icon('close')}</button></div>
 <div class="blown-up" tabindex="0" data-break="${threshold}" style="--natural:${full};--compact:${narrow}">
 <div class="unseen">${typeset(src)}</div>${svg}</div>
 <div class="lens-tools"><div class="sizes"><button type="button" aria-label="${L('Smaller','Зменшити')}">−</button><output>100%</output><button type="button" aria-label="${L('Larger','Збільшити')}">+</button></div>
 <button type="button" data-fit-math>${L('Fit to width','Умістити')}</button><button type="button" data-copy-tex>${L('Copy LaTeX','Копіювати LaTeX')}</button></div>
 <details class="tex-source"><summary>LaTeX</summary><pre>${esc(src)}</pre></details></div>`;
 d.showModal();
 const stage=d.querySelector('.blown-up'),buttons=d.querySelectorAll('.sizes button');
 let rate=1;
 function paint(){
   const px=stage.scrollWidth?(stage.scrollLeft+stage.clientWidth/2)/stage.scrollWidth:.5;
   const py=stage.scrollHeight?(stage.scrollTop+stage.clientHeight/2)/stage.scrollHeight:.5;
   stage.style.setProperty('--scale',rate);d.querySelector('output').textContent=Math.round(rate*100)+'%';
   buttons[0].disabled=rate<=.75;buttons[1].disabled=rate>=3;
   if(stage.scrollWidth){
     stage.scrollLeft=rate<=1?0:px*stage.scrollWidth-stage.clientWidth/2;
     stage.scrollTop=rate<=1?0:py*stage.scrollHeight-stage.clientHeight/2;
   }
 }
 buttons.forEach((button,j)=>button.onclick=()=>{rate=Math.max(.75,Math.min(3,rate+(j?.25:-.25)));paint()});paint();
 d.querySelector('[data-fit-math]').onclick=()=>{rate=1;paint()};
 const copy=d.querySelector('[data-copy-tex]');
 copy.onclick=async()=>{
   try{await navigator.clipboard.writeText(src)}
   catch{
     const pre=d.querySelector('pre');pre.parentElement.open=true;
     const range=document.createRange();range.selectNodeContents(pre);
     const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
     try{if(!document.execCommand('copy'))throw Error()}catch{copy.textContent=L('Press Ctrl/Cmd+C','Натисніть Ctrl/Cmd+C');return}
   }
   copy.textContent=L('Copied ✓','Скопійовано ✓')
 }
}
function displayEquation(i,live=false){
  const items=texEquations[i],equations=items.map(mathBlock).join('');
  const source=items.map(s=>'\\['+s+'\\]').join('\n');
  return '<div class="formula">'+equations+'</div>'+(live?'<details class="tex-source"><summary>'+L('LaTeX source','Формула в LaTeX')+'</summary><pre>'+esc(source)+'</pre></details>':'')
}

function prose(text){
  return text.split(/(<[^>]+>|&lt;|&gt;)/).map(s=>{
    if(/^<|^&/.test(s))return s;
    return s.replace(/(?<![a-zA-Z])(?:[a-zA-Z](?![a-zA-Z])|[αβγΔδεθκλμπρστσωℓξ])|[₀₁₂₃₄₅₆₇₈₉₊₋₌ₐₑₕᵢⱼₖₘₙₚₛₜₓᵧ]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᵀⁿˢᵉ⁽⁾ᵐᵖᵏʲᐟ]+/gu,(x,start)=>{
      if(/^[a-zA-ZαβγΔδεθκλμπρστσωℓξ]$/.test(x))return (x==='A'||(x==='a'&&/^ [a-zA-Z]/.test(s.slice(start+1))))?x:'<i class="v">'+x+'</i>';
      const tag=/^[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᵀⁿˢᵉ⁽⁾ᵐᵖᵏʲᐟ]/u.test(x)?'sup':'sub';
      return '<'+tag+'>'+x.normalize('NFKC').replaceAll('ᐟ','⁄')+'</'+tag+'>'
    })
  }).join('')
}
function formatIndices(s){
  return esc(s).replace(/[₀₁₂₃₄₅₆₇₈₉₊₋ₙₑᵢⱼₛᵤ꜀]+/gu,c=>'<sub>'+c.normalize('NFKC').replaceAll('꜀n','CN').replaceAll('꜀','c')+'</sub>').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᵏ]+/gu,c=>'<sup>'+c.normalize('NFKC')+'</sup>')
}
function lessonText(i){
  return notes[i][lang].map((s,k)=>k===2||i===2&&k===1?s:prose(s))
}

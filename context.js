// Match words in ordinary prose only. Keep the printed spelling, formulas and existing controls intact.
const norm15=s=>s.toLowerCase().replace(/[’ʼ‘]/gu,"'").replace(/[‐‑‒–—−]/gu,'-').replace(/\u00a0/g,' ');
function patterns15(aliases){
 const parts=Array.from(new Set(aliases.map(norm15))).sort((a,b)=>b.length-a.length).map(k=>
   k.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replaceAll('*','[\\p{L}\\p{M}]*').replace(/ +/g,'\\s+')
 );
 return new RegExp("(?<![\\p{L}\\p{N}])(?:"+parts.join('|')+")(?![\\p{L}\\p{N}])","gu")
}
const terms15=lexicon15.split('\n').filter(r=>r.trim()&&!r.startsWith('#')).map((r,id)=>{
 const [en,uk,e,u,art]=r.split('|').map(t=>t.trim());
 const words=[en.split('~'),uk.split('~')],names=words.map(g=>g[0]);
 return {id,names,def:[e,u],art,rx:words.map(patterns15),index:norm15(en+' '+uk).replaceAll('*','')}
});
function findTerms15(source,locale=lang,lesson=active){
 const s=norm15(source),found=[];
 if(s.length<2)return found;
 for(const t of terms15){
  if(lesson!==0&&['Exponent','Truncation','Sign bit','Binary fraction','Unit roundoff'].includes(t.names[0]))continue;
  if(lesson!==2&&['Invariant interval','Transient'].includes(t.names[0]))continue;
  if(lesson!==3&&lesson!==27&&t.names[0]==='Midpoint')continue;
  if(lesson!==23&&t.names[0]==='Eigenmode')continue;
  if(lesson!==20&&['Mechanical energy','Momentum'].includes(t.names[0]))continue;
  if(lesson!==15&&['Optimal step','Data noise'].includes(t.names[0]))continue;
  if(lesson!==21&&t.names[0]==='Resonance')continue;
  if(lesson!==10&&lesson!==4&&t.names[0]==='Damping')continue;
  if(lesson!==14&&t.names[0]==='Intercept')continue;
  const re=t.rx[locale];re.lastIndex=0;
  let m;
  while((m=re.exec(s))){
   const start=m.index,end=start+m[0].length;
   if(t.names[0]==='Root'&&/квадратн\p{L}* $|кубічн\p{L}* $|square $|cube $/u.test(s.slice(0,start)))continue;
   if(t.names[0]==='Gaussian elimination'&&s[end]==='-')continue;
   if(t.names[0]==='Truncation'&&s.slice(0,start).endsWith('singular '))continue;
   found.push({id:t.id,start,end})
  }
 }
 found.sort((a,b)=>a.start-b.start||b.end-a.end);
 let end=0;
 return found.filter(m=>{if(m.start<end)return false;end=m.end;return true})
}

// Small explanatory diagrams use the same colors as the laboratory.
function conceptArt15(k){
 if(!k)return '';
 const aqua='#69ddff',amber='#ffbf70',mint='#6cf3b3',soft='#a2b7d6';
 const line=(d,c=aqua,dash='')=>`<path d="${d}" stroke="${c}" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round" ${dash?'stroke-dasharray="4 4"':''}/>`;
 const dot=(x,y,c=amber)=>`<circle cx="${x}" cy="${y}" r="4.2" fill="${c}" stroke="#132543" stroke-width="1.5"/>`;
 const tx=(x,y,s,c='#f4f8ff')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="12.4" font-family="Inter,Arial,sans-serif">${esc(s)}</text>`;
 const curve='M17 9 Q130 117 243 9';
 const points=(f,n=80)=>'M'+Array.from({length:n+1},(_,i)=>{const x=i/n;return (16+228*x).toFixed(2)+','+f(x).toFixed(2)}).join('L');
 let g='';
 if(k==='bits'){
  g=[[10,31,amber,1,L('Sign','Знак')],[45,70,mint,11,L('Exponent','Порядок')],[119,131,aqua,52,L('Fraction','Дробова частина')]].map(([x,w,c,n,t])=>
    `<rect x="${x}" y="12" width="${w}" height="27" rx="5" fill="${c}" opacity=".17" stroke="${c}"/>`+tx(x+w/2,30,n,c)+tx(x+w/2,57,t)).join('')
 }else if(k==='round'){
  g=line('M21 33H239',soft)+line('M35 33H111',amber)+dot(35,33,amber)+dot(111,33,aqua)+dot(225,33,soft)+tx(35,56,'1.25',amber)+tx(111,20,'1.3',aqua)+tx(225,56,'1.375')
 }else if(k==='root'){
  g=line('M15 35H245',soft)+line('M42 61Q130 48 218 9')+line('M42 35V61M218 35V9',mint,true)+dot(42,61)+dot(218,9)+tx(40,25,'a')+tx(218,52,'b');
  const a=(Math.sqrt(5)-1)/2;g+=dot(42+176*a,35,mint)+tx(42+176*a,20,'α',mint)
 }else if(k==='nodes'||k==='bowl'||k==='tangent'||k==='secant'){
  g=line(curve);
  if(k==='tangent')g+=line('M24 25.85L108 65.99',amber)+dot(73.5,49.5);
  if(k==='secant')g+=line('M18 28.4L242 28.4',amber)+dot(39.6,28.44)+dot(220.4,28.44);
  if(k==='bowl')g+=line('M130 10V63',amber,true)+dot(130,63)+tx(130,17,'x*',amber);
  if(k==='nodes')for(let t of [0,.25,.5,.75,1])g+=dot(17+226*t,9+216*t*(1-t))
 }else if(k==='proj'||k==='eigen'){
  g=line('M17 59H242',soft);
  if(k==='proj')g+=line('M37 59L184 10')+line('M184 10V59M175 59V50H184',mint,true)+line('M37 59H184',amber)+dot(184,59)+dot(184,10,aqua)+tx(195,17,'b')+tx(198,40,'r',mint);
  else g+=line('M36 59L218 12L208 10M218 12L210 20')+line('M36 59L127 35.5L117 33M127 35.5L119 43',amber)+tx(125,23,'v',amber)+tx(231,16,'Av',aqua)
 }else if(k==='svd'){
  g=`<circle cx="44" cy="36" r="25" stroke="${mint}" stroke-width="2" fill="${mint}" fill-opacity=".09"/><ellipse cx="187" cy="36" rx="59" ry="18" stroke="${aqua}" stroke-width="2.2" fill="${aqua}" fill-opacity=".1"/>`+line('M84 36H110L103 30M110 36L103 42',soft)+line('M128 36H246',amber)+line('M187 18V54',mint)
 }else if(k==='tri'||k==='lu'||k==='grid'){
  const grid=(cx,type)=>{let shapes='';for(let r=-2;r<=2;r++)for(let j=-2;j<=2;j++){
    const hi=type==='grid'?Math.abs(j)+Math.abs(r)<=1:type==='L'?r>=j:type==='U'?r<=j:Math.abs(j-r)<=1;
    shapes+=`<rect x="${cx+j*12-4.8}" y="${31.2+r*12}" width="9.6" height="9.6" rx="2" fill="${hi?(type==='grid'?(!j&&!r?amber:aqua):j===r?amber:aqua):'#324466'}"/>`
   }return shapes};
  g=k==='lu'?grid(75,'L')+grid(190,'U')+tx(28,41,'L')+tx(143,41,'U'):grid(130,k)
 }else if(k==='cycle'||k==='decay'||k==='wave'){
  const f=k==='cycle'?x=>36+27*Math.cos(10*Math.PI*x)*Math.exp(-1*x):k==='wave'?x=>36-24*Math.sin(4*Math.PI*x):x=>60-50*Math.exp(-4*x);
  g=line(k==='decay'?'M14 60H246':'M14 36H246',soft,true)+line(points(f,k==='cycle'?10:80));
  if(k!=='wave')for(let j=0;j<=10;j++)g+=dot(16+22.8*j,f(j/10))
 }else if(k==='fixed'){
  g=line('M15 60L245 10',soft,true)+line('M15 40L245 30')+dot(130,35)+tx(135,19,'g(s) = s',amber)
 }else if(k==='residual'){
  g=line('M20 58L240 14');for(const [x,y] of [[38,33],[82,60],[128,23],[178,43],[215,10]])g+=line('M'+x+' '+y+'V'+(62-x*.2),mint)+dot(x,y)
 }else if(k==='trap'){
  const f=x=>61-49*Math.sin(Math.PI*x);
  for(let j=0;j<4;j++){const x=16+57*j;g+=`<path d="M${x} 61V${f(j/4)}L${x+57} ${f((j+1)/4)}V61Z" fill="${amber}" fill-opacity=".2" stroke="${amber}" stroke-width="1.5"/>`}
  g+=line(points(f))
 }else if(k==='cheb'){
  g=line('M14 36H246',soft);for(let j=0;j<9;j++)g+=dot(130+115*Math.cos(Math.PI*(2*j+1)/18),36)
 }else if(k==='euler'){
  g=line(points(x=>62-52*Math.exp(-3*x)));let d='M16 10';
  for(let j=1;j<=5;j++){const y=62-52*.4**j;d+='L'+(16+45.6*j)+' '+y;g+=dot(16+45.6*j,y)}
  g+=line(d,amber)
 }
 return g?`<svg class="concept15" width="260" height="72" aria-hidden="true" viewBox="0 0 260 72">${g}</svg>`:''
}

function termDialog15(recent,trigger){
 const d=document.createElement('dialog');
 d.className='lex15';
 d.setAttribute('aria-labelledby','lex-title15');
 const title=L('Glossary','Словник'),lookup=L('Search in English or Ukrainian','Пошук українською або англійською');
 d.innerHTML=`<div class="lex-head15"><div><h2 id="lex-title15">${title}</h2><button class="circle" aria-label="${L('Close','Закрити')}">${icon('close')}</button></div>
 <input type="search" autocomplete="off" autofocus aria-label="${lookup}" placeholder="${lookup}">
 <div class="lex-scope15"><button data-view="here">${L('This page','На сторінці')} · ${recent.size}</button><button data-view="all">${L('Entire course','Весь курс')} · ${terms15.length}</button></div></div>
 <div class="lex-items15"></div>`;
 const search=d.querySelector('input'),out=d.querySelector('.lex-items15'),tabs=[...d.querySelectorAll('[data-view]')];
 let here=recent.size>0;
 const all=terms15.slice().sort((a,b)=>a.names[lang].localeCompare(b.names[lang],lang?'uk':'en'));
 const current=[...recent].map(n=>terms15[n]);
 function list(){
  const q=norm15(search.value).trim();
  const pieces=q.split(/\s+/);
  const hits=(here?current:all).filter(t=>!q||pieces.every(k=>t.index.includes(k))||t.rx.some(rx=>{
   rx.lastIndex=0;
   return rx.exec(q)?.[0]===q
  }));
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(here===(j===0))));
  out.innerHTML=hits.map(t=>`<details><summary><b>${esc(t.names[lang])}</b><small lang="${lang?'en':'uk'}">${esc(t.names[1-lang])}</small></summary><p>${esc(t.def[lang])}</p></details>`).join('')||`<p class="no-term15">${L('No match. Try the first letters of a term.','Збігів немає. Спробуйте перші літери терміна.')}</p>`;
  out.scrollTop=0
 }
 search.oninput=()=>{here=!search.value.trim()&&recent.size>0;list()};
 tabs.forEach((b,j)=>b.onclick=()=>{here=j===0;list()});
 d.querySelector('.circle').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
 d.onkeydown=e=>e.stopPropagation();
 d.onclose=()=>{d.remove();if(trigger.isConnected)trigger.focus({preventScroll:true})};
 document.body.append(d);list();d.showModal();
 return d
}

function mountTerms15(i,id){
 const root=$('#'+id);
 if(!root?.querySelectorAll||!document.createTreeWalker)return ()=>{};
 const recent=new Set(),frag=document.createDocumentFragment();
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(walk.nextNode()){
  const node=walk.currentNode,el=node.parentElement;
  if(!el.closest('p,li,h2,h3')||el.closest('a,code,pre,summary,svg,math,button,.mathline,sub,sup,i,.reading13,.unseen')||node.data.trim().length<2)continue;
  nodes.push(node)
 }
 const tip=document.createElement('div');
 tip.id='definition15';tip.setAttribute('role','tooltip');tip.hidden=true;
 document.body.append(tip);
 let target=null,lock=false,delay=0,dialog,raf=0,anchorY=0;
 const release=()=>{
  clearTimeout(delay);cancelAnimationFrame(raf);
  if(target){
   target.classList.remove('is-open15');
   target.setAttribute('aria-expanded','false');
   target.removeAttribute('aria-describedby')
  }
  lock=false;target=null;tip.hidden=true
 };
 const queue=()=>{clearTimeout(delay);if(!lock)delay=setTimeout(release,175)};
 const place=()=>{
  if(!target)return;
  const viewport=window.visualViewport;
  const vw=viewport?.width||document.documentElement.clientWidth,vh=viewport?.height||window.innerHeight;
  const ox=viewport?.offsetLeft||0,oy=viewport?.offsetTop||0,gap=10,edge=10;
  const rects=Array.from(target.getClientRects()),r=rects.find(r=>r.top<=anchorY&&r.bottom>=anchorY)||rects[0];
  if(!r||r.bottom<=oy||r.top>=oy+vh){release();return}
  tip.style.maxWidth=Math.max(80,vw-2*edge)+'px';
  const above=r.top-oy-gap-edge,below=oy+vh-r.bottom-gap-edge;
  const up=below<tip.scrollHeight+6&&above>below;
  tip.style.maxHeight=Math.max(70,up?above:below)+'px';
  const mid=r.left+r.width/2;
  const left=Math.max(ox+edge,Math.min(ox+vw-tip.offsetWidth-edge,mid-tip.offsetWidth/2));
  const top=up?r.top-gap-tip.offsetHeight:r.bottom+gap;
  tip.dataset.side=up?'above':'below';
  tip.style.left=Math.round(left)+'px';tip.style.top=Math.round(Math.max(oy+edge,top))+'px';
  tip.style.setProperty('--pin15',Math.min(tip.offsetWidth-19,Math.max(19,mid-left))+'px')
 };
 function show(el,y,pin=false){
  clearTimeout(delay);
  if(lock&&target!==el&&!pin)return;
  if(target!==el){
   release();target=el;
   const item=terms15[+el.dataset.term15];
   tip.innerHTML=`<div class="tip-inner15"><strong>${esc(item.names[lang])}</strong><span lang="${lang?'en':'uk'}">${esc(item.names[1-lang])}</span>
   <p>${esc(item.def[lang])}</p>${conceptArt15(item.art)}</div>`;
   el.setAttribute('aria-describedby',tip.id);el.classList.add('is-open15');el.setAttribute('aria-expanded','true');
   tip.style.maxHeight='none';tip.hidden=false
  }
  anchorY=y??0;lock=pin||lock;place()
 }
 tip.onpointerenter=()=>clearTimeout(delay);
 tip.onpointerleave=queue;
 for(const node of nodes){
  const src=node.data,matches=findTerms15(src,lang,i);
  if(!matches.length)continue;
  let at=0;
  for(const m of matches){
   const el=document.createElement('span');
   el.className='term15';el.dataset.term15=m.id;el.setAttribute('role','button');el.setAttribute('aria-expanded','false');
   el.setAttribute('aria-label',src.slice(m.start,m.end)+' · '+L('Definition','Визначення'));
   el.tabIndex=0;el.textContent=src.slice(m.start,m.end);
   if(recent.has(m.id))el.classList.add('repeat15');
   recent.add(m.id);
   el.onpointerenter=e=>{if(e.pointerType!=='touch')show(el,e.clientY)};
   el.onpointerleave=()=>{if(target===el)queue()};
   el.onfocus=()=>{if(el.matches(':focus-visible')){if(lock&&target!==el)release();show(el)}};
   el.onblur=()=>{if(target===el&&!tip.matches(':hover'))release()};
   el.onclick=e=>{if(target===el&&lock)release();else show(el,e.clientY,true)};
   el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}};
   frag.append(src.slice(at,m.start),el);at=m.end
  }
  frag.append(src.slice(at));node.replaceWith(frag)
 }
 const heading=root.querySelector('.top13')||root.querySelector('h2');
 if(heading){
  const btn=document.createElement('button');
  btn.className='open-lex15';btn.type='button';btn.setAttribute('aria-haspopup','dialog');
  btn.innerHTML=nmGlyph('lesson')+L('Glossary','Словник')+(recent.size?' · '+recent.size:'');
  btn.onclick=()=>{release();dialog=termDialog15(recent,btn)};
  if(heading.matches('.top13'))heading.insertBefore(btn,heading.lastElementChild);
  else{heading.classList.add('has-lex15');heading.append(btn)}
 }
 const outside=e=>{if(target&&!target.contains(e.target)&&!tip.contains(e.target))release()};
 const escKey=e=>{if(e.key==='Escape'&&target){e.preventDefault();e.stopPropagation();release()}};
 const dismiss=()=>{if(target){cancelAnimationFrame(raf);raf=requestAnimationFrame(place)}};
 document.addEventListener('pointerdown',outside,true);
 document.addEventListener('keydown',escKey,true);
 window.addEventListener('resize',dismiss);window.addEventListener('scroll',dismiss,true);
 window.visualViewport?.addEventListener('resize',dismiss);
 return ()=>{
  release();tip.remove();if(dialog?.open)dialog.close();
  document.removeEventListener('pointerdown',outside,true);document.removeEventListener('keydown',escKey,true);
  window.removeEventListener('resize',dismiss);window.removeEventListener('scroll',dismiss,true);
  window.visualViewport?.removeEventListener('resize',dismiss)
 }
}

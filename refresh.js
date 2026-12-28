let coverArt11;
function campusPlot(){
 if(coverArt11)return coverArt11;
 const N=30,c=Math.cos(.84),s=Math.sin(.84),ct=Math.cos(.52),st=Math.sin(.52);
 function point(i,j,z){
  const u=2*i/N-1,v=2*j/N-1;
  if(z===undefined)z=.80*Math.exp(-6.1*(u*u+v*v))+.28*Math.sin(3.95*u+2.7*v)*Math.cos(3.5*v)+.16*Math.cos(3*u-4.6*v)-.075;
  const x=240+153*(c*u-s*v),y=161+144*(st*(s*u+c*v)-ct*z);
  return {xy:x.toFixed(1)+' '+y.toFixed(1),x,y,z}
 }
 let art=`<defs><radialGradient id="under11"><stop stop-color="#3645ea" stop-opacity=".33"/><stop offset="1" stop-color="#374af6" stop-opacity="0"/></radialGradient></defs><ellipse cx="236" cy="212" rx="223" ry="75" fill="url(#under11)"/>`;
 const mesh=Array.from({length:N+1},(_,j)=>Array.from({length:N+1},(_,i)=>point(i,j)));
 let net='';
 for(let j=-3;j<=N+3;j+=3){
  net+=`M${point(j,-3,-.38).xy}L${point(j,N+3,-.38).xy}M${point(-3,j,-.38).xy}L${point(N+3,j,-.38).xy}`
 }
 art+=`<path stroke="#6585e9" stroke-opacity=".27" stroke-width=".9" fill="none" d="${net}"/>`;
 art+='<g stroke="#c5f1ff" stroke-width=".72" stroke-opacity=".78" stroke-linejoin="round">';
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const box=[mesh[j][i],mesh[j][i+1],mesh[j+1][i+1],mesh[j+1][i]];
  const z=box.reduce((a,b)=>a+b.z/4,0),gradient=(box[1].z-box[0].z)*1.35-(box[3].z-box[0].z)*.7;
  const light=Math.min(1,Math.max(0,(z+.38)*.77+gradient));
  const stops=[[22,31,149],[36,72,232],[43,126,255],[20,196,240],[136,249,223]];
  const p=light*4,f=Math.min(3,Math.floor(p)),base=stops[f],next=stops[f+1];
  const col=base.map((b,k)=>Math.round(b+(next[k]-b)*(p-f)));
  art+=`<path d="M${box.map(a=>a.xy).join('L')}Z" fill="rgb(${col})"/>`
 }
 art+='</g>';
 const peak=mesh.flat().reduce((a,b)=>a.z>b.z?a:b);
 for(const p of [peak,mesh[21][26],mesh[24][13]]){
  art+=`<circle cx="${p.x}" cy="${p.y}" r="5.4" fill="${p===peak?'#ff8239':'#143cc2'}" stroke="white" stroke-width="2.8"/>`
 }
 coverArt11=`<svg class="surface11" viewBox="0 0 480 318" width="480" height="318" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
 return coverArt11
}
function fieldIcon11(){
 let art='';
 for(let j=0;j<8;j++)art+=`<ellipse cx="36" cy="36" rx="${8+5.8*j}" ry="${4+3.4*j}" transform="rotate(-38 36 36)" stroke="currentColor" stroke-opacity="${1-.077*j}"/>`;
 return `<svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">${art}<path d="M10 14 21 46 26 25 30 40 36 36" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="10" cy="14" r="4" stroke="#fff" stroke-width="2" fill="#ff8849"/><circle cx="36" cy="36" r="3" fill="currentColor"/></svg>`
}
function freshDashboard(i,m,next,started,total,mod,resume,tags,go,miniLabels){
 const lesson=linkLesson(i),caseIndex=fieldDone(i)?nextCase(i):i,progress=fieldCount();
 const bar=(entries,names)=>entries.map(([n,count],k)=>`<a class="meter11" href="${go[k]}"><span>${names[k]}</span><b>${n} <em>/ ${count}</em></b><progress max="${count}" value="${n}" aria-label="${names[k]}"></progress></a>`).join('');
 const surfaceLabel=L('Open the interactive surface','Відкрити інтерактивну поверхню');
 const actions=[['steps',L('Algorithm','Алгоритм'),lesson+'/algorithm'],['lab',L('Lab','Лабораторія'),linkLesson(i,'lab')],['lessons',L('Textbook','Підручник'),lesson+'/theory'],['cases',L('Case','Кейс'),lesson+'/casework']];
 return `<div class="hub-sheet hub-overview desk11">
 <section class="learn-profile">
 <div class="lead11"><div class="subject11"><span>${next<0?L('Completed','Завершено'):L('Active course','Активний курс')}</span><button class="about">${nmGlyph('info')} ${L('About','Про курс')}</button></div>
 <h1>${L('Numerical Methods','Чисельні методи')}</h1>
 <div class="meta11"><span>${nmGlyph('layers')}${L('10 modules','10 модулів')}</span><span>${nmGlyph('lessons')}${L('30 lessons','30 уроків')}</span><span>${nmGlyph('steps')}${L('40 algorithms','40 алгоритмів')}</span></div>
 <div class="actions11"><a class="primary" href="${resume12(i)}">${resume}${arrowRight}</a><a href="${url18(i,'plan')}">${nmGlyph('steps')}${L('My study plan','Мій план')}</a><a href="#syllabus">${nmGlyph('syllabus')}${L('Syllabus','Програма')}</a></div></div>
 <button id="showSurface" title="${surfaceLabel}" aria-label="${surfaceLabel}">${campusPlot()}<span>3D ${icon('expand')}</span></button></section>
 <div class="duo11">
 <section class="next11"><div class="subline11"><div>${nmGlyph('cap')}${next<0?L('Review','Повторення'):started?L('Continue learning','Продовжити навчання'):L('First lesson','Перший урок')} <span>${pad(i+1)} / 30</span></div>${topicPin(i)}</div>
 <h2><a class="bookmark" href="${resume12(i)}">${esc(titles[i][lang])} ${nmGlyph('diag')}</a></h2>
 <p>${started&&next>=0&&read('last',-1)===i?`<span class="resumePart12">${L('Resume from','Продовжити з розділу')} ${label12(lessonParts12.find(row=>row[0]===resume12(i).split('/')[2]))}</span>`:prose(esc(contrasts[i].question[lang]))}</p>
 <div class="shortcuts11">${actions.map(([k,name,url])=>`<a href="${url}">${nmGlyph(k)}${name}</a>`).join('')}</div></section>
 <section class="stats11"><div class="subline11"><h2>${L('Progress','Прогрес')}</h2><div class="stat-switch11"><button data-level11="0" aria-pressed="true">${L('Course','Курс')}</button><button data-level11="1" aria-pressed="false">${L('Module','Модуль')} ${pad(m+1)}</button></div></div>
 <div data-panel11="0">${bar(total,tags)}</div><div data-panel11="1" hidden>${bar(mod,miniLabels)}</div></section></div>
 <a class="spot11" href="${caseLink(caseIndex)}"><span class="case-art11">${fieldIcon11()}</span><span class="preview11"><small>${L('Case studies','Практикум')} · ${L('Case','Кейс')} ${pad(caseIndex+1)}</small><strong>${esc(fieldCases[caseIndex][0][lang])}</strong></span><span class="case-track11"><b>${progress} / 30</b> ${L('solved','розв’язано')}<span><i style="width:${progress/30*100}%"></i></span></span><span class="go11">${arrowRight}</span></a>
 </div>`
}
function wireProgress11(){
 document.querySelectorAll('[data-level11]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-level11]').forEach(q=>q.setAttribute('aria-pressed',q===b));
  document.querySelectorAll('[data-panel11]').forEach(q=>q.hidden=q.dataset.panel11!==b.dataset.level11)
 })
}
function problemBundle(j,start){
 return `<details class="bundle11" ${j===start?'open':''}><summary><b>${pad(j+1)}</b><span>${esc(titles[j][lang])}</span><small data-tally="${j}">${Number(solved.includes(j))+Number(solved.includes(j+100))} / 2</small>${nmGlyph('angle')}</summary>${problems(j,true)}<a class="to-case11" href="${caseLink(j)}">${nmGlyph('cases')}${esc(fieldCases[j][0][lang])} ${arrowRight}</a></details>`
}


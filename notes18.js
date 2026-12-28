// Browser-side PDF. Each page embeds the course's own rendered fonts and equation outlines.
function download18(bytes,type,name){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([bytes],{type}));
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function pdf18(images){
 const enc=new TextEncoder(),parts=[],offset=[0];let pos=0;
 const put=v=>{const a=typeof v==='string'?enc.encode(v):v;parts.push(a);pos+=a.byteLength};
 function obj(id,...chunks){offset[id]=pos;put(id+' 0 obj\n');chunks.forEach(put);put('\nendobj\n')}
 put('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((b,i)=>3+3*i+' 0 R').join(' ')+'] >>');
 images.forEach((b,i)=>{
  const id=3+3*i,cmd='q 595 0 0 842 0 0 cm /A Do Q\n';
  obj(id,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /A ${id+1} 0 R >> >> /Contents ${id+2} 0 R >>`);
  obj(id+1,`<< /Type /XObject /Subtype /Image /Width 1488 /Height 2105 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${b.length} >>\nstream\n`,b,'\nendstream');
  obj(id+2,'<< /Length '+cmd.length+' >>\nstream\n'+cmd+'endstream')
 });
 const loc=pos;put('xref\n0 '+offset.length+'\n0000000000 65535 f \n');
 for(let x of offset.slice(1))put(String(x).padStart(10,'0')+' 00000 n \n');
 put('trailer\n<< /Size '+offset.length+' /Root 1 0 R >>\nstartxref\n'+loc+'\n%%EOF\n');
 return new Blob(parts,{type:'application/pdf'})
}
async function buildPDF18(i,lang){
 const c=document.createElement('canvas'),ctx=c.getContext('2d'),pages=[],book=chapters13[i],arg=argumentsByTopic[i],an=analysis16[i];
 c.width=1488;c.height=2105;ctx.scale(2.5,2.5);
 await Promise.all(['15px CourseSerif','bold 13px Inter'].map(s=>document.fonts.load(s).catch(()=>{})));
 const ink='#14213e',blue='#164fc5',L=(en,uk)=>lang?uk:en;let y=0;
 const label=(txt,x,h,f,color)=>{ctx.fillStyle=color;ctx.font=f;ctx.fillText(txt,x,h,505)};
 function page(){
  if(y){const jpeg=atob(c.toDataURL('image/jpeg',.94).split(',')[1]);pages.push(Uint8Array.from(jpeg,s=>s.charCodeAt(0)))}
  ctx.fillStyle='#fff';ctx.fillRect(0,0,596,843);ctx.fillStyle='#eef4ff';ctx.fillRect(0,0,596,61);
  label('NM   /   '+pad(i+1)+'    '+titles[i][lang],42,37,'bold 13px Inter',blue);
  label('NUMERICS     •     '+L('Numerical methods','Чисельні методи')+'     /     '+(pages.length+1),42,813,'11px Inter',blue);y=91
 }
 function para(str,title=false){
  const f=title?'bold 16px Inter':'14.5px CourseSerif',h=title?22:19;ctx.font=f;
  const lines=[];let s='';
  for(let w of str.split(/\s+/)){if(s&&ctx.measureText(s+' '+w).width>503){lines.push(s);s=''}s+=(s?' ':'')+w}lines.push(s);
  if(y+lines.length*h+(title?52:0)>784)page();
  for(let line of lines){if(y>780)page();label(line,43,y,f,title?blue:ink);y+=h}y+=9
 }
 async function eq(tex){
  const raw=setInk[tex];if(!raw){para(tex);return}
  const d=new DOMParser().parseFromString(raw.split('</svg>')[0]+'</svg>','image/svg+xml').documentElement;
  const box=d.getAttribute('viewBox').split(' ').map(Number),w=Math.min(475,box[2]*.020),h=w*box[3]/box[2];
  const paths=[...new Set([...d.querySelectorAll('use')].map(u=>u.getAttribute('href').slice(1)))].map(id=>document.getElementById(id).outerHTML).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w*3)}" height="${Math.ceil(h*3)}" viewBox="${box.join(' ')}" fill="${ink}" color="${ink}"><defs>${paths}</defs>${d.innerHTML}</svg>`;
  const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();
  if(y+h+23>780)page();ctx.fillStyle='#f2f6ff';ctx.fillRect(41,y-8,511,h+20);ctx.drawImage(im,(595-w)/2,y,w,h);y+=h+36
 }
 page();para(book[0][lang],true);para(book[1][lang]);para(book[2][lang]);await eq(book[3]);para(book[4][lang]);await eq(book[5]);para(book[6][lang]);
 page();para(arg[0][lang],true);para(arg[1][lang]);
 for(let j=0;j<3;j++){para((j+1)+'   '+reasons18[i][j][lang],true);para(arg[j+2][lang]);await eq(arg[j+2][2])}
 page();para(L('Worked example','Розбір прикладу'),true);para(book[7][lang]);para(book[8][lang]);await eq(book[9]);para(book[10][lang]);
 para(L('Convergence and limits','Збіжність та обмеження'),true);para(an.rate[lang]);para(an.trap[lang]);
 para(L('Practice','Вправи'),true);para(book[11][lang]);para(book[13][lang]);
 para(L('Answers','Відповіді'),true);para(book[12][lang]);para(book[14][lang]);page();
 return pdf18(pages)
}
function notes18(root,i){
 const a=chapters13[i],b=argumentsByTopic[i],locale=lang;
 root.innerHTML=`<div class="line18"><button class="primary18" data-download>↓ ${L('Download PDF','Завантажити PDF')}</button>${link18(i,'book','Jupyter · .ipynb')}</div><div class="read18"><h3>${a[0][lang]}</h3><p>${a[2][lang]}</p>${mathBlock(a[3])}<details><summary>${b[0][lang]}</summary>${b.slice(2,5).map(s=>'<p>'+s[lang]+'</p>'+mathBlock(s[2])).join('')}</details><details><summary>${L('Worked example','Приклад')}</summary><p>${a[7][lang]} ${a[8][lang]}</p>${mathBlock(a[9])}<p>${a[10][lang]}</p></details></div>`;
 const btn=root.querySelector('button');btn.onclick=async()=>{let name=btn.textContent;btn.disabled=true;btn.textContent='PDF…';try{const pdf=await buildPDF18(i,locale);download18(pdf,'application/pdf','Numerics-'+pad(i+1)+'-'+(locale?'uk':'en')+'.pdf');btn.textContent=name}catch(e){btn.textContent=L('Try again','Спробувати знову');console.error(e)}finally{btn.disabled=false}}
}

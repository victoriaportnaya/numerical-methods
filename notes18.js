function download18(bytes,type,name){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([bytes],{type}));
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}

const pdfLink20=(i,label)=>`<a class="pdf20" href="handouts/${file20(i,'','pdf')}" download>${label||L('↓ Lecture notes · PDF','↓ Конспект · PDF')}</a>`;
const exerciseLink20=i=>`<a href="exercises/${file20(i,'exercise','ipynb')}" download>↓ ${L('Exercise','Вправа')} .ipynb</a>`;
function notes18(root,i){
 const a=chapters13[i],b=argumentsByTopic[i];
 root.innerHTML=`<div class="sheet20"><div><small>${L('Lesson','Урок')} ${pad(i+1)} · ${lang?'UA':'EN'} · ${3+procedures.filter(p=>p.i===i).length} ${L('pages','стор.')}</small><h3>${titles[i][lang]}</h3>
 <span>${L('Theory, proof, worked algorithms, examples and exercises with answers.','Теорія, доведення, алгоритми з обчисленнями, приклади та вправи з відповідями.')}</span>
 <div class="line18">${pdfLink20(i,L('↓ Download PDF','↓ Завантажити PDF'))}${exerciseLink20(i)}</div></div><b aria-hidden="true">${pad(i+1)}</b></div>
 <div class="read18"><h3>${a[0][lang]}</h3><p>${a[1][lang]}</p><p>${a[2][lang]}</p>${mathBlock(a[3])}
 <details><summary>${b[0][lang]}</summary><p>${b[1][lang]}</p>${b.slice(2,5).map(s=>'<p>'+s[lang]+'</p>'+mathBlock(s[2])).join('')}</details>
 <details><summary>${L('Worked example','Приклад')}</summary><p>${a[7][lang]} ${a[8][lang]}</p>${mathBlock(a[9])}<p>${a[10][lang]}</p></details>
 <div class="line18">${link18(i,'book')} ${link18(i,'drill')}</div></div>`
}

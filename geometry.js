// The same numerical models feed the small geometric figures and the full lab.
const shade16=['#6edfff','#ffbf79','#72f0bb'];
const snap16=(i,v)=>{const a=labs[i];return Number.isFinite(v)?+Math.min(a[5],Math.max(a[4],a[4]+Math.round((v-a[4])/a[6])*a[6])).toPrecision(12):walks16[i].v};
const val16=n=>typeof n==='number'?(Math.abs(n)<.0001&&n!==0||Math.abs(n)>=1e5?n.toExponential(2):String(+n.toPrecision(5))).replace(/-/g,'−'):n;
function power16(b,k,angle=45){
 const a=angle*Math.PI/180,dx=Math.abs(angle)===90?0:Math.cos(a),dy=Math.sin(a);
 const y=dy*(b/4)**k,len=Math.hypot(dx,y),x=dx/len,z=y/len;
 return {x,z,angle:Math.atan2(z,x)*180/Math.PI,t:dx?Math.abs(y/dx):Infinity,R:4*x*x+b*z*z}
}
function guidedData16(i,v,k=7,angle=45){
 const d=compute(i,v);
 if(i===9){
  const f=n=>power16(v,n,angle);
  const n=Math.max(15,k);
  d.series[0].pts=seq(n+1,j=>[j,f(j).R]);d.series[1].pts=[[0,4],[n,4]];
  d.stats=[['b/4',v/4],['k',k],['λ̂',f(k).R],['|tan θ|',Number.isFinite(f(k).t)?f(k).t:'∞']];
  d.focus16=k;d.line=k
 }
 return d
}
function geometry16(i,v,k,angle,j){
 const [A,B,C]=shade16,F='#e3efff',G='#a0bfeb',D='#29476d',M='#cbb6ff',pi=Math.PI,abs=Math.abs;
 const {series,stats,line,band,heat}=guidedData16(i,v,k,angle);
 const p=n=>series[n].pts,h=n=>stats[n][1],r=n=>+n.toFixed(3),at=(x,y)=>r(x)+','+r(y);
 let svg='',values=[],legend=[],title='';
 const path=(ps,c=A,w=3,fill='none',opacity=1,dash='')=>{
  if(ps.length)svg+=`<path d="M${ps.map(pt=>at(...pt)).join('L')}${fill==='none'?'':'Z'}" stroke="${c}" stroke-width="${w}" fill="${fill}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}"/>`
 };
 const ln=(a,b,c=G,w=1.3,dash='')=>path([a,b],c,w,'none',1,dash);
 const dot=([x,y],c=B,size=4)=>{svg+=`<circle cx="${r(x)}" cy="${r(y)}" r="${size+4}" fill="${c}" opacity=".12"/><circle cx="${r(x)}" cy="${r(y)}" r="${size}" stroke="#101f3c" stroke-width="1.3" fill="${c}"/>`};
 const txt=(x,y,t,c=F,anchor='middle',size=14)=>{svg+=`<text x="${r(x)}" y="${r(y)}" fill="${c}" text-anchor="${anchor}" font-size="${size}">${esc(t)}</text>`};
 const box=(x,y,w,h,c,o=.2,rad=4)=>{svg+=`<rect x="${r(x)}" y="${r(y)}" width="${r(Math.max(0,w))}" height="${r(Math.max(0,h))}" fill="${c}" rx="${rad}" opacity="${o}"/>`};
 const arrow=([x,y],[u,z],c,w=3)=>{
  const d=Math.hypot(u-x,z-y),a=Math.atan2(z-y,u-x);
  ln([x,y],[u,z],c,w);
  if(d>12)for(const b of [a-.44,a+.44])ln([u,z],[u-10*Math.cos(b),z-10*Math.sin(b)],c,w)
 };
 const map=(a,b,c,d,equal=false)=>{
  let sx=364/(b-a),sy=170/(d-c);
  if(equal)sx=sy=Math.min(sx,sy);
  const xy=(u,z)=>[222+(u-(a+b)/2)*sx,111-(z-(c+d)/2)*sy];
  const axisX=Math.min(b,Math.max(a,0)),axisY=Math.min(d,Math.max(c,0));
  ln(xy(a,axisY),xy(b,axisY),G);ln(xy(axisX,c),xy(axisX,d),G);
  return xy
 };
 const graph=(q,pts,c,w=2.8,dash='')=>path(pts.map(pt=>q(...pt)),c,w,'none',1,dash);
 const row=(n,a,b,c)=>{values=[a,b,c];legend=n};
 const grid=()=>{for(let x=12;x<440;x+=30)ln([x,8],[x,210],D,.6);for(let y=21;y<211;y+=30)ln([12,y],[432,y],D,.6)};
 grid();
 if(i===0){
  const a=1+Math.floor(.3/h(0))*h(0),b=a+h(0),u=55+330*(1.3-a)/h(0);
  ln([55,122],[385,122],F,2);ln([220,69],[220,160],G,1.5,'3 4');
  for(const [x,n] of [[55,a],[385,b]]){
   dot([x,122],n===h(1)?C:B,6);txt(x,153,n,n===h(1)?C:B);
  }
  ln([u,106],[h(1)===a?55:385,106],C,4);dot([u,122],A,6);
  txt(u,78,'x = 1.3',A);txt(220,38,L('One binary interval','Один двійковий інтервал'));
  row(['h','a','|e|'],h(0),a,h(2))
 }else if(i===1||i===6||i===7||i===15){
  let rows;
  if(i===1){
   rows=[['h',h(0),A],['a',Math.sqrt(1+h(0))-1,B],['b',h(0)/(Math.sqrt(1+h(0))+1),C]];
   row(['h','a/b','|a/b − 1|'],h(0),h(1),h(2))
  }else if(i===6){
   rows=[['a',h(0),A],['1/a',h(1),B],['m₂',h(2),C]];
   row(['m₁','m₂','m₁/m₂'],h(1),h(2),h(1)/h(2))
  }else if(i===7){
   const F=2*v**3/3,S=2*v*v;
   rows=[['LU',F,A],['10 × LU',10*(F+S),B],['LU + 10S',F+10*S,C]];
   row(['F','10 S','F+10 S'],F,10*S,F+10*S)
  }else{
   rows=[['h²',h(0)**2,A],['2ε/h',2e-15/h(0),B],['E',h(0)**2+2e-15/h(0),C]];
   row(['h²','2ε/h','E(h)'],...rows.map(t=>t[1]))
  }
  // Reserve a column for scientific notation even at the largest phone label size.
  const left=106,span=196,base=i===6?left+span/2:left;
  const scale=n=>base+span*(i===6?Math.log10(n)/30:i===15?(Math.log10(n)+32)/34:n/Math.max(...rows.map(t=>t[1])));
  txt(220,28,i===6||i===15?'log₁₀':i===7?L('Operations','Операції'):L('Same scale','Спільний масштаб'),G);
  rows.forEach(([name,n,c],m)=>{
   const y=62+m*54,end=scale(n);
   txt(96,y+6,name,c,'end');box(left,y-9,span,18,F,.06);
   box(Math.min(base,end),y-9,Math.abs(end-base),18,c,.72);dot([end,y],c,3.4);txt(431,y+6,val16(n),F,'end',13)
  })
 }else if(i===2){
  const q=map(0,1,0,1),f=x=>v*x*(1-x);
  graph(q,curve(0,1,f,90),A);ln(q(0,0),q(1,1),G,1.4,'5 5');
  let x=.21;const ps=[q(x,0)];
  for(let t=0;t<12;t++){ps.push(q(x,f(x)),q(f(x),f(x)));x=f(x)}
  path(ps,B,1.65);dot(q(x,x),C);txt(46,20,'g(x)',A);txt(410,212,'x');txt(318,28,'y = x',G);
  row(['s','g′(s)','e₁'],1-1/v,2-v,f(.21)-(1-1/v))
 }else if(i===3||i===27){
  const std=i===3,root=std?Math.SQRT2:3;
  for(let m=0;m<3;m++){
   const n=[0,Math.floor(v/2),v][m],{band:[a,b]}=compute(i,n),y=40+m*62,u=66+(root-a)/(b-a)*322;
   txt(10,y+6,'k='+n,G,'start',13);
   box(66,y-6,322,12,shade16[m],.36);ln([66,y],[388,y],shade16[m],2);
   dot([227,y],B,4);dot([u,y],C,5);
   txt(66,y+27,val16(a),F,'start',13);txt(388,y+27,val16(b),F,'end',13)
  }
  txt(210,220,L('Midpoint','Середина'),B,'end');txt(238,220,std?'√2':'x* = 3',C,'start');
  const w=band[1]-band[0];row(std?['w','w/2','|m − √2|']:['ρ','w','(w/2)²'],std?w:(Math.sqrt(5)-1)/2,std?w/2:w,std?abs(line-root):w*w/4)
 }else if(i===4||i===5){
  const [[x,y],[z]]=p(2),m=i===4?2*x:(p(1)[1][1]-p(1)[0][1])/(p(1)[1][0]-p(1)[0][0]);
  const q=map(.75,2.18,-1.7,2.9),lo=Math.max(.75,z-1.6/m),hi=Math.min(2.16,z+2.8/m);
  graph(q,curve(.75,2.16,x=>x*x-2),A);ln(q(lo,m*(lo-z)),q(hi,m*(hi-z)),B,2.6);
  ln(q(x,0),q(x,y),G,1.5,'4 4');dot(q(x,y),A);
  if(i===5){const a=p(1)[0][0]+.1;dot(q(a,a*a-2),B)}
  dot(q(z,0),C,5);txt(q(z,0)[0],q(z,0)[1]+26,'xₙ₊₁',C);txt(48,20,'x² − 2',A,'start');
  row([i===4?'f′':'m','xₙ₊₁','f(xₙ₊₁)'],m,z,z*z-2)
 }else if(i===8){
  const q=map(0,5,-.2,1.7);
  ln(q(0,1.25),q(5,0),A,2.4);ln(q(0,4/3),q(4,0),B,2.4);
  let x=0,y=0;const pts=[q(0,0)];
  for(let n=0;n<8;n++){x+=v*((5-y)/4-x);pts.push(q(x,y));y+=v*((4-x)/3-y);pts.push(q(x,y))}
  path(pts,C,2);dot(q(1,1),M);dot(pts.at(-1),C);
  txt(415,24,'4x + y = 5',A,'end');txt(415,46,'x + 3y = 4',B,'end');
  row(['x₁','y₁','‖r₈‖'],v*5/4,v*(4-v*5/4)/3,Math.hypot(4*x+y-5,x+3*y-4))
 }else if(i===9){
  const f=power16(v,k,angle),u=power16(v,0,angle),phi=f.angle*pi/180;
  const o=[127,112],P=(x,y,r=84)=>[127+r*x,112-r*y];
  for(const [rx,ry,c] of [[84,84,G],[84,84*v/4,A]]){
   svg+=`<ellipse cx="127" cy="112" rx="${rx}" ry="${ry}" fill="${c}" fill-opacity=".045" stroke="${c}" stroke-width="1.7"/>`
  }
  ln([23,112],[239,112],G);ln([127,12],[127,214],G);
  txt(233,103,'e₁',F);txt(111,22,'e₂',F);
  for(let n=1;n<Math.min(k,41);n++){const d=power16(v,n,angle);ln(o,P(d.x,d.z),D,1.25)}
  const arc=seq(32,n=>P(Math.cos(phi*n/31),Math.sin(phi*n/31),34));
  path([o,...arc],B,1,B,.28);
  arrow(o,P(u.x,u.z),A,2.6);dot(P(u.x,u.z),A,6);
  arrow(o,P(f.x,f.z),B,3.1);
  txt(259,43,'A / 4',A,'start',16);txt(259,73,'v₀   '+angle+'°',A,'start',16);
  txt(259,106,'k = '+k,F,'start',19);txt(259,137,'θ   '+val16(f.angle)+'°',B,'start',16);
  const series=seq(Math.max(k,15)+1,n=>power16(v,n,angle).R),min=Math.min(3.99,...series);
  const Q=n=>[272+146*n/(series.length-1),163+39*(4-series[n])/(4-min)];
  ln([272,163],[418,163],G,1,'3 4');path(series.map((_,n)=>Q(n)),C,2.3);dot(Q(k),C);
  row(['b / 4','|tan θ|','Rₖ'],v/4,Number.isFinite(f.t)?f.t:'∞',f.R)
 }else if(i===10){
  const q=map(-3.5,3.5,-1.7,3.2,true);
  graph(q,p(0),A);ln(q(-1.6,-1.6),q(3,3),G,1.6);
  graph(q,p(2),B,2);p(2).slice(0,3).forEach((s,n)=>dot(q(...s),n===0?A:B));
  dot(q(1,1),C);txt(20,33,'x² + y² = 2',A,'start');txt(20,56,'x = y',G,'start');txt(410,197,'(1, 1)',C,'end');
  row(['a','a₁','a₆'],v,h(0),h(1))
 }else if(i===11){
  const q=map(0,32,-10,10);ln(q(0,0),q(32,0),G);
  graph(q,p(1),B);graph(q,p(2),A);ln(q(v,-10),q(v,10),C,1.4,'3 4');
  dot(q(v,0),C);if(v>1){dot(q(v,h(1)),B);dot(q(v,h(2)),A)}
  txt(23,23,'x±');txt(419,132,'ρ');txt(104,45,'ρ = 1',G);
  row(['z±','x₊','x₋'],v>1?v-1:'—',h(1),h(2))

 }else if(i===12||i===13||i===14){
  let q;
  if(i===12){
   const all=p(1).map(t=>t[1]);q=map(-1,1,Math.min(-.15,...all),Math.max(1.1,...all));
   graph(q,p(0),A);graph(q,p(1),B);graph(q,p(2),C,2,'5 4');
   p(3).forEach(t=>dot(q(...t),B,3));
   const mid=p(1)[270][1];ln(q(.5,mid),q(.5,4/29),F,1.5,'3 4');dot(q(.5,mid),B);dot(q(.5,4/29),A);
   row(['f(½)','Pᵤ(½)','P꜀(½)'],4/29,mid,p(2)[270][1])
  }else if(i===13){
   q=map(0,2,-2.15,2.15);graph(q,p(1),A,2.4,'6 5');graph(q,p(0),B);
   p(2).forEach(t=>dot(q(...t),F));ln(q(.5,v/2),q(.5,h(1)),C,4);
   dot(q(.5,h(1)),B);dot(q(.5,v/2),A);row(['L(½)','S(½)','S − L'],v/2,h(1),h(1)-v/2)
  }else{
   q=map(0,4,-2.2,10.2);
   graph(q,compute(14,5).series[0].pts,A,2.2,'4 4');
   series.slice(2).forEach(s=>graph(q,s.pts,C,1.75));
   graph(q,p(0),B);p(1).forEach(t=>dot(q(...t),F));dot(q(1,h(0)+h(1)),C,5);
   row(['Δȳ','Δm','ŷ(1)'],(v-5)/5,(v-5)/5,h(0)+h(1))
  }
  txt(419,211,'x',F);txt(23,23,'y',F)
 }else if(i===16||i===17){
  const q=map(0,i===16?pi:1,0,1.07);
  if(i===16){
   series.slice(0,-1).forEach((s,n)=>path(s.pts.map(t=>q(...t)),B,1.4,B,n%2?.29:.45));
   graph(q,p(v),A);row(['h','Tₙ','I − Tₙ'],pi/v,h(1),2-h(1));txt(404,216,'π')
  }else{
   const y=p(1);path([q(0,0),...p(0).map(t=>q(...t)),q(1,0)],A,0,A,.18);
   graph(q,p(0),A);for(const [x,z] of y){ln(q(x,0),q(x,z),G,.75);dot(q(x,z),B,y.length>45?1.9:3)}
   txt(404,216,'1');row([L('Nodes','Вузли'),'S','|I − S|'],y.length,h(1),h(3))
  }
  txt(35,216,'0');txt(25,44,'1')
 }else if(i===18||i===19||i===21||i===23||i===28||i===29){
  const cp=i===18?p(1).filter((_,n)=>n<=Math.max(4,Math.ceil(2/v))):null;
  const pts=cp||series.flatMap(s=>s.pts),xs=pts.map(t=>t[0]),ys=pts.map(t=>t[1]);
  const a=Math.min(...xs),b=Math.max(...xs),c=Math.min(i===29?1:0,...ys),d=Math.max(1/3,...ys);
  const q=map(a,b,c-.05*(d-c),d+.05*(d-c));
  if(i===29)path([...p(0),...p(1).slice().reverse()].map(t=>q(...t)),C,0,C,.17);
  series.forEach((s,m)=>{
   let pts=cp?(m?cp:curve(0,b,t=>Math.exp(-2*t),120)):s.pts;
   const hue=i===29?[C,C,B,A][m]:[A,B,C,M][m];
   if(s.style!=='dots')graph(q,pts,hue,s.style==='dash'?1.4:2.5,s.style==='dash'?'4 4':'');
   if(pts.length<=25)pts.forEach(t=>dot(q(...t),hue,pts.length>10?2.6:3.6))
  });
  txt(36,20,val16(d),F,'start');txt(406,217,val16(b),F,'end');txt(220,217,i===29?'N':i===23||i===28?'k':'t',G);
  if(i===18){const n=Math.min(cp.length-1,Math.max(1,Math.round(1/v)));dot(q(...cp[n]),C,5);row(['R','t','yₙ'],h(0),cp[n][0],cp[n][1])}
  if(i===19)row(['e²','Euler','RK4'],Math.exp(2),p(1).at(-1)[1],p(3).at(-1)[1]);
  if(i===21)row(['y(1)','F(s)','s₁'],h(0),h(1),v-h(1));
  if(i===23)row(['Gₑ','Gᵢ','G꜀ₙ'],h(0),h(1),h(2));
  if(i===28)row(['1−η','1−9η','q'],h(0),h(1),Math.max(abs(h(0)),abs(h(1))));
  if(i===29)row(['Iₙ','1/3','SE'],h(0),1/3,Math.sqrt(4/(45*v)))
 }else if(i===20){
  const xs=p(1).map(s=>s[0]),ys=p(1).map(s=>s[1]);
  const q=map(Math.min(-2.2,...xs),Math.max(2.2,...xs),Math.min(-1.15,...ys),Math.max(1.15,...ys),true);
  graph(q,p(0),A,2.3,'5 4');graph(q,p(1),B);
  if(v<50)p(1).forEach(pt=>dot(q(...pt),B,3));
  arrow(q(0,0),q(...p(1).at(-1)),C);dot(q(0,0),F);dot(q(...p(1).at(-1)),C);txt(24,35,'Verlet',B,'start');
  row(['h','|Δr|','|ΔE|'],h(0),h(1),h(2))
 }else if(i===22){
  heat.forEach((s,m)=>s.forEach((z,n)=>{
   const f=Math.sqrt(z/100),x=67+10.6*n,y=11+10.6*m;
   box(x,y,10,10,`hsl(${212-174*f} 84% ${20+48*f}%)`,1,1.5);
   if(n===9&&m===9)dot([x+5,y+5],F,3)
  }));
  txt(296,62,'T = 100',B,'start',16);txt(296,98,'19 × 19',G,'start',16);txt(296,137,'k = '+v,F,'start',19);
  row(['u₁,₉','d','u₉,₉'],heat[1][9],9,h(0))
 }else if(i===24||i===25){
  const q=map(-3.6,3.6,-2.5,2.5,true);
  if(i===24){
   const d=p(3)[0];graph(q,p(0),G,2,'6 5');arrow(q(0,0),q(2,1),A);arrow(q(0,0),q(...d),B);graph(q,p(2),C);dot(q(...d),B);
   txt(313,73,'b',A);row(['d','‖r‖','qᵀr'],h(0),h(1),0)
  }else{
   graph(q,p(0),G,1.8,'4 4');path(p(1).map(t=>q(...t)),A,2.6,A,.14);
   graph(q,p(2),B);arrow(q(0,0),q(0,v),C);dot(q(0,v),C);
   row(['κ₂','σ₂','Δx₂'],h(2),v,v?.01/v:'—')
  }
 }else if(i===26){
  const q=map(-.15,2.1,-.35,1.15),sol=p(2)[0];
  for(const a of [.15,.3,.5,.7,.95,1.24,1.54])graph(q,seq(100,n=>[1+a*Math.cos(n*2*pi/99),sol[1]+a*Math.sin(n*2*pi/99)/Math.sqrt(v)]),D,1.4);
  graph(q,p(1),B);p(1).forEach(t=>dot(q(...t),B,3));graph(q,p(0),A);p(0).forEach(t=>dot(q(...t),A));
  dot(q(...sol),C);txt(24,20,'CG',A,'start');txt(415,20,'SD',B,'end');
  row(['α','r₁,₂','‖r₈‖'],2/(1+v),(1-v)/(v+1),h(1))
 }
 const text=legend.map((s,n)=>s+' = '+val16(values[n])).join(', ');
 const notes=legend.map((s,n)=>`<span class="tone16-${n}" ${n===j?'data-current=""':''}><small>${esc(s)}</small><b>${esc(val16(values[n]))}</b></span>`).join('');
 return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 228" role="img" aria-label="${esc(titles[i][lang]+' · '+text)}">${svg}</svg>`,notes,values}
}

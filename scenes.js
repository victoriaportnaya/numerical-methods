// Each scene is a function of a continuous timeline. Samples at 0,1,2,3 are the four stops.
function scene(i,t){
 const C='#63caff',G='#ffda67',R='#ff877e',M='#58e9c5',P='#c197ff',F='#edf4ff',D='#afc3cf',K='#090f49';
 const {sin,cos,atan2,abs,min,max,hypot,sqrt,PI,pow}=Math,num=x=>Math.round(x*100)/100;
 const rnd=(x,d=3)=>String(+x.toFixed(d)).replace('-','−');
 const step=(a,b)=>min(1,max(0,(t-a)/(b-a))),mix=(a,b,u)=>a+(b-a)*u;
 const between=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)];
 const phase=(a,b)=>{let u=step(a,b);return u*u*(3-2*u)};
 const track=vs=>{const j=min(vs.length-2,Math.floor(t));return mix(vs[j],vs[j+1],phase(j,j+1))};
 let svg='<rect width="640" height="338" fill="'+K+'"/>';
 const pt=v=>v.map(num).join(',');
 function line(a,b,c=D,w=2,alpha=1,dash=''){svg+=`<path d="M${pt(a)}L${pt(b)}" stroke="${c}" stroke-width="${w}" opacity="${num(alpha)}" stroke-linecap="round"${dash?' stroke-dasharray="'+dash+'"':''}/>`}
 const guide=(a,b,c=D)=>line(a,b,c,1.7,.8,'6 6');
 function poly(ps,c=C,w=3,alpha=1,fill=false){
  svg+=`<path d="M${ps.map(pt).join('L')}${fill?'Z':''}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" opacity="${num(alpha)}" fill="${fill?c:'none'}"/>`
 }
 function box(x,y,w,h,c,opacity=.16){poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c,0,opacity,true)}
 function circ(p,r,c,a=1){svg+=`<circle cx="${num(p[0])}" cy="${num(p[1])}" r="${num(r)}" fill="${c}" opacity="${num(a)}"/>`}
 function dot(p,c=G,r=5.2){circ(p,r+6,c,.14);circ(p,r+1.4,K);circ(p,r,c)}
 function text(p,s,c=F,size=21,anchor='middle',italic=false){
  svg+=`<text x="${num(p[0])}" y="${num(p[1])}" text-anchor="${anchor}" font-size="${Math.max(21,size)}" font-style="${italic?'italic':'normal'}" fill="${c}" stroke="${K}" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${esc(s)}</text>`
 }
 const top=(a,b='')=>{text([26,32],a,C,22,'start');if(b)text([614,32],b,G,22,'end')};
 const base=(s,c=F)=>text([320,319],s,c,21);
 function arrow(a,b,c,w=3.8){
  const th=atan2(b[1]-a[1],b[0]-a[0]),s=min(14,hypot(b[0]-a[0],b[1]-a[1])*.5);
  const tip=z=>[b[0]-s*cos(th+z),b[1]-s*sin(th+z)];
  line(a,tip(0),c,w);poly([b,tip(.42),tip(-.42)],c,1,1,true)
 }
 const curve=(f,a,b,n=90)=>seq(n+1,j=>f(a+(b-a)*j/n));
 const ellipse=(p,a,b,c,w=2.4,alpha=1)=>poly(curve(u=>[p[0]+a*cos(u),p[1]+b*sin(u)],0,2*PI,108),c,w,alpha);
 function grid(x0=320,y0=170,dx=54,dy=dx){
  for(let k=Math.ceil((30-x0)/dx);k*dx+x0<=610;k++)line([k*dx+x0,53],[k*dx+x0,283],D,k?1:1.6,k?.16:.73);
  for(let j=Math.ceil((53-y0)/dy);j*dy+y0<=283;j++)line([30,j*dy+y0],[610,j*dy+y0],D,j?1:1.6,j?.16:.73)
 }
 const frame=(ox,oy,sx,sy=sx)=>(x,y)=>[ox+sx*x,oy-sy*y];
 const graph=(q,f,a,b,c=C,w=3.6,alpha=1)=>poly(curve(x=>q(x,f(x)),a,b),c,w,alpha);
 const right=(q,a,b,angle=0)=>{let p=q(a,b),u=11*cos(angle),v=11*sin(angle);poly([[p[0]+u,p[1]-v],[p[0]+u-v,p[1]-v-u],[p[0]-v,p[1]-u]],M,2)};
 if(i===0){
  const x=track([.08,.36,.5,.82]),a=100,b=540,y=178,px=mix(a,b,x),closest=x<=.5?a:b;
  top('p = 4     ·     [1, 2]', 'h = 1/8');
  line([42,y],[598,y],D);box(a,115,220,126,C,.12);box(320,115,220,126,P,.12);
  guide([320,78],[320,263],F);
  for(const [v,s] of [[a,'1.000₂'],[b,'1.001₂']]){line([v,155],[v,201],C,3);dot([v,y],C,7);text([v,233],s,C,24)}
  arrow([px,107],[px,157],G);text([px,91],'x = '+rnd(1+x/8,5),G);
  line([closest,191],[px,191],G,4);dot([px,y]);text([320,274],'1 + h/2',D);
  base('|fl(x) − x| = '+rnd(min(x,1-x)/8,5)+'  ≤  0.0625',M)
 }else if(i===1||i===15){
  const h=i===1?track([.48,.29,.13,.04]):.48*2**(-t),a=i===1?1:1-h,b=1+h;
  const q=frame(-114,257,434,55),f=x=>x**3,s=(f(b)-f(a))/(b-a);
  grid(320,257,108.5,55);graph(q,f,.39,1.535,C);
  graph(q,x=>1+3*(x-1),.6,1.55,M,2.6);
  graph(q,x=>f(a)+s*(x-a),max(.4,a-.1),min(1.535,b+.1),G,3.2);
  line(q(a,f(a)),q(b,f(a)),P,2.8);line(q(b,f(a)),q(b,f(b)),R,2.8);
  dot(q(a,f(a)));dot(q(b,f(b)));dot(q(1,1),C,3.6);
  top('f(x) = x³','h = '+rnd(h,4));base((i===1?'Δf / Δx':'D₀ f')+' = '+rnd(s,5)+'      →      f′(1) = 3',G)
 }else if(i===2){
  const q=frame(122,281,340,222),g=x=>2.8*x*(1-x),a=1-1/2.8;
  grid(122,281,85,55.5);graph(q,g,0,1,C);line(q(0,0),q(1,1),D);dot(q(a,a),M);
  let x=.19,path=[q(x,0)];for(let j=0;j<10;j++){let y=g(x);path.push(q(x,y),q(y,y));x=y}
  let z=2+6*t,j=Math.floor(z);const points=path.slice(0,j+1);if(j<20)points.push(between(path[j],path[j+1],z-j));
  poly(points,G,2.5);dot(points.at(-1));top('g(x) = 2.8x(1 − x)','n = '+Math.floor(z/2));
  text([490,67],'y = x',D,19,'start');text([470,206],'a ≈ 0.643',M,20,'start');base('g′(a) = −0.8')
 }else if(i===3||i===4||i===5){
  const q=frame(-285,204,421,65),f=x=>x*x-2,root=sqrt(2);
  grid(136,204,105.25,65);graph(q,f,.80,2.055,C);dot(q(root,0),M);
  top('f(x) = x² − 2',i===3?'[1, 2]':i===4?'f′(x) = 2x':'x₀ = 1,   x₁ = 2');
  if(i===3){
   const a=track([1,1,1.25,1.375]),b=track([2,1.5,1.5,1.5]),m=(a+b)/2;
   box(q(a,0)[0],54,(b-a)*421,225,C,.17);
   for(let u of [a,b]){line(q(u,0),q(u,f(u)),C,2);dot(q(u,f(u)),C,4.4)}
   line(q(m,-1.03),q(m,2.25),G,2.2);dot(q(m,f(m)));base('m = '+rnd(m,4)+'      ·      (b − a)/2 = '+rnd((b-a)/2,5),G)
  }else{
   const u=phase(1,2),a=i===4?2-.5*u:mix(1,2,u),b=i===4?a:mix(2,4/3,u);
   const s=i===4?2*b:a+b,z=b-f(b)/s;
   const left=max(.8,z-1.04/s),end=min(2.02,z+2.18/s);
   const sweep=phase(0,1);
   graph(q,x=>s*(x-z),mix(b-.065,left,sweep),mix(b+.012,end,sweep),G,2.8);
   guide(q(b,0),q(b,f(b)));dot(q(b,f(b)),C);
   if(i===5)dot(q(a,f(a)),C);
   line(q(z,0),q(z,mix(0,f(z),phase(0,1)+phase(2,3)-u)),G,2.6);
   if(t<1)dot(q(mix(b,z,sweep),s*(mix(b,z,sweep)-z)));else dot(q(z,0));
   if(t>2){
     const zoom=phase(2,3),e=abs(z-root),scale=mix(421,135/e,zoom);
     const bx=mix(q(root,0)[0],z>root?64:199,zoom),by=mix(204,97,zoom),endX=bx+(z-root)*scale;
     if(zoom>.95){
       text([132,68],'|z − √2| ≈ '+rnd(e,6),F,19);
       text([bx,128],'√2',M,19);text([endX,128],rnd(z,6),G,19)
     }
     line([bx,by],[endX,by],F,2.5);dot([bx,by],M);dot([endX,by],G)
   }
   base('x = '+rnd(b,5)+'      →      z = '+rnd(z,6),G)
  }
   const center=q(root,0);
   guide([center[0]+6,center[1]+6],[center[0]+54,243],M);
   text([center[0]+59,251],'√2',M,22,'start');
 }else if(i===6){
  const q=frame(161,231,127,64),p=phase(0,3),m=p/3;
  grid(161,231,127,64);graph(q,x=>5-3*x,.79,1.87,C);
  graph(q,x=>(5-5*m-(1-3*m)*x)/(2-m),max(-.88,-.35+.5*p),3.42,G);
  dot(q(1,2),M,6);text([313,79],'(1, 2)',M,21,'start');
  top('3x + y = 5','m = '+rnd(m,4));base('('+rnd(1-3*m)+')x + ('+rnd(2-m)+')y = '+rnd(5-5*m),G)
 }else if(i===7||i===20||i===24){
  const q=frame(297,216,57,57),o=q(0,0);grid(297,216,57);
  if(i===7){
    const u=phase(0,1.48),v=phase(1.48,3),f=(x,y)=>{const a=x+u*(x+y),b=y*(1+.45*u);return q(a,b+.45*v*a)};
    for(let j=0;j<=6;j++){
      const z=j/6;line(f(0,z),f(1,z),C,j===0?2:1.2,.65);line(f(z,0),f(z,1),M,j===0?2:1.2,.65)
    }
    poly([o,f(1,0),f(1,1),f(0,1)],C,0,.14,true);
    arrow(o,f(1,0),C);arrow(o,f(0,1),M);dot(f(1,1));
    top('A = LU',t<1.5?'U':'L');base('U(x,y) = (2x + y, 1.45y)     ·     L(x,y) = (x, y + 0.45x)')
  }else if(i===20){
    const k=phase(0,1),d=phase(1,2),z=phase(2,3),r=[1-.125*d,.5*d],f=.25*z/hypot(...r)**3,w=[-.25*k-f*r[0],1-f*r[1]];
    const proj=([x,y])=>q(1.73*x,1.73*y),a=proj(r),b=proj(w),c=proj([r[0]+w[0],r[1]+w[1]]);
    poly([o,a,c,b],M,0,.15,true);guide(a,c);guide(b,c);arrow(o,a,C);arrow(o,b,G);
    text([a[0]+16,a[1]+5],'r',C,24);text([b[0]-15,b[1]-3],'v',G,24);
    top('μ = 1    ·    h = 0.5','|r × v| = '+rnd(abs(r[0]*w[1]-r[1]*w[0])));
    base('v + ½ha    →    r + hv    →    v + ½ha',M)
  }else{
    const p=phase(.55,2.7);
    const tr=frame(332,207,38,38),v=tr(3,4),j=tr(-5,0),n=tr(-1,2),o2=tr(0,0);
    svg='<rect width="640" height="338" fill="'+K+'"/>';grid(332,207,38);
    guide(tr(.97,-1.94),tr(-1.96,3.92),M);guide(v,j);line(o2,v,C,3,.66);line(o2,j,D,2,.55);
    dot(v,C);dot(j,M);dot(n,F,3);arrow(o2,between(v,j,p),G);
    text([v[0]+15,v[1]+7],'(3, 4)',C,21,'start');text([j[0]-8,j[1]+31],'(−5, 0)',M,21);
    top('H = I − 2P','‖x‖ = ‖Hx‖ = 5');base('x    →    x − 2Px',G)
  }
 }else if(i===8){
   const q=frame(306,160,103,103),path=[[0,0]];
   for(let k=0;k<4;k++){const [a,b]=path.at(-1);path.push([(5-b)/4,(4-a)/3])}
   const f=([x,y])=>q(x-1,y-1),z=t,j=Math.floor(z),v=between(path[j],path[j+1],z-j);
   grid(306,160,51.5);
   graph(q,x=>-4*x,-.28,.25,C);graph(q,x=>-x/3,-2.8,2.9,P);
   for(let k=0;k<=j;k++){let d=103*(1/3)**k;poly([[306-d,160-d],[306+d,160-d],[306+d,160+d],[306-d,160+d],[306-d,160-d]],M,1.8,.65)}
   const trail=path.slice(0,j+1).concat([v]).map(f);poly(trail,G,2.3);trail.forEach(p=>dot(p,G,3.6));dot(f(v),G,5);
   guide([317,153],[434,86],D);text([445,91],'(1, 1)',F,22,'start');top('q = 1/3','k = '+j);
   base('x = ('+rnd(v[0])+',  '+rnd(v[1])+')',G)
 }else if(i===9){
   const q=frame(234,248,196),a=2**(-t),n=hypot(1,a),p=q(1/n,a/n);
   grid(234,248,49);poly(curve(z=>q(cos(z),sin(z)),0,PI/2),D,1.5);
   for(let k=0;k<t;k++){const d=2**(-k),r=hypot(1,d);line(q(0,0),q(1/r,d/r),C,2,.48)}
   guide(p,q(1/n,0));line(q(0,0),q(1/n,0),M,3.5);arrow(q(0,0),p,G);
   text([451,267],'v₁',M);text([210,70],'v₂',C);top('A = diag(2, 1)','|c₂ / c₁| = '+rnd(a));base('v = ('+rnd(1/n,4)+', '+rnd(a/n,4)+')',G)
 }else if(i===10){
   const q=frame(212,270,103),a=track([2,1.25,1.025,1.00030487805]),z=(a+1/a)/2;
   grid(212,270,103);poly(curve(t=>q(sqrt(2)*cos(t),sqrt(2)*sin(t)),-.1,1.68),C,3.5);
   line(q(0,0),q(2.1,2.1),M,2);dot(q(1,1),M);
   const c=2*z;line(q(.48,c-.48),q(c-.1,.1),G,2.5);
   arrow(q(a,a),q(z,z),R);dot(q(a,a),R);dot(q(z,z),G);
   top('x² + y² = 2    ·    y = x','x = '+rnd(a,5));base('x + y = '+rnd(c,6),G)
 }else if(i===11){
   const q=frame(58,171,66,25),r=track([.3,1,2,7]),f=x=>sqrt((x-1)*8/3);
   grid(58,171,66,50);line(q(0,0),q(8.2,0),M,3);
   for(let s of [-1,1]){graph(q,x=>s*f(x),1,8.2,C);if(r>1)dot(q(r,s*f(r)))}
   line(q(r,-4.44),q(r,4.44),G,2);dot(q(r,0));guide([117,182],[98,209],D);text([88,230],'1',F);
   top('β = 8/3','ρ = '+rnd(r));base(r<=1?'x = 0':'x = 0,    ±'+rnd(f(r)),G)
 }else if(i===12||i===16||i===17){
   const q=frame(320,i===17?267:166,242,i===17?198:96),a=track([-.83,-.55,.33,.72]);
   grid(320,i===17?267:166,121,i===17?49.5:48);
   if(i===12){
     const f=x=>x**3;
     for(const s of [-1,1])poly(curve(z=>q(s*z,f(s*z)),0,1).concat([q(0,0)]),s===1?C:P,0,.12,true);
     graph(q,f,-1.04,1.04,C);graph(q,x=>x,-1.08,1.08,M,2.7);
     for(const x of [-1,0,1])dot(q(x,x),F,4);
     line(q(a,f(a)),q(a,a),G,4);dot(q(a,a));dot(q(a,f(a)));
     top('f(x) = x³     ·     p(x) = x','x = '+rnd(a));base('f(x) − p(x) = '+rnd(f(a)-a,5),G)
   }else if(i===16){
     const f=x=>.08+.88*x**3,g=x=>.08+.88*x;
     for(let s of [-1,1]){
       const part=curve(z=>q(s*z,f(s*z)),0,1).concat([q(0,.08)]);
       poly(part,s===1?R:M,0,.12+.36*phase(1,3),true)
     }
     graph(q,f,-1.035,1.035,C,3.8);
     graph(q,x=>f(x)+(g(x)-f(x))*phase(0,1),-1,1,G,2.8);
     for(const x of [-1,0,1]){dot(q(x,f(x)),G,4.8);text([q(x,0)[0],q(x,f(x))[1]+(x===-1?27:-14)],x?'1':'4',G,22)}
     top('f(x) = 0.08 + 0.88x³','1  :  4  :  1');base('−0.22  +  0.22  =  0',M)
   }else{
     const x=track([.26,.84,.48,1/sqrt(3)]),h=x*x;
     for(let s of [-1,1]){
       box(s<0?78:320,q(0,h)[1],242,198*h,s<0?P:M,.28);
       line(q(0,h),q(s,h),s<0?P:M,2.4);guide(q(x*s,0),q(x*s,h))
     }
     graph(q,z=>z*z,-1.02,1.02,C);
     for(let s of [-1,1]){dot(q(x*s,h));text([q(x*s,0)[0],293],s>0?'a':'−a',G)}
     top('f(x) = x²','a = '+rnd(x,5));base('2a² = '+rnd(2*h,6)+'       ·       I = 2/3',G)
   }
 }else if(i===13){
   const q=frame(320,249,226,162),w=phase(0,3),f=x=>{let d=1-abs(x);return d+w*(.5*d-.5*d**3)};
   grid(320,249,113,54);
   for(let s of [-1,1]){
     const col=s===1?M:C;graph(q,f,min(0,s),max(0,s),col,4);
     graph(q,x=>1-s*(1-w)*x,-.18,.18,G,2.6);dot(q(s,0),col);
     text(q(.7*s,.74),s===1?'S₂':'S₁',col,24)
   }
   dot(q(0,1));top('S(0) = 1','h = 1');base('S′(0⁻) = '+rnd(1-w)+'       ·       S′(0⁺) = '+rnd(w-1),G)
 }else if(i===14||i===26){
   if(i===14){
     const q=frame(138,270,68),x=track([.58,3.4,1.7,2]),a=q(x,.5*x),p=q(1,3);
     grid(138,270,68);line(q(-.4,-.2),q(5.2,2.6),C,3.5);arrow(q(0,0),p,M);arrow(q(0,0),a,C);line(a,p,G,3.4);dot(a,G);
     if(abs(x-2)<.04)right(q,2,1,Math.atan(.5));
     text([179,71],'y',M,25);text([a[0]+35,a[1]+19],'Ac',C);top('span (2, 1)','‖r‖ = '+rnd(hypot(x-1,x*.5-3)));
     base('r = ('+rnd(1-x)+', '+rnd(3-x/2)+')',G)
   }else{
     const q=frame(102,220,212,212),x=q(1,.25),o=q(0,0),m=q(.4,.4);
     for(let d of [.16,.32,.5,.68,.84,1.02])ellipse(x,d*212,d*106,C,1.6,.52);
     let b=between(o,m,phase(0,1.45)),v=between(m,x,phase(1.5,3));
     guide(o,m);guide(m,x);arrow(o,b,G);if(t>1.5)arrow(m,v,M);
     dot(x,R);dot(o,F,4);dot(b,G,4);
     top('A = diag(1, 4)','p₀ · Ap₁ = 0');base('(0, 0)     →     (0.4, 0.4)     →     (1, 0.25)',M)
   }
 }else if(i===18){
   const q=frame(84,270,238,192),f=x=>Math.exp(-x),n=[2,4,8,16][Math.floor(t)];
   grid(84,270,119,48);graph(q,f,0,2,C);
   const g=(n,x)=>{const h=2/n,k=min(n-1,Math.floor(x/h));return pow(1-h,k)*(1-x+k*h)};
   const a=phase(Math.floor(t),Math.floor(t)+1),m=n===16?n:2*n;
   const h=x=>mix(g(n,x),g(m,x),a);
   const pts=seq(m+1,j=>q(j*2/m,h(j*2/m)));
   poly(pts,G,2.8);pts.forEach((p,k)=>{if(k%2===0||n===16||a>.55)dot(p,G,3.2)});
   line(q(2,f(2)),q(2,h(2)),R,4);top('y′ = −y','n = '+n+(a>.02?' → '+m:''));base('|e(2)| = '+rnd(abs(f(2)-h(2)),5),R)
 }else if(i===19){
   const q=frame(91,527,830,263),a=phase(0,1),b=phase(1,2),c=phase(2,3);
   grid(91,264,104,52.6);
   graph(q,Math.exp,0,.56,C);guide(q(.5,1),q(.5,1.75));
   graph(q,x=>1+x,0,.5,G,2.5,.48);arrow(q(0,1),q(.5*a,1+.5*a),G);dot(q(.5,1.5),G);
   line(q(.5-.31*b,1.5-.465*b),q(.5+.09*b,1.5+.135*b),P,3.2);
   graph(q,x=>1+1.25*x,0,.5*c,M,3.6);dot(q(.5*c,1+.625*c),M);
   top('k₁ = 1     ·     k₂ = 1.5','h = 0.5');base('½(k₁ + k₂) = 1.25     →     y⁺ = 1.625',M)
 }else if(i===21){
   const q=frame(90,263,457,107),s=track([1.2,2.75,1.72,2]),f=(a,x)=>a*x-x*x;
   grid(90,263,114.25,53.5);
   for(let m of [1.2,2.75])graph(q,x=>f(m,x),0,1,D,2,.44);
   guide(q(0,1),q(1,1));guide(q(1,0),q(1,1.91));
   graph(q,x=>f(s,x),0,1,C,3.8);dot(q(1,1),M,6.6);
   line(q(1,1),q(1,s-1),G,3);dot(q(1,s-1),G,4.3);
   top('y(t) = st − t²','s = '+rnd(s));base('F(s) = y(1) − 1 = '+rnd(s-2,4),G)
 }else if(i===22){
   const q=frame(320,168,37,37);
   for(let k=-3;k<=3;k++){line(q(k,-3),q(k,3),D,1,.38);line(q(-3,k),q(3,k),D,1,.38)}
   for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){
    let r=abs(x)+abs(y),edge=max(abs(x),abs(y))===3;
    const p=q(x,y),u=phase(r-1,r);
    if(r&&u>0){let a=q(x?x-Math.sign(x):0,x?y:y-Math.sign(y));line(a,between(a,p,u),C,2.4,.9)}
    circ(p,edge?5:4,edge?P:D);if(!r||u>0)dot(p,!r?G:edge?P:C,4+u*3)
   }
   text([151,174],'M',G,29);guide([167,167],[296,167],G);text([507,174],'∂D',P,27);
   top('4M = u₁ + u₂ + u₃ + u₄');base('u₁ = u₂ = u₃ = u₄ = M',M)
 }else if(i===23){
   const q=frame(56,167,44,99);grid(56,167,44,49.5);
   let n=min(2,Math.floor(t)),v=phase(n,n+1),a=(-1/3)**n,b=mix(a,-a/3,v);
   for(let [amp,c] of [[a,D],[b,G]]){
     const p=seq(13,k=>q(k,amp*(k%2?-1:1)));poly(p,c,c===D?2:3,c===D?.52:1);if(c===G)p.forEach(x=>dot(x,G,4))
   }
   top('θ = π     ·     r = 1','G = −1/3');base('u₀ = '+rnd(b,5),G)
 }else if(i===25){
   const q=frame(320,168,108,108),a=1+phase(0,1.4),b=1-phase(1.5,3);
   grid(320,168,54);
   for(let r of [.25,.5,.75,1])ellipse(q(0,0),108*a*r,108*b*r,C,r===1?3.4:1.3,r===1?1:.34);
   for(let j=0;j<12;j++){const u=PI*j/6;line(q(0,0),q(a*cos(u),b*sin(u)),M,1.3,.5)}
   arrow(q(0,0),q(a,0),G);arrow(q(0,0),q(0,b),M);if(t>1.5){guide(q(0,1),q(0,b),R);dot(q(0,1),R,4)}
   top('A = diag(2, 1)','σ₂ = 1');base('('+rnd(a)+', 0)     ·     (0, '+rnd(b)+')',C)
 }else if(i===27){
   let a=0,b=1,prev=[],tau=(sqrt(5)-1)/2;
   const f=x=>(x-.3)**2,X=z=>65+487*z;top('f(x) = (x − 0.3)²','τ ≈ 0.618');
   for(let j=0;j<=3;j++){
     let y=76+65*j,c=b-tau*(b-a),d=a+tau*(b-a),z=j?phase(j-1,j):1;
     line([65,y],[552,y],D,1.3,.32);
     if(z>0){
       const previous=prev.find(x=>abs(x-c)<1e-7||abs(x-d)<1e-7);
       if(j>0)guide([X(previous),y-65],[X(previous),y],M);
       line([X(a),y],[X(b),y],C,4,z);dot([X(c),y],j&&abs(c-previous)<1e-7?M:G,6);dot([X(d),y],j&&abs(d-previous)<1e-7?M:G,6);
       text([32,y+6],j,F,19);text([620,y+6],rnd(b-a,3),F,21,'end');
     }
     prev=[c,d];if(f(c)<=f(d))b=d;else a=c
   }
   base('τ² = 1 − τ',M)
 }else if(i===28){
   const q=frame(65,272,1700,122),a=track([.04,.285,.16,.2]),f=x=>1-x,g=x=>abs(1-9*x),h=x=>max(f(x),g(x));
   grid(65,272,85,61);graph(q,f,0,.302,C);graph(q,g,0,.302,P);graph(q,h,0,.302,F,6,.26);
   line(q(a,0),q(a,h(a)),G,2.7);dot(q(a,f(a)),C);dot(q(a,g(a)),P);dot(q(a,h(a)),G,4.3);
   top('m = 1     ·     L = 9','η = '+rnd(a));text(q(.043,1.15),'|1 − η|',C,20);text(q(.242,1.53),'|1 − 9η|',P,20);base('q(η) = '+rnd(h(a),4),G)
 }else if(i===29){
   const X=x=>64+x*526;
   guide([X(1/3),52],[X(1/3),289],M);top('f(x) = x²','I = 1/3');
   for(let j=0;j<=3;j++){
     const y=77+62*j,n=4**(j+1),sd=sqrt(4/45/n),s=j===0?1:phase(j-1,j);
     line([64,y],[590,y],D,1,.35);text([54,y+6],n,F,18,'end');
     if(s>0){
       box(X(1/3-sd),y-21,1052*sd,42,C,.13*s);
       for(let [k,v] of cloud[j].entries()){
         const x=mix(j?cloud[j-1][k]:v,v,s);
         circ([X(x),y+16*sin(137.5*k)],3.35,C,.76*s)
       }
       line([X(1/3-sd),y+22],[X(1/3+sd),y+22],G,2.4,s)
     }
   }
   base('N × 4      →      σ / √N  ÷ 2',G)
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 338" width="640" height="338" role="img" aria-label="${esc(argumentsByTopic[i][0][lang])}" font-family="CourseSerif, CourseMath, STIX Two Text, STIX Two Math, serif">${svg}</svg>`
}
const cloud=(()=>{
 let z=2731;
 return [4,16,64,256].map(n=>seq(62,()=>{let a=0;for(let j=0;j<n;j++){z=z*16807%2147483647;a+=(z/2147483647)**2}return a/n}))
})();

// Surface geometry shared by the interactive plot and its printable version.
const blueInk='#143ee5';
function landscape(w,h,angle=.84,tilt=.52,time=0,amp=1,count=55,shape=0){
  const {sin,cos,exp,hypot,abs}=Math,C=cos(angle),S=sin(angle),CX=cos(tilt),SX=sin(tilt);
  function z(x,y){
    if(shape===1)return amp*(.63*(x*x-y*y)*cos(time*.48)+.58*x*y*sin(time*.48));
    if(shape===2){const r=9*hypot(x,y);return amp*.93*(r<1e-8?1:sin(r)/r)*(.88+.12*cos(time))}
    return amp*(.80*exp(-6.1*(x*x+y*y))+.28*sin(3.95*x+2.7*y+time*.38)*cos(3.5*y-time*.21)+.16*cos(3*x-4.6*y-time*.29)-.075)
  }
  const kw=Math.min(w/2.94,h/(1.95+Math.max(0,tilt-.55)*1.43+Math.max(0,amp-1)*1.55));
  const point=(x,y)=>{
    const v=z(x,y);
    return [w*.5+kw*(x*C-y*S),h*.477+kw*((x*S+y*C)*SX-v*CX),v]
  };
  const rows=Array.from({length:count+1},(_,j)=>Array.from({length:count+1},(_,i)=>point((2*i/count-1)*(S<0?-1:1),(2*j/count-1)*(C<0?-1:1))));
  const strips=[];
  for(let j=1;j<=count;j++){
    const a=rows[j-1],b=rows[j],shades=[];
    for(let i=0;i<=count;i++){
      const k=i===count?i-1:i;
      const u=(b[k+1][2]-b[k][2])*count/2*(S<0?-1:1);
      const v=(b[i][2]-a[i][2])*count/2*(C<0?-1:1);
      const light=(.62*u-.4*v+.75)/Math.sqrt(1+u*u+v*v);
      const t=Math.min(1,Math.max(0, .64-.58*light-.20*b[i][2]));
      shades.push('rgb('+Math.round(248-238*t)+','+Math.round(250-198*t)+',255)')
    }
    strips.push({a,b,shades})
  }
  return strips;
}
function poster(){
  const w=750,h=526,n=47;
  const strips=landscape(w,h,.84,.52,0,1,n);
  let out='<svg xmlns="http://www.w3.org/2000/svg" width="750" height="526" viewBox="0 0 750 526" aria-hidden="true" fill="none" stroke="#163ed6" stroke-linejoin="round" stroke-linecap="round">';
  const coord=p=>Math.round(p[0]*2)/2+','+Math.round(p[1]*2)/2;
  for(const [k,{a,b,shades}] of strips.entries()){
    const line='M'+b.map(coord).join(' ');
    out+='<linearGradient id="g'+k+'" gradientUnits="userSpaceOnUse" x1="'+a[0][0].toFixed(1)+'" x2="'+a[n][0].toFixed(1)+'" y1="0" y2="0">';
    for(let m=0;m<n;m+=3)out+='<stop stop-color="'+shades[m]+'" offset="'+(m/n).toFixed(3)+'"/>';
    out+='</linearGradient><path stroke="none" fill="url(#g'+k+')" d="'+line+' '+[...a].reverse().map(coord).join(' ')+'z"/><path d="'+line+'" stroke-width="1.55"/>';
    out+='<path stroke-width="1.15" d="'+a.map((p,k)=>'M'+coord(p)+' '+coord(b[k])).join('')+'"/>';
  }
  return out+'</svg>'
}
function drawSurface(ctx,w,h,angle,tilt,time,amp,count,shape){
  ctx.clearRect(0,0,w,h);
  const strips=landscape(w,h,angle,tilt,time,amp,count,shape);
  ctx.lineJoin='round';ctx.lineCap='round';
  for(let j=0;j<strips.length;j++){
    const {a,b,shades}=strips[j];
    ctx.beginPath();
    for(let i=0;i<=count;i++)ctx.lineTo(a[i][0],a[i][1]);
    for(let i=count;i>=0;i--)ctx.lineTo(b[i][0],b[i][1]);
    ctx.closePath();
    let g=ctx.createLinearGradient(a[0][0],0,a[count][0]+.001,0);
    for(let i=0;i<=count;i+=2)g.addColorStop(i/count,shades[i]);
    ctx.fillStyle=g;ctx.fill();
    ctx.strokeStyle='#143ed7';
    ctx.lineWidth=w<500?.9:1.05;
    ctx.beginPath();
    for(let i=0;i<=count;i++){ctx.moveTo(a[i][0],a[i][1]);ctx.lineTo(b[i][0],b[i][1])}
    ctx.stroke();
    ctx.lineWidth=w<500?1.1:1.5;
    ctx.beginPath();
    for(let i=0;i<=count;i++)ctx.lineTo(b[i][0],b[i][1]);
    ctx.stroke();
    if(j===0){ctx.beginPath();for(let p of a)ctx.lineTo(p[0],p[1]);ctx.stroke()}
  }
}

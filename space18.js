// Orbit the three projections with pointer, keyboard or auto-rotation.
function space18(root,i){
 const {sin,cos,exp}=Math,models=[
 ['Lorenz attractor','Атрактор Лоренца','ρ',2,40,28,'x′=10(y−x), y′=x(ρ−z)−y, z′=xy−8z/3','Blue and orange start 10⁻⁶ apart. Rotate the view to see where they separate. Change ρ to 8, then back to 28.','Синя та помаранчева траєкторії стартують на відстані 10⁻⁶. Обертайте модель, щоб побачити розходження. Змініть ρ на 8, потім на 28.'],
 ['Loss surface','Поверхня втрат','κ',1,15,7,'z = (x² + κy²) / 2','The orange path follows gradient descent with step 1.7/κ. Compare progress along the valley floor for κ = 1 and 15.','Помаранчева лінія показує градієнтний спуск із кроком 1,7/κ. Порівняйте рух уздовж дна долини за κ = 1 та 15.'],
 ['Phase portrait','Фазовий портрет','γ × 10',0,12,2,'q′ = p, p′ = −q − γp','The third axis is time. Compare damped (orange) and undamped (blue) oscillations starting at (1,0).','Третя вісь показує час. Порівняйте коливання із загасанням (помаранчеві) і без нього (блакитні) зі стану (1,0).']
 ];
 let which=[10,14,24,25,26,27,28].includes(i)?1:[18,19,20,21].includes(i)?2:0;
 let yaw=-.55,pitch=.47,drag,raf=0,paths=[],patches=[],last=0,extent;
 root.innerHTML=`<div class="line18">${models.map((a,j)=>`<button data-view="${j}">${a[lang]}</button>`).join('')}</div>
 <div class="split18"><div class="night18"><canvas tabindex="0"></canvas><div class="line18"><button data-spin>↻ ${L('Rotate','Обертати')}</button><button data-reset>${L('Reset','Скинути')}</button></div></div>
 <div><h3></h3><p></p><label><span></span> <output></output><input type="range"></label><small>${L('Drag or use arrow keys to rotate.','Тягніть або натискайте стрілки для обертання.')}</small></div></div>`;
 const one=s=>root.querySelector(s),canvas=one('canvas'),ctx=canvas.getContext('2d'),slider=one('input'),spin=one('[data-spin]');
 function model(){
  const v=+slider.value;one('output').textContent=v;paths=[];patches=[];
  if(!which)for(let delta of [0,1e-6])paths.push(lorenz18(v,delta,4500,1).map(([x,y,z])=>[x/32,y/32,(z-26)/32]));
  else if(which===1){
   const P=(x,y)=>[x,y,(x*x+v*y*y)/(v+1)-.41];
   for(let r=-16;r<16;r++)for(let j=-16;j<16;j++)patches.push([[r,j],[r+1,j],[r+1,j+1],[r,j+1]].map(([x,y])=>P(x/18,y/18)));
   let x=.84,y=.84;paths=[[],Array.from({length:42},()=>{let z=P(x,y);x*=1-1.7/v;y*=-.7;return z})]
  }else for(let g of [0,v/10])paths.push(Array.from({length:641},(_,j)=>{let t=j*.04,w=Math.sqrt(1-g*g/4),e=.78*exp(-g*t/2);return [e*(cos(w*t)+g*sin(w*t)/(2*w)),-e*sin(w*t)/w,t/14-.9]}));
  extent=1.2;for(const path of [...paths,...patches])for(const p of path)extent=Math.max(extent,Math.hypot(...p));
  draw()
 }
 function draw(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!ctx||!w||!h)return;
  const r=Math.min(2,window.devicePixelRatio||1);canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r);
  const s=(Math.min(w,h)/2-16)/extent;
  const proj=([x,y,z])=>{let a=x*cos(yaw)-y*sin(yaw),b=x*sin(yaw)+y*cos(yaw);return [w/2+s*a,h/2-s*(z*cos(pitch)-b*sin(pitch)),b*cos(pitch)+z*sin(pitch)]};
  const line=(arr,col,l=1,fill='')=>{if(!arr.length)return;ctx.beginPath();arr.forEach(([x,y])=>ctx.lineTo(x,y));if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}ctx.lineWidth=l;ctx.strokeStyle=col;ctx.stroke()};
  for(let j=0;j<3;j++){let v=[0,0,0];v[j]=1.1;const p=proj(v);line([proj(v.map(x=>-x)),p],'#597594');ctx.fillStyle='#e0edff';ctx.font='14px Inter';ctx.fillText((which===2?'qpt':'xyz')[j],p[0]+3,p[1]-3)}
  if(which===1)patches.map(v=>v.map(proj)).sort((a,b)=>a[0][2]-b[0][2]).forEach(a=>line(a,'#91e7ff75',.65,`hsl(${210-40*a[0][2]} 73% ${39+13*a[0][2]}%)`));
  paths.forEach((v,k)=>line(v.map(proj),k?'#ffb66aea':'#65e8ffbf',which===1?2.7:1.35))
 }
 function choose(j){
  which=j;const a=models[j];one('h3').textContent=a[6];one('p').textContent=a[7+lang];one('label span').textContent=a[2]+' = ';
  canvas.setAttribute('aria-label',a[lang]);slider.min=a[3];slider.max=a[4];slider.value=a[5];
  root.querySelectorAll('[data-view]').forEach((b,k)=>b.setAttribute('aria-pressed',j===k));model()
 }
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
 canvas.onlostpointercapture=()=>drag=null;
 canvas.onpointermove=e=>{if(drag){yaw+=(e.clientX-drag[0])*.012;pitch+=(e.clientY-drag[1])*.01;drag=[e.clientX,e.clientY];draw()}};
 canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();e.stopPropagation();yaw+=.1*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));pitch+=.1*((e.key==='ArrowDown')-(e.key==='ArrowUp'));draw()};
 slider.oninput=model;root.querySelectorAll('[data-view]').forEach((b,j)=>b.onclick=()=>choose(j));
 function tick(t){yaw+=Math.min(40,t-last)*.00042;last=t;draw();raf=requestAnimationFrame(tick)}
 spin.onclick=()=>{if(raf){cancelAnimationFrame(raf);raf=0}else raf=requestAnimationFrame(tick);spin.setAttribute('aria-pressed',!!raf)};
 one('[data-reset]').onclick=()=>{if(raf)spin.click();yaw=-.55;pitch=.47;choose(which)};
 choose(which);const ro=new ResizeObserver(draw);ro.observe(canvas);return ()=>{ro.disconnect();cancelAnimationFrame(raf)}
}

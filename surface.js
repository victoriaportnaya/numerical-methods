function mountSurface(host){
  const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d');
  const play=host.querySelector('[data-play]'),more=host.querySelector('[data-expand]');
  let paused=true,angle=.84,tilt=.52,time=0,drag=null,frame,prev=0,visible=true;
  let n=50,amp=1,shape=0;
  const update=()=>{
    host.querySelector('[data-mesh22]').textContent=n;
    host.querySelector('[data-amp22]').textContent=amp.toFixed(2);
    host.querySelector('.figNo').textContent=selector.options[shape].text
  };
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight,moving=!!drag||!paused;
    if(!w||!h)return;
    const d=Math.min(Math.max(1.5,devicePixelRatio||1),2,(moving?586:1450)/Math.max(w,h));
    const rw=Math.round(w*d),rh=Math.round(h*d);
    if(canvas.width!==rw||canvas.height!==rh){canvas.width=rw;canvas.height=rh}
    const count=host.classList.contains('full')?n:Math.min(n,Math.max(23,Math.round(w/14)));
    const im=ctx.createImageData(rw,rh);
    im.data.set(surfacePixels(rw,rh,angle,tilt,time,amp,count,shape,moving));
    ctx.putImageData(im,0,0);
  }
  const selector=host.querySelector('[name=surface]');
  selector.onchange=()=>{shape=+selector.value;time=0;update();draw()};
  const schedule=()=>{cancelAnimationFrame(frame);if(!paused&&visible)frame=requestAnimationFrame(tick)}
  function tick(t){if(!host.isConnected)return;
    if(!drag&&t-prev>41){time+=Math.min(.08,(t-prev)/1000);prev=t;draw()}
    schedule()
  }
  function sync(){
    play.innerHTML=icon(paused?'play':'pause');label(play,paused?L('Play','Відтворити'):L('Pause','Пауза'));
    more.innerHTML=icon(host.classList.contains('full')?'shrink':'expand');
    label(more,host.classList.contains('full')?L('Close','Закрити'):L('Expand surface','Розгорнути поверхню'));schedule()
  }
  const background=[$('header'),$('footer'),$('.desk11')].filter(Boolean);
  function toggle(){
    const open=host.classList.toggle('full');
    document.body.classList.toggle('locked',open);
    background.forEach(el=>el.inert=open);
    if(open){host.setAttribute('role','dialog');host.setAttribute('aria-modal','true')}
    else{host.removeAttribute('role');host.removeAttribute('aria-modal');paused=true}
    sync();draw();
    if(!host.classList.contains('full'))$('#showSurface')?.focus({preventScroll:true})
  }
  host.querySelector('.exit22').onclick=toggle;
  play.onclick=()=>{paused=!paused;sync();if(paused)draw()};more.onclick=toggle;
  canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,angle,tilt];canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{if(drag){angle=drag[2]+(e.clientX-drag[0])*.007;tilt=Math.min(1.38,Math.max(.12,drag[3]+(e.clientY-drag[1])*.007));draw()}};
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{if(drag){drag=null;draw()}};
  canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();angle+=(e.key==='ArrowLeft'?-.09:e.key==='ArrowRight'?.09:0);tilt=Math.max(.12,Math.min(1.38,tilt+(e.key==='ArrowUp'?-.08:e.key==='ArrowDown'?.08:0)));draw()}
  host.querySelector('[name=mesh]').oninput=e=>{n=+e.target.value;update();draw()};
  host.querySelector('[name=height]').oninput=e=>{amp=+e.target.value;update();draw()};
  host.querySelector('[data-reset]').onclick=()=>{paused=true;sync();angle=.84;tilt=.52;time=0;n=50;amp=1;host.querySelector('[name=mesh]').value=n;host.querySelector('[name=height]').value=amp;update();draw()};
  const esc=e=>{if(e.key==='Escape'&&host.classList.contains('full'))toggle()};
  document.addEventListener('keydown',esc);
  const ro=new ResizeObserver(draw);ro.observe(canvas);
  const io=new IntersectionObserver(v=>{visible=v[0].isIntersecting;schedule()});io.observe(host);
  update();sync();draw();
  return ()=>{background.forEach(el=>el.inert=false);cancelAnimationFrame(frame);ro.disconnect();io.disconnect();document.removeEventListener('keydown',esc);document.body.classList.remove('locked')}
}

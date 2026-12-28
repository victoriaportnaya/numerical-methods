// Run from the repository root with jsdom installed. No network or persistent storage.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{
 url:'https://course.test/#home',runScripts:'outside-only',pretendToBeVisual:true
});
const w=dom.window,doc=w.document,ctx=dom.getInternalVMContext();
const run=code=>vm.runInContext(code,ctx);
const q=s=>doc.querySelector(s),all=s=>Array.from(doc.querySelectorAll(s));
w.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
w.ResizeObserver=w.IntersectionObserver=class{observe(){} disconnect(){}};
w.scrollTo=w.HTMLElement.prototype.scrollIntoView=()=>{};
w.HTMLCanvasElement.prototype.getContext=()=>({});
w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
const errors=[];w.addEventListener('error',e=>errors.push(e.message));
for(const tag of doc.scripts){
 const filename=tag.getAttribute('src').split('?')[0];
 vm.runInContext(fs.readFileSync(filename,'utf8'),ctx,{filename})
}
function go(route){w.history.replaceState(null,'','#'+route);run('render()')}
const click=s=>{assert(q(s),s);q(s).click();assert.deepEqual(errors,[])};

for(const language of [1,0]){
 w.localStorage.clear();
 run('lang='+language);
 for(let lesson=1;lesson<=30;lesson++){
  const route='lesson/'+lesson+'/';
  go(route+'experiment');
  const view=n=>click('#labContent>.switch23 button:nth-child('+n+')');
  const range=q('#variable');
  const set=(s,val)=>{s.value=val;s.oninput()};
  const valid=()=>{
   assert(q('.graph23 svg'),route);
   assert(!/NaN|Infinity|undefined/.test(q('.graph23').innerHTML),route);
   assert.equal(+q('.graph23').getAttribute('aria-valuenow'),+range.value);
   assert.deepEqual(errors,[])
  };
  view(2);valid();
  const select=q('.measure23 select');assert.equal(select.length,all('#metrics>span').length);
  click('.pin23');
  for(let j=0;j<select.length;j++){
   select.selectedIndex=j;select.onchange();
   set(range,j%2?range.min:range.max);valid();
   if(!q('.measure23 button').hidden){click('.measure23 button');valid()}
   assert.equal(all('.ref23').length,select.length)
  }
  q('.graph23').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Home'}));
  assert.equal(+range.value,+range.min);
  if(lesson===1){click('#tie15');valid()}
  if(lesson===10){for(const s of all('[data-axis16]')){set(s,s.max);valid()}}
  click('.pin23');assert(!q('.ref23'));
  view(3);assert(q('.guide23 p'));assert(q('.guide23 [data-return16]'));
  view(1);assert(q('#chart svg'));click('#restore');
  for(const r of ['theory/1','further/1','further/3','example']){
   go(route+r);
   const buttons=all('.reading .switch23 button');
   assert(buttons.length>2,route+r);
   assert(q('.reading .hidden23'));
   for(const button of buttons){button.click();assert.equal(button.getAttribute('aria-pressed'),'true')}
   assert(!q('.reading .hidden23'),route+r);
   if(q('.open-lex15')){click('.open-lex15');q('dialog[open]')?.close()}
  }
  go(route+'further/2');
  click('.work16 .switch23 button:nth-child(2)');assert.equal(q('#studio16').dataset.pair23,'1');
  click('[data-step16="2"]');assert(!q('[data-der16="2"]').hidden);
  click('.work16 .switch23 button:first-child');assert(q('.drawing16 svg'));
  go(route+'studio/book');
  assert.equal(all('.cell20:not(.hidden23)').length,1);
  const code=q('.cell20 textarea').value;
  click('[data-later23]');assert.equal(q('[data-cell23]').value,'1');
  click('[data-earlier23]');assert.equal(q('.cell20 textarea').value,code);
  click('[data-list23]');assert(!q('.cell20.hidden23'));
  click('[data-extra]');assert.equal(all('.cell20').length,4);
  click('[data-list23]');click('[data-extra]');assert.equal(q('[data-cell23]').value,'4');
  click('.cell20:last-child [data-op20="2"]');assert.equal(q('[data-cell23]').value,'3');
  go(route+'algorithm');
  const tick=q('[data-tick]');if(tick){tick.click();assert(tick.checked);tick.click()}
  click('[data-next12]');assert.deepEqual(errors,[])
 }
 console.log('30 interactive lessons checked in '+(language?'Ukrainian':'English'))
}
w.close()

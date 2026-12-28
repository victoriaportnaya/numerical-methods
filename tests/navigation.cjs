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
const input=value=>{const el=q('#globalSearch');el.value=value;el.oninput()};
for(const l of [0,1]){
 w.localStorage.clear();run('lang='+l+';done=[];savedLessons=[]');go('home');
 assert.equal(all('[data-module22]').length,10);
 for(let j=0;j<30;j++){
  assert.equal(q('.pick22').textContent.trim().split(' ')[1],String(j+1).padStart(2,'0'));
  assert.equal(q('.next11 [role=navigation]').children.length,6);
  assert(!q('.next11 nav'));
  assert.equal(q('[data-go22=book]').hash,'#lesson/'+(j+1)+'/studio/book');
  assert.equal(q('[data-go22=drill]').hash,'#lesson/'+(j+1)+'/studio/drill');
  assert.equal(q('.spot11').hash,'#cases/'+(j+1));
  assert(fs.existsSync(q('.tiles22 .pdf20').getAttribute('href')));
  assert(!q('.next11').innerHTML.includes('undefined'));
  click('[data-turn22="1"]')
 }
 assert.equal(run('recent22().length'),0);
 click('[data-module22="5"]');assert.equal(q('.bookmark').hash,'#lesson/16/overview');
 assert.equal(q('[data-panel11="1"] a').hash,'#syllabus/6');
 click('[data-pick22]');input('05');click('[data-result22="4"]');
 assert.equal(q('.next11 .bookmark').hash,'#lesson/5/overview');
 click('.next11 .learn-pin');click('#findTopic');click('[data-filter22="saved"]');
 assert.equal(all('#hits a').length,1);click('[data-filter22="all"]');
 input('xxxnonexistent');click('[data-reset22]');input('Newton');
 assert(q('[data-result22="4"]'));input('урок 05');
 for(const option of all('.target22 option')){
  const select=q('.target22 select');select.value=option.value;select.onchange();
  assert.equal(all('#hits a').length,1);assert(!q('#hits a').href.includes('undefined'))
 }
 click('.head22 button');click('#showSurface');
 assert.equal(q('[name=mesh]').labels.length,1);
 assert.equal(q('[name=height]').labels.length,1);
 assert(q('.surface.full'));assert(q('.desk11').inert);
 click('.exit22');assert(!q('.desk11').inert);
 go('lesson/5/studio/book');click('[data-tab20="1"]');
 go('lesson/2/theory/4');go('home');
 assert.equal(q('.primary').hash,'#lesson/2/theory/4');
 click('#findTopic');click('[data-filter22="recent"]');
 assert.deepEqual(all('#hits a').map(a=>a.hash),['#lesson/2/theory/4','#lesson/5/studio/book/exercise']);
 click('.head22 button');go('lesson/5/studio');
 assert.equal(w.location.hash,'#lesson/5/studio/book/exercise');
 click('#tools18');assert.equal(all('.directory22 a').length,13);
 assert(!q('.directory22').innerHTML.includes('undefined'));
 click('[data-view22="0"]');assert.equal(all('.directory22 a').length,11);
 assert(!q('.directory22').innerHTML.includes('undefined'));
 click('.head22 button')
}
assert.deepEqual(errors,[]);w.close();
console.log('Both languages · 60 lesson previews, filters, tool links, resume and 3D controls passed')

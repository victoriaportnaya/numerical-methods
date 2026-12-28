// One executable CPython example for each lesson. No pip packages required.
const python16=String.raw`
from math import nextafter, inf

for x in (1.0, 2.0, 2.0**53):
    gap = nextafter(x, inf) - x
    print(x, "gap =", gap, "x + gap/2 =", x + gap/2)

x = 1.3
for p in range(2, 8):
    h = 2.0**(1-p)
    y = round(x/h)*h
    print(p, y, abs(y-x))
---
from math import sqrt

for k in (4, 8, 12, 15, 16, 17):
    h = 10.0**(-k)
    a = sqrt(1+h) - 1
    b = h/(sqrt(1+h) + 1)
    print(k, a, b, "relative error =", abs(a-b)/b)
---
r, x = 2.8, 0.21
fixed = 1 - 1/r
for n in range(16):
    err = x - fixed
    print(n, f"{x:.8f}", f"{err:+.6e}")
    x = r*x*(1-x)
print("g'(x*) =", 2-r)
---
from math import sqrt
a, b = 1.0, 2.0
for k in range(10):
    m = (a+b)/2
    print(k, m, abs(m-sqrt(2)), (b-a)/2)
    if m*m < 2:
        a = m
    else:
        b = m
---
from math import sqrt
x = 2.0
for n in range(6):
    f, df = x*x-2, 2*x
    if df == 0:
        raise ValueError("zero derivative")
    print(n, x, abs(x-sqrt(2)), abs(f))
    x -= f/df
---
def f(x):
    return x*x-2

a, b = 1.0, 2.0
for n in range(10):
    if abs(f(b)) < 1e-14:
        break
    if f(b) == f(a):
        raise ValueError("horizontal chord")
    c = b - f(b)*(b-a)/(f(b)-f(a))
    print(n+1, c, abs(f(c)))
    a, b = b, c
---
a = 1e-12
for pivot in (False, True):
    A = [[a, 1., 1.], [1., 1., 2.]]
    if pivot and abs(A[1][0]) > abs(A[0][0]):
        A.reverse()
    u, v = A
    m = v[0]/u[0]
    v = [b-m*c for b,c in zip(v,u)]
    y = v[2]/v[1]
    x = (u[2]-u[1]*y)/u[0]
    print("pivot", pivot, "m =", m, "x,y =", x,y)
    print("residual", a*x+y-1, x+y-2)
---
# A = [[4,1],[2,3]], L has unit diagonal
u11, u12 = 4., 1.
l21 = 2/u11
u22 = 3-l21*u12
for b1,b2 in [(5,5), (9,7), (0,1)]:
    z1, z2 = b1, b2-l21*b1
    y = z2/u22
    x = (z1-u12*y)/u11
    print("b =", b1,b2, "x =", x,y)
n, m = 300, 10
print("reuse cost", 2*n**3/3+2*m*n**2)
---
from math import hypot
for method, w in [("Jacobi",1), ("GS",1), ("SOR",1.2)]:
    x = y = 0.
    for k in range(20):
        old = x
        x += w*((5-y)/4-x)
        a = old if method == "Jacobi" else x
        y += w*((4-a)/3-y)
    r = hypot(4*x+y-5, x+3*y-4)
    print(method, x,y, "residual =", r)
---
from math import hypot, atan2, degrees
b = 2.0
x, y = 1., 1.
for k in range(16):
    R = (4*x*x+b*y*y)/(x*x+y*y)
    angle = degrees(atan2(abs(y),abs(x)))
    print(k, f"R={R:.9f}", f"angle={angle:.4f}°")
    x, y = 4*x, b*y
    norm = hypot(x,y)
    x, y = x/norm, y/norm
---
# x² + y² = 2, x - y = 0
x, y = 2., 2.
for k in range(7):
    f, g = x*x+y*y-2, x-y
    print(k, x,y, "F =", f,g)
    if x+y == 0:
        raise ValueError("singular Jacobian")
    dx = (-f-2*y*g)/(2*(x+y))
    dy = dx + g
    x, y = x+dx, y+dy
---
from math import sqrt
beta = 8/3
for rho in (0.5, 1, 2, 5, 10):
    pts = [(0,0,0)]
    if rho > 1:
        a = sqrt(beta*(rho-1))
        pts += [(x,x,rho-1) for x in (a,-a)]
    print(rho, pts)
    for x,y,z in pts:
        assert abs(x*y-beta*z) < 1e-12
---
from math import prod, cos, pi
def f(x):
    return 1/(1+25*x*x)

def interp(x, nodes):
    return sum(f(a)*prod((x-b)/(a-b) for b in nodes if b!=a)
               for a in nodes)

n, x = 8, 0.95
uniform = [-1+2*j/n for j in range(n+1)]
cheb = [cos(pi*(2*j+1)/(2*n+2)) for j in range(n+1)]
for nodes in (uniform, cheb):
    y = interp(x,nodes)
    print(y, "error =", abs(y-f(x)))
---
a = 2.
def spline(x):
    t = min(x,2-x)
    return a*t*(3-t*t)/2

for k in range(9):
    x = k/4
    linear = a*min(x,2-x)
    print(x, spline(x), linear, spline(x)-linear)
---
from statistics import mean
x = list(range(5))
y = [1,1.7,3.2,3.6,5]
xc, yc = mean(x), mean(y)
m = sum((a-xc)*(b-yc) for a,b in zip(x,y))
m /= sum((a-xc)**2 for a in x)
b = yc - m*xc
e = [v-m*u-b for u,v in zip(x,y)]
print("line", m,b, "sum of squares",sum(t*t for t in e))
print("orthogonality",sum(e),sum(a*t for a,t in zip(x,e)))
---
from math import sin,cos
for k in range(1,17):
    h = 10.0**(-k)
    forward = (sin(1+h)-sin(1))/h
    central = (sin(1+h)-sin(1-h))/(2*h)
    print(k, abs(forward-cos(1)), abs(central-cos(1)))
---
from math import pi,sin
for n in (2,4,8,16,32):
    h = pi/n
    y = [sin(i*h) for i in range(n+1)]
    T = h*(sum(y)-(y[0]+y[-1])/2)
    S = h/3*(y[0]+y[-1]+4*sum(y[1:-1:2])+2*sum(y[2:-1:2]))
    print(n, T,S, abs(T-2),abs(S-2))
---
from math import atan
def f(x):
    return 1/(1+100*(x-.4)**2)

def S(a,b):
    return (b-a)*(f(a)+4*f((a+b)/2)+f(b))/6

def integrate(a,b,tol,depth=20):
    m = (a+b)/2
    total = S(a,m)+S(m,b)
    correction = (total-S(a,b))/15
    if abs(correction) <= tol:
        return total+correction
    if depth == 0:
        raise ValueError("refinement limit")
    return sum(integrate(l,r,tol/2,depth-1)
               for l,r in [(a,m),(m,b)])

y = integrate(0,1,1e-7)
print(y, abs(y-(atan(6)+atan(4))/10))
---
from math import exp
h, y = .25, 1.
for k in range(9):
    print(k*h, y, "error =", abs(y-exp(-2*k*h)))
    y += h*(-2*y)
---
from math import exp
def rk4(y,h):
    a = y
    b = y+h*a/2
    c = y+h*b/2
    d = y+h*c
    return y+h*(a+2*b+2*c+d)/6

last = None
for n in [3,6,12,24,48]:
    y = 1.
    for _ in range(n):
        y = rk4(y,2/n)
    err = abs(y-exp(2))
    print(n, err, "ratio", last/err if last else "-")
    last = err
---
from math import hypot,pi
n = 32
h = 2*pi/n
x,y,u,v = 1.,0.,0.,1.
for k in range(n):
    a = -.5*h/hypot(x,y)**3
    u,v = u+a*x,v+a*y
    x,y = x+h*u,y+h*v
    a = -.5*h/hypot(x,y)**3
    u,v = u+a*x,v+a*y
print("L =", x*v-y*u)
print("position error =",hypot(x-1,y))
---
# y'' = -2, y(0) = 0, y(1) = 1
def shoot(s,n=100):
    h,y,v = 1/n,0.,s
    for k in range(n):
        y += h*(v-h)
        v -= 2*h
    return y-1

a,b = 0.,3.
c = b-shoot(b)*(b-a)/(shoot(b)-shoot(a))
print("s =", c, "residual =",shoot(c))
---
n = 19
u = [[0.]*n for _ in range(n)]
u[0] = [100.]*n
for k in range(501):
    if k in (0,8,9,50,500):
        print(k, u[n//2][n//2])
    z = [r[:] for r in u]
    for i in range(1,n-1):
        for j in range(1,n-1):
            z[i][j] = (u[i-1][j]+u[i+1][j]+u[i][j-1]+u[i][j+1])/4
    u = z
---
for r in (.25,.5,.56):
    G = (1-4*r, 1/(1+4*r), (1-2*r)/(1+2*r))
    for n in (1,4,8):
        print(r,n,*(round(g**n,6) for g in G))
---
from math import cos,sin,radians,hypot
a = radians(26.5)
q = cos(a),sin(a)
b = 2.,1.
d = sum(u*v for u,v in zip(q,b))
r = [u-d*v for u,v in zip(b,q)]
print("projection", d*q[0], d*q[1])
print("length",hypot(*r), "q.r",q[0]*r[0]+q[1]*r[1])
---
from math import hypot
for s in (1.,.1,.025):
    print("singular values", 2.,s)
    print("relative rank-one error",s/hypot(2,s))
    print("noise in solution", .01/s)
---
from math import hypot
kappa = 3.
for cg in (False,True):
    x = y = 0.
    r,s = p,q = 1.,1.
    for k in range(8):
        rr = r*r+s*s
        if rr < 1e-28:
            break
        alpha = rr/(p*p+kappa*q*q)
        x,y = x+alpha*p,y+alpha*q
        r,s = 1-x,1-kappa*y
        beta = (r*r+s*s)/rr if cg else 0.
        p,q = r+beta*p,s+beta*q
        print("CG" if cg else "SD", k+1, hypot(r,s))
---
from math import sqrt
def f(x):
    return (x-3)**2

a,b = 0.,10.
rho = (sqrt(5)-1)/2
for k in range(14):
    c,d = b-rho*(b-a),a+rho*(b-a)
    if f(c) <= f(d):
        b = d
    else:
        a = c
    m = (a+b)/2
    print(k+1, m, abs(m-3), (b-a)/2)
---
from math import hypot
for eta in (1/9, .2, .23):
    x,y = 1.,1.
    for _ in range(12):
        x -= eta*x
        y -= eta*9*y
    print(eta,x,y,hypot(x,y))
---
from math import sqrt
seed = 73
total = total2 = 0.
for n in range(1,1001):
    seed = (16807*seed) % 2147483647
    z = (seed/2147483647)**2
    total += z
    total2 += z*z
    if n in (50,250,1000):
        m = total/n
        se = sqrt(max(0,total2-n*m*m)/(n*(n-1)))
        print(n,m,se,"theory",sqrt(4/(45*n)))
`.trim().split('\n---\n');

// Download only on the first Python run. Send the runtime into the opaque
// frame, whose worker has no network or access to the course's origin.
let pythonFiles16,scienceFiles18;
function pythonWorker16(){
 self.onmessage=async({data:{source,files,keep}})=>{
  let output='',failed=false;
  const log=s=>{if(output.length<50000)output+=String(s).slice(0,50000-output.length)+'\n'};
  try{
   self.fetch=async path=>{
    const key=String(path.url||path).split('/').pop();
    if(!Object.hasOwn(files,key))throw Error('Package unavailable offline');
    const type=key.endsWith('.wasm')?'application/wasm':key.endsWith('.json')?'application/json':'application/zip';
    return new Response(files[key],{headers:{'Content-Type':type}})
   };
   for(const key of ['pyodide.js','pyodide.asm.js']){
    const url=URL.createObjectURL(new Blob([files[key]],{type:'text/javascript'}));
    importScripts(url);URL.revokeObjectURL(url)
   }
   const py=await self.loadPyodide({indexURL:'https://runtime.invalid/',stdout:log,stderr:log,stdin:()=>undefined});
   if(Object.hasOwn(files,'openblas-0.3.26.zip'))await py.loadPackage(['numpy','scipy'],{messageCallback:()=>{}});
   postMessage({started:true});
   // A notebook retains one isolated interpreter until reset or navigation.
   if(keep){
    self.onmessage=async({data:{code,number}})=>{
     output='';failed=false;
     try{
      py.globals.set('__nm_cell_source',code);
      py.globals.set('__nm_cell_index',number);
      await py.runPythonAsync('from pyodide.code import eval_code_async as __nm_run\n__nm_value = await __nm_run(__nm_cell_source, globals=globals(), filename=f"Cell [{__nm_cell_index}]")\nif __nm_value is not None:\n    _ = __nm_value\n    print(repr(_))')
     }catch(e){failed=true;log(String(e).slice(-1900))}
     postMessage({output:output.trimEnd(),failed,cell:true})
    }
   }
   await py.runPythonAsync(source)
  }catch(e){failed=true;log(String(e).slice(-1800))}
  postMessage({output:output.trimEnd(),failed,session:!!keep&&!failed})
 }
}
function pythonBridge16(workerFn){
 let worker;
 window.onmessage=e=>{
  if(e.source!==parent||!e.data)return;
  if(worker&&typeof e.data.code==='string'){worker.postMessage(e.data);return}
  if(worker||!e.data.files)return;
  const url=URL.createObjectURL(new Blob(['('+workerFn.toString()+')()'],{type:'text/javascript'}));
  const w=worker=new Worker(url);
  const end=()=>{w.terminate();URL.revokeObjectURL(url)};
  w.onerror=e=>{parent.postMessage({output:e.message||'Python worker error',failed:true},'*');end()};
  w.onmessage=({data})=>{parent.postMessage(data,'*');if(!data.started&&!data.session&&!data.cell)end()};
  w.postMessage(e.data)
 };
 parent.postMessage({ready:true},'*')
}
function runPython16(source,emit,science=false,session=null){
 const frame=document.createElement('iframe');
 let timer,done=false;
 const stop=()=>{done=true;clearTimeout(timer);window.removeEventListener('message',receive);frame.remove()};
 const finish=(s,failed)=>{if(!done){stop();emit(s,failed)}};
 const timeout=()=>finish(L('Python timed out. Check the loop bounds.','Час виконання сплив. Перевірте межі циклу.'),true);
 function receive(e){
  if(done||e.source!==frame.contentWindow||!e.data)return;
  if(e.data.ready)bundle.then(files=>{if(!done)frame.contentWindow.postMessage({source,files,keep:!!session},'*')}).catch(()=>{});
  if(e.data.started){session?.stage();clearTimeout(timer);timer=setTimeout(timeout,science?30000:10000)}
  if(typeof e.data.output!=='string')return;
  if(session&&(e.data.session||e.data.cell)){
   clearTimeout(timer);
   if(e.data.session)session.run=(code,number)=>{
    if(done)return;
    timer=setTimeout(timeout,30000);
    frame.contentWindow.postMessage({code,number},'*')
   };
   session.receive(e.data.output.slice(0,50000),!!e.data.failed);return
  }
  finish(e.data.output.slice(0,30000),!!e.data.failed)
 }
 timer=setTimeout(timeout,science?160000:75000);
 if(!pythonFiles16){
  const names=['pyodide.js','pyodide.asm.js','pyodide.asm.wasm','python_stdlib.zip','pyodide-lock.json'];
  pythonFiles16=Promise.all(names.map(async name=>{
   const r=await fetch('runtime/'+name);if(!r.ok)throw Error('HTTP '+r.status);
   return [name,await r.arrayBuffer()]
  })).then(Object.fromEntries).catch(e=>{pythonFiles16=null;throw e})
 }
 if(science&&!scienceFiles18){
  scienceFiles18=pythonFiles16.then(async files=>{
   const spec=JSON.parse(new TextDecoder().decode(files['pyodide-lock.json'])).packages;
   const deps=await Promise.all(['numpy','openblas','scipy'].map(async name=>{
    const {file_name,sha256}=spec[name],r=await fetch('runtime/'+file_name);
    if(!r.ok)throw Error('HTTP '+r.status);
    const data=await r.arrayBuffer(),hash=new Uint8Array(await crypto.subtle.digest('SHA-256',data));
    if(Array.from(hash,b=>b.toString(16).padStart(2,'0')).join('')!==sha256)throw Error('Package verification failed');
    return [file_name,data]
   }));
   return {...files,...Object.fromEntries(deps)}
  }).catch(e=>{scienceFiles18=null;throw e})
 }
 const bundle=science?scienceFiles18:pythonFiles16;
 bundle.then(()=>{
  if(done)return;
  frame.hidden=true;frame.setAttribute('sandbox','allow-scripts');frame.title='Python';
  frame.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'"><script>(${pythonBridge16.toString()})(${pythonWorker16.toString()})<\/script>`;
  window.addEventListener('message',receive);document.body.append(frame)
 }).catch(e=>finish(L('Could not load Python. Check your connection and try again. ','Не вдалося завантажити Python. Перевірте з’єднання та повторіть спробу. ')+e,true));
 return stop
}

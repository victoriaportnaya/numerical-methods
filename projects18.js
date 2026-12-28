// All eight experiments use synthetic data.
const projects18=`
Black–Scholes PDE|Рівняння Блека — Шоулза|8 23 24|Price a European call on [0,400] with Crank–Nicolson and compare with the closed form.|Оцініть європейський кол на [0,400] методом Кранка — Ніколсон і порівняйте з аналітичною формулою.|Refine the grid and measure the order. Move the far boundary and separate truncation from discretization error.|Подрібніть сітку й виміряйте порядок. Перенесіть далеку межу та відокремте похибку обрізання від дискретизації.
from scipy.sparse import diags,eye
from scipy.sparse.linalg import factorized
from scipy.special import ndtr
K,r,vol=100.,.05,.2
def price(n,L=400):
    S=np.linspace(0,L,n+1)
    j=np.arange(1,n)
    a=.5*(vol**2*j**2-r*j)
    c=.5*(vol**2*j**2+r*j)
    A=diags([a[1:],-vol**2*j**2-r,c[:-1]],[-1,0,1])
    I=eye(n-1)
    solve=factorized((I-A/(2*n)).tocsc())
    u=np.maximum(S[1:-1]-K,0)
    for k in range(n):
        b=(I+A/(2*n))@u
        b[-1]+=c[-1]*(2*L-K*(np.exp(-r*k/n)+np.exp(-r*(k+1)/n)))/(2*n)
        u=solve(b)
    return np.interp(K,S[1:-1],u)
d=(r+vol**2/2)/vol
bench=K*(ndtr(d)-np.exp(-r)*ndtr(d-vol))
x=[20,40,80,160]
y=[price(n) for n in x]
print("Call",y[-1],"analytic",bench)
plot(x,y,"CN")
plot(x,[bench]*len(x),"Analytic")
---
Early exercise|Дострокове виконання|15 25 30|Approximate an American put with 12 exercise dates. Learn a continuation policy by least squares and value it on new paths.|Наблизьте американський пут з 12 датами виконання. Побудуйте правило продовження методом найменших квадратів і перевірте на нових траєкторіях.|Compare 12 and 48 dates over five seeds. Estimate uncertainty and compare with holding to expiry.|Порівняйте 12 і 48 дат на п’яти початкових станах генератора. Оцініть невизначеність і порівняйте з утриманням до погашення.
rng=np.random.default_rng(19)
m,N=12,6000
df=np.exp(-.05/m)
def paths():
    z=rng.normal(size=(m,N))
    return 100*np.exp(np.cumsum(.03/m+.2*z/np.sqrt(m),axis=0))
train,test=paths(),paths()
def payoff(s): return np.maximum(100-s,0)
a,b=payoff(train[-1]),payoff(test[-1])
for k in range(m-2,-1,-1):
    a,b=df*a,df*b
    keep=train[k]<100
    fit=np.polyfit(train[k,keep],a[keep],2)
    for s,y in [(train[k],a),(test[k],b)]:
        stop=(s<100)&(payoff(s)>np.polyval(fit,s))
        y[stop]=payoff(s[stop])
a=df*b
hold=payoff(test[-1])*df**m
print(a.mean(),"SE",a.std(ddof=1)/np.sqrt(N))
for name,y in [("Policy",a),("Hold",hold)]:
    n=np.arange(100,N+1,100)
    plot(n,np.cumsum(y)[n-1]/n,name)
---
Implied volatility|Імпліцитна волатильність|4 5 6|Recover σ from a one-year call with spot and strike 100 and zero interest. Check Newton against a bracketed solution.|Відновіть σ з ціни річного колу за ціни активу і страйку 100 та нульової ставки. Перевірте Ньютона методом із локалізацією кореня.|Change price and initial guess. Record residuals and explain the role of a small derivative.|Змініть ціну й початкове наближення. Запишіть нев’язки та поясніть вплив малої похідної.
from scipy.special import ndtr
target=9.5
def residual(v): return 100*(2*ndtr(v/2)-1)-target
v,values=.55,[]
for k in range(7):
    values.append(v)
    v-=residual(v)/(100*np.exp(-v*v/8)/np.sqrt(2*np.pi))
ref=opt.brentq(residual,.00001,6)
print(v,ref,residual(v))
plot(range(7),values,"Newton")
plot(range(7),[ref]*7,"Brent")
---
Portfolio frontier|Портфельна межа|7 10 29|Minimize variance at a fixed mean with three synthetic assets. Short positions are allowed.|Мінімізуйте дисперсію за фіксованої дохідності трьох модельних активів. Дозволено короткі позиції.|Derive the KKT equations. Vary correlation while preserving positive definiteness. Find where a weight becomes negative.|Виведіть умови Каруша — Куна — Таккера. Змінюйте кореляцію, зберігаючи додатну визначеність. Знайдіть, коли вага стає від’ємною.
C=np.array([[4,1,.1],[1,2,.3],[.1,.3,3.]])/100
mu=np.array([.03,.07,.12])
A=np.vstack([np.ones(3),mu])
M=np.block([[2*C,A.T],[A,np.zeros((2,2))]])
risks,targets=[],np.linspace(.03,.12,51)
for t in targets:
    w=la.solve(M,[0,0,0,1,t])[:3]
    assert np.allclose(A@w,[1,t])
    risks.append(np.sqrt(w@C@w))
print("Minimum grid risk",min(risks))
plot(targets,risks,"Volatility")
---
Mean-reverting rates|Повернення ставки до середнього|17 19 20|Solve a deterministic short-rate equation and integrate it to find discount factors.|Розв’яжіть детерміноване рівняння короткої ставки та проінтегруйте його для пошуку множників дисконтування.|Double the grid density. Identify which of the ODE and quadrature errors dominates by changing solver tolerances.|Подвойте густоту сітки. Змінюючи допуски, визначте, яка похибка переважає, інтегрування чи розв’язання рівняння.
a,b,r=.8,.04,.09
t=np.linspace(0,10,80)
s=integrate.solve_ivp(lambda t,z:a*(b-z),(0,10),[r],t_eval=t,rtol=1e-9,atol=1e-11)
p=np.exp(-integrate.cumulative_trapezoid(s.y[0],t,initial=0))
q=np.exp(-b*t-(r-b)*(1-np.exp(-a*t))/a)
print("Max error",max(abs(p-q)))
plot(t,p,"Discount")
plot(t,q,"Exact")
---
Three-body orbit|Задача трьох тіл|19 20 21|Track energy along a figure-eight orbit using velocity Verlet and adaptive Runge–Kutta.|Простежте енергію на орбіті у формі вісімки за допомогою Верле та адаптивного методу Рунге — Кутти.|Extend the time interval to ten periods. Compare energy drift, position error and evaluation counts.|Подовжте інтервал до десяти періодів. Порівняйте дрейф енергії, похибку положення й кількість обчислень.
q=np.array([[.97000436,-.24308753],[-.97000436,.24308753],[0.,0.]])
v=np.outer([1.,1.,-2.],[.466203685,.43236573])
def acc(q):
    d=q[None,:,:]-q[:,None,:]
    r=np.linalg.norm(d,axis=2)+np.eye(3)
    return (d/r[:,:,None]**3).sum(axis=1)
def E(q,v):
    return (v*v).sum()/2-sum(1/np.linalg.norm(q[i]-q[j]) for i in range(3) for j in range(i))
def rhs(t,y):
    return np.r_[y[6:],acc(y[:6].reshape(3,2)).ravel()]
h=.01
t=np.arange(634)*h
ref=integrate.solve_ivp(rhs,(0,t[-1]),np.r_[q.ravel(),v.ravel()],t_eval=t,rtol=1e-9,atol=1e-11)
en=[]
for k in t:
    en.append(E(q,v))
    v+=h/2*acc(q)
    q+=h*v
    v+=h/2*acc(q)
print("Energy range",np.ptp(en))
plot(t,en,"Verlet")
plot(t,[E(*row.reshape(2,3,2)) for row in ref.y.T],"RK45")
---
Heat in a rod|Тепло у стрижні|16 19 24|Solve the heat equation on a unit rod with cold endpoints and sinusoidal initial temperature.|Розв’яжіть рівняння теплопровідності на одиничному стрижні з холодними кінцями та синусоїдальною початковою температурою.|Add a small high-frequency perturbation. Reduce the number of time steps until the explicit solution grows.|Додайте мале високочастотне збурення. Зменшуйте кількість часових кроків до зростання явного розв’язку.
n,m=32,26
x=np.arange(1,n)/n
r=.01*n*n/m
I=np.eye(n-1)
D=np.diag(np.ones(n-2),1)
D=D+D.T-2*I
a=b=np.sin(np.pi*x)
M=la.solve(I-r*D/2,I+r*D/2)
for k in range(m):
    a=M@a
    b=b+r*D@b
exact=np.exp(-np.pi**2*.01)*np.sin(np.pi*x)
print("CN",max(abs(a-exact)),"Euler",max(abs(b-exact)))
plot(x,a,"CN")
plot(x,b,"Euler")
plot(x,exact,"Exact")
---
Image compression|Стиснення зображення|10 25 26|Use a truncated SVD to compress a synthetic grayscale image.|Стисніть модельне зображення у відтінках сірого за допомогою усіченого SVD.|Find the smallest rank with relative error below 5%. Compare k(m+n+1) stored values with mn pixels.|Знайдіть найменший ранг із відносною похибкою нижче 5%. Порівняйте k(m+n+1) збережених значень із mn пікселями.
y,x=np.mgrid[-1:1:80j,-1:1:96j]
A=.7*(x*x+y*y<.6)+.3*np.cos(12*x*y)**2
U,s,V=la.svd(A,full_matrices=False)
ranks=np.arange(1,33)
errors=[la.norm(s[k:])/la.norm(s) for k in ranks]
k=8
B=(U[:,:k]*s[:k])@V[:k]
print(k,la.norm(A-B)/la.norm(A),errors[k-1])
plot(ranks,errors,"Relative error")
image(A)
image(B)
`.trim().split('\n---\n').map(t=>{const [line,...body]=t.split('\n');return [...line.split('|'),body.join('\n')]});

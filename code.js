const programs=[];
programs.push(...[
  [
    "let gap = 1;\nwhile (1 + gap / 2 !== 1) {\n  gap /= 2;\n}\nconsole.log(\"ε =\", gap);\nconsole.log(0.1 + 0.2, 0.3);\nconsole.log((1e16 + 1) - 1e16);",
    "format long e\ngap = 1;\nwhile 1 + gap/2 ~= 1\n    gap = gap/2;\nend\ndisp([gap eps(1)])\ndisp(0.1 + 0.2 - 0.3)\ndisp((1e16 + 1) - 1e16)"
  ],
  [
    "for (let k = 1; k <= 18; k++) {\n  const h = 10 ** (-k);\n  const a = Math.sqrt(1 + h);\n  const direct = a - 1;\n  const stable = h / (a + 1);\n  console.log(k, direct, stable);\n}",
    "h = 10.^(-(1:18));\na = sqrt(1+h);\ndirect = a - 1;\nstable = h ./ (a+1);\ndisp([h' direct' stable'])\nloglog(h, abs(direct-stable), 'o-')"
  ],
  [
    "function orbit(r, x, n) {\n  const points = [x];\n  for (let i = 0; i < n; i++) {\n    x = r * x * (1 - x);\n    points.push(x);\n  }\n  return points;\n}\nconsole.log(orbit(3.2, 0.21, 80).slice(-8));",
    "r = 2.5:0.001:4;\nx = 0.21*ones(size(r));\nfigure; hold on\nfor k = 1:500\n    x = r.*x.*(1-x);\n    if k > 400\n        plot(r,x,'.','MarkerSize',1)\n    end\nend\nxlabel('r'); ylabel('x'); hold off"
  ],
  [
    "const f = x => x*x - 2;\nlet a = 1, b = 2;\nif (f(a)*f(b) > 0) throw Error(\"Invalid bracket\");\nfor (let k = 0; k < 60 && (b-a)/2 > 1e-9; k++) {\n  const m = a + (b-a)/2;\n  if (f(m) === 0) { a = b = m; break; }\n  if (f(a)*f(m) < 0 || f(a) === 0) b = m;\n  else a = m;\n}\nconsole.log((a+b)/2, (b-a)/2);",
    "f = @(x) x.^2 - 2;\na = 1; b = 2;\nassert(f(a)*f(b) <= 0)\nfor k = 1:60\n    if (b-a)/2 <= 1e-9, break; end\n    m = a + (b-a)/2;\n    if f(a)*f(m) <= 0, b=m; else, a=m; end\nend\ndisp([(a+b)/2 (b-a)/2 fzero(f,[1 2])])"
  ],
  [
    "let x = 2;\nconst f = x => x*x - 2, df = x => 2*x;\nfor (let k=0; k<30; k++) {\n  console.log(k, x, Math.abs(f(x)));\n  if (Math.abs(f(x)) < 1e-12) break;\n  if (Math.abs(df(x)) < 1e-14) throw Error(\"Small slope\");\n  x -= f(x)/df(x);\n}",
    "x = 2;\nfor k = 1:30\n    disp([k x abs(x^2-2)])\n    if abs(x^2-2)<1e-12, break; end\n    assert(abs(2*x)>1e-14)\n    x = x-(x^2-2)/(2*x);\nend\n[X,Y] = meshgrid(linspace(-2,2,450));\nZ = X + 1i*Y;\nfor k = 1:35\n    Z = Z-(Z.^3-1)./(3*Z.^2);\nend\nimagesc(angle(Z)); axis image xy"
  ],
  [
    "const f = x => x*x - 2;\nlet a = 1, b = 2, u = f(a), v = f(b);\nfor (let k=0; k<30 && Math.abs(v)>1e-12; k++) {\n  if (Math.abs(v-u)<1e-15) throw Error(\"Flat secant\");\n  const c = b-v*(b-a)/(v-u);\n  a=b; u=v; b=c; v=f(b);\n  console.log(k+1,b,v);\n}",
    "f = @(x) x^2-2;\na = 1; b = 2;\nfor k = 1:30\n    if abs(f(b))<1e-12, break; end\n    assert(abs(f(b)-f(a))>1e-15)\n    c = b-f(b)*(b-a)/(f(b)-f(a));\n    a = b; b = c;\n    disp([k b f(b)])\nend"
  ],
  [
    "const A = [[1,2,5],[3,1,5]];\nconst n = A.length, x = Array(n).fill(0);\nfor (let k=0; k<n; k++) {\n  let p=k;\n  for(let i=k+1;i<n;i++)\n    if(Math.abs(A[i][k])>Math.abs(A[p][k])) p=i;\n  [A[p],A[k]] = [A[k],A[p]];\n  if(!A[k][k]) throw Error(\"Zero pivot\");\n  for(let i=k+1;i<n;i++){\n    const m=A[i][k]/A[k][k];\n    for(let j=k;j<=n;j++) A[i][j]-=m*A[k][j];\n  }\n}\nfor(let i=n-1;i>=0;i--){\n  let b=A[i][n];\n  for(let j=i+1;j<n;j++) b-=A[i][j]*x[j];\n  x[i]=b/A[i][i];\n}\nconsole.log(A,x);",
    "A = [1 2; 3 1]; b = [5;5];\nT = [A b];\n[~,p] = max(abs(T(:,1)));\nT([1 p],:) = T([p 1],:);\nT(2,:) = T(2,:)-T(2,1)/T(1,1)*T(1,:);\nx = T(:,1:2)\\T(:,3);\ndisp([x A*x-b])"
  ],
  [
    "const A=[[4,2],[2,3]];\nconst m=A[1][0]/A[0][0];\nconst u=A[1][1]-m*A[0][1];\nfunction solve(b) {\n  const y=b[1]-m*b[0];\n  const x2=y/u;\n  return [(b[0]-A[0][1]*x2)/A[0][0],x2];\n}\nconsole.log(solve([6,5]), solve([4,4]));",
    "A = [4 2;2 3];\nB = [6 4;5 4];\n[L,U,P] = lu(A);\nY = L\\(P*B);\nX = U\\Y;\ndisp(X)\ndisp(norm(A*X-B))"
  ],
  [
    "const omega=1.1;\nlet x=0, y=0;\nfor (let k=1; k<=30; k++) {\n  x += omega*((5-y)/4-x);\n  y += omega*((4-x)/3-y);\n  const r=Math.hypot(4*x+y-5,x+3*y-4);\n  console.log(k,x,y,r);\n  if (r<1e-10) break;\n}",
    "w = 1.1; x = 0; y = 0;\nfor k = 1:30\n    x = x + w*((5-y)/4-x);\n    y = y + w*((4-x)/3-y);\n    r = norm([4*x+y-5; x+3*y-4]);\n    disp([k x y r])\n    if r<1e-10, break; end\nend"
  ],
  [
    "let x=1, y=1;\nconst a=4, b=1;\nfor(let k=0;k<10;k++){\n  const length=Math.hypot(a*x,b*y);\n  x=a*x/length;\n  y=b*y/length;\n  const lambda=a*x*x + b*y*y;\n  console.log(k+1,lambda,Math.hypot((a-lambda)*x,(b-lambda)*y));\n}",
    "A = diag([4 1]); v = [1;1];\nfor k = 1:10\n    v = A*v; v = v/norm(v);\n    lambda = v'*A*v;\n    disp([k lambda norm(A*v-lambda*v)])\nend"
  ],
  [
    "let x=2,y=2;\nfor(let k=0;k<12;k++){\n  const a=x*x+y*y-2, b=x-y;\n  if(Math.hypot(a,b)<1e-12) break;\n  const det=-2*(x+y);\n  if(Math.abs(det)<1e-14) throw Error(\"Singular Jacobian\");\n  const dx=(a+2*y*b)/det, dy=(a-2*x*b)/det;\n  x+=dx; y+=dy;\n  console.log(x,y);\n}",
    "z = [2;2];\nfor k = 1:12\n    x=z(1); y=z(2);\n    F = [x*x+y*y-2; x-y];\n    if norm(F)<1e-12, break; end\n    J = [2*x 2*y;1 -1];\n    z = z-J\\F;\n    disp(z')\nend"
  ],
  [
    "const rho=28, beta=8/3, sigma=10;\nconst F=(x,y,z)=>[sigma*(y-x), x*(rho-z)-y, x*y-beta*z];\nconsole.log([0,0,0],F(0,0,0));\nif(rho>1) for(const sign of [-1,1]){\n  const x=sign*Math.sqrt(beta*(rho-1));\n  console.log([x,x,rho-1], F(x,x,rho-1));\n}",
    "rho=28; beta=8/3; sigma=10;\nz=[9;9;28];\nfor k=1:20\n    x=z(1); y=z(2); a=z(3);\n    F=[sigma*(y-x);x*(rho-a)-y;x*y-beta*a];\n    if norm(F)<1e-11, break; end\n    J=[-sigma sigma 0;rho-a -1 -x;y x -beta];\n    z=z-J\\F;\nend\ndisp(z)"
  ]
]);
programs.push(...[
  [
    "const X=[0,1,2], Y=[1,3,9];\nfunction interpolate(x) {\n  return Y.reduce((sum,y,i)=>{\n    let basis=1;\n    for(let j=0;j<X.length;j++)\n      if(j!==i) basis*=(x-X[j])/(X[i]-X[j]);\n    return sum+y*basis;\n  },0);\n}\nconsole.log(interpolate(1.5));",
    "X=[0 1 2]; Y=[1 3 9]; x=1.5;\np=0;\nfor i=1:length(X)\n    j=find((1:length(X))~=i);\n    p=p+Y(i)*prod((x-X(j))./(X(i)-X(j)));\nend\ndisp(p)"
  ],
  [
    "const Y=[0,1,0], h=1;\nconst M=[0, 1.5*(Y[2]-2*Y[1]+Y[0])/(h*h), 0];\nfunction spline(x) {\n  const i=x<h?0:1;\n  const b=x/h-i, a=1-b;\n  return a*Y[i]+b*Y[i+1]+h*h/6*\n    ((a**3-a)*M[i]+(b**3-b)*M[i+1]);\n}\nfor(let k=0;k<=8;k++) console.log(k/4,spline(k/4));",
    "Y=[0 1 0]; h=1;\nM=[0, 1.5*diff(Y,2)/h^2, 0];\nx=0:0.01:2;\ni=1+(x>=h);\nb=x/h-i+1; a=1-b;\nS=a.*Y(i)+b.*Y(i+1)+h^2/6*((a.^3-a).*M(i)+(b.^3-b).*M(i+1));\nplot(x,S,0:2,Y,'o')\ndisp(S(51))"
  ],
  [
    "const x=[0,1,2], y=[1,2,2];\nconst sum=a=>a.reduce((s,v)=>s+v,0);\nconst mx=sum(x)/x.length, my=sum(y)/y.length;\nconst slope=sum(x.map((v,i)=>(v-mx)*(y[i]-my)))/\n            sum(x.map(v=>(v-mx)**2));\nconst intercept=my-slope*mx;\nconst residuals=x.map((v,i)=>y[i]-slope*v-intercept);\nconsole.log(intercept,slope,residuals);",
    "x=[0;1;2]; y=[1;2;2];\nA=[ones(size(x)),x];\n[Q,R]=qr(A,0);\nc=R\\(Q'*y);\ndisp(c)\ndisp(y-A*c)\nplot(x,y,'o',x,A*c)"
  ],
  [
    "const f=Math.sin, x=1;\nfor(let k=1;k<=16;k++){\n  const h=10**(-k);\n  const forward=(f(x+h)-f(x))/h;\n  const center=(f(x+h)-f(x-h))/(2*h);\n  console.log(h,Math.abs(forward-Math.cos(x)),\n                Math.abs(center-Math.cos(x)));\n}",
    "h=10.^(-(1:16)); x=1;\nD1=(sin(x+h)-sin(x))./h;\nD2=(sin(x+h)-sin(x-h))./(2*h);\nloglog(h,abs(D1-cos(x)),h,abs(D2-cos(x)))\nlegend('Forward','Central')"
  ],
  [
    "const n=8, f=Math.sin, h=Math.PI/n;\nif(n%2 || n<=0) throw Error(\"Use an even positive n\");\nlet M=0,T=0,S=0;\nfor(let i=0;i<n;i++) {\n  M+=h*f((i+.5)*h);\n  T+=h*(f(i*h)+f((i+1)*h))/2;\n  if(i%2===0) S+=h*(f(i*h)+4*f((i+1)*h)+f((i+2)*h))/3;\n}\nconsole.log(M,T,S);",
    "n=8; h=pi/n; x=linspace(0,pi,n+1);\ny=sin(x);\nM=h*sum(sin(x(1:end-1)+h/2));\nT=trapz(x,y);\nS=h/3*(y(1)+4*sum(y(2:2:n))+2*sum(y(3:2:n-1))+y(end));\ndisp([M T S])"
  ],
  [
    "const f=x=>1/(1+100*(x-.4)**2);\nconst S=(a,b)=>(b-a)*(f(a)+4*f((a+b)/2)+f(b))/6;\nfunction adaptive(a,b,tol,depth=0){\n  const c=(a+b)/2, fine=S(a,c)+S(c,b);\n  const err=(fine-S(a,b))/15;\n  if(Math.abs(err)<=tol) return fine+err;\n  if(depth>=25) throw Error(\"Depth limit\");\n  return adaptive(a,c,tol/2,depth+1)\n       + adaptive(c,b,tol/2,depth+1);\n}\nconst q=.5/Math.sqrt(3);\nconsole.log((f(.5-q)+f(.5+q))/2, adaptive(0,1,1e-9));",
    "f=@(x) 1./(1+100*(x-0.4).^2);\nq=0.5/sqrt(3);\ndisp(mean(f([0.5-q 0.5+q])))\ndisp(integral(f,0,1,'AbsTol',1e-10,'RelTol',1e-10))\nJ=@(x) integral(@(t) cos(x*sin(t)),0,pi)/pi;\ndisp(fzero(J,[2 3]))"
  ],
  [
    "let y=1;\nconst lambda=-2, h=.25;\nfor(let k=0;k<=12;k++){\n  console.log(k*h,y,Math.exp(lambda*k*h));\n  y+=h*lambda*y;\n}",
    "lambda=-2; h=0.25; t=0:h:3;\ny=ones(size(t));\nfor k=1:length(t)-1\n    y(k+1)=y(k)+h*lambda*y(k);\nend\nplot(t,y,'o-',t,exp(lambda*t))"
  ],
  [
    "const f=(t,y)=>y, h=.2;\nlet t=0, y=1;\nfor(let i=0;i<5;i++){\n  const k1=f(t,y);\n  const k2=f(t+h/2,y+h*k1/2);\n  const k3=f(t+h/2,y+h*k2/2);\n  const k4=f(t+h,y+h*k3);\n  y+=h*(k1+2*k2+2*k3+k4)/6;\n  t+=h;\n  console.log(t,y,Math.abs(y-Math.exp(t)));\n}",
    "f=@(t,y) y;\nh=0.2; t=0; y=1;\nfor i=1:5\n    k1=f(t,y);\n    k2=f(t+h/2,y+h*k1/2);\n    k3=f(t+h/2,y+h*k2/2);\n    k4=f(t+h,y+h*k3);\n    y=y+h*(k1+2*k2+2*k3+k4)/6;\n    t=t+h;\n    disp([t y abs(y-exp(t))])\nend\nopt=odeset('RelTol',1e-8,'AbsTol',1e-10);\n[T,Y]=ode45(f,[0 1],1,opt);\ndisp(Y(end))"
  ],
  [
    "let x=1,y=0,u=0,v=1;\nconst n=100, h=2*Math.PI/n;\nfunction kick(){\n  const g=-h/(2*Math.hypot(x,y)**3);\n  u+=g*x; v+=g*y;\n}\nfor(let i=1;i<=n;i++){\n  kick();\n  x+=h*u; y+=h*v;\n  kick();\n  if(i%10===0)\n    console.log(i,x,y,(u*u+v*v)/2-1/Math.hypot(x,y));\n}",
    "r=[1;0]; v=[0;1]; n=100; h=2*pi/n;\na=@(r) -r/norm(r)^3;\npath=zeros(2,n+1); path(:,1)=r;\nfor k=1:n\n    v=v+h*a(r)/2;\n    r=r+h*v;\n    v=v+h*a(r)/2;\n    path(:,k+1)=r;\nend\nplot(path(1,:),path(2,:)); axis equal\ndisp(dot(v,v)/2-1/norm(r))"
  ],
  [
    "function miss(s) {\n  let y=0, v=s;\n  const h=.01;\n  for(let k=0;k<100;k++){\n    y+=h*(v-h);\n    v-=2*h;\n  }\n  return y-1;\n}\nconst a=0,b=3;\nconst slope=b-miss(b)*(b-a)/(miss(b)-miss(a));\nconsole.log(slope, miss(slope));",
    "s=fzero(@miss,[0 3]);\ndisp([s miss(s)])\nfunction r=miss(s)\n    [~,z]=ode45(@(t,z) [z(2);-2],[0 1],[0;s]);\n    r=z(end,1)-1;\nend"
  ],
  [
    "const n=6;\nlet U=Array.from({length:n},()=>Array(n).fill(0));\nU[0].fill(100);\nfor(let k=0;k<100;k++){\n  const V=U.map(row=>row.slice());\n  for(let i=1;i<n-1;i++)\n    for(let j=1;j<n-1;j++)\n      V[i][j]=(U[i-1][j]+U[i+1][j]+U[i][j-1]+U[i][j+1])/4;\n  U=V;\n}\nU.forEach(row=>console.log(row.map(x=>+x.toFixed(3))));",
    "n=4; e=ones(n,1);\nT=spdiags([-e 2*e -e],-1:1,n,n);\nA=kron(speye(n),T)+kron(T,speye(n));\nB=zeros(n); B(1,:)=100;\nU=reshape(A\\B(:),n,n);\ndisp(U)\nimagesc(U); colorbar"
  ],
  [
    "const n=15, r=.8;\nlet u=Array.from({length:n},(_,i)=>Math.sin(Math.PI*(i+1)/(n+1)));\nfor (let k=0;k<20;k++) {\n  const a=-r/2, b=1+r;\n  const d=u.map((v,i)=>(1-r)*v-a*((u[i-1]||0)+(u[i+1]||0)));\n  const p=Array(n).fill(b);\n  for(let i=1;i<n;i++){\n    const m=a/p[i-1];\n    p[i]-=m*a;\n    d[i]-=m*d[i-1];\n  }\n  for(let i=n-1;i>=0;i--)\n    u[i]=(d[i]-a*(u[i+1]||0))/p[i];\n}\nconsole.log(u);",
    "n=15; r=0.8; e=ones(n,1);\nD=spdiags([e -2*e e],-1:1,n,n);\nx=(1:n)'/(n+1); u=sin(pi*x);\nA=decomposition(speye(n)-r*D/2);\nB=speye(n)+r*D/2;\nfor k=1:20\n    u=A\\(B*u);\nend\nplot([0;x;1],[0;u;0])"
  ]
]);

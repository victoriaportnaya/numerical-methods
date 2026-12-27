// Rasterize the sampled height field using orthographic projection and a depth test.
// The grid is drawn in surface coordinates so that it follows every fold.
function surfacePixels(w,h,angle,tilt,t,amp,lines,shape,quick=false){
  const {cos,sin,hypot,sqrt,min,max,abs,round,floor,ceil,exp}=Math;
  const sa=sin(angle),ca=cos(angle),st=sin(tilt),ct=cos(tilt);
  function field(u,v){
    if(shape===1)return amp*(.61*(u*u-v*v)*cos(.6*t)+.73*u*v*sin(.6*t));
    if(shape===2){let r=hypot(u,v)*10.8;return amp*(r===0?1:sin(r)/r)*(.88+.12*cos(t))}
    return amp*(.80*exp(-6.1*(u*u+v*v))+.28*sin(3.95*u+2.7*v+t*.38)*cos(3.5*v-t*.21)+.16*cos(3*u-4.6*v-t*.29)-.075)
  }
  const n=quick?62:110;
  let px=0,p0=1e9,p1=-1e9;
  const mesh=Array.from({length:n+1},(_,j)=>Array.from({length:n+1},(_,i)=>{
    let u=i*2/n-1,v=j*2/n-1,f=field(u,v),x=ca*u-sa*v,y=st*(sa*u+ca*v)-ct*f,depth=ct*(sa*u+ca*v)+st*f;
    px=max(px,abs(x));p0=min(y,p0);p1=max(y,p1);
    const a=(field(u+.002,v)-f)*500,b=(field(u,v+.002)-f)*500,normal=1/sqrt(a*a+b*b+1);
    const vertical=normal*(a*sa+b*ca),side=normal*(a*ca-b*sa),toward=st*normal-ct*vertical;
    const brightness=.54*normal+.65*side+.26*vertical+.36*f;
    const lum=max(0,min(1,.39+.66*brightness)),z=max(0,min(1,.43+f*.83));
    return {x,y,depth,u:lines*i/n,v:lines*j/n,lum,z,toward};
  }));
  const size=min(w*.459/max(1.27,px),h*.93/max(1.5,p1-p0));
  for(const row of mesh)for(const p of row){p.x=p.x*size+w/2;p.y=(p.y-(p0+p1)*.5)*size+h*.51}
  let pixels=new Uint8ClampedArray(w*h*4),depth=new Float32Array(w*h);depth.fill(-10);
  const weight=max(.55,min(1.54,w/763));
  const ramp=[[28,31,114],[42,63,183],[52,123,239],[90,202,247],[162,232,238],[255,230,162],[255,162,101],[255,114,79]];
  const colors=Array.from({length:256},(_,i)=>{
    const index=i*7/255,k=min(6,floor(index));
    return ramp[k].map((f,j)=>f+(ramp[k+1][j]-f)*(index-k))
  });
  function draw(a,b,c){
    const x0=max(0,ceil(min(a.x,b.x,c.x))),x1=min(w-1,floor(max(a.x,b.x,c.x)));
    const y0=max(0,ceil(min(a.y,b.y,c.y))),y1=min(h-1,floor(max(a.y,b.y,c.y)));
    const bx=b.x-a.x,cx=c.x-a.x,by=b.y-a.y,cy=c.y-a.y;
    const det=bx*cy-by*cx;
    if(abs(det)<1e-7)return;
    const sx=cy/det,sy=-cx/det,qx=-by/det,qy=bx/det;
    const ux=sx*(b.u-a.u)+qx*(c.u-a.u),uy=sy*(b.u-a.u)+qy*(c.u-a.u),vx=sx*(b.v-a.v)+qx*(c.v-a.v),vy=sy*(b.v-a.v)+qy*(c.v-a.v);
    const du=1/hypot(ux,uy),dv=1/hypot(vx,vy);
    for(let y=y0;y<=y1;y++){
      let s=sx*(x0-a.x)+sy*(y-a.y),q=qx*(x0-a.x)+qy*(y-a.y);
      for(let x=x0;x<=x1;x++,s+=sx,q+=qx){
        let r=1-s-q;
        if(r<-.000001||s<-.000001||q<-.000001)continue;
        const id=y*w+x,dep=r*a.depth+s*b.depth+q*c.depth;
        if(dep<=depth[id])continue; depth[id]=dep;
        const u=r*a.u+s*b.u+q*c.u,v=r*a.v+s*b.v+q*c.v;
        const l=r*a.lum+s*b.lum+q*c.lum,z=r*a.z+s*b.z+q*c.z,cosine=r*a.toward+s*b.toward+q*c.toward;
        const lip=min(u*du,(lines-u)*du,v*dv,(lines-v)*dv);
        const d=min(abs(u-round(u))*du,abs(v-round(v))*dv);
        const k=min(1,max(0,.55+.50*weight-d)),rim=min(1,max(0,.52+1.55*weight-lip),1);
        let light=cosine<0?.13+.29*(1-l):l;
        const stroke=max(.58*k,rim*.87,.7*max(0,1-abs(cosine)*8)),surface=1-stroke;
        const p=id*4,base=colors[round(z*255)],shine=light**3*38;
        const lit=(.64+.43*light)*surface;
        const edge=stroke*max(0,1-z*1.94);
        pixels[p]=base[0]*lit+shine*surface+stroke*16+edge*40;
        pixels[p+1]=base[1]*lit+shine*surface+stroke*43+edge*190;
        pixels[p+2]=base[2]*lit+shine*surface+stroke*116+edge*137;
        pixels[p+3]=255
      }
    }
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const p=mesh[j],q=mesh[j+1];draw(p[i],p[i+1],q[i]);draw(p[i+1],q[i+1],q[i])
  }
  return pixels
}

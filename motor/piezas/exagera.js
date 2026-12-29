// Exagerar en 3D (receta de los reels chistosos): aplastar/estirar, carita para cualquier cosa, pedazos, polvo y onda.
// Uso: poner /*piezas*/ en escena3d.js y X=Exagera(E). Todo depende solo de t: sirve para cualquier cuadro suelto.
window.Exagera=E=>{const{T,S,m,caja}=E,cl=x=>Math.max(0,Math.min(1,x)),rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};const X={cl,rnd};
 // k>1 estira, k<1 aplasta; conserva el volumen
 X.estira=(o,k)=>{const q=1/Math.sqrt(k);o.scale.set(q,k,q)};
 // gelatina: después de un golpe en t0 oscila y se calma. a=.35 fuerte
 X.gelatina=(t,t0,a=.3,hz=4,cae=5)=>t<t0?1:1+a*Math.sin((t-t0)*hz*6.2832-1.57)*Math.exp(-(t-t0)*cae);
 // agacharse antes de saltar: baja hasta 1-a en d segundos y suelta en t0
 X.anticipa=(t,t0,d=.35,a=.35)=>{const u=(t-(t0-d))/d;return u<0||t>=t0?1:1-a*Math.sin(cl(u*1.15)*1.5708)};
 // tiembla cada vez más fuerte entre a y b
 X.tiembla=(t,a,b,f=.05)=>{const u=cl((t-a)/(b-a));return t<a||t>b?[0,0]:[(rnd(Math.floor(t*30))-.5)*f*2*u,(rnd(Math.floor(t*30)+99)-.5)*f*2*u]};
 // carita de dibujo: .pon({ojos:1..1.8, mira:[x,y], cejas:-1 enojo..1 susto, boca:0..1, parpado:0..1})
 X.carita=(s=1)=>{const g=new T.Group(),o=[],p=[],c=[],pa=[];for(const x of[-1,1]){const w=m(new T.SphereGeometry(.17*s,24,18),'#ffffff');w.position.set(x*.19*s,.12*s,0);g.add(w);o.push(w);const q=m(new T.SphereGeometry(.075*s,18,14),'#14162b');q.userData.sinTinta=1;g.add(q);p.push(q);const j=caja(.27*s,.065*s,.09*s,'#14162b',.02*s);g.add(j);c.push(j)}
  const b=m(new T.SphereGeometry(.16*s,24,16),'#5a1420');g.add(b);const l=m(new T.SphereGeometry(.09*s,18,12),'#ff6f7d');l.userData.sinTinta=1;g.add(l);
  g.pon=({ojos=1,mira=[0,0],cejas=0,boca=.15,parpado=0}={})=>{o.forEach((w,i)=>{const x=i?1:-1,k=ojos*(1-parpado*.9);w.scale.set(ojos,Math.max(.08,k),.6);w.position.set(x*.19*s*(1+(ojos-1)*.6),.12*s,0);p[i].visible=parpado<.7;p[i].position.set(w.position.x+mira[0]*.07*s*ojos,.12*s+mira[1]*.07*s*k,.1*s);const h=.3*s*(1+(ojos-1)*.75)+Math.max(0,cejas)*.09*s;c[i].position.set(w.position.x,h,.08*s);c[i].rotation.z=x*(cejas<0?-cejas*.5:-cejas*.3)});b.scale.set(1+boca*.25,.12+boca*1.35,.45);b.position.set(0,-.2*s-boca*.12*s,.02*s);l.visible=boca>.35;l.scale.set(1,.6,.5);l.position.set(0,-.28*s-boca*.18*s,.08*s)};g.pon();return g};
 // pedazos: .pon(t-t0) vuelan con gravedad, rebotan en y=piso
 X.pedazos=(n,cols,{tam=.16,fza=5,piso=0,sem=1}={})=>{const g=new T.Group(),L=[];for(let i=0;i<n;i++){const r=k=>rnd(sem*50+i*7+k),q=caja(tam*(.5+r(1)),tam*(.4+r(2)),tam*(.4+r(3)),cols[i%cols.length],.015);const a=r(4)*6.2832,f=fza*(.4+.6*r(5));L.push([q,Math.cos(a)*f*.6,f*(.7+r(6)*.6),Math.sin(a)*f*.6,r(7)*14-7,r(8)*14-7]);g.add(q)}S.add(g);g.pon=(d,x=0,y=0,z=0)=>{g.visible=d>=0;if(d<0)return;for(const[q,vx,vy,vz,a,b]of L){let h=y+vy*d-4.9*d*d,f=1;const cae=(vy+Math.sqrt(vy*vy+19.6*Math.max(0,y-piso)))/9.8;if(d>cae){const e=d-cae,v=vy*.35;h=piso+Math.max(0,v*e-4.9*e*e);f=(cae+Math.min(e,.5)*.4)/d}q.position.set(x+vx*d*f,Math.max(piso+tam*.3,h),z+vz*d*f);const w=Math.min(d,cae+.35);q.rotation.set(a*w,b*w,0)}};g.pon(-1);return g};
 // nubes de polvo que se abren y se achican, estilo dibujo
 X.polvo=(n=9,col='#f4ead6',r=.3)=>{const g=new T.Group(),L=[];for(let i=0;i<n;i++){const q=m(new T.SphereGeometry(r,16,12),col);L.push(q);g.add(q)}S.add(g);g.pon=(d,x=0,y=0,z=0,k=1,dur=.7)=>{const u=d/dur;g.visible=u>=0&&u<1;if(!g.visible)return;const e=1-Math.pow(1-u,3);L.forEach((q,i)=>{const a=i/n*6.2832+rnd(i)*.5,R=k*(.3+1.1*e)*(.7+.5*rnd(i+9));q.position.set(x+Math.cos(a)*R,y+k*(.1+.45*e*rnd(i+4)),z+Math.sin(a)*R*.7);q.scale.setScalar(Math.max(.01,k*(.35+rnd(i+2)*.8)*Math.sin(Math.min(1,u*1.05+.12)*3.1416)))})};g.pon(-1);return g};
 // onda de choque en el piso
 X.onda=(col='#ffffff')=>{const q=new T.Mesh(new T.RingGeometry(.86,1,56),new T.MeshBasicMaterial({color:col,transparent:true,side:2,depthWrite:false}));q.rotation.x=-1.5708;q.userData.sinTinta=1;S.add(q);q.pon=(d,x,y,z,k=3,dur=.5)=>{const u=d/dur;q.visible=u>=0&&u<1;if(!q.visible)return;q.position.set(x,y,z);q.scale.setScalar(.2+k*(1-Math.pow(1-u,3)));q.material.opacity=.8*(1-u)};q.pon(-1,0,0,0);return q};
 // pieza nueva: entra verde limón, rebota y a los d segundos toma su color
 X.nueva=(q,t,t0,col,d=1.3)=>{q.visible=t>=t0;if(t<t0)return;const u=t-t0,k=u<.35?1+.35*Math.sin(u/.35*3.1416)*(1-u/.35*.4):1;q.scale.setScalar(Math.min(1,u/.1)*k);const c=new T.Color('#b9ee2c').lerp(new T.Color(col),cl((u-d)/.35));q.traverse(o=>{if(o.isMesh&&o.material.color)o.material.color.copy(c)})};
 // carrera: la cámara no va parejo, acelera y se pasa un poquito
 X.pasa=u=>{u=cl(u);return 1+2.2*Math.pow(u-1,3)+1.2*Math.pow(u-1,2)};return X};

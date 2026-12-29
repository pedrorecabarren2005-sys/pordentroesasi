// MOTOR de 4 cilindros en línea, 4 tiempos, 8 válvulas, un árbol de levas arriba. Todo se calcula desde el giro del cigüeñal.
// const M4=Motor4(E,{corte:true}); M4.gira(ang) con ang en radianes del cigüeñal (2 vueltas = un ciclo). Orden de encendido 1-3-4-2.
// Ejes: cigüeñal a lo largo de X (y=0), cilindros hacia arriba, distribución en -X, volante en +X, corte mirando a +Z.
// M4.g grupo; M4.ver({bloque,culata,gases,cadena}) prende o apaga partes; M4.tiempo(i,ang) -> 'explosion'|'escape'|'admision'|'compresion'
window.Motor4=(E,o={})=>{const{T,S,m,caja,cil,torno,mat}=E,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),PI=Math.PI,TAU=PI*2;
 const Rg=.22,Lb=.78,D=.66,Rc=.25,YT=1.2,YL=1.934,X=i=>(i-1.5)*D,FIRE=[0,3*PI,PI,2*PI],GI=[0,PI,PI,0];
 const g=new T.Group();S.add(g);const P={};for(const k of['bloque','culata','gases','cadena','cig'])g.add(P[k]=new T.Group());
 const AC=mat('#c3ccd8'),AO=mat('#8b96a6'),AL=mat('#e3e8ee'),FE=mat('#5d6673'),COR=mat('#ffc928'),RO=mat('#d8432f'),BL=mat(o.color||'#3f6fb5');for(const q of[AC,AL,AO])q.userData.brillo=1;
 const ext=(f,an,ma,b=.012)=>{const s=new T.Shape();f(s);const G=new T.ExtrudeGeometry(s,{depth:an-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:26});G.translate(0,0,-an/2+b);G.rotateY(PI/2);return m(G,ma)};// queda en el plano YZ
 const eje=(r,l,ma,x,y,z,p)=>{const q=cil(r,l,ma,36);q.rotation.z=PI/2;q.position.set(x,y,z);p.add(q);return q};
 // ---- cigüeñal: apoyos, muñones y contrapesos en una sola pieza
 const CG=P.cig;for(let k=0;k<5;k++)eje(.095,.17,AC,(k-2)*D,0,0,CG);
 for(let i=0;i<4;i++){const s=GI[i]?-1:1;eje(.082,.2,AC,X(i),s*Rg,0,CG);for(const e of[-1,1]){const w=ext(h=>{h.moveTo(-.1,Rg*s);h.absarc(0,Rg*s,.115,s>0?PI:0,s>0?0:PI,s>0);if(s>0){h.lineTo(.15,-.02);h.absarc(0,-.03,.29,-.1,-PI+.1,true);h.lineTo(-.15,-.02)}else{h.moveTo(-.115,-Rg)}},.085,AO);
   if(s<0){w.geometry.dispose();w.geometry=ext(h=>{h.moveTo(.115,Rg);h.absarc(0,Rg,.115,0,PI,false);h.lineTo(-.15,-.02);h.absarc(0,-.03,.29,PI+.1,-.1,false);h.lineTo(.15,-.02)},.085,AO).geometry;w.rotation.x=PI}
   w.position.x=X(i)+e*.142;CG.add(w)}}
 // los apoyos unen los contrapesos de cilindros vecinos
 for(let k=0;k<5;k++)eje(.075,D*.62,AC,(k-2)*D,0,0,CG);
 const xV=2*D+.3,xD=-2*D-.3;eje(.1,.34,AC,xV-.12,0,0,CG);eje(.075,.42,AC,xD+.12,0,0,CG);
 const vol=eje(.58,.12,FE,xV+.08,0,0,CG);{const c=m(new T.TorusGeometry(.59,.03,8,72),AO);c.rotation.y=PI/2;c.position.x=xV+.08;CG.add(c);for(let i=0;i<8;i++){const b=cil(.035,.03,AC,6);b.rotation.z=PI/2;b.position.set(xV+.15,Math.cos(i*TAU/8)*.24,Math.sin(i*TAU/8)*.24);CG.add(b)}}
 // ---- bielas y pistones
 const BI=[],PT=[];for(let i=0;i<4;i++){const b=new T.Group();g.add(b);
  const aro=(r,ri,w,y,ma)=>{const q=m(new T.LatheGeometry([V(ri,-w/2),V(r,-w/2),V(r,w/2),V(ri,w/2),V(ri,-w/2)].map(p=>new T.Vector2(p.x,p.y)),40),ma);q.rotation.z=PI/2;q.position.y=y;b.add(q)};aro(.145,.083,.13,0,AL);aro(.088,.05,.12,Lb,AL);
  const cu=ext(h=>{h.moveTo(-.085,.11);h.lineTo(-.05,Lb-.07);h.lineTo(.05,Lb-.07);h.lineTo(.085,.11);h.closePath()},.07,AL);b.add(cu);const ra=ext(h=>{h.moveTo(-.035,.2);h.lineTo(-.02,Lb-.16);h.lineTo(.02,Lb-.16);h.lineTo(.035,.2);h.closePath()},.085,AO,.004);b.add(ra);for(const z of[-.125,.125]){const t=cil(.024,.19,FE,10);t.position.set(0,-.005,z);b.add(t)}BI.push(b);
  const p=new T.Group();g.add(p);const R=Rc-.008;p.add(torno([[0,.17],[R-.02,.17],[R,.155],[R,.125],[R-.016,.125],[R-.016,.11],[R,.11],[R,.08],[R-.016,.08],[R-.016,.065],[R,.065],[R,-.13],[R-.03,-.13],[R-.03,.0],[0,.0]],AL,56));eje(.048,.36,AC,0,0,0,p);PT.push(p)}
 // ---- bloque cortado: media camisa por cilindro, pared trasera y cárter
 const cam=[],BQ=P.bloque;for(let i=0;i<4;i++){const c=m(new T.CylinderGeometry(Rc+.012,Rc+.012,YT-.42,40,1,true,PI/2,PI),mat('#d5dbe3',{side:T.DoubleSide}));c.position.set(X(i),(YT+.42)/2,0);BQ.add(c)}
 {const h=YT-.42,yc=(YT+.42)/2;const at=caja(4*D+.14,h,.2,BL,.03);at.position.set(0,yc,-.4);BQ.add(at);for(let k=0;k<5;k++){const w=k==0||k==4?.18:D-2*Rc-.03,x=k==0?X(0)-Rc-.02-w/2:k==4?X(3)+Rc+.02+w/2:(k-2)*D;const q=caja(w,h,.36,BL,.012);q.position.set(x,yc,-.17);BQ.add(q);const f=caja(w,h,.03,COR,.006);f.position.set(x,yc,.01);BQ.add(f)}
  const ca=caja(4*D+.14,.9,.1,BL,.03);ca.position.set(0,-.02,-.46);BQ.add(ca);const ct=ext(s=>{s.moveTo(.0,-.62);s.lineTo(.46,-.62);s.lineTo(.5,-.4);s.lineTo(.42,-.4);s.lineTo(.4,-.55);s.lineTo(0,-.55);s.closePath()},4*D+.14,FE,.01);BQ.add(ct);const ac=caja(4*D,.07,.4,mat('#d9932a',{transparent:true,opacity:.85}),.01);ac.position.set(0,-.51,-.2);BQ.add(ac)}
 // ---- culata: válvulas, resortes, bujías y árbol de levas
 const CU=P.culata,VA=[],NU=[[-.115,'adm'],[.115,'esc']];{const t=caja(4*D+.14,.3,.3,BL,.02);t.position.set(0,YT+.16,-.33);CU.add(t);for(let i=0;i<4;i++){const f=m(new T.CylinderGeometry(Rc+.03,Rc+.012,.05,40,1,false,PI/2,PI),BL);f.position.set(X(i),YT+.04,0);CU.add(f)}
  for(let i=0;i<4;i++){for(const[dx,tp]of NU){const v=new T.Group(),c=tp=='adm'?mat('#4fa3ff'):mat('#ff6a3d');v.add(torno([[0,0],[.095,0],[.095,.018],[.03,.07],[.018,.12],[.018,.62],[0,.62]],c,32));const cz=cil(.062,.05,AC,26);cz.position.y=.645;v.add(cz);v.position.set(X(i)+dx,YT-.012,0);CU.add(v);
    const n=6,pts=[];for(let k=0;k<=90;k++){const a=k/90*n*TAU;pts.push(V(Math.cos(a)*.05,k/90,Math.sin(a)*.05))}const re=m(new T.TubeGeometry(new T.CatmullRomCurve3(pts),200,.015,8),mat('#aab4c2'));re.userData.brillo=1;re.position.set(X(i)+dx,YT+.36,0);CU.add(re);const gu=cil(.034,.16,FE,18);gu.position.set(X(i)+dx,YT+.27,0);CU.add(gu);VA.push({v,re,i,tp})}
   const bj=new T.Group();const a=cil(.03,.3,mat('#f7f7f2'),16);a.position.y=.3;const b=cil(.045,.07,AC,6);b.position.y=.13;const d=cil(.02,.12,AC,12);d.position.y=.05;bj.add(a,b,d);bj.position.set(X(i),YT+.0,.0);bj.rotation.x=-.42;CU.add(bj)}
 }
 const LV=new T.Group();LV.position.set(0,YL,0);CU.add(LV);eje(.05,4*D+.62,AC,-.12,0,0,LV);const RB=.075,AZ=.095;for(const q of VA){const ce=q.tp=='esc'?1.5*PI:2.5*PI;const l=ext(h=>{const N=60;for(let k=0;k<=N;k++){const a=k/N*TAU,d=Math.abs(((a+PI)%TAU)-PI),r=RB+AZ*Math.pow(Math.max(0,Math.cos(Math.min(PI/2,d*1.7))),2);const y=-Math.cos(a)*r,z=Math.sin(a)*r;k?h.lineTo(-z,y):h.moveTo(-z,y)}},.07,AO,.006);l.position.x=X(q.i)+(q.tp=='adm'?-.115:.115);l.rotation.x=(FIRE[q.i]+ce)/2*-1;LV.add(l)}
 // ---- distribución: piñones 1 a 2 y cadena
 const pin=(r,n,p,x,y,ma)=>{const w=new T.Group();w.position.set(x,y,0);p.add(w);const G=ext(h=>{for(let k=0;k<n*4;k++){const a=(k+.5)/(n*4)*TAU,rr=k%4<2?r+.022:r-.012;k?h.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):h.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}h.closePath()},.05,ma,.004);w.add(G);const c=cil(r*.45,.075,AC,24);c.rotation.z=PI/2;w.add(c);if(r>.15)for(let k=0;k<5;k++){const a=cil(r*.14,.06,FE,16);a.rotation.z=PI/2;a.position.set(0,Math.cos(k*TAU/5)*r*.7,Math.sin(k*TAU/5)*r*.7);w.add(a)}return w};
 const xC=xD+.02,r1=.125,p1=pin(r1,14,P.cadena,xC,0,AO),p2=pin(r1*2,28,P.cadena,xC,YL,AO);
 const CD=[],al=Math.asin(r1/YL),pc=[];{const N=40;for(let k=0;k<=N;k++){const a=-al+(PI+2*al)*k/N;pc.push([Math.cos(a)*r1*2.09,YL+Math.sin(a)*r1*2.09])}for(let k=0;k<=N;k++){const a=PI+al+(PI-2*al)*k/N;pc.push([Math.cos(a)*r1*1.15,Math.sin(a)*r1*1.15])}pc.push(pc[0])}
 const ds=[0];for(let k=1;k<pc.length;k++)ds.push(ds[k-1]+Math.hypot(pc[k][0]-pc[k-1][0],pc[k][1]-pc[k-1][1]));const LT=ds[ds.length-1],NE=Math.round(LT/.075);for(let k=0;k<NE;k++){const q=caja(.045,.062,.032,k%2?AC:FE,.012);q.userData.sinTinta=0;P.cadena.add(q);CD.push(q)}
 const enC=s=>{s=((s%LT)+LT)%LT;let k=1;while(ds[k]<s)k++;const u=(s-ds[k-1])/(ds[k]-ds[k-1]),a=pc[k-1],b=pc[k];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[0]-a[0],b[1]-a[1])]};
 // ---- gases dentro del cilindro
 const GA=[],CO={explosion:'#ff7a1a',escape:'#8d8f98',admision:'#58b9ff',compresion:'#b98cff'};for(let i=0;i<4;i++){const q=new T.Mesh(new T.CylinderGeometry(Rc-.012,Rc-.012,1,36),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.5,depthWrite:false}));q.userData.sinTinta=1;q.position.x=X(i);P.gases.add(q);const f=new T.Mesh(new T.SphereGeometry(.17,24,16),new T.MeshBasicMaterial({color:'#fff1a8',transparent:true,depthWrite:false}));f.userData.sinTinta=1;f.position.set(X(i),YT-.06,.02);P.gases.add(f);GA.push([q,f])}
 const fase=(i,a)=>(((a-FIRE[i])%(4*PI))+4*PI)%(4*PI),NT=['explosion','escape','admision','compresion'],tiempo=(i,a)=>NT[Math.floor(fase(i,a)/PI)%4];
 const alza=(q,a)=>{const c=q.tp=='esc'?1.5*PI:2.5*PI;let d=fase(q.i,a)-c;if(d>2*PI)d-=4*PI;if(d<-2*PI)d+=4*PI;return AZ*Math.pow(Math.max(0,Math.cos(Math.min(PI/2,Math.abs(d/2)*1.7))),2)};
 const gira=a=>{CG.rotation.x=a;for(let i=0;i<4;i++){const t=a+GI[i],y=Rg*Math.cos(t),z=Rg*Math.sin(t),yp=y+Math.sqrt(Lb*Lb-z*z);BI[i].position.set(X(i),y,z);BI[i].rotation.x=Math.atan2(-z,yp-y);PT[i].position.set(X(i),yp,0);
   const n=tiempo(i,a),f=fase(i,a),[q,fl]=GA[i],ab=yp+.172,h=Math.max(.012,YT-ab);q.scale.y=h;q.position.y=ab+h/2;q.material.color.set(CO[n]);q.material.opacity=n=='explosion'?.75-.4*(f/PI):n=='compresion'?.3+.35*((f-3*PI)/PI):.42;const u=f/(PI*.5);fl.visible=u<1;fl.scale.setScalar(.5+1.0*Math.min(1,u*2));fl.material.opacity=1-u}
  LV.rotation.x=a/2;for(const q of VA){const l=alza(q,a);q.v.position.y=YT-.012-l;q.re.scale.y=.255-l}p1.rotation.x=a;p2.rotation.x=a/2;CD.forEach((q,k)=>{const[z,y,r]=enC(k*LT/NE-a*r1*1.05);q.position.set(xC,y,z);q.rotation.x=r})};
 gira(0);return{g,gira,tiempo,fase,ver:v=>{for(const k in v)if(P[k])P[k].visible=!!v[k]},P,PT,BI,VA,X,alto:YL}};

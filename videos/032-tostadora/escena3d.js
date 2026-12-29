/*piezas*/window.Escena=THREE=>{const E=Tres(THREE,{SS:1.35,sombra:'#3a4a9a'}),{T,S,cam,m,caja,cil}=E,X=Exagera(E);const cielo=[new T.Color('#a9e2f2'),new T.Color('#4d8fd6'),new T.Color('#141a4a')];S.background=new T.Color('#a9e2f2');
 const pon=(g,q,x,y,z)=>{q.position.set(x,y,z);g.add(q);return q},ez=u=>{u=X.cl(u);return u*u*(3-2*u)},pr=(t,a,d)=>X.cl((t-a)/d);
 const pasto=m(new T.PlaneGeometry(300,300),'#8fcf6a');pasto.rotation.x=-1.5708;pasto.position.y=-1.02;S.add(pasto);
 // cocina
 const co=new T.Group();S.add(co);pon(co,caja(5,.16,2.2,'#e9dcc3',.05),0,-.08,0);pon(co,caja(4.8,.9,2,'#c98f5a',.05),0,-.6,0);pon(co,caja(6,4,.15,'#ffd98a',.04),0,1,-1.25);for(let i=0;i<4;i++)pon(co,caja(.08,.4,.08,'#7a4c2a',.02),-1.8+i*1.2,-.6,1.02);const ve=pon(co,caja(1.3,1.1,.1,'#8fd0f0',.03),-1.75,1.6,-1.16);pon(co,caja(1.5,.12,.2,'#fff',.03),-1.75,1.0,-1.1);
 const te=new T.Group();S.add(te);const ta=pon(te,caja(6.4,.25,3,'#c4482f',.05),0,0,0);ta.castShadow=false;ta.traverse(q=>q.castShadow=false);
 // tostadora: abajo en y=0
 const to=new T.Group();S.add(to);pon(to,caja(1.5,.95,.85,'#ff5a4d',.18),0,.55,0);pon(to,caja(1.55,.14,.9,'#23263f',.05),0,.1,0);for(const z of[-.17,.17])pon(to,caja(1.05,.03,.16,'#23263f',.01),0,1.025,z);const pal=pon(to,caja(.2,.09,.22,'#23263f',.03),.82,.7,0);const ca=X.carita(.95);pon(to,ca,0,.6,.44);
 const pan=new T.Group();S.add(pan);{const s=new T.Shape();s.moveTo(-.4,-.4);s.lineTo(.4,-.4);s.lineTo(.4,.18);s.quadraticCurveTo(.58,.5,.2,.48);s.lineTo(-.2,.48);s.quadraticCurveTo(-.58,.5,-.4,.18);s.closePath();const g=(d,b)=>{const q=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:.02,bevelSegments:2});q.translate(0,0,-d/2);return q};pan.add(m(g(.1,.03),'#b8692a'));const a=m(g(.15,.005),'#f4cf8c');a.scale.set(.86,.86,1);a.userData.sinTinta=1;pan.add(a)}
 const luna=m(new T.SphereGeometry(7,48,32),'#e8e6da');luna.position.set(0,97,-4);S.add(luna);for(const[a,b,r]of[[.3,.4,1.3],[-.5,.1,1],[.1,-.5,1.5],[-.2,.75,.8],[.75,-.1,.9]]){const q=m(new T.SphereGeometry(r,20,14),'#c9c5b6');q.userData.sinTinta=1;const d=new T.Vector3(a,b,1).normalize();q.position.copy(luna.position).addScaledVector(d,6.95);q.scale.set(1,1,.12);q.lookAt(luna.position);S.add(q)}
 const lc=X.carita(5);S.add(lc);const nub=[];for(let i=0;i<14;i++){const g=new T.Group(),x=(X.rnd(i)-.5)*22,y=14+i*2.1;for(let j=0;j<4;j++){const q=m(new T.SphereGeometry(1+X.rnd(i*9+j)*.6,16,12),'#ffffff');q.position.set(j*1.1-1.6,X.rnd(i+j)*.5,0);g.add(q)}g.position.set(x+(x>0?3:-3),y,-6-X.rnd(i+3)*8);S.add(g);nub.push(g)}
 const po=X.polvo(9),pe=X.pedazos(26,['#c4482f','#ffd98a','#8a2f20'],{tam:.34,fza:9,piso:-1}),on=X.onda(),ch=X.polvo(10,'#f7f4ea',1.1);

 // cuerpo que se vuelve transparente
 const cuerpo=to.children[0],negro=to.children[1];for(const q of[cuerpo,negro]){q.material=q.material.clone();q.material.transparent=true}
 const ad=new T.Group();S.add(ad);const ban=pon(ad,caja(1.2,.06,.34,'#c9d0da',.02),0,.2,0);const pla=pon(ad,caja(.36,.07,.2,'#5b6484',.02),0,.13,.2);
 const res=[-.62,.62].map(x=>{const p=[];for(let i=0;i<=90;i++){const u=i/90;p.push(new T.Vector3(Math.cos(u*6.2832*8)*.055,-u,Math.sin(u*6.2832*8)*.055))}const q=m(new T.TubeGeometry(new T.CatmullRomCurve3(p),220,.016,7),'#59c36a');q.position.set(x,1.0,.1);ad.add(q);return q});
 const im=new T.Group();ad.add(im);im.position.set(0,.125,.2);im.scale.y=.78;pon(im,caja(.12,.2,.16,'#8b93a7',.02),0,0,0);for(const x of[-.15,.15])pon(im,caja(.09,.2,.16,'#8b93a7',.02),x,0,0);pon(im,caja(.4,.07,.16,'#8b93a7',.02),0,-.11,0);const bo=[];for(let i=0;i<4;i++){const q=m(new T.TorusGeometry(.085,.021,8,20),'#e8862c');q.rotation.x=1.5708;pon(im,q,0,-.06+i*.043,0);bo.push(q)}
 const lu=new T.Mesh(new T.SphereGeometry(.3,18,14),new T.MeshBasicMaterial({color:'#ffe14a',transparent:true,opacity:.35,depthWrite:false}));lu.userData.sinTinta=1;im.add(lu);
 // cara y fuego del pan cohete
 const cp=X.carita(.62);pan.add(cp);cp.position.set(0,.06,.1);const fu=new T.Group();pan.add(fu);const lla=[['#ff5a1f',.2,1.1],['#ffb21e',.13,.8],['#fff3b0',.07,.5]].map(([c,r,h],i)=>{const q=m(new T.ConeGeometry(r,h,18),luzm(c));q.rotation.x=Math.PI;q.position.set(0,-.45-h/2,i*.03);q.userData.sinTinta=1;q.castShadow=false;fu.add(q);return q});function luzm(c){return new T.MeshBasicMaterial({color:c})}
 // afuera: barrio y avión
 const n0=S.children.length,MU=Mundo(E);MU.barrio(5,-2);MU.nubes(6);const af=new T.Group();S.children.slice(n0).forEach(q=>af.add(q));S.add(af);
 const av=new T.Group();af.add(av);{const f=m(new T.CapsuleGeometry(.55,2.4,8,22),'#ffffff');f.rotation.z=1.5708;av.add(f);pon(av,caja(.75,.09,3.6,'#3d86ff',.03),.1,-.1,0);pon(av,caja(.55,.95,.09,'#ff5a4d',.03),-1.55,.65,0);pon(av,caja(.4,.07,1.3,'#ff5a4d',.02),-1.55,.2,0);for(let i=0;i<4;i++){const q=m(new T.SphereGeometry(.1,14,10),'#5aa7d6');q.scale.z=.4;q.userData.sinTinta=1;pon(av,q,-.9+i*.38,.14,.52)}}const cv=X.carita(.8);av.add(cv);cv.position.set(1.05,.05,.48);cv.rotation.y=.35;
 const pe2=X.pedazos(30,['#c4482f','#8a2f20','#ffcf5c'],{tam:.36,fza:8,piso:-1,sem:4}),po2=X.polvo(10,'#f4ead6',.5);
 // palta
 const pt=new T.Group();S.add(pt);{const sv=a=>new T.SplineCurve(a.map(p=>new T.Vector2(...p))).getPoints(40).map(p=>[Math.max(0,p.x),p.y]);const q=E.torno(sv([[0,-1],[.5,-.92],[.82,-.55],[.8,-.1],[.55,.4],[.38,.8],[.2,1.02],[0,1.06]]),'#3f7a2e',40);q.scale.z=.55;pt.add(q);const a=E.torno(sv([[0,-.9],[.44,-.82],[.72,-.5],[.7,-.1],[.47,.38],[.3,.76],[.14,.94],[0,.97]]),'#d9e87a',40);a.scale.z=.4;a.position.z=.22;pt.add(a);const h=m(new T.SphereGeometry(.34,24,18),'#8a4a22');h.position.set(0,-.38,.5);pt.add(h)}const ch2=X.polvo(9,'#c9e06a',.8);
 let K=null;const rampa=(u,a,b)=>a+(b-a)*ez(u);
 E.draw=t=>{if(!K)K={im:at(0,'iman'),ap:at(1,'apaga'),ti:at(1,'ting'),pe:at(2,'pero'),fu:at(2,'fuerte'),a:at(3,'mas'),b0:TL.scenes[4].a-.25,b:at(4,'mas'),c0:TL.scenes[5].a-.2,c:at(5,'tostacohete'),pal:at(6,'palta')};
  const L1=K.c+2.05,PL=K.pal+.85;const i=t<K.b0?(t<K.a-.9?0:1):t<K.c0?2:3,t0=[K.ti-.1,K.a,K.b,K.c][i],d=t-t0,fuera=i==2&&d>.34,vuela=i==3&&d>0;
  // cuerpo
  const rx=ez(pr(t,K.im-.75,.35))*(1-ez(pr(t,K.ti-.08,.2)));for(const q of[cuerpo,negro]){q.material.opacity=1-(q===cuerpo?.74:.55)*rx;q.material.depthWrite=rx<.3;q.castShadow=rx<.3;q.userData.tinta=rx<.4?1:0}ca.visible=rx<.5;ad.visible=rx>.02;
  const an=[.12,.42,.5,.68][i];let k=X.anticipa(t,t0,[.25,.6,.55,.85][i],an);if(d>=0)k=X.gelatina(t,t0,[.12,.28,.36,.44][i],4,5)*(d<.09?1.15+.12*i:1);if(i==0&&t<1.2)k=X.gelatina(t,.26,.3,4,5);const v=X.tiembla(t,t0-.45-.2*i,t0,.02+.03*i);to.position.set(v[0],0,0);X.estira(to,k);ad.position.copy(to.position);ad.scale.copy(to.scale);
  // bandeja: abajo agarrada, sube con el resorte; en "un poquito" la vuelven a bajar
  let bj=i==0?(d<0?0:1-ez(pr(t,K.pe+1.2,.45))):(d<0?0:1);const yb=.3+.36*bj;ban.position.y=yb;pla.position.y=yb-.06;res.forEach(q=>q.scale.y=1.0-yb);pal.position.y=.28+.5*bj;
  const on=t<K.ap+.15;lu.visible=on;lu.scale.setScalar(1+.12*Math.sin(t*22));bo.forEach(q=>q.material.color.set(on?'#ffb21e':'#8a6a55'));
  // cara de la tostadora
  const h=habla(t);let c={ojos:1,mira:[.3*Math.sin(t*1.1),0],cejas:.25+.4*h,boca:.62*h,parpado:((t+1.2)%2.7)<.1?1:0};if(i==0&&d>=0&&t<K.pe)c={ojos:1.15,mira:[0,d<.75?.9:.3],cejas:.8,boca:.35};if(t>K.pe+.9&&t<K.a){c.cejas=-.7;c.mira=[.55*Math.sin((t-K.pe)*1.3),0];c.ojos=.9;c.parpado=.25;c.boca=.12+.5*h}if(i>0&&d<0){c.cejas=-1;c.mira=[0,-.2];c.ojos=.85;c.parpado=.1;c.boca=.1+.5*h}if(i>0&&d>=0){c={ojos:1.25+.2*i,mira:[0,.95],cejas:1,boca:.4+.22*i}}if(t<1.0){c.ojos=1+.5*Math.exp(-Math.max(0,t-.26)*5);c.cejas=t<.8?.9:.3;c.mira=t<.3?[0,.95]:[0,.2]}ca.pon(c);
  // pan
  let y=yb+.36,x=0,z=0,ro=0,rxp=0,es=.88;cp.visible=i==3&&d>0;fu.visible=vuela&&t<L1;if(i==0&&d>=0&&t<K.pe+1.6){const u=d/.36;if(u<2){y=.62+.42*Math.min(1,u*2)+1.25*(1-(u-1)*(u-1));rxp=u*3.1416}}
  if(t<.3){y=2.35-(2.35-.66)*Math.pow(t/.3,2);rxp=(1-t/.3)*1.2}
  if(i==1&&d>=0){const u=pr(t,t0,.13);y=.62+u*3.0;ro=.45*u}
  if(i==2&&d>=0){y=.62+d*26;ro=d*5}
  if(fuera){const u=d-.34;x=0;y=2.6+u*7.6;z=-2.3;ro=Math.sin(u*9)*.25;es=1.5;fu.visible=true}
  if(vuela){y=.62+88*Math.min(1,.55*(d/2.05)+.45*Math.pow(d/2.05,2));ro=.12*Math.sin(t*14);es=1.25;cp.pon({ojos:1.35,mira:[0,.8],cejas:1,boca:.75+.2*Math.sin(t*25)});lla.forEach((q,j)=>q.scale.set(1,.85+.35*Math.sin(t*50+j*2),1))}
  if(t>=L1){x=1.9;y=100.5;z=2.0;es=3*X.gelatina(t,L1,.35,5,5);ro=-.35;rxp=-.45;cp.pon({ojos:1,mira:[-.6,-.3],cejas:.5,boca:.1})}
  pan.position.set(x,y,z);pan.rotation.set(rxp,t>=L1?.3:0,ro);pan.scale.setScalar(es);
  po.pon(i?d:-1,0,.02,-.75,.8+.35*i,.6);on.visible;const adentro=!fuera&&!(vuela&&d>.45);
  // techo y cocina
  co.visible=to.visible=adentro;te.visible=adentro&&!(i==2&&d>.1)&&i<3;if(i==3)te.visible=false;ad.visible=ad.visible&&adentro;te.position.set(0,3.85+(i==1&&d>.13?.14*Math.exp(-(d-.13)*6)*Math.sin((d-.13)*40):0),0);pe.pon(i==1?d-.13:i==2&&!fuera?d-.1:-1,0,3.8,0);if(i==1)pe.children.forEach((q,j)=>q.visible=j<7);else pe.children.forEach(q=>q.visible=true);
  af.visible=fuera;pasto.visible=t<K.c+.9;pasto.position.y=fuera?0:-1.02;pe2.pon(fuera?d-.34:-1,0,3.6,-1.8);po2.pon(fuera?d-.36:-1,0,3.5,-1.4,1.1,.8);MU.t(t);
  if(fuera){const u=d-.34,s=Math.exp(-Math.max(0,u-.62)*3)*(u>.62?1:0);av.position.set(-3.6+u*2.6,8.1+s*.5*Math.sin((u-.62)*20)+.0,-2.6);av.rotation.z=s*.35*Math.sin((u-.62)*16);cv.pon({ojos:u>.45?1.6:1,mira:[u>.45?.2:.7,u>.45?-.7:0],cejas:u>.45?1:0,boca:u>.45?.85:.1})}
  nub.forEach(q=>q.visible=vuela);luna.visible=lc.visible=vuela;S.children.forEach(q=>{if(q.geometry&&q.geometry.type==='SphereGeometry'&&q.position.y>88&&q!==luna)q.visible=vuela});
  ch.pon(t-L1,1.9,100.3,1.9,1.25,.6);const g6=TL.scenes[6].a;const ha=t>g6-.05&&t<K.pal+.6?h:0;lc.position.set(0,97.4,3.1);lc.pon(t<L1?{ojos:.95,mira:[0,-.6],cejas:.2,boca:.08}:t<PL?{ojos:t<L1+.5?1.4:1.0,mira:t<g6?[.7,.8]:[0,.05],cejas:t<L1+.5?.8:-.75,boca:t<L1+.4?.5:.05+.6*ha}:{ojos:1.25,mira:[-.7,-.5],cejas:.9,boca:.25});
  {const u=pr(t,PL-.4,.4);pt.visible=t>PL-.4;const e=u;pt.position.set(-9*(1-e)-2.1*e,84*(1-e)+94.1*e,10*(1-e)+3.0*e);pt.rotation.set(0,.35*e,(1-e)*9+.5);pt.scale.setScalar(u<1?1.7:1.7*X.gelatina(t,PL,.35,5,5));ch2.pon(t-PL,-2.1,94.0,3.6,1.7,.6)}
  // cámara: cada toma con su plano
  let P;if(i==0){const a=ez(pr(t,K.im-.8,.7)),b=ez(pr(t,K.ti-.35,.3)),q=ez(pr(t,K.pe,.5)),z1=ez(pr(t,K.pe+.8,3.6));P=[.55*(1-a)*Math.cos(t*.5),1.25-.45*a+.55*b-.3*q,5.6-.55*a+1.3*b-1.0*q-1.6*z1,.72-.17*a+.75*b-.72*q]}
  else if(i==1)P=[.3,1.9,7.7,1.95];else if(i==2&&!fuera)P=[0,1.7-.3*pr(t,K.b0,.6),7.0-1.6*pr(t,K.b0,.6),1.25];else if(fuera){const u=d-.34;P=[1.3,4.0+u*2.6,14.2,4.4+u*2.5]}
  else{const u=ez(pr(t,K.c+.12,.3)),w=pr(t,K.c0,K.c-K.c0);P=d<0?[0,1.4-.6*w,6.2-2.4*w,.95-.35*w]:[.4*u,.8*(1-u)+(y-2.2)*u,3.8+4.2*u,.6*(1-u)+(y+.7)*u];const q=ez(pr(t,L1-.42,.42)),r=ez(pr(t,g6-.15,.5));P=[P[0]*(1-q),P[1]*(1-q)+96*q,P[2]*(1-q)+(27.5-2.5*r)*q,P[3]*(1-q)+98.0*q]}
  const gg=i&&d>=0?Math.exp(-d*7)*(.05+.05*i):0,gl=(t>=L1?Math.exp(-(t-L1)*5)*1.1:0)+(t>=PL?Math.exp(-(t-PL)*6)*.6:0)+(vuela&&t<L1?.05:0),s=n=>(X.rnd(Math.floor(t*30)+n)-.5)*2;cam.position.set(P[0]+s(1)*(gg+gl*.6),P[1]+s(2)*(gg+gl*.6),P[2]);cam.lookAt(fuera?.2:0,P[3],fuera?-2:0);if(E.foco)E.foco.value=fuera?16:P[2];const al=cam.position.y;S.background.copy(cielo[0]).lerp(cielo[1],fuera?0:X.cl((al-8)/25)).lerp(cielo[2],fuera?0:X.cl((al-30)/35));E.K=K;E.rx=rx;E.L1=L1;E.PL=PL;return E.frame()};return E};

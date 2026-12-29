// Piezas que funcionan: Freno(E), Diferencial(E), BombaPozo(E). Todas se ponen con .pon({...}) y dependen solo de lo que se les pasa.
(()=>{const cl=x=>Math.max(0,Math.min(1,x)),mix=(T,a,b,k)=>new T.Color(a).lerp(new T.Color(b),cl(k));
const base=E=>{const{T,S}=E,g=new T.Group();S.add(g);return{g,pon:(q,x,y,z,p=g)=>{q.position.set(x,y,z);p.add(q);return q},ez:(r,l,c,n=36)=>{const q=E.cil(r,l,c,n);q.rotation.x=Math.PI/2;return q},ex:(r,l,c,n=36)=>{const q=E.cil(r,l,c,n);q.rotation.z=Math.PI/2;return q}}};
// ---- FRENO: el eje va en Z, el disco mira a la cámara. pon({ang,pisa 0..1,calor 0..1,gasto 0..1}); partes: disco, mordaza, pastillas, pistones, manguera, rueda
window.Freno=E=>{const{T,m,caja}=E,{g,pon,ez}=base(E),gi=new T.Group();g.add(gi);
 const cara=(r1,r0,an,col)=>{const h=an/2,q=E.torno([[r0,-h],[r1,-h],[r1,h],[r0,h],[r0,-h]],col,72),w=new T.Group();q.rotation.x=Math.PI/2;q.material.side=T.DoubleSide;w.add(q);w.material=q.material;return w};
 const d1=cara(1.2,.62,.055,'#c3cad6'),d2=cara(1.2,.62,.055,'#c3cad6');d1.position.z=.1;d2.position.z=-.1;gi.add(d1,d2);for(let i=0;i<30;i++){const a=i/30*6.2832,q=caja(.5,.035,.15,'#8b93a7',.008);q.position.set(Math.cos(a)*.91,Math.sin(a)*.91,0);q.rotation.z=a+.25;gi.add(q)}
 const ho=[];for(let i=0;i<12;i++){const a=i/12*6.2832,q=ez(.035,.02,'#3a4157',14);q.position.set(Math.cos(a)*(.82+.16*(i%2)),Math.sin(a)*(.82+.16*(i%2)),.142);gi.add(q);ho.push(q)}
 const ca=E.torno([[0,.0],[.3,0],[.36,.02],[.6,.12],[.66,.14],[.66,.2],[.58,.2],[.34,.1],[0,.1]],'#6b7488',56);ca.rotation.x=Math.PI/2;ca.position.z=-.02;gi.add(ca);pon(ez(.2,.34,'#4b5266'),0,0,.16,gi);for(let i=0;i<5;i++){const a=i*1.2566;pon(ez(.045,.4,'#e8ecf2',16),Math.cos(a)*.38,Math.sin(a)*.38,.2,gi)}
 pon(ez(.16,1.1,'#4b5266'),0,0,-.65);
 // mordaza cortada arriba a la derecha (se ve adentro), a 0°
 const X=1.0,mo=new T.Group();g.add(mo);mo.position.x=X;const rojo='#e8372c';pon(caja(.62,1.15,.3,rojo,.08),.08,0,-.56,mo);pon(caja(.16,1.15,1.1,rojo,.05),.4,0,-.05,mo);const fr=pon(caja(.62,.26,.2,rojo,.06),.08,.44,.44,mo),fr2=pon(caja(.62,.26,.2,rojo,.06),.08,-.44,.44,mo);
 const cil=pon(ez(.27,.12,'#f2a19a',40),.02,0,-.41,mo);const pi=pon(ez(.22,.26,'#eef1f6',40),.02,0,-.36,mo);pon(ez(.235,.03,'#23263f',40),.02,0,-.352,mo);
 const pas=z=>{const p=new T.Group();mo.add(p);const a=caja(.42,.86,.05,'#23263f',.02),b=caja(.4,.82,1,'#d99a4e',.02);a.position.z=z*.03;p.add(a,b);p.f=b;p.z=z;return p},p1=pas(1),p2=pas(-1);
 // lengüeta que avisa
 const le=caja(.05,.3,.02,'#ffd21f',.008);mo.add(le);
 const mg=E.tubo([[X+.1,-.35,-.72],[X+.35,-.8,-.85],[X-.1,-1.35,-.75],[X-.6,-1.75,-.6]],.055,'#23263f');g.add(mg);const liq=[];for(let i=0;i<9;i++){const q=m(new T.SphereGeometry(.075,14,10),'#ffb21e');q.userData.sinTinta=1;g.add(q);liq.push(q)}const cur=new T.CatmullRomCurve3([[X-.6,-1.75,-.6],[X-.1,-1.35,-.75],[X+.35,-.8,-.85],[X+.1,-.35,-.72]].map(p=>new T.Vector3(...p)));
 const F={g,gira:gi,mordaza:mo,manguera:mg,partes:{disco:d1,piston:pi,p1,p2,le}};
 F.pon=({ang=0,pisa=0,calor=0,gasto=0,fluye=0}={})=>{gi.rotation.z=ang;const an=.17*(1-gasto)+.012,sep=.045*(1-pisa);for(const p of[p1,p2]){const z0=.14+sep;p.f.scale.z=an;p.f.position.z=p.z*(z0+an/2);p.children[0].position.z=p.z*(z0+an+.027);p.f.material.color.copy(mix(T,'#d99a4e','#ff5a1f',calor))}
  const zp=-(.14+sep+an+.054);pi.position.z=zp-.13;le.position.set(-.13,.3,-(.14+sep+.045));le.rotation.x=0;const c=mix(T,'#c3cad6','#ff4a12',calor);d1.material.color.copy(c);d2.material.color.copy(c);d1.material.emissive=d1.material.emissive||new T.Color(0);d1.material.emissive.set('#ff3a00');d1.material.emissiveIntensity=calor*.55;liq.forEach((q,i)=>{const u=(i/9+fluye*.35)%1;q.visible=pisa>.05;q.position.copy(cur.getPoint(u));q.scale.setScalar(.9+.4*pisa)})};F.pon();return F};
// ---- engranaje cónico: eje en +Y, diente hacia abajo del cono. n dientes, R radio grande, h alto
const conico=(E,n,R,r,h,col)=>{const{T,m}=E,g=new T.Group(),c=m(new T.CylinderGeometry(r*.86,R*.88,h,n*2),col);g.add(c);const L=Math.hypot(R-r,h)*.98,inc=Math.atan2(R-r,h);for(let i=0;i<n;i++){const a=i/n*6.2832,w=6.2832*R/n*.46,s=new T.Shape();s.moveTo(-w/2,-L/2);s.lineTo(w/2,-L/2);s.lineTo(w/2*r/R,L/2);s.lineTo(-w/2*r/R,L/2);s.closePath();const ge=new T.ExtrudeGeometry(s,{depth:R*.13,bevelEnabled:true,bevelSize:.006,bevelThickness:.012,bevelSegments:1});const q=m(ge,col);const p=new T.Group();p.rotation.y=a;q.position.set(0,0,(R+r)/2*.9);q.rotation.x=-inc;p.add(q);g.add(p)}return g};
// ---- DIFERENCIAL: ejes de ruedas en X, cardán viene por +Z. pon({car: ángulo corona, dif: cuánto se adelanta una rueda})
window.Diferencial=E=>{const{T,m,caja}=E,{g,pon,ex,ez}=base(E);const N=30,np=10,Rc=1.1;
 // corona (eje X)
 const caj=new T.Group();g.add(caj);const co=new T.Group();co.rotation.z=-Math.PI/2;co.position.x=-.62;caj.add(co);const cor=conico(E,N,Rc,Rc*.72,.24,'#ffb21e');co.add(cor);
 // jaula abierta que gira con la corona
 for(const s of[1,-1]){pon(caja(1.15,.13,.36,'#4d8fd6',.04),.05,s*.72,0,caj)}pon(caja(.12,1.5,.36,'#4d8fd6',.04),.62,0,0,caj);
 const cr=E.cil(.06,1.5,'#dfe5ec',20);caj.add(cr);
 const sat=[1,-1].map(s=>{const q=conico(E,10,.36,.2,.2,'#59c36a'),w=new T.Group();w.add(q);w.position.y=s*.46;if(s<0)w.rotation.x=0;else w.rotation.x=Math.PI;caj.add(w);return q});
 // planetarios en X (uno por rueda) con su palier
 const pla=[-1,1].map(s=>{const e=new T.Group();g.add(e);const q=conico(E,14,.44,.27,.2,s<0?'#ff5a4d':'#8055c9'),w=new T.Group();w.rotation.z=s<0?-Math.PI/2:Math.PI/2;w.position.x=s*.4;w.add(q);e.add(w);const p=ex(.12,2.1,s<0?'#ff8d84':'#a583e0');p.position.x=s*1.62;e.add(p);const ru=new T.Group();ru.position.x=s*2.65;e.add(ru);const t=ex(.95,.42,'#1b1d33',44),l=ex(.62,.45,'#c9d0da',36);ru.add(t,l);for(let i=0;i<5;i++){const b=caja(.47,.14,1.1,'#5b6484',.02);b.rotation.x=i*Math.PI/5;ru.add(b)}const mk=caja(.44,.12,.12,s<0?'#ff5a4d':'#8055c9',.02);mk.position.set(0,.8,0);ru.add(mk);e.ru=ru;return e});
 // piñón (eje Z)
 const pin=new T.Group();g.add(pin);const pq=conico(E,np,.4,.26,.32,'#e8ecf2'),pw=new T.Group();pw.rotation.x=-Math.PI/2;pw.position.set(-.13,0,1.0);pw.add(pq);pin.add(pw);const card=ez(.13,2.2,'#8b93a7');const cg=new T.Group();cg.position.set(-.13,0,2.2);cg.add(card);const mar=caja(.06,.32,1.4,'#ffd21f',.01);cg.add(mar);pin.add(cg);
 const D={g,jaula:caj,ruedas:pla.map(p=>p.ru),partes:{corona:cor,pinon:pin,satelites:sat,planetarios:pla}};
 // izquierda gira car-dif, derecha car+dif: siempre el promedio es la corona
 D.pon=({car=0,dif=0}={})=>{caj.rotation.x=car;pla[0].rotation.x=car-dif;pla[1].rotation.x=car+dif;const k=dif*14/10;sat[0].rotation.y=k;sat[1].rotation.y=k;pq.rotation.y=car*N/np;cg.rotation.z=car*N/np};D.pon();return D};
// ---- BOMBA DE POZO sumergible, cortada. eje Y. pon({ang, agua 0..1 (nivel del pozo), sale 0..1, t})
window.BombaPozo=E=>{const{T,m,caja,cil}=E,{g,pon}=base(E);const med=(r1,r0,h,col)=>{const q=E.torno([[r0,-h/2],[r1,-h/2],[r1,h/2],[r0,h/2],[r0,-h/2]],col,40);q.geometry.dispose();q.geometry=new T.LatheGeometry([[r0,-h/2],[r1,-h/2],[r1,h/2],[r0,h/2],[r0,-h/2]].map(p=>new T.Vector2(...p)),40,Math.PI/2,Math.PI);q.material.side=T.DoubleSide;return q};
 // tierra en capas cortada, tubo del pozo
 const cap=[['#8fcf6a',.22,0],['#b9824f',1.3,-.76],['#a06a3c',1.6,-2.2],['#c9b48a',2.4,-4.2]];for(const[c,h,y]of cap)for(const s of[1,-1])pon(caja(2.6,h,1.6,c,.03),s*2.0,y,-.4);pon(caja(1.6,5.4,.2,'#7a4c2a',.02),0,-2.7,-1.1);
 pon(med(.62,.56,5.4,'#dfe5ec'),0,-2.7,0).rotation.y=0;
 const ag=m(new T.CylinderGeometry(.55,.55,1,40,1,false,Math.PI/2,Math.PI),'#2f9be0');ag.material=ag.material.clone();ag.material.side=T.DoubleSide;ag.material.transparent=true;ag.material.opacity=.75;ag.castShadow=false;g.add(ag);
 // bomba: motor abajo, rejilla, etapas arriba
 const B=new T.Group();B.position.y=-4.6;g.add(B);pon(cil(.3,1.0,'#4b5266',36),0,-.05,0,B);pon(cil(.31,.08,'#ffd21f',36),0,.35,0,B);for(let i=0;i<10;i++){const a=i/10*6.2832;pon(caja(.04,.22,.04,'#c9d0da',.008),Math.cos(a)*.26,.56,Math.sin(a)*.26,B)}
 pon(med(.32,.29,1.5,'#59c36a'),0,1.45,0,B);const ej=pon(cil(.05,1.9,'#e8ecf2',18),0,1.3,0,B);const ims=[];for(let i=0;i<4;i++){const q=new T.Group();q.position.y=.9+i*.36;B.add(q);const d=cil(.25,.035,'#ff9a3c',36);q.add(d);const d2=cil(.25,.025,'#ffb66e',36);d2.position.y=.12;q.add(d2);for(let k=0;k<6;k++){const p=new T.Group();p.rotation.y=k*1.0472;const a=caja(.19,.1,.025,'#e0561a',.006);a.position.set(.14,.06,0);a.rotation.y=.55;p.add(a);q.add(p)}ims.push(q);if(i<3)pon(med(.29,.12,.03,'#3f9450'),0,.9+i*.36+.21,0,B)}
 pon(cil(.2,.16,'#3f9450',30),0,2.27,0,B);const ca=pon(med(.12,.09,3.3,'#8b93a7'),0,-.7,0);pon(med(.12,.09,1.2,'#8b93a7'),0,.6,0);
 const got=[];for(let i=0;i<46;i++){const q=m(new T.SphereGeometry(.055,12,8),i%3?'#2f9be0':'#9ad8ff');q.userData.sinTinta=1;g.add(q);got.push(q)}
 const P={g,B,impulsores:ims,partes:{agua:ag,cano:ca}};P.pon=({ang=0,agua=.55,sale=1,t=0}={})=>{ims.forEach(q=>q.rotation.y=ang);ej.rotation.y=ang;const y1=-5.4+4.6*agua,h=Math.max(.05,y1+5.4);ag.scale.y=h;ag.position.y=-5.4+h/2;got.forEach((q,i)=>{const u=(i/46+t*.33)%1,j=i*2.4;q.visible=sale>.02;let x,y,z;if(u<.12){const k=u/.12,r=.5-.35*k;x=Math.cos(j)*r;z=Math.abs(Math.sin(j))*r*.6;y=-4.6+.2+.36*k}else if(u<.42){const k=(u-.12)/.3,s=k*4%1;const r=.08+.17*Math.sin(s*3.1416);const a=j+k*22;x=Math.cos(a)*r;z=Math.abs(Math.sin(a))*r*.8+.03;y=-4.6+.8+1.45*k}else{const k=(u-.42)/.58;x=Math.sin(j)*.04;z=.03;y=-2.3+3.45*k}q.position.set(x,y,z);q.scale.setScalar(sale)})};P.pon();return P};
})();

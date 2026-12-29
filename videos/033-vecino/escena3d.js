/*piezas*/window.Escena=THREE=>{const E=Tres(THREE,{SS:1.35,sombra:'#3a4a9a'}),{T,S,cam,m,caja,cil,sol}=E,X=Exagera(E),MU=Mundo(E);
 const ez=u=>{u=X.cl(u);return u*u*(3-2*u)},pr=(t,a,d)=>X.cl((t-a)/d),mx=(a,b,k)=>a+(b-a)*k,V3=(x,y,z)=>new T.Vector3(x,y,z);
 MU.cielo('dia');MU.nubes(9);MU.pasto(900,24,{libre:0,calle:[3.4,5.4]});MU.calle({z:3.4,an:5.4});{const k=sol.shadow.camera;k.left=k.bottom=-13;k.right=k.top=13;k.updateProjectionMatrix()}
 const C1=Casa(E,{col:'#ffd98a',techo:'#4a6aa8'}),C2=Casa(E,{}),C3=Casa(E,{col:'#f7b7a3',techo:'#59803f',an:5.6}),C4=Casa(E,{col:'#d9c7f0',techo:'#8a4a6e',an:5.4});C1.g.position.set(-8.4,0,-5);C2.g.position.set(3.2,0,-5);C3.g.position.set(13,0,-6);C4.g.position.set(-17,0,-6);
 const hu=m(new T.PlaneGeometry(2.8,4.6),'#c9ced6');hu.rotation.x=-1.5708;hu.position.set(-3.4,.015,-1.2);S.add(hu);
 const AZ=AutoMK(E,{}),AM=AutoMK(E,{color:'#ffc928'}),G=Grua(E);const cM=cabezaMK(E),cV=cabezaMK(E,{gorro:'#8fd0f0',lentes:false,pelo:'#8a8f9c'});const M=Cuerpo(E,{cabeza:cM}),V=Cuerpo(E,{cabeza:cV,polera:'#9bb8e8',pantalon:'#9bb8e8',zapato:'#e88aa8',suela:'#c9607f'});
 const cA=cabezaMK(E);cA.scale.setScalar(1.05);cA.position.set(-.12,1.42,.92);AZ.carro.add(cA);const br=cil(.075,.7,'#e0a878',16);br.position.set(.25,1.12,1.02);br.rotation.z=1.25;AZ.carro.add(br);const zz=Cuerpo(E,{}),mv=zz.mano[1];zz.visible(false);mv.pon('abierta');AZ.carro.add(mv);
 const GE=Modelo(E,'portable_generator',{alto:2.3});const hum=X.polvo(8,'#b9bcc8',.34),po=X.polvo(10,'#f4ead6',.55),pe=X.pedazos(16,['#c4482f','#8a2f20'],{tam:.3,fza:5,piso:.1}),on1=X.onda('#7fe3ff'),pz=X.polvo(10,'#d9d3c4',.5);
 // letrero final
 const le=new T.Group();S.add(le);{const p=cil(.06,.8,'#8b93a7',12);p.position.y=.4;le.add(p);const tx=E.textura(512,360,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#e8372c';c.lineWidth=26;c.strokeRect(13,13,w-26,h-26);c.fillStyle='#e8372c';c.font='900 96px Montserrat';c.textAlign='center';c.textBaseline='middle';c.fillText('NO',w/2,112);c.font='900 60px Montserrat';c.fillText('ESTACIONAR',w/2,235)});const q=caja(1.7,1.2,.08,'#ffffff',.02);q.position.y=1.3;le.add(q);const f=m(new T.PlaneGeometry(1.66,1.16),'#ffffff',{map:tx});f.position.set(0,1.3,.075);f.userData.sinTinta=1;le.add(f)}
 // la grúa apunta a (x,z) con el fondo del imán a la altura y
 const GX=9.6,GZ=4.2;const apunta=(x,z,y,o={})=>{const gx=o.gx??GX,dx=x-gx,dz=z-GZ,r=Math.max(3,Math.hypot(dx,dz)),a=Math.asin(Math.min(.95,(r-1.2)/17.1)),h=2.45+17.1*Math.cos(a);G.g.position.set(gx,0,GZ);G.pon({giro:Math.atan2(-dz,dx),ang:a,cable:Math.max(.3,h-2.6-y),...o})};
 let K=null;E.draw=t=>{const W=TL.scenes;if(!K)K={ti:at(0,'timbre'),lo:at(0,'lo'),s1:W[1].a-.12,s2:W[2].a-.1,och:at(2,'ochenta'),cu:at(2,'pesa'),ca:at(2,'levanta'),s3:W[3].a-.1,kv:at(3,'treinta'),s4:W[4].a-.1,ve:at(4,'veinte'),de:at(4,'dejarselo'),te:at(4,'techo'),s5:W[5].a-.35,sa:at(5,'salir'),el:at(5,'es')};MU.t(t);
  const CX=-3.4,CZ=2.5,RX=3.2,RZ=-4.6,CU=C2.cumbre;let P,F;const on=t>K.kv+.45&&t<K.te;
  // auto amarillo
  let ax=CX,ay=0,az=CZ,arz=0,ary=0;const AG=K.s4,SU=AG+.25;let ix=CX,iz=CZ,iy=5.2;
  const hAg=1.80;
  if(t<K.s2)iy=9;else if(t<K.s3){const u=t-K.s2;iy=9.4-3.2*ez(pr(t,K.s2,2.2))-1.2*ez(pr(t,K.ca-.1,1.2))}else if(t<K.s4)iy=5-1.6*ez(pr(t,K.kv+.45,.8));
  else{iy=hAg;const sub=ez(pr(t,SU,K.de-SU-.35)),mo=ez(pr(t,K.de-.25,1.15)),ba=ez(pr(t,K.te-.62,.6));iy=hAg+9.4*sub-(9.4-(CU-.33))*ba;ix=mx(CX,RX,mo);iz=mx(CZ,RZ,mo);if(t>=K.te){iy=CU-.33+hAg+6*ez(pr(t,K.te+.25,1.2));}}
  const vib=t>K.kv+.45&&t<AG?.05:0,sal=t>=AG-.18&&t<AG?Math.pow((t-AG+.18)/.18,2):0;
  if(t<AG){ay=(3.4-hAg)*0+sal*1.6;az+=(X.rnd(Math.floor(t*30))-.5)*vib;arz=(X.rnd(Math.floor(t*30)+4)-.5)*vib*.6+sal*.08;if(t>K.kv+.45)iy=3.4}
  else if(t<K.te){ax=ix;ay=iy-hAg;az=iz;const u=t-AG;arz=.14*Math.sin(u*5.2)*Math.exp(-u*.5)+.05*Math.sin(u*2.1);ary=.15*Math.sin(u*1.6);if(t<SU)iy=hAg+0;ay=iy-hAg+(t<SU?1.6*(1-ez(pr(t,AG,.25)))*0:0)}
  else{ax=RX;ay=CU-.33;az=RZ;const u=t-K.te;arz=.30*Math.sin(u*6.5)*Math.exp(-u*1.6)+.075*Math.sin(u*2.3+1)}
  AM.g.position.set(ax,ay,az);AM.g.rotation.set(0,ary,0);AM.carro.rotation.z=0;AM.g.rotation.z=arz;const co=t>=AG&&t<K.te;AM.ruedas.forEach((q,i)=>q.position.y=.42-(co?.12:0));
  // imán y grúa
  const gx=t<K.s2?mx(24,GX,ez(pr(t,K.s1-.2,3.1))):GX;if(t<K.s2){G.g.position.set(gx,0,GZ);G.pon({giro:Math.PI,ang:.42,cable:5.5,rueda:-gx,t,vibra:1,bal:[.35*Math.sin(t*2.6),0]})}else apunta(ix,iz,iy,{on:on?1:0,t,bal:[t>K.de-.3&&t<K.te-.6?.35*Math.sin((t-K.de)*4):0,0]});
  // vecino en el techo: letrero
  const LT=K.el+.95;le.visible=t>LT-.35;{const u=pr(t,LT-.35,.35);le.position.set(RX-.55+Math.sin(arz)*-1.7,CU+1.35+6*(1-u*u)+0,RZ+.2);le.rotation.z=t>LT?arz+.12*Math.sin((t-LT)*12)*Math.exp(-(t-LT)*3)+.06:.3;le.scale.set(1,t>LT?X.gelatina(t,LT,.25,5,6):1.1,1)}
  // auto azul
  let bx=CX,bz=-1.5,by=-1.5708;const D0=K.s5+.1;AZ.ruedas.forEach(q=>q.rotation.z=0);{const a=ez(pr(t,D0,1.0)),b=ez(pr(t,D0+.65,.75)),q=Math.max(0,t-D0-1.2);bz=mx(-1.5,3.6,a);by=-1.5708*(1-b);bx=CX+.8*b+q*q*4.2+q*2;AZ.carro.rotation.z=.045*Math.sin(t*22)*(t>D0?.5:0)+(q>0?.05*Math.exp(-q*2):0);if(t>D0)AZ.ruedas.forEach(w=>w.rotation.z=-(bz+bx)*2.3)}AZ.g.position.set(bx,0,bz);AZ.g.rotation.y=by;cA.visible=br.visible=t>K.s4;cA.rotation.y=.25*Math.sin(t*3);cA.boca(.5+.4*Math.sin(t*9));br.rotation.z=1.25+.35*Math.sin(t*13);{const a=br.rotation.z,u=[-Math.sin(a),Math.cos(a)];mv.visible=br.visible;const s=u[0]>0?1:-1;mv.position.set(.25+u[0]*s*.42,1.12+u[1]*s*.42,1.02);mv.rotation.set(0,0,a+(s>0?Math.PI:0))}
  // Maykol y vecino
  const h=habla(t);cM.boca(.75*h);if(t<K.lo+.1)M.pose('Idle_Talking_Loop',t*1.15,{x:-1.5,y:0,z:.55,giro:-.15});else if(t<K.s1){const q=C2.g.position;M.pose('Interact',Math.max(0,t-K.ti+.55),{x:q.x+.36,z:-1.62,giro:Math.PI-.12,bucle:false,agarra:[{p:[q.x+C2.timbre.position.x,C2.timbre.position.y+.01,q.z+C2.timbre.position.z+.09],mano:'apunta',k:ez(pr(t,K.ti-.35,.3))*(1-ez(pr(t,K.ti+1.0,.35))),largo:.2,dedos:[-.1,.05,-1]},null]});E.falta=M.falta}M.visible(t<K.s1);
  const vv=t>K.s5;V.visible(vv);if(vv){V.pose('Idle_Loop',t*1.4,{x:2.4,z:-.6,giro:.15,mira:.2});cV.rotation.x=-.28-.05*Math.sin(t*8);cV.boca(t>K.sa-.6?.95:.5);cV.ojos.forEach(([o,p],i)=>{const k=1.25;o.scale.set(k,k,.5);p.position.y=.095})}
  // generador
  const gv=t>K.s3-.01&&t<K.s4;const sg=.02+.05*pr(t,K.kv,.6);GE.pose(null,0,{x:2+(X.rnd(Math.floor(t*30))-.5)*sg,y:Math.abs(Math.sin(t*38))*sg*.8,z:0.2,giro:-.45});if(GE.grupo)GE.grupo.visible=gv;hum.pon(((t-K.s3)%.55),3.0,2.2,0,.75,.55);if(!gv)hum.visible=false;
  // efectos
  on1.pon(t-AG,CX,2.1,CZ,3.5,.5);pz.pon(t-AG,CX,.05,CZ,1.6,.7);po.pon(t-K.te,RX,CU-.3,RZ+2.6,1.8,.8);pe.pon(t-K.te,RX,CU,RZ+3.4);
  // cámaras
  const tr=(t0,k,c)=>t>=t0?k*Math.exp(-(t-t0)*c):0;let ag=tr(AG,.16,6)+tr(K.te,.28,5)+tr(LT,.08,8);
  if(t<K.lo+.1){const u=ez(pr(t,0,1.1)),w=t*.12;P=[mx(-2.0,-.8,u)+w,mx(2.2,3.0,u),mx(11.0,12.2,u)];F=[mx(-2.6,-2.5,u),mx(1.1,1.25,u),1]}
  else if(t<K.s1){const u=ez(pr(t,K.lo+.1,2.4));P=[7.3-u*.7,2.0,2.7-u*1.0];F=[3.35,1.5,-2.2]}
  else if(t<K.s2){const u=pr(t,K.s1,K.s2-K.s1);P=[gx-10+u*2,1.0+.5*u,GZ+14];F=[gx-1.6-u*.8,3.9+1.3*u,GZ];ag+=.035}
  else if(t<K.s3){const c=G.imanG.position;if(t<K.cu-.1){const u=pr(t,K.s2,2.4);P=[c.x-3.6+u*2.4,c.y+.9,c.z+8.6];F=[c.x,c.y+.85,c.z]}else if(t<K.ca-.1){const u=pr(t,K.cu,1.8);P=[c.x+1.2-u*1.5,c.y-3.6,c.z+5.2];F=[c.x,c.y+.6,c.z]}else{const u=pr(t,K.ca-.1,1.8);P=[CX+2.4,2.3,14.5-u*1.2];F=[CX+.2,3.5,CZ]}}
  else if(t<K.kv+.42){const u=pr(t,K.s3,1.6);P=[.2+u*.9,2.2,10.6-u*1.4];F=[2,1.3,0]}
  else if(t<SU+.05){P=[CX+2.2,1.7,11.8];F=[CX,2.0,CZ]}
  else if(t<K.te+.0){const y=AM.g.position.y,q=ez(pr(t,K.de-.35,.7));P=[mx(CX+2.6,1.4,q),mx(1.3+y*.45,5.6,q),mx(13.5,19.5,q)];F=[mx(CX,(ax+RX)/2,q),mx(1.4+y*.92,Math.max(4.6,y*.75+1.2),q),mx(CZ,-2,q)]}
  else if(t<K.s5){const u=pr(t,K.te,1.4);P=[RX+.8,4.9,11.5-u*1.4];F=[RX,4.7,RZ]}
  else if(t<K.sa-.35){P=[1.8,1.55,13.2];F=[mx(-2.2,3.2,ez(pr(t,D0+.7,1.3))),1.5,2.5]}
  else{const u=pr(t,K.sa-.35,.8);const q=ez(pr(t,LT-.6,.6));P=[RX-.3,2.15+.3*q,8.2-.7*ez(u)+4.6*q];F=[RX-.05,3.45+1.15*q,-3.2]}
  const s=n=>(X.rnd(Math.floor(t*30)+n*31)-.5)*2*ag;cam.position.set(P[0]+s(1),P[1]+s(2),P[2]);cam.lookAt(F[0]+s(3)*.5,F[1],F[2]);if(E.foco)E.foco.value=Math.hypot(P[0]-F[0],P[2]-F[2])*1.15;sol.target.position.set(F[0],0,F[2]);sol.position.set(F[0]-6,13,F[2]+9);E.K=K;E.AG=AG;E.LT=LT;E.y=AM.g.position.y;return E.frame()};return E};

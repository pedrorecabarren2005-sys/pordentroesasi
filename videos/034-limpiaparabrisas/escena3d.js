/*piezas*/window.Escena=THREE=>{const E=Tres(THREE,{SS:1.35,sombra:'#33458f'}),{T,S,cam,m,caja,cil,sol}=E,X=Exagera(E),MU=Mundo(E);
 const ez=u=>{u=X.cl(u);return u*u*(3-2*u)},pr=(t,a,d)=>X.cl((t-a)/d),mx=(a,b,k)=>a+(b-a)*k,V3=(x,y,z)=>new T.Vector3(x,y,z),AZ='#3d86ff',Y0=-2.15;
 // cielo de lluvia, calle y casas que pasan
 {const tx=E.textura(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5d7396');g.addColorStop(.6,'#a9bdd4');g.addColorStop(1,'#d5dde6');c.fillStyle=g;c.fillRect(0,0,w,h)});const q=new T.Mesh(new T.SphereGeometry(90,32,24),new T.MeshBasicMaterial({map:tx,side:T.BackSide,depthWrite:false,fog:false}));q.userData.sinTinta=1;q.renderOrder=-10;S.add(q);S.fog=new T.Fog('#c3cfdd',24,64);sol.intensity=2.3}
 const pa=m(new T.PlaneGeometry(200,160),'#79b45c');pa.rotation.x=-1.5708;pa.position.set(0,Y0-.02,-40);S.add(pa);const ca=m(new T.PlaneGeometry(11,160),'#5b6276');ca.rotation.x=-1.5708;ca.position.set(0,Y0,-40);S.add(ca);
 const ray=[];for(let i=0;i<16;i++){const q=m(new T.PlaneGeometry(.22,2),'#ffe28a');q.userData.sinTinta=1;q.rotation.x=-1.5708;S.add(q);ray.push(q)}
 const cas=[];const P=['#ffcf5c','#ff9b73','#8fd0f0','#f7f1e4','#b8e08a','#e6a6d8'];for(let i=0;i<10;i++){const c=Casa(E,{an:5,al:3.4,fo:5,col:P[i%6],techo:['#c4482f','#4a6aa8','#8a4a6e'][i%3]});c.g.rotation.y=(i%2?-1:1)*1.2;cas.push(c.g)}
 // auto de frente
 const FC=new T.Group();S.add(FC);const pon=(g,q,x,y,z)=>{q.position.set(x,y,z);g.add(q);return q};const L=Limpia(E);FC.add(L.g);L.tapa.visible=false;L.vidrio.material.opacity=.24;pon(FC,caja(3.72,1.62,.1,'#93a4c4',.05),0,-.86,-1.0);for(const[x,y]of[[-1.6,-.3],[1.6,-.3],[-1.6,-1.45],[1.6,-1.45],[-.5,-1.45],[1.0,-.2]]){const q=cil(.05,.06,'#5b6b8c',16);q.rotation.x=1.5708;pon(FC,q,x,y,-.94)}const Q=L.partes;
 pon(FC,caja(4.3,.3,1.2,AZ,.1),0,2.86,-.45);for(const s of[-1,1]){pon(FC,caja(.24,2.75,.3,AZ,.08),s*1.9,1.45,.0);pon(FC,caja(.3,1.7,2.4,AZ,.08),s*2.0,-.75,-1.2);const r=cil(.62,.5,'#1b1d33',40);r.rotation.z=1.5708;pon(FC,r,s*1.75,-1.5,.95);pon(FC,caja(.34,.3,.16,AZ,.06),s*2.28,.45,.15)}
 pon(FC,caja(3.8,.1,1.4,'#2a3048',.04),0,.12,-.85);for(const x of[-.85,.85]){pon(FC,caja(1.05,1.5,.3,'#4a5470',.14),x,.7,-1.7);pon(FC,caja(.6,.42,.24,'#4a5470',.1),x,1.68,-1.68)}
 const vol=m(new T.TorusGeometry(.4,.055,12,36),'#14162b');pon(FC,vol,.85,.55,-.62);vol.rotation.x=-.35;
 // capó y frente (se quitan para ver el mecanismo)
 const CP=new T.Group();FC.add(CP);const tap=pon(CP,caja(4.0,.2,2.1,AZ,.09),0,0,1.4);tap.rotation.x=.1;const FR=new T.Group();FC.add(FR);pon(FR,caja(4.0,1.35,.35,AZ,.12),0,-.95,2.35);pon(FR,caja(1.9,.5,.12,'#14162b',.05),0,-.85,2.55);for(let i=0;i<4;i++)pon(FR,caja(1.8,.045,.14,'#8b93a7',.01),0,-1.02+i*.12,2.57);for(const s of[-1,1]){const f=cil(.3,.14,'#e8ecf2',32);f.rotation.x=1.5708;pon(FR,f,s*1.45,-.78,2.52);const l=new T.Mesh(new T.CircleGeometry(.23,28),new T.MeshBasicMaterial({color:'#fff3b0'}));l.userData.sinTinta=1;pon(FR,l,s*1.45,-.78,2.61)}pon(FR,caja(4.2,.32,.4,'#23263f',.1),0,-1.6,2.45);pon(FR,caja(.95,.24,.06,'#ffffff',.03),0,-1.58,2.68);
 for(const s of[-1,1])pon(CP,caja(.22,1.3,2.2,AZ,.07),s*1.93,-.75,1.25);
 // conductores
 const cond=(cab,pol)=>{const c=Cuerpo(E,{cabeza:cab,polera:pol});FC.add(c.grupo);return c};
 const cV=cabezaMK(E,{gorro:'#8fd0f0',lentes:false,pelo:'#8a8f9c'}),cM=cabezaMK(E);const gV=cond(cV,'#9bb8e8'),gM=cond(cM,'#f4f1e6');
 // el que limpia arriba del capó y el que vuelve a volar al final
 const cH=cabezaMK(E),MH=Cuerpo(E,{cabeza:cH}),cW=cabezaMK(E,{gorro:'#8fd0f0',lentes:false,pelo:'#8a8f9c'}),VH=Cuerpo(E,{cabeza:cW,polera:'#9bb8e8',pantalon:'#9bb8e8',zapato:'#e88aa8',suela:'#c9607f'});
 // palanca de Mary Anderson, motor directo, aro de la manivela
 const PM=new T.Group();FC.add(PM);PM.position.set(.45,0,-.15);const pm1=pon(PM,caja(.09,1.0,.09,'#b8692a',.03),0,.5,0),pm2=pon(PM,m(new T.SphereGeometry(.13,18,14),'#ffd21f'),0,1.02,0);
 const MD=new T.Group();FC.add(MD);{const c=cil(.3,.7,'#4b5266',32);c.rotation.x=1.5708;MD.add(c);const b=cil(.31,.08,'#23263f',32);b.rotation.x=1.5708;pon(MD,b,0,0,.3)}
 const O=[.1,-.66],aro=new T.Mesh(new T.TorusGeometry(.235,.018,8,48),new T.MeshBasicMaterial({color:'#ffffff'}));aro.userData.sinTinta=1;pon(FC,aro,O[0],O[1],.02);
 // gotas en el vidrio y rayas de goma mala
 const got=[];for(let i=0;i<150;i++){const q=m(new T.SphereGeometry(.05,10,8),'#d9f0ff');q.userData.sinTinta=1;q.castShadow=false;const x=(X.rnd(i)-.5)*3.35,y=.3+X.rnd(i+200)*2.3;q.position.set(x,y,.16);q.scale.set(1,1.35,.45);FC.add(q);const al=px=>{const f=Math.atan2(-(x-px),y),r=Math.hypot(x-px,y);return r<2.18&&f>-1.42&&f<.36};got.push([q,al(-1.05),al(.45),.7+X.rnd(i+400)*1.1,y])}
 const rya=[];for(const p of[-1.05,.45])for(const r of[1.0,1.4,1.85]){const q=new T.Mesh(new T.TorusGeometry(r,.035,6,40,1.7),new T.MeshBasicMaterial({color:'#e9f5fb',transparent:true,opacity:.75}));q.userData.sinTinta=1;q.rotation.z=.18;q.scale.z=.3;pon(FC,q,p,0,.17);rya.push(q)}
 // lluvia
 const N=260,I=new T.InstancedMesh(new T.BoxGeometry(.022,.75,.022),new T.MeshBasicMaterial({color:'#dff0ff',transparent:true,opacity:.6}),N);I.userData.sinTinta=1;I.frustumCulled=false;S.add(I);const ob=new T.Object3D();
 // lomo de toro
 const lom=[0,1].map(()=>{const q=cil(.55,9,'#ffd21f',36);q.scale.z=.35;q.rotation.z=1.5708;q.scale.set(.42,1,1);S.add(q);return q});
 const po=X.polvo(9,'#e8edf3',.4),chi=X.polvo(6,'#ffffff',.1);
 let K=null,ACU=null;const vel=[];
 E.draw=t=>{const W=TL.scenes;if(!K){K={ma:at(0,'manga'),ch:at(0,'chao'),re:W[1].a,pa:at(1,'palo'),pl:at(1,'palanca'),fu:at(1,'funciona'),mn:at(1,'mano'),mo:at(2,'motor'),vu:at(2,'vueltas'),s2:W[2].a,s3:W[3].a,mv:at(3,'manivela'),va:at(3,'varilla'),emp:at(3,'empuja'),vai:at(3,'vaiven'),s4:W[4].a,rap:at(4,'gira'),sf:at(4,'tornillo'),en:at(4,'engranaje'),len:at(4,'gira',1),s5:W[5].a,ot:at(5,'otra'),mu:at(5,'mueven'),s6:W[6].a,chl:at(6,'chilla'),cam:at(6,'cambia'),s7:W[7].a,go:at(7,'gomas'),an:at(7,'anterior')};
   // velocidad de la manivela por tramos
   vel.push([0,0],[K.va+.7,2.6],[K.rap,24],[K.rap+1.3,0],[K.len-.1,3.6],[K.ot-.1,3.0],[K.ot+.7,4.2])}
  const giro=x=>{let a=0;for(let i=0;i<vel.length;i++){const t0=vel[i][0],t1=i+1<vel.length?vel[i+1][0]:1e9;if(x>t0)a+=vel[i][1]*(Math.min(x,t1)-t0)}return a};
  const mec=t>=K.s3-.1,A=giro(t);L.gira(A);
  // mundo que pasa
  const s=t*7;ray.forEach((q,i)=>q.position.set(0,Y0+.02,12-((i*4+s)%64)));cas.forEach((g,i)=>{const z=10-((i*7+s)%70);g.position.set((i%2?1:-1)*10.2,Y0,z)});
  // salto del lomo de toro
  const J=[K.ch-.12,K.an+.25];let sy=0,sx=0;for(const j of J){const d=t-j;if(d>0&&d<1.4){sy+=.95*Math.sin(X.cl(d/.42)*3.1416)*(d<.42?1:0)+(d>=.42?-.16*Math.sin((d-.42)*22)*Math.exp(-(d-.42)*6):0);sx+=-.16*Math.sin(X.cl(d/.5)*6.2832)*(d<.5?1:0)}}lom.forEach((q,i)=>{const d=t-J[i];q.position.set(0,Y0-.05,3.0-d*7);q.visible=d>-1.6&&d<3});
  const zig=ez(pr(t,K.mn-.5,.4))*(1-ez(pr(t,K.s2-.2,.4)));FC.position.set(zig*.75*Math.sin((t-K.mn)*5),sy+.025*Math.sin(t*17),0);FC.rotation.set(sx,zig*.16*Math.cos((t-K.mn)*5),zig*.05*Math.sin((t-K.mn)*5));vol.rotation.z=.25*Math.sin(t*2.3)+zig*1.4*Math.sin((t-K.mn)*5);
  // conductor
  const h=habla(t),viejo=t<K.re+.1;{const vl=vol.rotation.z,pt=a=>[.85+Math.cos(a+vl*.35)*.39,.57+Math.sin(a+vl*.35)*.36,-.6+.02];gV.visible(viejo);gM.visible(!viejo);(viejo?gV:gM).pose('Driving_Loop',t,{x:.85,y:-.42,z:-1.32,giro:0,mira:.9,piso:false,agarra:[{p:pt(.35),mano:'agarra',dedos:[-.25,.35,1],palma:[-.6,-.3,-.2],largo:.1},{p:pt(2.8),mano:'agarra',dedos:[.25,.35,1],palma:[.6,-.3,-.2],largo:.1}]});E.falta=(viejo?gV:gM).falta}cV.boca(t>K.ch-.2?.9:.15+.2*h);cV.rotation.y=.2*Math.sin(t*2);cM.boca(.62*h);cM.rotation.y=.18*Math.sin(t*1.7);cM.rotation.z=.05*Math.sin(t*2.1);
  // Maykol en el capó
  const vol1=t-K.ch,ho=t<K.re+.1;MH.visible(ho);if(ho){const w=t>1.6;if(vol1<0){MH.pose('Swim_Idle_Loop',t*2.2,{x:-.55+.38*Math.sin(t*5)*(t>K.ma-1.5||t<1.2?1:.6),y:-.5+FC.position.y,z:1.12,giro:3.1416,mira:.4,agarra:[{p:[-1.3,.75+FC.position.y,.34],mano:'abierta',palma:[0,0,-1],dedos:[-.35,.9,-.25]},{p:[-.25+.62*Math.sin(t*6.5),1.45+.3*Math.cos(t*13)*.6+FC.position.y,.33],mano:'abierta',palma:[0,0,-1],dedos:[.25,.9,-.25]}]});E.falta2=MH.falta}else{const u=vol1;MH.pose('Jump_Loop',t*2,{x:-.5-u*1.2,y:-.1+u*9-u*u*3.3,z:2.1-u*2.2,giro:3.1+u*7});cH.boca(1)}}
  const vol2=t-J[1];VH.visible(vol2>-.0);if(vol2>=0){const u=vol2;VH.pose('Jump_Loop',t*2,{x:1.6-u*1.6,y:-.6+u*8.6-u*u*3.0,z:2.6-u*1.6,giro:.2+u*6});cW.boca(1)}
  // qué piezas se ven
  const man=t>=K.pa-.1&&t<K.s2+.9,dir=t>=K.mo-.1&&t<K.s3-.1,uno=t>=K.s3-.1;const b1=Q.brazo1,b2=Q.brazo2;
  b1.visible=uno;b2.visible=man||dir||t>=K.ot-.05;PM.visible=t>=K.pl-.1&&t<K.mo-.05;MD.visible=(t>=K.mo-.1&&t<K.sf-.05);
  Q.manivela.visible=t>=K.mv-.1;Q.biela.visible=Q.balancin1.visible=t>=K.va-.1;Q.paralela.visible=Q.balancin2.visible=t>=K.ot-.05;Q.sinfin.visible=Q.motor.visible=t>=K.sf-.05;L.g.children.forEach(q=>{});Q.corona.visible=t>=K.en-.05;aro.visible=t>K.mv+.3&&t<K.s4;
  const nv=(q,t0,col,d)=>{if(t>=t0&&t<t0+2.2){const u=t-t0,c=new T.Color('#b9ee2c').lerp(new T.Color(col),X.cl((u-(d||1.4))/.35));q.traverse(o=>{if(o.isMesh)o.material.color.copy(o.userData.c0?new T.Color('#b9ee2c').lerp(o.userData.c0,X.cl((u-(d||1.4))/.35)):c)})}};
  if(!E.c0){E.c0=1;for(const q of[...Object.values(Q),PM,MD])q.traverse(o=>{if(o.isMesh)o.userData.c0=o.material.color.clone()})}for(const q of[...Object.values(Q),PM,MD])q.traverse(o=>{if(o.isMesh)o.material.color.copy(o.userData.c0)});
  nv(b2,K.pa-.1);nv(PM,K.pl-.1);nv(MD,K.mo-.1);nv(Q.manivela,K.mv-.1);nv(Q.biela,K.va-.1);nv(Q.balancin1,K.va-.1);nv(Q.sinfin,K.sf-.05);nv(Q.motor,K.sf-.05);nv(Q.corona,K.en-.05);nv(Q.paralela,K.ot-.05);nv(Q.balancin2,K.ot-.05);if(t>K.ot-.05)nv(b2,K.ot-.05);
  if(man){const u=t-K.pa;b2.rotation.z=t<K.pl?-1.35+.0*u:-1.42+.88*(1-Math.cos((t-K.pl)*(t>K.fu?5:3.4)));PM.rotation.z=(b2.rotation.z+.55)*.7}
  if(dir&&!man){}if(t>=K.s2+.9&&t<K.s3-.1){const u=Math.max(0,t-K.vu+.35);b2.rotation.z=-.5-(u*u*3.2+u*2)}
  if(t>=K.mo-.1){MD.position.set(...(t<K.s3-.1?[.45,0,-.5]:[O[0],O[1],-.62]))}
  // goma mala: tirita y deja rayas; al cambiarla queda verde limón y limpia
  const mala=t>K.s6+.3&&t<K.cam;if(mala){const j=.05*(X.rnd(Math.floor(t*22))-.5)*2;b1.rotation.z+=j;b2.rotation.z+=j;b1.position.z=b2.position.z=.32+.07*X.rnd(Math.floor(t*15))}else{b1.position.z=b2.position.z=.32}if(t>K.cam&&t<K.cam+1.6)for(const b of[b1,b2]){const g=b.children[2];g.material.color.set('#b9ee2c')}rya.forEach(q=>q.visible=mala);
  // gotas
  const l1=uno&&t>K.va+1.4,l2=(man&&t>K.pl+.7)||(t>K.vu+.5&&t<K.s3-.1)||t>K.ot+1;got.forEach(([q,a,b,e,y],i)=>{const nac=X.cl((t-1.0-X.rnd(i+7)*1.6)/.2);const lim=((a&&l1)||(b&&l2))&&!0;let k=lim?.0+.42*X.rnd(Math.floor(t*3)+i):1;if(t<K.ch&&t>1.6&&Math.abs(q.position.x+.55)<.5&&y<1.7&&y>.6)k=.25;q.scale.set(e*k*nac,1.35*e*k*nac,.45);q.visible=k*nac>.18;q.position.y=y-((t*.12+X.rnd(i))%.22)});
  // lluvia
  const llu=pr(t,.9,.6)*(1-pr(t,K.go-.6,1.2));I.visible=llu>.02;for(let i=0;i<N;i++){const x=(X.rnd(i)-.5)*15,z=-9+X.rnd(i+300)*15.5,v=15+X.rnd(i+600)*5;ob.position.set(x,Y0+9-((X.rnd(i+900)*9+t*v)%9),z);ob.rotation.set(.12,0,.05);ob.scale.setScalar(i/N<llu?1:.001);ob.updateMatrix();I.setMatrixAt(i,ob.matrix)}I.instanceMatrix.needsUpdate=true;
  // capó: se levanta para mostrar el mecanismo
  const ab=ez(pr(t,K.s3-.15,.55))*(1-ez(pr(t,K.s6-.3,.6)));CP.position.set(0,ab*5.5,-ab*1.5);CP.rotation.x=-ab*1.1;CP.visible=ab<.97;FR.position.set(0,-ab*3.2,ab*1.4);FR.visible=ab<.97;tap.position.y=dir&&t>K.vu?.06*Math.abs(Math.sin((t-K.vu)*9)):0;
  po.pon(t-J[0]-.42,0,Y0+.1,2.6,1.7,.6);
  // cámara
  const lj=[.5*Math.sin(t*.35),1.5,14.6,0,.75],me=[.35,.35,6.6,-.1,-.15],ce=[.35,-.2,4.0,.12,-.62],me2=[.1,.7,9.6,-.05,.55];const R=[[0,[.2,1.0,8.2,-.2,1.0]],[1.5,lj],[K.ch-.1,lj],[K.ch+.35,[.6,1.9,17,0,2.2]],[K.re-.05,[.6,2.2,17.5,0,2.5]],[K.re+.1,lj],[K.pa-.3,[1.3,1.2,10,.35,.95]],[K.fu,[1.3,1.3,10.6,.35,.95]],[K.fu+.6,lj],[K.s2,lj],[K.mo-.2,[1.6,1.3,9.5,.3,.7]],[K.vu,[.5,1.2,11.5,.2,.9]],[K.s3-.3,[.4,1.2,12,.1,.8]],[K.s3+.5,me],[K.mv+.2,ce],[K.emp+.9,ce],[K.vai-.4,me],[K.vai+.4,me2],[K.s4,me2],[K.rap+.9,me],[K.sf-.3,me],[K.sf+.3,[.55,-.5,4.2,.3,-.85]],[K.len,[.3,-.45,4.0,.2,-.8]],[K.s5-.4,ce],[K.s5+.5,me2],[K.ot-.2,me],[K.mu,me],[K.mu+.8,me2],[K.s6-.3,me2],[K.s6+.6,[.8,1.5,10.2,0,1.15]],[K.cam+.6,[.4,1.5,10.2,0,1.2]],[K.s7,[.3,1.4,11,0,1.0]],[K.go,lj],[K.an,lj],[K.an+.7,[.5,2.1,17,0,2.4]],[99,[.5,2.2,17.4,0,2.5]]];let k=0;while(k<R.length-2&&t>=R[k+1][0])k++;const u=ez((t-R[k][0])/(R[k+1][0]-R[k][0])),C=R[k][1].map((v,i)=>mx(v,R[k+1][1][i],u));
  let ag=0;for(const j of J){const d=t-j-.42;if(d>0)ag+=.16*Math.exp(-d*6)}if(dir&&t>K.vu)ag+=.03;const r=n=>(X.rnd(Math.floor(t*30)+n*17)-.5)*2*ag;cam.position.set(C[0]+r(1)+.12*Math.sin(t*.8),C[1]+r(2),C[2]);cam.lookAt(C[3],C[4],0);if(E.foco)E.foco.value=C[2]*1.15;E.K=K;E.u=L.u;E.A=A;E.J=J;return E.frame()};return E};

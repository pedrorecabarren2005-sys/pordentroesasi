// Prueba de estilo 3D: inicio de la caja automática. draw3(t,k): k = tiempos clave
window.Escena=(THREE)=>{const E=Tres(THREE,{SS:1.35}),{T,S,cam,m,caja,cil,torno,tubo,textura,mat}=E;S.background=new T.Color('#dfe3dc');
 const V=(x,y,z)=>new T.Vector3(x,y,z),ez=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},pr=(t,a,d)=>Math.max(0,Math.min(1,(t-a)/d)),lerp=(a,b,k)=>a+(b-a)*k,rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 const back=x=>{x=Math.max(0,Math.min(1,x));return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
 // ---- taller ----
 const pared=m(new T.PlaneGeometry(40,20),'#ece9dc');pared.position.set(0,8,-6);S.add(pared);const zoc=m(new T.BoxGeometry(40,4.2,.15),'#4fa3a5');zoc.position.set(0,0,-5.9);S.add(zoc);const fil=m(new T.BoxGeometry(40,.14,.3),'#2f6f78');fil.position.set(0,2.15,-5.85);S.add(fil);
 const madera=textura(1024,1024,(c,w,h)=>{c.fillStyle='#d99a5b';c.fillRect(0,0,w,h);for(let i=0;i<4;i++){c.fillStyle=['#d99a5b','#e0a567','#d2914f','#dca061'][i];c.fillRect(0,i*256,w,256);c.strokeStyle='#8a5425';c.lineWidth=5;c.strokeRect(-9,i*256,w+18,256);c.lineWidth=2.5;c.strokeStyle='rgba(138,84,37,.55)';for(let j=0;j<6;j++){c.beginPath();const y=i*256+30+j*38;for(let x=0;x<=w;x+=16)c.lineTo(x,y+Math.sin(x*.012+i*3+j)*7);c.stroke()}}});madera.wrapS=madera.wrapT=T.RepeatWrapping;
 const mesa=m(new T.BoxGeometry(14,.35,7),mat('#fff',{map:madera}));mesa.position.set(0,-.175,-.6);S.add(mesa);const canto=m(new T.BoxGeometry(14,.5,.12),'#b5743a');canto.position.set(0,-.3,2.95);S.add(canto);
 const mueble=m(new T.BoxGeometry(13.6,6,.3),'#2f6f78');mueble.position.set(0,-3.5,2.6);S.add(mueble);for(let i=0;i<5;i++){const cj=caja(2.3,1.5,.14,'#3d8b91',.08);cj.position.set(-5+i*2.5,-1.5,2.82);S.add(cj);const tr=caja(.8,.13,.16,'#ffc928',.05);tr.position.set(-5+i*2.5,-1.35,2.98);S.add(tr)}
 // tablero de herramientas
 const tab=caja(5.4,3,.12,'#e9b949',.1);tab.position.set(.2,4.6,-5.7);S.add(tab);
 const llave=(x,y,s,col)=>{const g=new T.Group(),a=caja(.16,1.3,.1,col,.05),b=m(new T.TorusGeometry(.2,.075,10,28),col),d=m(new T.TorusGeometry(.2,.08,10,28,4.6),col);b.position.y=.8;d.position.y=-.8;d.rotation.z=-.75;g.add(a,b,d);g.position.set(x,y,-5.5);g.scale.setScalar(s);S.add(g)};llave(-1.6,4.6,1,'#c9d2dc');llave(-.9,4.55,.85,'#c9d2dc');llave(-.3,4.5,.7,'#c9d2dc');
 const mart=new T.Group(),mg=cil(.09,1.7,'#a45d2c',20),mc=caja(.95,.3,.3,'#5b6472',.06);mc.position.y=.9;mart.add(mg,mc);mart.position.set(1.7,4.4,-5.45);S.add(mart);
 const taza=new T.Group(),tz=torno([[0,0],[.36,0],[.38,.05],[.38,.82],[.33,.82],[.33,.1],[0,.1]],'#e8513a'),as=m(new T.TorusGeometry(.22,.06,10,24),'#e8513a');as.position.set(.4,.42,0);taza.add(tz,as);taza.position.set(-1.75,0,1.55);S.add(taza);
 for(let i=0;i<4;i++){const q=cil(.13,.1,'#aab4c0',6);q.position.set(.55+i*.33,.05,[1.75,2.05,1.7,2.2][i]);q.rotation.y=i;S.add(q)}
 // ---- ventilador ----
 const aspa=(()=>{const s=new T.Shape();s.moveTo(-.07,.16);s.bezierCurveTo(-.28,.4,-.34,.75,-.12,.92);s.bezierCurveTo(.1,.98,.34,.86,.33,.6);s.bezierCurveTo(.3,.4,.14,.3,.09,.16);const g=new T.ExtrudeGeometry(s,{depth:.045,bevelEnabled:false,curveSegments:14}),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,p.getZ(i)+x*.75*(1-.25*y))}g.computeVertexNormals();return g})();
 const vent=(col,dir)=>{const g=new T.Group(),rot=new T.Group(),jaula=new T.Group(),pie=new T.Group();for(let i=0;i<4;i++){const a=m(aspa,col);a.rotation.z=i*Math.PI/2;rot.add(a)}const cu=torno([[0,.24],[.1,.22],[.19,.12],[.2,-.08],[0,-.08]],'#f4f1e6',40);cu.rotation.x=Math.PI/2;rot.add(cu);
  for(const z of[-.24,.3])for(const r of[1.1,.8,.45]){const q=m(new T.TorusGeometry(r-(z>0?.05:0),r>1?.032:.013,8,72),'#3c4654');q.position.z=z+(1.1-r)*.16*Math.sign(z);if(r<1)q.userData.sinTinta=1;jaula.add(q)}
  for(let i=0;i<28;i++){const a=i/28*6.2832,c=Math.cos(a),s=Math.sin(a);for(const z of[-.24,.3]){const q=tubo([[c*.18,s*.18,z*1.55],[c*.7,s*.7,z*1.25],[c*1.08,s*1.08,z]],.011,'#3c4654');q.userData.sinTinta=1;q.castShadow=i%2==0;jaula.add(q)}}
  const mo=torno([[0,-.95],[.2,-.93],[.34,-.8],[.36,-.4],[.28,-.3],[0,-.3]],'#f4f1e6',40);mo.rotation.x=Math.PI/2;pie.add(mo);const c1=cil(.085,1.15,'#c3ccd6',24);c1.position.set(0,-.82,-.62);pie.add(c1);const ba=torno([[0,.16],[.2,.15],[.55,.08],[.62,.012],[0,.012]],'#f4f1e6',48);ba.position.set(0,-1.435,-.55);pie.add(ba);const bo=cil(.07,.06,'#e8372c',20);bo.position.set(.0,-1.31,-.2);pie.add(bo);
  g.add(rot,jaula,pie);g.position.y=1.45;g.rotation.y=dir*Math.PI/2;S.add(g);return{g,rot,jaula,pie}};
 const A=vent('#ff6a3d',1),B=vent('#2f9fd8',-1);
 const cable=tubo([[-2.3,.05,.2],[-2.7,.04,.9],[-3.3,.04,.6],[-4.2,.04,1.3]],.035,'#2b2f3a');S.add(cable);
 // aire
 const AI=[];for(let i=0;i<22;i++){const q=m(new T.CapsuleGeometry(.022,.34,4,8),new T.MeshBasicMaterial({color:'#fff'}));q.castShadow=false;q.userData.sinTinta=1;S.add(q);AI.push(q)}
 // ---- convertidor en corte ----
 const corte=new T.Plane(V(0,0,-1),0),K=[corte],conv=new T.Group();conv.position.y=1.45;S.add(conv);
 const perfil=(e)=>{const o=[],i=[];for(let k=0;k<=18;k++){const a=-Math.PI/2+k/18*Math.PI;o.push([.78+Math.sin(a)*.5,Math.cos(a)*.62+.05]);i.unshift([.78+Math.sin(a)*(.5-e),Math.cos(a)*(.62-e)+.05])}return[[.28,.0],...o,[1.28,0],[1.28-e,0],...i,[.28,0]]};
 const mitad=(col,s,cl)=>{const g=new T.Group(),q=torno(perfil(.07),mat(col,{side:T.DoubleSide,clippingPlanes:cl?K:null,clipShadows:true}),96);q.rotation.z=-s*Math.PI/2;g.add(q);return g};
 const carI=mitad('#8d99a8',-1,1),carD=mitad('#8d99a8',1,1);[carI,carD].forEach(q=>q.scale.setScalar(1.13));conv.add(carI,carD);
 // tapas del corte (cara plana amarilla)
 const tapa=(s)=>{const g=new T.Group();for(const u of[1,-1]){const sh=new T.Shape(perfil(.07).map(p=>new T.Vector2(s*p[1],u*p[0])));const q=m(new T.ShapeGeometry(sh,4),mat('#ffc928',{side:T.DoubleSide}));g.add(q)}return g};
 const tpI=tapa(-1),tpD=tapa(1);carI.add(tpI);carD.add(tpD);
 const rueda=(col,s)=>{const g=new T.Group(),con=torno([[.3,.1],[.36,.42],[.6,.6],[.85,.6],[1.08,.45],[1.2,.1],[1.13,.1],[1.03,.39],[.83,.52],[.62,.52],[.43,.37],[.37,.1]],mat(col,{side:T.DoubleSide,clippingPlanes:K}),80);con.rotation.z=-s*Math.PI/2;con.scale.y=.9;g.add(con);for(let i=0;i<20;i++){const sh=new T.Shape();sh.moveTo(.4,.09);sh.quadraticCurveTo(.44,.42,.72,.47);sh.quadraticCurveTo(1.06,.44,1.13,.09);const q=m(new T.ExtrudeGeometry(sh,{depth:.045,bevelEnabled:false}),mat(col,{side:T.DoubleSide,clippingPlanes:K}));const h=new T.Group();q.rotation.set(0,0,-s*Math.PI/2);if(s<0)q.scale.x=-1;h.add(q);h.rotation.x=i/20*6.2832;g.add(h)}return g};
 const imp=rueda('#ff6a3d',-1),tur=rueda('#2f9fd8',1);conv.add(imp,tur);const ejI=cil(.16,2.5,'#d6dde6',36),ejD=cil(.13,2.5,'#d6dde6',36);ejI.rotation.z=ejD.rotation.z=Math.PI/2;ejI.position.x=-1.3;ejD.position.x=1.35;conv.add(ejI,ejD);
 const ap=new T.Group();for(const x of[-1.55,1.6]){const p=caja(.3,1.5,.7,'#3f79c4',.05);p.position.set(x,.72,0);ap.add(p);const b=caja(.75,.18,1.2,'#3f79c4',.05);b.position.set(x,.09,0);ap.add(b);for(const z of[-.42,.42]){const t=cil(.07,.08,'#c9d2dc',6);t.position.set(x+.24,.22,z);ap.add(t)}}S.add(ap);
 const GO=[];for(let i=0;i<90;i++){const q=m(new T.SphereGeometry(.03+rnd(i)*.04,12,10),'#ffb21e');q.castShadow=false;conv.add(q);GO.push(q)}
 E.draw=(t,k)=>{const u=ez(pr(t,k.enc-.35,.9)),en=ez(pr(t,k.prende,.9)),seg=ez(pr(t,k.otro-.1,1.4));const w1=en*13,ang1=t<k.prende?0:(t-k.prende)*13*.5*(1+ez(pr(t,k.prende,1.5))),ang2=t<k.otro-.1?0:(t-k.otro+.1)*9*ez(pr(t,k.otro-.1,1.6));
  // ventiladores
  const jx=lerp(1.12,.32,u);A.g.position.x=-jx;B.g.position.x=jx;A.rot.rotation.z=ang1;B.rot.rotation.z=ang2;for(const f of[A,B]){const q=1-ez(pr(t,k.enc-.35,.45));f.jaula.scale.setScalar(Math.max(q,.001));f.pie.scale.setScalar(Math.max(q,.001));f.g.visible=u<.97;f.rot.scale.setScalar(1-.1*u)}cable.visible=u<.2;
  const ent=i=>back(pr(t,-.35+i*.12,.45));A.g.scale.setScalar(Math.max(ent(1.2),.001));B.g.scale.setScalar(Math.max(ent(3.2),.001));
  AI.forEach((q,i)=>{const s=(rnd(i)+t*1.5)%1,a=rnd(i+30)*6.28+s*3.2,r=.3+rnd(i+60)*.55;q.visible=en>.5&&u<.05;q.position.set(-.75+s*1.5,1.45+Math.sin(a)*r,Math.cos(a)*r);q.rotation.set(-a,0,Math.PI/2-.35);q.scale.setScalar(Math.sin(s*3.14)*.95+.05)});
  // convertidor
  const c=ez(pr(t,k.enc,.8)),ca=ez(pr(t,k.carcasa-.25,.8)),ac=pr(t,k.aceite-.1,1.4);conv.visible=ap.visible=c>.01;imp.visible=tur.visible=c>.01;const sc=.2+.8*back(pr(t,k.enc,.7));imp.scale.setScalar(sc);tur.scale.setScalar(sc);imp.position.x=lerp(-.3,-.02,c);tur.position.x=lerp(.3,.02,c);const w=(t-k.enc);corte.constant=lerp(1.6,0,ez(pr(t,k.carcasa-.1,.9)));imp.rotation.x=-w*4.2;tur.rotation.x=-w*3.5;
  carI.position.x=lerp(-4.2,0,ca);carD.position.x=lerp(4.2,0,ca);carI.visible=carD.visible=ca>.01;ejI.visible=ejD.visible=ap.visible=ca>.02;ejI.scale.y=ejD.scale.y=Math.max(ca,.001);ap.position.y=lerp(-2.5,0,ca);
  GO.forEach((q,i)=>{const v=i/90;q.visible=ac>v*.9;const up=i%2?1:-1,b=w*3.4+rnd(i)*6.28,r=.2+rnd(i+3)*.3;const R=.8+Math.sin(b)*r;q.position.set(-Math.cos(b)*r*1.15,up*R,-.03-rnd(i+7)*.16);const s=back((ac-v*.9)*8);q.scale.setScalar(Math.max(s,.001))});
  // cámara viva
  const z=ez(pr(t,k.enc-.2,1.4)),g=t*.05,f=ez(pr(t,k.final-.2,1.6));const an=lerp(.62,.42,z)+Math.sin(g*3)*.03-g*.25-f*.12,d=lerp(lerp(13.4,11.8,ez(pr(t,0,2.2))),10.4,z)-f*.9;cam.position.set(Math.sin(an)*d,lerp(3.7,3.3,z),Math.cos(an)*d);cam.lookAt(0,1.5+.0*z,0);cam.updateMatrixWorld();
  return E.frame()};
 return E}

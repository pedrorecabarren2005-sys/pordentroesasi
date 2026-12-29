// Limpiaparabrisas que funciona: motor con tornillo sin fin, manivela que da vueltas y varillas que lo vuelven vaivén.
// L=Limpia(E); L.gira(ang) ang = vueltas de la manivela en radianes. L.g es el grupo (plano XY, mira hacia +Z). L.vidrio/L.tapa.visible para mostrar u ocultar.
window.Limpia=E=>{const{T,S,m,caja,cil}=E,g=new T.Group();S.add(g);const pon=(q,x,y,z,p=g)=>{q.position.set(x,y,z);p.add(q);return q},eje=(r,l,col,n=28)=>{const q=cil(r,l,col,n);q.rotation.x=Math.PI/2;return q};
 const A=[-1.05,0],B=[.45,0],O=[.1,-.66],r=.235,R=.36,Lb=Math.hypot(A[0]-O[0],A[1]-R-O[1]); // manivela r, balancín R hacia abajo, biela
 const vara=(col,w=.1)=>{const q=caja(1,w,.07,col,.02),k=new T.Group();k.add(q);const e1=eje(w*.62,.12,'#23263f'),e2=eje(w*.62,.12,'#23263f');k.add(e1,e2);g.add(k);k.entre=(a,b,z)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);k.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,z);k.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);q.scale.x=d;e1.position.x=-d/2;e2.position.x=d/2};return k};
 // vidrio y borde del capó
 const vid=m(new T.BoxGeometry(3.5,2.5,.05),'#a9dcf0');vid.material=vid.material.clone();vid.material.transparent=true;vid.material.opacity=.45;vid.castShadow=false;pon(vid,0,1.45,.12);const tapa=pon(caja(3.7,.2,.3,'#3d86ff',.06),0,.1,.02);
 // brazos con goma
 const brazo=x=>{const h=new T.Group();h.position.set(x,0,.32);g.add(h);const c=eje(.11,.2,'#23263f');h.add(c);const b=caja(.09,1.15,.06,'#23263f',.02);pon(b,0,.6,.02,h);const go=caja(.07,1.75,.05,'#14162b',.02);pon(go,0,1.25,-.06,h);const f=caja(.045,1.75,.03,'#5b6075',.01);pon(f,0,1.25,-.02,h);pon(eje(.05,.1,'#c9d0da'),0,1.17,.02,h);return h},h1=brazo(A[0]),h2=brazo(B[0]);
 for(const p of[A,B])pon(eje(.055,.75,'#c9d0da'),p[0],p[1],-.02);
 const ba1=vara('#ff9a3c',.12),ba2=vara('#ff9a3c',.12),man=vara('#ffd21f',.17),bie=vara('#59c36a'),par=vara('#59c36a');
 // motor: carcasa, corona y tornillo sin fin a la vista
 const co=new T.Group();pon(co,O[0],O[1],-.42);const ru=eje(.3,.1,'#aab3c4',40);co.add(ru);for(let i=0;i<30;i++){const a=i/30*6.2832,d=caja(.045,.05,.1,'#c9d0da',.006);d.position.set(Math.cos(a)*.315,Math.sin(a)*.315,0);d.rotation.z=a;co.add(d)}pon(eje(.06,.34,'#8b93a7'),0,0,.12,co);const mr=pon(eje(.05,.12,'#ff3b2f'),.17,0,.03,co);
 const sf=new T.Group();pon(sf,O[0],O[1]-.42,-.42);const s0=cil(.065,.75,'#8b93a7',20);s0.rotation.z=Math.PI/2;sf.add(s0);const pts=[];for(let i=0;i<=120;i++){const u=i/120;pts.push(new T.Vector3((u-.5)*.6,Math.cos(u*6.2832*9)*.085,Math.sin(u*6.2832*9)*.085))}sf.add(m(new T.TubeGeometry(new T.CatmullRomCurve3(pts),240,.022,8),'#ffd21f'));const mo=cil(.24,.75,'#4b5266',32);mo.rotation.z=Math.PI/2;pon(mo,O[0]+.8,O[1]-.42,-.42);const tp=cil(.25,.08,'#23263f',32);tp.rotation.z=Math.PI/2;pon(tp,O[0]+1.18,O[1]-.42,-.42);
 const corte=(C,rc,D,rd,s)=>{const dx=D[0]-C[0],dy=D[1]-C[1],d=Math.hypot(dx,dy),a=(rc*rc-rd*rd+d*d)/(2*d),h=Math.sqrt(Math.max(0,rc*rc-a*a));return[C[0]+dx*a/d+s*h*dy/d,C[1]+dy*a/d-s*h*dx/d]};
 const bal=ang=>{const M=[O[0]+r*Math.cos(ang),O[1]+r*Math.sin(ang)];const p=corte(A,R,M,Lb,1),q=corte(A,R,M,Lb,-1);const P=p[1]<q[1]?p:q;return{M,P,al:Math.atan2(P[0]-A[0],-(P[1]-A[1]))}};
 let mn=9,mx=-9;for(let i=0;i<180;i++){const a=bal(i/180*6.2832).al;mn=Math.min(mn,a);mx=Math.max(mx,a)}
 const L={g,vidrio:vid,tapa,ang:0,barrido:mx-mn,partes:{manivela:man,biela:bie,paralela:par,balancin1:ba1,balancin2:ba2,corona:co,sinfin:sf,motor:mo,brazo1:h1,brazo2:h2}};
 L.gira=ang=>{const q=bal(ang),P2=[B[0]+q.P[0]-A[0],B[1]+q.P[1]-A[1]];man.entre(O,q.M,-.2);bie.entre(q.M,q.P,-.04);par.entre(q.P,P2,.05);ba1.entre(A,q.P,-.13);ba2.entre(B,P2,-.13);co.rotation.z=ang;sf.rotation.x=ang*30;const u=(q.al-mn)/(mx-mn);L.u=u;h1.rotation.z=h2.rotation.z=-1.42+(q.al-mn);return u};L.gira(0);return L};

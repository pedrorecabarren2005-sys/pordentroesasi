// CUERPO: personaje de cuerpo entero movido con motor/mov/mov.json (biblioteca libre CC0 de Quaternius).
// Conserva el dibujo del canal: cabeza, polera, mezclilla y zapatillas. Solo cambia cómo se mueve.
// const M=Cuerpo(E,{cabeza,polera:'#f4f1e6',pantalon:'#31508f',piel:'#e0a878',zapato:'#f4f1e6',suela:'#e8372c'});
// M.pose('Walk_Loop',t,{x,y,z,giro,con:['Idle_Loop',t2,k],vel:1,bucle:true}) ; M.visible(false)
// M.mano[0|1], M.cabeza y M.boca sirven para agarrar cosas o cambiar la cara.
window.Cuerpo=(E,o={})=>{const{T,S,m,caja,cil}=E,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),O=MOV.orden,ix=n=>O.indexOf(n)*3,NQ=O.length*3;
 o={polera:'#f4f1e6',pantalon:'#31508f',piel:'#e0a878',zapato:'#f4f1e6',suela:'#e8372c',...o};const K=.87,R=new T.Group();S.add(R);
 const esf=(r,c)=>m(new T.SphereGeometry(r,26,18),c);let id=(window._cid=(window._cid||9000)+100);
 const miem=(r,c,r2)=>{const g=new T.Group(),q=id++,cu=m(new T.CylinderGeometry(r2,r,1,20),c),a=esf(r,c),b=esf(r2,c);for(const p of[cu,a,b]){p.userData.id=q;g.add(p)}R.add(g);return(A,B)=>{const d=B.clone().sub(A),l=Math.max(.001,d.length());a.position.copy(A);b.position.copy(B);cu.position.copy(A).addScaledVector(d,.5);cu.scale.set(1,l,1);cu.quaternion.setFromUnitVectors(V(0,1,0),d.multiplyScalar(1/l))}};
 const mano=()=>{const g=new T.Group(),p=esf(.1,o.piel),q=id++;p.scale.set(.95,1,.6);p.userData.id=q;g.add(p);for(let i=0;i<4;i++){const x=-.06+i*.04,f=m(new T.CapsuleGeometry(.024,.1,6,12),o.piel);f.position.set(x*1.05,-.115,.028);f.rotation.x=-.12;g.add(f)}const d=m(new T.CapsuleGeometry(.026,.07,6,12),o.piel);d.position.set(.1,-.03,.04);d.rotation.z=.75;g.add(d);g.scale.setScalar(1.05);R.add(g);return g};
 const TO=new T.Group();R.add(TO);{const t=caja(.5,.6,.3,o.polera,.13);t.position.y=.39;TO.add(t);const c=cil(.085,.2,o.piel,18);c.position.y=.74;TO.add(c)}
 const PV=new T.Group();R.add(PV);{const p=caja(.44,.24,.28,o.pantalon,.1);PV.add(p)}
 const CB=new T.Group();R.add(CB);if(o.cabeza){o.cabeza.scale.setScalar(1.2);o.cabeza.position.set(0,.22,.02);CB.add(o.cabeza)}
 const L=['.L','.R'].map((s,i)=>{const z=new T.Group(),a=caja(.21,.16,.42,o.zapato,.07),b=caja(.22,.055,.44,o.suela,.02);a.position.set(0,.045,.09);b.position.set(0,-.02,.09);z.add(a,b);R.add(z);return{n:s,s:i?-1:1,br:miem(.09,o.polera,.082),an:miem(.066,o.piel,.056),mu:miem(.125,o.pantalon,.112),pi:miem(.112,o.pantalon,.1),h:mano(),z}});
 const Mq=(a,i)=>{const M=new T.Matrix4();M.set(a[i],a[i+1],a[i+2],0,a[i+3],a[i+4],a[i+5],0,a[i+6],a[i+7],a[i+8],0,0,0,0,1);return new T.Quaternion().setFromRotationMatrix(M)};
 const lee=(n,t,b=true)=>{const F=MOV.clips[n];if(!F)throw Error('movimiento desconocido: '+n);const N=F.length-1;let u=t*30;u=b?((u%N)+N)%N:Math.max(0,Math.min(N,u));const i=Math.floor(u),j=Math.min(N,i+1),k=u-i;return{p:F[i].slice(0,NQ).map((v,q)=>v+(F[j][q]-v)*k),q:[0,1,2].map(w=>Mq(F[i],NQ+w*9).slerp(Mq(F[j],NQ+w*9),k))}};
 const pie0=V(0,-.08,.15).normalize();
 const pose=(n,t,c={})=>{c={x:0,y:0,z:0,giro:0,vel:1,bucle:true,...c};let P=lee(n,t*c.vel,c.bucle);if(c.con){const B=lee(c.con[0],c.con[1],c.con[3]!==false),k=c.con[2];P={p:P.p.map((v,i)=>v+(B.p[i]-v)*k),q:P.q.map((q,i)=>q.slerp(B.q[i],k))}}
  const g=x=>{const i=ix(x);return V(P.p[i],P.p[i+1],P.p[i+2]).multiplyScalar(K)};R.position.set(c.x,c.y,c.z);R.rotation.y=c.giro;const H=g('hips'),[qh,qt,qc]=P.q;
  PV.position.copy(H).add(V(0,.03,0));PV.quaternion.copy(qh);const I=new T.Quaternion(),tq=qh.clone().slerp(qt,.65).slerp(I,.22);TO.position.copy(H).add(V(0,.06,0).applyQuaternion(tq));TO.quaternion.copy(tq);const lt=(x,y,z)=>V(x,y,z).applyQuaternion(tq).add(TO.position);CB.position.copy(lt(0,.83,0));CB.quaternion.copy(qc).slerp(I,c.mira==null?.6:c.mira);
  const dir=(a,b)=>g(b).sub(g(a)).normalize();
  for(const q of L){const e=q.s,A=lt(e*.265,.58,0),d1=dir('upper_arm'+q.n,'forearm'+q.n);d1.add(V(e*.12,0,.04).applyQuaternion(tq)).normalize();const C=A.clone().addScaledVector(d1,.4),d2=dir('forearm'+q.n,'hand'+q.n);const D=C.clone().addScaledVector(d2,.36);q.br(A,C);q.an(C,D);const d3=dir('hand'+q.n,'f_middle.01'+q.n);q.h.position.copy(D).addScaledVector(d3,.07);q.h.quaternion.setFromUnitVectors(V(0,-1,0),d3);
   const ab=V(e*.03,0,0),M=g('thigh'+q.n).add(ab),N=g('shin'+q.n).add(ab),F=g('foot'+q.n).add(ab);q.mu(M,N);q.pi(N,F.clone().add(V(0,.05,0)));q.z.position.copy(F);const dp=dir('foot'+q.n,'toe'+q.n);q.z.quaternion.setFromUnitVectors(pie0,dp)}
  R.updateWorldMatrix(true,true)};
 return{pose,grupo:R,torso:TO,cabeza:CB,mano:L.map(q=>q.h),visible:v=>{R.visible=!!v},dura:n=>(MOV.clips[n].length-1)/30}};

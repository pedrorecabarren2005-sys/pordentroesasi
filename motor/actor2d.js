// ACTOR 2D: personaje de cuerpo entero que actúa. Se carga solo en los videos con "kit":1 (usa c, P, fs, rr, ci de base.js).
// const ana=Actor2D({pelo:'#3a2440',peinado:'cola',polera:'#ff7a45'});
// ana.dibuja(t,[[0,'calma'],[1.2,'susto'],[2.6,'risa']],{x:540,y:1500,s:1,mira:[0,0],habla:habla(t)});
//   y = suelo donde pisa; mide unos 800 px con s=1. x, y pueden ser funciones de t (pelo y ropa se arrastran solos).
//   El GOLPE de cada gesto cae justo en su segundo (ahí va el sonido o la palabra); la preparación (agacharse, cerrar los ojos) parte antes.
//   Tercer valor opcional en cada clave = cambios al gesto: [3,'apunta',{ra:1.2,gx:.5}]. Lista de gestos: Actor2D.gestos
// peinado: 'corto'|'cola'|'melena'|'pelado'|'gorro' (usa o.gorro como color). lentes:1 = lentes oscuros que se le caen en los sustos.
// Todo sale de t, sin guardar estado: se puede dibujar por tramos o cuadros sueltos.
window.Actor2D=(()=>{
 const TAU=Math.PI*2,mezcla=(a,b,k)=>a+(b-a)*k,lim=(x,a,b)=>Math.max(a,Math.min(b,x));
 // cu agacha · st estira el cuerpo · in inclina · cx cadera · hs estira la cabeza · ht ladea · hx,hy cabeza · gx,gy hacia dónde gira la cara
 // ol,or párpado (1 abierto) · es tamaño del ojo · pu pupila · px,py mirada · bl,br cejas arriba · al,ar cejas enojo(+) o pena(-) · ck mejilla sube
 // mw,mo,ms,mx boca: ancho, abierta, sonrisa, corrida · la,ra ángulo del brazo (0 abajo, 1.57 al lado, 3.1 arriba) · ll,rl largo 0..1 · hm hombros
 const B={cu:0,st:1,in:0,cx:0,hs:1,ht:0,hx:0,hy:0,gx:0,gy:0,ol:1,or:1,es:1,pu:1,px:0,py:0,bl:0,br:0,al:0,ar:0,ck:0,mw:1,mo:0,ms:.6,mx:0,la:.22,ra:.22,ll:.96,rl:.96,hm:0,ru:0,su:0};
 const G={ // e = energía del cambio (0 suave, 1 salto); m = manos [su izquierda en pantalla, derecha]; v = vida propia del gesto
  calma:{e:.15,m:'ss',cx:10,ht:.04,gx:.12,ol:.9,or:.9,ms:.55,la:.2,ra:.26},
  susto:{e:1,m:'aa',cu:-.05,st:1.1,hs:1.12,hy:-14,es:1.3,pu:.5,bl:1.1,br:1.25,al:-.35,ar:-.3,mw:.72,mo:1,ms:-.1,la:2.02,ra:1.78,ll:.88,rl:.95,hm:.5,v:'tiembla'},
  miedo:{e:.6,m:'pp',cu:.32,st:.95,in:-.09,hs:.97,ht:-.05,hy:12,es:1.16,pu:.55,px:.5,bl:.55,br:.7,al:-.9,ar:-.95,mw:1.05,mo:.32,ms:-.6,la:-.78,ra:-.7,ll:.66,rl:.7,hm:1,su:1,v:'tirita'},
  risa:{e:.7,m:'as',cu:.1,st:1.03,in:-.1,hs:1.03,ht:-.13,hy:-4,ol:.0,or:.0,bl:.65,br:.75,ck:1,mw:1.3,mo:.9,ms:1,la:-.62,ra:.62,ll:.62,rl:.9,v:'rie'},
  enojo:{e:.8,m:'pp',cu:.12,st:.96,in:.07,hs:.96,ht:.03,hy:12,ol:.68,or:.62,pu:.8,bl:-.6,br:-.75,al:1,ar:1.1,mw:1.02,mo:.3,ms:-.75,la:.5,ra:.56,ll:.86,rl:.86,hm:.85,ru:1,mo:.5,v:'hierve'},
  pena:{e:.25,m:'ss',cu:.14,st:.9,in:.05,ht:.13,hx:8,hy:26,gx:.2,gy:.45,ol:.62,or:.58,py:.75,pu:1.12,bl:.3,br:.2,al:-1,ar:-1,mw:.7,ms:-.8,la:.08,ra:.1,ll:1,rl:1,hm:-.5},
  orgullo:{e:.45,m:'pp',st:1.06,in:-.06,cx:-8,ht:-.07,hy:-8,gy:-.35,ol:.5,or:.46,bl:.35,br:.75,al:.1,ar:.2,ck:.35,mw:1.1,ms:.9,mx:.35,la:.1,ra:.1,ll:.72,rl:.72},
  duda:{e:.3,m:'sa',cx:-12,in:.03,ht:.15,hx:6,gx:-.2,ol:.72,or:1.04,px:.45,py:-.4,bl:-.35,br:1,al:.5,ar:-.2,mw:.62,ms:-.35,mx:.45,la:.16,ra:1.1,rl:.76},
  piensa:{e:.25,m:'sp',cx:10,ht:-.1,gx:.25,gy:-.15,ol:.86,or:.86,px:.6,py:-.8,bl:.55,br:.15,al:-.1,ar:.35,mw:.55,ms:-.1,mx:-.4,la:-.72,ra:-2.15,ll:.6,rl:.42},
  apunta:{e:.7,m:'si',st:1.02,in:.05,ht:.05,gx:.45,es:1.06,px:.7,bl:.4,br:.7,mw:1.05,mo:.5,ms:.5,la:.35,ra:1.62,rl:1,ll:.9},
  celebra:{e:1,m:'pp',cu:-.04,st:1.1,hs:1.05,ht:.05,hy:-10,es:1.08,ol:1,or:1,bl:.9,br:.9,ck:.5,mw:1.35,mo:.95,ms:1,la:2.3,ra:2.42,ll:.96,rl:1,v:'salta'},
  cansado:{e:.2,m:'ss',cu:.24,st:.88,in:.1,ht:.1,hx:14,hy:28,gy:.3,ol:.32,or:.26,py:.4,bl:-.1,br:.1,al:-.6,ar:-.5,mw:.75,mo:.2,ms:-.4,la:.03,ra:.06,ll:1,rl:1,hm:-.8,v:'jadea'},
  plancha:{e:.4,m:'sa',cu:.08,st:.94,in:.04,ht:.1,hx:12,hy:18,gy:.3,gx:-.1,ol:0,or:0,bl:.1,br:.1,al:-.5,ar:-.6,mw:.9,ms:-.6,la:.12,ra:3.56,rl:.93,hm:-.2},
  pillo:{e:.3,m:'ss',cx:12,in:-.04,ht:-.1,gx:.3,ol:.52,or:.6,px:.7,bl:-.25,br:.8,al:.45,ar:.3,ck:.3,mw:1,ms:.95,mx:.6,la:.1,ra:.2,ll:.72}
 };
 const CL=Object.keys(B),CUERPO=new Set(['cu','st','in','cx','hy','hx','hs','ht','hm','la','ra','ll','rl','bl','br','es','mo']);
 const hacia={};for(const n in G)hacia[n]={...B,...G[n]};
 // Un cambio de gesto, con el golpe en a: preparación al revés (0,2 s, ojos cerrados), salto recto de 0,1 s que se pasa, y asentarse.
 const valor=(K,i,q,t)=>{const V=K[i].V,ob=V[q];if(i===0)return ob;const a=K[i].t,e=K[i].e,ini=a-.32*e-.08*(1-e);if(t<=ini)return valor(K,i-1,q,t);const de=valor(K,i-1,q,ini);
  if(e<.35){const k=lim((t-ini)/.42,0,1),s=k*k*(3-2*k);return mezcla(de,ob,s)+(ob-de)*.05*Math.sin(Math.PI*k)*k}
  let an=CUERPO.has(q)?de-(ob-de)*.28*e:de;if(q==='cu')an=de+.42*e;if(q==='st')an=1-.13*e;if(q==='hs')an=1-.1*e;if(q==='hy')an=de+20*e;if(q==='ol'||q==='or')an=.06;if(q==='mo')an=0;if(q==='hm')an=de+.7*e;if(q==='la'||q==='ra')an=mezcla(de,.12,.55*e);if(q==='es')an=1;
  const p0=a-.1;if(t<p0){const k=lim((t-ini)/(p0-ini)*1.35,0,1);return mezcla(de,an,1-Math.pow(1-k,3))}
  const ex=q==='ol'||q==='or'||q==='px'||q==='py'?0:.16*e,mas=ob+(ob-an)*ex;if(t<a)return mezcla(an,mas,(t-p0)/.1);
  const u=t-a;return ob+(mas-ob)*Math.exp(-9*u)*Math.cos(17*u)};
 // la mirada manda y el resto la sigue: segundos de atraso de cada parte
 const AT={px:-.05,py:-.05,ol:-.03,or:-.03,bl:-.02,br:0,al:-.02,ar:0,in:.03,cx:.03,la:.045,ra:.07,ll:.045,rl:.07,hm:.02};
 const az=n=>{const x=Math.sin(n*91.7+7.3)*43758.5;return x-Math.floor(x)};
 const Actor=(o={})=>{o={piel:'#e8b088',pelo:'#3a2440',peinado:'corto',polera:'#ff7a45',pantalon:'#31508f',zapato:'#f4f1e6',gorro:'#e8372c',iris:'#5a3a22',semilla:1,...o};
  const osc=(h,k)=>mz(h,'#2a1a55',k),cla=(h,k)=>mz(h,'#ffffff',k),PS=osc(o.piel,.2),fx=v=>typeof v==='function'?v:()=>v;let mem={};
  const claves=L=>{const id=JSON.stringify(L);if(mem.id===id)return mem.K;const K=L.map(([t,n,x])=>{const g=G[n];if(!g)throw Error('gesto desconocido: '+n);return{t,n,e:x&&x.e!=null?x.e:g.e,V:{...hacia[n],...x},m:(x&&x.m)||g.m,v:g.v}});mem={id,K};return K};
  const estado=(K,t)=>{let i=K.length-1;while(i>0&&t<K[i].t-.32*K[i].e-.12)i--;const V={};for(const q of CL)V[q]=valor(K,i,q,t-(AT[q]||0));
   const k=K[i],u=t-k.t,on=lim(u/.2,0,1),W=Math.sin,sm=o.semilla*3.1;
   // nunca quieto: respira, cambia el peso y mira a saltitos
   V.st+=.011*W(t*2.3+sm);V.hy+=2.5*W(t*2.3+sm-.6);V.cx+=4*W(t*.8+sm);V.ht+=.012*W(t*1.1+sm+1);V.la+=.03*W(t*2.3+sm-1);V.ra+=.03*W(t*2.3+sm-1.3);
   {const j=Math.floor(t/.9+sm),f=lim((t/.9+sm-j)*18,0,1),r=n=>[(az(n)-.5)*.32,(az(n+40)-.5)*.2],a=r(j-1),b=r(j);V.px+=mezcla(a[0],b[0],f);V.py+=mezcla(a[1],b[1],f)}
   V.salto=0;if(k.e>=.8&&i)V.salto=u>-.06&&u<.26?Math.sin(Math.PI*(u+.06)/.32)*70*k.e:0;
   if(k.v==='tiembla'){const m=on*Math.exp(-u*1.5);V.hx+=3.5*m*W(t*76);V.la+=.05*m*W(t*70);V.ra+=.05*m*W(t*66)}
   if(k.v==='tirita'){V.hx+=3*on*W(t*62);V.la+=.03*on*W(t*58);V.ra+=.03*on*W(t*64);V.mo+=.07*on*W(t*50)}
   if(k.v==='rie'){const q=Math.abs(W(t*13));V.hy-=13*on*q;V.st+=.028*on*q;V.mo-=.22*on*(1-q);V.hm+=.5*on*q;V.ht+=.03*on*W(t*6.5)}
   if(k.v==='hierve'){V.la+=.05*on*W(t*34);V.ra+=.05*on*W(t*31);V.hx+=1.6*on*W(t*52);V.st+=.02*on*W(t*5)}
   if(k.v==='salta'&&u>.3){const q=((u-.3)*2.3)%1,y=Math.sin(Math.PI*lim((q-.22)/.78,0,1));V.salto=78*y;V.cu+=q<.22?.3*Math.sin(Math.PI*q/.22):0;V.st+=.05*y;V.la+=.16*(y-.5);V.ra-=.16*(y-.5)}
   if(k.v==='jadea'){const q=W(t*6);V.st+=.024*q;V.hm+=.35*q;V.mo+=.12*q}
   // parpadeo: 3 cuadros, cada 2 a 4 s, y nunca encima de un golpe
   {const d=2.7,j=Math.floor(t/d+sm),p=(j-sm+.25+.5*az(j+sm))*d,w=Math.abs(t-p);if(w<.085&&K.every(q=>Math.abs(q.t-t)>.3)){const z=lim(w/.085,0,1);V.ol*=z;V.or*=z}}
   V.i=i;V.m=(i&&u<-.05)?K[i-1].m:k.m;return V};
  // esqueleto en coordenadas de pantalla/s, para poder arrastrar lo suelto
  const hueso=(V,x,y)=>{const cad=[x+V.cx,y-196+V.cu*104-V.salto],al=232*V.st,D=[Math.sin(V.in),-Math.cos(V.in)],cue=[cad[0]+D[0]*al,cad[1]+D[1]*al],an=V.in*.5+V.ht;const cab=[cue[0]+V.hx+Math.sin(an)*140,cue[1]+V.hy*.8-Math.cos(an)*(134*V.hs)];return{cad,cue,cab,an,al}};
  const dibuja=(t,L,q={})=>{const K=claves(L),s=q.s==null?1:q.s,X=fx(q.x==null?540:q.x),Y=fx(q.y==null?1500:q.y),mi=q.mira||[0,0],V=estado(K,t);V.px+=mi[0];V.py+=mi[1];V.gx+=mi[0]*.35;V.gy+=mi[1]*.25;if(q.habla){V.mo=Math.max(V.mo,q.habla*.75);V.hy-=5*q.habla}
   const y0=0,H=hueso(V,0,y0);
   // resortes: siguen a la cabeza y a la cadera durante el último segundo; cada tramo persigue al anterior
   const N=66,dt=1/60,seg=[[210,15],[120,11],[80,8.5]],S=seg.map(()=>null),Rp=[];let r0=null,rc=null;
   for(let j=N;j>=0;j--){const u=t-j*dt,E=estado(K,u),h=hueso(E,X(u)/s,Y(u)/s),me=[[h.cab[0],h.cab[1],h.an],[h.cad[0],h.cad[1],E.in]];for(let g=0;g<2;g++)for(let w=0;w<3;w++){const A=Rp[g*3+w]||(Rp[g*3+w]={p:[...me[g]],v:[0,0,0]}),ob=w?Rp[g*3+w-1].p:me[g],[kk,cc]=seg[w];for(let z=0;z<3;z++)for(let b=0;b<2;b++){A.v[z]+=((ob[z]-A.p[z])*kk-A.v[z]*cc)*dt/2;A.p[z]+=A.v[z]*dt/2}}if(!j){r0=me[0];rc=me[1]}}
   const lag=(g,w,m=70)=>{const A=Rp[g*3+w],b=g?rc:r0;return[lim(A.p[0]-b[0],-m,m),lim(A.p[1]-b[1],-m,m),lim(A.p[2]-b[2],-.6,.6)]};
   const h1=lag(0,0),h2=lag(0,1),h3=lag(0,2),r1=lag(1,0,34),r2=lag(1,1,40);
   c.save();c.translate(X(t),Y(t));c.scale(s,s);c.lineJoin=c.lineCap='round';
   const LW=9,{cad,cue,cab,an}=H,tubo=(p,w,col,w2)=>{const go=()=>{c.beginPath();c.moveTo(...p[0]);c.quadraticCurveTo(...p[1],...p[2])};go();c.lineWidth=w+LW*2;c.strokeStyle=INK;c.stroke();go();c.lineWidth=w;c.strokeStyle=col;c.stroke()};
   // sombra en el suelo: se achica al saltar
   c.beginPath();c.ellipse(cad[0]*.6,4,mezcla(150,95,lim(V.salto/90,0,1)),20,0,0,7);c.fillStyle='rgba(20,18,60,.26)';c.fill();
   // piernas: la rodilla sale hacia afuera al agacharse
   for(const d of[-1,1]){const A=[cad[0]+d*46,cad[1]+8],Fo=[d*62,-20-V.salto],An=[Fo[0],Fo[1]-26],l=Math.hypot(An[0]-A[0],An[1]-A[1]),fl=Math.sqrt(Math.max(0,151*151-l*l))*.62+3,M=[(A[0]+An[0])/2+d*fl,(A[1]+An[1])/2];tubo([A,M,An],62,o.pantalon);c.save();c.translate(Fo[0],Fo[1]);c.rotate(d*lim(V.salto/90,0,1)*.35);P([[-d*34,20],[-d*38,-22,-d*4,-20],[d*22,-22,d*46,-8],[d*74,4,d*68,20]]);fs(o.zapato,LW);c.restore()}
   // brazos: la mano viaja en arco porque se mezcla el ángulo, no el punto
   const w0=1/Math.sqrt(V.st),hom=d=>[cue[0]+d*92*w0+Math.sin(V.in)*-24,cue[1]+48-V.hm*20];
   const brazos=d=>{const a=d<0?V.la:V.ra,l=(d<0?V.ll:V.rl)*206,A=hom(d),R=V.in*.6,M=[A[0]+d*Math.sin(a+d*R)*l,A[1]+Math.cos(a+d*R)*l],dx=M[0]-A[0],dy=M[1]-A[1],D=Math.max(1,Math.hypot(dx,dy)),fl=Math.sqrt(Math.max(0,212*212-D*D))*.95;const sv=x=>{x=lim(x,0,1);return x*x*(3-2*x)},cd=a<-1?1-2*sv((-2.2-a)/.4):1-2*sv((a-.55)/.5),nx=d*dy/D*cd,ny=-d*dx/D*cd;/* el codo cambia de lado pasando por el brazo estirado, sin saltar */const C=[(A[0]+M[0])/2+nx*(fl+8),(A[1]+M[1])/2+ny*(fl+8)];return{A,C,M,d}};
   const mano=(b,f)=>{let g=Math.atan2(b.M[1]-b.C[1],b.M[0]-b.C[0]);c.save();c.translate(...b.M);c.rotate(g);const e=(b.d<0?1:-1)*(Math.cos(g)*b.d<-.3?-1:1),D=(a,l,w=17,x=14,y=0)=>{const go=()=>{c.beginPath();c.moveTo(x+Math.cos(a)*6,y+Math.sin(a)*14);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l)};return[go,w]},F=f==='a'?[D(-.62,50),D(-.2,57),D(.2,57),D(.62,48),D(-1.45*e,44)]:f==='i'?[D(0,68,18,12,-e*9)]:f==='s'?[D(-.25,38),D(.02,42),D(.3,37),D(-.95*e,34)]:[];
     for(const[go,w]of F){go();c.lineWidth=w+LW*1.7;c.strokeStyle=INK;c.stroke()}ci(12,0,f==='p'||f==='i'?30:27,o.piel,LW);for(const[go,w]of F){go();c.lineWidth=w;c.strokeStyle=o.piel;c.stroke()}ci(12,0,f==='p'||f==='i'?25:22,o.piel,0);c.lineCap='butt';c.beginPath();c.moveTo(-26,0);c.lineTo(8,0);c.lineWidth=40;c.strokeStyle=o.piel;c.stroke();c.lineCap='round';
     if(f==='p'||f==='i'){for(let i=f==='i'?1:0;i<3;i++){c.beginPath();c.moveTo(24,(i-1)*14*e+4*e);c.lineTo(36,(i-1)*14*e+4*e);fs(null,5)}c.beginPath();c.moveTo(4,-14*e);c.quadraticCurveTo(20,-24*e,30,-10*e);fs(null,6)}c.restore()};
   const pinta=(b,f)=>{const PO=b.d>0?mz(o.polera,'#1e105a',.17):o.polera;tubo([b.A,b.C,b.M],42,o.piel);/* manga: primera mitad del brazo */const q=(u)=>[(1-u)**2*b.A[0]+2*u*(1-u)*b.C[0]+u*u*b.M[0],(1-u)**2*b.A[1]+2*u*(1-u)*b.C[1]+u*u*b.M[1]],go=n=>{c.beginPath();for(let i=0;i<=8;i++)c[i?'lineTo':'moveTo'](...q(i/8*n))};c.lineCap='butt';go(.44);c.lineWidth=60+LW*2;c.strokeStyle=INK;c.stroke();{const z=q(.44),y=q(.4),g=Math.atan2(z[1]-y[1],z[0]-y[0]);c.save();c.translate(...z);c.rotate(g);rr(-8,-39,14,78,5,INK,0);rr(-12,-30,9,60,2,osc(PO,.22),0);c.restore()}go(.42);c.lineWidth=60;c.strokeStyle=PO;c.stroke();c.lineCap='round';ci(b.A[0],b.A[1],32,PO,0);{/* contorno del hombro, por fuera */const th=Math.atan2(b.C[1]-b.A[1],(b.C[0]-b.A[0])*b.d);let a1=th-1.57;if(a1<-3.4)a1+=TAU;if(a1>-1.75){c.save();c.translate(...b.A);c.scale(b.d,1);c.beginPath();c.arc(0,0,34.5,-1.85,a1);c.lineWidth=LW;c.strokeStyle=INK;c.stroke();c.restore()}}mano(b,f)};
   const bz=[brazos(-1),brazos(1)],alto=b=>b.M[1]<cue[1]-20&&Math.abs(b.M[0]-cab[0])<190;
   // pelo de atrás
   const enCab=f=>{c.save();c.translate(...cab);c.rotate(an);const k=1/Math.sqrt(V.hs);c.scale(k,V.hs);f();c.restore()},rot=([x,y])=>{const C=Math.cos(-an),Z=Math.sin(-an);return[x*C-y*Z,x*Z+y*C]},p1=rot(h1),p2=rot(h2),p3=rot(h3),R1=138,R2=146,gx=lim(V.gx,-1,1)*30,gy=lim(V.gy,-1,1)*22;
   enCab(()=>{if(o.peinado==='melena'){P([[-146,-40],[-164-gx*.3+p1[0]*.5,60+p1[1]*.4,-150+p2[0],150+p2[1]*.7],[-128+p3[0],206+p3[1]*.7,-84+p3[0],176+p3[1]*.7],[0+p2[0],196+p2[1]*.6,84+p3[0],176+p3[1]*.7],[128+p3[0],206+p3[1]*.7,150+p2[0],150+p2[1]*.7],[164-gx*.3+p1[0]*.5,60+p1[1]*.4,146,-40]]);fs(osc(o.pelo,.18),LW)}
     if(o.peinado==='cola'){const s0=[-gx*1.4,-150],A=[s0[0]+p1[0]*.8,-212+p1[1]*.6],Q=[104+s0[0]+p2[0]*1.1,-236+p2[1]*.9],Z=[196+s0[0]+p3[0]*1.35,-96+p3[1]*1.2];P([[s0[0]-26,-138],[A[0]-22,Q[1]-30,Q[0]-10,Q[1]-24],[Q[0]+86,Q[1]-18,Z[0],Z[1]],[Q[0]+14,Q[1]+84,s0[0]+30,-134]]);fs(o.pelo,LW);rr(s0[0]-28,-160,56,24,11,o.polera,7)}});
   // cuello y cuerpo: ancho y alto se compensan (mismo volumen), y el borde de la polera llega tarde
   {const D=[Math.sin(V.in),-Math.cos(V.in)],nx=[-D[1],D[0]],p=(u,w)=>[cad[0]+D[0]*H.al*u+nx[0]*w,cad[1]+D[1]*H.al*u+nx[1]*w],cf=(a,b)=>[...a,...b],bor=[r2[0]*.5,r2[1]*.45];
    c.beginPath();c.moveTo(...p(.86,0));c.lineTo(cab[0]-Math.sin(an)*96,cab[1]+Math.cos(an)*96);c.lineWidth=58+LW*2;c.strokeStyle=INK;c.stroke();c.lineWidth=58;c.strokeStyle=PS;c.stroke();
    const hw=112*w0,bw=100*w0,sh=-V.hm*20,ab=p(-.06,-bw-4),ad=p(-.06,bw+4);ab[0]+=bor[0];ab[1]+=bor[1];ad[0]+=bor[0];ad[1]+=bor[1];
    const cu=()=>{const a1=p(.97,-44),a2=p(.97,44),b1=p(.76,-hw),b2=p(.76,hw);b1[1]+=sh*.6;b2[1]+=sh*.6;const c1=p(.98,-hw+4),c2=p(.98,hw-4);c1[1]+=sh;c2[1]+=sh;P([a1,cf(c1,b1),cf(p(.35,-bw+2),ab),cf([(ab[0]+ad[0])/2+bor[0]*.5,(ab[1]+ad[1])/2+16+bor[1]*.4],ad),cf(p(.35,bw-2),b2),cf(c2,a2),cf(p(.86,0),a1)])};
    cu();fs(o.polera,LW);c.save();cu();c.clip();P([p(1.05,64),cf(p(.5,34),p(-.2,58)),p(-.25,170),p(1.05,170)]);c.fillStyle='rgba(30,16,90,.17)';c.fill();c.beginPath();c.moveTo(...p(.99,-52));c.quadraticCurveTo(...p(.8,0),...p(.99,52));c.lineWidth=20;c.strokeStyle=osc(o.polera,.25);c.stroke();c.restore();cu();fs(null,LW)}
   // los brazos que no tocan la cara van debajo de la cabeza
   bz.forEach((b,i)=>{if(!alto(b))pinta(b,V.m[i])});
   enCab(()=>{const cr=()=>P([[-R1,-30],[-R1,-R2,0,-R2],[R1,-R2,R1,-30],[R1-4,R2*.62,62,R2-12+V.mo*12],[0,R2+8+V.mo*16,-62,R2-12+V.mo*12],[-R1+4,R2*.62,-R1,-30]]);
     for(const d of[-1,1]){const x=d*(R1-2)-gx*.6;ci(x,4,30,o.piel,LW);c.beginPath();c.arc(x+d*2,6,13,d>0?-1.6:1.5,d>0?1.4:4.6);fs(null,6,PS)}
     cr();fs(o.piel,LW);c.save();cr();c.clip();
      P([[96+gx*.5,-160],[70+gx*.6,40,30+gx,170],[190,190],[190,-160]]);c.fillStyle='rgba(60,20,90,.12)';c.fill();
      for(const d of[-1,1]){c.beginPath();c.ellipse(d*86+gx,64+gy-V.ck*8,30,18,0,0,7);c.fillStyle=`rgba(235,70,60,${.2+.2*V.ck+.3*V.ru})`;c.fill()}
      if(V.ru>.02){const g=c.createLinearGradient(0,-150,0,110);g.addColorStop(0,`rgba(225,30,20,${.62*V.ru})`);g.addColorStop(1,'rgba(225,30,20,0)');c.fillStyle=g;c.fillRect(-160,-170,320,330)}c.restore();cr();fs(null,LW);
     // ojos grandes; el párpado baja como piel y la ceja va aparte
     const ey=-4+gy,ojo=d=>{const op=lim(d<0?V.ol:V.or,0,1.1),x=d*54+gx*1.15,rx=43*mezcla(1,V.es,.75)*(1-d*gx*.0035),ry=52*V.es;if(op<.1){c.beginPath();const u=V.ck>.4?-1:1;c.moveTo(x-rx*.9,ey+14*(u<0?1:.6));c.quadraticCurveTo(x,ey+14+u*30,x+rx*.9,ey+14*(u<0?1:.6));fs(null,12);return}
       c.beginPath();c.ellipse(x,ey,rx,ry,0,0,7);fs('#fff',LW-1);c.save();c.beginPath();c.ellipse(x,ey,rx,ry,0,0,7);c.clip();const pr_=25*V.pu,qx=x+lim(V.px,-1.1,1.1)*(rx-pr_*.8)*.75,qy=ey+lim(V.py,-1.1,1.1)*(ry-pr_*.8)*.7;ci(qx,qy,pr_+3,o.iris,0);ci(qx,qy,pr_*.72,'#17131f',0);ci(qx-pr_*.34,qy-pr_*.42,pr_*.32,'#fff',0);ci(qx+pr_*.36,qy+pr_*.34,pr_*.14,'#fff',0);
       const ap=(1-op)*ry*1.75,ai=(d<0?V.al:V.ar)*-d*.26;if(ap>3){c.translate(x,ey-ry+ap);c.rotate(ai);c.fillStyle=o.piel;c.fillRect(-90,-160,180,160);c.beginPath();c.moveTo(-90,0);c.lineTo(90,0);fs(null,8)}
       c.restore();if(V.ck>.05){c.save();c.beginPath();c.ellipse(x,ey,rx,ry,0,0,7);c.clip();c.beginPath();c.ellipse(x,ey+ry+34-V.ck*22,rx*1.3,34,0,0,7);fs(o.piel,7);c.restore()}c.beginPath();c.ellipse(x,ey,rx,ry,0,0,7);fs(null,LW-1)};const ba=lim((V.es-1)*3.4,0,1);if(!o.lentes||ba>.3){ojo(-1);ojo(1)}
     // nariz
     c.beginPath();c.moveTo(gx*1.6-13,42+gy*1.3);c.quadraticCurveTo(gx*1.6,59+gy*1.3,gx*1.6+15,40+gy*1.3);fs(null,8);
     // boca: labio de arriba y de abajo por separado, dientes y lengua recortados adentro
     {const w=48*V.mw,op=lim(V.mo,0,1.2),x=gx*1.15+V.mx*16,y=90+gy*.8-op*13,sm=V.ms*20,l=[x-w,y-sm*(V.mx<-.2?.3:1)],r=[x+w,y-sm*(V.mx>.2?1.35:1)];if(op<.07){c.beginPath();c.moveTo(...l);c.quadraticCurveTo(x,y+sm*1.05,...r);fs(null,10);if(V.ms>.5){c.beginPath();c.arc(r[0]+3,r[1],9,-1.2,1.4);fs(null,6)}}
      else{const bo=()=>{c.beginPath();c.moveTo(...l);c.bezierCurveTo(x-w*.5,y-14*op-sm*.1,x+w*.5,y-14*op-sm*.1,...r);c.bezierCurveTo(x+w*.98,y+60*op+sm*.5,x-w*.98,y+60*op+sm*.5,...l);c.closePath()};bo();c.fillStyle='#5b1626';c.fill();c.save();bo();c.clip();if(V.ms>-.3||op<.6||V.ru>.4)rr(x-w,y-34,w*2,34+(V.ru>.4?90:13*op),8,'#fff',0);c.beginPath();c.ellipse(x+4,y+60*op+10,w*.62,24*op+4,0,0,7);c.fillStyle='#e8606a';if(V.ru<=.4)c.fill();else{c.beginPath();for(let i=-2;i<3;i++){c.moveTo(x+i*w*.36,y-40);c.lineTo(x+i*w*.36,y+60)}c.moveTo(x-w,y+14*op);c.lineTo(x+w,y+14*op);fs(null,4)}c.restore();bo();fs(null,LW-1)}}
     // cejas: gruesas, por encima del pelo de adelante; se dibujan después
     const cejas=()=>{for(const d of[-1,1]){const up=d<0?V.bl:V.br,a=d<0?V.al:V.ar,x=d*56+gx*1.15,y=ey-52*V.es-17-up*17;c.beginPath();c.moveTo(x-d*36,y+a*17);c.quadraticCurveTo(x+d*4,y-13-Math.max(0,up)*5,x+d*40,y+7-a*9);fs(null,19,osc(o.pelo,o.peinado==='pelado'?0:.1));}};
     // pelo de adelante, gorro
     if(o.peinado==='corto'){P([[-146,-20],[-168,-150,-60,-172],[10,-206,80,-168],[166,-140,146,-20],[130,-66,120,-98],[60,-100,30,-124],[-10,-98,-84,-104],[-118,-98,-124,-56],[-132,-40,-146,-20]]);fs(o.pelo,LW);
       for(const[a,l,w]of[[-.34,52,20],[.02,70,22],[.36,50,18]]){const bx=Math.sin(a)*130,by=-R2-14+Math.abs(a)*40,tx=bx+Math.sin(a)*l+p2[0]*.9+p3[0]*.35,ty=by-Math.cos(a)*l+p2[1]*.7;P([[bx-w,by+10],[bx-w*.6+p1[0]*.4,by-l*.5,tx,ty],[bx+w+p1[0]*.4,by-l*.4,bx+w,by+10]]);fs(o.pelo,LW-1);c.beginPath();c.moveTo(bx-w+5,by+13);c.lineTo(bx+w-5,by+13);fs(null,14,o.pelo)}}
     if(o.peinado==='cola'||o.peinado==='melena'){P([[-145,14],[-172,-150,-50,-172],[10,-190,70,-170],[168,-140,145,14],[138+p1[0]*.3,-40,126,-84],[100,-112,34+gx*.5,-142],[-30,-98,-112+p1[0]*.2,-88],[-134,-40,-145,14]]);fs(o.pelo,LW);for(const d of[-1,1]){P([[d*142,-20],[d*156+p1[0]*.5,30+p1[1]*.3,d*136+p2[0]*.75,74+p2[1]*.6],[d*122+p1[0]*.5,30,d*124,-30]]);fs(o.pelo,LW-2)}}
     if(o.peinado==='gorro'){const go=lim(-p1[1]*.35,-6,26),R=lim(h1[2]*.8,-.2,.2);c.save();c.translate(0,-go);c.rotate(R);P([[-146,-78],[-152,-200,0,-202],[152,-200,146,-78],[0,-116,-146,-78]]);fs(o.gorro,LW);P([[-136+gx*.6,-84],[0+gx,-134,136+gx*.6,-84],[100+gx*1.6,-50-gy*.5,gx*2,-60-gy*.5],[-100+gx*1.6,-50-gy*.5,-136+gx*.6,-84]]);fs(osc(o.gorro,.14),LW);ci(0,-196,11,o.gorro,7);c.restore()}
     if(!o.lentes||ba>.3)cejas();
     // lentes oscuros: quedan en la nariz y en los sustos saltan, dejando ver los ojos
     if(o.lentes){const yy=ey+ba*70-lim(p1[1]*.3,-10,24);c.save();c.translate(gx*1.25,yy);c.rotate(ba*.09+lim(h1[2],-.15,.15));for(const d of[-1,1])rr(d*54-46,-34,92,64,20,'#17182c',7);c.beginPath();c.moveTo(-10,-10);c.quadraticCurveTo(0,-20,10,-10);fs(null,10);for(const d of[-1,1]){c.beginPath();c.moveTo(d*54-22,-20);c.lineTo(d*54-34,8);fs(null,8,'rgba(255,255,255,.45)')}c.restore()}
     // gotas de sudor
     if(V.su>.3)for(let i=0;i<2;i++){const u=(t*.8+i*.5)%1,d=i?1:-1;c.save();c.globalAlpha=V.su*(1-u*u);c.translate(d*(112-gx*.2),-70+u*110);P([[0,-20],[14,2,0,12],[-14,2,0,-20]]);fs('#8fdcff',5);c.restore()}});
   bz.forEach((b,i)=>{if(alto(b))pinta(b,V.m[i])});
   c.restore();
   const W=([x,y])=>[X(t)+x*s,Y(t)+y*s];return{cabeza:W(cab),manos:bz.map(b=>W(b.M)),boca:W([cab[0]+gx,cab[1]+80]),V}};
  return{dibuja,o}};
 Actor.gestos=Object.keys(G);Actor.G=G;return Actor})();

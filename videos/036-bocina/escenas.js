window.SIN_CORTE=1;
const crono=(x,y,r,s,n,k,col,tot=2)=>{if(k<=0)return;c.save();c.translate(x,y);c.scale(back(k),back(k));rr(-26,-r-52,52,44,10,'#c9d0da',8);ci(0,0,r+12,'#c9d0da',9);ci(0,0,r-8,'#fff',7);c.beginPath();c.moveTo(0,0);c.arc(0,0,r-22,-1.5708,-1.5708+Math.min(1,s/tot)*6.2832);c.closePath();c.fillStyle=col;c.globalAlpha=.35;c.fill();c.globalAlpha=1;for(let i=0;i<12;i++){c.save();c.rotate(i*.5236);c.fillStyle=INK;c.fillRect(-3,-r+18,6,16);c.restore()}c.save();c.rotate(Math.min(1,s/tot)*6.2832);c.beginPath();c.moveTo(0,14);c.lineTo(0,-r+40);c.lineWidth=10;c.lineCap='round';c.strokeStyle=INK;c.stroke();c.restore();ci(0,0,13,INK,0);T(s.toFixed(2).replace('.',',')+' s',0,r*.45,r*.36,col,{sw:0});c.restore();tag(n,x,y+r+62,44,k,col)};
const D=t=>{c.drawImage(E3.draw(t,{}),0,0);const K=E3.K,Z=E3.Z,[TU,TU2]=E3.TU;if(!window.ESTELA3D)window.ESTELA3D=[[K.s5+.6,K.s5+2.6]];
 const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.18,(b-t)/.12):0,Y=1620;
 gritazo(t,K.ant-.02,'¡TUUUT!',3,{x:470,y:1430,d:1.0,col:'#ffd21f'});tag('TODAVÍA EN ROJO',540,Y,70,v(K.ant+.95,K.se+.4),'#c4302b');
 if(Z=='S1'){const v1=K.s1+.25;crono(810,680,150,Math.max(0,Math.min(1.95,t-v1)),'PERSONA NORMAL',v(K.s1+.05,K.el-.1),'#1f6fa8')}
 if(Z=='C1'){gritazo(t,K.tr,'¡TUUUT!',3,{y:560,d:1.0,col:'#ffd21f'});crono(215,1400,140,.03,'ÉL',v(K.tr+.05,K.s2),'#c4302b')}
 tag('ESTUDIO CIENTÍFICO',540,Y,72,v(K.s2+.15,K.no-.1),INK,'#ffd21f');tag('EN EL VOLANTE: NO',540,Y,70,v(K.no+.1,K.la-.12),'#c4302b');tag('EN LA BOCINA: SIEMPRE',540,Y,66,v(K.la-.05,K.de-.1),'#2f8f4a');tag('DESDE LA CUADRA ANTERIOR',540,Y,60,v(K.de-.05,K.s3),'#e0561a');
 tag('ENTRENAMIENTO EN CASA',540,Y,66,v(K.s3+.2,K.lz-.1),INK,'#ffd21f');gritazo(t,K.to-.02,'¡TUUUT!',3,{y:600,d:.9,col:'#ffd21f'});
 tag('CAMPEÓN MUNDIAL',540,Y,78,v(K.s4+.1,K.me-.1),'#e0961a');tag('MEDALLA DE ORO',540,Y,78,v(K.me-.05,K.ca-.1),'#e0961a');tag('CATEGORÍA: DEDO SUELTO',540,Y,64,v(K.ca-.05,K.s5),'#7a3fc4');
 if(Z=='S5')rayasVel(t,.75*Math.min(1,(t-K.s5)/.4));tag('MISMO SEMÁFORO',540,Y,76,v(K.ll+.6,K.al-.05),'#c4302b');tag('GANÓ 0 SEGUNDOS',540,Y,76,v(K.al+1.0,K.s7),INK,'#ffd21f');
 tag('LEY DE TRÁNSITO, ART. 74',540,Y,62,v(K.s7+.2,K.pr-.05),INK,'#fff');tag('PROHIBIDO EN LA CIUDAD',540,Y,66,v(K.pr,K.sa-.05),'#c4302b');tag('SOLO PARA EVITAR UN ACCIDENTE',540,Y,56,v(K.sa,K.s8),'#2f8f4a');
 gritazo(t,TU,'¡TUT!',1,{x:330,y:600,d:.6,col:'#ffd21f'});gritazo(t,TU2,'¡TUUUUT!',3,{y:560,d:1.0,col:'#ff7a5c'})};
const SC=TL.scenes.map(()=>D);const KW={verde:'#7be08a',semaforo:'#ff7a5c',normal:'#8fd0f0',bocina:'#ffd21f',centesimas:'#ff7a5c',refrigerador:'#8fd0f0',luz:'#7be08a',toca:'#ffd21f',campeon:'#ffd21f',oro:'#ffd21f',rajado:'#ff7a5c',gloria:'#ffd21f',rojo:'#ff7a5c',prohibido:'#ff7a5c',accidente:'#7be08a',tocando:'#ffd21f'};const SIN_SUB=[];

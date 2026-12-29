window.SIN_CORTE=1;window.HABLA={N:'#ffffff',A:'#ffb84d',T:'#8fe3ff',M:'#ff9ad0'};
const D=t=>{c.drawImage(E3.draw(t,{}),0,0);const K=E3.K,Z=E3.Z,Y=1620;const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.18,(b-t)/.12):0;
 tag('QUEDAN 10 MINUTOS',540,Y,70,v(1.2,K.S[1]-.1),INK,'#ffd21f');gritazo(t,K.pa,'¡LA DEL 10!',2,{y:1500,d:1.3,col:'#ffd21f'});
 tag('LLAVE DEL 10: PERDIDA DESDE 1987',540,Y,48,v(K.nun,K.S[3]-.15),'#c4302b');
 gritazo(t,K.ru-.03,'¡CLONC!',1,{x:760,y:1330,d:.6});gritazo(t,K.ca-.03,'¡CLANG!',2,{x:600,y:560,d:.6,col:'#ffd21f'});gritazo(t,K.vo+.1,'¿?',0,{x:300,y:620,d:.8,col:'#8fe3ff'});
 tag('VAN 6 HORAS',540,Y,76,v(K.S[4]+.1,K.S[5]-.15),INK,'#ffd21f');
 tag('23:00',540,Y,110,v(K.S[6]+.2,K.mo-.2),INK,'#ff6a5a');gritazo(t,K.mo,'¡PUM!',1,{x:760,y:640,d:.6});tag('ERA EL MANTEL BUENO',540,Y,64,v(K.me+.5,K.S[8]-.15),'#b03878');
 if(Z=='8'&&t>K.so-.35){const n=Math.max(0,Math.min(14,Math.floor((t-K.so+.35)/.085)+1));tag('SOBRARON: '+n,540,Y,86,v(K.so-.3,K.S[9]-.12),INK,'#ffd21f')}
 if(Z=='C'){gritazo(t,K.S[10]+1.0,'ÑI ÑI ÑI ÑI',1,{y:600,d:1.1,col:'#ffffff'})}
 tag('EMPEZÓ HACE 9 HORAS',540,Y,68,v(K.S[12],K.mi-.2),INK,'#ffd21f');tag('VACÍO',540,Y,110,v(K.mi+.35,K.S[13]-.15),'#c4302b');
 if(Z=='A'&&t>K.d10){const k=Math.min(1,(t-K.d10)/.25);c.save();c.globalAlpha=.9*k;c.translate(540,1090);c.rotate(t*.5);for(let i=0;i<12;i++){c.rotate(.5236);c.beginPath();c.moveTo(-9,-(300+20*Math.sin(t*6+i)));c.lineTo(9,-(300+20*Math.sin(t*6+i)));c.lineTo(3,-(400+35*Math.sin(t*6+i)));c.lineTo(-3,-(400+35*Math.sin(t*6+i)));c.closePath();c.fillStyle='#ffd21f';c.fill()}c.restore()}
 const f=v(K.d10+.75,99);if(f>0){tag('MÁNDASELO A ESE AMIGO',540,1500,68,f,'#2f8f4a');tag('NO LE DIGAS NADA',540,1630,68,v(K.d10+1.3,99),INK,'#ffd21f')}};
const SC=TL.scenes.map(()=>D);const KW={diez:YEL};const SIN_SUB=[];

window.SIN_CORTE=1;window.HABLA={N:'#ffffff',I:'#ffb84d',T:'#8fe3ff'};
const brillo=(x,y,r,k)=>{if(k<=0)return;c.save();c.translate(x,y);c.scale(k,k);c.beginPath();for(let i=0;i<8;i++){const a=i*.7854,q=i%2?r*.22:r;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fillStyle='#fff';c.fill();c.lineWidth=6;c.strokeStyle=INK;c.stroke();c.restore()};
const gota=(x,y,r)=>{c.save();c.translate(x,y);c.beginPath();c.moveTo(0,-r*1.5);c.quadraticCurveTo(r,0,0,r);c.quadraticCurveTo(-r,0,0,-r*1.5);c.fillStyle='#8fd8ff';c.fill();c.lineWidth=6;c.strokeStyle=INK;c.stroke();c.restore()};
const D=t=>{c.drawImage(E3.draw(t,{}),0,0);const K=E3.K,Z=E3.Z,S=K.S,Y=1620;const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.18,(b-t)/.12):0;
 if(Z=='A2'){for(let i=0;i<5;i++){const u=(t*1.1+i*.23)%1;gota(430+i*62+(i%2?20:-10),700+u*330+(i%2)*40,15)}tag('PULSO: 180',540,Y,76,v(K.ll+.1,S[1]-.15),'#c4302b')}
 if(Z=='B'){[[250,1010],[820,900],[600,1120],[420,860]].forEach(([x,y],i)=>brillo(x,y,62,Math.max(0,Math.sin(((t*1.3+i*.31)%1)*3.14))));tag('LIMPIO POR PRIMERA VEZ',540,Y,64,v(S[1]+.2,K.in-.45),INK,'#ffd21f')}
 if(Z=='B2'){gritazo(t,K.in+.35,'SNIF',0,{x:300,y:760,d:.6});gritazo(t,K.ol-.05,'SNIF SNIF',2,{x:470,y:640,d:.9})}
 tag('TODO PRENDIDO',540,Y,76,v(K.to+.4,K.li-.2),INK,'#ffd21f');tag('POR SI ACASO',540,Y,76,v(K.li,S[4]-.12),INK,'#ffd21f');
 gritazo(t,S[5]+.1,'¡IIIIIIH!',1,{y:560,d:.9,col:'#ffd21f'});tag('EL ALMA, FRENANDO',540,Y,68,v(K.al+.3,S[6]-.15),INK,'#ffd21f');
 if(Z=='D'&&t>K.ca&&t<K.mu)T('. . .',560,900,120,'#fff',{sw:24});tag('3 AÑOS DESPUÉS',540,Y,74,v(K.mu,S[7]-.12),INK,'#ffd21f');
 gritazo(t,S[9]-.35,'¡PRRT!',1,{x:300,y:1500,d:.8,col:'#b6e36a'});tag('ESE GAS NO ERA',540,Y,76,v(K.pe+.5,S[10]-.12),'#5d8a2a');
 if(Z=='T'){[['LUCES',K.b1],['FRENOS',K.b2],['GASES',K.b3]].forEach(([n,a],i)=>tag(n+': BIEN',540,1420+i*125,64,v(a,S[11]-.12),'#2f8f4a'));if(t>K.llo)for(let i=0;i<6;i++){const u=(t*1.4+i*.17)%1,s=i%2?1:-1;gota(540+s*(85+u*110),800+u*330,17)}}
 if(Z=='R'&&t>S[11]+.62){const k=1;c.save();c.translate(545,1130);c.rotate(-.16);c.globalAlpha=.95;c.lineWidth=16;c.strokeStyle='#d8201a';c.strokeRect(-400,-95,800,190);c.font='900 118px Montserrat';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#d8201a';c.fillText('RECHAZADO',0,8);c.restore()}
 gritazo(t,S[11]+.2,'¡PAF!',0,{x:800,y:640,d:.6});
 if(Z=='V'){tag('LUZ DE PATENTE: QUEMADA',540,Y,60,v(S[13]+.9,S[14]-.12),'#c4302b')}
 tag('TAMAÑO REAL DE LA TRAGEDIA',540,Y,54,v(K.chi,K.chi+1.5),INK,'#ffd21f');const f=v(K.chi+1.6,99);if(f>0){tag('¿TU PATENTE TERMINA EN 9?',540,1500,58,f,INK,'#ffd21f');tag('TE TOCA EN ENERO',540,1625,72,v(K.chi+1.9,99),'#c4302b')}};
const SC=TL.scenes.map(()=>D);const KW={};const SIN_SUB=[];

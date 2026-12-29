window.SIN_CORTE=1;window.HABLA={N:'#ffffff',R:'#d3b8ff',T:'#8fe3ff',M:'#ffb84d'};
const notita=(x,y,s,a)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.beginPath();c.ellipse(-14,26,18,13,-.3,0,7);c.fillStyle='#ffd21f';c.lineWidth=7;c.strokeStyle=INK;c.stroke();c.fill();c.beginPath();c.moveTo(2,24);c.lineTo(2,-34);c.lineTo(26,-20);c.lineWidth=15;c.strokeStyle=INK;c.stroke();c.lineWidth=7;c.strokeStyle='#ffd21f';c.stroke();c.restore()};
const D=t=>{c.drawImage(E3.draw(t,{}),0,0);const K=E3.K,Z=E3.Z,z=E3.z,S=K.S,Y=1620;const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.18,(b-t)/.12):0;
 if(z==1)K.n.forEach((a,i)=>gritazo(t,a,'¡ÑIIC!',i,{x:[290,830,300][i],y:[700,1210,1240][i],d:.6,col:['#ffd21f','#d3b8ff','#ff9a1f'][i]}));
 tag('SEMANA 3',540,Y,84,v(S[2]+.1,S[3]-.15),'#c4302b');tag('RADIO: APAGADA',540,Y,72,v(K.ra,K.v-.35),INK,'#ffd21f');tag('VIDRIO: ABAJO',540,Y,72,v(K.v,K.co-.6),INK,'#ffd21f');tag('SOSPECHOSO: DESCARTADO',540,Y,60,v(K.co+.5,S[4]-.12),INK,'#ffd21f');
 if(z==5)gritazo(t,S[5],'¡AY!',0,{x:780,y:760,d:.7,col:'#ffd21f'});
 if(z==6&&t>K.ca-.3)for(let i=0;i<3;i++){const u=(t*.55+i/3)%1;c.globalAlpha=Math.sin(u*3.14);notita(700+i*60+40*Math.sin(u*6+i),900-u*330,1.2,.2*Math.sin(t*4+i));c.globalAlpha=1}
 tag('YO NO FUI',540,Y,84,v(K.ca,S[7]-.12),INK,'#d3b8ff');
 if(z==10&&Z=='I')[at(10,'niiic'),at(10,'niiic',1),at(10,'niiic',2)].forEach((a,i)=>gritazo(t,a,'¡ÑIIIC!',i+1,{x:[300,780,540][i],y:[600,640,1450][i],d:.7,col:'#8fe3ff'}));
 tag('FRENTE A TODOS',540,Y,76,v(K.fr+.2,S[10]-.12),INK,'#ffd21f');if(Z=='W2')T('. . .',540,1800,130,'#fff',{sw:24});tag('DIAGNÓSTICO: EL DUEÑO',540,Y,62,v(K.us+.3,S[12]-.15),'#c4302b');
 if(z==14&&Z=='S')K.f.forEach((a,i)=>gritazo(t,a,i==2?'¡ÑIIIIIC!':'¡ÑIIC!',i,{x:[290,800,540][i],y:[700,640,1480][i],d:i==2?1.2:.6,col:['#ffd21f','#ff9a1f','#d3b8ff'][i]}));
 const f=v(K.fin+.25,99);if(f>0){tag('MÁNDASELO AL QUE',540,1480,66,f,INK,'#ffd21f');tag('ANDA CON UN RUIDITO',540,1610,66,v(K.fin+.5,99),'#7a48e0')}};
const SC=TL.scenes.map(()=>D);const KW={};const SIN_SUB=[];

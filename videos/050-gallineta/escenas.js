window.SIN_CORTE=1;
const D=t=>{c.drawImage(E3.draw(t,{}),0,0);const K=E3.K,Z=E3.Z,S=K.S;const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.16,(b-t)/.1):0;
 if(Z=='B')K.h.forEach((h,i)=>gritazo(t,h,['¡PLOP!','¡FSSSH!','¡PLOP!'][i],i%2,{x:[700,360,730][i],y:[1480,1540,1400][i],d:.5,col:'#8fe3ff'}));
 if(Z=='C'){const k=v(K.qu,99);if(k>0)tag('CUERPO: BAILANDO · CABEZA: QUIETA',540,1600,42,k,INK,'#ffd21f')}
 if(Z=='D'&&t>S[4]-.3){c.fillStyle=`rgba(255,255,255,${Math.min(1,(t-S[4]+.3)/.24)})`;c.fillRect(0,0,1080,1920)}
 const f=t-S[4]+.06;if(f>=0&&f<.3){c.fillStyle=`rgba(255,255,255,${1-f/.3})`;c.fillRect(0,0,1080,1920)}
 if(Z=='E1')gritazo(t,K.gt+.02,'¡GALLINETA!',1,{y:300,d:1.42,col:'#ffd21f'});
 if(Z=='E2'){gritazo(t,K.b[0]+.1,'¡TUN TUN TUN!',2,{y:1540,d:1.3,col:'#ff9a3d'});const k=v(K.b[0]+.35,K.b[1]);tag('BEBIDA DERRAMADA: 0',540,560,52,k,'#2b8f45')}
 if(Z=='E3')gritazo(t,K.b[1]+.12,'¡COCOROCÓÓÓ!',2,{y:1560,d:1.15,col:'#ffd21f'});
 if(Z=='E4'){gritazo(t,K.b[2]+.95,'¿...?',0,{x:360,y:760,d:.4,col:'#ffffff'});gritazo(t,K.b[2]+1.36,'¡PLOP!',2,{x:640,y:760,d:.6,col:'#8fe3ff'})}
 if(Z=='F'){gritazo(t,K.ce,'¡CRAC!',1,{x:300,y:1480,d:.6,col:'#ff9a3d'});gritazo(t,K.en,'¡CATAPLÁN!',2,{y:1520,d:.85,col:'#ff9a3d'});const k=v(K.en+.95,99);if(k>0){tag('MÁNDASELO AL DE LOS',540,1530,60,k,INK,'#ffffff');tag('AMORTIGUADORES MUERTOS',540,1625,56,k,'#e8372c','#ffffff')}}};
const SC=TL.scenes.map(()=>D);const KW={huevos:'#ffe28a',gas:'#8fe3ff',volando:'#8fe3ff',quieta:'#ffd21f',ruedas:'#ffd21f',motor:'#8fb8ff',cero:'#ff7a6a',entero:'#7be39a'};const SIN_SUB=[[4,norm(TL.words.find(q=>q.s==4).w)]];

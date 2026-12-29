window.SIN_CORTE=1;window.HABLA={N:'#ffffff',R:'#ff9a8f',A:'#8fc4ff'};
const D=t=>{c.drawImage(E3.draw(t,{}),0,0);const K=E3.K,Z=E3.Z,z=E3.z,S=K.S,Y=1620;const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.18,(b-t)/.12):0;
 tag('ROJO: POR DENTRO',540,Y,72,v(K.ro,K.az-.1),'#c4302b');tag('AZUL: POR FUERA',540,Y,72,v(K.az,K.qu-.3),'#1f5fc4');tag('ROJO QUIERE SALIR',540,Y,72,v(K.qu-.1,K.pu-.05),'#c4302b');gritazo(t,K.pu,'¡PUM!',2,{y:640,d:.8,col:'#ffd21f'});
 if(Z=='E'){const k=v(S[4]+.2,S[5]-.1);if(k>0){c.save();c.globalAlpha=k;rr(80,1400,440,230,40,'#e8372c',10);T('ROJO',300,1520,104,'#fff');rr(560,1400,440,230,40,'#2f7ae5',10);T('AZUL',780,1520,104,'#fff');c.restore();tag('COMENTA AHORA',540,1720,64,k,INK,'#ffd21f')}const q=S[5]-t;if(q<1.5&&q>.1){const n=Math.ceil(q/.5);ci(540,760,130,'#ffffff',12);T(''+n,540,765,170,INK,{sw:0})}}
 tag('LA EMBARRÓ EL ROJO',540,Y,72,v(S[5]+.1,K.sa-.3),'#c4302b');tag('SE SALE POR LA DERECHA',540,Y,64,v(K.sa,K.ca-.3),'#2f8f4a');tag('CAMBIARSE ANTES, Y MIRANDO',540,Y,56,v(K.ca-.2,S[6]-.12),'#2f8f4a');
 tag('EL QUE ENTRA, ESPERA',540,Y,72,v(K.en,K.le-.7),INK,'#ffd21f');tag('AUNQUE NO HAYA LETRERO',540,Y,62,v(K.le-.6,S[7]-.12),INK,'#ffd21f');
 const f=v(S[7]+2.7,99);if(f>0)tag('MÁNDASELO AL QUE REZA',540,Y,66,f,INK,'#ffd21f')};
const SC=TL.scenes.map(()=>D);const KW={rojo:'#ff6a5a',azul:'#6ab0ff'};const SIN_SUB=[];

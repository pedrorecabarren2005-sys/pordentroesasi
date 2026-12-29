window.SIN_CORTE=1;TL.scenes[3].b=at(3,'mas')+.6;TL.scenes[4].b=at(4,'mas')+.7;TL.scenes[5].b=at(5,'tostacohete')+1.5;TL.scenes[6].b=at(6,'palta')+.6;const kk={};const D=t=>{c.drawImage(E3.draw(t,{}),0,0);const K=E3.K;if(!window.ESTELA3D)window.ESTELA3D=[[0,.3],[K.ti-.12,K.ti+.12],[K.a-.03,K.a+.16],[K.b-.03,K.b+.34],[K.c-.03,K.c+.35]];
 const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.18,(b-t)/.12):0;
 tag('ELECTROIMÁN',540,1600,62,v(K.im,K.ap),'#e8862c');tag('SIN CORRIENTE',540,1600,62,v(K.ap+.1,K.ti-.35),'#6b6d76');tag('RESORTE',540,470,62,v(at(1,'resorte'),K.ti-.1),'#2f8f4a');
 if(t>K.pe+1&&t<K.a-.5)medidor(t,'RESORTE',[[0,20],[at(2,'poquito'),20],[at(2,'mas'),45]],{x:880,y:1560,r:98});
 gritazo(t,K.ti,'¡TING!',0,{y:1720});gritazo(t,K.a,'¡TOC!',1,{y:1720,d:.9});gritazo(t,K.b,'¡PUM!',2,{y:1720,d:.5});gritazo(t,K.b+.95,'¡¿QUÉ?!',1,{x:640,y:1420,d:.8});
 if(t>K.c+.12&&t<E3.L1)rayasVel(t,1);gritazo(t,E3.L1,'¡PLAF!',3,{y:1520,d:.9});gritazo(t,E3.PL,'¡PLOP!',2,{x:640,y:1720,d:1.0})};
const SC=TL.scenes.map(()=>D);const KW={iman:'#ffb21e',resorte:'#7be08a',mas:'#ffd21f',maaas:'#ff9a1f',tostacohete:'#ff5a3a',palta:'#b9ee2c'};const SIN_SUB=[[1,'ting']];

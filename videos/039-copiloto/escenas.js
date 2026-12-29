window.SIN_CORTE=1;
const D=t=>{c.drawImage(E3.draw(t,{}),0,0);const K=E3.K,Z=E3.Z;const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.18,(b-t)/.12):0;
 rr(70,250,940,210,34,'#ffffff',9);T('Tu copiloto cuando frenas',540,315,62,INK,{sw:0});T('un poquito tarde',540,395,70,'#e8372c',{sw:0});
 gritazo(t,K.agarra,'¡AAAH!',2,{y:600,d:.45,col:'#ffd21f'});gritazo(t,K.pie,'¡PUM!',0,{x:760,y:760,d:.4});gritazo(t,K.pum,'¡PUM!',1,{x:760,y:760,d:.4,col:'#ffd21f'});gritazo(t,K.dobla,'¡PUUUM!',2,{x:680,y:760,d:.45,col:'#ff9a1f'});gritazo(t,K.hoyo,'¡CRAAAC!',3,{y:720,d:.9,col:'#ff5a4d'});tag('FRENO DEL COPILOTO: ACTIVADO',540,1600,56,v(K.hoyo+.5,K.paro-.1),'#2f8f4a');
 if(Z=='M'){globo('De nada.',330,640,v(K.listo,99),385,800,76)}};
const SC=[D];const KW={};const SIN_SUB=TL.words.map(q=>[0,q.w]);

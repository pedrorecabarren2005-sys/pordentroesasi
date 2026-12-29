window.SIN_CORTE=1;
const D=t=>{c.drawImage(E3.draw(t,{}),0,0);const K=E3.K,Z=E3.Z;const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.18,(b-t)/.12):0;
 rr(70,250,940,210,34,'#ffffff',9);T('Cuando le echas',540,315,62,INK,{sw:0});T('diez lucas de bencina',540,395,70,'#e8372c',{sw:0});
 gritazo(t,K.para,'¡CLAC!',1,{x:690,y:1330,d:.42});if(Z=='R'){globo('¿Eso es todo?',560,1560,v(K.habla,K.cae),540,1300,74);if(t>K.duerme+.2)for(let i=0;i<3;i++){const u=(t*.6+i/3)%1;c.globalAlpha=Math.sin(u*3.14);T('Z',640+u*150,900-u*260,60+u*50,'#fff');c.globalAlpha=1}}
 tag('ALCANZA PARA SALIR',540,1500,72,v(K.parte,99),INK,'#ffd21f');tag('DE LA BENCINERA',540,1630,72,v(K.parte+.25,99),INK,'#ffd21f')};
const SC=[D];const KW={};const SIN_SUB=TL.words.map(q=>[0,q.w]);

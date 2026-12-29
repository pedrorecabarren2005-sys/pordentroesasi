window.SIN_CORTE=1;
const K3={prende:at(0,'Prendes'),otro:at(0,'otro'),enc:at(1,'encierras'),carcasa:at(1,'carcasa,'),aceite:at(1,'llenas'),final:at(1,'Ese')};
const D=t=>c.drawImage(E3.draw(t,K3),0,0);
const SC=[t=>{D(t);tag('MOTOR',250,1500,50,pr(t,at(0,'uno,'),.3),RED);tag('GIRA SOLO',800,1500,50,pr(t,at(0,'gira'),.3),'#1f6fa8')},
t=>{D(t);const f=pr(t,K3.final,.35);tag('ACEITE',W/2,1560,56,pr(t,K3.aceite,.3)*(1-pr(t,K3.final-.15,.12)),YEL,INK);tag('CONVERTIDOR DE PAR',W/2,1560,66,f,RED)}];
const KW={ventiladores:YEL,solo:'#5fd0ff',caja:YEL,automatica:YEL,poquito:YEL,carcasa:YEL,aceite:YEL,convertidor:YEL,par:YEL};const SIN_SUB=[];

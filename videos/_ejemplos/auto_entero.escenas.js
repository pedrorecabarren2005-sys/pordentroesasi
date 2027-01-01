window.SIN_CORTE=1;const KW={},SIN_SUB=[];
// etiqueta que sigue a la pieza: nombre, punto, desde, hasta, [x,y] de la etiqueta
const et=(t,s,n,a,b,x,y,col=INK,fg='#fff')=>{const k=pr(t,a,.18)*(1-pr(t,b-.15,.15));if(k<=0)return;const[q,z]=E3.A.enPantalla(n);leader(q,z,x,y,k);tag(s,x,y,60,k,col,fg)};
const SC=[t=>{c.drawImage(E3.draw(t),0,0);tag('ANTES',540,330,92,1-pr(t,2.1,.15),INK);tag('AHORA',540,330,92,pr(t,2.3,.2)*(1-pr(t,11.6,.2)),YEL,INK);
 et(t,'MOTOR','motor',5.1,6.1,620,1330,'#3f6fb5');et(t,'RADIADOR','frio',6.2,6.85,540,1480,BLU);et(t,'CAJA DE CAMBIOS','caja',7.9,8.9,540,1480,YEL,INK);et(t,'ESCAPE','escape',9.9,10.7,760,560,'#c9762f');et(t,'ESTANQUE','combustible',10.8,11.6,330,1480,'#ff8a1f',INK)}];

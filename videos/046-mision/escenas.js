window.SIN_CORTE=1;
const cora=(x,y,s,lleno)=>{c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,14);c.bezierCurveTo(-34,-12,-16,-34,0,-16);c.bezierCurveTo(16,-34,34,-12,0,14);c.closePath();c.fillStyle=lleno?'#ff4d5e':'#5b6484';c.fill();c.lineWidth=7;c.strokeStyle=INK;c.stroke();c.restore()};
const D=t=>{const K0={};for(const q of TL.words)K0[q.w]=q.t;const im=E3.draw(t,{});const K=E3.K,Z=E3.Z,i=E3.i;c.drawImage(im,0,0);const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.16,(b-t)/.12):0;
 rr(70,215,940,150,30,'#1f3fae',10);T('MISIÓN: EL DADO DEL 10',540,293,62,'#ffd21f',{sw:0});const vi=3-(t>K.uno+.75)-(t>K.dos+.75)-(t>K.tres+.75);for(let j=0;j<3;j++)cora(150+j*74,425,1.05,j<vi);T((h=>h+(h==1?' HORA':' HORAS'))(Math.max(0,Math.floor(t/1.3))),880,425,52,'#ffffff');
 const N=['UNO DEL 11','OTRO DEL 11','UN CALCETÍN'],Q=[K.uno,K.dos,K.tres],F=[K.busca2,K.busca3,K.rinde];if(Z=='S'){const k=v(Q[i]-.02,F[i]-.12);if(k>0){T('¡OBTIENES...!',540,1330,82,'#ffffff',{sw:20});const k2=Math.min(1,Math.max(0,(t-Q[i]-.32)/.16));if(k2>0)tag(N[i],540,1470,96,k2*k,INK,'#ffd21f')}}
 tag('GAME OVER',540,1450,110,v(K.rinde+.1,K.gira-.05),'#c4302b');
 if(t>K.estaba){tag('EN LA OREJA',540,1420,92,v(K.estaba,99),'#2f8f4a');tag('TODO EL VIDEO',540,1570,80,v(K.estaba+.55,99),INK,'#ffd21f')}
 tag('MÁNDASELO AL QUE SIEMPRE LO PIERDE',540,1715,46,v(K.fin,99),INK,'#fff')};
const SC=[D];const KW={};const SIN_SUB=TL.words.map(q=>[0,q.w]);

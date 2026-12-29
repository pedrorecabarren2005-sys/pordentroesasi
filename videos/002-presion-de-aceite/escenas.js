const AC='#f0a01e',AC2='#ffd27a',AC3='#b86a0c';
// símbolo de aceitera (testigo de presión)
function aceitera(x,y,s,col,glow=0){c.save();c.translate(x,y);c.scale(s,s);if(glow>0){const g=c.createRadialGradient(0,0,10,0,0,230);g.addColorStop(0,`rgba(255,50,35,${.6*glow})`);g.addColorStop(1,'rgba(255,50,35,0)');c.fillStyle=g;c.fillRect(-240,-240,480,480)}
 P([[-70,-22],[36,-22],[72,-4],[136,-44],[146,-28],[62,48],[-70,48]]);c.fillStyle=col;c.fill();c.lineWidth=10;c.lineJoin='round';c.strokeStyle=col;c.stroke();
 c.beginPath();c.moveTo(-18,-24);c.lineTo(-18,-50);c.moveTo(-46,-52);c.lineTo(12,-52);c.lineWidth=13;c.lineCap='round';c.stroke();
 P([[-74,-10],[-122,-34],[-128,14],[-74,30]],false);c.lineWidth=12;c.stroke();
 P([[146,-6],[128,24,146,36],[164,24,146,-6]]);c.fill();c.restore()}
function manom(x,y,r,v,o={}){c.save();c.translate(x,y);c.scale(r/200,r/200);ci(0,0,200,grad(-180,-180,180,180,'#f4f7fb','#7d8798'),11);ci(0,0,168,'#fdfaf0',7);const A=q=>2.36+4.56*q;
 c.beginPath();c.arc(0,0,138,A(0),A(.25));c.strokeStyle=RED;c.lineWidth=24;c.stroke();c.beginPath();c.arc(0,0,138,A(.35),A(.85));c.strokeStyle='#3fae5a';c.stroke();
 for(let i=0;i<=8;i++){const a=A(i/8);c.beginPath();c.moveTo(Math.cos(a)*118,Math.sin(a)*118);c.lineTo(Math.cos(a)*154,Math.sin(a)*154);fs(null,7)}
 const a=A(v);P([[Math.cos(a)*128,Math.sin(a)*128],[Math.cos(a+1.57)*11,Math.sin(a+1.57)*11],[Math.cos(a+3.14)*34,Math.sin(a+3.14)*34],[Math.cos(a-1.57)*11,Math.sin(a-1.57)*11]]);fs(INK,4);ci(0,0,18,INK,0);aceitera(0,92,.34,INK);c.restore()}
// motor en corte. q: presión 0..1, giro an
function motorD(t,an,ll,q=1,hot=0){
 rr(170,560,740,120,26,grad(0,560,0,680,'#8d97a8','#5c6475'),8);rr(200,520,680,64,18,pal.g1,7);
 rr(150,670,780,560,22,grad(0,670,0,1230,'#a2abbb','#666e80'),9);
 P([[190,1220],[890,1220],[850,1450],[820,1480,780,1480],[300,1480],[260,1480,230,1450]]);fs(grad(0,1220,0,1480,'#767f91','#474d5b'),9);
 // cárter con aceite
 c.save();P([[222,1240],[858,1240],[826,1430],[806,1456,770,1456],[310,1456],[274,1456,254,1430]]);fs('#231d2c',5);c.clip();const ny=1360;c.fillStyle=grad(0,ny,0,1460,AC2,AC,AC3);c.beginPath();c.moveTo(200,1500);for(let x=200;x<=880;x+=16)c.lineTo(x,ny+Math.sin(x/46+t*4)*6);c.lineTo(880,1500);c.fill();c.restore();
 // galería
 const gal=[[640,1300],[640,1180]];
 for(let i=0;i<4;i++){const x=258+i*188,ph=an+[0,Math.PI,Math.PI,0][i],y=852+Math.sin(ph)*48;
  rr(x-68,694,136,270,8,'#2b2533',6);const f=clamp(Math.sin(ph-1.1)*-1.4)*((Math.floor((ph+2.7)/6.2832)+[0,0,1,1][i])%2?1:0);if(f>0){c.fillStyle=`rgba(255,150,40,${f})`;c.fillRect(x-64,698,128,y-740)}
  c.beginPath();c.moveTo(x,y+10);c.lineTo(x+Math.cos(ph)*40,1108+Math.sin(ph)*44);fs(null,38);fs(null,24,pal.st2);
  rr(x-62,y-44,124,92,9,grad(x-62,0,x+62,0,'#8b95a5','#f4f7fb','#8b95a5'),6);for(const d of[-30,-14])rr(x-60,y+d,120,6,2,INK,0);
  ci(x,1108,62,'#59606f',6);ci(x+Math.cos(ph)*36,1108+Math.sin(ph)*36,22,hot?`rgb(255,${190-hot*110|0},${120-hot*80|0})`:pal.st,6);ci(x,1108,17,pal.g2,4)}
 rr(120,1094,60,28,4,pal.st,6);rr(900,1094,60,28,4,pal.st,6);
}
const SC=[
// 0 testigo
t=>{c.fillStyle=grad(0,0,0,H,'#141226','#241a3a','#0d0b18');c.fillRect(0,0,W,H);const L=at(0,'luz'),on=t>L-.1,bl=on?(Math.sin((t-L)*9)>-.35?1:.25):0,q=lerp(.62,.05,ez(pr(t,L-.3,1.3)));
 // ventana y tablero
 c.save();P([[-40,430],[540,340,1120,430],[1120,760],[-40,760]]);c.clip();c.drawImage(BG.tarde,-150+t*-14,-95,1440,1500*.875);c.restore();P([[-40,430],[540,340,1120,430]],false);fs(null,22,'#0b0912');
 P([[-60,820],[120,690,540,690],[960,690,1140,820],[1140,2000],[-60,2000]]);fs(grad(0,690,0,1500,'#3a3548','#1d1a28'),10);
 rr(70,800,940,560,150,'#0e0c16',10);
 for(const[x,v,n]of[[300,.42+Math.sin(t*6)*.008,'rpm'],[780,.38,'km/h']]){ci(x,1080,205,'#191627',9,'#6d7690');for(let i=0;i<=10;i++){const a=2.36+4.56*i/10;c.beginPath();c.moveTo(x+Math.cos(a)*160,1080+Math.sin(a)*160);c.lineTo(x+Math.cos(a)*186,1080+Math.sin(a)*186);fs(null,7,i>8&&n=='rpm'?RED:'#e8ecf5')}const a=2.36+4.56*v;c.beginPath();c.moveTo(x,1080);c.lineTo(x+Math.cos(a)*150,1080+Math.sin(a)*150);fs(null,12,'#ff6a3d');ci(x,1080,24,pal.g1,5);T(n,x,1190,40,'#aeb7cc',{sw:0})}
 const z=1+.45*back(pr(t,L-.1,.35));c.save();c.translate(540,on?1075:1090);c.scale(z,z);rr(-112,-86,224,172,28,on?'#2a0c10':'#1a1724',7,on&&bl>.5?RED:'#4a4560');aceitera(-6,0,.62,on?`rgba(255,${bl>.5?70:40},${bl>.5?52:36},${.35+.65*bl})`:'#3c3850',bl);c.restore();
 // volante
 c.beginPath();c.arc(540,1960,560,3.5,5.92);fs(null,92);fs(null,68,'#2c2838');
 const k=pr(t,at(0,'poco'),.3);if(k>0)tag('¡PELIGRO!',W/2,1490,72,k,RED);
 const m=pr(t,at(0,'adentro'),.25);if(m>0&&t>at(0,'adentro'))tag('MIRA POR DENTRO',W/2,560,54,m,INK)},
// 1 circuito
t=>{c.drawImage(BG.azul,0,0);const b=at(1,'bomba'),e=at(1,'empuja'),u=ez(pr(t,e-.1,1)),r=ez(pr(t,e+.7,1.2));motorD(t,t*7,1);
 // bomba y tubos
 const go=(p,k,w=26)=>{if(k<=0)return;let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);const d=()=>{P(p,false);c.lineCap='round';c.lineDashOffset=0;c.setLineDash([L*k+1,9999])};d();c.lineWidth=w+12;c.strokeStyle=INK;c.stroke();d();c.lineWidth=w;c.strokeStyle=AC;c.stroke();c.setLineDash([]);if(k>=1){P(p,false);c.setLineDash([20,34]);c.lineDashOffset=-t*190;c.lineWidth=w*.3;c.strokeStyle='#fff3d0';c.stroke();c.setLineDash([])}};
 go([[448,1420],[448,1330]],pr(t,b,.3));go([[520,1300],[620,1300],[620,1218],[196,1218],[196,1030]],u);go([[196,1218],[884,1218]],u);
 for(let i=0;i<4;i++){const x=258+i*188;go([[x,1218],[x,1150]],r,20)}go([[196,1040],[176,1040],[176,610],[880,610]],r,22);
 for(let i=0;i<8;i++)if(r>.9){const x=250+i*84,y=(t*160+i*47)%90;ci(x,628+y*.6,7,AC2,3)}
 rr(400,1384,96,40,8,pal.g1,6);const pk=1+.07*Math.sin(clamp(pr(t,b,.4))*3.14);c.save();c.translate(455,1296);c.scale(pk,pk);rr(-78,-58,156,116,20,grad(0,-58,0,58,'#7fd08a','#2f7d45'),7);for(const s of[-1,1]){c.save();c.translate(s*30,0);c.rotate(s*t*5);for(let i=0;i<8;i++){c.rotate(.785);rr(-6,-37,12,16,3,'#eef2f7',3)}ci(0,0,27,'#eef2f7',5);ci(0,0,8,INK,0);c.restore()}c.restore();
 tag('BOMBA DE ACEITE',330,1560,44,pr(t,b,.3),'#2b7d46');leader(440,1350,360,1520,pr(t,b,.3));const k=pr(t,at(1,'cárter'),.3);leader(700,1410,760,1520,k);tag('CÁRTER',780,1560,44,k,AC3)},
// 2 cigüeñal flotando
t=>{muñon(t,{q:1,lab:1})},
// 3 cabello
t=>{c.drawImage(BG.mor,0,0);const k=at(3,'cabello,'),to=at(3,'toneladas'),z=ez(pr(t,TL.scenes[3].a,.8));
 // eje arriba, metal abajo, película
 const pu=t>to-.1?1+.5*Math.exp(-((t-to)%.7)*6):1;const yy=1130+(t>to-.1?6*Math.sin(t*30)*Math.exp(-((t-to)%.7)*8):0);
 P([[-20,560],[1100,560],[1100,yy-20],[540,yy+34,-20,yy-20]]);fs(grad(0,560,0,1130,'#dfe5ee','#98a2b3','#c9d0da'),10);for(let i=0;i<9;i++){c.beginPath();const x=((i*150+t*170)%1350)-130;c.moveTo(x,600);c.lineTo(x+50,yy-60);fs(null,5,'rgba(60,70,90,.18)')}
 P([[-20,yy+14],[540,yy+66,1100,yy+14],[1100,1560],[-20,1560]]);fs(grad(0,1150,0,1560,'#d08a54','#8a4f2c'),10);
 c.save();P([[-20,yy-20],[540,yy+34,1100,yy-20],[1100,yy+14],[540,yy+66,-20,yy+14]]);fs(AC,0);c.clip();for(let i=0;i<22;i++)ci(((i*61+t*330)%1240)-80,yy+22+Math.sin(i)*12,6,'#fff0c4',0);c.restore();
 tag('EJE',180,680,46,z*(1-pr(t,to-.25,.15)));tag('METAL DE APOYO',300,1430,46,z,'#7a4322');tag('PELÍCULA DE ACEITE',W/2,yy+140,46,z*(t<k-.2?1:1-pr(t,k-.2,.2)),AC3);
 // cabello en corte
 const h=out(pr(t,k-.15,.5));if(h>0&&t<to+.1){c.save();c.globalAlpha=1-pr(t,to-.15,.2);c.translate(750,lerp(200,860,h));ci(0,0,215,grad(-150,-150,150,150,'#7a5136','#3d2618'),10);ci(0,0,165,'#8f6244',0);ci(0,0,70,'#5b3a26',0);for(let i=0;i<26;i++)ci(Math.cos(i*2.4)*(80+i*2.7),Math.sin(i*2.4)*(80+i*2.7),6,'#6a4530',0);T('UN',0,-34,54,'#fff');T('CABELLO',0,28,54,'#fff');c.restore();leader(420,yy+22,300,930,h);tag('PELÍCULA',270,900,48,h,AC3)}
 const q=pr(t,to-.1,.25);if(q>0){for(let i=0;i<4;i++)arrow(200+i*225,690,Math.PI/2,lerp(0,250,back(q))*pu/1.1,54,RED,q);tag('¡TONELADAS DE FUERZA!',W/2,1560,60,q,RED)}},
// 4 se rompe
t=>{muñon(t,{q:1-ez(pr(t,at(4,'baja')-.1,at(4,'rompe')-at(4,'baja')+.2)),man:1,spark:pr(t,at(4,'contra')-.25,.2)})},
// 5 calor y golpeteo
t=>{muñon(t,{q:0,spark:1-pr(t,at(5,'derrite'),.6)*.5,hot:ez(pr(t,at(5,'calienta')-.3,1.6)),melt:ez(pr(t,at(5,'derrite')-.2,1.6)),clac:1})},
// 6 se funde
t=>{const F=at(6,'funde'),g=at(6,'agarra'),st=ez(pr(t,g-.4,F-g+.4)),a0=TL.scenes[6].a;c.drawImage(BG.roj,0,0);const an=(t-a0)*9*(1-st*.5)-(st*st)*2,sh=t>g?Math.sin(t*55)*7*(1-pr(t,F,.25)):0;
 c.save();c.translate(sh,0);motorD(t,t<F?an+3:(F-a0)*4.5+1,1,0,ez(pr(t,a0,1.5)));
 const h=ez(pr(t,a0,2));c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x=258+i*188,G=c.createRadialGradient(x,1108,5,x,1108,150);G.addColorStop(0,`rgba(255,110,30,${.75*h})`);G.addColorStop(1,'rgba(255,60,20,0)');c.fillStyle=G;c.fillRect(x-150,958,300,300)}c.globalCompositeOperation='source-over';c.restore();
 for(let i=0;i<26;i++){const u=(rnd(i)+t*.45)%1,k=pr(t,g,.8);if(k>0){c.globalAlpha=k*(1-u)*.75;ci(300+rnd(i+9)*480+Math.sin(t+i)*30,540-u*330,30+u*85,['#4a4654','#6a6574','#37333f'][i%3],0)}}c.globalAlpha=1;
 const k=pr(t,F-.05,.25);if(k>0){c.save();c.translate(W/2,1010);c.rotate(-.09);const e=lerp(2.2,1,out(k));c.scale(e,e);rr(-470,-92,940,184,26,RED,12,'#fff');T('MOTOR FUNDIDO',0,6,90,'#fff',{sw:0});c.restore()}},
// 7 causas
t=>{c.drawImage(BG.azul,0,0);T('¿POR QUÉ BAJA?',W/2,540,84,YEL);const N=['poco','diluido','filtro','bomba'],X=[285,795,285,795],Y=[830,830,1290,1290],Q=['POCO ACEITE','CON PETRÓLEO','FILTRO TAPADO','BOMBA GASTADA'];
 N.forEach((n,i)=>{const k=pr(t,at(7,n)-.05,.3);if(k<=0)return;c.save();c.translate(X[i],Y[i]);const e=back(k);c.scale(e,e);rr(-232,-205,464,410,34,grad(0,-205,0,205,'#f7f3e6','#ddd4bd'),9);c.save();c.translate(0,-38);
  if(i==0){rr(-13,-130,26,225,8,'#cfd6e0',6);c.beginPath();c.arc(0,-138,26,0,7);fs(null,20);fs(null,9,YEL);for(const y of[-10,46]){c.beginPath();c.moveTo(-13,y);c.lineTo(13,y);fs(null,6)}T('MÁX',72,-10,34,INK,{sw:0});T('MÍN',72,46,34,RED,{sw:0});rr(-10,70,20,24,4,AC,0)}
  if(i==1){P([[0,-125],[86,0,86,38],[80,108,0,108],[-80,108,-86,38],[-86,0,0,-125]]);fs(grad(0,-120,0,110,AC2,AC,AC3),8);c.save();c.clip();for(let j=0;j<9;j++)ci(-60+rnd(j)*120+Math.sin(t*2+j)*8,-10+rnd(j+5)*100,8+rnd(j)*12,'rgba(90,200,120,.8)',0);c.restore()}
  if(i==2){rr(-78,-110,156,210,26,grad(-78,0,78,0,'#3f78c4','#6fa5e8','#2f5c9c'),8);rr(-52,-134,104,30,6,pal.g2,6);for(let j=0;j<5;j++){c.beginPath();c.moveTo(-52+j*26,-74);c.lineTo(-52+j*26,66);fs(null,8,'rgba(255,255,255,.4)')}for(let j=0;j<16;j++)ci(-54+rnd(j)*108,-66+rnd(j+3)*130,9+rnd(j)*13,['#4a3524','#2f2219'][j%2],3)}
  if(i==3){rr(-120,-84,240,168,34,grad(0,-84,0,84,'#7fd08a','#2f7d45'),8);for(const s of[-1,1]){c.save();c.translate(s*46,0);c.rotate(s*t*2.4);for(let j=0;j<8;j++){c.rotate(.785);if(s<0||j%3)rr(-8,-56+(j%2)*7,16,24,4,'#e2e7ee',4)}ci(0,0,40,'#e2e7ee',6);ci(0,0,12,INK,0);c.restore()}P([[-30,-84],[-10,-40],[-34,-10],[-8,40]],false);fs(null,7)}
  c.restore();T(Q[i],0,150,40,INK,{sw:0});c.restore()})},
// 8 detente
t=>{const a=TL.scenes[8].a,s=ez(pr(t,a-.2,at(8,'detente')-a+.9)),ap=at(8,'apaga'),off=t>ap,P0=at(8,'¿Te');
 mundo(BG.tarde,lerp(-420,60,s),-250,1.02,()=>{const x=lerp(-560,40,s),r=x/46;c.fillStyle='rgba(30,10,20,.4)';c.beginPath();c.ellipse(x,4,330,17,0,0,7);c.fill();c.save();c.translate(x,off?0:Math.sin(t*38)*1.8);
  // camioneta
  P([[-330,-90],[-330,-190],[-60,-190],[-30,-300],[-14,-326,16,-326],[120,-326],[146,-326,160,-304],[204,-206],[310,-186],[336,-180,338,-150],[338,-90]]);fs(grad(0,-326,0,-80,'#4fb0c9','#2b7e98','#1b566b'),8);
  P([[-34,-204],[-6,-292],[52,-292],[52,-204]]);fs('#bfe6f2',6);P([[70,-204],[70,-292],[118,-292],[132,-290,138,-278],[168,-204]]);fs('#bfe6f2',6);rr(-326,-206,262,22,5,'#1b566b',6);c.beginPath();c.moveTo(61,-196);c.lineTo(61,-98);fs(null,5);rr(16,-178,30,10,4,INK,0);
  rr(-344,-106,694,26,8,pal.g2,6);rr(312,-172,26,34,8,'#fff2c0',5);rr(-334,-172,16,40,5,RED,5);
  if(t>a+.6&&Math.sin(t*8)>0){for(const q of[-330,326]){const G=c.createRadialGradient(q,-150,2,q,-150,70);G.addColorStop(0,'rgba(255,170,40,.95)');G.addColorStop(1,'rgba(255,150,30,0)');c.fillStyle=G;c.fillRect(q-70,-220,140,140)}}
  for(const q of[-210,222]){ci(q,-54,60,'#1a1822',7);ci(q,-54,33,pal.st,6);for(let i=0;i<5;i++){const w=r+i*1.257;ci(q+Math.cos(w)*19,-54+Math.sin(w)*19,5,INK,0)}ci(q,-54,7,INK,0)}
  if(!off)for(let i=0;i<4;i++){const u=(t*1.6+i/4)%1;c.globalAlpha=(1-u)*.5;ci(-352-u*70,-92-u*18,9+u*20,'#d8d3dc',0)}c.globalAlpha=1;c.restore()});
 const bl=Math.sin(t*9)>-.3?1:.3,k=pr(t,at(8,'luz')-.1,.3)*(1-pr(t,ap-.15,.2));if(k>0){c.save();c.translate(W/2,640);c.scale(back(k),back(k));rr(-170,-130,340,260,40,'#1b0d14',10,RED);aceitera(-6,4,.95,`rgba(255,66,48,${bl})`,bl);c.restore()}
 tag('DETENTE EN UN LUGAR SEGURO',W/2,1450,48,pr(t,at(8,'detente'),.3)*(t<ap-.15?1:0),INK);
 const m=pr(t,ap,.3);if(m>0&&t<P0-.05)tag('APAGA EL MOTOR',W/2,1450,74,m,RED);
 const u=pr(t,P0,.35);if(u>0){tag('¿TE HA PASADO?',W/2,1450,70,u,RED);tag('Cuéntalo en los comentarios',W/2,1565,42,pr(t,P0+.4,.3),INK);tag('@pordentroesasi',W/2,520,64,u,'#1d5b6e',YEL)}}
];
// cojinete en corte: q=película 0..1
function muñon(t,o){const q=o.q,cx=W/2,cy=1010,hot=o.hot||0,ml=o.melt||0;c.drawImage(q<1||o.hot?BG.roj:BG.mor,0,0);
 let sh=0;if(o.clac)for(let i=0;i<3;i++){const d=t-at(5,'clac',i);if(d>0&&d<.3)sh=Math.sin(d*70)*30*Math.exp(-d*13)}
 // soporte
 rr(130,600,820,820,60,grad(130,600,950,1420,'#9aa3b4','#5c6475'),10);for(const[x,y]of[[200,670],[880,670],[200,1350],[880,1350]]){ci(x,y,34,pal.g1,6);ci(x,y,14,INK,0)}
 const m=hot>0?`rgb(${lerp(208,255,hot)|0},${lerp(138,96,hot)|0},${lerp(84,30,hot)|0})`:'#d08a54';ci(cx,cy,356,m,9);ci(cx,cy,300+ml*14,q>.02?AC:'#1c1722',7);
 if(q>.02){c.save();c.beginPath();c.arc(cx,cy,297,0,7);c.clip();c.fillStyle='#1c1722';c.fillRect(200,cy-300,680,600*(1-q)*.92);c.globalAlpha=clamp(q*1.6-.6);for(let i=0;i<40;i++){const a=i*.157+t*2.6;ci(cx+Math.cos(a)*(284+Math.sin(i*3)*7),cy+Math.sin(a)*(284+Math.sin(i*3)*7),7,'#fff0c4',0)}c.globalAlpha=1;c.restore()}
 const gap=lerp(ml?44:32,8,q),jx=cx-(q>.5?8:0)+sh*.5,jy=cy+gap+sh,R=lerp(266,266,q);
 ci(jx,jy,R,grad(jx-R,jy-R,jx+R,jy+R,'#f7f9fc','#a3adbd','#6c7688'),9);
 if(hot>0){const G=c.createRadialGradient(jx,jy+R,10,jx,jy+R,330);G.addColorStop(0,`rgba(255,120,20,${.85*hot})`);G.addColorStop(1,'rgba(255,60,10,0)');c.save();c.beginPath();c.arc(jx,jy,R-4,0,7);c.clip();c.fillStyle=G;c.fillRect(0,600,W,900);c.restore()}
 const an=t*(q>.5?4:3);for(let i=0;i<6;i++){const a=an+i*1.047;c.beginPath();c.arc(jx,jy,R-46,a,a+.35);fs(null,13,'rgba(70,80,100,.4)')}
 c.save();c.translate(jx,jy);c.beginPath();c.arc(0,0,120,-2.4,.5);fs(null,34);fs(null,18,'#fff');c.rotate(.5);P([[92,0],[150,0],[120,52]]);fs('#fff',7);c.restore();
 if(q<1&&!o.hot)for(let i=0;i<3;i++){const u=(t*.9+i/3)%1;if(q<.6)ci(cx-120+i*120,cy+300+u*130,(1-u)*13,AC,4)}
 if(ml>0)for(let i=0;i<9;i++){const u=(t*.55+rnd(i))%1,a=.7+i*.21;c.globalAlpha=ml*(1-u*.6);ci(cx+Math.cos(a)*326,cy+Math.sin(a)*326+u*170,17-u*7,'#ff8a2a',5);c.globalAlpha=1}
 const sp=o.spark||0;if(sp>0)for(let i=0;i<46;i++){const u=(rnd(i)*3+t*(2.2+rnd(i+8)))%1,a=Math.PI*(1.02+rnd(i+20)*.35)-(i%2?Math.PI*.38:0),d=u*330;c.globalAlpha=sp*(1-u);c.beginPath();const x=cx+(rnd(i+4)-.5)*190,y=cy+292;c.moveTo(x+Math.cos(a)*d,y+Math.sin(a)*d*.75);c.lineTo(x+Math.cos(a)*(d+34),y+Math.sin(a)*(d+34)*.75);c.lineWidth=11;c.lineCap='round';c.strokeStyle=i%3?'#ffd34d':'#fff';c.stroke();c.globalAlpha=1}
 if(o.lab){const a=pr(t,at(2,'cigüeñal'),.3),b=pr(t,at(2,'metal'),.3),f=pr(t,at(2,'flotando')-.05,.3),d=pr(t,at(2,'película'),.3);leader(jx-120,jy-190,250,580,a);tag('CIGÜEÑAL (EJE)',300,545,46,a);leader(cx+300,cy-135,820,580,b);tag('METAL',850,545,46,b,'#7a4322');if(d>0){leader(cx+60,cy+291,cx+60,1500,d);tag('PELÍCULA DE ACEITE',W/2,1540,54,d,AC3)}if(f>0&&d<=0)tag('¡FLOTA!',W/2,1540,72,f,'#2b7d46')}
 if(o.man){manom(W/2,560,125,lerp(.06,.62,q));const r=pr(t,at(4,'rompe')-.05,.3),k=pr(t,at(4,'contra')-.05,.25);if(k>0)tag('METAL CONTRA METAL',W/2,1540,66,k,RED);else if(r>0)tag('SE ROMPE LA PELÍCULA',W/2,1540,56,r,INK);else tag('BAJA LA PRESIÓN',W/2,1540,56,pr(t,at(4,'baja'),.3),INK)}
 if(o.clac){tag('METAL BLANDO DERRETIDO',W/2,540,52,pr(t,at(5,'derrite'),.3),'#a3450f');for(let i=0;i<3;i++){const k=pr(t,at(5,'clac',i),.16);if(k>0){c.save();c.translate(205+i*335,1510+(i%2)*70);c.rotate(-.12+i*.12);c.scale(back(k),back(k));T('¡CLAC!',0,0,80,YEL);c.restore()}}}}
const KW={luz:'#ff6a55',tiempo:YEL,bomba:YEL,aceite:YEL,presion:YEL,ciguenal:YEL,flotando:YEL,pelicula:YEL,cabello:YEL,toneladas:YEL,rompe:'#ff6a55',metal:YEL,contra:'#ff6a55',derrite:'#ff6a55',golpeteo:YEL,agarra:YEL,funde:'#ff6a55',diluido:YEL,filtro:YEL,apaga:'#ff6a55',detente:YEL,seguro:YEL};
const SIN_SUB=[[5,'clac'],[5,'clac,']];

const CAL='#ff5a2e',FRI='#4fc3f7',TIB='#ff9a3c';
// circuito, en coordenadas de la escena completa
const COND=[[850,1318],[850,1290],[965,1290],[965,640]];for(let i=0;i<8;i++){const y=640+i*76;COND.push(i%2?[965,y]:[825,y],i%2?[965,y+76]:[825,y+76])}COND.length=20;
const CONF=COND[COND.length-1];
const CAPI=[[CONF[0],CONF[1]],[785,CONF[1]],[785,560],[660,560],[660,600]];
const EVA=[[660,600]];for(let i=0;i<5;i++){const y=640+i*56;EVA.push(i%2?[690,y]:[520,y],i%2?[690,y+56]:[520,y+56])}
const EF=EVA[EVA.length-1],SUC=[[EF[0],EF[1]],[EF[0],955],[748,955],[748,1405],[770,1405]];
function tubo(p,w,col,t,hl,v=200,k=1){c.save();c.lineJoin=c.lineCap='round';let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);const d=(lw,s)=>{P(p,false);c.lineDashOffset=0;c.setLineDash(k<1?[L*k+.1,9999]:[]);c.lineWidth=lw;c.strokeStyle=s;c.stroke()};if(k>.01){d(w+11,INK);d(w,col);if(k>=1){P(p,false);c.setLineDash([w*.7,w*1.7]);c.lineDashOffset=-t*v*.6;c.lineWidth=w*.32;c.strokeStyle=hl;c.stroke()}}c.setLineDash([]);c.restore()}
function comida(t,cal=0){ // sobre repisas
 const g=(x,y,r)=>{if(cal>0){const G=c.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(255,90,40,${.6*cal})`);G.addColorStop(1,'rgba(255,90,40,0)');c.fillStyle=G;c.fillRect(x-r,y-r,2*r,2*r)}};
 rr(205,1062,300,12,4,'#d8f0f7',4);rr(205,1262,300,12,4,'#d8f0f7',4);
 g(265,1000,110);P([[235,1062],[235,985],[250,960],[250,935],[280,935],[280,960],[295,985],[295,1062]]);fs('#f7f7f2',6);rr(233,1000,64,34,0,'#4aa3df',4);rr(248,920,34,18,4,RED,5);
 g(400,1020,120);ci(375,1026,35,'#e8372c',6);ci(445,1026,35,'#7cc142',6);P([[375,992],[384,975]],false);fs(null,6);P([[445,992],[454,975]],false);fs(null,6);
 g(350,1200,150);c.beginPath();c.ellipse(350,1240,120,20,0,0,7);fs('#fff',6);P([[255,1232],[262,1165,345,1160],[440,1165,447,1232]]);fs('#c9783c',7);P([[300,1190],[330,1178,360,1190]],false);fs(null,6,'#8a4a1e');
 g(300,1390,130);rr(215,1330,280,105,14,'rgba(180,225,240,.85)',6);for(let i=0;i<4;i++)ci(255+i*66,1385,27,['#ff9a3c','#7cc142','#ff9a3c','#7cc142'][i],5)}
function refri(t,o={}){ // vista lateral en corte
 const k=o.k===undefined?1:o.k;
 rr(150,490,630,1000,34,grad(150,0,780,0,'#e9eef4','#b9c4d2'),9);rr(195,540,530,900,16,o.dent||'#dff3fa',7);
 if(o.frio!==0){const G=c.createLinearGradient(0,540,0,1440);G.addColorStop(0,'rgba(79,195,247,.5)');G.addColorStop(1,'rgba(79,195,247,.05)');c.fillStyle=G;c.fillRect(199,544,522,892)}
 rr(112,500,46,980,14,grad(112,0,158,0,'#f7fafc','#aeb9c8'),8);rr(96,860,18,190,8,pal.g1,6);
 comida(t,o.cal||0);
 for(let i=0;i<14;i++)rr(806,650+i*40,180,5,2,'#59606f',0);
 tubo(SUC,20,FRI,t,'#e3f7ff',160,k);tubo(EVA,26,FRI,t,'#fff',170,k);tubo(CAPI,8,TIB,t,'#fff3d6',300,k);tubo(COND,24,CAL,t,'#ffd9c4',230,k);
 // compresor
 const s=o.comp?1+.025*Math.sin(t*42):1;c.save();c.translate(850,1405);c.scale(s,1/s);rr(-88,-88,176,160,66,grad(0,-88,0,72,'#5a5e6e','#23242d'),9);rr(-98,-14,196,20,8,'#3b3d49',6);rr(-78,66,40,20,5,pal.g1,5);rr(38,66,40,20,5,pal.g1,5);c.restore()}
const acerca=(x,y,z,f)=>{c.save();c.translate(W/2,960);c.scale(z,z);c.translate(-x,-y);f();c.restore()};
function onda(x,y,a,t,col,n=3){for(let i=0;i<n;i++){const u=(t*.5+i/n)%1;c.save();c.translate(x+Math.cos(a)*u*130,y+Math.sin(a)*u*130);c.rotate(a);c.globalAlpha=Math.sin(u*3.14);P([[-24,-26],[-4,-14,-24,0],[-44,14,-24,26]],false);fs(null,17);fs(null,9,col);c.restore()}c.globalAlpha=1}
function cocina(t,cal=0){c.fillStyle=grad(0,0,0,H,'#2d7f8f','#1b5566');c.fillRect(0,0,W,H);c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=5;for(let y=480;y<1440;y+=96){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();for(let x=(y/96%2)*70;x<W;x+=140){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+96);c.stroke()}}
 P([[0,1440],[W,1440],[W,H],[0,H]]);fs(grad(0,1440,0,H,'#c98f5c','#7a4e30'),9);for(let i=1;i<6;i++){c.beginPath();c.moveTo(0,1440+i*i*18);c.lineTo(W,1440+i*i*18);fs(null,5,'rgba(60,30,15,.35)')}
 if(cal>0){c.fillStyle=`rgba(255,70,20,${.42*cal})`;c.fillRect(0,0,W,H)}}
function frente(t,ab=0){ // refrigerador de frente; ab = puerta abierta
 c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(540,1500,330,24,0,0,7);c.fill();rr(270,600,540,890,38,grad(270,0,810,0,'#f4f7fa','#b4bfce'),10);
 if(ab>0){rr(306,900,468,556,16,'#e6f8ff',8);c.save();c.translate(135,60);c.beginPath();c.rect(171,840,468,556);c.clip();c.translate(65,-60+60);comida(t,0);c.restore();P([[306,900],[lerp(306,60,ab),870],[lerp(306,60,ab),1500],[306,1456]]);fs(grad(60,0,306,0,'#cfd8e3','#f4f7fa'),9)}
 else{c.beginPath();c.moveTo(274,880);c.lineTo(806,880);fs(null,9);rr(730,930,24,250,10,pal.g1,7)}
 if(ab<=0)rr(730,700,24,130,10,pal.g1,7);else{c.beginPath();c.moveTo(274,880);c.lineTo(806,880);fs(null,9);rr(730,700,24,130,10,pal.g1,7)}
 rr(310,1482,60,26,6,pal.g2,6);rr(710,1482,60,26,6,pal.g2,6)}
function termo(x,y,v,s=1){c.save();c.translate(x,y);c.scale(s,s);rr(-32,-190,64,300,32,'#fff',9);const col=v>.5?RED:'#3aa0dd';rr(-13,100-250*v,26,250*v+30,10,col,0);ci(0,130,54,col,9);for(let i=0;i<5;i++){c.beginPath();c.moveTo(32,-150+i*50);c.lineTo(58,-150+i*50);fs(null,7)}c.restore()}
const paso=(n,s,t,p)=>{const k=pr(t,p-.1,.35);if(k<=0)return;tag(`PASO ${n}: ${s}`,W/2,205,56,k,YEL,INK)};
function olla(t,b){ // vaso con líquido helado que hierve
 c.save();c.translate(540,1200);c.scale(1.3,1.3);P([[-210,-250],[-190,230],[190,230],[210,-250]]);fs('rgba(210,240,255,.25)',12);c.save();P([[-202,-90],[-184,224],[184,224],[202,-90]]);c.clip();c.fillStyle=grad(0,-90,0,230,'#7fd8ff','#1f7fc0');c.fillRect(-220,-120+Math.sin(t*4)*4,440,400);
 for(let i=0;i<34;i++){const u=(rnd(i)+t*.6)%1;c.globalAlpha=b;ci(-170+rnd(i+3)*340+Math.sin(t*3+i)*8,220-u*310,7+rnd(i+8)*15,'rgba(255,255,255,.8)',4)}c.restore();
 for(let i=0;i<9;i++){const u=(rnd(i)+t*.35)%1;c.globalAlpha=b*(1-u)*.6;ci(-150+i*38+Math.sin(t*2+i)*18,-120-u*230,26+u*40,'#e8f8ff',0)}c.globalAlpha=1;
 for(let i=0;i<8;i++)P([[-196+i*50,232],[-172+i*50,290+rnd(i)*50],[-150+i*50,232]]),fs('#e3f7ff',6);c.restore()}
const SC=[
t=>{const f=at(0,'frío.'),k=at(0,'botarlo'),q=pr(t,k-.15,.3);cocina(t,.25*q);frente(t);
 if(t<k-.4){const h=clamp(.35+pr(t,0,.25))*(1-pr(t,k-.6,.2));for(let i=0;i<3;i++){c.save();c.translate(400+i*140,790+Math.sin(t*3+i)*10);c.rotate(t*.6+i);c.globalAlpha=h;for(let j=0;j<6;j++){c.rotate(1.047);c.beginPath();c.moveTo(0,0);c.lineTo(0,-62);c.moveTo(0,-36);c.lineTo(-18,-54);c.moveTo(0,-36);c.lineTo(18,-54);fs(null,20);fs(null,10,'#8fdcff')}c.restore()}c.globalAlpha=1}
 if(t<f)tag('¿FABRICA FRÍO?',W/2,1600,72,1,'#1f6fa8');const x=pr(t,f-.05,.2)*(1-pr(t,k-.6,.2));if(x>0){c.save();c.globalAlpha=x;c.translate(540,1060);c.rotate(-.1);c.scale(back(x),back(x));rr(-420,-88,840,176,26,RED,12,'#fff');T('NO FABRICA FRÍO',0,6,84,'#fff',{sw:0});c.restore()}
 if(q>0){for(const[s,y]of[[-1,760],[-1,1010],[-1,1260],[1,760],[1,1010],[1,1260]])arrow(540+s*(290+30*Math.sin(t*7+y)),y,s>0?0:Math.PI,190,46,CAL,q);c.save();c.translate(540,1060);c.scale(back(q),back(q));T('¡SACA',0,-70,140,'#fff');T('EL CALOR!',0,75,140,YEL);c.restore()}},
t=>{c.drawImage(BG.azul,0,0);const a=TL.scenes[1].a,g=at(1,'gas');refri(t,{k:ez(pr(t,g-.2,1.8)),comp:t>g+1.6});tag('GAS REFRIGERANTE',W/2,1590,58,pr(t,g,.3),INK)},
t=>{c.drawImage(BG.azul,0,0);const h=at(2,'hervir'),d=at(2,'doce');olla(t,pr(t,h-.1,.5));const n=pr(t,d-.1,.3);if(n>0){c.save();c.translate(540,680);c.scale(back(n),back(n));T(`−${Math.round(12*ez(pr(t,d-.1,.7)))} °C`,0,0,230,FRI);c.restore()}tag('LÍQUIDO',W/2,1700,56,pr(t,at(2,'líquido,'),.3)*(t<h?1:1-pr(t,h-.05,.1)),INK);tag('¡HIERVE HELADO!',W/2,1700,72,pr(t,at(2,'grados'),.3),'#1f6fa8')},
t=>{c.drawImage(BG.azul,0,0);const a=TL.scenes[3].a,z=ez(pr(t,a-.1,.9)),h=pr(t,at(3,'hierve,'),.4),r=pr(t,at(3,'roba')-.1,.3);acerca(lerp(540,455,z),lerp(960,905,z),lerp(1,1.32,z),()=>{refri(t,{cal:1-ez(pr(t,at(3,'roba'),2))*.75});
  if(h>0)for(let i=0;i<30;i++){const s=i%5,u=(rnd(i)+t*.8)%1,x=530+rnd(i+9)*150,y=640+s*56;c.globalAlpha=h*(1-u);ci(x,y-u*16,5+u*7,'#fff',3)}c.globalAlpha=1;
  if(r>0)for(let i=0;i<4;i++){const u=(t*.5+i/4)%1,x=lerp([265,400,350,300][i],600,u),y=lerp([1010,1000,1190,1370][i],860,u);c.globalAlpha=r*Math.sin(u*3.14);const an=Math.atan2(860-[1010,1000,1190,1370][i],600-[265,400,350,300][i]);arrow(x,y,an,74,20,CAL,1);c.globalAlpha=1}});
 const k=at(3,'roba');if(t<k)tag('EL LÍQUIDO HIERVE',W/2,1690,64,h,'#1f6fa8');else tag('ROBA EL CALOR',W/2,1690,72,r,RED);paso(1,'ROBA CALOR',t,at(3,'uno:'))},
t=>{c.drawImage(BG.mor,0,0);const a=TL.scenes[4].a,z=ez(pr(t,a-.1,.8)),ap=at(4,'aprieta'),ca=at(4,'calienta');
 // compresor en corte
 const x0=540,y0=960;c.save();c.translate(x0,y0);c.scale(lerp(.7,1,z),lerp(.7,1,z));
 tubo([[-560,-90],[-300,-90]],62,FRI,t,'#e3f7ff',260);tubo([[300,-90],[560,-90]],62,CAL,t,'#ffd9c4',420);rr(-330,-370,660,760,150,grad(0,-370,0,390,'#5a5e6e','#23242d'),14);rr(-372,40,744,34,12,'#3b3d49',9);
 rr(-230,-270,460,430,18,'#8b95a5',10);rr(-190,-232,380,360,8,'#231d2c',7);const f=5,ph=t*f,pis=lerp(60,-120,(1-Math.cos(ph))/2),pn=(60-pis)/180;
 c.save();c.beginPath();c.rect(-186,-228,372,pis+228);c.clip();c.fillStyle=`hsl(${200+175*pn},85%,56%)`;c.fillRect(-186,-228,372,400);for(let i=0;i<34;i++)ci(-170+((rnd(i)*340+t*60*(rnd(i+2)-.5)*3)%340+340)%340,-214+rnd(i+7)*(pis+190),13,'rgba(255,255,255,.75)',4);c.restore();
 rr(-34,pis+60,68,240,8,grad(-34,0,34,0,'#8b95a5','#fff','#8b95a5'),8);rr(-186,pis,372,76,10,grad(-186,0,186,0,'#8b95a5','#f4f7fb','#8b95a5'),9);for(const q of[18,40])rr(-184,pis+q,368,10,3,INK,0);ci(0,300,62,pal.g3,10);ci(Math.sin(ph)*26,300+Math.cos(ph)*26,17,pal.st,7);c.restore();
 tag('COMPRESOR',W/2,520,64,pr(t,at(4,'compresor,'),.3)*(t<ap?1:1-pr(t,ap-.05,.15)),INK);const k=pr(t,ap,.3);if(k>0)tag('APRIETA EL GAS',W/2,520,64,k,'#5b3a9a');const q=pr(t,ca-.05,.3);if(q>0){tag('SALE CALIENTE',W/2,1480,72,q,RED);onda(905,790,-1.2,t,CAL);onda(990,800,-1.5,t+.4,CAL)}else tag('FRÍO',160,1030,42,pr(t,at(4,'motor'),.3),'#1f6fa8');paso(2,'APRIETA',t,at(4,'dos:'))},
t=>{c.drawImage(BG.azul,0,0);const a=TL.scenes[5].a,z=ez(pr(t,a-.1,.8)),h=pr(t,at(5,'bota')-.1,.4),ti=pr(t,at(5,'tibia.')-.1,.3);acerca(lerp(540,800,z),lerp(960,915,z),lerp(1,1.2,z),()=>{refri(t,{comp:1});if(h>0)for(let i=0;i<5;i++)onda(1000,690+i*125,0,t+i*.23,CAL,2)});
 if(ti>0)tag('POR ESO ES TIBIA',W/2,1690,66,ti,RED);else if(h>0)tag('BOTA EL CALOR',W/2,1690,66,h,CAL);else tag('PARRILLA DE ATRÁS',W/2,1690,60,pr(t,at(5,'parrilla'),.3),INK);paso(3,'BOTA CALOR',t,at(5,'tres:'))},
t=>{const p=at(6,'pierde'),e=at(6,'enfría'),v=at(6,'vuelve');c.drawImage(BG.azul,0,0);if(t<v-.15){if(t<at(6,'pasa'))tag('YA ES LÍQUIDO OTRA VEZ',W/2,1430,60,pr(t,at(6,'líquido'),.3),'#1f6fa8');const fr=ez(pr(t,p,.9));
  // tubo capilar ampliado
  tubo([[-40,960],[330,960]],210,TIB,t,'#fff3d6',160);tubo([[330,960],[690,960]],44,'#ffb765',t,'#fff',620);
  const sp=pr(t,p-.1,.3);tubo([[690,960],[1120,960]],230,sp>0?`rgb(${lerp(255,79,fr)|0},${lerp(183,195,fr)|0},${lerp(101,247,fr)|0})`:'#ffb765',t,'#fff',200);
  if(sp>0)for(let i=0;i<44;i++){const u=(rnd(i)+t*1.7)%1,q=(rnd(i+5)-.5);c.globalAlpha=sp*(1-u*.7);ci(700+u*400,960+q*200*Math.min(1,u*2.2),6+rnd(i+2)*11,'#f2fcff',3)}c.globalAlpha=1;
  tag('TUBO MUY FINITO',W/2,740,58,pr(t,at(6,'finito,')-.2,.3),INK);tag('MUCHA PRESIÓN',235,1180,42,pr(t,at(6,'finito,'),.3),RED);tag('POCA PRESIÓN',835,1180,42,pr(t,p,.3),'#1f6fa8');const k=pr(t,e-.05,.25);if(k>0){c.save();c.translate(540,1430);c.scale(back(k),back(k));T('¡SE ENFRÍA!',0,0,120,FRI);c.restore()}}
 else{refri(t,{comp:1});for(let i=0;i<3;i++)onda(1000,760+i*170,0,t+i*.3,CAL,2);tag('Y VUELVE AL PASO 1',W/2,1590,60,pr(t,v-.1,.3),'#2b7d46')};paso(4,'SE ENFRÍA',t,at(6,'cuatro:'))},
t=>{const a=TL.scenes[7].a,ab=ez(pr(t,at(7,'puerta')-.1,.7)),k=at(7,'calienta!'),h=ez(pr(t,at(7,'No.'),1.2));cocina(t,h);frente(t,Math.max(ab,.001));
 if(ab>.6)for(let i=0;i<9;i++){const u=(t*.6+i/9)%1;c.globalAlpha=(1-h*.7)*(1-u)*.6;ci(300-u*230,1000+rnd(i)*430,30+u*50,'#dff6ff',0)}c.globalAlpha=1;
 if(h>.2){for(const y of[720,940,1160])onda(835,y,-.25,t+y*.003,CAL,3)}termo(960,1290,lerp(.35,.98,h),1.05);
 const x=at(7,'¿Lo'),q=pr(t,k-.1,.3);if(q>0&&t<x-.05){c.save();c.translate(540,1010);c.rotate(-.06);c.scale(back(q),back(q));rr(-430,-105,860,210,30,RED,12,'#fff');T('¡SE CALIENTA!',0,6,98,'#fff',{sw:0});c.restore()}
 const u=pr(t,x,.3);if(u>0){tag('¿LO SABÍAS?',W/2,1010,92,u,RED);tag('Cuéntame en los comentarios',W/2,1150,44,pr(t,x+.25,.3),INK);tag('@pordentroesasi',W/2,520,64,u,'#1d5b6e',YEL)}}
];
const KW={frio:FRI,calor:'#ff7a4a',gas:YEL,hervir:YEL,doce:FRI,cero:FRI,hierve:YEL,roba:'#ff7a4a',comida:YEL,compresor:YEL,aprieta:YEL,calienta:'#ff7a4a',parrilla:YEL,cocina:YEL,tibia:'#ff7a4a',finito:YEL,presion:YEL,enfria:FRI,puerta:YEL,paso:YEL,uno:YEL,dos:YEL,tres:YEL,cuatro:YEL,truco:YEL};
const SIN_SUB=[];

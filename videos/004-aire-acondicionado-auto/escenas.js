const CAL='#ff5a2e',FRI='#4fc3f7',TIB='#ff9a3c';
function tubo(p,w,col,t,hl,v=200,k=1){c.save();c.lineJoin=c.lineCap='round';let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);const d=(lw,s)=>{P(p,false);c.lineDashOffset=0;c.setLineDash(k<1?[L*k+.1,9999]:[]);c.lineWidth=lw;c.strokeStyle=s;c.stroke()};if(k>.01){d(w+11,INK);d(w,col);if(k>=1){P(p,false);c.setLineDash([w*.7,w*1.7]);c.lineDashOffset=-t*v*.6;c.lineWidth=w*.32;c.strokeStyle=hl;c.stroke()}}c.setLineDash([]);c.restore()}
function onda(x,y,a,t,col,n=3){for(let i=0;i<n;i++){const u=(t*.5+i/n)%1;c.save();c.translate(x+Math.cos(a)*u*130,y+Math.sin(a)*u*130);c.rotate(a);c.globalAlpha=Math.sin(u*3.14);P([[-24,-26],[-4,-14,-24,0],[-44,14,-24,26]],false);fs(null,17);fs(null,9,col);c.restore()}c.globalAlpha=1}
function termo(x,y,v,s=1){c.save();c.translate(x,y);c.scale(s,s);rr(-32,-190,64,300,32,'#fff',9);const col=v>.5?RED:'#3aa0dd';rr(-13,100-250*v,26,250*v+30,10,col,0);ci(0,130,54,col,9);for(let i=0;i<5;i++){c.beginPath();c.moveTo(32,-150+i*50);c.lineTo(58,-150+i*50);fs(null,7)}c.restore()}
const paso=(n,s,t,p)=>{const k=pr(t,p-.1,.35);if(k<=0)return;tag(`PASO ${n}: ${s}`,W/2,205,56,k,YEL,INK)};
function olla(t,b){ // vaso con líquido helado que hierve
 c.save();c.translate(540,1200);c.scale(1.3,1.3);P([[-210,-250],[-190,230],[190,230],[210,-250]]);fs('rgba(210,240,255,.25)',12);c.save();P([[-202,-90],[-184,224],[184,224],[202,-90]]);c.clip();c.fillStyle=grad(0,-90,0,230,'#7fd8ff','#1f7fc0');c.fillRect(-220,-120+Math.sin(t*4)*4,440,400);
 for(let i=0;i<34;i++){const u=(rnd(i)+t*.6)%1;c.globalAlpha=b;ci(-170+rnd(i+3)*340+Math.sin(t*3+i)*8,220-u*310,7+rnd(i+8)*15,'rgba(255,255,255,.8)',4)}c.restore();
 for(let i=0;i<9;i++){const u=(rnd(i)+t*.35)%1;c.globalAlpha=b*(1-u)*.6;ci(-150+i*38+Math.sin(t*2+i)*18,-120-u*230,26+u*40,'#e8f8ff',0)}c.globalAlpha=1;
 for(let i=0;i<8;i++)P([[-196+i*50,232],[-172+i*50,290+rnd(i)*50],[-150+i*50,232]]),fs('#e3f7ff',6);c.restore()}

// ---------- auto en corte, mira a la izquierda. suelo y=1400 ----------
const PZ={1:[290,1130],2:[178,1130],3:[628,1010],4:[752,1000]};
function rueda(x,t,v){ci(x,1290,118,'#23222b',9);ci(x,1290,70,'#c9d0da',7);c.save();c.translate(x,1290);c.rotate(-t*v);for(let i=0;i<5;i++){c.rotate(1.2566);P([[-9,-14],[-13,-62],[13,-62],[9,-14]]);fs('#8b95a5',5)}c.restore();ci(x,1290,17,pal.g1,6)}
function auto(t,o={}){const v=o.v||0,k=o.fl===undefined?1:o.fl;
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(950,1408,880,26,0,0,7);c.fill();
 const body=()=>P([[95,1290],[88,1150],[95,1040,190,1015],[420,945,620,930],[760,720,900,690],[1150,650,1370,700],[1500,740,1640,920],[1780,935,1800,1000],[1815,1180,1795,1290]]);
 body();fs(grad(0,680,0,1300,'#ff6a55','#e2382b','#a81f1c'),12);
 // hueco del motor y cabina
 P([[125,1240],[122,1075],[135,1055,200,1042],[430,975,600,962],[600,1240]]);fs('#2b2a36',8);
 P([[640,955],[780,755,905,728],[1150,690,1350,735],[1460,770,1570,935],[1570,1240],[640,1240]]);fs(grad(0,720,0,1240,o.cab||'#cfeefa','#f4fbff'),8);
 P([[1130,722],[1130,1240]],false);fs(null,14,'#c92f25');
 // asientos y persona
 const as=x=>{P([[x,1235],[x-10,1130],[x+120,1125],[x+150,930],[x+205,935],[x+200,1235]]);fs('#4d4a63',7)};as(930);as(1290);
 P([[985,1130],[1000,985],[1025,945,1070,960],[1085,1000,1075,1130]]);fs('#2c6e8f',7);ci(1035,885,50,'#e0a878',7);P([[985,880],[985,830,1040,828],[1095,832,1086,895],[1060,868],[1000,862]]);fs('#3a2a24',6);ci(1000,888,5,INK,0);P([[990,908],[998,916,1008,910]],false);fs(null,5);
 P([[1035,1010],[960,1045],[890,1015]],false);fs(null,34);fs(null,22,'#e0a878');P([[860,1075],[890,975]],false);fs(null,20);fs(null,9,'#4d4a63');
 // tablero
 P([[642,960],[800,955],[835,985],[835,1070],[800,1120],[800,1235],[642,1235]]);fs('#3b3947',8);
 // motor
 rr(385,1010,185,190,14,pal.g3,8);rr(400,985,155,40,8,pal.g1,7);for(let i=0;i<4;i++)rr(405+i*38,1040,24,90,5,pal.st2,5);
 // tuberias
 const tb=(p,w,q,h)=>tubo(p,w,q,t,h,130,k);
 tb([[290,1090],[290,1062],[205,1062]],12,CAL,'#ffd9c4');tb([[200,1218],[350,1218],[350,1222],[600,1222],[600,1010],[628,1010]],10,TIB,'#fff3d6');tb([[628,1010],[720,1010]],10,FRI,'#fff');tb([[752,945],[680,945],[680,975],[360,975],[360,1130],[320,1130]],14,FRI,'#e3f7ff');
 // condensador, ventilador
 rr(150,1048,56,178,6,'#8b95a5',7);for(let i=0;i<9;i++)rr(154,1058+i*18,48,7,2,CAL,0);
 // correa y compresor
 c.save();c.translate(425,1160);P([[-135,-56],[0,-34],[34,0],[0,34],[-135,16]],true);fs(null,9,'#17151d');ci(0,0,28,pal.st,6);c.restore();
 rr(245,1090,95,80,20,'#5a5e6e',8);ci(290,1130,26,pal.st,6);c.save();c.translate(290,1130);c.rotate(t*3);P([[0,0],[0,-20]],false);fs(null,6);c.restore();
 // valvula, evaporador, ventilador
 P([[612,992],[644,1028],[644,992],[612,1028]]);fs(YEL,6);
 rr(722,925,62,150,8,'#bfe9fa',7);for(let i=0;i<8;i++)rr(727,936+i*17,52,7,2,'#2f9fd8',0);
 ci(690,1170,36,pal.g1,7);c.save();c.translate(690,1170);c.rotate(t*7);for(let i=0;i<4;i++){c.rotate(1.57);rr(-6,-28,12,26,5,pal.st,3)}c.restore();
 P([[835,1000],[850,1000]],false);
 rueda(400,t,v);rueda(1490,t,v);
 if(o.brillo){const[x,y]=PZ[o.brillo],r=78+8*Math.sin(t*6);ci(x,y,r,'rgba(255,201,40,.22)',22);ci(x,y,r,null,11,YEL)}
 if(o.nums)o.nums.forEach((q,i)=>{const[x,y]=PZ[i+1],e=back(q);if(q>0){const X=x+[70,-60,-20,60][i],Y=y+[-215,-215,-215,-330][i];P([[x,y],[X,Y]],false);fs(null,16);fs(null,7,'#fff');ci(X,Y,62*e,YEL,10);T(''+(i+1),X,Y+4,84*e,INK,{sw:0})}})}
const enAuto=(x,y,z,f)=>{c.save();c.translate(W/2,960);c.scale(z,z);c.translate(-x,-y);f();c.restore()};
const mapa=(n,t,k=1)=>{if(k<=0)return;c.save();c.translate(0,(1-out(k))*500);rr(60,1290,960,450,40,'rgba(10,25,40,.55)',7,'rgba(255,255,255,.35)');c.translate(540,1520);c.scale(.5,.5);c.translate(-945,-1050);auto(t,{brillo:n});c.restore()};
const aire=(x0,x1,y,t,col,k,n=3)=>{for(let i=0;i<n;i++){const u=(t*.45+i/n)%1;c.globalAlpha=k*Math.sin(u*3.14);arrow(lerp(x0,x1,u)-60,y+Math.sin(t*2+i)*6,0,120,26,col,1)}c.globalAlpha=1};
function serp(x0,x1,y0,n,dy,w,col,t,hl){for(let i=0;i<n;i++){const y=y0+i*dy;for(let x=x0+20;x<x1;x+=26){c.fillStyle='rgba(230,240,250,.22)';c.fillRect(x,y0-34,8,n*dy+10)}break}
 const p=[[x0-90,y0]];for(let i=0;i<n;i++){const y=y0+i*dy;p.push(i%2?[x1,y]:[x0,y],i%2?[x0,y]:[x1,y])}p.push([n%2?x1+90:x0-90,y0+(n-1)*dy]);
 tubo(p,w,col,t,hl,200);return p}
function vasija(t,x,y,s,b){c.save();c.translate(x,y);c.scale(s,s);rr(-120,-90,240,150,20,grad(-120,0,120,0,'#8b95a5','#e4e9f0','#8b95a5'),9);rr(-134,-104,268,24,10,pal.st,8);rr(-175,-60,50,22,8,pal.g1,7);rr(125,-60,50,22,8,pal.g1,7);
 for(let i=0;i<7;i++){const u=(rnd(i)+t*.6)%1;c.globalAlpha=b*(1-u);ci(-80+i*27,-112-u*120,14+u*22,'#fff',0)}c.globalAlpha=1;for(let i=0;i<5;i++){const h=34+Math.sin(t*14+i*2)*9;P([[-90+i*40,112],[-78+i*40,112-h],[-62+i*40,112]]);fs(i%2?YEL:TIB,5)}c.restore()}
function cilindro(t,k,b){ // k: 0 arriba (gas) 1 abajo (liquido)
 c.save();c.translate(540,1130);rr(-230,-420,460,760,30,'rgba(200,230,250,.18)',12);const p=lerp(-300,80,k);
 c.save();c.beginPath();c.rect(-222,p,444,332-p);c.clip();c.fillStyle=`rgba(255,140,70,${.18+.3*k})`;c.fillRect(-222,p,444,700);
 const L=lerp(330,150,Math.max(k,b*.5));c.fillStyle=k>.5?'#ff9a3c':'#4fc3f7';c.fillRect(-222,L,444,400);
 for(let i=0;i<46;i++){const g=1-k;c.globalAlpha=clamp(g*1.4);ci(-200+((rnd(i)*400+t*50*(rnd(i+2)-.5)*2)%400+400)%400,p+40+rnd(i+7)*(300-p),15,'rgba(255,255,255,.85)',5)}
 for(let i=0;i<24;i++){const u=(rnd(i)+t*.8)%1;c.globalAlpha=b*(1-u);ci(-190+rnd(i+3)*380,330-u*190,9+rnd(i)*13,'#fff',4)}c.globalAlpha=1;c.restore();
 rr(-222,p-50,444,54,10,grad(-222,0,222,0,'#8b95a5','#f4f7fb','#8b95a5'),9);rr(-32,p-330,64,284,8,grad(-32,0,32,0,'#8b95a5','#fff','#8b95a5'),9);rr(-110,p-370,220,50,14,RED,9);c.restore()}
const SC=[
t=>{const h=at(0,'hirviendo!'),he=at(0,'helado!'),as=at(0,'Así');c.drawImage(BG.azul,0,0);const z=ez(pr(t,.15,1.1)),y=ez(pr(t,as-.15,.7)),Z=lerp(lerp(.75,3.1,z),.6,y);
 enAuto(lerp(lerp(900,752,z),945,y),lerp(lerp(1010,1000,z),1010,y),Z,()=>{auto(t,{v:3,brillo:y>.5?4:0});if(z>.3&&y<1)for(let i=0;i<46;i++){const u=(rnd(i)+t*.9)%1;c.globalAlpha=z*(1-u)*(1-y);ci(716+rnd(i+9)*74,1065-u*175,3+u*8,'#fff',2)}c.globalAlpha=1});
 if(t<he-.3){tag('¡ESTÁ HIRVIENDO!',W/2,1480,88,t<.15?1:1,RED)}else if(y<.3){const k=pr(t,he-.3,.25);c.save();c.translate(540,1440);c.scale(back(k),back(k));T('¡Y ESTÁ',0,-60,120,'#fff');T('HELADO!',0,75,170,FRI);c.restore()}
 else tag('AIRE ACONDICIONADO',W/2,1420,72,pr(t,as+.3,.3),INK)},
t=>{const p=at(1,'presión.'),a=at(1,'agua')-.35,ce=at(1,'cerro')-.5,m=at(1,'menos',1);c.drawImage(BG.dia,-500,-60);
 if(t<a){c.fillStyle='rgba(15,35,55,.45)';c.fillRect(0,0,W,H);tag('¿HERVIR HELADO?',W/2,880,84,pr(t,TL.scenes[1].a,.3),'#1f6fa8');const k=pr(t,p-.05,.3);if(k>0){c.save();c.translate(540,1120);c.scale(back(k),back(k));T('LA PRESIÓN',0,0,150,YEL);c.restore()}}
 else{const k=ez(pr(t,ce,.7));P([[560,1640],[700,1200,820,1000],[880,930,940,1000],[1040,1200,1100,1300],[1100,1640]]);if(k>0){c.save();c.translate(0,(1-k)*760);P([[430,1700],[620,1180,780,960],[850,905,930,960],[1060,1200,1120,1330],[1120,1700]]);fs(grad(0,920,0,1640,'#a77b56','#6d4a38'),9);P([[780,960],[850,905,930,960],[965,1010],[900,990],[850,1040],[800,985],[745,1010]]);fs('#fff',6);vasija(t,855,840,.72,1);for(const x of[815,895])arrow(x,520+Math.sin(t*4)*8,1.57,100,20,'#fff',1);tag('MENOS PRESIÓN',800,470,46,pr(t,at(1,'menos')-.1,.3),INK);c.restore();tag('HIERVE CON MENOS CALOR',W/2,1720,56,pr(t,m,.3),RED)}
  vasija(t,235,1470,1,1);for(const x of[135,200,265,330])arrow(x,1040+Math.sin(t*4)*10,1.57,150,30,'#fff',1);tag('100 °C',235,975,64,pr(t,at(1,'cien')-.1,.3),RED);if(t>at(1,'cien')&&k<.1)tag('EL AIRE EMPUJA Y FRENA EL HERVOR',W/2,1720,42,pr(t,at(1,'cien')+.3,.3),INK)}},
t=>{c.drawImage(BG.azul,0,0);const s=at(2,'sueltas'),v=at(2,'veintiséis');if(t<s-.35){enAuto(945,1010,.6,()=>auto(t,{v:0}));tag('EL GAS DEL AUTO',W/2,1400,72,pr(t,at(2,'gas'),.3),INK)}else{olla(t,pr(t,s,.6));tag('AL AIRE LIBRE',W/2,520,52,pr(t,s,.3)*(t<v-.1?1:1-pr(t,v-.1,.1)),INK);const n=pr(t,v-.1,.3);if(n>0){c.save();c.translate(540,650);c.scale(back(n),back(n));T(`−${Math.round(26*ez(pr(t,v-.1,.8)))} °C`,0,0,230,FRI);c.restore()}tag('¡Y ESTÁ HIRVIENDO!',W/2,1700,70,pr(t,at(2,'grados'),.3),'#1f6fa8')}},
t=>{c.drawImage(BG.mor,0,0);const s=at(3,'subes'),l=at(3,'líquido,'),b=at(3,'bajas,'),h=at(3,'hierve,');const k=ez(pr(t,s,.9))*(1-ez(pr(t,b,.8)));cilindro(t,k,pr(t,b+.3,.4));
 if(t<s)tag('EL TRUCO',W/2,1610,84,pr(t,at(3,'truco')-.1,.3),YEL,INK);else if(t<b-.1){tag('MÁS PRESIÓN',W/2,1590,72,pr(t,s,.3),RED);tag('SE VUELVE LÍQUIDO',W/2,1730,64,pr(t,l-.2,.3),TIB,INK);if(k<.98)arrow(860,900,1.57,220,60,RED,1);else tag('CALIENTE',880,1300,40,pr(t,at(3,'caliente.'),.3),RED)}
 else{tag('MENOS PRESIÓN',W/2,1590,72,pr(t,b-.05,.3),'#1f6fa8');tag('HIERVE HELADO',W/2,1730,64,pr(t,h-.1,.3),FRI,INK);if(k>.02)arrow(860,1120,-1.57,220,60,'#4fc3f7',1)}},
t=>{c.drawImage(BG.mor,0,0);const co=at(4,'correa'),ap=at(4,'aprieta'),ca=at(4,'caliente,'),se=at(4,'sesenta');c.save();c.translate(540,840);c.scale(.8,.8);
 tubo([[-700,-90],[-300,-90]],62,FRI,t,'#e3f7ff',260);tubo([[300,-90],[700,-90]],62,CAL,t,'#ffd9c4',420);rr(-330,-370,660,760,150,grad(0,-370,0,390,'#5a5e6e','#23242d'),14);
 rr(-230,-270,460,430,18,'#8b95a5',10);rr(-190,-232,380,360,8,'#231d2c',7);const ph=t*5,pis=lerp(60,-120,(1-Math.cos(ph))/2),pn=(60-pis)/180;
 c.save();c.beginPath();c.rect(-186,-228,372,pis+228);c.clip();c.fillStyle=`hsl(${200+175*pn},85%,56%)`;c.fillRect(-186,-228,372,400);for(let i=0;i<34;i++)ci(-170+((rnd(i)*340+t*60*(rnd(i+2)-.5)*3)%340+340)%340,-214+rnd(i+7)*(pis+190),13,'rgba(255,255,255,.75)',4);c.restore();
 rr(-34,pis+60,68,240,8,grad(-34,0,34,0,'#8b95a5','#fff','#8b95a5'),8);rr(-186,pis,372,76,10,grad(-186,0,186,0,'#8b95a5','#f4f7fb','#8b95a5'),9);for(const q of[18,40])rr(-184,pis+q,368,10,3,INK,0);
 const bk=pr(t,co-.3,.3);if(bk>0){c.globalAlpha=bk;P([[0,215],[470,265],[470,395],[0,385]]);fs(null,30);fs(null,16,'#3a3846');P([[0,215],[470,265],[470,395],[0,385]]);c.setLineDash([18,26]);c.lineDashOffset=-t*200;fs(null,7,YEL);c.setLineDash([]);c.lineDashOffset=0;ci(470,330,62,pal.st2,9);c.globalAlpha=1}
 ci(0,300,84,pal.g3,10);ci(Math.sin(ph)*32,300+Math.cos(ph)*32,17,pal.st,7);c.restore();
 if(t<ap)tag('CORREA DEL MOTOR',810,1230,36,bk,INK);else if(t<ca)tag('APRIETA EL GAS',W/2,1215,60,pr(t,ap,.3),'#5b3a9a');const q=pr(t,ca-.05,.3);if(q>0){onda(900,690,-1.3,t,CAL);onda(1000,690,-1.5,t+.4,CAL);tag(t<se-.15?'SALE CALIENTE':`MÁS DE ${Math.round(60*ez(pr(t,se-.15,.5)))} °C`,W/2,1215,68,q,RED)}mapa(1,t,pr(t,at(4,'uno:'),.5));paso(1,'COMPRESOR',t,at(4,'uno:'))},
t=>{c.drawImage(BG.azul,0,0);const ca=at(5,'caliente'),cl=at(5,'calle.'),en=at(5,'entrega'),li=at(5,'líquido.'),q=pr(t,li-.2,.6);
 rr(250,460,580,700,24,'#59606f',10);serp(330,750,540,6,110,34,CAL,t,'#ffd9c4');if(q>0){c.save();c.beginPath();c.rect(0,lerp(1160,790,q),W,500);c.clip();serp(330,750,540,6,110,34,TIB,t,'#fff3d6');c.restore()}
 const a=pr(t,cl-.3,.4);if(a>0)for(const y of[640,860,1080])aire(20,230,y,t+y*.01,FRI,a,2);if(t>en-.1)for(const y of[600,820,1040])onda(860,y,0,t+y*.002,CAL,3);
 if(t<en-.1){if(t>ca-.1)tag('GAS: 60 °C',W/2,700,60,pr(t,ca-.1,.3),RED);tag('CALLE: 30 °C',W/2,920,60,a,'#1f6fa8')}else if(q>0)tag('SE VUELVE LÍQUIDO',W/2,1215,66,q,TIB,INK);else tag('ENTREGA SU CALOR',W/2,1215,62,pr(t,en-.1,.3),CAL);mapa(2,t,pr(t,at(5,'dos:'),.5));paso(2,'CONDENSADOR',t,at(5,'dos:'))},
t=>{c.drawImage(BG.azul,0,0);const ch=at(6,'chiquitito.'),p=at(6,'pierde'),z=at(6,'cero'),fr=ez(pr(t,p,.9)),sp=pr(t,p-.1,.3);
 tubo([[-60,800],[400,800]],230,TIB,t,'#fff3d6',160);tubo([[680,800],[1140,800]],230,sp>0?`rgb(${lerp(255,79,fr)|0},${lerp(183,195,fr)|0},${lerp(101,247,fr)|0})`:'#ffb765',t,'#fff',220);
 rr(400,610,280,380,26,grad(400,0,680,0,'#8b95a5','#e4e9f0','#8b95a5'),11);rr(396,783,288,34,0,'#ffb765',7);c.setLineDash([20,30]);c.lineDashOffset=-t*500;P([[400,800],[680,800]],false);fs(null,9,'#fff');c.setLineDash([]);c.lineDashOffset=0;rr(470,540,140,74,14,YEL,9);
 if(sp>0)for(let i=0;i<50;i++){const u=(rnd(i)+t*1.1)%1,q=rnd(i+5)-.5;c.globalAlpha=sp*(1-u*.7);ci(690+u*400,800+q*200*Math.min(1,u*2.2),6+rnd(i+2)*11,'#f2fcff',3)}c.globalAlpha=1;
 const k=pr(t,ch-.2,.3);if(t<p-.1)tag('PASO MUY CHIQUITITO',W/2,1090,54,k,INK);tag('MUCHA PRESIÓN',220,615,38,pr(t,at(6,'cruza,')-.3,.3),RED);tag('POCA PRESIÓN',860,615,38,sp,'#1f6fa8');if(t>p){const n=pr(t,z-.15,.3);if(n>0){c.save();c.translate(540,1130);c.scale(back(n),back(n));T('CERCA DE 0 °C',0,0,112,FRI);c.restore()}else tag('SE ENFRÍA DE GOLPE',W/2,1110,58,pr(t,p+.3,.3),'#1f6fa8')}
 mapa(3,t,pr(t,at(6,'tres:'),.5));paso(3,'VÁLVULA',t,at(6,'tres:'))},
t=>{c.drawImage(BG.azul,0,0);const hi=at(7,'hierve,'),ne=at(7,'necesita'),ai=at(7,'aire'),he=at(7,'helado!'),a=pr(t,ai-.2,.4),b=pr(t,hi-.1,.5);
 rr(300,460,480,690,24,'#3f5f74',10);serp(370,710,540,6,106,34,'#4fc3f7',t,'#fff');if(b>0)for(let i=0;i<48;i++){const u=(rnd(i)+t*.8)%1;c.globalAlpha=b*(1-u);ci(375+rnd(i+9)*330,548+(i%6)*106-u*26,7+u*9,'#fff',4)}c.globalAlpha=1;
 if(a>0){ci(130,800,112,pal.g1,10);c.save();c.translate(130,800);c.rotate(t*7);for(let i=0;i<5;i++){c.rotate(1.2566);P([[-14,-20],[-34,-92],[24,-98],[14,-20]]);fs(pal.st,6)}c.restore();ci(130,800,22,pal.g3,7);for(const y of[600,1010])aire(190,400,y,t+y*.01,CAL,a,2);for(const y of[620,800,980])aire(790,1010,y,t+y*.01+.3,'#8fe0ff',pr(t,ai+.7,.4),2)}
 if(t<ne-.1)tag('EL LÍQUIDO HIERVE',W/2,1215,62,b,'#1f6fa8');else if(t<at(7,'saca?')+.3)tag('NECESITA CALOR',W/2,1215,66,pr(t,ne-.1,.3),CAL);else if(t<he-.35)tag('SE LO QUITA AL AIRE',W/2,1215,62,pr(t,ai-.1,.3),RED);else tag('¡AIRE HELADO!',W/2,1215,78,pr(t,he-.35,.3),'#1f6fa8');
 mapa(4,t,pr(t,at(7,'cuatro:'),.5));paso(4,'EVAPORADOR',t,at(7,'cuatro:'))},
t=>{c.drawImage(BG.azul,0,0);const a=TL.scenes[8].a,z=ez(pr(t,a,.8));enAuto(lerp(945,520,z),lerp(1010,1010,z),lerp(.6,1.1,z),()=>auto(t,{nums:[0,1,2,3].map(i=>pr(t,a+.5+i*.45,.3))}));tag('Y EMPIEZA OTRA VEZ',W/2,1640,68,pr(t,at(8,'empieza')-.1,.3),'#2b7d46')},
t=>{c.drawImage(BG.azul,0,0);const a=TL.scenes[9].a,go=at(9,'gotea'),hu=at(9,'humedad'),no=at(9,'normal!'),z=ez(pr(t,a,.8));enAuto(lerp(945,760,z),lerp(1010,1130,z),lerp(.6,1.25,z),()=>{auto(t);const p=ez(pr(t,go,4));c.beginPath();c.ellipse(755,1405,30+150*p,8+12*p,0,0,7);fs('#7fd8ff',6);
  tubo([[755,1075],[755,1275]],10,'#bfe9fa',t,'#fff',120);for(let i=0;i<3;i++){const u=(t*.9+i/3)%1;P([[755,1285+u*u*110-16],[769,1285+u*u*110+4],[755,1285+u*u*110+18,755,1285+u*u*110+18],[741,1285+u*u*110+4]]);fs('#7fd8ff',5)}
  if(t>hu)for(let i=0;i<14;i++){const u=(rnd(i)+t*.35)%1;ci(728+rnd(i+4)*50,935+u*135,6,'#e8fbff',3)}});
 if(t<hu-.2)tag('¿AGUA DEBAJO?',W/2,520,70,pr(t,go-.3,.3),INK);else if(t<no-.4)tag('HUMEDAD DEL AIRE',W/2,520,66,pr(t,hu-.1,.3),'#1f6fa8');else tag('¡ES NORMAL!',W/2,520,88,pr(t,no-.35,.3),'#2b7d46')},
t=>{const g=at(10,'gasta.'),f=at(10,'fuga.'),q=at(10,'¿Qué');if(t<q-.15){c.drawImage(BG.roj,0,0);tubo([[-60,1000],[1140,1000]],210,FRI,t,'#fff',200);const k=pr(t,f-.2,.3);tag('EL GAS NO SE GASTA',W/2,640,74,pr(t,g-.4,.3),'#2b7d46');if(k>0){P([[500,898],[530,930],[515,960],[552,985],[575,940],[560,898]]);fs(INK,5);for(let i=0;i<50;i++){const u=(rnd(i)+t*1.1)%1;c.globalAlpha=k*(1-u);ci(535+(rnd(i+3)-.5)*340*u,900-u*330,12+u*40,'#e3f7ff',0)}c.globalAlpha=1;tag('¡HAY UNA FUGA!',W/2,1290,92,k,RED)}}
 else{c.drawImage(BG.azul,0,0);enAuto(945,1010,.6,()=>auto(t,{v:3}));tag('@pordentroesasi',W/2,560,64,pr(t,q,.3),'#1d5b6e',YEL);tag('¿QUÉ PARTE',W/2,1390,82,pr(t,q,.3),RED);tag('QUIERES VER?',W/2,1540,82,pr(t,q+.2,.3),RED);tag('Cuéntame en los comentarios',W/2,1670,44,pr(t,q+.5,.3),INK)}}
];
const KW={frio:FRI,helado:FRI,helados:FRI,calor:'#ff7a4a',roba:'#ff7a4a',gas:YEL,hervir:YEL,hierve:YEL,presion:YEL,cien:'#ff7a4a',cerro:YEL,veintiseis:FRI,cero:FRI,liquido:TIB,caliente:'#ff7a4a',truco:YEL,paso:YEL,compresor:YEL,condensador:YEL,valvula:YEL,expansion:YEL,evaporador:YEL,sesenta:'#ff7a4a',chiquitito:YEL,humedad:FRI,agua:FRI,normal:'#8be28b',fuga:'#ff7a4a',correa:YEL};
const SIN_SUB=[];

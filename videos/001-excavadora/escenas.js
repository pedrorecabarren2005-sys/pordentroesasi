const SC=[
// 0 gancho
t=>{const A=at(0,'aceite'),k=ez(pr(t,.15,3.2)),z=ez(pr(t,A-.45,.75)),r=pose(lerp(.0,.95,k));
 mundo(BG.dia,lerp(215,240,z),lerp(-330,-300,z),lerp(.92,2.3,z)+t*.008,()=>{c.fillStyle='rgba(50,30,10,.28)';c.beginPath();c.ellipse(0,2,300,16,0,0,7);c.fill();const ld=r.K([135,-25]);c.beginPath();c.ellipse(ld[0],4,lerp(190,120,k),13,0,0,7);c.fill();carga(ld,t,Math.sin(t*2.6)*.05*(1-.3*k));excav(r,t,{oil:pr(t,A-.3,.3)})});
 const h=pr(t,-.3,.3)*(1-pr(t,A-.4,.2));if(h>0){c.save();c.globalAlpha=clamp(h*2);tag('¿CÓMO LO HACE?',W/2,1500,62,h,RED);c.restore()}
 if(t>A){const k=pr(t,A,.28);c.save();c.translate(W/2,1500);c.scale(back(k),back(k));T('¡ACEITE!',0,0,150,YEL);c.restore()}},
// 1 motor y bomba
t=>{const B=at(1,'bomba,'),M=at(1,'mangueras.'),E=at(1,'empuja'),g=ez(pr(t,at(1,'girar')-.3,.8)),f=ez(pr(t,E-.2,1.2));
 c.drawImage(BG.azul,0,0);const an=t*9;
 c.save();c.translate(W/2,960);const z=1.02+.03*Math.sin(t*.7);c.scale(z,z);c.translate(-W/2,-960);
 rr(40,640,1000,820,46,grad(0,640,0,1460,pal.o1,pal.o2),9);rr(74,674,932,752,30,'#2b2635',6);
 rr(74,1330,932,96,0,'#4b4356',5);
 // estanque
 rr(700,1120,270,250,18,pal.g1,7);c.save();c.beginPath();c.roundRect(714,1134,242,222,10);c.clip();c.fillStyle='#22303c';c.fillRect(700,1120,270,250);c.fillStyle=grad(0,1180,0,1356,'#63bdf0',BLU);c.beginPath();c.moveTo(700,1370);for(let x=700;x<=970;x+=15)c.lineTo(x,1190+Math.sin(x/34+t*4)*5);c.lineTo(970,1370);c.fill();c.restore();
 pipe([[762,1140],[762,1050]],40,BLU,t,{hl:'#c4e9ff',speed:120});
 pipe([[848,930],[848,800],[848,720],[930,720],[1120,720]],44,RED,t,{full:f,speed:420});
 // eje
 rr(590,966,120,40,4,grad(0,966,0,1006,'#fff',pal.st2),6);for(let i=0;i<4;i++){const y=(i*13+t*90*g)%40;c.fillStyle='rgba(40,40,60,.35)';c.fillRect(596,966+y,108,4)}
 // motor en corte
 rr(130,1090,480,170,20,grad(0,1090,0,1260,'#7e8698','#4d5362'),7);
 rr(130,770,480,340,18,grad(0,770,0,1110,'#9aa3b4','#646c7d'),7);rr(150,730,440,54,12,pal.g1,6);
 for(let i=0;i<4;i++){const x=196+i*116,ph=an+[0,Math.PI,Math.PI,0][i],y=905+Math.sin(ph)*52;c.save();rr(x-44,792,88,250,6,'#3a3040',5);c.beginPath();c.rect(x-41,795,82,244);c.clip();
   const fire=clamp(Math.cos(ph+[0,0,Math.PI*0,0][i])*1.2)*(Math.floor((ph)/(2*Math.PI)+.25+[0,0,1,1][i])%2?1:0);if(fire>0){c.fillStyle=`rgba(255,150,40,${fire})`;c.fillRect(x-41,795,82,y-820);c.fillStyle=`rgba(255,235,120,${fire})`;c.beginPath();c.arc(x,808,34*fire,0,7);c.fill()}c.restore();
   c.beginPath();c.moveTo(x,y+10);c.lineTo(x+Math.cos(ph)*30,1140+Math.sin(ph)*34);fs(null,30);fs(null,18,pal.st2);
   rr(x-39,y-34,78,66,8,grad(x-39,0,x+39,0,'#8b95a5','#f2f5f9','#8b95a5'),5);c.fillStyle=INK;c.fillRect(x-37,y-22,74,5);c.fillRect(x-37,y-10,74,5);
   ci(x,1140,40,'#59606f',5);ci(x+Math.cos(ph)*26,1140+Math.sin(ph)*26,15,pal.st,5)}
 ci(560,990,0,null,0);
 // bomba
 const pk=1+.05*Math.sin(clamp(pr(t,B,.4))*3.14);c.save();c.translate(830,985);c.scale(pk,pk);rr(-130,-85,250,170,26,grad(0,-85,0,85,'#7fd08a','#3f9a57','#2b6e40'),8);ci(-20,0,64,'#1f2b28',6);
 for(let i=0;i<7;i++){const a=an*.6*g+i*.8976;ci(-20+Math.cos(a)*42,Math.sin(a)*42,14,Math.cos(a-1)>0?RED:BLU,4)}ci(-20,0,15,pal.st,5);c.restore();
 c.restore();
 const kM=pr(t,at(1,'motor'),.3),kB=pr(t,B,.3);leader(300,1210,300,1540,kM);tag('MOTOR DIÉSEL',330,1550,46,kM);leader(850,1060,830,1540,kB);tag('BOMBA',850,1550,52,kB,'#2b7d46');
 const n=pr(t,at(1,'no')+.05,.25)*(1-pr(t,at(1,'girar'),.25));if(n>0){c.save();c.globalAlpha=n;tag('NO MUEVE EL BRAZO',W/2,560,50,n,RED);c.restore()}
 const q=pr(t,E,.3);if(q>0)tag('ACEITE A PRESIÓN',W/2,560,54,q,RED)},
// 2 válvula
t=>{const mv=ez(pr(t,at(2,'mueve'),.6)),op=ez(pr(t,at(2,'válvula')+.1,.6)),fl=ez(pr(t,at(2,'abre')+.1,1.1));
 c.drawImage(BG.mor,0,0);
 // palanca
 c.save();c.translate(270,1000);rr(-120,20,240,90,20,pal.g2,7);c.save();c.rotate(lerp(-.32,.34,mv));P([[-14,30],[-10,-190],[10,-190],[14,30]]);fs(pal.st2,6);
 P([[-34,-190],[-44,-300],[-40,-360,0,-362],[42,-360,42,-300],[34,-190]]);fs(grad(-44,0,44,0,'#5a5e6e','#2c2e39'),7);ci(0,-325,15,RED,5);
 // mano
 for(let i=0;i<4;i++)rr(-58,-306+i*31,104,33,16,'#d99b6d',5);P([[46,-300],[98,-290,110,-200],[190,-60],[110,-20],[36,-150],[30,-190]]);fs('#d99b6d',6);P([[96,-170],[210,-30],[130,40],[60,-110]]);fs('#2c6e8f',6);c.restore();
 P([[-86,36],[-60,0,0,0],[60,0,86,36]]);fs('#3b3d49',6);c.restore();
 // válvula en corte
 const y=1240,sx=lerp(-92,0,op);
 pipe([[540,1500],[540,y+70]],56,RED,t,{speed:300});
 pipe([[760,y-70],[760,1010],[760,760],[760,560]],56,RED,t,{full:fl,speed:360});
 pipe([[320,y+70],[320,1500]],56,BLU,t,{hl:'#c4e9ff',flow:op>.9,speed:200});
 rr(150,y-104,790,208,24,grad(0,y-104,0,y+104,'#aab3c4','#717a8c'),8);
 c.save();c.beginPath();c.roundRect(190,y-52,710,104,8);c.clip();c.fillStyle='#2a2233';c.fillRect(190,y-60,710,120);
 c.fillStyle=RED;c.fillRect(sx+500,y-52,300,104);c.fillStyle=BLU;c.fillRect(sx+250,y-52,160,104);
 if(fl>0){c.strokeStyle='#ffd0b8';c.lineWidth=9;c.lineCap='round';c.setLineDash([26,34]);c.lineDashOffset=-t*300;c.beginPath();c.moveTo(540,y+30);c.lineTo(760,y+30);c.moveTo(540,y-30);c.lineTo(760,y-30);c.globalAlpha=fl;c.stroke();c.setLineDash([]);c.globalAlpha=1}
 c.restore();
 // aberturas
 for(const[x,d,col]of[[540,1,RED],[320,1,BLU],[760,-1,fl>0?RED:'#2a2233']]){c.fillStyle=col;c.fillRect(x-17,d>0?y+50:y-108,34,60)}
 // carrete
 c.save();c.translate(sx,0);rr(130,y-17,840,34,6,grad(0,y-17,0,y+17,'#fff',pal.st2),5);for(const[a,b]of[[190,250],[410,500],[800,880]])rr(a,y-50,b-a,100,8,grad(0,y-50,0,y+50,'#f4f7fb','#98a2b3','#6b7485'),6);c.restore();
 const kv=pr(t,at(2,'válvula'),.3);tag('VÁLVULA',W/2+10,y+190>1430?1590:1430,54,kv,INK);tag('PALANCA',270,575,44,pr(t,at(2,'palanca,'),.3));
 const kc=pr(t,at(2,'hacia'),.3);if(kc>0){tag('AL CILINDRO',745,640,50,kc,RED)}},
// 3 pistón
t=>{const en=at(3,'entra'),su=at(3,'subir.'),f0=ez(pr(t,TL.scenes[3].a,1)),up=ez(pr(t,en,2.2)),sq=pr(t,at(3,'casi'),.3)*(1-pr(t,at(3,'así'),.3));
 c.drawImage(BG.azul,0,0);const x=470,top=760,bot=1480,w=300,pis=lerp(1290,960,up)+(sq>0?Math.sin(t*30)*3*sq:0);
 // carga
 const ry=lerp(700,370+60,up);
 rr(x-44,ry+20,88,pis-ry,4,grad(x-44,0,x+44,0,'#8b95a5','#fff','#c9d0da','#7a8494'),7);
 pipe([[1120,1400],[760,1400],[x+w/2,1400]],54,RED,t,{speed:lerp(60,420,up>0&&up<1?1:0)});
 // camisa en corte
 rr(x-w/2-34,top-30,w+68,bot-top+70,20,grad(x-200,0,x+200,0,pal.o2,pal.o1,pal.o3,pal.o1),8);rr(x-w/2,top+10,w,bot-top-10,6,'#2a2233',6);
 c.save();c.beginPath();c.rect(x-w/2+3,pis+30,w-6,bot-pis-34);c.clip();c.fillStyle=grad(0,pis,0,bot,RED2,RED,'#b71f22');c.fillRect(x-w/2,pis,w,bot-pis);
 for(let i=0;i<46;i++){const px=x-w/2+20+rnd(i)*(w-40)+Math.sin(t*2+i)*8,py=bot-20-((rnd(i+50)*(bot-pis-60)+(up*180*rnd(i+3)))%(bot-pis-50));ci(px,py,9+rnd(i+7)*9,'rgba(255,205,170,.5)',0)}c.restore();
 rr(x+w/2-6,1376,46,48,0,RED,0);
 rr(x-44,top-10,88,pis-top+20,0,grad(x-44,0,x+44,0,'#8b95a5','#fff','#c9d0da','#7a8494'),6);
 rr(x-w/2+4,pis-46,w-8,82,10,grad(x-150,0,x+150,0,'#79839a','#eef2f7','#79839a'),7);for(const q of[-26,2])rr(x-w/2+2,pis+q-4,w-4,13,4,INK,0);
 rr(x-w/2-34,top-52,w+68,60,12,pal.g1,7);
 // bloque arriba
 rr(x-190,ry-130+20,380,140,14,grad(0,ry-110,0,ry+30,'#e4e1d8','#a8a398'),8);T('CARGA',x,ry-38,56,'#fff');
 if(up>0)for(const q of[-90,0,90])arrow(x+q,lerp(1450,pis+190,1)+(t*70%26),-Math.PI/2,105,26,YEL,pr(t,en+.1,.3)*(pis<1240?1:0));
 const kp=pr(t,at(3,'pistón.'),.3);leader(x+110,pis,850,pis,kp);tag('PISTÓN',880,pis,50,kp);
 if(sq>0){tag('NO SE COMPRIME',W/2,1600,60,sq,RED);}
 const ke=pr(t,en,.3);if(ke>0){tag('ENTRA ACEITE',800,1560,50,ke,RED)}
 if(t>su-.5){const k=pr(t,su-.5,.3);arrow(x-270,1130,-Math.PI/2,330,60,YEL,k)}},
// 4 presión
t=>{const b0=at(4,'trescientos',0),b1=at(4,'bar,'),k0=at(4,'trescientos',1),cm=at(4,'cada'),g=ez(pr(t,b0-.2,b1-b0+.4));
 c.drawImage(BG.mor,0,0);
 // manómetro
 const m=1-ez(pr(t,k0-.6,.7)),mx=W/2,my=lerp(660,960,m),mr=lerp(150,330,m);c.save();c.translate(mx,my);c.scale(mr/330,mr/330);
 rr(-46,300,92,130,8,grad(-46,0,46,0,'#b58a2e','#ffe08a','#a87a20'),8);ci(0,0,330,grad(-300,-300,300,300,'#f4f7fb','#7d8798'),9);ci(0,0,280,'#fdfaf0',7);
 const a0=2.36,a1=6.92-.0,A=v=>a0+(a1-a0)*v/400;c.beginPath();c.arc(0,0,232,A(300),A(400));c.strokeStyle=RED;c.lineWidth=30;c.stroke();
 for(let v=0;v<=400;v+=25){const a=A(v),q=v%100==0;c.beginPath();c.moveTo(Math.cos(a)*(q?205:225),Math.sin(a)*(q?205:225));c.lineTo(Math.cos(a)*250,Math.sin(a)*250);fs(null,q?10:5);if(q)T(v,Math.cos(a)*160,Math.sin(a)*160,46,INK,{sw:0})}
 const v=350*g+(g>.98?Math.sin(t*40)*2:0),a=A(v);P([[Math.cos(a)*225,Math.sin(a)*225],[Math.cos(a+1.57)*14,Math.sin(a+1.57)*14],[Math.cos(a+3.14)*50,Math.sin(a+3.14)*50],[Math.cos(a-1.57)*14,Math.sin(a-1.57)*14]]);fs(RED,5);ci(0,0,26,INK,0);
 T(Math.round(350*g)+' bar',0,215,66,RED,{sw:0});c.restore();
 // baldosa 1 cm2
 const s=ez(pr(t,k0-.35,.6));if(s>0){c.save();c.translate(W/2,lerp(2300,1330,s));
  for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++){if(i||j){const q=(i,j)=>[i*150+j*56,j*92];P([q(i-.5,j-.5),q(i+.5,j-.5),q(i+.5,j+.5),q(i-.5,j+.5)]);fs('#8f99ab',5)}}
  const hi=pr(t,cm,.3),pu=1+.05*Math.sin(t*9);const q=(i,j)=>[i*150+j*56,j*92];
  P([[-600,140],[600,140],[600,330],[-600,330]]);fs(grad(0,140,0,330,RED2,RED),7);for(let i=-3;i<=3;i++)arrow(i*150+28,300,-Math.PI/2,(i?90:130)*pu,i?22:40,i?'#ffb59e':YEL);
  P([q(-.5,-.5),q(.5,-.5),q(.5,.5),q(-.5,.5)]);fs(YEL,8);
  // pesa
  const dr=out(pr(t,k0,.35)),y=lerp(-500,-14,dr)-6*Math.abs(Math.sin(t*9));P([[-105,y],[-78,y-190],[78,y-190],[105,y]]);fs(grad(-105,0,105,0,'#5a5e6e','#3c3f4c','#26272f'),8);c.beginPath();c.arc(0,y-215,36,2.6,6.8);fs(null,26);fs(null,13,'#6a6f7e');T('350',0,y-112,74,YEL,{sw:0});T('kg',0,y-50,48,'#fff',{sw:0});
  if(hi>0)tag('1 cm × 1 cm',0,395,54,hi);c.restore()}},
// 5 cálculo
t=>{const d=at(5,'doce'),n=at(5,'ciento'),n2=at(5,'cuadrados.'),R=at(5,'Resultado:'),q=at(5,'¡cuarenta'),Y=at(5,'dos')-.5;
 c.drawImage(BG.azul,0,0);const s=1-ez(pr(t,R-.25,.5)),z=ez(pr(t,Y,.5));
 if(t<R+.4){const cx=W/2,cy=960,r=330;c.save();c.globalAlpha=s;c.translate(cx,cy);c.scale(lerp(.6,1,s),lerp(.6,1,s));
  ci(14,20,r+22,'rgba(0,0,0,.3)',0);ci(0,0,r+22,grad(-r,-r,r,r,'#fff','#8b95a5'),9);ci(0,0,r,'#b9c2d0',6);
  const cell=r/6,cl=[];for(let i=-6;i<6;i++)for(let j=-6;j<6;j++)cl.push([i,j,Math.hypot(i+.5,j+.5)]);cl.sort((a,b)=>a[2]-b[2]);const f=pr(t,n-.1,n2-n);c.save();c.beginPath();c.arc(0,0,r-3,0,7);c.clip();cl.forEach((p,i)=>{if(i<f*cl.length){c.fillStyle=(p[0]+p[1])&1?'#ffd44d':'#ffb52e';c.fillRect(p[0]*cell,p[1]*cell,cell,cell)}c.strokeStyle='rgba(36,31,42,.55)';c.lineWidth=3;c.strokeRect(p[0]*cell,p[1]*cell,cell,cell)});c.restore();ci(0,0,r,null,6);
  const k=ez(pr(t,d-.35,.5));if(k>0){c.beginPath();c.moveTo(-r*k,r+90);c.lineTo(r*k,r+90);fs(null,18);fs(null,9,'#fff');for(const u of[-1,1]){c.beginPath();c.moveTo(u*r*k,r+60);c.lineTo(u*r*k,r+120);fs(null,18);fs(null,9,'#fff')}tag('12 cm',0,r+92,64,pr(t,d,.3))}
  c.restore();if(f>0){c.save();c.globalAlpha=s;T(Math.round(113*f)+' cm²',W/2,1560,120,YEL);c.restore()}}
 if(t>R){ // resultado
  c.save();const o=1-z;c.globalAlpha=o;const a=pr(t,R,.2),b=pr(t,R+.18,.2),e=pr(t,R+.36,.2);tag('113 cm²',290,690,64,a,'#8a5a00');T('×',540,695,90,'#fff');tag('350 kg',790,690,64,b,INK);
  c.restore();
  const k=pr(t,q,.25),sh=t>q&&t<q+.35?Math.sin(t*90)*12*(1-pr(t,q,.35)):0;
  const cy2=(x,sc,al)=>{c.save();c.globalAlpha=al;c.translate(x,1290);c.scale(sc,sc);rr(-38,-300,76,260,6,grad(-38,0,38,0,'#8b95a5','#fff','#7a8494'),7);rr(-95,-150,190,460,18,grad(-95,0,95,0,pal.o3,pal.o1,pal.o2),8);rr(-66,-60,132,340,8,'#2a2233',6);const pp=-10+Math.sin(t*3)*6;c.fillStyle=RED;c.fillRect(-63,pp,126,277-pp);for(let i=0;i<3;i++)arrow(-38+i*38,250,-Math.PI/2,120+8*Math.sin(t*8+i),18,YEL);rr(-64,pp-40,128,46,6,pal.st,6);rr(-105,-172,210,40,8,pal.g1,7);ci(0,-320,46,pal.g3,8);ci(0,-320,18,INK,0);c.restore()};
  if(k>0){const x=lerp(0,250,z);cy2(W/2-x,.98,1);if(z>0)cy2(W/2+x,.98,z);
   if(z<1){c.save();c.globalAlpha=1-z;c.translate(W/2+sh,865);const e=lerp(2.4,1,out(k));c.scale(e,e);T('40 TONELADAS',0,-10,112,YEL);c.restore()}
   if(z>0){const u=back(pr(t,Y+.1,.35));for(const p of[-1,1]){c.save();c.translate(W/2+p*250,850);c.scale(u,u);T('40 t',0,0,130,YEL);c.restore()}T('+',W/2,850,110,'#fff')}}}},
// 6 palanca
t=>{const k=(Math.sin((t-TL.scenes[6].a)*1.9-1.2)+1)/2,pw=at(6,'palanca:'),f=at(6,'fuerza,'),al=at(6,'alcance'),PS=k=>pose(k,-.4,-.95),r=PS(k);
 mundo(BG.dia,215,-330,.92,()=>{c.fillStyle='rgba(50,30,10,.28)';c.beginPath();c.ellipse(0,2,300,16,0,0,7);c.fill();
  // arcos
  const arc=(pt,col,w)=>{c.beginPath();for(let i=0;i<=24;i++){const q=pt(PS(i/24));i?c.lineTo(...q):c.moveTo(...q)}fs(null,w+10);fs(null,w,col)};
  excav(r,t,{oil:1});const cp=r.B([262,-92]);if(t>al-.2)arc(r=>r.K([70,-10]),YEL,13);
  const u=pr(t,pw-.1,.4);if(u>0){c.globalAlpha=.95*u;c.beginPath();c.moveTo(...P0);c.lineTo(...cp);fs(null,20);fs(null,11,RED);c.beginPath();c.moveTo(...cp);c.lineTo(...r.tip);c.lineTo(...r.K([70,-10]));c.setLineDash([22,18]);fs(null,9,'#fff');c.setLineDash([]);ci(...P0,24,YEL,7);c.globalAlpha=1}
  const v=pr(t,at(6,'menos,')-.3,.3);if(v>0){arrow(cp[0],cp[1]+0,-1.75,190,44,RED,v);const e=r.K([70,-10]);arrow(e[0]+16,e[1]-20,-1.57,92,20,YEL,v)}});
 tag('PUNTO DE APOYO',300,1440,44,pr(t,pw,.3)*(t<f-.2?1:1-pr(t,f-.2,.2)),'#8a5a00');
 if(t>f){tag('MENOS FUERZA',290,1500,46,pr(t,f,.3),RED)}if(t>al)tag('MÁS ALCANCE',770,1500,46,pr(t,al,.3),'#2b7d46')},
// 7 fuga
t=>{const fu=at(7,'fuga,'),nu=at(7,'nunca'),ma=at(7,'mano.'),pi=at(7,'chorro');
 c.drawImage(BG.roj,0,0);const j=pr(t,fu-.1,.35);
 const hx=330;pipe([[hx,-40],[hx,380],[hx-40,700,hx,960],[hx+40,1250,hx-10,1700],[hx-20,1980]],130,RED,t,{speed:340,shell:'#25232c'});
 c.save();for(let i=0;i<30;i++){const y=420+i*38;if(Math.abs(y-960)<70)continue;const xx=hx+Math.sin((y-960)/700*3.1)*14-(y<960?14*Math.sin((960-y)/580*3.14):-10*Math.sin((y-960)/740*3.14));c.strokeStyle='rgba(20,18,26,.55)';c.lineWidth=6;c.beginPath();c.moveTo(xx-58,y);c.lineTo(xx-34,y+22);c.moveTo(xx+58,y);c.lineTo(xx+34,y+22);c.stroke()}c.restore();
 P([[hx+44,925],[hx+74,950],[hx+58,962],[hx+76,978],[hx+44,996]]);fs('#1a1118',5);
 if(j>0){const L=780*j;for(let i=0;i<5;i++){c.beginPath();c.moveTo(hx+66,962);const w=(12+i*13);c.lineTo(hx+66+L,962-w+Math.sin(t*50+i)*5);c.lineTo(hx+66+L,962+w+Math.cos(t*47+i)*5);c.closePath();c.fillStyle=`rgba(255,${120+i*22},${90+i*22},${.4-.06*i})`;c.fill()}
  c.beginPath();c.moveTo(hx+66,962);c.lineTo(hx+66+L*.9,962);c.strokeStyle='#fff2ea';c.lineWidth=7;c.stroke();
  for(let i=0;i<60;i++){const u=(rnd(i)+t*(2.2+rnd(i+5)))%1;if(u<j)ci(hx+66+u*790,962+(rnd(i+9)-.5)*150*u,3+rnd(i+3)*6,'#ffc3ae',0)}}
 // mano que se acerca y se detiene
 const m=ez(pr(t,nu-.3,.7)),bk=0,px=lerp(1400,790,m);
 if(m>0&&bk<1){c.save();c.translate(px,1250);c.rotate(-.45);P([[70,-60],[420,-80],[420,130],[70,95]]);fs('#2c6e8f',8);for(let i=0;i<4;i++)rr(-150+Math.abs(i-1.3)*22,-92+i*46,190,46,23,'#d99b6d',7);P([[0,-100],[110,-84],[120,90],[40,108],[-6,84]]);fs('#d99b6d',0);P([[10,-94],[110,-84],[120,96],[16,92]],false);fs(null,7);rr(-20,-150,130,50,25,'#d99b6d',7);c.restore();}
 const x=pr(t,ma-.25,.25);if(x>0){const o=1-pr(t,pi+.9,.01)*0;c.save();c.translate(780,1240);const e=back(x);c.scale(e,e);ci(0,0,170,null,64);ci(0,0,170,null,44,RED);c.beginPath();c.moveTo(-118,-118);c.lineTo(118,118);fs(null,64);fs(null,44,RED);c.restore();if(bk>0){c.globalAlpha=bk;T('MANO',780,1240,1,'#fff',{sw:0});c.globalAlpha=1}}
 if(t<ma)tag('FUGA',780,760,64,pr(t,fu,.3),INK);
 const w=pr(t,pi,.3);if(w>0){tag('ATRAVIESA LA PIEL',W/2+120,730,56,w,RED);tag('BÚSCALA CON UN CARTÓN',W/2+40,1490,46,pr(t,pi+.5,.3),'#2b7d46');tag('REPARA SIN PRESIÓN',W/2+40,1590,46,pr(t,pi+1,.3),INK)}},
// 8 cierre
t=>{const a=TL.scenes[8].a,k=ez(pr(t,a-.3,3)),r=pose(lerp(.1,.95,k)),q=at(8,'¿Qué');
 mundo(BG.tarde,215,-330,.92+.012*(t-a),()=>{c.fillStyle='rgba(30,10,20,.35)';c.beginPath();c.ellipse(0,2,300,16,0,0,7);c.fill();const ld=r.K([135,-25]);c.beginPath();c.ellipse(ld[0],4,150,13,0,0,7);c.fill();carga(ld,t,Math.sin(t*2.4)*.05);excav(r,t,{oil:1});});
 c.fillStyle='rgba(80,20,60,.12)';c.fillRect(0,0,W,H);
 const p=pr(t,q,.35);if(p>0){tag('¿QUÉ MÁQUINA SIGUE?',W/2,1470,62,p,RED);tag('Escríbela en los comentarios',W/2,1590,40,pr(t,q+.5,.3),INK)}
 const u=pr(t,a+.4,.35);if(u>0)tag('@pordentroesasi',W/2,520,64,u,'#1d5b6e',YEL)}
];
// palabras destacadas en subtítulos
const KW={toneladas:YEL,aceite:YEL,bomba:YEL,valvula:YEL,piston:YEL,comprime:YEL,trescientos:YEL,cincuenta:YEL,bar:YEL,kilos:YEL,doce:YEL,ciento:YEL,trece:YEL,cuarenta:YEL,dos:YEL,palanca:YEL,alcance:YEL,velocidad:YEL,fuga:'#ff6a55',nunca:'#ff6a55',piel:'#ff6a55',mano:'#ff6a55',fuerza:YEL,motor:YEL};
// [frase, palabra]: subtítulos que no se muestran porque ya salen grandes en pantalla
const SIN_SUB=[[0,'aceite']];

const W=1080,H=1920,INK='#241f2a',RED='#e8372c',RED2='#ff7a5c',BLU='#3aa0dd',YEL='#ffc928';
let c; const TL=window.TL;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,k)=>a+(b-a)*k;
const ez=x=>{x=clamp(x);return x*x*(3-2*x)}, out=x=>1-Math.pow(1-clamp(x),3), back=x=>{x=clamp(x);const s=1.9;return 1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const pr=(t,a,d)=>clamp((t-a)/d);
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const at=(s,w,n=0)=>{const l=TL.words.filter(x=>x.s===s&&norm(x.w)===norm(w));return l[n].t};
const pal={o1:'#f7a823',o2:'#d97f12',o3:'#ffc65c',g1:'#4a4d5a',g2:'#2f313c',g3:'#7c8190',st:'#c9d0da',st2:'#8b95a5'};
function mk(w,h,f){const k=document.createElement('canvas');k.width=w;k.height=h;const o=c;c=k.getContext('2d');f();c=o;return k}
function grad(x0,y0,x1,y1,...cs){const g=c.createLinearGradient(x0,y0,x1,y1);cs.forEach((q,i)=>g.addColorStop(i/(cs.length-1),q));return g}
function P(pts,close=true){c.beginPath();pts.forEach((p,i)=>{if(p.length==2)i?c.lineTo(...p):c.moveTo(...p);else if(p.length==4)c.quadraticCurveTo(...p);else c.bezierCurveTo(...p)});if(close)c.closePath()}
function fs(fill,lw=6,st=INK){if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.lineJoin=c.lineCap='round';c.stroke()}}
function rr(x,y,w,h,r,fill,lw=6,st=INK){c.beginPath();c.roundRect(x,y,w,h,r);fs(fill,lw,st)}
function ci(x,y,r,fill,lw=6,st=INK){c.beginPath();c.arc(x,y,Math.max(r,0),0,7);fs(fill,lw,st)}
function T(s,x,y,sz,fill='#fff',o={}){c.font=`900 ${sz}px Montserrat`;c.textAlign=o.al||'center';c.textBaseline='middle';c.lineJoin='round';if(o.sw!==0){c.strokeStyle=o.st||INK;c.lineWidth=o.sw||sz*.24;c.strokeText(s,x,y)}c.fillStyle=fill;c.fillText(s,x,y)}
function tag(s,x,y,sz,k=1,bg=INK,fg='#fff'){if(window.SIN_LETRA)return;c.font=`900 ${sz}px Montserrat`;{const L=c.measureText(s).width+sz*.9,M=2*Math.min(x,W-x)-140;if(x>200&&x<W-200&&L>M)sz*=M/L}if(k<=0)return;c.save();c.translate(x,y);const e=back(k);c.scale(e,e);c.font=`900 ${sz}px Montserrat`;const w=c.measureText(s).width+sz*1.1;rr(-w/2,-sz*.85,w,sz*1.7,sz*.42,bg,5,'#fff');T(s,0,sz*.05,sz,fg,{sw:0});c.restore()}
function leader(x0,y0,x1,y1,k=1){if(k<=0)return;c.beginPath();c.moveTo(x0,y0);c.lineTo(lerp(x0,x1,k),lerp(y0,y1,k));fs(null,12);fs(null,6,'#fff');ci(x0,y0,9,'#fff',4)}
function arrow(x,y,a,len,w,col,k=1){if(k<=0)return;c.save();c.translate(x,y);c.rotate(a);const L=len*back(k),h=w*1.5;P([[0,-w/2],[L-h,-w/2],[L-h,-w*1.1],[L,0],[L-h,w*1.1],[L-h,w/2],[0,w/2]]);fs(col,7);c.restore()}
// tubo con aceite que corre
function pipe(pts,w,col,t,{flow=1,full=1,shell=pal.g2,speed=260,hl=RED2}={}){
  const go=()=>P(pts,false);c.lineCap='butt';c.lineJoin='round';
  go();c.lineCap='butt';c.strokeStyle=INK;c.lineWidth=w+12;c.stroke();go();c.strokeStyle=shell;c.lineWidth=w;c.stroke();
  if(full>0){c.save();go();c.strokeStyle=col;c.lineWidth=w*.6;let L=0;for(let i=1;i<pts.length;i++){const p=pts[i-1].slice(-2),q=pts[i].slice(-2);L+=Math.hypot(p[0]-q[0],p[1]-q[1])*1.12}
   if(full<1)c.setLineDash([L*full,9999]);c.stroke();
   if(flow&&full>=1){go();c.lineCap='round';c.setLineDash([w*.9,w*1.5]);c.lineDashOffset=-t*speed;c.strokeStyle=hl;c.lineWidth=w*.2;c.stroke()}c.restore()}
}
// ---------- fondos ----------
let BG={};
function initBG(){
 BG.noise=mk(W,H,()=>{const d=c.createImageData(W,H);for(let i=0;i<W*H;i++){const v=Math.random()*255;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=5}c.putImageData(d,0,0);
   const g=c.createRadialGradient(W/2,H*.48,700,W/2,H*.48,1250);g.addColorStop(0,'rgba(10,8,30,0)');g.addColorStop(1,'rgba(10,8,30,.38)');c.fillStyle=g;c.fillRect(0,0,W,H)});
 const valle=(sky,m1,m2,snow,f1,f2,f3,tree,sun)=>mk(2400,2500,()=>{ // suelo en y=1700
   c.fillStyle=grad(0,0,0,1500,...sky);c.fillRect(0,0,2400,2500);
   if(sun){const g=c.createRadialGradient(1500,1130,40,1500,1130,520);g.addColorStop(0,'rgba(255,240,190,.95)');g.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=g;c.fillRect(0,0,2400,1700);ci(1500,1130,105,'#fff3cf',0)}
   for(let i=0;i<9;i++){const x=rnd(i)*2400,y=250+rnd(i+20)*680,s=.7+rnd(i+40);c.fillStyle='rgba(255,255,255,.55)';for(let j=0;j<5;j++){c.beginPath();c.ellipse(x+j*62*s,y+Math.sin(j*2)*12,85*s,(15+18*Math.sin(j/4*3.1))*s,0,0,7);c.fill()}}
   // cordillera
   const pk=[];for(let i=0;i<=24;i++)pk.push([i*100,1330-(i%2?170+rnd(i+3)*190:40+rnd(i+9)*80)]);
   P([[0,1700],...pk,[2400,1700]]);fs(grad(0,980,0,1500,m1,m2),5);
   pk.forEach((p,i)=>{if(i%2&&i<24){const a=pk[i-1],b=pk[i+1],h=.42,l=[lerp(p[0],a[0],h),lerp(p[1],a[1],h)],r=[lerp(p[0],b[0],h),lerp(p[1],b[1],h)];P([p,l,[lerp(l[0],r[0],.25),l[1]-18],[lerp(l[0],r[0],.45),l[1]+16],[lerp(l[0],r[0],.7),r[1]-20],r]);fs(snow,4);
     P([p,b,[p[0]+14,lerp(p[1],1330,.85)]]);c.fillStyle='rgba(30,25,70,.17)';c.fill()}});
   P([[0,1400],[600,1330,1100,1410],[1700,1480,2400,1370],[2400,1800],[0,1800]]);fs(f1,5);
   for(let i=0;i<34;i++){const x=i*73+rnd(i)*26,y=1424+Math.sin(i*.55)*22,h=70+rnd(i+7)*85;c.beginPath();c.ellipse(x,y-h/2,15+rnd(i)*9,h/2+8,0,0,7);fs(tree,4)}
   P([[0,1500],[700,1440,1300,1500],[1900,1550,2400,1480],[2400,1800],[0,1800]]);fs(f2,5);
   c.strokeStyle=f3;c.lineWidth=9;for(let i=-14;i<40;i++){c.beginPath();c.moveTo(1200+(i-12)*62,1512);c.lineTo(1200+(i-12)*150,1690);c.stroke()}
   P([[0,1655],[800,1635,1500,1660],[2000,1670,2400,1650],[2400,2500],[0,2500]]);fs(grad(0,1650,0,1760,'#c9a06a','#b98a54'),5);
   for(let i=0;i<260;i++){c.fillStyle=`rgba(90,60,30,${.12+rnd(i)*.18})`;c.beginPath();c.ellipse(rnd(i+500)*2400,1662+rnd(i+900)*80,5+rnd(i)*18,2+rnd(i)*4,0,0,7);c.fill()}
   // corte del suelo
   P([[0,1752],[500,1742],[1100,1756],[1700,1744],[2400,1754],[2400,2500],[0,2500]]);fs(grad(0,1750,0,2200,'#8a5634','#5c3520','#43261a'),6);
   for(let i=0;i<190;i++){const x=rnd(i+60)*2400,y=1790+rnd(i+160)*680,r=6+rnd(i+260)*22;c.beginPath();c.ellipse(x,y,r*1.3,r,rnd(i)*3,0,7);fs(['#a98263','#7d5a45','#bfa184','#6d4a38'][i%4],3)}
   for(let i=0;i<5;i++){c.strokeStyle='rgba(30,12,5,.25)';c.lineWidth=7;c.beginPath();for(let x=0;x<=2400;x+=60)c.lineTo(x,1880+i*120+Math.sin(x/170+i)*22);c.stroke()}
 });
 BG.dia=valle(['#4fb5dc','#a9e0ec','#f3f3dc'],'#8f9ac6','#b9c5dc','#fbfdff','#86b25a','#a5c255','#7d9f3b','#3f7f45',0);
 BG.tarde=valle(['#3b2f6b','#c65b6d','#ffb765'],'#6d4a83','#a8657d','#ffd9c4','#7a7444','#9a8440','#6f5f30','#3f4a38',1);
 const taller=(a,b,l)=>mk(W,H,()=>{c.fillStyle=grad(0,0,0,H,a,b);c.fillRect(0,0,W,H);c.strokeStyle=l;c.lineWidth=3;for(let x=60;x<W;x+=120){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<H;y+=120){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}});
 BG.azul=taller('#1d5b6e','#0f3344','rgba(255,255,255,.055)');BG.mor=taller('#48336f','#241a45','rgba(255,255,255,.05)');BG.roj=taller('#7a2a33','#351020','rgba(255,255,255,.05)');
}
// ---------- excavadora ----------
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]], rot=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)];
const P0=[96,-205],BL=[540,0],SL=[265,0];
function rig(b,s,k){const B=p=>add(P0,rot(p,b)),tip=B(BL),S=p=>add(tip,rot(p,s)),end=S(SL),K=p=>add(end,rot(p,k));return{B,S,K,tip,end,b,s,k}}
function cyl(a,b,barrel,w,oil,t,k=1){ // a base, b punta vástago
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(...a);c.rotate(an);
  rr(barrel-10,-w*.2,L-barrel+10,w*.4,3,grad(0,-w*.2,0,w*.2,'#fff',pal.st,pal.st2),4);
  rr(0,-w/2,barrel,w,6,grad(0,-w/2,0,w/2,pal.o3,pal.o1,pal.o2),5);
  if(oil>0){c.globalAlpha=oil;const pis=clamp(L-barrel*.96,10,barrel-14);rr(8,-w*.33,barrel-16,w*.66,4,'#3a2530',3);rr(8,-w*.33,pis,w*.66,4,grad(0,-w/3,0,w/3,RED2,RED),0);rr(6+pis,-w*.36,12,w*.72,2,pal.st,3);
    c.strokeStyle='#ffc0a8';c.lineWidth=4;c.setLineDash([14,18]);c.lineDashOffset=-t*110;c.beginPath();c.moveTo(16,0);c.lineTo(pis,0);c.stroke();c.setLineDash([]);c.globalAlpha=1}
  rr(barrel-14,-w*.56,18,w*1.12,4,pal.g1,4);ci(0,0,w*.42,pal.g3,4);ci(L-0,0,w*.38,pal.g3,4);c.restore()}
function hose(p,oil,t){P(p,false);c.strokeStyle=INK;c.lineWidth=15;c.lineCap='round';c.stroke();P(p,false);c.strokeStyle=oil?RED:'#55586a';c.lineWidth=7;c.stroke();if(oil){P(p,false);c.setLineDash([12,18]);c.lineDashOffset=-t*200;c.strokeStyle='#ffd0b8';c.lineWidth=4;c.stroke();c.setLineDash([])}}
function excav(r,t,o={}){const oil=o.oil||0;
  // orugas
  rr(-262,-108,500,108,54,pal.g2,7);rr(-236,-86,448,64,32,'#6a6f7e',5);
  for(let i=0;i<26;i++){const x=-222+i*17;c.fillStyle='#17151d';c.fillRect(x,-113,9,12);c.fillRect(x,-6,9,10)}
  ci(-204,-54,38,pal.g3,5);ci(180,-54,38,pal.g3,5);for(const x of[-204,180])for(let i=0;i<6;i++){const a=i*1.047;ci(x+Math.cos(a)*22,-54+Math.sin(a)*22,5,INK,0)}ci(-204,-54,9,pal.st,4);ci(180,-54,9,pal.st,4);
  for(let i=0;i<5;i++)ci(-128+i*62,-34,17,pal.g3,4);
  rr(-70,-134,150,30,6,pal.g1,6);
  // cuerpo
  P([[-300,-150],[-318,-235],[-300,-318,-250,-322],[-20,-322],[-20,-138],[-285,-138]]);fs(grad(0,-322,0,-138,pal.o3,pal.o1,pal.o2),7);
  P([[-300,-150],[-318,-235],[-300,-318,-250,-322],[-222,-322],[-222,-138],[-285,-138]]);fs(grad(0,-322,0,-138,'#6c7080',pal.g1,pal.g2),7);
  for(let i=0;i<5;i++)rr(-180,-292+i*20,96,9,4,'#a65c0d',0);rr(-66,-300,30,64,6,pal.g1,4);
  rr(-196,-352,22,34,3,pal.g2,5);P([[-20,-170],[150,-170],[150,-138],[-20,-138]]);fs(pal.o2,6);
  // cabina
  P([[-12,-168],[-12,-402],[-10,-418,8,-420],[104,-420],[124,-418,132,-400],[158,-268],[158,-168]]);fs(grad(0,-420,0,-168,pal.o3,pal.o1),7);
  P([[8,-272],[8,-398],[98,-398],[112,-392],[136,-272]]);fs(grad(0,-400,120,-270,'#d5f3fb','#7cc3da'),5);
  P([[8,-255],[70,-255],[70,-182],[8,-182]]);fs('#8fd0e2',5);
  c.save();P([[8,-272],[8,-398],[98,-398],[112,-392],[136,-272]]);c.clip();rr(26,-322,44,70,14,'#2c6e8f',4);ci(52,-342,20,'#d59a6c',4);P([[30,-348],[32,-374,54,-374],[76,-372,76,-350]]);fs('#fff',4);P([[60,-300],[88,-288],[100,-292]],false);fs(null,13);fs(null,7,'#2c6e8f');c.globalAlpha=.4;P([[20,-272],[80,-398],[100,-398],[40,-272]]);c.fillStyle='#fff';c.fill();c.restore();
  // brazo: balde, balancín, pluma
  const {B,S,K}=r;
  const lk=add(r.S([205,-50]),[0,0]);if(o.balde!==0){
  c.save();c.translate(...r.end);c.rotate(r.k);
  P([[-22,-6],[0,-62],[60,-98,120,-70],[172,-40,168,18],[186,58],[150,44],[96,46],[36,22]]);fs(grad(0,-90,0,60,'#7f8494',pal.g1,pal.g2),6);P([[20,-40],[80,-72,124,-40],[146,-20,146,14]],false);fs(null,5,'#22242d');P([[168,18],[196,62],[150,44]]);fs(pal.st,5);
  c.restore();
  const lug=r.K([2,-50]);c.beginPath();c.moveTo(...lk);c.lineTo(...lug);fs(null,24);fs(null,13,pal.g3);c.beginPath();c.moveTo(...lk);c.lineTo(...S([222,0]));fs(null,22);fs(null,12,pal.g3);
  }
  c.save();c.translate(...r.tip);c.rotate(r.s);P([[-92,-14],[-60,-40],[10,-46],[150,-30],[280,-18],[284,16],[120,22],[0,30],[-40,18],[-92,10]]);fs(grad(0,-46,0,30,pal.o3,pal.o1,pal.o2),7);c.restore();
  cyl(S([-6,-62]),lk,128,30,oil*.0,t);
  c.save();c.translate(...P0);c.rotate(r.b);P([[-24,-22],[0,-34],[120,-112],[200,-160,270,-138],[540,-30],[566,-6],[548,26],[500,24],[290,-62],[210,-86,160,-46],[30,30],[-20,24]]);fs(grad(0,-150,0,40,pal.o3,pal.o1,pal.o2),7);
  P([[40,-20],[150,-96],[215,-122,262,-104],[500,-8]],false);fs(null,5,'rgba(150,80,0,.45)');c.restore();
  hose([P0,B([110,-128]),B([200,-182]),B([290,-150])],oil>0,t);
  cyl(B([226,-164]),S([-78,-10]),250,34,0,t);
  cyl([176,-150],B([262,-92]),232,42,oil,t);
  ci(...r.end,15,pal.st,5);ci(...r.tip,17,pal.st,5);ci(...P0,24,pal.g3,6);ci(...P0,9,INK,0);
}
function carga(p,t,sw){ // tubo de hormigón colgando
  c.save();c.translate(...p);c.rotate(sw);
  c.strokeStyle=INK;c.lineWidth=9;for(const x of[-92,92]){c.beginPath();c.moveTo(0,0);c.lineTo(x,52);c.stroke()}c.strokeStyle='#c4cad6';c.lineWidth=4;c.setLineDash([9,6]);for(const x of[-92,92]){c.beginPath();c.moveTo(0,0);c.lineTo(x,52);c.stroke()}c.setLineDash([]);
  rr(-145,45,280,116,10,grad(0,45,0,161,'#e4e1d8','#bdb8ac','#8e897e'),7);c.beginPath();c.ellipse(135,103,28,58,0,0,7);fs('#d2cdc1',7);c.beginPath();c.ellipse(137,103,18,41,0,0,7);fs('#4a4540',5);
  for(let i=0;i<14;i++){c.fillStyle='rgba(90,80,70,.28)';c.beginPath();c.ellipse(-125+rnd(i)*220,60+rnd(i+9)*85,3+rnd(i)*6,3,0,0,7);c.fill()}
  for(const x of[-92,92])rr(x-8,40,16,126,3,'#d0472e',5);c.restore()}
const pose=(k,b0=-.67,b1=-1.0)=>{const b=lerp(b0,b1,k),s=lerp(1.25,1.05,k);return rig(b,s,1.75)};
function cam(cx,cy,z,f){c.save();c.translate(W/2,H*.53);c.scale(z,z);c.translate(-cx,-cy);f();c.restore()}
function mundo(bg,cx,cy,z,f){cam(cx,cy,z,()=>{c.drawImage(bg,-950,-1722);f()})}

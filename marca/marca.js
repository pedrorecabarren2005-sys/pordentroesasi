// piezas de perfil: usa motor/base.js + aceitera() de videos/002
const lienzo=f=>{const k=document.createElement('canvas');k.width=W;k.height=H;c=k.getContext('2d');f();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(BG.noise,0,0);return k.toDataURL('image/png').slice(22)};
function fondo(a,b){c.fillStyle=grad(0,0,0,H,a,b);c.fillRect(0,0,W,H);for(let i=0;i<24;i++){c.save();c.translate(540,960);c.rotate(i*Math.PI/12);P([[0,0],[-85,-1300],[85,-1300]]);c.fillStyle=i%2?'rgba(255,255,255,.055)':'rgba(255,255,255,0)';c.fill();c.restore()}}
const rayo=(x,y,s,f=YEL)=>{c.save();c.translate(x,y);c.scale(s,s);P([[24,-110],[-66,16],[-8,16],[-30,110],[68,-26],[10,-26]]);fs(f,14);c.restore()};
const IC={
maquinas:['#1f6d80','#0f3344',()=>{c.save();c.translate(455,1105);c.scale(.62,.62);excav(pose(.45,-.55,-.95),0,{oil:1});c.restore()}],
motores:['#8a3038','#351020',()=>{c.save();c.translate(540,960);c.rotate(.35);c.beginPath();c.moveTo(0,-40);c.lineTo(0,205);fs(null,92);fs(null,62,'#aeb7c6');ci(0,215,78,'#aeb7c6',14);ci(0,215,38,'#351020',12);rr(-140,-225,280,215,22,grad(-140,0,140,0,'#8b95a5','#fbfcfe','#8b95a5'),15);for(const y of[-190,-150,-110])rr(-134,y,268,17,3,INK,0);ci(0,-48,28,pal.g1,10);c.restore()}],
electricidad:['#5a3f86','#241a45',()=>{ci(540,960,235,'#2b2140',14);ci(540,960,235,null,10,YEL);rayo(540,960,1.65)}],
naturaleza:['#4a8a4a','#173a2c',()=>{P([[270,1150],[455,800],[500,825],[545,800],[585,825],[630,800],[810,1150]]);fs(grad(0,800,0,1150,'#7a5a4a','#4a332b'),14);P([[455,800],[500,825],[545,800],[585,825],[630,800],[655,850],[610,930],[580,880],[548,1010],[510,900],[470,940],[428,852]]);fs('#ff6a2a',11);for(const[x,y,r]of[[540,735,62],[470,700,48],[615,690,52],[545,650,56]])ci(x,y,r,'#e9e4ee',11);for(const[x,y]of[[400,770],[690,760],[720,830]])ci(x,y,15,YEL,8);rr(235,1140,610,34,17,'#6fae48',11)}],
ciencia:['#1f7f8f','#123a4e',()=>{for(let i=0;i<3;i++){c.save();c.translate(540,960);c.rotate(i*Math.PI/3);c.beginPath();c.ellipse(0,0,245,92,0,0,7);fs(null,32);fs(null,14,'#fff');const a=[.6,2.6,4.4][i];ci(Math.cos(a)*245,Math.sin(a)*92,27,[YEL,'#ff6a55','#7fd08a'][i],10);c.restore()}ci(540,960,58,YEL,13)}],
preguntas:['#e0922a','#8a4a10',()=>{P([[310,780],[310,725,365,725],[715,725],[770,725,770,780],[770,1060],[770,1115,715,1115],[560,1115],[455,1215],[465,1115],[365,1115],[310,1115,310,1060]]);fs('#fff',15);T('?',540,935,310,RED,{sw:0})}]};
window.destacada=n=>lienzo(()=>{const[a,b,f]=IC[n];fondo(a,b);ci(540,960,330,'rgba(0,0,0,.16)',0);f()});
const titulo=(l,y,sz=132)=>l.forEach(([s,col],i)=>T(s,W/2,y+i*sz*1.12,sz,col||'#fff',{sw:sz*.3}));
window.portada=n=>lienzo(()=>{
 if(n==1){mundo(BG.dia,215,-215,.98,()=>{c.fillStyle='rgba(50,30,10,.28)';c.beginPath();c.ellipse(0,2,300,16,0,0,7);c.fill();const r=pose(.55);carga(r.K([135,-25]),0,.03);excav(r,0,{oil:1})});titulo([['LEVANTA'],['TONELADAS',YEL]],375,138);tag('SOLO CON ACEITE',W/2,1490,82,1,RED)}
 if(n==2){fondo('#7a2a33','#1a0c16');rr(190,690,700,520,90,'#22080c',20,RED);aceitera(520,955,1.9,'#ff4634',1);titulo([['SI VES'],['ESTA LUZ',YEL]],400,150);tag('¡APAGA EL MOTOR!',W/2,1430,70,1,RED)}
 tag('@pordentroesasi',W/2,1640,44,1,'#1d5b6e',YEL)});

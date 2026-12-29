// Piezas 2D para los videos del auto: se cargan después de base.js
const on=(t,a,b)=>pr(t,a,.3)*(1-pr(t,b-.12,.12)),I=i=>TL.scenes[i].a,CAL='#ff5a2e',AZU='#1f6fa8',VER='#2b8f45';
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mz=(a,b,k)=>{a=hx(a);b=hx(b);k=clamp(k);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],k)).toString(16).padStart(2,'0')).join('')};
const tcol=v=>v<.5?mz('#3aa0dd','#ffb02e',v*2):mz('#ffb02e','#e8372c',v*2-1);
const kv=(t,L,d=.8)=>L.reduce((a,[b,n,q])=>lerp(a,n,ez(pr(t,b,q||d))),L[0][1]);
const giro=(t,L,q=.6)=>{let a=0,v=0;for(const[t0,w]of L){const x=t-t0,d=w-v;if(x>0)a+=d*(x<q?x*x/(2*q):x-q/2);v=w}return a};
function ruta(p){const d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const L=d[d.length-1];return{p,L,at:u=>{const s=clamp(u)*L;let i=1;while(i<p.length-1&&d[i]<s)i++;const k=(s-d[i-1])/(d[i]-d[i-1]||1);return[lerp(p[i-1][0],p[i][0],k),lerp(p[i-1][1],p[i][1],k)]}}}
// gotas que corren por una ruta. fase = avance acumulado en px
function flujo(r,fase,col,{n=0,rad=11,k=1,a=0,b=1}={}){n=n||Math.round(r.L*(b-a)/52);for(let i=0;i<n;i++){const u=((i/n+fase/(r.L*(b-a)))%1+1)%1,[x,y]=r.at(a+u*(b-a)),z=(rnd(i+3)-.5)*14;c.save();c.globalAlpha=k*clamp(Math.min(u,1-u)*n*.9);ci(x+z,y+(rnd(i+17)-.5)*14,rad*(.75+rnd(i)*.5),typeof col=='function'?col(a+u*(b-a)):col,3);c.restore()}}
function cano(p,w,col,ag){const go=()=>P(p,false);c.lineJoin='round';c.lineCap='butt';go();c.lineWidth=w+14;c.strokeStyle=INK;c.stroke();go();c.lineWidth=w;c.strokeStyle=col;c.stroke();if(ag){go();c.lineWidth=w-16;c.strokeStyle=ag;c.stroke()}}
function llama(x,y,s,t,n=7){for(let i=0;i<n;i++){const u=(t*1.6+rnd(i))%1,q=(i%3);ci(x+(rnd(i+5)-.5)*90*s*(1-u*.5),y-u*120*s,(34-u*24)*s,['#ffdc4a','#ff9a2a','#ff5a22'][q],4*Math.min(1,s))}}
function vapor(x,y,t,k,{n=10,h=300,w=120,r=46,col='#eef3f7'}={}){if(k<=0)return;for(let i=0;i<n;i++){const u=(t*.55+rnd(i))%1;c.save();c.globalAlpha=k*(1-u)*.95;ci(x+(rnd(i+4)-.5)*w*(.4+u*1.4),y-u*h,r*(.45+u),col,5);c.restore()}}
function chispas(x,y,t,k,col=YEL,n=9,d=150){if(k<=0||k>=1)return;for(let i=0;i<n;i++){const a=i/n*6.283;c.beginPath();c.moveTo(x+Math.cos(a)*d*k*.55,y+Math.sin(a)*d*k*.55);c.lineTo(x+Math.cos(a)*d*k,y+Math.sin(a)*d*k);fs(null,16*(1-k)+4);fs(null,8*(1-k)+2,col)}}
function recuadro(x,y,r,k,f,txt,bg='#fff7e0',tb=INK){if(k<=0)return;c.save();c.translate(x,y);c.scale(back(k),back(k));ci(0,0,r+12,'#fff',9);c.save();c.beginPath();c.arc(0,0,r,0,7);c.clip();c.fillStyle=bg;c.fillRect(-r,-r,2*r,2*r);f();c.restore();c.restore();if(txt)tag(txt,x,y+r+20,42,k,tb)}
const nota=(s,x,y,tx,ty,k,bg=INK,sz=42)=>{if(k<=0)return;leader(x,y,tx,ty,k);tag(s,tx,ty,sz,k,bg)};
function cinta(t,DES,PIE,fin){const k=pr(t,DES[0],.3)*(1-pr(t,fin,.2));if(k<=0)return;const N=DES.length,n=Math.max(1,DES.filter(a=>t>=a).length),w=300+N*43;c.save();c.globalAlpha=k;rr(W/2-w/2,178,w,74,37,INK,5,'#fff');T('PIEZA '+n+' DE '+N,W/2-w/2+165,217,38,'#fff',{sw:0});for(let i=0;i<N;i++){const h=t>=PIE[i]-.2,b=h?1+.5*(1-pr(t,PIE[i]-.2,.4)):1;ci(W/2-w/2+322+i*43,215,15*b,h?YEL:i==n-1?'#fff':'#5a5470',0)}c.restore()}
function enviar(t,a,l1,l2,y=655){const k=pr(t,a,.35);if(k<=0)return;const ok=t>a+1.7,p=1-.08*Math.sin(3.14*pr(t,a+1.5,.3));c.save();c.translate(W/2,y);c.scale(back(k),back(k));rr(-440,-100,880,200,44,'#fff',8);rr(-410,-70,140,140,24,'#ff7a45',6);c.beginPath();c.moveTo(-362,-34);c.lineTo(-362,34);c.lineTo(-304,0);c.closePath();fs('#fff',4);T(l1,-105,-32,42,INK,{sw:0});T(l2,-105,28,42,INK,{sw:0});c.save();c.translate(268,0);c.scale(p,p);rr(-150,-52,300,104,52,ok?'#2fae55':'#3d86ff',6);T(ok?'¡ENVIADO!':'ENVIAR',0,4,46,'#fff',{sw:0});c.restore();c.restore()}
// reloj de temperatura del tablero
function aguja(x,y,r,v,t=0){ci(x,y,r+14,'#fff',8);ci(x,y,r,'#1d1826',0);c.lineCap='butt';for(const[a,b,col]of[[0,.25,'#3aa0dd'],[.25,.75,'#f4f1e6'],[.75,1,RED]]){c.beginPath();c.arc(x,y,r*.8,3.5+a*2.42,3.5+b*2.42);c.lineWidth=r*.12;c.strokeStyle=col;c.stroke()}T('F',x-r*.62,y+r*.2,r*.26,'#8fd8ff',{sw:0});T('C',x+r*.62,y+r*.2,r*.26,'#ff7a5c',{sw:0});const a=3.5+clamp(v)*2.42+(v>.92?Math.sin(t*40)*.03:0);c.beginPath();c.moveTo(x-Math.cos(a)*r*.15,y-Math.sin(a)*r*.15);c.lineTo(x+Math.cos(a)*r*.72,y+Math.sin(a)*r*.72);fs(null,r*.08,RED);ci(x,y,r*.11,'#e9e6f2',0);T('TEMP',x,y+r*.55,r*.2,'#fff',{sw:0})}
// personajes. y = mentón
function cara(x,y,s,o={}){const pi=o.piel||'#e0a878';c.save();c.translate(x,y);c.scale(s,s);c.rotate(o.ang||0);
 rr(-24,-14,48,46,12,pi,6);ci(-84,-72,18,pi,6);ci(84,-72,18,pi,6);c.beginPath();c.ellipse(0,-76,82,92,0,0,7);fs(pi,7);
 if(o.lentes){rr(-66,-104,60,40,12,'#14162b',5);rr(6,-104,60,40,12,'#14162b',5);c.beginPath();c.moveTo(-8,-90);c.lineTo(8,-90);fs(null,7,'#14162b')}
 else for(const q of[-1,1]){c.beginPath();c.ellipse(q*32,-84,18,21,0,0,7);fs('#fff',5);ci(q*32+(o.mira||0)*7,-82,9,INK,0);c.beginPath();const d=o.enojo?12:o.susto?-10:0;c.moveTo(q*52,-116-(o.susto?8:0));c.lineTo(q*14,-116+d);fs(null,9)}
 c.beginPath();c.ellipse(0,-58,15,12,0,0,7);fs(pi,5);
 if(o.bigote){P([[-46,-34],[-20,-56,0,-46],[20,-56,46,-34],[20,-30,0,-38],[-20,-30,-46,-34]]);fs('#4a3324',5)}
 const b=o.boca||0;if(o.triste){c.beginPath();c.arc(0,-6,24,3.6,5.8);fs(null,8)}else if(b>.05){c.beginPath();c.ellipse(0,-24,24,6+18*b,0,0,7);fs('#7a2a22',5)}else{c.beginPath();c.arc(0,-46,30,.5,2.64);fs(null,8)}
 if(o.gorro){P([[-86,-104],[-88,-186,0,-190],[88,-186,86,-104],[0,-126,-86,-104]]);fs(o.gorro,7);P([[-90,-108],[0,-140,90,-108],[60,-90,0,-104],[-60,-90,-90,-108]]);fs(o.gorro,6)}
 else if(o.pelo){P([[-88,-80],[-100,-190,0,-186],[100,-190,88,-80],[70,-130,0,-136],[-70,-130,-88,-80]]);fs(o.pelo,7)}
 c.restore()}
function torso(x,y,s,col,o={}){c.save();c.translate(x,y);c.scale(s,s);P([[-60,10],[-140,24,-158,110],[-170,330],[170,330],[158,110],[140,24,60,10],[0,50,-60,10]]);fs(col,8);if(o.overol){P([[-86,60],[-80,330],[80,330],[86,60],[60,60],[56,130],[-56,130],[-60,60]]);fs(o.overol,7)}c.restore()}
function brazo(ax,ay,bx,by,cx,cy,w,manga,piel,mano=1){c.lineCap='round';const t=(x0,y0,x1,y1,col,w)=>{for(const[l,k]of[[w+13,INK],[w,col]]){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=l;c.strokeStyle=k;c.stroke()}};t(bx,by,cx,cy,piel,w*.8);t(ax,ay,bx,by,manga,w);if(mano){ci(cx,cy,w*.62,piel,6);const a=Math.atan2(cy-by,cx-bx);for(let i=0;i<4;i++){const q=a-.55+i*.36;t(cx+Math.cos(q)*w*.45,cy+Math.sin(q)*w*.45,cx+Math.cos(q)*w*1.0,cy+Math.sin(q)*w*1.0,piel,w*.2)}}}
function globo(s,x,y,k,px,py,sz=50){if(k<=0)return;const L=s.split('|');c.save();c.translate(x,y);c.scale(back(k),back(k));c.font=`900 ${sz}px Montserrat`;const w=Math.max(...L.map(q=>c.measureText(q).width))+70,h=L.length*sz*1.2+44;P([[px-x-0,py-y],[-40,h/2-14],[40,h/2-14]]);fs('#fff',8);rr(-w/2,-h/2,w,h,36,'#fff',8);c.fillStyle='#fff';c.fillRect(-36,h/2-20,72,14);L.forEach((q,i)=>T(q,0,(i-(L.length-1)/2)*sz*1.2+3,sz,INK,{sw:0}));c.restore()}
// fondo de patio
function patio(par=0,suelo=1480,noche=0){c.fillStyle=grad(0,-400,0,suelo,noche?'#243059':'#7fd0ee',noche?'#59639a':'#c9eef5');c.fillRect(-3000,-3000,9000,3000+suelo);for(let i=0;i<9;i++){const x=-1500+i*520-par*.3,y=120+rnd(i)*260;c.fillStyle='rgba(255,255,255,.8)';for(let j=0;j<4;j++){c.beginPath();c.ellipse(x+j*70,y+(j%2)*-22,74,38,0,0,7);c.fill()}}
 for(let i=0;i<12;i++){const x=-1500+i*430-par*.5;rr(x-20,760,40,420,10,'#8a5a34',7);for(let j=0;j<4;j++)ci(x+(rnd(i*3+j)-.5)*230,700-rnd(i+j)*180,130+rnd(i+j*7)*50,['#4fa35a','#5cb168'][j%2],7)}
 for(let i=0;i<34;i++)rr(-1700+i*156-par,860+rnd(i)*22,150,suelo-920,10,['#e0a567','#d99a5b','#cf8f50'][i%3],6);for(const y of[960,1230])rr(-1800-par,y,5600,34,6,'#a86a35',6);
 c.fillStyle='#8fca6b';c.fillRect(-3000,suelo-70,9000,200);c.fillStyle='#5c628f';c.fillRect(-3000,suelo-20,9000,3000);c.lineWidth=6;c.strokeStyle=INK;c.beginPath();c.moveTo(-3000,suelo-20);c.lineTo(6000,suelo-20);c.stroke();for(let i=0;i<20;i++)rr(-1800+i*330-((par*1.4)%330),suelo+120,190,22,6,'#fff3c4',0)}
// el auto del Maykol visto de lado, mirando a la izquierda. 900 px por unidad, frente en x=0
const CO=(xc,yc,u=900,su=1480)=>[(2.28-xc)*u,su-yc*u];
function coupe(t,{rueda=0,corte=1,chofer=1,cara2={}}={}){const p=CO,az='#3d86ff';
 const far=p(1.42,.42);ci(far[0],far[1],378,'#1b1d33',9);ci(far[0],far[1],260,'#8b95a5',7);
 // carrocería trasera
 P([p(1.0,.36),p(1.0,1.075),p(-1.75,1.08),[...p(-2.12,1.07),...p(-2.18,.9)],p(-2.2,.42),p(-2.1,.36)]);fs(az,11);
 P([p(1.0,1.08),p(.35,1.55),[...p(.2,1.68),...p(0,1.69)],p(-.6,1.7),[...p(-.85,1.7),...p(-1.0,1.6)],p(-1.75,1.08)]);fs('#23305f',11);P([p(.36,1.56),p(.02,1.77),p(-.82,1.77),p(-1.1,1.58),[...p(-.85,1.68),...p(-.6,1.69)],p(0,1.68),[...p(.2,1.67),...p(.36,1.56)]]);fs(az,9);
 if(chofer){const h=p(.1,1.28);c.save();P([p(.9,1.09),p(.33,1.52),p(-.5,1.64),p(-.5,1.09)]);c.fillStyle='#bfe9f7';c.fill();c.clip();torso(h[0],h[1]+70,1.05,'#f4f1e6');cara(h[0],h[1]+60,1.1,{gorro:'#e8372c',lentes:1,...cara2});c.restore();P([p(.9,1.09),p(.33,1.52),p(-.5,1.64),p(-.5,1.09)]);fs(null,9)}
 rr(...p(-.5,1.68),70,560,8,az,8);c.beginPath();c.moveTo(...p(.85,1.05));c.lineTo(...p(.85,.45));c.moveTo(...p(-.62,1.05));c.lineTo(...p(-.62,.5));fs(null,7);rr(...p(-.35,.9),190,34,16,'#141833',6);rr(...p(1.1,.42),2700,80,20,'#141833',8);
 const r2=p(-1.38,.42);ci(r2[0],r2[1],420,'#11142b',9);ci(r2[0],r2[1],378,'#1b1d33',9);ci(r2[0],r2[1],270,'#c9d0da',8);c.save();c.translate(...r2);c.rotate(-rueda);for(let i=0;i<10;i++){c.rotate(.6283);rr(-20,60,40,190,10,'#4b5266',5)}c.restore();ci(r2[0],r2[1],50,'#8b95a5',7);
 // frente cortado: marco amarillo
 const M=[[6,1352],[-14,1200],[-6,880],[20,700,430,592],[1152,500],[1152,1352]];P(M);fs('#ffc928',10);const N=[[40,1318],[22,1196],[30,890],[56,730,440,626],[1120,538],[1120,1318]];P(N);fs(grad(0,540,0,1318,'#a9d6e4','#8fc3d4'),8);
 for(let i=0;i<3;i++)rr(-24,980+i*62,44,40,8,'#141833',6);rr(-26,790,60,110,18,'#fffbe0',7)}

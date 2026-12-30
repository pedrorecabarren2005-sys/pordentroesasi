window.SIN_CORTE=1;
const nube=(x,y,k)=>{if(k<=0)return;c.save();c.translate(x,y);c.scale(k,k);for(const f of[INK,'#ffffff']){c.fillStyle=f;const e=f==INK?11:0;for(const[a,b,r]of[[-190,10,105],[-80,-60,120],[70,-65,125],[190,0,110],[80,55,115],[-80,60,115]]){c.beginPath();c.arc(a,b,r+e,0,7);c.fill()}for(const[a,b,r]of[[-190,190,38],[-235,265,22]]){c.beginPath();c.arc(a,b,r+e,0,7);c.fill()}}
 c.save();c.translate(0,-40);c.scale(1.15,1.15);const L=(f)=>{c.fillStyle=f;c.fill();c.lineWidth=7;c.strokeStyle=INK;c.stroke()};c.beginPath();c.ellipse(0,32,48,42,0,0,7);L('#ffd84a');c.beginPath();c.arc(12,-24,34,0,7);L('#ffd84a');c.beginPath();c.moveTo(44,-30);c.lineTo(72,-18);c.lineTo(44,-8);c.closePath();L('#ff8a1e');c.beginPath();c.arc(20,-30,6,0,7);c.fillStyle=INK;c.fill();c.restore();T('¿MUERDE?',0,92,74,'#e8372c',{sw:0});c.restore()};
const sello=(txt,x,y,sz,t0,t,t1)=>{if(t<t0||t>t1)return;const k=Math.min(1,(t-t0)/.12),s=2.2-1.2*k;c.save();c.globalAlpha=k;c.translate(x,y);c.rotate(-.16);c.scale(s,s);c.font=`900 ${sz}px Montserrat`;const w=c.measureText(txt).width+80;c.lineWidth=26;c.strokeStyle='#ffffff';c.fillStyle='#ffffff';rr(-w/2,-sz*.8,w,sz*1.6,24,'#ffffff',0);c.lineWidth=14;c.strokeStyle='#d8261c';c.beginPath();c.roundRect(-w/2,-sz*.8,w,sz*1.6,24);c.stroke();T(txt,0,6,sz,'#d8261c',{sw:0});c.restore()};
const D=t=>{c.drawImage(E3.draw(t,{}),0,0);const K=E3.K,Z=E3.Z,S=K.S;const v=(a,b)=>t>=a&&t<b?Math.min(1,(t-a)/.16,(b-t)/.1):0;
 if(Z=='A')gritazo(t,K.hu+.12,'¡IIIAAAH!',2,{x:560,y:1180,d:.8,col:'#ffd21f'});
 sello('RECHAZADO',540,1430,118,K.ja+.02,t,S[2]-.12);
 if(Z=='P')gritazo(t,K.al+.27,'¡PÍO!',0,{x:640,y:1330,d:.6,col:'#ffd21f'});
 if(Z=='C3')nube(800,610,.8*back(Math.min(1,Math.max(0,(t-K.pa-.1)/.3))));
 if(Z=='D'&&t>S[4]-.32){c.fillStyle=`rgba(255,255,255,${Math.min(1,(t-S[4]+.32)/.24)})`;c.fillRect(0,0,1080,1920)}
 const f=t-S[4]+.06;if(f>=0&&f<.3){c.fillStyle=`rgba(255,255,255,${1-f/.3})`;c.fillRect(0,0,1080,1920)}
 if(Z=='E1')gritazo(t,K.bu+.02,'¡BURRODÓZER!',1,{y:300,d:1.32,col:'#ffd21f'});
 if(Z=='E2')gritazo(t,K.b[0]+.1,'¡BRRRRUUUM!',2,{y:1540,d:1.05,col:'#ffd21f'});
 if(Z=='E3')gritazo(t,K.b[1]+.14,'¡IIIIAAAAH!',1,{y:1560,d:.8,col:'#ff9a3d'});
 if(Z=='E4')gritazo(t,K.b[2]+.15,'¡PERMISOOOO!',2,{y:1500,d:1.2,col:'#ffd21f'});
 if(Z=='F1'){gritazo(t,S[5]-.05,'¡ÑIIIIC!',1,{y:1240,d:.7,col:'#ffd21f'});nube(800,620,.82*back(Math.min(1,Math.max(0,(t-K.pe+.35)/.3))))}
 if(Z=='F2'){if(t<K.no+3.2)for(let i=0;i<4;i++)gritazo(t,K.no+.9+i*.62,['¡TUT!','¡TUUUT!','¡YA PO!','¡TUUUUT!'][i],i%2,{x:[330,400,330,430][i],y:[820,1240,760,1270][i],d:.55,col:'#ffffff'});const k=v(K.no+1.25,99);if(k>0){tag('MÁNDASELO AL MÁS PORFIADO',540,1600,64,k,INK,'#ffd21f')}}};
const SC=TL.scenes.map(()=>D);const KW={petroleo:'#ffb84d',humo:'#c9b8ff',mentira:'#ff7a6a',pensar:'#8fe3ff',nadie:'#ffd21f'};const SIN_SUB=[[4,norm(TL.words.find(q=>q.s==4).w)]];

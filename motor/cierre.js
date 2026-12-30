// ---------- subtítulos ----------
let GR=[];(()=>{let g=[];const fl=()=>{if(g.length)GR.push(g);g=[]};TL.words.forEach((w,i)=>{const p=g[g.length-1];if(p&&(p.s!==w.s||/[.,:?!]$/.test(p.w)||g.length>=4||g.map(x=>x.w).join(' ').length+w.w.length>17))fl();g.push(w)});fl()})();
function subs(t){if(window.SIN_LETRA)return;let i=GR.findIndex((g,i)=>t>=g[0].t-.03&&(i+1>=GR.length||t<GR[i+1][0].t-.03));if(i<0)return;const g=GR[i];const e=TL.scenes[g[0].s].b+.3;if(t>e||SIN_SUB.some(x=>g[0].s==x[0]&&norm(g[0].w)==x[1]))return;
 let sz=84;c.font=`900 ${sz}px Montserrat`;const sp=24;let ws=g.map(w=>c.measureText(w.w).width),tw=ws.reduce((a,b)=>a+b,0)+sp*(g.length-1);if(tw>930){sz*=930/tw;c.font=`900 ${sz}px Montserrat`;ws=g.map(w=>c.measureText(w.w).width);tw=ws.reduce((a,b)=>a+b,0)+sp*(g.length-1)}
 let x=(W-tw)/2;g.forEach((w,j)=>{const k=pr(t,w.t-.03,.13);if(k>0){c.save();c.globalAlpha=clamp(k*2);c.translate(x+ws[j]/2,330+(1-k)*16);const s=lerp(.8,1,back(k));c.scale(s,s);T(w.w,0,0,sz,(window.HABLA&&w.h&&w.h!='N'?HABLA[w.h]:KW[norm(w.w)])||'#fff',{sw:sz*.27});c.restore()}x+=ws[j]+sp})}
const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.appendChild(cv);const main=cv.getContext('2d',{willReadFrequently:true});
// VIVO2D (window.VIVO2D=1 en escenas.js): cámara que respira, empujón y temblor en cada golpe de sonido, y estela de movimiento en lo rápido.
let EV=null;const eventos=()=>{if(EV)return EV;EV=[];for(const q of window.SON||[]){try{const t=at(q[1],q[2],0)+(q[3]||0);if(isFinite(t))EV.push([t,q[0]==='golpe'?1:q[0]==='error'?.55:q[0]==='metal'?.4:.0,q[0]])}catch(e){}}EV.sort((x,y)=>x[0]-y[0]);return EV};
const camara2d=(t,s0)=>{let z=(window.E3?1.03:1.012)+.018*(1-Math.exp(-Math.max(0,t-s0)*.55)),x=5*Math.sin(t*.9)+3*Math.sin(t*1.7+1),y=4*Math.sin(t*1.1+.6)+2*Math.sin(t*2.3),r=.0022*Math.sin(t*.75);
 const e=pr(t,s0,.5);z+=.05*(1-out(e));for(const[a,f]of eventos()){const u=t-a;if(!f||u<0||u>.6)continue;const m=f*Math.exp(-u*8);z+=.022*m;x+=13*m*Math.sin(u*68);y+=10*m*Math.cos(u*57);r+=.006*m*Math.sin(u*50)}return{z,x,y,r}};
const mundo2d=t=>{const S=TL.scenes.map((s,i)=>i?s.a-.17:0);let i=S.length-1;while(t<S[i])i--;
 const d=.2,k=i&&!window.SIN_CORTE?pr(t,S[i],d):1,V=window.VIVO2D,cm=(f,s0)=>{c.save();if(V){const q=camara2d(t,s0);c.translate(540+q.x,900+q.y);c.rotate(q.r);c.scale(q.z,q.z);c.translate(-540,-900)}f();c.restore()};
 if(k<1){cm(()=>SC[i-1](t),S[i-1]);c.save();const e=ez(k);c.beginPath();c.rect(0,H*(1-e),W,H*e+2);c.clip();c.translate(0,H*(1-e)*.35);cm(()=>SC[i](t),S[i]);c.restore();c.fillStyle=YEL;c.fillRect(0,H*(1-e)-14,W,14)}
 else cm(()=>SC[i](t),S[i])};
let acu=null;const rapido=t=>{const S=TL.scenes;if(S.some(s=>t>s.a-.25&&t<s.a+.35))return true;return eventos().some(([a])=>t>a-.22&&t<a+.32)};
window.draw=t=>{c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 if(window.VIVO2D&&!window.E3&&rapido(t)){acu=acu||document.createElement('canvas');acu.width=W;acu.height=H;const g=acu.getContext('2d'),n=4;for(let j=0;j<n;j++){c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;mundo2d(Math.max(0,t+(j-(n-1)/2)*(.5/30/n)*1.6));g.globalAlpha=1/(j+1);g.drawImage(cv,0,0)}c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(acu,0,0)}
 // ESTELA3D=[[desde,hasta],...] en escenas.js: 7 muestras por cuadro en esos tramos (7 veces más lento de dibujar)
 else if(window.E3&&(window.ESTELA3D||[]).some(([a,b])=>t>=a&&t<b)){acu=acu||document.createElement('canvas');acu.width=W;acu.height=H;const g=acu.getContext('2d'),n=7;for(let j=0;j<n;j++){c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;mundo2d(Math.max(0,t+(j/(n-1)-.5)*.6/30));g.globalAlpha=1/(j+1);g.drawImage(cv,0,0)}c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(acu,0,0)}
 else mundo2d(t);
 if(window.LUZ2D&&BG.luz){c.globalCompositeOperation='soft-light';c.drawImage(BG.luz,0,0);c.globalCompositeOperation='source-over'}
 c.drawImage(BG.noise,0,0);subs(t)};
window.shot=(t,q=.93)=>{draw(t);return cv.toDataURL('image/jpeg',q).slice(23)};
window.init=async()=>{await document.fonts.load('900 60px Montserrat');initBG();BG.luz=mk(W,H,()=>{c.fillStyle=grad(0,0,W,H,'rgba(255,240,200,.75)','rgba(255,255,255,.08)','rgba(20,20,90,.6)');c.fillRect(0,0,W,H)});return true};

// IMPACTOS=[[t,x,y],...] en escenas.js (máximo 1 por video, en el golpe más fuerte): congela 3 cuadros en negativo con líneas al punto (x,y), y al soltar tiembla y alcanza el tiempo real. No corre el audio.
if(window.IMPACTOS){const _d=window.draw,az=n=>{const x=Math.sin(n*127.1+3)*43758.5;return x-Math.floor(x)};let ic=null;window.draw=t=>{const q=IMPACTOS.find(([a])=>t>=a-.001&&t<a+.5);if(!q)return _d(t);const[a,x=540,y=960]=q,u=t-a,F=Math.round(u*30);
 if(F>=3){const k=Math.min(1,(u-.1)/.2);_d(a+(t-a)*k*k*(3-2*k));const m=26*Math.exp(-(F-3)/3.2);if(m<.8)return;ic=ic||document.createElement('canvas');ic.width=W;ic.height=H;ic.getContext('2d').drawImage(cv,0,0);main.setTransform(1.03,0,0,1.03,-16+m*(az(F)-.5)*2,-29+m*(az(F+50)-.5)*2);main.drawImage(ic,0,0);main.setTransform(1,0,0,1,0,0);return}
 _d(a);ic=ic||document.createElement('canvas');ic.width=W;ic.height=H;ic.getContext('2d').drawImage(cv,0,0);const g=main;g.setTransform(1,0,0,1,0,0);g.filter='invert(1) grayscale(1) contrast(1.6)';g.drawImage(ic,0,0);g.filter='none';
 for(let i=0;i<54;i++){const h=az(i+F*71)*6.283,r=330+170*az(i*3+F*13),w=(i%3?.009:.03)*(.6+az(i+9)),R=2300;g.beginPath();g.moveTo(x+Math.cos(h)*r,y+Math.sin(h)*r);g.lineTo(x+Math.cos(h-w)*R,y+Math.sin(h-w)*R);g.lineTo(x+Math.cos(h+w)*R,y+Math.sin(h+w)*R);g.closePath();g.fillStyle=i%2?'#ffffff':'#0b0c1a';g.fill()}}}

// GANCHO (guion.json "gancho":{a,d,txt:[l1,l2],y?,col?}): arranque en frío. Muestra d segundos del momento más loco del mismo video, sin subtítulos, con texto gigante desde el cuadro 0 (también sirve de portada), y sale con un destello.
window.shotG=(u,G,q=.93)=>{window.SIN_LETRA=1;window.draw(G.a+u);window.SIN_LETRA=0;const g=main,d=G.d,F=Math.round(u*30);let b=window._gb=window._gb||document.createElement('canvas');b.width=W;b.height=H;b.getContext('2d').drawImage(cv,0,0);
 const z=1.02+.05*u/d+(u>d*.5?.1:0)+.05*Math.exp(-Math.max(0,u-d*.5)*14)*(u>d*.5?1:0),cx=G.x||540,cy=G.cy||1050;g.setTransform(z,0,0,z,cx-cx*z,cy-cy*z);g.drawImage(b,0,0);g.setTransform(1,0,0,1,0,0);c=main;c.globalAlpha=1;
 const L=G.txt;L.forEach((s,j)=>{let sz=150;c.font=`900 ${sz}px Montserrat`;sz=Math.min(sz,sz*930/c.measureText(s).width);const k=u<.001?1:1+.09*Math.exp(-u*9)*Math.cos(u*26);c.save();c.translate(540,(G.y||330)+(j?sz*1.02:0));c.rotate(-.025);c.scale(k,k);T(s,0,0,sz,j==L.length-1?(G.col||'#ffd21f'):'#ffffff',{sw:sz*.3});c.restore()});
 const w=(u-(d-.14))/.14;if(w>0){c.fillStyle=`rgba(255,255,255,${Math.min(1,w)})`;c.fillRect(0,0,W,H)}return cv.toDataURL('image/jpeg',q).slice(23)};

// ---------- subtítulos ----------
let GR=[];(()=>{let g=[];const fl=()=>{if(g.length)GR.push(g);g=[]};TL.words.forEach((w,i)=>{const p=g[g.length-1];if(p&&(p.s!==w.s||/[.,:?!]$/.test(p.w)||g.length>=4||g.map(x=>x.w).join(' ').length+w.w.length>17))fl();g.push(w)});fl()})();
function subs(t){let i=GR.findIndex((g,i)=>t>=g[0].t-.03&&(i+1>=GR.length||t<GR[i+1][0].t-.03));if(i<0)return;const g=GR[i];const e=TL.scenes[g[0].s].b+.3;if(t>e||SIN_SUB.some(x=>g[0].s==x[0]&&norm(g[0].w)==x[1]))return;
 let sz=84;c.font=`900 ${sz}px Montserrat`;const sp=24;let ws=g.map(w=>c.measureText(w.w).width),tw=ws.reduce((a,b)=>a+b,0)+sp*(g.length-1);if(tw>930){sz*=930/tw;c.font=`900 ${sz}px Montserrat`;ws=g.map(w=>c.measureText(w.w).width);tw=ws.reduce((a,b)=>a+b,0)+sp*(g.length-1)}
 let x=(W-tw)/2;g.forEach((w,j)=>{const k=pr(t,w.t-.03,.13);if(k>0){c.save();c.globalAlpha=clamp(k*2);c.translate(x+ws[j]/2,330+(1-k)*16);const s=lerp(.8,1,back(k));c.scale(s,s);T(w.w,0,0,sz,KW[norm(w.w)]||'#fff',{sw:sz*.27});c.restore()}x+=ws[j]+sp})}
const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.appendChild(cv);const main=cv.getContext('2d',{willReadFrequently:true});
window.draw=t=>{c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 const S=TL.scenes.map((s,i)=>i?s.a-.17:0);let i=S.length-1;while(t<S[i])i--;
 const d=.2,k=i&&!window.SIN_CORTE?pr(t,S[i],d):1;
 if(k<1){c.save();SC[i-1](t);c.restore();c.save();const e=ez(k);c.beginPath();c.rect(0,H*(1-e),W,H*e+2);c.clip();c.translate(0,H*(1-e)*.35);SC[i](t);c.restore();c.fillStyle=YEL;c.fillRect(0,H*(1-e)-14,W,14)}
 else{c.save();SC[i](t);c.restore()}
 if(window.LUZ2D&&BG.luz){c.globalCompositeOperation='soft-light';c.drawImage(BG.luz,0,0);c.globalCompositeOperation='source-over'}
 c.drawImage(BG.noise,0,0);subs(t)};
window.shot=(t,q=.93)=>{draw(t);return cv.toDataURL('image/jpeg',q).slice(23)};
window.init=async()=>{await document.fonts.load('900 60px Montserrat');initBG();BG.luz=mk(W,H,()=>{c.fillStyle=grad(0,0,W,H,'rgba(255,240,200,.75)','rgba(255,255,255,.08)','rgba(20,20,90,.6)');c.fillRect(0,0,W,H)});return true};

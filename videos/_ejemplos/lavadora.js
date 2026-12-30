// Ejemplo de Lavadora y RayosX: copiar como escena3d.js. Cerrada, barrido de rayos X, lava, centrifuga desbalanceada, por atrás y cortada (11 s).
/*piezas*/window.Escena=THREE=>{const E=Tres(THREE,{SS:1.35}),{T,S,cam}=E,X=Exagera(E),MU=Mundo(E);MU.taller();const LV=Lavadora(E),VJ=Modelo(E,'clothes_dryer',{alto:4.25});
const BX=new T.Box3().setFromObject(VJ.grupo).getCenter(new T.Vector3());const ez=u=>{u=X.cl(u);return u*u*(3-2*u)},IN=u=>u<=0?0:u>=1?u-.5:u*u*u-u*u*u*u/2,A=2.4,K=[[0,.5,4.1,15,2.1],[A-.01,-1.5,3.9,14,2.1],[A,-2,4.2,14.8,2.1],[A+1.7,.6,3.6,13.4,2.1],[A+2.9,0,2.9,9.8,2.1],[A+4.0,0,2.9,13.2,2.1],[A+5.0,.4,3,13.6,2.1],[A+6.0,1,3,11.8,1.9],[A+6.9,1,3,11.8,1.9],[A+7.6,0,2.8,10.3,2],[11.5,0,2.7,9.4,1.95]];
E.draw=t=>{const an=t<A,u=t-A;LV.g.visible=!an;VJ.grupo&&(VJ.grupo.visible=an);const cor=u>6.9;
 const AN=u=>3.4*(u+A)+13*(IN((u-2.7)/.9)*.9-IN((u-5.6)/.8)*.8),ang=AN(u),ce=ez((u-2.9)/.6)*(1-ez((u-6.3)/.6)),de=ez((u-3.1)/.4)*(1-ez((u-5.6)/.6));
 VJ.pose(null,0,{x:-BX.x*.94+BX.z*.34+.02*Math.sin(t*40),y:an?0:-50,z:0,giro:-.35+.1*t});
 const w=de*ce,gi=.022*Math.sin(ang)*w;LV.g.rotation.set(0,u<4.6?-.38+.38*ez((u-1.6)/1):cor?-1.2-.25*ez((u-6.9)/1.8):2.75*ez((u-4.6)/1.1),gi);LV.g.position.set(.1*w*Math.sin(t*2.6)+.03*w*Math.cos(ang),Math.abs(Math.sin(gi))*1.35,0);
 LV.corte(cor);LV.rx.pon(cor?0:ez((u-.6)/1.0));LV.pon({t,ang,centri:ce,giroC:AN(u<4.6?2.9:6.9),desb:de,agua:.42*(1-ez((u-2.4)/.5))+(cor?.3:0),calor:cor?ez((u-7.4)/.5):0});
 let k=0;while(k<K.length-2&&t>=K[k+1][0])k++;const f=ez((t-K[k][0])/(K[k+1][0]-K[k][0])),C=K[k].map((v,i)=>v+(K[k+1][i]-v)*f),j=.02*w;cam.position.set(C[1]+j*Math.sin(ang*1.3),C[2]+j*Math.cos(ang*1.7),C[3]);cam.lookAt(0,C[4],0);E.foco.value=C[3]*1.15;return E.frame()};return E};

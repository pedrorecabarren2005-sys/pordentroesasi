// El escenas.js que pone las etiquetas está en auto_entero.escenas.js
// Ejemplo de AutoEntero: copiar como escena3d.js. Auto cerrado, rayos X de adelante hacia atrás, sistemas de a uno, acercamiento a la caja y vuelta (12 s).
/*piezas*/window.Escena=THREE=>{const E=Tres(THREE,{SS:1.35}),{T,S,cam}=E,X=Exagera(E),MU=Mundo(E);MU.taller();const A=window.AE=AutoEntero(E);E.sol.position.set(5,10,4);
const ez=u=>{u=X.cl(u);return u*u*(3-2*u)},IN=u=>u<0?0:u<1?u*u/2:u-.5;
// cámara [t, x,y,z, mirarX,mirarY,mirarZ, lente]
const K=[[0,12.6,4.4,5.6,.15,.95,.05,29],[2.3,11.6,5.6,4.6,.15,.95,.05,29],[4.2,9.6,7.2,3.4,.1,.8,.05,29],[5.5,4.8,2.7,1.3,1.55,.45,.05,30],[6.8,4.4,2.3,-.7,1.55,.45,0,29],[7.5,2.8,1.2,-1.85,1.53,.4,-.3,26],[8.9,2.35,1.05,-1.85,1.52,.4,-.32,25],[9.45,.6,4.4,-2.7,1.0,.5,-.1,30],[10.2,-8.2,7.5,-2.7,-.25,.85,0,32],[12,-9.1,6.9,-2.2,-.25,.85,0,32]];
const SI=[[4.0,5.0,['motor','aire']],[5.0,6.2,'motor'],[6.2,6.9,'frio'],[6.9,9.5,['caja','traccion']],[9.5,10.7,'escape'],[10.7,11.5,'combustible']];
E.draw=t=>{let k=0;while(k<K.length-2&&t>=K[k+1][0])k++;const u=X.cl((t-K[k][0])/(K[k+1][0]-K[k][0])),n=K.length,c=i=>K[Math.max(0,Math.min(n-1,i))];
 // curva suave que pasa por todas las claves, sin frenar en cada una
 const C=K[k].map((_,i)=>{if(!i)return 0;const a=c(k-1),b=c(k),d=c(k+1),e=c(k+2),h=d[0]-b[0],m1=k?(d[i]-a[i])/(d[0]-a[0]):0,m2=k<n-2?(e[i]-b[i])/(e[0]-b[0]):0,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b[i]+(u3-2*u2+u)*h*m1+(-2*u3+3*u2)*d[i]+(u3-u2)*h*m2});
 const r=-2.1*IN(t-1.2);let q=null,f=0;for(const[a,b,s]of SI)if(t>=a&&t<b){q=s;const pega=x=>SI.some(w=>Math.abs(w[x?0:1]-(x?b:a))<.01);f=(pega(0)?1:ez((t-a)/.25))*(pega(1)?1:1-ez((t-b+.2)/.2))}
 const cerca=t>6.9&&t<9.4;A.rx.pon(ez((t-2.3)/1.3));A.rxRuedas.pon(ez((t-2.6)/1.1));A.auto.carro.visible=!(t>5.3&&t<9.3);A.auto.ruedas.forEach(w=>w.visible=!(t>5.3&&t<9.3));A.rxCaja.pon(ez((t-7.2)/.9));
 A.G.electrico.visible=!(t>7.1&&t<9.3);A.sistema(q,f);A.pon({t,rueda:-r*(cerca?1:1),marcha:3,flujo:ez((t-3.6)/.5)*(t>7.1&&t<9.3?0:1),dir:t>10?.28*Math.sin((t-10)*2.4):0});
 cam.position.set(C[1],C[2],C[3]);cam.fov=C[7];cam.near=.05;cam.updateProjectionMatrix();cam.lookAt(C[4],C[5],C[6]);const D=Math.hypot(C[1]-C[4],C[2]-C[5],C[3]-C[6]);E.foco.value=Math.max(6,D*1.3);E.post.uniforms.g.value=1.35*(D>5?.85:1.15);return E.frame()};E.A=A;return E};

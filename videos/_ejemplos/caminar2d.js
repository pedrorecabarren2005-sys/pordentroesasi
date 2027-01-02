// Ejemplo de escenas.js con Actor2D caminando y corriendo (guion.json con "kit":1). Ella va mirando el celular, se asusta y se devuelve corriendo; la cámara la sigue.
const KW={},SIN_SUB=[];
const ana=Actor2D({peinado:'cola',polera:'#ff7a45'}),s=1.02;
const VA=[[0,-80],[3,800],[3.85,800],[6.2,-1500,'corre']],GE=[[-1,'celu'],[3.35,'susto'],[4,'miedo']];
window.PASOS=[[VA,s,'paso',1]]; // python3 motor/render.py carpeta pasos -> los sonidos quedan en guion.json
const SC=[t=>{const X=Actor2D.sigue(VA,t,s)-540;patio(X/1.2,1500);c.save();c.translate(-X,0);ana.dibuja(t,GE,{va:VA,y:1560,s,cosa:'celular'});c.restore()}];

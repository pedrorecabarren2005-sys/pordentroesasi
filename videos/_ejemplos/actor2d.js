// Ejemplo de escenas.js con el actor 2D (guion.json debe llevar "kit":1). Una hoja con los 14 gestos y, desde el segundo 3, dos personajes que se responden.
const KW={},SIN_SUB=[];
const ana=Actor2D({peinado:'cola',polera:'#ff7a45'}),may=Actor2D({peinado:'gorro',lentes:1,polera:'#f4f1e6',pelo:'#2b2028',semilla:3});
const SC=[t=>{patio(0,1500);
 if(t<3)return Actor2D.gestos.forEach((g,i)=>{const x=140+(i%4)*267,y=430+Math.floor(i/4)*470;ana.dibuja(t,[[0,'calma'],[1.2,g]],{x,y,s:.47});T(g,x,y+34,34,'#fff')});
 // el que habla y el que reacciona: la reacción cae 0,1 a 0,2 s después de lo que la provoca
 may.dibuja(t,[[0,'orgullo'],[4,'apunta',{gx:.6}],[5.6,'pillo'],[7,'susto']],{x:300,y:1560,s:.95,habla:habla(t)});
 ana.dibuja(t,[[0,'calma',{gx:-.4,px:-.6}],[4.2,'duda',{gx:-.4,px:-.6}],[5.8,'plancha'],[6.8,'enojo',{gx:-.4,px:-.7}]],{x:790,y:1560,s:.9})}];

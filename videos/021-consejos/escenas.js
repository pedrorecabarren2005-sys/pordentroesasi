window.SIN_CORTE=1;const A=at;
const K={ace:A(0,'aceite'),freno:A(0,'revisas'),fr:A(0,'frenos,'),rueda:A(0,'inflas'),neu:A(0,'neumáticos,'),lava:A(0,'lavas'),dom:A(0,'domingos,'),cera:A(0,'echas'),ce:A(0,'cera,'),lejos:A(0,'estacionas'),le:A(0,'lejos,'),nad:A(0,'nadie'),raya:A(1,'igual'),ray:A(1,'rayar'),sup:A(1,'supermercado?'),sig:I(2),mas:A(2,'consejos')};
K.ch=[K.raya+.35,K.ray+.75];K.cara=K.sup+.75;K.grito=K.sup+1.0;
K.cam=[[K.ace-.9,.8,'aceite'],[K.freno-.3,.01,'freno'],[K.rueda-.3,.01,'rueda'],[K.lava-.3,.01,'lava'],[K.cera-.3,.01,'cera'],[K.lejos-.35,.01,'lejos'],[K.raya-.45,.01,'raya'],[K.cara-.2,.01,'cara']];
const D=t=>c.drawImage(E3.draw(t,K),0,0);
const ck=(s,t,a,b,n)=>{const k=on(t,a,b);tag('✓ '+s,W/2,1620,s.length>15?56:72,k,VER)};
const SC=[t=>{D(t);ck('ACEITE A TIEMPO',t,K.ace-.2,K.freno-.3);ck('FRENOS REVISADOS',t,K.freno,K.rueda-.3);ck('NEUMÁTICOS',t,K.rueda,K.lava-.3);ck('LAVADO CADA DOMINGO',t,K.lava,K.cera-.3);ck('CON CERA',t,K.cera,K.lejos-.35);ck('BIEN LEJOS',t,K.le-.5,I(1)-.1);if(t>K.le-.4&&t<I(1)-.15){const[x,y]=E3.proj(0,2.3,0);const k=pr(t,K.le-.4,.3);c.save();c.translate(x,y-40-12*Math.abs(Math.sin(t*6)));c.scale(back(k),back(k));arrow(0,-170,1.5708,150,56,RED,1);T('AQUÍ',0,-215,58,'#fff');c.restore()}},
t=>{D(t);tag('IGUAL TE LO VAN A RAYAR',W/2,1620,64,pr(t,K.ray-.1,.3)*(1-pr(t,K.cara-.25,.1)),RED);if(t>K.cara-.2)tag('EN EL SÚPER',W/2,1620,90,pr(t,K.cara-.1,.3),RED)},
t=>{D(t);tag('+ CONSEJOS AUTOMOTRICES',W/2,1620,62,pr(t,K.mas-.3,.3),VER);tag('SÍGUEME',W/2,1470,96,pr(t,K.sig-.1,.3),'#1d5b6e',YEL);tag('@pordentroesasi',W/2,440,54,pr(t,K.sig,.3),'#1d5b6e',YEL)}];
const KW={aceite:YEL,frenos:YEL,neumaticos:YEL,domingos:YEL,cera:YEL,lejos:YEL,rayar:'#ff7a5c',supermercado:'#ff7a5c',sigueme:YEL,consejos:YEL};const SIN_SUB=[];

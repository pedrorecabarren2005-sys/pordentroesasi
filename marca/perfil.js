window.perfil=()=>{const k=document.createElement('canvas');k.width=k.height=1080;c=k.getContext('2d');const X=540,Y=540,R=385;
 let g=c.createRadialGradient(X,Y,120,X,Y,760);g.addColorStop(0,'#2f8a9c');g.addColorStop(1,'#0c2a3a');c.fillStyle=g;c.fillRect(0,0,1080,1080);
 for(let i=0;i<24;i++){c.save();c.translate(X,Y);c.rotate(i*Math.PI/12);P([[0,0],[-52,-900],[52,-900]]);c.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(255,255,255,0)';c.fill();c.restore()}
 ci(X+14,Y+24,R+16,'rgba(0,0,0,.28)',0);
 // planeta por fuera
 ci(X,Y,R,grad(X-R,Y-R,X+R,Y+R,'#6fd0f2','#2f93cf','#1c5f9c'),20);
 c.save();c.beginPath();c.arc(X,Y,R-9,0,7);c.clip();const L='#7cc142',D='#4f9a35';
 P([[150,330],[230,250,330,240],[420,215,470,290],[440,350,380,365],[390,430,310,450],[300,520,240,500],[170,440,150,330]]);fs(L,10);
 P([[250,620],[330,560,430,610],[500,650,470,730],[430,770,440,850],[380,930,330,860],[300,780,270,730],[215,690,250,620]]);fs(L,10);
 P([[640,830],[720,790,800,820],[790,900,690,930],[620,900,640,830]]);fs(L,10);
 P([[180,560],[200,540,215,565],[210,600,185,595]]);fs(L,8);
 c.globalAlpha=.35;P([[200,330],[260,280,330,275]],false);fs(null,14,'#dff7b0');P([[300,630],[350,600,400,625]],false);fs(null,14,'#dff7b0');c.globalAlpha=1;
 c.restore();
 // corte
 const a0=-1.72,a1=.42,wd=(r,f,lw)=>{c.beginPath();c.moveTo(X,Y);c.arc(X,Y,r,a0,a1);c.closePath();fs(f,lw)};
 wd(R,'#8a5230',18);wd(R-48,'#e8372c',12);wd(R-128,'#ff7d26',12);wd(R-208,'#ffc928',12);
 for(let i=0;i<9;i++){const a=a0+.18+i*.22,r=R-88;ci(X+Math.cos(a)*r,Y+Math.sin(a)*r,9+rnd(i)*9,'#ff8a6c',0)}
 for(let i=0;i<10;i++){const a=a0+.12+i*.2;ci(X+Math.cos(a)*(R-25),Y+Math.sin(a)*(R-25),6+rnd(i)*4,'#c08a5c',0)}
 c.beginPath();c.moveTo(X+Math.cos(a0)*R,Y+Math.sin(a0)*R);c.lineTo(X,Y);c.lineTo(X+Math.cos(a1)*R,Y+Math.sin(a1)*R);fs(null,20);
 // engranaje al centro
 const n=8,ro=196,ri=150,p=[];for(let i=0;i<n;i++){const a=i*2*Math.PI/n-.2,w=Math.PI/n;for(const[r,d]of[[ri,-.62],[ro,-.40],[ro,.40],[ri,.62]])p.push([X+Math.cos(a+d*w)*r,Y+Math.sin(a+d*w)*r])}
 P(p);fs(grad(X-190,Y-190,X+190,Y+190,'#ffffff','#cdd5e0','#8b95a5'),20);
 ci(X,Y,104,'#241f2a',0);ci(X,Y,96,'#2b2635',0);
 P([[X+22,Y-88],[X-52,Y+16],[X-6,Y+16],[X-24,Y+88],[X+54,Y-20],[X+8,Y-20]]);fs('#ffc928',10,'#241f2a');
 c.globalAlpha=.5;c.beginPath();c.arc(X,Y,R-34,3.5,4.15);fs(null,20,'#fff');c.globalAlpha=1;
 return k.toDataURL('image/png').slice(22)};

"""python3 marca/portada3d.py videos/NNN segundo "LINEA 1" "LINEA 2" "ETIQUETA" -> marca/portadas/NNN.png (cuadro 3D con título)"""
import sys,os,base64
a=sys.argv[1:];C=a[0].rstrip('/');sys.argv=['render.py',C,'nada'];src=open('motor/render.py').read().split("def tramo")[0].replace('__file__',"'motor/render.py'");exec(src)
with sync_playwright() as p:
    g=pagina(p);d=g.evaluate("""([t,x,y,z])=>{c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const tg=tag,ld=leader;tag=()=>{};leader=()=>{};if(typeof D!=='undefined')D(+t);else{let i=TL.scenes.length-1;while(i&&TL.scenes[i].a>+t)i--;SC[i](+t)}tag=tg;leader=ld;c.drawImage(BG.noise,0,0);
      const q=(s,Y,m,col)=>{c.font='900 100px Montserrat';T(s,540,Y,Math.min(m,100*940/c.measureText(s).width),col)};q(x,345,170,'#fff');q(y,520,190,YEL);tag(z,540,1500,66,1,RED);tag('@pordentroesasi',540,1640,48,1,'#1d5b6e',YEL);return cv.toDataURL('image/png').slice(22)}""",a[1:5])
    o='marca/portadas/'+os.path.basename(C)+'.png';open(o,'wb').write(base64.b64decode(d));print(o)

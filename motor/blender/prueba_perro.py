import sys,time;sys.path.insert(0,'/home/claude/pordentroesasi/motor/blender')
from kit import *;from perro import *
F='/home/claude/pordentroesasi/videos/051-se-vende/letra.ttf'
def mundo():
    limpio();import kit;kit._M.clear();ajusta(648,1152,int(sys.argv[2]) if len(sys.argv)>2 else 24,.15);cielo('#3f8fe0','#a9d8f5','#e6f3e0',1.0);luz('SUN',(0,0,5),(math.radians(48),0,math.radians(120)),5,'#fff0d2',ang=.02);a=luz('AREA',(6,-4,4),(0,0,0),110,'#ffffff',4);mira(a,(0,0,.8))
    caja((120,120,.1),mat('#6fae3c',.95,ruido=('#5d9a33',.5,.5)),None,(0,0,-.051),r=.01);caja((120,2.6,.03),mat('#6b6d74',.85,ruido=('#5c5e65',3,.5)),None,(0,0,0),r=.005)
    for i in range(-9,12):caja((1.1,.09,.004),mat('#f4d23c',.7),None,(i*2.2,0,.017),r=.001)
    for s in(-1,1):caja((120,.22,.12),mat('#d8d5cc',.85),None,(0,s*1.42,.03),r=.03)
    pasto(60000,26,16,(-4,0),lambda x,y:abs(y)<1.6,col='#6fb040',alto=.17)
    for k,(x,y,h) in enumerate(((-6,5.2,4.4),(-11,-5.5,5),(-14,6.5,5.4),(-4,9,5),(-19,-8,6),(1,6.5,4.2),(-9,-9,5.5))):arbol(x,y,h,('#5fa03a','#7ab84a','#4a8a30'),sem=k+3)
    for x,y,c in((-9.5,3.9,'#f2d7a8'),(-15.5,3.9,'#e8a79a'),(-12,-4.6,'#a8d0e6')):
        caja((4,2.6,2.6),mat(c,.8),None,(x,y+(1.6 if y>0 else -1.6),1.3),r=.05);b=caja((4.5,3.2,1.3),mat('#b5483a',.7),None,(x,y+(1.6 if y>0 else -1.6),3.2),r=.05,techo=(.75,.05,0));s=1 if y>0 else -1;caja((.8,.06,1.5),mat('#c8392e',.4,coat=.6),None,(x-.8,y+.28*s,.78),r=.02);caja((1,.06,.9),mat('#bfe3f5',.1,coat=1),None,(x+.9,y+.28*s,1.45),r=.02)
    for i in range(26):
        for s in(-1,1):caja((.13,.05,.75),mat('#ffffff',.6),None,(1.5-i*.6,s*3.2,.38),r=.012,techo=(.6,1,0))
    for s in(-1,1):caja((16,.04,.08),mat('#ffffff',.6),None,(-6,s*3.24,.5),r=.01)
def saca(r):
    C.scene.render.filepath=r;t=time.time();bpy.ops.render.render(write_still=True);print('SEG',r,round(time.time()-t,1),flush=True)
q=sys.argv[1]
if '1' in q:
    mundo();perro((-.6,0,.0),0,largo=1.9,patas=False,trasero_ruedas=True,panza=.03,cab=dict(boca=.75,mira=(-.5,.1),parp=.2,oreja=.1),gcab=(0,.1,-.5));camara((4.2,-3.5,1.15),(.28,-.02,.84),50,(1.0,0,1.2),3.2);saca('/tmp/sal1.png')
if '2' in q:
    mundo();perro((-1.9,0,.0),0,largo=5.4,alza=.32,camion=True,ejes=[-2.5,-1.9,-1.3,.2,2.25],patas=False,cab=dict(boca=1,mira=(-.4,.1),parp=.1,oreja=.75,gorra='#1f4fa8'),gcab=(0,.1,-.38));camara((6.1,-3.0,1.95),(.95,-.12,1.12),50,(1.3,0,1.5),4.0);saca('/tmp/sal2.png')

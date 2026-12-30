import sys;sys.path.insert(0,'/home/claude/pordentroesasi/motor/blender')
from kit import *;from gente import *;from camioneta import *;import time
F='/tmp/f.ttf'
limpio();ajusta(720,1280,40,.1)
cielo('#6f8fc4','#f2b98a','#ffd9a0',.85)
luz('SUN',(0,0,5),(math.radians(74),0,math.radians(128)),5.2,'#ffc27a',ang=.03)
a=luz('AREA',(6,-4,4),(0,0,0),170,'#ffe6cc',4);mira(a,(0,0,1))
# suelo
def camino(x,y):return abs(y+x*.0)<1.9 and x>-40 or False
g=caja((120,120,.1),mat('#6f7d3c',.95,ruido=('#8f7a42',.35,.48)),None,(0,0,-.05),r=.01);caja((120,3.7,.02),mat('#b98f62',.95,ruido=('#9a744c',2.2,.5)),None,(0,0,.0),r=.005)
pasto(60000,16,14,(-1,0),lambda x,y:abs(y)<1.75+.18*math.sin(x*3)+.1*math.sin(x*7.3),alto=.2)
pasto(60000,44,34,(-14,0),lambda x,y:abs(y)<1.8,alto=.3,sem=4)
t=camioneta((0,.1,0),0)
# cartel
ca=caja((.02,.62,.36),mat('#c79a63',.9,tela=60),t,(.665,-.26,1.36),(0,-.24,0),r=.006);texto('SE VENDE',.118,mat('#1c1b1d',.8),ca,(.012,0,.02),(PI/2,0,PI/2),F).data.offset=.0035
persona((1.25,-1.62,0),math.radians(-4),polera='#d9d0bf',chaleco=None,pant='#3f5573',zap='#5a3a26',manos=[(.12,.5,1.12),(.06,-.25,.72)],cab=dict(pelo='#3b2519',triste=1,parp=.3,mira=(.75,-.55)),gcab=(.05,.13,.18),cierra=(.05,.45),alto=1.05)
# arboles, cerco, poste, cerros
r=random.Random(5)
for k,(x,y,h) in enumerate(((-9,6.5,4.6),(-13,-6.5,5.4),(-17,8,6),(-6,9.5,4.8),(-22,-9,6.6),(-26,5,7),(-12,12,6),(-19,3.6,5))):arbol(x,y,h,sem=k+2)
for i in range(16):
    x=2.5-i*1.8;caja((.11,.11,1.05),mat('#8a6a48',.95),None,(x,2.7,.5),(0,.03*r.gauss(0,1),0),r=.015)
for z in(.45,.85):caja((32,.05,.1),mat('#94724e',.95),None,(-12.5,2.62,z),r=.012)
for x,y,s,h in((-60,-22,22,11),(-68,14,28,15),(-56,40,20,9),(-70,-48,24,12)):esfera(s,mat('#8c93ad',1),None,(x,y,-2),s=(1,1,h/s))
ce=camara((6.0,-3.75,1.5),(.62,-.62,1.08),50,(1.3,-1.6,1.5),2.0)
C.scene.render.filepath=sys.argv[1] if len(sys.argv)>1 else '/tmp/prueba.png'
t0=time.time();bpy.ops.render.render(write_still=True);print('SEG',time.time()-t0)

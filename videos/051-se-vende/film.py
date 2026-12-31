"""SE VENDE. python3 film.py hoja t1 t2 ... -> /tmp/sv/h_*.png | python3 film.py toma ID [salto] -> /tmp/sv/ID/0001.png (12 dibujos por segundo)"""
import sys,os,time,json;sys.path.insert(0,'/home/claude/pordentroesasi/motor/blender')
from kit import *;from gente import *;from camioneta import *
AQ=os.path.dirname(os.path.abspath(__file__));TL=json.load(open(AQ+'/tiempos.json'));S=[(s['a'],s['b']) for s in TL['scenes']];TOT=TL['total'];F=AQ+'/letra.ttf';FPS=12
W,H=648,1152
import soundfile as sf,numpy as np
VZ,SR=sf.read(AQ+'/voz.wav');ENV=np.sqrt(np.convolve(VZ**2,np.ones(1400)/1400,'same'));ENV=np.clip(ENV/np.percentile(ENV[ENV>.02],82),0,1)
QU='AHBHCHVVPPPH'
def habla(t,q):
    for i,(a,b) in enumerate(S):
        if QU[i]==q and a-.05<=t<b:return float(ENV[min(len(ENV)-1,int((t+.04)*SR))])
    return 0
cl=lambda x:max(0,min(1,x));sm=lambda x:cl(x)**2*(3-2*cl(x));pr=lambda t,a,d:sm((t-a)/d);mx=lambda a,b,k:a+(b-a)*k
def parp(t,n=0,b=.14):
    u=(t+n*1.37)%2.9;return 1 if u<.15 else b
# ---- gente
def hijo(t,pos,giro,mirada=(0,0),gcab=(0,0,0),manos=None,pa=None,triste=1,cha=0,**k):
    b=habla(t,'H');return persona(pos,giro,polera='#d9d0bf',pant='#3f5573',zap='#5a3a26',manos=manos,cab=dict(pelo='#3b2519',triste=triste,parp=parp(t,1,.2) if pa is None else pa,mira=mirada,boca=b*.9),gcab=(gcab[0],gcab[1]+.05*b,gcab[2]),alto=k.pop('alto',1.05),incl=.015*math.sin(t*2.2),**k)
G={'A':dict(polera='#4f6b4a',pant='#4a4238',zap='#2c2320',piel='#c98f66',cab=dict(pelo='#241812',gorro='#24406b',barba=True)),
'B':dict(polera='#d9694f',pant='#e8dcc6',zap='#8a4a3a',piel='#e3ad86',cab=dict(pelo='#7a3b22',largo=True)),
'C':dict(polera='#6b5a9a',pant='#2c3040',zap='#e8e4da',piel='#c08660',cab=dict(pelo='#17120f',audif=True)),
'V':dict(polera='#8f7a58',pant='#55504a',zap='#3a2a20',piel='#dba583',panza=.03,cab=dict(pelo='#e6e2da',bigote=True,gorro='#6a5a48'))}
def otro(t,q,pos,giro,mira=(0,0),gcab=(0,0,0),manos=None,triste=-.6,alto=1.0,**k):
    g=dict(G[q]);c=dict(g.pop('cab'));b=habla(t,q);c.update(triste=triste,parp=parp(t,2,.1),mira=mira,boca=b);return persona(pos,giro,cab=c,gcab=(gcab[0]+.03*math.sin(t*3),gcab[1]+.07*b,gcab[2]),manos=manos,alto=alto,incl=.02*math.sin(t*2.6+1),**g,**k)
def papa(t,pos,giro,mira=(0,0),pa=None,gcab=(0,0,0),manos=None,triste=-1,alto=1.08,boca=None,**k):
    b=habla(t,'P') if boca is None else boca;return persona(pos,giro,polera='#a8412f',pant='#3a4458',zap='#3a2a20',piel='#c9906a',panza=.035,chaleco='#4a5a3f',cab=dict(pelo='#2a1c14',bigote=True,gorro='#c8a24a',triste=triste,parp=parp(t,3,.06) if pa is None else pa,mira=mira,boca=b),gcab=(gcab[0],gcab[1]+.06*b,gcab[2]),manos=manos,alto=alto,incl=.015*math.sin(t*2),**k)
# ---- mundos
LUZ={'manana':(('#7fb0e0','#cfe4ee','#ffe9c8',1.0),(58,0,140),4.6,'#ffe6c0'),'dia':(('#5f9ee0','#bfdcf0','#e8eedc',1.1),(38,0,118),4.8,'#fff3dc'),'tarde':(('#6f9ad0','#e8d2b0','#ffdba0',1.0),(62,0,128),5.0,'#ffd9a0'),'sol':(('#6f8fc4','#f2b98a','#ffd9a0',.85),(74,0,128),5.2,'#ffc27a'),'noche':(('#16264f','#34559a','#5a6aa0',.6),(50,0,60),1.3,'#a9c4ff')}
def luces(n,relleno=170):
    c,r,e,k=LUZ[n];cielo(*c[:3],c[3]);luz('SUN',(0,0,5),tuple(math.radians(q) for q in r),e,k,ang=.03);a=luz('AREA',(6,-4,4),(0,0,0),relleno*(.25 if n=='noche' else 1),'#ffe6cc' if n!='noche' else '#9db8ff',4);mira(a,(0,0,1))
def campo(cerca=1):
    caja((160,160,.1),mat('#6f7d3c',.95,ruido=('#8f7a42',.35,.48)),None,(0,0,-.05),r=.01);caja((160,3.7,.02),mat('#b98f62',.95,ruido=('#9a744c',2.2,.5)),None,(0,0,.0),r=.005)
    if cerca:
        ev=lambda x,y:abs(y)<1.75+.18*math.sin(x*3)+.1*math.sin(x*7.3);pasto(45000,16,14,(-1,0),ev,alto=.2);pasto(38000,44,34,(-14,0),lambda x,y:abs(y)<1.8,alto=.3,sem=4)
    for k,(x,y,h) in enumerate(((-9,6.5,4.6),(-13,-6.5,5.4),(-17,8,6),(-6,9.5,4.8),(-22,-9,6.6),(-12,12,6),(-19,3.6,5))):arbol(x,y,h,sem=k+2)
    r=random.Random(5)
    for i in range(16):caja((.11,.11,1.05),mat('#8a6a48',.95),None,(2.5-i*1.8,2.7,.5),(0,.03*r.gauss(0,1),0),r=.015)
    for z in(.45,.85):caja((32,.05,.1),mat('#94724e',.95),None,(-12.5,2.62,z),r=.012)
    lomas()
def lomas(col='#8c93ad'):
    r=random.Random(9)
    for i in range(16):esfera(20,mat(['#8c93ad','#a3a6bb'][i%2] if col=='#8c93ad' else col,1),None,(-74-18*(i%2),-95+i*12.5+r.random()*6,-3),s=(.7,1.0,.36+.26*r.random()+.16*(i%2)))
def cartel(p,pos=(.665,-.26,1.36),rot=(0,-.24,0)):
    ca=caja((.02,.62,.36),mat('#c79a63',.9,tela=60),p,pos,rot,r=.006);texto('SE VENDE',.118,mat('#1c1b1d',.8),ca,(.012,0,.02),(PI/2,0,PI/2),F);return ca
CAM1=((8.0,-4.75,1.75),(2.12,-1.32,1.27),60,(2.4,-1.5,1.5),2.6);CAM2=((3.75,-2.75,1.72),(1.22,-1.5,1.5),62,(1.3,-1.6,1.6),1.8)
# asientos dentro de la cabina alta: chofer y=+.36, copiloto y=-.36
CAB=((4.15,-.12,2.02),(0,0,1.76),55,(.2,0,1.8),2.8)
def f_ext(q,mx_=None):
    def f(t):
        c=habla(t,'H');m=1.15 if q!='B' else 1.0
        hijo(t,(1.95,-1.95,0),math.radians(6),mirada=(.6,-.05) if habla(t,q)else(.3,-.2),gcab=(0,.02,-.1),manos=[(.1,.33,.78),(.07,-.27,.72)])
        g=.5+.5*math.sin(t*4);b=habla(t,q);mano={'A':[(.1,.3,.72),(.33,-.2,1.05+.05*g)],'B':[(.24,.12,1.12+.03*g),(.24,-.12,1.12+.03*g)],'C':[(.1,.3,.72),(.36,-.26,1.02+.07*g)],'V':[(.12,.27,.75),(.26,-.05,1.1)]}[q]
        otro(t,q,(2.95,-1.0,0),math.radians(-92),mira=(-.7,.05),gcab=(0,.03,-.1),manos=mano,alto=m)
    return f
def f_cerca(e=0):
    def f(t):
        b=habla(t,'H')
        if e==9:
            u=t-SH['h2'][0];hijo(t,(1.05,-1.62,0),math.radians(-14),mirada=(mx(.5,-.9,pr(t,SH['h2'][0]+.7,.5)),mx(0,-.35,pr(t,SH['h2'][0]+.7,.5))),gcab=(0,.1*pr(u,.7,.5),.34*pr(u,.8,.7)),manos=[(.1,.33,.78),(.07,-.27,.72)],pa=1 if .5<u<.66 else .28)
        else:
            m=[(.1,.33,.78),(.12+.12*b,-.2,.95+.12*b)] if e==0 else [(.05,.27,1.42),(.07,-.27,.72)] if e==1 else [(.12,.16,1.0+.05*b),(.12,-.16,1.0+.05*b)]
            hijo(t,(1.05,-1.62,0),math.radians(-14),mirada=(.6*math.sin(t*2.6+e*2),-.1+.1*math.sin(t*3)),gcab=(.05*math.sin(t*3+e),.03,.12*math.sin(t*2.1+e)),manos=m)
    return f
def f_puerta(t):
    a=SH['i'][0];g=math.sin((t-a)*7)*pr(t,a+.2,.4);papa(t,(.35,-1.42,0),math.radians(-48),mira=(.1,-.1),gcab=(.05,.04,.05),manos=[(.1,.36,.98),(.12,-.42+.05*g,1.62+.03*abs(g))])
def nino(t,pos,giro,alto=.72,**k):
    return persona(pos,giro,polera='#e3b23c',pant='#3f5573',zap='#5a3a26',alto=alto,piel='#dba583',**k)
def manejando(t,am=0):return [(.42,.15+am,1.02),(.42,-.15+am,1.02)]
def f_radio(t):
    b=math.sin(t*2*PI*1.6);h=habla(t,'P');papa(t,(-.13,.36,.44),0,mira=(-.5,.05),pa=1 if b<.35 else .02,gcab=(.09*b,.02,-.12),manos=[(.4,.14,1.02),(.4,-.2,1.05+.05*abs(b))],alto=.84,boca=max(h,.25+.35*abs(math.sin(t*9))),piernas=False)
    nino(t,(-.1,-.36,.62),0,alto=.72,manos=[(.12,.36,1.62+.12*abs(b)),(.12,-.36,1.62+.12*abs(math.cos(t*PI*1.6)))],cab=dict(pelo='#3b2519',triste=-1,parp=.95 if b>.2 else .12,boca=.35+.4*abs(math.sin(t*8)),mira=(.4,.1)),gcab=(-.12*b,0,.14),piernas=False)
def f_freno(t):
    a=SH['k'][0];fr=pr(t,a+.15,.12)*(1-pr(t,a+.45,.5));persona((-.12+.05*fr,.36,.47),0,polera='#e3b23c',piel='#dba583',alto=.8,manos=[(.4,.17,1.05),(.4,-.17,1.05)],incl=.22*fr,cab=dict(pelo='#3b2519',triste=.4,parp=.02,mira=(0,-.1),boca=.45*fr),gcab=(0,-.05,.04*math.sin(t*5)),piernas=False)
    papa(t,(-.13+.05*fr,-.36,.44),0,mira=(.8,-.05),gcab=(0,.03,.42),manos=[(.3,.26,1.02+.04*math.sin(t*4)),(.2,-.25,.85)],alto=.84,incl=.2*fr if fr else None) if 0 else papa(t,(-.13+.06*fr,-.36,.44),0,mira=(.7,-.05),gcab=(0,.03,.42),manos=[(.3,.3,1.05+.04*math.sin(t*4)),(.2,-.25,.85)],alto=.84,piernas=False)
def f_solo(t):
    a,b=SH['l'];u=t-a;m=pr(u,.5,.4)*(1-pr(u,1.4,.4));v=pr(u,2.2,.7);hijo(t,(-.13,.36,.44),0,mirada=(mx(mx(0,-.4,m),-.75,v),mx(mx(-.35,-.7,m),-.15,v)),gcab=(0,.1+.05*m,-.12*m-.5*v),manos=[(.4,.17,1.05),(mx(.4,.42,m),mx(-.17,-.34,m),mx(1.05,.92,m))],alto=.84,pa=1 if 3.6<u<3.85 else mx(.3,.36,v),triste=mx(1,.15,pr(u,3.9,.6)),piernas=False)
def f_cartel(t):
    a,b=SH['m'];u=t-a;k=pr(u,.25,.45);s=pr(u,.95,.8);g=grupo(None,(0,0,0));cartel(g,(.665+.25*s,-.26-.95*s,1.36+.1*s),(0,-.24,-.35*s));x=mx(-1.05,-.55,k)-.95*s;p=(.70+.25*s,x,1.40+.1*s);tubo([(p[0]+.35,p[1]-.7,p[2]-.45),(p[0]+.1,p[1]-.42,p[2]-.08),(p[0],p[1]-.09,p[2])],[.075,.06,.05],mat('#d9d0bf',.85,tela=140));mano(None,'#d9a07a',(p[0],p[1]-.05,p[2]),(0,0,PI/2),.55).scale=(1.35,)*3
def f_hija(t):
    b=habla(t,'H');a=SH['n'][0];nina=persona((-.12,.36,.47),0,polera='#5fa08f',piel='#dba583',alto=.8,manos=[(.4,.17,1.05),(.4,-.17,1.05)],cab=dict(pelo='#3b2519',largo=True,triste=-1,parp=parp(t,4,.08),mira=(-.5*pr(t,a+2.1,.3),0),boca=.35*pr(t,a+2.3,.3)),gcab=(0,0,.03*math.sin(t*3)-.3*pr(t,a+2.1,.4)),piernas=False)
    persona((-.13,-.36,.44),0,polera='#6a7a8c',piel='#d29a74',panza=.03,manos=[(.3,.3,1.05+.04*math.sin(t*4)),(.2,-.25,.85)],cab=dict(pelo='#9a948c',bigote=True,triste=-1,parp=parp(t,3,.2),mira=(.7,-.05),boca=b),gcab=(0,.03+.05*b,.42),alto=.84,piernas=False)
def nada(t):pass
a=[s[0] for s in S];T=[0,a[1]-.12,a[2]-.12,a[3]-.12,a[4]-.12,a[5]-.12,a[6]-.12,a[7]+1.75,a[8]-.18,a[9]-.18,a[10]-.18,a[11]-8.0,a[11]-2.75,a[11]-.45,a[11]+3.0,TOT]
ID=['a','b','c','d','e','f','g','h2','i','j','k','l','m','n','o'];SH={k:(T[i],T[i+1]) for i,k in enumerate(ID)}
# mundo, camara, actores, recorte (x0,x1,y0,y1 desde abajo) de lo que se mueve; None = todo
def m_ext(l):
    def f():luces(l);campo();cartel(camioneta((0,.1,0),0))
    return f
def m_puerta():luces('sol',240);campo();camioneta((0,.1,0),0,nueva=1)
RODAR=[]
def m_cab(l,nueva=0,rueda=1,radio=0,cart=0):
    def f():
        luces(l,120);w=grupo();ant=set(D.objects);caja((160,160,.1),mat('#6f7d3c',.95,ruido=('#8f7a42',.35,.48)),None,(0,0,-.05),r=.01);caja((160,3.7,.02),mat('#b98f62',.95,ruido=('#9a744c',2.2,.5)),None,(0,0,.0),r=.005)
        lomas('#8c93ad' if l!='noche' else '#33405f')
        for i in range(10):
            for s in(-1,1):
                n=set(D.objects);bx=-4-i*4.6+(s>0)*2.1;arbol(bx,s*(4.3+i%3*.7),4.4+i%4*.5,sem=i*2+(s>0),hojas=1900);RODAR.append((bx,[o for o in D.objects if o not in n]))
        g=camioneta((0,0,0),0,alta=.5,nueva=nueva,vidrio=0,radio=radio)
        if cart:cartel(g,(.6,-.43,1.42)).scale=(.8,.6,.8)
        if l=='noche':luz('POINT',(.33,-.02,1.33),(0,0,0),2.2,'#ffb45a',.08);luz('AREA',(1.9,.5,2.7),(0,0,0),30,'#b9ccff',1).rotation_euler=(.6,.9,0)
        else:
            x=luz('AREA',(2.6,0,2.9),(0,0,0),70,'#ffe6cc',1.6);mira(x,(0,0,1.8))
    return f
def m_final():luces('sol',60);campo()
def f_final(t):
    a=SH['o'][0];x=.5-(t-a)*2.5;y=.05*math.sin(t*1.1);bo=.012*math.sin(t*19);n=set(D.objects);camioneta((x,y,bo),PI,alta=.5,vidrio=0);z=dict(piernas=False)
    persona((x+.13,y+.36,.44+bo),PI,polera='#6a7a8c',piel='#d29a74',panza=.03,cab=dict(pelo='#9a948c'),alto=.84,**z);persona((x+.12,y-.36,.47+bo),PI,polera='#5fa08f',piel='#dba583',cab=dict(pelo='#3b2519',largo=True),alto=.8,**z)
E1=(.02,.98,.12,.80)
TOMA={'a':(m_ext('manana'),CAM1,f_ext('A'),E1),'b':(m_ext('manana'),CAM2,f_cerca(0),(.0,1,0,.86)),'c':(m_ext('dia'),CAM1,f_ext('B'),E1),'d':(m_ext('dia'),CAM2,f_cerca(1),(.0,1,0,.86)),'e':(m_ext('tarde'),CAM1,f_ext('C'),E1),'f':(m_ext('tarde'),CAM2,f_cerca(2),(.0,1,0,.86)),'g':(m_ext('sol'),CAM1,f_ext('V'),E1),'h2':(m_ext('sol'),CAM2,f_cerca(9),(.0,1,0,.86)),
'i':(m_puerta,((4.6,-4.6,1.35),(.25,-.75,1.15),50,(.35,-1.42,1.5),2.4),f_puerta,(.05,.95,.1,.85)),
'j':(m_cab('tarde',1),CAB,f_radio,None),'k':(m_cab('sol',1),CAB,f_freno,None),'l':(m_cab('noche',0,0,1,1),CAB,f_solo,(.0,1,.2,.8)),
'm':(lambda:(luces('noche',500),campo(0),camioneta((0,.1,0),0,radio=1),luz('AREA',(.0,0,1.76),(0,0,0),7,'#ffb45a',.4)),((2.9,-1.75,1.75),(.62,-.4,1.38),62,(.7,-.3,1.4),2.2),f_cartel,(0,1,0,1)),
'n':(m_cab('manana'),CAB,f_hija,None),'o':(m_final,((8.2,-.7,2.0),(-6,.25,1.75),50,(0,0,1.2),3.2),f_final,None)}
KK=['a']
def arma(k):
    KK[0]=k;limpio();import kit;kit._M.clear();RODAR.clear();ajusta(W,H,int(os.environ.get('M','8')),.1);m,c,f,r=TOMA[k];y=C.scene.cycles;y.max_bounces=3;y.diffuse_bounces=2;y.glossy_bounces=2;m();camara(c[0],c[1],c[2],c[3],c[4]);return f,r
def mueve(k,t):
    if k in 'jkn':
        for bx,L in RODAR:
            x=bx-(t-SH[k][0])*6.5
            while x<-50:x+=46
            for o in L:o.delta_location.x=x-bx
def dibuja(f,t,ruta,rec=None):
    mueve(KK[0],t);n=set(D.objects);f(t)
    s=C.scene.render;s.use_border=bool(rec);s.use_crop_to_border=False
    if rec:s.border_min_x,s.border_max_x,s.border_min_y,s.border_max_y=rec
    s.filepath=ruta;s.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)
    for o in [o for o in D.objects if o not in n]:
        d=o.data;D.objects.remove(o)
        if d and d.users==0:
            (D.meshes if isinstance(d,bpy.types.Mesh) else D.curves if isinstance(d,bpy.types.Curve) else None).remove(d)
if __name__=='__main__':
    os.makedirs('/tmp/sv',exist_ok=True)
    if sys.argv[1]=='hoja':
        for x in sys.argv[2:]:
            t=float(x);k=next(q for q in ID if SH[q][0]<=t<SH[q][1]);t0=time.time();f,r=arma(k);C.scene.render.resolution_percentage=int(os.environ.get('P','50'));dibuja(f,t,f'/tmp/sv/h_{t:05.2f}.png');print('HOJA',k,t,round(time.time()-t0,1),flush=True)
    if sys.argv[1]=='tomas':print({k:(round(a,2),round(b,2),round((b-a)*FPS)) for k,(a,b) in SH.items()})

    if sys.argv[1]=='toma':
        for k in sys.argv[2:]:
            o=f'/tmp/sv/{k}';os.makedirs(o,exist_ok=True);a,b=SH[k];N=round((b-a)*FPS)+1;f=None
            for i in range(N):
                p=f'{o}/{i:04d}.png'
                if os.path.exists(p):continue
                if f is None:f,rec=arma(k)
                t0=time.time();full=rec is None or not os.path.exists(o+'/0000.png');dibuja(f,a+i/FPS,o+'/_t.png',None if full else rec)
                if full:os.replace(o+'/_t.png',p)
                else:
                    from PIL import Image,ImageFilter
                    A=Image.open(o+'/0000.png').convert('RGB');B=Image.open(o+'/_t.png').convert('RGB');x0,x1,y0,y1=rec;q=16;M=Image.new('L',(W,H),0);M.paste(255,(int(x0*W)+(q if x0>0 else 0),int((1-y1)*H)+(q if y1<1 else 0),int(x1*W)-(q if x1<1 else 0),int((1-y0)*H)-(q if y0>0 else 0)));M=M.filter(ImageFilter.GaussianBlur(4));A.paste(B,(0,0),M);A.save(p+'.tmp','PNG');os.replace(p+'.tmp',p)
                print('CUADRO',k,i,N,round(time.time()-t0,1),flush=True)

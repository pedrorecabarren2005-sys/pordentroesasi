"""SALCHICAMION (Blender). python3 film.py hoja t...  |  toma a b c  |  tomas. 15 dibujos por segundo, 648x1152"""
import sys,os,json,time;R_='/home/claude/pordentroesasi';sys.path.insert(0,R_+'/motor/blender')
import perro as PE
from kit import *;from kit import _obj,_fin;from perro import masa,cadena,piel,cara,ruedita
import kit
from real import *;import real as REAL
A=os.path.dirname(os.path.abspath(__file__));F=A+'/letra.ttf';TL=json.load(open(A+'/tiempos.json'));S=[s['a'] for s in TL['scenes']];TOT=TL['total'];FPS=12;W,H=648,1152
w_=lambda s,k:[w['t'] for w in TL['words'] if w['s']==s][k]
T=[0,S[1]-.05,S[2]-.05,S[3]-.05,S[4]-.05,S[5]-.05,S[6]-.05,S[7]-.05,S[8]-.05,S[9]-.05,S[9]+3.1,S[10]-.05,S[11]-.05,S[12]-.05,TOT];ID='abcdefghijklmn';SH={k:(T[i],T[i+1]) for i,k in enumerate(ID)}
cl=lambda x:max(0,min(1,x));sm=lambda x:cl(x)**2*(3-2*cl(x));lerp=lambda a,b,u:a+(b-a)*u
def pop(u):  # aparece con rebote
    if u<=0:return 0.001
    return 1-math.exp(-7*u)*math.cos(15*u)*(1 if u<1 else 0)
def cae(u,h):  # cae desde h y rebota. u en segundos
    if u<0:return h
    t1=.22
    if u<t1:return h*(1-(u/t1)**2)
    v=u-t1;return abs(math.sin(v*15))*h*.09*math.exp(-9*v)
rz=lambda i,k=0:random.Random(i*7919+k*104729+5).random()
CR='#d5d3cf'
def oculta(o,si):
    o.hide_render=si
    for c in o.children:oculta(c,si)
def funde(g,nombre='f'):
    """une todas las piezas de un grupo en un solo objeto (rapido de repetir)"""
    C.view_layer.update();dg=C.evaluated_depsgraph_get();bm=bmesh.new();ms=[];inv=g.matrix_world.inverted();L=[]
    def ve(o):
        L.append(o)
        for c in o.children:ve(c)
    ve(g)
    for o in L:
        if o.type not in('MESH','CURVE','FONT'):continue
        me=D.meshes.new_from_object(o.evaluated_get(dg),depsgraph=dg);me.transform(inv@o.matrix_world);ix=[]
        for m in(list(me.materials) or [None]):
            if m not in ms:ms.append(m)
            ix.append(ms.index(m))
        for p in me.polygons:p.material_index=ix[min(p.material_index,len(ix)-1)]
        bm.from_mesh(me);D.meshes.remove(me)
    me=D.meshes.new(nombre);bm.to_mesh(me);bm.free()
    for m in ms:me.materials.append(m)
    o=D.objects.new(nombre,me);C.scene.collection.objects.link(o)
    for q in L:D.objects.remove(q)
    return o
def copia(o,p=None,pos=(0,0,0),rot=(0,0,0),s=1):
    q=D.objects.new('c',o.data);C.scene.collection.objects.link(q);q.parent=p;q.location=pos;q.rotation_euler=rot;q.scale=(s,)*3 if isinstance(s,(int,float)) else s;return q
def hornea():
    """aplica todos los retoques una vez para no recalcular en cada cuadro"""
    C.view_layer.update();dg=C.evaluated_depsgraph_get()
    for o in list(D.objects):
        if o.type=='MESH' and len(o.modifiers):
            me=D.meshes.new_from_object(o.evaluated_get(dg),depsgraph=dg);o.modifiers.clear();o.data=me
RU={}
def rueda_base(tipo):
    if tipo not in RU:
        g=grupo();ruedita(g,(0,0,0),.24,.15) if tipo=='chica' else (ruedita(g,(0,-.085,0),.26,.14),ruedita(g,(0,.085,0),.26,.14));o=funde(g);o.location=(0,0,-60);RU[tipo]=o
    return RU[tipo]
TRISTE=dict(boca=.1,mira=(-.45,-.35),parp=.3,ceja=1.6,oreja=0);FELIZ=dict(boca=1,mira=(-.3,.1),parp=.08,oreja=.2);SUSTO=dict(boca=.6,mira=(0,0),parp=-.0,ceja=.9,oreja=.1);PILLO=dict(boca=.35,mira=(-.7,.05),parp=.38,ceja=-1.0,oreja=0);EPICO=dict(boca=1,mira=(-.25,.05),parp=.2,ceja=-1.4,oreja=.75,gorra='#1f4fa8')
class Perro:
    def __init__(s,x0=-.95,x1=.95,alza=0,panza=.03,tras=None,del_=True,caras=(('n',FELIZ),),carro=False,ejes=None,camion=False,cola=True,torso=True,largo_tubo=False):
        s.g=g=grupo();s.cu=cu=grupo(g);z=s.z=.62+alza;s.x0,s.x1=x0,x1;s.M=M=piel(corte=z-.1,local=True);s.MC=MC=piel(corte=-.42,suave=.3,local=True);s.rue=[];s.CR=mat(CR,.14,1);NE=s.NE=mat('#1b1c20',.55)
        if torso:s.torso(x0,x1,z,panza,largo_tubo)
        s.cola=None
        if cola:s.cola=grupo(cu,(x0-.17,0,z+.1));masa([*cadena((0,0,0),(-.45,0,.4),.085,.03,10)],MC,s.cola,vox=.014)
        s.h=grupo(cu,(x1+.5,0,z+.78));s.ca={}
        for n,k in caras:s.ca[n]=cara(s.h,MC,**k)
        s.cual(caras[0][0]) if caras else None
        toro(.2,.035,mat('#c8281e',.25,coat=1),cu,(x1+.36,0,z+.42),(0,.62,0));esfera(.05,mat('#e8c23a',.2,1),cu,(x1+.56,0,z+.27))
        s.pd=[]
        if del_:
            for k in(-1,1):
                p=grupo(cu,(x1+.05,k*.17,z-.08));masa([*cadena((0,0,.02),(.03,k*.03,-(z-.08)+.1),.16,.085,8),(.1,k*.03,-(z-.08)+.07,.09,1.35,1,.75)],mat('#dc8c42',.42,sss=.12) if 0 else piel(corte=-.05,local=True),p);s.pd.append(p)
        s.pt=[]
        if tras=='flojas':
            for k in(-1,1):
                p=grupo(cu,(x0+.04,k*.2,z-.14));masa([*cadena((0,0,0),(.12,k*.12,-.2),.18,.1,6),*cadena((.12,k*.12,-.2),(.42,k*.2,-.24),.09,.075,6),(.46,k*.2,-.23,.085,1.35,1,.8)],piel(corte=-.02,local=True),p);s.pt.append(p)
        s.carro=None
        if carro:s.haz_carro()
        if ejes:s.ejes(ejes)
        if camion:s.camion(ejes)
    def torso(s,x0,x1,z,panza,tub,p=None):
        p=p or s.cu;n=max(12,int((x1-x0)*9));B=[]
        cu=[(x1+.08,0,z+.02,.33),*cadena((x1+.18,0,z+.18),(x1+.4,0,z+.52),.23,.19,6)]
        if tub:
            m=max(4,int((x1-x0)*2.2));tubo([(x0+(x1+.1-x0)*i/m,0,z-.0) for i in range(m+1)],[.3+.022*math.sin(i*1.7) for i in range(m+1)],s.M,p);masa([*cadena((x1-.7,0,z),(x1,0,z),.29,.3,8),*cu],s.M,p);masa([(x0,0,z,.315),(x0+.25,0,z,.3)],s.M,p);return
        for i in range(n):u=i/(n-1);B.append((x0+(x1-x0)*u,0,z-panza*math.sin(u*PI),.27+.035*math.cos(u*2*PI)+.05*u,1,1,.98))
        masa(B+cu+[(x0+.02,0,z+.02,.3)],s.M,p)
    def cual(s,n):
        for k,c in s.ca.items():oculta(c,k!=n)
        s.act=n
    def orejas(s,a,b=0):  # a=levante, b=hacia atras
        for c in s.ca.values():
            for e,k in PE.OREJAS[c.name]:e.rotation_euler=(k*a,b,0)
    def haz_carro(s):
        c=s.carro=grupo(s.g);z,x0,x1=s.z,s.x0,s.x1;AZ=mat('#2f7ae5',.3,coat=.8)
        for k in(-1,1):
            s.rue.append(copia(rueda_base('chica'),c,(x0-.05,k*.42,.24)));tubo([(x0-.05,k*.36,.24),(x0,k*.36,z),(x0+.5,k*.36,z+.02),(x1-.12,k*.37,z+.05)],.022,AZ,c)
        tubo([(x0-.05,-.42,.24),(x0-.05,.42,.24)],.024,s.CR,c);toro(.35,.035,s.NE,c,(x1-.18,0,z),(0,PI/2,0));toro(.33,.03,s.NE,c,(x0+.18,0,z),(0,PI/2,0))
        for k in(-1,1):masa([*cadena((x0-.02,k*.17,z-.05),(x0-.25,k*.17,z-.27),.17,.085,6)],s.M,s.cu)
    def eje(s,x,p=None,zc=.4):
        e=grupo(p or s.g,(x,0,0));tubo([(0,-.55,.26),(0,.55,.26)],.04,s.NE,e);esfera(.1,s.NE,e,(0,0,.27))
        for k in(-1,1):
            s.rue.append(copia(rueda_base('doble'),e,(0,k*.485,.26)))
            for i in range(3):tubo([(-.2+.03*i,k*.24,zc-.04),(0,k*.24,zc-.1-.02*i),(.2-.03*i,k*.24,zc-.04)],.012,s.CR,e)
            tubo([(0,k*.21,zc),(0,k*.33,s.z-.05),(0,k*.22,s.z+.27),(0,0,s.z+.335)],.02,s.NE,e)
        return e
    def riel(s,x0,x1,p=None):
        for k in(-1,1):caja((x1-x0,.07,.12),mat('#c8281e',.3,coat=.8),p or s.g,((x0+x1)/2,k*.2,.4),r=.02)
        lu=mat('#ffae2e',.2,emi=5);bola=esfera(.028,lu,None,(0,0,-50),seg=12)
        for i in range(int((x1-x0)/.45)):
            for k in(-1,1):copia(bola,p or s.g,(x0+.2+i*.45,k*.245,.475))
    def ejes(s,L):s.ej=[s.eje(x) for x in L]
    def camion(s,L):
        g=s.g;z,x0,x1=s.z,s.x0,s.x1;NE,CRo=s.NE,s.CR;s.riel(x0-.25,x1+.25);s.tubosc=[]
        tubo([(x1+.32,-.62,.36),(x1+.56,-.5,.36),(x1+.62,0,.36),(x1+.56,.5,.36),(x1+.32,.62,.36)],.085,CRo,g)
        for k in(-1,1):
            cil(.1,.1,CRo,g,(x1+.62,k*.36,.52),(0,PI/2,0),bev=.02);esfera(.085,mat('#fff3d2',.1,emi=2.5),g,(x1+.67,k*.36,.52),s=(.35,1,1));x=x1-.32
            tubo([(x,k*.32,z-.1),(x,k*.42,z+.1),(x,k*.42,z+.6),(x,k*.42,z+1.02),(x-.12,k*.42,z+1.14)],.052,CRo,g);cil(.08,.42,CRo,g,(x,k*.42,z+.55),bev=.02);s.tubosc.append((x-.14,k*.42,z+1.17))
            for i in range(5):toro(.084,.008,NE,g,(x,k*.42,z+.4+i*.075))
            q=grupo(s.h,(-.06,k*.09,.42),(0,PI/2-.08,0));cil(.03,.3,CRo,q,(0,0,0),bev=.004);cil(.03,.16,CRo,q,(0,0,.21),r2=.085,bev=.004);cil(.07,.006,mat('#15161a',.6),q,(0,0,.291),bev=0);toro(.08,.009,CRo,q,(0,0,.29))
            cil(.17,.8,CRo,g,(x1-1.0,k*.42,.62),(0,PI/2,0),bev=.04)
            caja((.02,.3,.3),NE,g,(x0-.36,k*.48,.25),r=.005);esfera(.05,mat('#ff2a1e',.2,emi=3),g,(x0-.3,k*.2,.4),s=(.4,1,1))
    def gira(s,a):
        for r in s.rue:r.rotation_euler=(0,a,0)
    def corre(s,t,v=1,fr=2.6):
        w=t*fr*2*PI
        for p,k in zip(s.pd,(0,.9)):p.rotation_euler=(0,-math.sin(w+k)*.75*v,0);p.location.z=s.z-.08+max(0,math.cos(w+k))*.06*v
        s.cu.location.z=abs(math.sin(w/2+.3))*.1*v;s.cu.rotation_euler=(0,-.05*v*math.sin(w+.6),0);s.orejas(.55+.55*math.sin(w+1.2),-.35*v);s.h.rotation_euler=(0,.05+.07*math.sin(w+1.8),0)
    def menea(s,t,v=1):
        if s.cola:s.cola.rotation_euler=(math.sin(t*17)*.5*v,0,math.sin(t*17)*.45*v)
# --- efectos (se crean y borran en cada cuadro)
_HU={}
def mhumo(col,al=.85):
    if col in _HU and _HU[col].name in D.materials:return _HU[col]
    m=D.materials.new('humo'+col);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear();o=n.new('ShaderNodeOutputMaterial');mx=n.new('ShaderNodeMixShader');tr=n.new('ShaderNodeBsdfTransparent');d=n.new('ShaderNodeBsdfDiffuse');d.inputs[0].default_value=hexa(col);tl=n.new('ShaderNodeBsdfTranslucent');tl.inputs[0].default_value=hexa(col);m2=n.new('ShaderNodeMixShader');m2.inputs[0].default_value=.4;l.new(d.outputs[0],m2.inputs[1]);l.new(tl.outputs[0],m2.inputs[2])
    lw=n.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.5;iv=n.new('ShaderNodeMapRange');iv.inputs[1].default_value=.98;iv.inputs[2].default_value=.25;l.new(lw.outputs['Facing'],iv.inputs[0]);g=n.new('ShaderNodeNewGeometry');z=n.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=5.5;z.inputs['Detail'].default_value=5;l.new(g.outputs['Position'],z.inputs['Vector']);zr=n.new('ShaderNodeMapRange');zr.inputs[1].default_value=.36;zr.inputs[2].default_value=.6;l.new(z.outputs[0],zr.inputs[0]);k=n.new('ShaderNodeMath');k.operation='MULTIPLY';l.new(iv.outputs[0],k.inputs[0]);l.new(zr.outputs[0],k.inputs[1])
    oi=n.new('ShaderNodeObjectInfo');k2=n.new('ShaderNodeMath');k2.operation='MULTIPLY';l.new(k.outputs[0],k2.inputs[0]);l.new(oi.outputs['Alpha'],k2.inputs[1]);l.new(k2.outputs[0],mx.inputs[0]);l.new(tr.outputs[0],mx.inputs[1]);l.new(m2.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],o.inputs[0]);_HU[col]=m;return m
def nube(q,p,col,al):
    o=esfera(q,mhumo(col),None,p,seg=20);o.color=(1,1,1,al);return o
def humo(t,desde,em,dur=.9,cada=.07,col='#33343a',v=(-1.2,0,1.3),r=.17,mundo=(0,0,0),abre=.3):
    cada*=.62;i0=int(max(0,(t-dur-desde)/cada))
    for i in range(i0,int((t-desde)/cada)+1):
        tb=desde+i*cada;e=t-tb
        if e<0 or e>dur or tb<desde:continue
        for j,p in enumerate(em(tb)):
            u=e/dur;q=r*(.45+2.3*u**.6)*(.75+.5*rz(i,j));a=[(rz(i,j*3+k)-.5)*abre*2.2 for k in range(3)]
            nube(q,(p[0]+(v[0]+a[0])*e,p[1]+(v[1]+a[1])*e,p[2]+(v[2]+a[2]*.5)*e),col,.95*(1-u)**1.2)
def chispas(t,t0,t1,p,n=26,v=(-3,0,2.4),dur=.5):
    m=mat('#ffb53a',.3,emi=14);m2=mat('#fff0b0',.3,emi=20)
    for i in range(n):
        d=dur*(.5+.5*rz(i,1));per=.22;k0=t0+per*rz(i,2);c=int((t-k0)/per)
        for c in(c,c-1):
            tb=k0+c*per;e=t-tb
            if tb<t0 or tb>t1 or e<0 or e>d:continue
            q=i*31+c;V=[v[0]*(.4+rz(q,3)),(rz(q,4)-.5)*3+v[1],v[2]*(.3+rz(q,5))];x=[p[0]+V[0]*e+(rz(q,6)-.5)*.5,p[1]+V[1]*e+(rz(q,8)-.5)*.3,max(.03,p[2]+V[2]*e-4.9*e*e)];dv=Vector((V[0],V[1],V[2]-9.8*e)).normalized()*.09*(1-e/d+.2);tubo([tuple(Vector(x)-dv),tuple(x),tuple(Vector(x)+dv)],[.004,.014,.006],m2 if i%3==0 else m)
def mfuego():
    if 'F' in _HU:return _HU['F']
    m=D.materials.new('fuego');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear();o=n.new('ShaderNodeOutputMaterial');mx=n.new('ShaderNodeMixShader');tr=n.new('ShaderNodeBsdfTransparent');em=n.new('ShaderNodeEmission');lw=n.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.5;iv=n.new('ShaderNodeMapRange');iv.inputs[1].default_value=.95;iv.inputs[2].default_value=.2;l.new(lw.outputs['Facing'],iv.inputs[0]);g=n.new('ShaderNodeNewGeometry');z=n.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=9;z.inputs['Detail'].default_value=4;l.new(g.outputs['Position'],z.inputs['Vector']);zr=n.new('ShaderNodeMapRange');zr.inputs[1].default_value=.38;zr.inputs[2].default_value=.6;l.new(z.outputs[0],zr.inputs[0]);k=n.new('ShaderNodeMath');k.operation='MULTIPLY';l.new(iv.outputs[0],k.inputs[0]);l.new(zr.outputs[0],k.inputs[1]);oi=n.new('ShaderNodeObjectInfo');k2=n.new('ShaderNodeMath');k2.operation='MULTIPLY';l.new(k.outputs[0],k2.inputs[0]);l.new(oi.outputs['Alpha'],k2.inputs[1]);l.new(k2.outputs[0],mx.inputs[0]);l.new(oi.outputs['Color'],em.inputs[0]);em.inputs[1].default_value=2.0;l.new(tr.outputs[0],mx.inputs[1]);l.new(em.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],o.inputs[0]);_HU['F']=m;return m
def llama(p,t,l=.6,r=.09,rot=(0,-.5,0),k=0):
    """chorro de fuego suave"""
    R=Euler(rot).to_matrix();c=.022;i0=int(t/c);du=.17
    for i in range(i0-8,i0+1):
        e=t-i*c
        if e<0 or e>du:continue
        u=e/du;q=r*(.8+1.5*u-1.1*u*u)*(.8+.5*rz(i,k));d=R@Vector(((rz(i,k+3)-.5)*.12*u,(rz(i,k+5)-.5)*.12*u,l*1.35*u));o=esfera(q,mfuego(),None,tuple(Vector(p)+d),seg=16);a=(1,.78,.32);b=(1,.16,.02);v=min(1,u*1.5);o.color=(*[lerp(x,y,v) for x,y in zip(a,b)],1-u**2)
def polvo(t,t0,p,n=12,r=.16,col='#d8d2c6',vel=1.8):
    e=t-t0
    if e<0 or e>.7:return
    u=e/.7
    for i in range(n):a=i/n*6.283+rz(i);d=vel*(1-math.exp(-4*e))*.35*(.7+.6*rz(i,2));nube(r*(.6+2.2*u)*(.8+.5*rz(i,3)),(p[0]+math.cos(a)*(d+.15),p[1]+math.sin(a)*(d+.15),p[2]+.1+.3*u*rz(i,4)),col,.8*(1-u))
# --- lugares
def calle(x0=-22,x1=14,cam=(4,-3),noche=0,arb=1,valla=True,alto=36,giro=208,charcos=.42):
    LU=sol(alto,giro,1.0,1.3,.5);X=(x0+x1)/2;Lx=x1-x0;cerros(X-30 if x0<-40 else X,('#8a8f6a','#a9a08a','#c4b7a4') if alto<18 else ('#7f9a7c','#9db3b4','#bccad0'));caja((420,420,.1),tierra(),None,(X,0,-.051),r=.01);caja((Lx+90,2.6,.03),asfalto(charcos),None,(X,0,0),r=.005)
    ra=caja((1.1,.09,.004),madera('#e8c23a','#55524a',.5),None,(0,0,-40),r=.001)
    for i in range(int((x0-30)/2.2),int((x1+30)/2.2)):copia(ra,None,(i*2.2,0,.017))
    for s in(-1,1):caja((Lx+90,.22,.12),muro('#c9c4b8'),None,(X,s*1.42,.03),r=.03)
    pasto(int(1700*Lx),Lx,16,(X,0),lambda x,y:abs(y)<1.6,col='#5f9436',alto=.17)
    # ventanas con marco y poste de luz
    A_=[]
    for k in range(3):
        n=set(D.objects);arbol(0,0,4.4+.4*k,('#5fa03a','#7ab84a','#4a8a30'),sem=k+3,hojas=3800);g=grupo()
        for o in set(D.objects)-n-{g}:o.parent=g
        q=funde(g);q.location=(0,0,-70);A_.append(q)
    i=0;x=x0
    while x<x1:
        for s in(-1,1):copia(A_[i%3],None,(x+2*rz(i),s*(5.2+4.5*rz(i,1)) if s>0 else -11-6*rz(i,1),0),(0,0,rz(i,2)*6),.9+.3*rz(i,3));i+=1
        x+=4.4
    ca=['#f2d7a8','#e8a79a','#a8d0e6','#cfe0a8','#e9c7e0'];x=x0+3;i=0
    while x<x1:
        for s in(1,):
            y=s*3.9;c=ca[i%5];i+=1;xx=x;caja((4,2.6,2.6),muro(c),None,(xx,y+s*1.6,1.3),r=.05);caja((4.5,3.2,1.3),teja(['#a8402f','#8d4a35','#5f7078'][i%3]),None,(xx,y+s*1.6,3.2),r=.05,techo=(.75,.05,0));caja((.8,.06,1.5),madera('#a8402f','#5a2a1c',.6),None,(xx-.8,y+.28*s,.78),r=.02);caja((1,.06,.9),mat('#bfe3f5',.1,coat=1),None,(xx+.9,y+.28*s,1.45),r=.02);[caja(q,madera(),None,(xx+.9+dx,y+.25*s,1.45+dz),r=.01) for q,dx,dz in(((1.14,.07,.07),0,.47),((1.18,.12,.07),0,-.47),((.07,.07,.96),-.53,0),((.07,.07,.96),.53,0),((.04,.06,.9),0,0))]
        x+=8.5
    if valla:
        pq=caja((.13,.05,.75),madera(),None,(0,0,-40),r=.012,techo=(.6,1,0));C.view_layer.update()
        me=D.meshes.new_from_object(pq.evaluated_get(C.evaluated_depsgraph_get()));pq.modifiers.clear();pq.data=me
        for i in range(int(Lx/.6)):
            copia(pq,None,(x0+i*.6,3.2,.38))
        caja((Lx,.04,.08),madera(),None,(X,3.24,.5),r=.01)
CAM=[None]
def pcam(pos,a,mm=None,foco=None):
    c=C.scene.camera;c.location=pos;mira(c,a)
    if mm:c.data.lens=mm
    c.data.dof.focus_distance=(Vector(foco or a)-Vector(pos)).length
def tiembla(t,v):c=C.scene.camera;c.location.x+=v*math.sin(t*31);c.location.z+=v*math.sin(t*38+1);c.rotation_euler.z+=v*.1*math.sin(t*27)
# --- tomas
def t_a():
    calle(-14,10);p=Perro(tras='flojas',caras=(('t',TRISTE),('t2',dict(TRISTE,parp=1.0)),('t3',dict(TRISTE,mira=(-.1,.25),parp=.18))));camara((3.9,-3.1,.95),(.3,0,.7),50,(1.3,0,1.2),3.5)
    def f(t):
        tr=t*1.15;u=tr%1;av=.0+.16*(int(tr)+sm(u*2.2));p.g.location.x=-.75+av;p.cu.rotation_euler=(0,-.17-.03*math.sin(u*2*PI),.05*math.sin(tr*PI));p.cu.location=(0,0,-.2)
        for q,k in zip(p.pd,(0,.5)):a=((tr+k)%1);q.rotation_euler=(0,.17+(.35*math.cos(a*2*PI)),0)
        for q in p.pt:q.rotation_euler=(0,.27,0)
        p.cual('t2' if 1.35<t<1.5 else 't' if t<1.9 else 't3');p.h.rotation_euler=(0,.2+.06*math.sin(tr*6),-.55+.12*math.sin(tr*3));p.orejas(.05*math.sin(tr*6),.1);p.cola.rotation_euler=(0,-.9,0);u=t/3.1;pcam((5.6-.8*u,-4.0+.4*u,.85),(.3+.2*u,0,.86+.08*u),50,(p.g.location.x+1.45,0,1.2))
    return f
def t_b():
    calle(-14,10);p=Perro(tras=None,carro=True,caras=(('s',SUSTO),('f',FELIZ)));camara((3.2,-3.3,1.1),(-.1,0,.65),46,(1.0,0,1.2),3.5);t0=T[1]
    def f(t):
        e=t-t0;d=e-.18;p.carro.location.z=cae(d,2.6);q=max(0,d-.2);sq=math.exp(-6*q)*math.sin(q*22)*.12 if d>.2 else 0;p.cu.scale=(1+sq,1+sq,1-sq*1.5);p.cu.location.z=-.1*(1-sm((d-.15)/.2));p.cu.rotation_euler=(0,-.16*(1-sm((d-.18)/.15)),0);p.cual('s' if d<.75 else 'f')
        p.h.rotation_euler=(0,.05,-.5-.6*sm((d-.3)/.2)*(1-sm((d-.7)/.2)));p.menea(t,sm((d-.6)/.2));p.orejas(.9*math.exp(-3*max(0,d-.2))*(d>.2)*abs(math.cos(d*9)));polvo(t,t0+.4,(-.95,0,0),14);pcam((4.9,-5.0,1.2),(.42,0,.84))
        if d>.2:tiembla(t,.03*math.exp(-8*(d-.2)))
    return f
def t_c():
    calle(-10,44);p=Perro(tras=None,carro=True,caras=(('f',FELIZ),('g',dict(FELIZ,mira=(.1,.1)))));camara((3.2,-3.3,1.1),(-.1,0,.65),44,None,4);t0=T[2]
    def f(t):
        e=t-t0;x=1.2*e+8.2*max(0,e-.1)-.6*0;p.g.location.x=x;p.gira(x/.24);p.corre(t,1,3.1);p.menea(t,1);p.cual('f' if e<1.3 else 'g');a=e/2.2;pcam((x+5.2-1.6*a,-4.3+.5*a,.55+.3*a),(x+.95,0,.95),44,(x+1.3,0,1.2));tiembla(t,.012)
        humo(t,t0+.1,lambda tb:[(1.2*(tb-t0)+8.2*max(0,tb-t0-.1)-1.0,s*.4,.06) for s in(-1,1)],.5,.045,'#d9d2c4',(1.5,0,.7),.12)
    return f
def t_d():
    calle(-14,16);p=Perro(-2.7,1.3,tras=None,carro=True,panza=.2,caras=(('f',FELIZ),('s',SUSTO),('d',dict(boca=.12,mira=(-.6,.1),parp=.42,ceja=1.5))));t0=T[3];LX=.0
    for i in range(6):caja((.42,.42,.2),mat('#f4c81e' if i%2 else '#202124',.6),None,(LX,-1.05+.42*i,.06),r=.09)
    g=grupo(None,(LX+.2,1.75,0));tubo([(0,0,0),(0,0,1.6)],.04,mat(CR,.3,1),g);caja((.03,.75,.75),mat('#f4c81e',.5),g,(0,0,1.55),(PI/4,0,0),r=.03);texto('LOMO',.2,mat('#17181b',.6),g,(.03,0,1.62),(PI/2,0,PI/2),F);texto('DE TORO',.15,mat('#17181b',.6),g,(.03,0,1.42),(PI/2,0,PI/2),F)
    camara((3,-4.2,1.0),(0,0,.6),40,None,4)
    def f(t):
        e=t-t0;a=1.45  # llega y se queda montado
        x=-4.6+3.55*min(e,a)*1.44 if e<a else 2.8;x=lerp(-4.4,.55,1-(1-cl(e/a))**1.35);p.g.location.x=x;p.gira(x/.24 if e<a else x/.24+(e-a)*22);mo=sm((e-a+.35)/.35)
        p.g.location.z=.13*mo;z=e-a;bal=(.17*math.sin(z*5.2)*math.exp(-.35*max(0,z))) if z>0 else 0;p.g.rotation_euler=(0,bal,0)
        if e<a:
            p.corre(t,.8,2.6)
        else:
            for q,k in zip(p.pd,(0,PI)):q.rotation_euler=(0,math.sin(t*22+k)*.9,0)
            p.cu.location.z=0;p.cu.rotation_euler=(0,0,0);p.orejas(.15+.3*abs(math.sin(z*5.2)));p.h.rotation_euler=(0,.05-bal,-.3-.35*sm((z-.7)/.25))
        p.cual('f' if e<a-.15 else 's' if e<a+.75 else 'd');p.menea(t,.3 if e<a else 0)
        if e>a-.35:chispas(t,t0+a-.35,t0+a+1.2,(LX,0,.25),34,(-2.5,-1.0,2.6))
        u=e/3.5;pcam((6.4-.5*u,-7.4+.6*u,1.15),(.95,0,.95),44,(.3,-.3,.6))
        if e>a-.3:tiembla(t,.03*math.exp(-5*(e-a+.3)))
    return f
def t_e():
    calle(-14,12);p=Perro(-2.7,1.3,tras=None,carro=True,panza=.05,caras=(('s',dict(SUSTO,mira=(.6,.1))),('p',PILLO)));t0=T[4];s=p;e1=p.eje(-.6);camara((2.4,-4.7,1.2),(-.4,0,.6),42,None,4);tw=w_(4,2)
    def f(t):
        d=t-tw;h=cae(d+.22,2.4) if d>-.22 else 2.4+3*(-.22-d);e1.location.z=h;e1.rotation_euler=(0,0,(1-cl((d+.4)/.4))*2.5);q=d;sq=math.exp(-6*q)*math.sin(q*22)*.1 if q>0 else 0;p.cu.location.z=.05*sm(q/.1) if q>0 else -.04;p.cu.scale=(1,1+sq,1-sq);p.cual('s' if d<.4 else 'p');p.h.rotation_euler=(0,.05,-1.0*(1-sm((d-.4)/.2))-.45*sm((d-.4)/.2));p.orejas(.7*math.exp(-3*q) if q>0 else .05);p.menea(t,sm(d/.3));polvo(t,tw,(-.6,0,0),14);pcam((6.0,-6.6+.35*(t-t0),1.5),(.45,0,.85),44,(0,-.3,.7))
        if d>0:tiembla(t,.035*math.exp(-8*d))
    return f
def t_f():
    calle(-60,14);t0=T[5];xs=[(-2.7,[-2.5,-.6]),(-6,[-5.8,-5.1,-2.6,-.4]),(-13,[-12.8,-12.1,-11.4,-8,-7.3,-4,-3.3,-.4]),(-48,[-47.8,-47.1,-46.4]+[-44+3.4*i+.7*j for i in range(12) for j in(0,1)]+[-1,-.3])]
    p=Perro(-2.7,1.3,tras=None,cola=False,torso=False,caras=(('p',PILLO),('s',dict(SUSTO,mira=(.75,.1))),('f',FELIZ)));NI=[]
    for x0,ej in xs:
        c=grupo(p.g);p.torso(x0,1.3,p.z,.05,x0<-5,c);co=grupo(c,(x0-.17,0,p.z+.1));masa([*cadena((0,0,0),(-.45,0,.4),.085,.03,10)],p.MC,co,vox=.014)
        for x in ej:p.eje(x,c)
        NI.append(c)
    camara((2,-5,1.2),(-1,0,.6),40,None,5.6);TW=[t0-.1,w_(5,0),w_(5,1),w_(5,2)+.12];CM=[((6.0,-6.4,1.5),(.45,0,.85)),((7.2,-6.2,2.0),(.2,0,.85)),((8.6,-5.8,3.2),(-1.6,0,.6)),((9.8,-3.9,4.6),(-5.5,.6,-.1))]
    def f(t):
        n=max(i for i in range(4) if t>=TW[i]) if t>=TW[0] else 0;d=t-TW[n]
        for i,c in enumerate(NI):oculta(c,i!=n)
        x0=xs[n][0];r=xs[n-1][0]/x0 if n else 1;k=lerp(r,1,pop(d*1.15)) if n else 1;NI[n].scale=(k,1,1);NI[n].location.x=1.3*(1-k)
        a,b=CM[max(0,n-1)],CM[n];u=sm((d+.05)/.4) if n else 1;po=[lerp(a[0][i],b[0][i],u) for i in range(3)];ta=[lerp(a[1][i],b[1][i],u) for i in range(3)]
        if n==3:v=sm((d-.4)/1.4);po[2]+=1.2*v;ta[0]-=2*v
        pcam(po,ta,40,(1.6,0,1.2));tiembla(t,.05*math.exp(-7*d) if n else 0);p.cual('p' if n<1 else 's' if n<3 or d<.9 else 'f');sac=math.exp(-5*d)*math.sin(d*26)*.2 if n else 0;p.h.rotation_euler=(0,.05+sac,-.45 if n<3 else lerp(-.4,-.75,sm(d/.4)));p.orejas(.05+1.1*math.exp(-3*d) if n else .05,sac)
        if n:
            for x in xs[n][1][-10:]:polvo(t,TW[n],(x,-.4,0),5,.12)
    return f
def t_g():
    calle(-30,14,alto=24);t0=T[6];p=Perro(-9,1.3,alza=.32,del_=False,largo_tubo=True,ejes=[-8.7,-8,-5,-4.3,-1.7,-1.0,1.1],camion=True,caras=(('s',SUSTO),('m',dict(boca=.1,mira=(.55,.2),parp=.15,ceja=1.2)),('d',dict(boca=.75,mira=(-.5,-.05),parp=.25,ceja=1.3))))
    pl=grupo();caja((9,1.9,.12),mat('#8b9099',.35,.9,ruido=('#6d4a34',2,.6)),pl,(-1.8,0,.0),r=.02)
    for i in range(10):caja((.05,1.9,.02),mat('#4a4d55',.5,.8),pl,(-5.8+i*.95,0,.065),r=.005)
    for s in(-1,1):
        for i in range(8):caja((.55,.12,.05),mat('#f4c81e' if i%2 else '#202124',.6),None,(-1.6+i*.56,s*1.05,.05),r=.01)
    to=grupo(None,(1.15,1.35,0));caja((.16,.16,2.7),mat('#4a4d55',.5,.6),to,(0,0,1.2),r=.03);caja((.24,1.9,.72),mat('#23252b',.4,coat=.5),to,(0,-.1,2.75),r=.06);caja((.02,1.72,.5),mat('#0a0b0d',.3),to,(.12,-.1,2.72),r=.02);caja((.24,1.9,.26),mat('#1f4fa8',.4,coat=.5),to,(0,-.1,3.24),r=.05);texto('ROMANA',.2,mat('#ffffff',.6),to,(.125,-.1,3.23),(PI/2,0,PI/2),F)
    camara((6.0,-1.7,1.5),(1,.3,1.75),42,None,5);tw=w_(6,2)
    def f(t):
        e=t-t0;u=cl((t-t0-.1)/(tw+.35-t0-.1));kg=int(8000*u**2.4) if u<1 else 8000;s_=f'{kg:,}'.replace(',','.')+' KG' if u<1 else '¡BÁJATE WEY!';on=u<1 or int((t-tw-.35)*7)%3<2
        if on:texto(s_,.34 if u<1 else .235,mat('#ff3a24' if u>=1 else '#ffb52e',.4,emi=6),None,(1.15+.135,1.25,2.72),(PI/2,0,PI/2),F)
        q=max(0,t-tw-.35);hu=.03*u+(.13*(1-math.exp(-9*q)*math.cos(q*20)) if q>0 else 0);pl.location.z=-hu*.5;p.g.location.z=.06-hu*.35+.0;sq=.03*math.sin(t*30)*(1-u)
        p.cual('s' if u<.75 else 'm' if q<=0 else 'd');p.h.rotation_euler=(0,-.05-.25*sm((u-.5)*4)*(q<=0)+.1*(q>0),.6*sm((u-.3)*3)*(1-sm(q/.15))-.25*sm(q/.15));p.orejas(.05+.7*math.exp(-4*q)*(q>0));p.cu.scale=(1,1+.05*u,1-.05*u-sq)
        polvo(t,tw+.35,(1.1,-.6,0),12);polvo(t,tw+.35,(1.1,.6,0),12);pcam((6.9-.35*e,-1.7,1.45+.05*e),(1,.74,1.72),42,(1.8,0,1.6));tiembla(t,.04*math.exp(-6*q) if q>0 else 0)
    return f
def motor(p,pos):
    g=grupo(p,pos);AM=mat('#f0a81c',.35,coat=.6);GR=mat('#5b5f68',.4,.85);NE=mat('#1b1c20',.5);CRo=mat(CR,.14,1)
    caja((1.35,.5,.42),AM,g,(0,0,.24),r=.05);caja((1.3,.4,.16),GR,g,(0,0,.52),r=.03);caja((1.26,.3,.14),mat('#c8281e',.25,coat=.9),g,(0,0,.66),r=.06);texto('DIÉSEL',.17,mat('#fff3d2',.4),g,(-.08,-.253,.23),(PI/2,0,0),F,.012)
    for i in range(6):
        x=-.52+i*.208;cil(.045,.06,CRo,g,(x,0,.74),bev=.01);tubo([(x,-.2,.52),(x,-.31,.52),(x+.03,-.36,.46)],.036,GR,g);tubo([(x,.0,.76),(x+.04,.1,.8),(x+.02,.24,.62)],.012,CRo,g)
    tubo([(-.55,-.36,.44),(0,-.37,.44),(.58,-.36,.44)],.055,GR,g)
    for i in range(7):cil(.022,.03,GR,g,(-.58+i*.193,-.255,.08),(PI/2,0,0),bev=.004,seg=6)
    v=grupo(g,(.78,0,.3),(0,PI/2,0));cil(.05,.1,GR,v)
    for i in range(6):a=i*PI/3;caja((.24,.09,.012),mat('#e9e6df',.4),v,(math.cos(a)*.17,math.sin(a)*.17,.03),(.5,0,a) if 0 else (0,0,a),r=.004)
    cil(.13,.05,NE,g,(.71,0,.12),(0,PI/2,0));cil(.08,.05,NE,g,(.71,.18,.42),(0,PI/2,0));caja((.4,.22,.16),GR,g,(-.3,.3,.2),r=.04);cil(.08,.24,mat('#1f4fa8',.35,coat=.5),g,(.58,-.3,.15),bev=.02);return g,v
def turbo(p,pos,giro=0,s=1):
    g=grupo(p,pos,(0,0,giro));g.scale=(s,)*3;GR=mat('#b9bcc2',.25,.95);HO=D.materials.get('cal') or None
    if HO is None:
        HO=mat('#7a4a3a',.5,.6).copy();HO.name='cal'
    # caracol frio (adelante) y caliente (atras)
    for x,m,k in((.13,GR,1),(-.13,HO,-1)):
        n=22;tubo([(x,math.cos(a)*(.15+.0*i),math.sin(a)*.15) for i,a in((i,i/n*1.75*PI) for i in range(n+1))],[.045+.04*i/n for i in range(n+1)],m,g);tubo([(x,math.cos(1.75*PI)*.15,math.sin(1.75*PI)*.15),(x,.2,.02),(x,.22,.22)],[.085,.085,.08],m,g);cil(.13,.1,m,g,(x,0,0),(0,PI/2,0),bev=.02)
    cil(.07,.2,mat('#5b5f68',.4,.85),g,(0,0,0),(0,PI/2,0));cil(.115,.12,GR,g,(.23,0,0),(0,PI/2,0),r2=.135,bev=.01);cil(.115,.01,mat('#0c0c0e',.8),g,(.292,0,0),(0,PI/2,0),bev=0);v=grupo(g,(.3,0,0),(0,PI/2,0));esfera(.03,GR,v)
    for i in range(8):a=i*PI/4;caja((.085,.012,.02),mat('#e9e6df',.2,1),v,(math.cos(a)*.062,math.sin(a)*.062,0),(.5,0,a),r=.002)
    return g,v
def t_h():
    calle(-30,14,alto=20);t0=T[7];p=Perro(-9,1.3,alza=.32,del_=False,largo_tubo=True,ejes=[-8.7,-8,-5,-4.3,-1.7,-1.0,1.1],camion=True,caras=(('m',dict(SUSTO,mira=(.6,.4))),('s',SUSTO),('e',dict(EPICO,gorra=None,oreja=.2))));m,v=motor(p.g,(-.15,0,p.z+.2));m.scale=(1.25,)*3
    ga=grupo(m,(0,0,0));AM=mat('#f4c81e',.4,coat=.5);tubo([(0,0,1.35),(0,0,1.18),(.09,0,1.08),(.0,0,1.0),(-.08,0,1.07)],.035,AM,ga);[tubo([(sx*.55,0,.7),(0,0,1.05)],.014,mat('#3a3b40',.4,.9),ga) for sx in(-1,1)];tubo([(0,0,1.3),(0,0,9)],.018,mat('#3a3b40',.4,.9),ga)
    camara((4.6,-3.4,1.9),(.6,0,1.35),42,None,4.5);tw=w_(7,1)
    def f(t):
        d=t-tw-.05;h=0
        if d<0:h=2.3*(1-sm((t-t0+.1)/(tw-t0+.1)))**1.0+.0;h=max(h,.0)
        m.location=(-.15+.02*math.sin(t*4)*(d<0),0,p.z+.2+h);q=max(0,d);ga.location.z=9*q*q*3 if d>.12 else 0;on=d>.35;vi=.022*sm((d-.35)/.2);m.rotation_euler=(vi*2*math.sin(t*83),vi*math.sin(t*67),0);m.location.z+=vi*math.sin(t*97);v.rotation_euler=(0,PI/2,0);v.rotation_euler.rotate_axis('Z',max(0,d-.35)*31)
        sq=.13*math.exp(-6*q)*math.cos(q*20) if d>0 else 0;p.cu.scale=(1,1+sq*.5,1-sq);p.cu.location.z=-.1*sq+vi*.6*math.sin(t*88);p.cual('m' if d<0 else 's' if d<.7 else 'e');p.h.rotation_euler=(0,-.25*(d<0)+vi*3*math.sin(t*79),-.35-.55*(1-sm(d/.1))*(d<.1));p.orejas(.05+(1.0*math.exp(-4*q) if d>0 else 0)+(.25+.2*math.sin(t*60))*sm((d-.35)/.2))
        if on:humo(t,tw+.4,lambda tb:[(x,y,z) for x,y,z in p.tubosc],.95,.06,'#2c2d33',(-.7,0,1.9),.17)
        polvo(t,tw+.05,(-.2,-.5,p.z+.1),10);u=(t-t0)/2.6;pcam((5.5-.35*u,-3.9+.2*u,1.9),(.86,0,1.5),42,(1.0,0,1.5));tiembla(t,.05*math.exp(-7*q)*(d>0)+.012*on)
    return f
def t_i():
    calle(-16,30,alto=15);t0=T[8];p=Perro(-9,1.3,alza=.32,del_=False,largo_tubo=True,ejes=[-8.7,-8,-5,-4.3,-1.7,-1.0,1.1],camion=True,caras=(('m',dict(SUSTO,mira=(0,-.2),oreja=.0)),('w',dict(boca=1,mira=(0,-.1),parp=-.05,ceja=1,oreja=.3))));m,v=motor(p.g,(-.35,0,p.z+.2));m.scale=(1.25,)*3
    TU=[turbo(m,(x,y,z),g,1.25) for x,y,z,g in((.32,-.5,.62,0),(-.35,-.5,.62,0),(.32,.38,.98,0),(-.35,.38,.98,0))];HO=D.materials['cal'];b=next(q for q in HO.node_tree.nodes if q.type=='BSDF_PRINCIPLED');b.inputs['Emission Color'].default_value=hexa('#ff4a12');camara((3.6,-3.3,2.6),(.3,0,1.6),42,None,5);ti=[w_(8,0)-.02,w_(8,0)+.27,w_(8,1)+.0,w_(8,1)+.27];t9=ti[3]+.45
    def f(t):
        q=max(0,t-t9);k=sm(q/.9);b.inputs['Emission Strength'].default_value=1.9*k
        for i,(g,vv) in enumerate(TU):
            s=pop((t-ti[i])*1.3)*1.25;g.scale=(s,)*3;vv.rotation_euler=(0,PI/2,0);vv.rotation_euler.rotate_axis('Z',(t+q*q*4)*17)
            polvo(t,ti[i],tuple(Vector(p.g.location)+Vector((m.location.x+g.location.x*1.25,m.location.y+g.location.y*1.25,m.location.z+g.location.z*1.25-.1))),7,.1)
        vi=.015+.03*k;m.rotation_euler=(vi*2*math.sin(t*83),vi*math.sin(t*67),0);m.location.z=p.z+.2+vi*math.sin(t*97);v.rotation_euler=(0,PI/2,0);v.rotation_euler.rotate_axis('Z',t*31)
        p.g.rotation_euler=(0,-.07*k,0);p.cual('m' if q<.35 else 'w');p.h.rotation_euler=(vi*2*math.sin(t*71),.0+vi*2*math.sin(t*79),-2.0*(1-sm((q-.3)/.3))-.5*sm((q-.3)/.3));p.orejas(.15+.7*k+.3*k*math.sin(t*70),-.5*k);p.cu.scale=(1+.05*k,1,1)
        humo(t,t0-1,lambda tb:p.tubosc,.95,.07,'#2c2d33',(-.7,0,1.9),.17)
        if q>.3:
            for j,c in enumerate(p.tubosc):llama(c,t,.95*k,.13,(0,-.35,0),j*2)
        for i in range(int(t>t0) and len(p.rue)):p.rue[i].rotation_euler=(0,k*k*q*30,0)
        if q>.5:humo(t,t9+.5,lambda tb:[(1.1,s*.5,.08) for s in(-1,1)]+[(-1.3,-.5,.08)],.6,.05,'#e4e0d8',(-2.2,-.3,.9),.2)
        u=(t-t0)/3.2;z=sm(q/1.2);pcam((4.9-.2*u+.3*z,-4.0+.2*u,2.7-.6*z),(.75+.1*z,0,1.6),42,(.3+.8*z,0,1.6));tiembla(t,.008+.014*k)
    return f
def t_j():
    calle(-30,72,alto=9);t0=T[9];p=Perro(-46,1.3,alza=.32,del_=False,largo_tubo=True,ejes=[1.1,-1,-1.7]+[-4.5-3.6*i-.7*j for i in range(11) for j in(0,1)]+[-45,-45.7],camion=True,caras=(('e',EPICO),('e2',dict(EPICO,boca=.8,mira=(-.6,0)))));m,v=motor(p.g,(-.75,0,p.z+.2));m.scale=(1.1,)*3;TU=[turbo(m,q,0,1.2) for q in((.32,-.5,.62),(-.35,-.5,.62),(.32,.38,.98),(-.35,.38,.98))];HO=D.materials['cal'];b=next(q for q in HO.node_tree.nodes if q.type=='BSDF_PRINCIPLED');b.inputs['Emission Color'].default_value=hexa('#ff4a12');b.inputs['Emission Strength'].default_value=1.6;camara((5,-2,.5),(1,0,1.2),34,None,4)
    def f(t):
        e=t-t0;X=lambda q:-6+13*(q-t0);x=X(t);p.g.location=(x,0,.02*math.sin(t*19));p.gira(x/.26);p.cu.location.z=.02*math.sin(t*15);p.h.rotation_euler=(.03*math.sin(t*7),-.04+.03*math.sin(t*11),-.3+.12*math.sin(t*2));p.orejas(.25+.35*math.sin(t*31),-.55);p.cual('e' if e<2 else 'e2');vi=.02;m.rotation_euler=(vi*2*math.sin(t*83),vi*math.sin(t*67),0);v.rotation_euler=(0,PI/2,0);v.rotation_euler.rotate_axis('Z',t*31)
        for g,vv in TU:vv.rotation_euler=(0,PI/2,0);vv.rotation_euler.rotate_axis('Z',t*37)
        em=lambda tb:[(X(tb)+c[0],c[1],c[2]) for c in p.tubosc];humo(t,t0-1.2,em,.9,.045,'#2c2d33',(5,0,1.7),.2)
        for j,c in enumerate(p.tubosc):llama((x+c[0],c[1],c[2]),t,.9,.13,(0,-.95,0),j*2)
        humo(t,t0-1,lambda tb:[(X(tb)-1.2,s*.55,.06) for s in(-1,1)],.6,.05,'#d9d2c4',(5,0,.8),.2)
        u=sm((e-1.5)/1.5);pcam((x+lerp(6.6-.5*e,8.6,u),lerp(-2.5,-3.9,u),lerp(.42,3.7,u)),(x+lerp(1.3,-1.6,u),0,lerp(1.5,.5,u)),lerp(37,34,u),(x+1.7,0,1.6));tiembla(t,.012+.05*math.exp(-7*e))
    return f
def t_k():
    from gente import persona
    calle(-60,14,valla=False,alto=12);t0=T[10];su=next(o for o in D.objects if o.type=='LIGHT');wn=C.scene.world.node_tree.nodes;bg=next(q for q in wn if q.type=='BACKGROUND');su0=su.rotation_euler.copy()
    for i in range(6):caja((2.0,.24,.006),mat('#f1efe8',.8),None,(0,-1.05+.42*i,.018),r=.001)
    p=Perro(-90,1.3,alza=.32,del_=False,largo_tubo=True,ejes=[1.1,-1,-1.7]+[-4.5-3.6*i-.7*j for i in range(23) for j in(0,1)],camion=True,caras=(('e',EPICO),));GE=[];q0=dict(polera='#e0a030',pant='#3b4a63',alto=1.0)
    fr=[dict(parp=.12,mira=(1.0,0),boca=.25),dict(parp=.3,triste=.4,mira=(1.0,0),barba=True),dict(parp=.42,triste=.8,barba=True,mira=(.9,-.2)),dict(parp=.35,triste=1,barba=True,mira=(0,.05))]
    for i,c in enumerate(fr):
        g=persona((0,-2.05,0),PI/2,cab=dict(pelo=['#3a2418','#4a3a30','#b9b4ac','#f1efe8'][i],**c),gcab=(0,0,-.6 if i<3 else -1.05),panza=.05,manos=[(.22,.16,1.05),(.22,-.16,1.05)] if i<1 else None,**q0);GE.append(g);BL=mat(['#4a3a30','#4a3a30','#b9b4ac','#f1efe8'][i],.7)
        if i:
            L=[0,.25,.75,1.32][i];gy=-1.05 if i==3 else -.6;ba=grupo(g,(.02,0,1.63),(0,0,gy*.9))
            for j in range(11):a=(j-5)*.2;tubo([(.2*math.cos(a)+.03,.2*math.sin(a),-.15),(.27*math.cos(a*.8),.2*math.sin(a),-.15-L*.45),(.25+.03*math.sin(j*2),.11*math.sin(a)+.02*math.sin(j*3),-.15-L*(.9+.1*math.sin(j*1.7)))],[.05,.055,.012],BL,ba)
        if i==3:
            ni=grupo(g,(0,0,1.95),(0,0,0));toro(.16,.055,mat('#7a5530',.95,ruido=('#4d351d',9,.5)),ni,(0,0,.02));PA=mat('#f4c81e',.5);esfera(.09,PA,ni,(0,0,.12));esfera(.065,PA,ni,(.05,0,.22));cil(.02,.06,mat('#f08a1c',.4),ni,(.13,0,.22),(0,PI/2,0),r2=.001,bev=0);[esfera(.012,mat('#101010',.2),ni,(.105,s*.03,.24)) for s in(-1,1)]
            for j in range(9):a=j*.7;esfera(.05,mat('#5fa03a',.8),g,(.16*math.cos(a),.2*math.sin(a),.05),s=(1,1,.6))
    camara((6.2,-1.75,1.45),(0,-1.25,1.12),44,None,4);du=T[11]-t0;ci=[('#3f8fe0','#a9d8f5','#e6f3e0'),('#070b22','#141c46','#26305e')]
    def f(t):
        e=t-t0;x=-3+17*e;p.g.location.x=x;p.gira(x/.26);p.h.rotation_euler=(0,-.05,0);p.orejas(.4,-.5);p.cu.location.z=.02*math.sin(t*30);u=e/du;fa=0 if u<.24 else (u-.24)/.5*3
        n=.5-.5*math.cos(min(3,fa)*2*PI);el=math.radians(48)
        bg.inputs[1].default_value=lerp(1,.2,n);su.data.energy=lerp(5,1.5,n);su.data.color=[lerp(a,b,n) for a,b in zip(hexa('#ffb070')[:3],hexa('#8fb0ff')[:3])];su.rotation_euler=su0;su.rotation_euler.z+=(min(3,fa)*2*PI if fa<3 else 0)
        k=0 if u<.38 else 1 if u<.54 else 2 if u<.72 else 3
        for i,g in enumerate(GE):oculta(g,i!=k)
        b=GE[k];b.rotation_euler=(0,0,PI/2);b.location.z=0;b.scale.z=1+.015*math.sin(t*9);pcam((6.2-.5*u,-1.75,1.45),(0,-1.25,1.12),44,(0,-2.0,1.4));tiembla(t,.008)
    return f
def t_l():
    cielo('#04061a','#070b2a','#04061a',1);t0=T[11];luz('SUN',(0,0,5),(math.radians(58),0,math.radians(-42)),5.5,'#fff4e0',ang=.01);R=3.0;ST=mat('#ffffff',.5,emi=6);bs=esfera(.05,ST,None,(0,0,-300),seg=8);rnd=random.Random(5)
    for i in range(420):
        d=Vector((rnd.gauss(0,1),rnd.gauss(0,1),rnd.gauss(0,1))).normalized()*70;copia(bs,None,tuple(d),s=.8+2.2*rnd.random()**3)
    pl=grupo();m=D.materials.new('mundo');n,l,bs_=REAL._nodo(m);p=REAL._pos(n,l,obj=True);h=REAL._ruido(n,l,p,.62,10,.55);ti=REAL._rango(n,l,h,.515,.525);ar=REAL._ruido(n,l,p,1.7,6);c=REAL._mez(n,l,REAL._rango(n,l,ar,.42,.6),'#3f7a2c','#b99a5a');oc=REAL._mez(n,l,REAL._rango(n,l,h,.40,.52),'#0b3c86','#2a8fc4');c=REAL._mez(n,l,ti,oc,c);sx=n.new('ShaderNodeSeparateXYZ');l.new(p,sx.inputs[0]);po=REAL._rango(n,l,REAL._op(n,l,'ADD',REAL._op(n,l,'ABSOLUTE',sx.outputs[2],0),REAL._op(n,l,'MULTIPLY',ar,.6)),3.02,3.08);c=REAL._mez(n,l,po,c,'#f4f8fc');l.new(c,bs_.inputs['Base Color']);l.new(REAL._rango(n,l,ti,0,1,.18,.9),bs_.inputs['Roughness']);lw=n.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.5;bs_.inputs['Emission Color'].default_value=hexa('#4aa3ff');l.new(REAL._op(n,l,'MULTIPLY',REAL._op(n,l,'POWER',lw.outputs['Facing'],3.0),.5),bs_.inputs['Emission Strength']);REAL._bump(n,l,bs_,REAL._op(n,l,'MULTIPLY',ti,REAL._ruido(n,l,p,5,8)),.9,.12);esfera(R,m,pl,seg=128)
    m=D.materials.new('nubes');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear();o=n.new('ShaderNodeOutputMaterial');mx=n.new('ShaderNodeMixShader');tr=n.new('ShaderNodeBsdfTransparent');di=n.new('ShaderNodeBsdfDiffuse');p=REAL._pos(n,l,(1,1.9,1),obj=True);l.new(REAL._rango(n,l,REAL._ruido(n,l,p,.95,11,.62),.53,.68,0,.95),mx.inputs[0]);l.new(tr.outputs[0],mx.inputs[1]);l.new(di.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],o.inputs[0]);nu=grupo();esfera(R+.045,m,nu,seg=128)
    m=D.materials.new('aire');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear();o=n.new('ShaderNodeOutputMaterial');ad=n.new('ShaderNodeAddShader');tr=n.new('ShaderNodeBsdfTransparent');em=n.new('ShaderNodeEmission');em.inputs[0].default_value=hexa('#4aa3ff');lw=n.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.5;k=REAL._op(n,l,'POWER',REAL._op(n,l,'SUBTRACT',1,lw.outputs['Facing']),1.0);k=REAL._op(n,l,'MULTIPLY',REAL._rango(n,l,k,0,.42),REAL._rango(n,l,k,.62,.40));gb=n.new('ShaderNodeNewGeometry');l.new(REAL._op(n,l,'MULTIPLY',REAL._op(n,l,'MULTIPLY',k,gb.outputs['Backfacing']),1.3),em.inputs[1]);l.new(tr.outputs[0],ad.inputs[0]);l.new(em.outputs[0],ad.inputs[1]);l.new(ad.outputs[0],o.inputs[0]);esfera(R*1.1,m,None,seg=128)
    # el perro alrededor del ecuador: cabeza en angulo 0, cola en ang0
    an=grupo();an.rotation_euler=(.30,.0,0);M=mat('#a34a1d',.42,coat=.15,sss=.1);M2=mat('#dc8c42',.45,sss=.1);rr=R+.44;ANG0=-6.283+.86;N=150;r=lambda a,q=rr:(math.cos(a)*q,math.sin(a)*q,0)
    cu=tubo([r(ANG0+(0-ANG0)*i/N) for i in range(N+1)],[.33 if 3<i<N-2 else .28 for i in range(N+1)],M,an);RB=mat('#1a191b',.8);RC=mat(CR,.2,1);rb=grupo();cil(.12,.12,RB,rb,bev=.03,seg=20);cil(.06,.13,RC,rb,bev=.01,seg=12);rb=funde(rb);rb.location=(0,0,-200)
    for i in range(64):
        a=ANG0+.08+(0-ANG0-.12)*i/63
        for s in(-1,1):copia(rb,an,(math.cos(a)*(R+.15),math.sin(a)*(R+.15),s*.34),(0,0,a),1.45)
    h=grupo(an);h.location=r(.0);h.rotation_euler=(0,0,0);q=grupo(h,(0.12,.12,0));q.rotation_euler=(0,0,0)
    # marco de la cabeza: adelante=+y, arriba=+x
    q.matrix_local=Matrix(((0,0,1,.42),(1,0,0,.3),(0,1,0,0),(0,0,0,1)));q.scale=(1.6,)*3;MC=piel(corte=-.42,suave=.3,local=True);ca={'e':cara(q,MC,**dict(EPICO,gorra='#1f4fa8',mira=(.35,0))),'h':cara(q,MC,boca=1,mira=(.2,-.1),parp=-.05,oreja=.5,gorra='#1f4fa8')};tubo([r(-.16),r(-.04),(rr+.14,.1,0),(rr+.36,.26,0)],[.33,.33,.31,.24],M,an);toro(.28,.05,mat('#c8281e',.25,coat=1),an,(rr+.13,.1,0),(0,PI/2-.0,0) if 0 else (PI/2,0,-.5))
    co=grupo(an);co.location=r(ANG0);masa([(0,0,0,.33),*cadena((.05,-.2,0),(.55,-.6,0),.1,.035,9)],M,co,vox=.02);co.rotation_euler=(0,0,ANG0+6.283-.0)
    C.scene.camera=camara((0,-13,2.2),(0,0,0),50,None,16)
    def f(t):
        e=t-t0;u=e/(T[12]-t0);g=math.radians(lerp(8,74,u));an.rotation_euler=(Matrix.Rotation(PI/2-.2,3,'X')@Matrix.Rotation(g,3,'Z')).to_euler();pl.rotation_euler=(0,-.5+.35*u,0);nu.rotation_euler=(0,.3*u,0);k='e' if u<.62 else 'h'
        for n,c in ca.items():oculta(c,n!=k)
        for c in ca.values():
            for ej,s in PE.OREJAS[c.name]:ej.rotation_euler=(s*(.2*math.sin(t*25)),-.4,0)
        co.rotation_euler=(0,.35*math.sin(t*16),ANG0+6.283);z=sm((u-.38)/.62);z0=(1-sm(u/.25));pcam((0,lerp(-20.5,-11,z)-5*z0,lerp(.8,4.6,z)),(lerp(0,-.35,z),0,lerp(0,2.95,z)),50)
    return f
def t_m():
    calle(-24,16,alto=9);t0=T[12];p=Perro(-14,-1.5,alza=.32,del_=False,largo_tubo=True,ejes=[-13,-1.7,-4.5,-5.2],camion=True,cola=False,caras=(('o',dict(boca=.9,mira=(-.1,0),parp=.05,oreja=.2,gorra='#1f4fa8')),('b',dict(boca=.12,mira=(-.15,0),parp=.3,gorra='#1f4fa8')),('c',dict(boca=.12,mira=(-1.3,.1),parp=.1,ceja=.8,gorra='#1f4fa8')),('a',dict(boca=.45,mira=(-1.0,.15),parp=-.12,ceja=1.8,oreja=.9,gorra='#1f4fa8'))))
    q=Perro(1.25,16,alza=.32,del_=False,largo_tubo=True,ejes=[1.7,2.4],caras=());q.riel(1.0,14);camara((.3,-5.2,1.6),(.1,0,1.3),42,None,4);tw=w_(11,1)+.05;ta=tw+2.0
    lg=mat('#7fc8ff',.1,coat=1,trans=.5)
    def f(t):
        e=t-t0;u=sm((t-t0-.0)/(tw-t0));x=lerp(-.35,1.13,u);p.g.location.x=x;p.gira(x/.26*3);d=t-tw;au=t-ta;p.cual('o' if d<0 else 'b' if d<.75 else 'c' if au<0 else 'a')
        q.cola.rotation_euler=(math.sin(t*15)*.4*(d<-.1),.12,0);q.g.location=(0,0,0);p.h.rotation_euler=(0,.05,0)
        if d>0:p.h.rotation_euler=(0,.05+.1*math.exp(-7*d)*math.sin(d*30),-.0-.25*sm((d-.75)/.2))
        p.orejas(.1+.6*math.exp(-4*d)*(d>0))
        if au>0:
            j=abs(math.sin(au*9))*.35*math.exp(-1.6*au);q.g.location=(.35*sm(au/.12)*math.exp(-.5*au),0,j);p.g.location=(x-.28*sm(au/.12),0,j*.7);q.cola.rotation_euler=(math.sin(t*60)*.25,-.9,0);p.h.rotation_euler=(.12*math.sin(t*50)*math.exp(-1.5*au),-.45,-.35);p.orejas(1.0+.3*math.sin(t*50),0)
            for i in range(7):
                a=i*.9;r=.55+.5*sm(au/.3)
                if au<.6:tubo([(1.0+math.cos(a)*r,-.35,2.0+math.sin(a)*r),(1.0+math.cos(a)*(r+.22),-.35,2.0+math.sin(a)*(r+.22))],[.03,.008],mat('#ffd23a',.4,emi=5))
        z=sm((t-tw)/1.6);pcam((lerp(1.2,1.5,z),lerp(-6.6,-4.9,z),1.7),(lerp(.45,.4,z),0,lerp(1.2,1.42,z)),42,(0,-.2,1.6))
        if 0<d<.5:tiembla(t,.03*math.exp(-8*d))
        if au>0:tiembla(t,.09*math.exp(-3*au))
    return f
def gato(p):
    g=grupo(p);G=mat('#e8923a',.6,sss=.1,tela=160,ruido=('#c96a1c',3.2,.55));B=mat('#fbf4e6',.6,sss=.1)
    masa([(0,0,.2,.25,1,1.1,.85),(.02,0,.42,.21),(.05,0,.58,.15),*[(.17,s*.09,.1,.075,1.1,1,.9) for s in(-1,1)],*[c for s in(-1,1) for c in cadena((.14,s*.09,.42),(.2,s*.09,.08),.07,.055,6)],*[(.05,s*.2,.12,.15,1.2,.8,.8) for s in(-1,1)]],G,g,vox=.016);masa([*cadena((.17,0,.56),(.2,0,.3),.1,.12,6,(.7,1,1))],B,g,vox=.014)
    h=grupo(g,(.1,0,.82));masa([(0,0,0,.25,.95,1.12,.92),(.12,.07,-.08,.1),(.12,-.07,-.08,.1)],G,h,vox=.016);masa([(.17,.055,-.09,.075),(.17,-.055,-.09,.075),(.14,0,-.15,.06)],B,h,vox=.012);esfera(.024,mat('#ee7f86',.3,coat=.5),h,(.248,0,-.055),s=(.7,1.3,.9));ca={}
    for s in(-1,1):
        o=cil(.105,.2,G,h,(-.0,s*.16,.24),(-s*.28,-.05,0),r2=.012,bev=.02);cil(.07,.14,mat('#ee9f90',.6),h,(.03,s*.158,.225),(-s*.28,.05,0),r2=.008,bev=.01)
        for k in range(3):tubo([(.2,s*.09,-.09+.02*k),(.2,s*.3,-.11+.05*k),(.17,s*.42,-.14+.07*k)],[.004,.004,.002],mat('#ffffff',.5),h)
    for n,(mi,pu,pa) in {'l':((1.0,-.45),.55,.12),'c':((0,0),1.0,-.05),'z':((0,0),1,1)}.items():
        c=ca[n]=grupo(h)
        for s in(-1,1):
            e=grupo(c,(.16,s*.105,.055),(0,-.1,s*.35))
            if pa<.9:esfera(.082,mat('#d7ef7a',.15,coat=1),e,s=(.75,1,1.12));q=grupo(e,(0,0,0),(0,-mi[1]*.5,mi[0]*.55));esfera(.05,mat('#0d0a09',.1,coat=1),q,(.04,0,0),s=(.6,pu,1.25));esfera(.014,mat('#ffffff',.2,emi=2),q,(.07,.018,.03))
            l=esfera(.086,G,e,s=(.77,1.0,1.13))
            if pa<.9:bm=bmesh.new();bm.from_mesh(l.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,.086*(1-2*pa)),plane_no=(0,0,1),clear_inner=True);bm.to_mesh(l.data);bm.free()
    co=grupo(g,(-.18,0,.12));masa([*cadena((0,0,0),(-.3,.1,.02),.06,.055,7),*cadena((-.3,.1,.02),(-.42,.14,.3),.055,.045,7),*cadena((-.42,.14,.3),(-.3,.12,.48),.045,.035,5)],G,co,vox=.014);return g,h,ca,co
def t_n():
    calle(-14,10);t0=T[13];gg=grupo();RO=mat('#d3261c',.3,coat=.8);CRo=mat(CR,.14,1)
    caja((.62,.42,.08),RO,gg,(0,0,.06),r=.03);cil(.15,.42,RO,gg,(0,0,.3),bev=.02);cil(.17,.05,RO,gg,(0,0,.5),bev=.015);cil(.055,.2,RO,gg,(.22,-.0,.18),bev=.01);pa=grupo(gg,(.22,0,.27));tubo([(0,0,0),(.12,-.06,.1),(.62,-.3,.42)],.024,CRo,pa);tubo([(.52,-.25,.36),(.66,-.32,.445)],.036,mat('#17181b',.7),pa);texto('2 TON',.11,mat('#ffffff',.5),gg,(.153,0,.3),(PI/2,0,PI/2),F)
    va=cil(.075,1.4,CRo,gg,(0,0,-.2),bev=.01);pt=cil(.2,.05,RO,gg,(0,0,.55),bev=.015);g,h,ca,co=gato(gg);g.scale=(1.05,)*3
    rb=rueda_base('doble')
    for i in range(3):copia(rb,None,(-.35+.05*i,1.15+.04*i,.14+.29*i),(PI/2,0,.4*i))
    copia(rb,None,(.5,.98,.27),(0,.3,.5));m,v=motor(None,(-1.7,.1,0));m.rotation_euler=(0,0,.5);tg,_=turbo(None,(.75,-.85,.2),.6,1.1);camara((3.6,-1.3,1.15),(0,.12,1.0),46,None,3);t1=w_(12,2)
    def f(t):
        e=t-t0;b=max(0,e-.15)*3.2;n=int(b);u=min(5,n+sm((b-n)*2));al=.13*u;pt.location.z=.55+al;va.location.z=-.2+al;g.location.z=.575+al;pa.rotation_euler=(0,.35*math.cos(b*2*PI)*(n<5),0);q=t-t1-.1;g.rotation_euler=(0,0,-.05);k='l' if q<0 else 'z' if .55<q<.66 else 'c'
        for nn,c in ca.items():oculta(c,nn!=k)
        h.rotation_euler=(0,.12*(q<0),-.6*(q<0)-.3*(q>=0));co.rotation_euler=(.25*math.sin(t*6),0,.3*math.sin(t*5));g.scale=(1.05,1.05,1.05*(1+.05*math.sin(b*2*PI)*(n<5)));z=e/2.5;pcam((3.7-.6*z,-1.35+.1*z,1.2+.45*z),(0,.12,1.0+.42*z),46,(.2,0,1.5+.3*z))
    return f
TOMA={k:globals()['t_'+k] for k in ID}
def arma(k):
    limpio();C.preferences.edit.keyframe_new_interpolation_type='LINEAR';kit._M.clear();RU.clear();_HU.clear();PE.OREJAS.clear();ajusta(W,H,int(os.environ.get('M','7')),.1);y=C.scene.cycles;y.max_bounces=3;y.diffuse_bounces=2;y.glossy_bounces=2;y.transparent_max_bounces=90;y.use_light_tree=False;f=TOMA[k]();hornea();return f
TR=lambda o:(tuple(o.location),tuple(o.rotation_euler),tuple(o.scale))
def borra(n):
    for o in [o for o in D.objects if o not in n]:
        d=o.data;D.objects.remove(o)
        if d and d.users==0:(D.meshes if isinstance(d,bpy.types.Mesh) else D.curves).remove(d)
def dibuja(f,t,ruta):
    """barrido de movimiento de verdad: mide donde esta cada pieza un pelo antes y un pelo despues"""
    s=C.scene;n=set(D.objects);h=.5*.24/FPS;P=[o for o in D.objects if o.data is None or o.type in('CAMERA','MESH')];f(t-h);A_={o:TR(o) for o in P};borra(n);f(t+h);B_={o:TR(o) for o in P};borra(n);f(t);K=[]
    if os.environ.get('MB','1')=='1' and all((Vector(A_[c][0])-Vector(B_[c][0])).length<1.2 for c in(s.camera,)):
        s.render.use_motion_blur=True;s.render.motion_blur_shutter=1.0
        for o in P:
            a,b=A_[o],B_[o]
            if a==b or o.hide_render or (Vector(a[2])-Vector(b[2])).length>.15:continue
            for fr,q in((0,a),(1,b)):o.location,o.rotation_euler,o.scale=q;[o.keyframe_insert(k,frame=fr+.5) for k in('location','rotation_euler','scale')]
            K.append(o)
    s.frame_set(1);s.render.filepath=ruta;s.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)
    for o in K:
        a=o.animation_data.action if o.animation_data else None;o.animation_data_clear()
        if a and a.users==0:D.actions.remove(a)
    borra(n)
if __name__=='__main__':
    O='/tmp/sc';os.makedirs(O,exist_ok=True)
    if sys.argv[1]=='tomas':print({k:(round(a,2),round(b,2),round((b-a)*FPS)) for k,(a,b) in SH.items()})
    if sys.argv[1]=='hoja':
        ul=None
        for x in sys.argv[2:]:
            t=float(x);k=next((q for q in ID if SH[q][0]<=t<SH[q][1]),'n');t0=time.time()
            if k!=ul:f=arma(k);ul=k;ta=time.time()-t0
            C.scene.render.resolution_percentage=int(os.environ.get('P','50'));dibuja(f,t,f'{O}/h_{t:05.2f}.png');print('HOJA',k,t,'armar',round(ta,1),'total',round(time.time()-t0,1),flush=True)
    if sys.argv[1]=='parche':  # parche toma x0 x1 y0 y1 (de abajo a arriba): redibuja un pedazo
        from PIL import Image,ImageFilter
        k=sys.argv[2];rec=[float(q) for q in sys.argv[3:7]];o=f'{O}/{k}';a,b=SH[k];os.makedirs(o+'/p',exist_ok=True);f=None
        for p in sorted(q for q in os.listdir(o) if q[0]=='0' and q.endswith('.png')):
            if os.path.exists(f'{o}/p/{p}'):continue
            if f is None:f=arma(k);r=C.scene.render;r.use_border=True;r.use_crop_to_border=False;r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=rec
            t0=time.time();dibuja(f,a+int(p[:4])/FPS,o+'/_q.png');x0,x1,y0,y1=rec;q=14;M=Image.new('L',(W,H),0);M.paste(255,(int(x0*W)+(q if x0>0 else 0),0 if y1>=1 else int((1-y1)*H)+q,int(x1*W)-(q if x1<1 else 0),int((1-y0)*H)-(q if y0>0 else 0)));M=M.filter(ImageFilter.GaussianBlur(5));A_=Image.open(f'{o}/{p}').convert('RGB');A_.paste(Image.open(o+'/_q.png').convert('RGB'),(0,0),M);A_.save(f'{o}/p/{p}');print('PARCHE',k,p,round(time.time()-t0,1),flush=True)
    if sys.argv[1]=='toma':
        for k in sys.argv[2:]:
            o=f'{O}/{k}';os.makedirs(o,exist_ok=True);a,b=SH[k];N=math.ceil((b-a)*FPS)+1;f=None
            for i in range(N):
                p=f'{o}/{i:04d}.png'
                if os.path.exists(p):continue
                if f is None:f=arma(k)
                t0=time.time();dibuja(f,a+i/FPS,o+'/_t.png');os.replace(o+'/_t.png',p);print('CUADRO',k,i,N,round(time.time()-t0,1),flush=True)

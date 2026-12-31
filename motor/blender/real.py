# Capas de realismo: texturas hechas con ruido (asfalto, muro, teja, madera), charcos que reflejan, cielo fisico con sol, cerros con neblina.
from kit import *
def _nodo(m):
    m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=next((q for q in n if q.type=='BSDF_PRINCIPLED'),None)
    if b is None:b=n.new('ShaderNodeBsdfPrincipled');o=next((q for q in n if q.type=='OUTPUT_MATERIAL'),None) or n.new('ShaderNodeOutputMaterial');l.new(b.outputs[0],o.inputs[0])
    return n,l,b
def _pos(n,l,esc=(1,1,1),obj=False):
    g=n.new('ShaderNodeTexCoord') if obj else n.new('ShaderNodeNewGeometry');m=n.new('ShaderNodeMapping');m.inputs['Scale'].default_value=esc;l.new(g.outputs['Object' if obj else 'Position'],m.inputs[0]);return m.outputs[0]
def _ruido(n,l,v,s,d=6,r=.6):t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=s;t.inputs['Detail'].default_value=d;t.inputs['Roughness'].default_value=r;l.new(v,t.inputs['Vector']);return t.outputs[0]
def _rango(n,l,x,a,b,c=0,d=1):r=n.new('ShaderNodeMapRange');l.new(x,r.inputs[0]);[setattr(r.inputs[i+1],'default_value',q) for i,q in enumerate((a,b,c,d))];return r.outputs[0]
def _mez(n,l,f,a,b):
    x=n.new('ShaderNodeMix');x.data_type='RGBA'
    if isinstance(f,float):x.inputs[0].default_value=f
    else:l.new(f,x.inputs[0])
    for i,q in((6,a),(7,b)):
        if isinstance(q,str):x.inputs[i].default_value=hexa(q)
        else:l.new(q,x.inputs[i])
    return x.outputs[2]
def _op(n,l,o,a,b):
    m=n.new('ShaderNodeMath');m.operation=o
    for i,q in enumerate((a,b)):
        if isinstance(q,(int,float)):m.inputs[i].default_value=q
        else:l.new(q,m.inputs[i])
    return m.outputs[0]
def _bump(n,l,b,h,f=.4,d=.01):u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=f;u.inputs['Distance'].default_value=d;l.new(h,u.inputs['Height']);l.new(u.outputs[0],b.inputs['Normal'])
def asfalto(charcos=.5):
    k=('asf',charcos)
    if k in kitM:return kitM[k]
    m=D.materials.new('asf');n,l,b=_nodo(m);p=_pos(n,l);gr=_ruido(n,l,p,85,3,.7);ma=_ruido(n,l,p,.9,7);pi=n.new('ShaderNodeTexVoronoi');pi.inputs['Scale'].default_value=130;l.new(p,pi.inputs['Vector']);pied=_rango(n,l,pi.outputs['Distance'],.1,.5)
    pw=n.new('ShaderNodeVectorMath');pw.operation='ADD';nn=n.new('ShaderNodeTexNoise');nn.inputs['Scale'].default_value=2.2;nn.inputs['Detail'].default_value=5;l.new(p,nn.inputs['Vector']);l.new(p,pw.inputs[0]);sc=n.new('ShaderNodeVectorMath');sc.operation='SCALE';sc.inputs[3].default_value=.7;l.new(nn.outputs[1],sc.inputs[0]);l.new(sc.outputs[0],pw.inputs[1])
    gv=n.new('ShaderNodeTexVoronoi');gv.feature='DISTANCE_TO_EDGE';gv.inputs['Scale'].default_value=.62;l.new(pw.outputs[0],gv.inputs['Vector']);gz=_op(n,l,'MULTIPLY',_rango(n,l,gv.outputs[0],.0,.016,1,0),_rango(n,l,_ruido(n,l,p,.35,2),.44,.56))
    c=_mez(n,l,_rango(n,l,ma,.35,.68),'#3c3d42','#5d5d60');c=_mez(n,l,_rango(n,l,pied,0,1,.55,0),c,'#8b8a86');c=_mez(n,l,gz,c,'#121214');ch=_rango(n,l,_ruido(n,l,p,.55,3,.45),1-charcos*.86,1-charcos*.86+.05);c=_mez(n,l,_op(n,l,'MULTIPLY',ch,.72),c,'#17181b');l.new(c,b.inputs['Base Color'])
    l.new(_rango(n,l,ch,0,1,.82,.03),b.inputs['Roughness']);h=_op(n,l,'SUBTRACT',_op(n,l,'ADD',_op(n,l,'MULTIPLY',gr,.5),pied),_op(n,l,'MULTIPLY',gz,2.5));_bump(n,l,b,_op(n,l,'MULTIPLY',h,_rango(n,l,ch,0,1,1,0)),.55,.012);kitM[k]=m;return m
def muro(col):
    k=('muro',col)
    if k in kitM:return kitM[k]
    m=D.materials.new('muro');n,l,b=_nodo(m);p=_pos(n,l);s=n.new('ShaderNodeSeparateXYZ');l.new(p,s.inputs[0]);g=_ruido(n,l,p,1.6,8);f=_ruido(n,l,p,38,4);ch=_ruido(n,l,_pos(n,l,(5,5,.45)),1.3,5);su=_op(n,l,'MULTIPLY',_rango(n,l,s.outputs[2],0,.9,1,.0),_rango(n,l,g,.3,.6));c=_mez(n,l,_op(n,l,'MULTIPLY',_rango(n,l,ch,.5,.75),.35),col,'#7d6f5c');c=_mez(n,l,_op(n,l,'MULTIPLY',su,.75),c,'#5f5242');des=_rango(n,l,_ruido(n,l,p,2.3,9,.7),.64,.66);c=_mez(n,l,des,c,'#a39a8b');l.new(c,b.inputs['Base Color']);b.inputs['Roughness'].default_value=.88;_bump(n,l,b,_op(n,l,'SUBTRACT',f,_op(n,l,'MULTIPLY',des,.8)),.35,.02);kitM[k]=m;return m
def teja(col='#a8402f',lata=False):
    k=('teja',col,lata)
    if k in kitM:return kitM[k]
    m=D.materials.new('teja');n,l,b=_nodo(m);p=_pos(n,l);w=n.new('ShaderNodeTexWave');w.bands_direction='X';w.inputs['Scale'].default_value=1.9;l.new(p,w.inputs['Vector']);ox=_rango(n,l,_ruido(n,l,p,2.1,9,.65),.5,.66);c=_mez(n,l,ox,col,'#5d2d1c');c=_mez(n,l,_rango(n,l,w.outputs[1],0,.25,.55,0),c,'#2a1510');l.new(c,b.inputs['Base Color']);b.inputs['Metallic'].default_value=.15;l.new(_rango(n,l,ox,0,1,.42,.85),b.inputs['Roughness']);_bump(n,l,b,w.outputs[1],.9,.06);kitM[k]=m;return m
def madera(col='#efeae0',vieja='#7a6650',cuanto=.55):
    k=('mad',col,vieja)
    if k in kitM:return kitM[k]
    m=D.materials.new('mad');n,l,b=_nodo(m);v=_ruido(n,l,_pos(n,l,(30,30,2.2)),1.6,6);p=_pos(n,l);d=_rango(n,l,_ruido(n,l,p,7,8,.7),cuanto,cuanto+.06);c=_mez(n,l,d,col,vieja);c=_mez(n,l,_rango(n,l,v,.55,.75,0,.4),c,'#5a4a3a');l.new(c,b.inputs['Base Color']);b.inputs['Roughness'].default_value=.7;_bump(n,l,b,v,.4,.008);kitM[k]=m;return m
def tierra(a='#5f8a33',b_='#8a7a3f',c_='#4a6d28'):
    k=('tierra',a)
    if k in kitM:return kitM[k]
    m=D.materials.new('tierra');n,l,b=_nodo(m);p=_pos(n,l);c=_mez(n,l,_rango(n,l,_ruido(n,l,p,.22,6),.4,.62),a,b_);c=_mez(n,l,_rango(n,l,_ruido(n,l,p,14,5),.4,.7,0,.7),c,c_);l.new(c,b.inputs['Base Color']);b.inputs['Roughness'].default_value=.95;_bump(n,l,b,_ruido(n,l,p,24,6),.8,.05);kitM[k]=m;return m
def sol(alto=38,giro=130,fuerza=1.0,polvo=1.2,nubes=.5):
    """cielo fisico + nubes. alto en grados: 40 dia, 8 atardecer"""
    w=D.worlds.new('w');C.scene.world=w;w.use_nodes=True;n=w.node_tree.nodes;l=w.node_tree.links;n.clear();o=n.new('ShaderNodeOutputWorld');b=n.new('ShaderNodeBackground');s=n.new('ShaderNodeTexSky')
    try:s.sky_type='MULTIPLE_SCATTERING'
    except TypeError:s.sky_type='NISHITA'
    s.sun_disc=False;s.sun_elevation=math.radians(alto);s.sun_rotation=math.radians(giro)
    for k_,v in(('aerosol_density',polvo),('dust_density',polvo)):
        if hasattr(s,k_):setattr(s,k_,v)
    t=n.new('ShaderNodeTexCoord');se=n.new('ShaderNodeSeparateXYZ');l.new(t.outputs['Generated'],se.inputs[0]);z=_op(n,l,'MAXIMUM',se.outputs[2],.03);co=n.new('ShaderNodeCombineXYZ');zz=_op(n,l,'ADD',z,.12);l.new(_op(n,l,'DIVIDE',se.outputs[0],zz),co.inputs[0]);l.new(_op(n,l,'DIVIDE',se.outputs[1],zz),co.inputs[1]);nu=_ruido(n,l,co.outputs[0],1.15,9,.58);f=_op(n,l,'MULTIPLY',_rango(n,l,nu,1.02-nubes,1.24-nubes),_rango(n,l,se.outputs[2],.02,.2));sk=n.new('ShaderNodeVectorMath');sk.operation='SCALE';sk.inputs[3].default_value=.11*fuerza;l.new(s.outputs[0],sk.inputs[0]);u=sm_(alto/35);cn='#ffb98a' if alto<18 else '#ffffff';l.new(_mez(n,l,_op(n,l,'MULTIPLY',f,.85),sk.outputs[0],cn),b.inputs[0]);b.inputs[1].default_value=1;l.new(b.outputs[0],o.inputs[0])
    L=luz('SUN',(0,0,5),(0,0,0),5.2*fuerza,'#ffb070' if alto<18 else '#fff0da',ang=.012);a=math.radians(giro);e=math.radians(alto);d=Vector((math.sin(a)*math.cos(e),math.cos(a)*math.cos(e),math.sin(e)));L.rotation_euler=d.to_track_quat('Z','Y').to_euler();return L,b
def sm_(x):x=max(0,min(1,x));return x*x*(3-2*x)
def cerros(x,cols=('#7f9a8c','#9fb4b8','#bccad0'),y=(46,70,100),ambos=True):
    for i,(c,q) in enumerate(zip(cols,y)):
        for s in((1,-1) if ambos else (1,)):
            r=random.Random(i*3+s);N=80;v=[];f=[];an=260
            for j in range(N+1):
                u=j/N;h=(5+4*i)*(.55+.45*math.sin(u*9+i*2+s))+(2.2+i)*math.sin(u*23+i)+r.random()*.7;v+=[(x-an/2+an*u,s*q,-2),(x-an/2+an*u,s*(q+6),max(1.2,h))]
            for j in range(N):f.append((2*j,2*j+2,2*j+3,2*j+1))
            me=D.meshes.new('ce');me.from_pydata(v,[],f);o=D.objects.new('ce',me);C.scene.collection.objects.link(o);me.materials.append(mat(c,1))
import kit as _k
kitM=_k._M

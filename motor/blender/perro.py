# Perro salchicha propio (mira a +x). perro(largo, ...) -> grupo. camion=True le pone ejes, escapes, bocinas y parachoque
from kit import *
from kit import _obj,_fin
def piel(oscuro='#8a3c17',claro='#dc8c42',corte=.62,suave=.22,escala=1,local=False):
    m=D.materials.new('piel');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=next((q for q in n if q.type=='BSDF_PRINCIPLED'),None)
    if b is None:b=n.new('ShaderNodeBsdfPrincipled');o=next((q for q in n if q.type=='OUTPUT_MATERIAL'),None) or n.new('ShaderNodeOutputMaterial');l.new(b.outputs[0],o.inputs[0])
    g=n.new('ShaderNodeTexCoord' if local else 'ShaderNodeNewGeometry');P='Object' if local else 'Position';s=n.new('ShaderNodeSeparateXYZ');l.new(g.outputs[P],s.inputs[0]);nz=n.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=5;l.new(g.outputs[P],nz.inputs['Vector']);a=n.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';l.new(nz.outputs[0],a.inputs[0]);a.inputs[1].default_value=.16;l.new(s.outputs[2],a.inputs[2]);r=n.new('ShaderNodeMapRange');l.new(a.outputs[0],r.inputs[0]);r.inputs[1].default_value=corte;r.inputs[2].default_value=corte+suave;x=n.new('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=hexa(claro);x.inputs[7].default_value=hexa(oscuro);l.new(r.outputs[0],x.inputs[0]);l.new(x.outputs[2],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=.42;b.inputs['Subsurface Weight'].default_value=.12;b.inputs['Subsurface Radius'].default_value=(.1,.04,.02);b.inputs['Subsurface Scale'].default_value=.15;b.inputs['Sheen Weight'].default_value=.06
    f=n.new('ShaderNodeTexNoise');f.inputs['Scale'].default_value=120;f.inputs['Detail'].default_value=4;mp=n.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.18,1,1);l.new(g.outputs[P],mp.inputs['Vector']);l.new(mp.outputs[0],f.inputs['Vector']);u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=.35;u.inputs['Distance'].default_value=.012;l.new(f.outputs[0],u.inputs['Height']);l.new(u.outputs[0],b.inputs['Normal']);return m
def masa(L,m,p=None,vox=.022,it=16):
    """funde bolas [(x,y,z,r,sx,sy,sz)] en una sola forma suave"""
    bm=bmesh.new()
    for q in L:
        x,y,z,r=q[:4];s=q[4:7] if len(q)>4 else(1,1,1);bmesh.ops.create_uvsphere(bm,u_segments=28,v_segments=18,radius=r,matrix=Matrix.Translation((x,y,z))@Matrix.Diagonal((*s,1)))
    o=_fin(_obj(bm),m,p,(0,0,0),(0,0,0));a=o.modifiers.new('r','REMESH');a.mode='VOXEL';a.voxel_size=vox;a.use_smooth_shade=True;b=o.modifiers.new('s','SMOOTH');b.iterations=it;b.factor=.5;c=o.modifiers.new('u','SUBSURF');c.levels=c.render_levels=1;return o
def cadena(A,B,r0,r1,n=9,s=(1,1,1)):
    A,B=Vector(A),Vector(B);return[(*A.lerp(B,i/(n-1)),r0+(r1-r0)*i/(n-1),*s) for i in range(n)]
def ruedita(p,pos,r=.24,an=.15,aro='#e9e6df'):
    g=grupo(p,pos,(PI/2,0,0));N=mat('#1a191b',.8,tela=70);cil(r,an,N,g,bev=.045);cil(r*.62,an+.012,mat('#d5d3cf',.18,1),g,bev=.012)
    for s in(-1,1):
        cil(r*.2,an+.06,mat('#d5d3cf',.15,1),g,bev=.01)
        for i in range(8):a=i*PI/4;cil(.014,.02,mat('#8f8d8a',.25,1),g,(math.cos(a)*r*.4,math.sin(a)*r*.4,s*(an/2+.01)),bev=.003,seg=6)
        for i in range(6):a=i*PI/3+.3;cil(r*.085,.004,mat('#141416',.9),g,(math.cos(a)*r*.52,math.sin(a)*r*.52,s*(an/2+.0075)),bev=0,seg=16)
    for i in range(22):a=i*PI/11;caja((.03,.022,an*.96),N,g,(math.cos(a)*r*.985,math.sin(a)*r*.985,0),(0,0,a),r=.005,seg=1)
    return g
OREJAS={}
def cara(p,M,boca=.5,mira=(0,0),parp=.1,ceja=0,oreja=0,gorra=None):
    h=grupo(p);masa([(0,0,.03,.29,1.05,.95,1),(.12,0,-.02,.25),*cadena((.2,0,-.06),(.62,0,-.1),.185,.125,8,(1,.95,.82)),(.0,.17,-.05,.17),(.0,-.17,-.05,.17),(.15,.12,.16,.1),(.15,-.12,.16,.1)],M,h)
    masa([*cadena((.12,0,-.2-.02*boca),(.5,0,-.215-.17*boca),.125,.075,8,(1,1,.5))],M,h)
    if boca>.15:
        masa([*cadena((.15,0,-.17-.02*boca),(.46,0,-.17-.12*boca),.085,.055,6,(1,1.05,.4))],mat('#6a1f26',.5),h);masa([*cadena((.2,0,-.165-.04*boca),(.52,0,-.17-.14*boca),.07,.072,7,(1,1,.28)),(.55,0,-.185-.155*boca,.07,1,1,.4),(.585,0,-.2-.2*boca,.064,.8,1,.7)],mat('#ee7f86',.28,sss=.3,coat=.4),h)
    esfera(.082,mat('#17120f',.18,coat=1),h,(.735,0,-.055),s=(.8,1.12,.85));
    for s in(-1,1):
        e=grupo(h,(.2,s*.155,.13),(0,-.1,s*.42));esfera(.112,mat('#fbf9f3',.2,coat=.8),e,s=(.75,.95,1.12));q=grupo(e,(0,0,0),(0,-mira[1]*.45,mira[0]*.5));esfera(.071,mat('#8a4a1c',.15,coat=1),q,(.048,0,0),s=(.62,1,1.08));esfera(.045,mat('#0d0a09',.1,coat=1),q,(.071,0,0),s=(.6,1,1.08));esfera(.016,mat('#ffffff',.2,emi=2),q,(.098,.022,.034));esfera(.008,mat('#ffffff',.2,emi=1.5),q,(.1,-.02,-.02))
        l=esfera(.119,M,e,s=(.78,.98,1.14));bm=bmesh.new();bm.from_mesh(l.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,.119*(1-2*parp)),plane_no=(.0,s*-.25*ceja,1),clear_inner=True);bm.to_mesh(l.data);bm.free()
        l2=esfera(.1175,M,e,s=(.78,.98,1.14));bm=bmesh.new();bm.from_mesh(l2.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,-.07+.03*max(0,boca-.5)),plane_no=(0,0,1),clear_outer=True);bm.to_mesh(l2.data);bm.free()
        tubo([(.045,-.085,.135+ceja*.03*s),(.075,0,.16),(.035,.085,.135-ceja*.03*s)],[.012,.02,.012],mat('#4a1f0e',.7),e)
        # oreja larga
        ej=grupo(h,(-.05,s*.27,.13));OREJAS.setdefault(h.name,[]).append((ej,s));o=masa([*cadena((0,0,0),(.03,s*(.10+oreja*.35),-.49+oreja*.42),.105,.165,10,(1,.34,1))],piel('#5a2812','#6b3317',-5),ej,vox=.018)
    if gorra:
        G=mat(gorra,.75,tela=170);g=esfera(.27,G,h,(-.03,0,.13),(0,-.2,0),s=(1,.95,.95));bm=bmesh.new();bm.from_mesh(g.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,.09),plane_no=(0,0,1),clear_inner=True);bm.to_mesh(g.data);bm.free();g.modifiers.new('s','SOLIDIFY').thickness=.014
    return h
def perro(pos=(0,0,0),giro=0,largo=2.0,alza=0,ejes=None,trasero_ruedas=False,camion=False,patas=True,cab={},gcab=(0,0,0),panza=.0):
    g=grupo(None,pos,(0,0,giro));z=.62+alza;M=piel(corte=z-.1);x0,x1=-largo/2,largo/2;n=max(12,int(largo*9))
    B=[]
    for i in range(n):
        u=i/(n-1);B.append((x0+(x1-x0)*u,0,z-panza*math.sin(u*PI),.27+.035*math.cos(u*2*PI)+(.05*u),1,1,.98))
    B+=[(x1+.08,0,z+.02,.33),(x0+.02,0,z+.02,.3),*cadena((x1+.18,0,z+.18),(x1+.4,0,z+.52),.23,.19,6)]
    if patas or trasero_ruedas:
        for s in(-1,1):B+=[*cadena((x1+.05,s*.17,z-.08),(x1+.08,s*.2,.1+alza),.15,.085,7),(x1+.15,s*.2,.07+alza,.09,1.35,1,.75)]
    if patas:
        for s in(-1,1):B+=[*cadena((x0+.02,s*.17,z-.03),(x0-.03,s*.2,.1+alza),.18,.085,7),(x0+.05,s*.2,.07+alza,.09,1.35,1,.75)]
    masa(B,M,g);masa([*cadena((x0-.2,0,z+.12),(x0-.62,0,z+.5),.085,.03,10)],M,g,vox=.014)
    h=cara(g,M,**cab);h.location=(x1+.5,0,z+.78);h.rotation_euler=gcab;CR=mat('#d5d3cf',.14,1);RJ=mat('#c8281e',.25,coat=1);NE=mat('#1b1c20',.55)
    co=toro(.2,.035,RJ,g,(x1+.36,0,z+.42),(0,.62,0));esfera(.05,mat('#e8c23a',.2,1),g,(x1+.56,0,z+.27))
    if trasero_ruedas:
        AZ=mat('#2f7ae5',.3,coat=.8)
        for s in(-1,1):
            ruedita(g,(x0-.05,s*.42,.24));tubo([(x0-.05,s*.36,.24),(x0,s*.36,z),(x0+.5,s*.36,z+.02),(x1-.12,s*.37,z+.05)],.022,AZ,g)
        tubo([(x0-.05,-.42,.24),(x0-.05,.42,.24)],.024,CR,g);toro(.33,.035,NE,g,(x1-.18,0,z+.02),(0,PI/2,0));toro(.32,.03,NE,g,(x0+.18,0,z),(0,PI/2,0))
        for s in(-1,1):masa([*cadena((x0-.02,s*.17,z-.05),(x0-.25,s*.17,z-.27),.17,.085,6)],M,g)
    if camion:
        zc=.40
        for s in(-1,1):
            caja((largo+.5,.07,.12),mat('#c8281e',.3,coat=.8),g,(-.02,s*.2,zc),r=.02)
            # ballestas, soportes, tapabarros
        for x in ejes:
            tubo([(x,-.55,.26),(x,.55,.26)],.04,NE,g);esfera(.1,NE,g,(x,0,.27))
            for s in(-1,1):
                ruedita(g,(x,s*.4,.26),.26,.14);ruedita(g,(x,s*.57,.26),.26,.14)
                for k in range(3):tubo([(x-.2+.03*k,s*.24,zc-.04-.0),(x,s*.24,zc-.1-.02*k),(x+.2-.03*k,s*.24,zc-.04)],.012,CR,g)
            for s in(-1,1):tubo([(x,s*.21,zc),(x,s*.31,z-.05),(x,s*.2,z+.26),(x,0,z+.325)],.018,NE,g)
        # defensa cromada y focos
        tubo([(x1+.32,-.62,.36),(x1+.56,-.5,.36),(x1+.62,0,.36),(x1+.56,.5,.36),(x1+.32,.62,.36)],.085,CR,g)
        for s in(-1,1):
            f=cil(.1,.1,CR,g,(x1+.62,s*.36,.52),(0,PI/2,0),bev=.02);esfera(.085,mat('#fff3d2',.1,emi=2.5),g,(x1+.67,s*.36,.52),s=(.35,1,1))
            # escapes
            for x in(x1-.32,):
                tubo([(x,s*.32,z-.1),(x,s*.42,z+.1),(x,s*.42,z+.6),(x,s*.42,z+1.02),(x-.12,s*.42,z+1.14)],.052,CR,g);cil(.08,.42,CR,g,(x,s*.42,z+.55),bev=.02)
                for k in range(5):toro(.084,.008,NE,g,(x,s*.42,z+.4+k*.075))
            # bocinas
            q=grupo(h,(-.06,s*.09,.42),(0,PI/2-.08,0));cil(.03,.3,CR,q,(0,0,0),bev=.004);cil(.03,.16,CR,q,(0,0,.21),r2=.085,bev=.004);cil(.07,.006,mat('#15161a',.6),q,(0,0,.291),bev=0);toro(.08,.009,CR,q,(0,0,.29))
            # estanque
        cil(.17,.8,CR,g,(x1-1.0,-.42,.62),(0,PI/2,0),bev=.04);cil(.17,.8,CR,g,(x1-1.0,.42,.62),(0,PI/2,0),bev=.04)
        for i in range(int(largo*2.2)):
            x=x0+.15+i*.45
            for s in(-1,1):esfera(.026,mat('#ffae2e',.2,emi=5),g,(x,s*.245,zc+.075))
        # patente trasera y faldones
        for s in(-1,1):caja((.02,.3,.3),NE,g,(ejes[0]-.36,s*.48,.25),r=.005);esfera(.05,mat('#ff2a1e',.2,emi=3),g,(x0-.3,s*.2,zc),s=(.4,1,1))
    return g

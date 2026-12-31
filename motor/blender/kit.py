# Kit de Blender (Cycles) para historias con luz de cine. Z arriba. Todo se arma con piezas redondeadas propias.
import bpy,bmesh,math,random
from mathutils import Vector,Matrix,Euler
PI=math.pi;C=bpy.context;D=bpy.data
def limpio():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def hexa(h):
    h=h.lstrip('#');v=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple((x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4) for x in v)+(1,)
_M={}
def mat(col,rug=.55,met=0,sss=0,coat=0,emi=0,alfa=1,nombre=None,ruido=None,tela=0,trans=0):
    """ruido=(color2,escala,umbral): manchas (oxido, tierra). tela=relieve fino"""
    k=(col,rug,met,sss,coat,emi,alfa,str(ruido),tela,trans)
    if k in _M:return _M[k]
    m=D.materials.new(nombre or 'm');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=next(q for q in n if q.type=='BSDF_PRINCIPLED') if any(q.type=='BSDF_PRINCIPLED' for q in n) else None
    if b is None:
        b=n.new('ShaderNodeBsdfPrincipled');o=next((q for q in n if q.type=='OUTPUT_MATERIAL'),None) or n.new('ShaderNodeOutputMaterial');l.new(b.outputs[0],o.inputs[0])
    I=b.inputs;I['Base Color'].default_value=hexa(col);I['Roughness'].default_value=rug;I['Metallic'].default_value=met;I['Alpha'].default_value=alfa
    if sss:I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=(.12,.05,.03);I['Subsurface Scale'].default_value=.25
    if coat:I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.12
    if trans:I['Transmission Weight'].default_value=trans;I['IOR'].default_value=1.12
    if emi:I['Emission Color'].default_value=hexa(col);I['Emission Strength'].default_value=emi
    if ruido:
        c2,e,u=ruido;t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=e;t.inputs['Detail'].default_value=9;t.inputs['Roughness'].default_value=.62;co=n.new('ShaderNodeTexCoord');l.new(co.outputs['Object'],t.inputs['Vector']);r=n.new('ShaderNodeMapRange');r.inputs[1].default_value=u;r.inputs[2].default_value=u+.07;l.new(t.outputs[0],r.inputs[0]);x=n.new('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=hexa(col);x.inputs[7].default_value=hexa(c2);l.new(r.outputs[0],x.inputs[0]);l.new(x.outputs[2],I['Base Color']);y=n.new('ShaderNodeMapRange');y.inputs[3].default_value=rug;y.inputs[4].default_value=.9;l.new(r.outputs[0],y.inputs[0]);l.new(y.outputs[0],I['Roughness'])
    if tela:
        t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=tela;t.inputs['Detail'].default_value=3;u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=.18;u.inputs['Distance'].default_value=.01;l.new(t.outputs[0],u.inputs['Height']);l.new(u.outputs[0],I['Normal'])
    _M[k]=m;return m
def _fin(o,m,p,pos,rot,suave=True):
    if m:o.data.materials.append(m)
    o.location=pos;o.rotation_euler=rot
    if p:o.parent=p
    if suave:
        for f in o.data.polygons:f.use_smooth=True
    return o
def _obj(bm,n='o'):
    me=D.meshes.new(n);bm.to_mesh(me);bm.free();o=D.objects.new(n,me);C.scene.collection.objects.link(o);return o
def grupo(p=None,pos=(0,0,0),rot=(0,0,0)):
    o=D.objects.new('g',None);C.scene.collection.objects.link(o);o.location=pos;o.rotation_euler=rot;o.parent=p;return o
def caja(t,m,p=None,pos=(0,0,0),rot=(0,0,0),r=.04,techo=None,seg=4):
    """t=(x,y,z). techo=(fx,fy,dx): achica y corre la cara de arriba"""
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:
        v.co=Vector((v.co.x*t[0],v.co.y*t[1],v.co.z*t[2]))
        if techo and v.co.z>0:v.co.x=v.co.x*techo[0]+techo[2];v.co.y*=techo[1]
    o=_obj(bm);b=o.modifiers.new('b','BEVEL');b.width=min(r,min(t)*.49);b.segments=seg;b.limit_method='NONE';_fin(o,m,p,pos,rot);w=o.modifiers.new('n','WEIGHTED_NORMAL');return o
def esfera(r,m,p=None,pos=(0,0,0),rot=(0,0,0),s=(1,1,1),seg=40):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r);o=_fin(_obj(bm),m,p,pos,rot);o.scale=s;return o
def cil(r,h,m,p=None,pos=(0,0,0),rot=(0,0,0),r2=None,bev=.01,seg=48):
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h);o=_obj(bm)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3;b.angle_limit=.8
    _fin(o,m,p,pos,rot);o.modifiers.new('n','WEIGHTED_NORMAL');return o
def toro(R,r,m,p=None,pos=(0,0,0),rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=56,minor_segments=18);o=C.object;return _fin(o,m,p,pos,rot)
def tubo(pts,r,m,p=None):
    """tubo suave por puntos; r numero o lista"""
    cu=D.curves.new('t','CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=8;cu.use_fill_caps=True;cu.resolution_u=14;s=cu.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for i,(b,q) in enumerate(zip(s.bezier_points,pts)):b.co=q;b.handle_left_type=b.handle_right_type='AUTO';b.radius=r[i] if isinstance(r,(list,tuple)) else r
    o=D.objects.new('t',cu);C.scene.collection.objects.link(o);cu.materials.append(m);o.parent=p;return o
def texto(s,tam,m,p=None,pos=(0,0,0),rot=(0,0,0),fuente=None,prof=.002):
    c=D.curves.new('tx','FONT');c.body=s;c.size=tam;c.align_x='CENTER';c.align_y='CENTER';c.extrude=prof
    if fuente:c.font=D.fonts.load(fuente)
    o=D.objects.new('tx',c);C.scene.collection.objects.link(o);c.materials.append(m);o.location=pos;o.rotation_euler=rot;o.parent=p;return o
def pasto(n,ancho,largo,centro=(0,0),evita=None,col='#7d9a45',alto=.14,sem=1):
    rnd=random.Random(sem);v=[];f=[]
    while len(f)<n:
        x=centro[0]+(rnd.random()-.5)*ancho;y=centro[1]+(rnd.random()-.5)*largo
        if evita and evita(x,y):continue
        a=rnd.random()*6.28;h=alto*(.45+rnd.random()*.9);w=.009+.006*rnd.random();i=len(v);dx,dy=math.cos(a)*w,math.sin(a)*w;ix=(rnd.random()-.5)*h*.9;iy=(rnd.random()-.5)*h*.9;v+=[(x-dx,y-dy,0),(x+dx,y+dy,0),(x+ix,y+iy,h)];f.append((i,i+1,i+2))
    me=D.meshes.new('pasto');me.from_pydata(v,[],f);o=D.objects.new('pasto',me);C.scene.collection.objects.link(o);me.materials.append(mat(col,.7,ruido=('#c2a552',1.2,.5)));return o
def luz(tipo,pos,rot,e,col='#ffffff',tam=1,ang=.02):
    l=D.lights.new('l',tipo);l.energy=e;l.color=hexa(col)[:3];o=D.objects.new('l',l);C.scene.collection.objects.link(o);o.location=pos;o.rotation_euler=rot
    o.visible_camera=False
    if tipo=='SUN':l.angle=ang
    if tipo=='AREA':l.size=tam
    if tipo in('POINT','SPOT'):l.shadow_soft_size=tam
    return o
def mira(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler();return o
def camara(pos,a,mm=50,foco=None,f=2.2):
    c=D.cameras.new('c');o=D.objects.new('c',c);C.scene.collection.objects.link(o);o.location=pos;mira(o,a);c.lens=mm;c.sensor_fit='VERTICAL';c.sensor_height=36;c.dof.use_dof=True;c.dof.focus_distance=(Vector(foco or a)-Vector(pos)).length;c.dof.aperture_fstop=f;C.scene.camera=o;return o
def cielo(arriba,medio,abajo,fuerza=1):
    w=D.worlds.new('w');C.scene.world=w;w.use_nodes=True;n=w.node_tree.nodes;l=w.node_tree.links;n.clear();o=n.new('ShaderNodeOutputWorld');b=n.new('ShaderNodeBackground');b.inputs[1].default_value=fuerza;t=n.new('ShaderNodeTexCoord');s=n.new('ShaderNodeSeparateXYZ');r=n.new('ShaderNodeValToRGB');l.new(t.outputs['Generated'],s.inputs[0]);l.new(s.outputs[2],r.inputs[0]);l.new(r.outputs[0],b.inputs[0]);l.new(b.outputs[0],o.inputs[0]);e=r.color_ramp.elements;e[0].position=0;e[0].color=hexa(abajo);e[1].position=.55;e[1].color=hexa(arriba);q=e.new(.16);q.color=hexa(medio)
def ajusta(x=720,y=1280,m=24,luzexp=0):
    s=C.scene;r=s.render;r.engine='CYCLES';s.cycles.samples=m;s.cycles.use_denoising=True;s.cycles.max_bounces=5;s.cycles.diffuse_bounces=3;s.cycles.glossy_bounces=3;s.cycles.transmission_bounces=4;s.cycles.transparent_max_bounces=6;s.cycles.caustics_reflective=s.cycles.caustics_refractive=False;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.05;s.cycles.sample_clamp_indirect=4;r.resolution_x=x;r.resolution_y=y;r.use_persistent_data=False;s.view_settings.view_transform='AgX'
    try:s.view_settings.look='AgX - Medium High Contrast'
    except Exception as e:print(e)
    s.view_settings.exposure=luzexp

def arbol(x,y,h,cols=('#7c8a35','#a08a34','#5f7430'),sem=1,hojas=5200,ancho=1.0):
    """tronco con ramas y copa de hojas sueltas"""
    r=random.Random(sem);TR=mat('#5a3b26',.95,ruido=('#3d281b',6,.5));tubo([(x,y,-.1),(x+.08,y,h*.3),(x-.05,y+.05,h*.62)],[.2,.13,.07],TR)
    bl=[(x+max(-.95,min(.95,r.gauss(0,.62)))*ancho,y+max(-.95,min(.95,r.gauss(0,.62)))*ancho,h*.68+max(-.17,min(.17,r.gauss(0,.13)))*h,.5+.4*r.random()) for _ in range(11)]
    for b in bl[:5]:tubo([(x,y,h*.38),((x+b[0])/2,(y+b[1])/2,h*.52),b[:3]],[.07,.045,.02],TR)
    v=[];f=[];mi=[]
    for i in range(hojas):
        b=bl[i%len(bl)];d=Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized();p=Vector(b[:3])+d*b[3]*(.72+.34*r.random());q=(d+Vector((r.gauss(0,.6),r.gauss(0,.6),r.gauss(0,.6)))).normalized();u=q.orthogonal().normalized();w=q.cross(u);a=.05+.045*r.random();n=len(v)
        v+=[tuple(p-u*a),tuple(p+w*a*.55),tuple(p+u*a),tuple(p-w*a*.55)];f.append((n,n+1,n+2,n+3));mi.append(r.randrange(len(cols)))
    me=D.meshes.new('h');me.from_pydata(v,[],f);o=D.objects.new('h',me);C.scene.collection.objects.link(o)
    for c in cols:me.materials.append(mat(c,.6))
    for p,k in zip(me.polygons,mi):p.material_index=k
    for b in bl:esfera(b[3]*.7,mat('#4d5a28',.95),None,b[:3],seg=18)
    return o

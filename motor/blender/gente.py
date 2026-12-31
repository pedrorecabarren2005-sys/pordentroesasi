# Personajes propios: cabeza grande y redonda, nariz chica, ojos con parpado. persona(...)-> dict con huesos (empties) para posar
from kit import *
from kit import _obj,_fin
def cabeza(p,piel='#d9a07a',pelo='#3a2418',canas=False,bigote=False,gorro=None,triste=0,parp=.12,mira=(0,0),boca=0,barba=False,largo=False,audif=False):
    P=mat(piel,.5,sss=.35);O=mat('#fbfaf6',.25,coat=.6);N=mat('#2a1a14',.15,coat=1);H=mat(pelo,.6);h=grupo(p)
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=40,v_segments=24,radius=.3,matrix=Matrix.Diagonal((.97,1,.98,1)));bmesh.ops.create_uvsphere(bm,u_segments=40,v_segments=24,radius=.235,matrix=Matrix.Translation((.03,0,-.09))@Matrix.Diagonal((1,1.06,.86,1)));q=_fin(_obj(bm),P,h,(0,0,0),(0,0,0));rm=q.modifiers.new('r','REMESH');rm.mode='VOXEL';rm.voxel_size=.02;rm.use_smooth_shade=True;sm=q.modifiers.new('s','SMOOTH');sm.iterations=14;sm.factor=.5;su=q.modifiers.new('u','SUBSURF');su.levels=su.render_levels=1
    for s in(-1,1):
        esfera(.065,P,h,(-.01,s*.292,-.02),s=(.7,.5,1.1));e=grupo(h,(.243,s*.108,.02),(0,0,s*.36));esfera(.062,O,e,s=(.5,.98,1.22));abre=parp<.9;(esfera(.043,N,e,(.016,mira[0]*.016,mira[1]*.02),s=(.52,.95,1.12)),esfera(.0125,mat('#ffffff',.2,emi=1.2),e,(.041,.014,.022))) if abre else tubo([(.036,-.052,-.02 if triste<0 else -.03),(.05,0,.022 if triste<0 else -.042),(.036,.052,-.02 if triste<0 else -.03)],[.006,.0095,.006] if triste<0 else [.004,.006,.004],N,e)
        # parpado y ceja
        l=esfera(.0665 if parp<.9 else .068,P,e,(-.001,0,0),(0,.0,0),s=(.56,1.0,1.24));bm=bmesh.new();bm.from_mesh(l.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,.0665*(1-2*parp)),plane_no=(0,0,1),clear_inner=True);bm.to_mesh(l.data);bm.free()
        tubo([(.022,-.058*1,.104+max(0,triste)*.022*s),(.034,0,.118+.014*max(0,-triste)),(.022,.058,.104-max(0,triste)*.022*s)],[.009,.0135,.009],H,e)
    esfera(.034,P,h,(.305,0,-.045),s=(.9,1,.85))
    B=mat('#7a3a30',.6);w=.045
    tubo([(.262,-w,-.142-.012*triste+boca*0),(.283,0,-.142+.012*triste),(.262,w,-.142-.012*triste)],[.005,.0075,.005],B,h)
    if boca>.05:
        esfera(.05,mat('#4a1418',.6),h,(.262,0,-.15-.012*boca),(0,.25,0),s=(.42,(.85+.15*boca)*(1.25 if triste<0 else 1),.25+.75*boca));esfera(.03,mat('#c9605e',.5),h,(.27,0,-.165-.03*boca),(0,.3,0),s=(.45,1,.3+.3*boca))
    if bigote:
        for s in(-1,1):tubo([(.303,s*.004,-.092),(.287,s*.05,-.102),(.255,s*.095,-.122)],[.017,.02,.006],H,h)
    if gorro:
        G=mat(gorro,.8,tela=160);g=esfera(.322,G,h,(-.012,0,.035),(0,-.1,0),s=(1,1,.93));bm=bmesh.new();bm.from_mesh(g.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,.07),plane_no=(0,0,1),clear_inner=True);bm.to_mesh(g.data);bm.free();so=g.modifiers.new('s','SOLIDIFY');so.thickness=.014;cil(.2,.018,G,h,(.235,0,.105),(0,.16,0),bev=.008).scale=(1,1.05,1);esfera(.022,G,h,(-.03,0,.345),s=(1,1,.5))
    r=random.Random(3)
    # mechones: capas de gotas que siguen el craneo
    def mech(a,b,t,s,rr):  # a=giro, b=altura
        q=Vector((math.cos(a)*math.cos(b),math.sin(a)*math.cos(b),math.sin(b)))*rr;o=esfera(.09,H,h,tuple(q),s=s);o.rotation_euler=q.to_track_quat('Z','X').to_euler();o.rotation_euler.rotate_axis('Z',t);return o
    if gorro:
        for i in range(9):mech(PI*.62+i*PI*.095,-.02+.05*(i%2),0,(.9,.8,.35),.285)
    else:
        for n,b in((13,.28),(12,.62),(9,.95),(5,1.25)):
            for i in range(n):
                a=i/n*6.283+b*2
                if math.cos(a)>.35 and b<.6:continue
                mech(a,b+.05*r.random(),r.random()*3,(1.0+.25*r.random(),.72,.46),.29)
        for i in range(6):mech(-.62+i*.25,.86+.05*(i%2),.5+i*.1,(1.25,.62,.5),.302)
    if largo:
        for i in range(17):
            a=1.05+i*(6.283-2.1)/16;u=.03*math.sin(i*2.3);L=.5+.07*math.sin(i*1.7);cx,cy=math.cos(a),math.sin(a);tubo([(cx*.2,cy*.21,.2),(cx*.3,cy*.315,.03),(cx*(.32+u)-.02,cy*(.345+u),-.2),(cx*(.33-u)-.03,cy*(.35-u),-L)],[.07,.085,.08,.028],H,h)
    if audif:
        U=mat('#23262e',.35,coat=.5);tubo([(0,-.31,0),(0,-.24,.26),(0,0,.36),(0,.24,.26),(0,.31,0)],.022,U,h)
        for s in(-1,1):esfera(.095,U,h,(0,s*.325,-.02),s=(.95,.45,1.05))
    if barba:
        for i in range(11):mech(-1.25+i*.25,-.62-.08*math.cos((i-5)*.4),0,(.8,.72,.35),.262)
    return h
def mano(p,piel,pos,rot=(0,0,0),cierra=.3):
    P=mat(piel,.5,sss=.35);g=grupo(p,pos,rot);esfera(.052,P,g,(.03,0,0),s=(1.05,.95,.55))
    for i in range(4):
        y=(i-1.5)*.023;a=cierra*1.2;tubo([(.065,y,0),(.105,y*1.1,-.012*a*2),(.14-.035*a,y*1.15,-.05*a*1.7)],[.0135,.013,.0115],P,g)
    tubo([(.01,.035,0),(.045,.066,-.008),(.08,.073,-.018)],[.0145,.014,.012],P,g);return g
def persona(pos=(0,0,0),giro=0,polera='#6f8f9a',pant='#3b4a63',zap='#4a2f20',piel='#d9a07a',panza=0,manos=None,cab=None,gcab=(0,0,0),chaleco=None,alto=1,pies=((.0,.105),(.0,-.105)),incl=0,mangas=True,cierra=(.3,.3),piernas=True,cha=None):
    """mira a +x. manos=[izq(+y),der(-y)] en coordenadas locales. alto escala"""
    g=grupo(None,pos,(0,0,giro));g.scale=(alto,)*3;S=mat(polera,.85,tela=140);T=mat(pant,.9,tela=200);Z=mat(zap,.45,coat=.2);PI_=mat(piel,.5,sss=.35)
    for k,s in enumerate((1,-1)) if piernas else ():
        fx,fy=pies[k];tubo([(0,s*.085,.72),(.012+fx*.5,s*.095+(fy-s*.105)*.5,.4),(fx,fy,.1)],[.108,.088,.078],T,g);cil(.088,.05,T,g,(fx,fy,.105),bev=.02);esfera(.085,Z,g,(fx+.05,fy,.055),s=(1.5,.9,.72));caja((.26,.15,.03),mat('#d8cdb8',.8),g,(fx+.045,fy,.015),r=.014)
    t=grupo(g,(0,0,.7),(0,incl,0));esfera(.2,T,t,(0,0,.02),s=(.86,1,.62));
    tubo([(0,0,.05),(.01+panza*.5,0,.24),(0,0,.47),(0,0,.6)],[.183,.196+panza,.175,.075],S,t);esfera(.1,S,t,(0,.125,.5));esfera(.1,S,t,(0,-.125,.5));toro(.083,.02,S,t,(0,0,.605))
    if chaleco:
        V=mat(chaleco,.9,tela=90);o=tubo([(-.005,0,.07),(.0+panza*.5,0,.24),(-.005,0,.45),(-.005,0,.565)],[.196,.212+panza,.193,.1],V,t)
    cil(.066,.12,PI_,t,(0,0,.655));H=grupo(t,(.015,0,.93),gcab);cabeza(H,piel=piel,**(cab or {}))
    manos=manos or[(.03,.27,.68),(.03,-.27,.68)]
    for k,s in enumerate((1,-1)):
        a=Vector((0,s*.15,1.215));b=Vector(manos[k]);d=(b-a);L=.29;me=(a+b)/2;q=max(0,(L*L-(d.length/2)**2))**.5;fu=Vector((-.75,s*.45,-.5));fu=(fu-d.normalized()*fu.dot(d.normalized())).normalized();co=me+fu*q
        m1=a.lerp(co,.5);f=co.lerp(b,.55) if mangas is not True else co.lerp(b,.93);tubo([tuple(a),tuple(co),tuple(f)],[.08,.066,.055],S,g);toro(.05,.012,S,g,tuple(f),(b-co).to_track_quat('Z','Y').to_euler())
        if mangas is not True:tubo([tuple(co.lerp(b,.45)),tuple(b)],[.045,.037],PI_,g)
        dr=(b-co).normalized();e=dr.to_track_quat('X','Z').to_euler();mano(g,piel,tuple(b),e,cierra[k]).scale=(1.08,)*3 if s>0 else (1.08,-1.08,1.08)
    return g

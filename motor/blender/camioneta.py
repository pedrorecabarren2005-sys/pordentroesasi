# Camioneta vieja inventada (sin marca). Largo en x, mira a +x. camioneta(pos,giro,col)->grupo
from kit import *
def rueda(p,pos,giro=0):
    g=grupo(p,pos,(PI/2,0,0));N=mat('#1c1b1d',.85,tela=60);cil(.37,.23,N,g,bev=.06);cil(.225,.245,mat('#e9dfc8',.4,coat=.4),g,bev=.02)
    for s in(-1,1):esfera(.12,mat('#c9c6c0',.22,1),g,(0,0,s*.112),s=(1,1,.42));toro(.215,.012,mat('#c9c6c0',.25,1),g,(0,0,s*.121))
    for i in range(26):caja((.05,.035,.24),N,g,(math.cos(i*.2417)*.362,math.sin(i*.2417)*.362,0),(0,0,i*.2417),r=.008,seg=2)
    return g
def camioneta(pos=(0,0,0),giro=0,col='#4f8f93',luces=0,alta=0,nueva=0,vidrio=1,radio=0):
    g=grupo(None,pos,(0,0,giro));K=mat(col,.36,coat=.55,ruido=('#8a4a2a',1.9,.6) if not nueva else None);K2=mat('#eadfc6',.4,coat=.5,ruido=('#a8683c',2.3,.63) if not nueva else None);CR=mat('#cfcac2',.2,1);NE=mat('#17181b',.7);VI=mat('#cfe3e6',.04,trans=1,alfa=.28);RU=mat('#26221f',.8)
    # cuerpo
    caja((4.5,1.5,.34),RU,g,(0,0,.52),r=.08);caja((4.3,1.72,.4),K,g,(-.02,0,.72),r=.13)
    caja((1.42,1.36,.52),K,g,(1.36,0,1.02),r=.2,techo=(.98,.86,-.01),seg=7);caja((1.3,.1,.05),K2,g,(1.36,0,1.285),r=.024)
    for s in(-1,1):
        o=esfera(.56,K,g,(1.42,s*.72,.72),s=(1.12,.36,.92));o=esfera(.56,K,g,(-1.32,s*.78,.72),s=(1.12,.3,.9))
        for x in(1.42,-1.32):cil(.43,.2,NE,g,(x,s*.76,.42),(PI/2,0,0),bev=.03);rueda(g,(x,s*.86,.37))
        caja((1.3,.2,.06),K2,g,(.05,s*.86,.5),r=.028)
        # foco
        cil(.17,.2,K,g,(2.03,s*.56,.98),(0,PI/2,0),bev=.05);toro(.142,.022,CR,g,(2.135,s*.56,.98),(0,PI/2,0));esfera(.135,mat('#fff3d2',.12,coat=1,emi=.25+luces),g,(2.125,s*.56,.98),s=(.32,1,1));esfera(.045,mat('#ff9a2e',.2,emi=.4),g,(2.15,s*.56,.74),s=(.5,1.2,1));esfera(.06,mat('#d8261c',.2,emi=.3),g,(-2.19,s*.72,.78),s=(.4,1,1.2))
        # espejo
        tubo([(.62,s*.78,1.3),(.7,s*.95,1.38)],.014,CR,g);esfera(.095,CR,g,(.7,s*.99,1.42),s=(.35,1,.8))
        # puerta y manilla
        caja((.98,.03,.36),K,g,(.02,s*.858,.93),r=.05);tubo([(-.32,s*.88,1.0),(-.26,s*.905,1.0),(-.16,s*.905,1.0)],.014,CR,g)
        caja((4.0,.012,.045),CR,g,(-.02,s*.866,.80),r=.006)
    # parrilla
    caja((.12,.86,.36),K2,g,(2.09,0,.97),r=.05)
    for i in range(5):tubo([(2.16,-.37,.84+i*.065),(2.175,0,.84+i*.065),(2.16,.37,.84+i*.065)],.016,CR,g)
    for x,l in((2.27,1),(-2.3,-1)):tubo([(x-.13*l,-.88,.55),(x-.01*l,-.7,.55),(x,0,.55),(x-.01*l,.7,.55),(x-.13*l,.88,.55)],.075,CR,g)
    caja((.02,.36,.12),mat('#f2efe6',.5),g,(2.36,0,.56),r=.01);
    # cabina
    caja((1.3,1.62,.3),K,g,(-.0,0,1.06),r=.1);z0,z1=1.17,1.83+alta;fr=[(.6,.72,.44,.6),(-.62,.72,-.52,.6)]
    for s in(-1,1):
        for xa,ya,xb,yb in fr:tubo([(xa,s*ya,z0),((xa+xb)/2,s*(ya+yb)/2,(z0+z1)/2),(xb,s*yb,z1)],.047,K,g)
    caja((1.2,1.4,.17),K2,g,(-.04,0,1.86+alta),r=.082,techo=(.86,.88,0),seg=7)
    def vid(v):
        me=D.meshes.new('v');me.from_pydata(v,[],[(0,1,2,3)]);o=D.objects.new('v',me);C.scene.collection.objects.link(o);me.materials.append(VI);o.parent=g
    if vidrio:vid([(.6,-.7,z0),(.6,.7,z0),(.45,.58,z1),(.45,-.58,z1)]);vid([(-.61,-.7,z0),(-.61,.7,z0),(-.52,.58,z1),(-.52,-.58,z1)])
    for s in(-1,1) if vidrio else ():vid([(.58,s*.72,z0),(-.6,s*.72,z0),(-.51,s*.6,z1),(.43,s*.6,z1)])
    # interior
    AS=mat('#7a4a30',.6,tela=60);caja((.5,1.3,.16),AS,g,(-.2,0,1.08),r=.07);caja((.16,1.3,.5),AS,g,(-.46,0,1.3+alta*.35),(0,-.14,0),r=.07);toro(.17,.017,NE,g,(.28,.36,1.32),(0,-1.05,0));caja((.2,1.3,.14),K2,g,(.52,0,1.2),r=.05)
    caja((.05,.3,.09),NE,g,(.43,0,1.235),r=.012);caja((.012,.2,.04),mat('#ffb45a',.4,emi=.3+radio*5),g,(.402,0,1.24),r=.004)
    # espejo interior con colgante
    caja((.03,.22,.07),NE,g,(.38,0,1.68+alta),r=.02);tubo([(.37,.02,1.65+alta),(.37,.02,1.5+alta)],.003,mat('#e8372c',.8),g);esfera(.03,mat('#e8c23a',.3,1),g,(.37,.02,1.47+alta))
    # pickup
    for s in(-1,1):caja((1.62,.07,.46),K,g,(-1.4,s*.79,1.03),r=.034);tubo([(-2.18,s*.79,1.27),(-1.4,s*.79,1.275),(-.62,s*.79,1.27)],.035,K2,g)
    caja((.07,1.6,.46),K,g,(-2.19,0,1.03),r=.034);caja((1.55,1.5,.05),mat('#8a6a48',.85,tela=30),g,(-1.4,0,.86),r=.01)
    return g

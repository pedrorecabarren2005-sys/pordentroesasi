"""Monta: 12 dibujos/s -> 30 (RIFE en /tmp/rife, ya suavizado a 24 en /tmp/sc/s/<toma>), brillo, color de pelicula, letras grandes. python3 monta.py | hoja t..."""
import sys,os,json,subprocess,glob,math,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
A=os.path.dirname(os.path.abspath(__file__));TL=json.load(open(A+'/tiempos.json'));S=[s['a'] for s in TL['scenes']];TOT=TL['total'];W,H=1080,1920
T=[0,S[1]-.05,S[2]-.05,S[3]-.05,S[4]-.05,S[5]-.05,S[6]-.05,S[7]-.05,S[8]-.05,S[9]-.05,S[9]+3.1,S[10]-.05,S[11]-.05,S[12]-.05,TOT];ID='abcdefghijklmn'
G=json.load(open(A+'/guion.json'))['frases'];FB=lambda s:ImageFont.truetype(A+'/letra.ttf',int(s))
def letra(txt,tam,col,borde=(12,10,16),gr=.11,anc=980):
    f=FB(tam);ws=txt.split();L=['']
    for w in ws:
        q=(L[-1]+' '+w).strip()
        if L[-1] and f.getlength(q)>anc:L.append(w)
        else:L[-1]=q
    while max(f.getlength(l) for l in L)>anc:tam*=.94;f=FB(tam)
    if len(L)==2 and len(ws)>2:L=min(([' '.join(ws[:i]),' '.join(ws[i:])] for i in range(1,len(ws))),key=lambda p:max(map(f.getlength,p)))
    h=int(tam*1.16);b=int(tam*gr)+4;im=Image.new('RGBA',(W,h*len(L)+140),(0,0,0,0));so=im.copy()
    for i,l in enumerate(L):
        p=(W/2,70+h*(i+.5));ImageDraw.Draw(so).text((p[0],p[1]+b*.8),l,font=f,fill=borde+(255,),anchor='mm',stroke_width=b,stroke_fill=borde+(255,))
    sf=so.filter(ImageFilter.GaussianBlur(9));sf.putalpha(sf.getchannel('A').point(lambda v:int(v*.6)));sf.alpha_composite(so)
    for i,l in enumerate(L):ImageDraw.Draw(sf).text((W/2,70+h*(i+.5)),l,font=f,fill=col+(255,),anchor='mm',stroke_width=0)
    return sf
BL=(255,255,255);AM=(255,214,64);NA=(255,140,40);RO=(255,84,52)
TX=[]
W_=lambda s,k:[q['t'] for q in TL['words'] if q['s']==s][k]
def pon(t0,t1,txt,tam,col,y,gri=0):TX.append((t0,t1,letra(txt,tam,col),y,gri))
Y=1500
fi=lambda i:(S[i+1]-.06 if i+1<len(S) else TOT)
for i,tam in((0,78),(1,82),(2,96),(3,88),(4,88)):pon(S[i],min(fi(i),max(q['t'] for q in TL['words'] if q['s']==i)+1.35),G[i],tam,BL if i!=2 else AM,Y)
o=[W_(5,k) for k in range(3)];pon(o[0],o[1]-.03,'¡Otro!',120,BL,Y,1);pon(o[1],o[2]-.03,'¡¡Otro!!',160,AM,Y,2);pon(o[2],o[2]+1.35,'¡¡OTROOOO!!',210,NA,Y,3)
pon(S[6],fi(6),'¡¡UUUY, QUÉ PESADO!!',128,AM,Y,3);pon(S[7],fi(7),'¡¡MOTOR DIÉSEL!!',150,NA,Y,3);pon(S[8],W_(8,1)+1.5,'¡¡CUATRO TURBOS!!',150,RO,Y,4)
pon(S[9],S[9]+2.75,'¡¡SALCHI- CAMIÓN!!',215,AM,1480,4)
pon(S[10],S[10]+2.6,'¡¡LE DIO LA VUELTA AL MUNDO!!',112,AM,Y+20,3);pon(S[11],W_(11,1)+1.55,'¡¡SE MORDIÓ LA COLA!!',122,RO,Y,4);pon(W_(11,1)+2.05,S[12]-.1,'¡¡AUUUUU!!',190,AM,Y,5);pon(S[12],TOT+1,'Ahora el gato.',84,BL,Y+60)
_c={};ZO=dict(b=(1.12,.75,.45),d=(1.12,.8,.4),e=(1.16,.8,.42),f=(1.05,1,.4))
yy,xx=np.mgrid[0:H,0:W];VI=(1-.26*np.clip((((xx-W/2)/(W/2))**2+((yy-H/2)/(H/2))**2)/2,0,1)**1.5)[...,None].astype(np.float32);RG=np.random.default_rng(1);GR=[RG.normal(0,.009,(H//2,W//2)).repeat(2,0).repeat(2,1)[...,None].astype(np.float32) for _ in range(5)]
sm=lambda x:max(0,min(1,x))**2*(3-2*max(0,min(1,x)))
def cuadro(k,i):
    q=(k,i)
    if q not in _c:
        if len(_c)>4:_c.clear()
        d='/tmp/sc/s/'+k if os.path.isdir('/tmp/sc/s/'+k) else '/tmp/sc/'+k;L=sorted(glob.glob(d+'/[0-9]*.*'));im=Image.open(L[min(i,len(L)-1)]).convert('RGB');z,cx,cy=ZO.get(k,(1,.5,.5));w,h=im.size;ww,hh=w/z,h/z;im=(im.crop((int((w-ww)*cx),int((h-hh)*cy),int((w-ww)*cx+ww),int((h-hh)*cy+hh))) if z>1 else im).resize((W,H),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.8,70,2));x=np.asarray(im,dtype=np.float32)/255
        lu=x.max(2,keepdims=True);br=x*np.clip((lu-.72)/.28,0,1)
        q1=Image.fromarray((br*255).astype('uint8')).resize((270,480),Image.BILINEAR);b1=np.asarray(q1.filter(ImageFilter.GaussianBlur(5)).resize((W,H),Image.BICUBIC),dtype=np.float32)/255;b2=np.asarray(q1.filter(ImageFilter.GaussianBlur(22)).resize((W,H),Image.BICUBIC),dtype=np.float32)/255
        x=1-(1-x)*(1-.42*b1)*(1-.38*b2);l=x@np.array([.3,.59,.11],dtype=np.float32);l=l[...,None]
        x=x+np.array([.030,.006,-.028],dtype=np.float32)*np.clip((l-.35)*1.8,0,1)+np.array([-.018,.004,.024],dtype=np.float32)*np.clip((.45-l)*2,0,1)  # sombras azules, luces calidas
        x=np.clip(x,0,1);x=x+(x*x*(3-2*x)-x)*.30;l=(x@np.array([.3,.59,.11],dtype=np.float32))[...,None];x=l+(x-l)*1.10;_c[q]=np.clip(x,0,1)*VI
    return _c[q]
def cad(k):return 48 if os.path.isdir('/tmp/sc/s/'+k) else 12
def saca(t,n):
    j=max(i for i in range(14) if T[i]<=t+1e-6);k=ID[j];x=cuadro(k,int((t-T[j])*cad(k)+1e-3))+GR[n%5]
    for tt,v in((S[9]-.02,.9),(S[11]-.05,.35)):
        e=t-tt
        if 0<=e<.22:x=x+(1-x)*v*(1-e/.22)**2
    im=Image.fromarray((np.clip(x,0,1)*255).astype('uint8'))
    for t0,t1,g,y,gri in TX:
        if t0<=t<t1:
            e=t-t0;z=1+(.55+.12*gri)*math.exp(-16*e) if gri else 1+.10*math.exp(-14*e)
            if gri>=3:z*=1+.05*sm(e/1.2)
            an=(gri*.9)*math.exp(-1.2*e)*math.sin(t*43) if gri else 0;dx=gri*2.6*math.sin(t*61)*math.exp(-.9*e);g2=g
            if abs(z-1)>.004 or abs(an)>.1:g2=g.resize((int(g.width*z),int(g.height*z)),Image.BICUBIC).rotate(an,Image.BICUBIC,expand=True)
            im.paste(g2,(int(W/2-g2.width/2+dx),int(y-g2.height/2)),g2)
    if t>TOT-.12:pass
    return im
if __name__=='__main__':
    if len(sys.argv)>2 and sys.argv[1]=='hoja':
        L=[saca(float(q),0).resize((360,640)) for q in sys.argv[2:]];c=min(6,len(L));r=-(-len(L)//c);o=Image.new('RGB',(360*c,640*r));[o.paste(l,(360*(i%c),640*(i//c))) for i,l in enumerate(L)];o.save('/tmp/sc/hoja.jpg',quality=90);sys.exit()
    a,b,sal=(float(sys.argv[1]),float(sys.argv[2]),sys.argv[3]) if len(sys.argv)>3 else(0,TOT,A+'/video.mp4')
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-ss',str(a),'-i',A+'/mezcla.wav','-map','0:v','-map','1:a','-af','loudnorm=I=-13.5:TP=-1.2:LRA=13','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','-t',str(b-a),sal],stdin=subprocess.PIPE)
    for n in range(int(a*30),int(b*30)):p.stdin.write(saca(n/30,n).tobytes())
    p.stdin.close();sys.exit(p.wait())

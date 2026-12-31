"""Une los cuadros: 1080x1920 a 30 fps, acercamientos suaves, luz de recuerdo, subtitulos y texto final. python3 monta.py [desde hasta salida]"""
import sys,os,json,subprocess,glob,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
A=os.path.dirname(os.path.abspath(__file__));TL=json.load(open(A+'/tiempos.json'));S=TL['scenes'];TOT=TL['total'];a=[s['a'] for s in S];FPS=12;W,H=1080,1920
T=[0,a[1]-.12,a[2]-.12,a[3]-.12,a[4]-.12,a[5]-.12,a[6]-.12,a[7]+1.75,a[8]-.18,a[9]-.18,a[10]-.18,a[11]-8.0,a[11]-2.75,a[11]-.45,a[11]+3.0,TOT];ID=['a','b','c','d','e','f','g','h2','i','j','k','l','m','n','o']
Z=dict(a=(1.0,1.04,.5,.5),b=(1,1.05,.45,.4),c=(1,1.04,.6,.5),d=(1,1.05,.45,.4),e=(1,1.04,.5,.5),f=(1,1.05,.45,.4),g=(1,1.08,.55,.45),h2=(1.0,1.14,.5,.38),i=(1.02,1.09,.4,.4),j=(1.03,1.07,.5,.5),k=(1.03,1.1,.5,.5),l=(1.0,1.16,.55,.5),m=(1,1.06,.5,.5),n=(1.03,1.09,.5,.5),o=(1,1.0,.5,.5))
FB=lambda s:ImageFont.truetype(A+'/letra.ttf',s)
def frase(txt,tam=60,anc=900,col=(255,255,255)):
    f=FB(tam);L=[''];
    for w in txt.split():
        q=(L[-1]+' '+w).strip()
        if f.getlength(q)>anc:L.append(w)
        else:L[-1]=q
    if len(L)==2:  # reparte parejo
        ws=txt.split();L=min(([' '.join(ws[:i]),' '.join(ws[i:])] for i in range(1,len(ws))),key=lambda p:abs(f.getlength(p[0])-f.getlength(p[1])))
    im=Image.new('RGBA',(W,len(L)*int(tam*1.28)+60),(0,0,0,0));so=Image.new('RGBA',im.size,(0,0,0,0))
    for i,l in enumerate(L):
        p=(W/2,30+int(tam*1.28)*(i+.5));ImageDraw.Draw(so).text(p,l,font=f,fill=(10,10,20,235),anchor='mm',stroke_width=7,stroke_fill=(10,10,20,235));ImageDraw.Draw(im).text(p,l,font=f,fill=col+(255,),anchor='mm')
    so=so.filter(ImageFilter.GaussianBlur(5));so.alpha_composite(im);return so
COL={'H':(255,255,255),'P':(255,221,130)}
SUB=[]
for i,(s,fr) in enumerate(zip(S,json.load(open(A+'/guion.json'))['frases'])):
    ws=[w for w in TL['words'] if w['s']==i];fin=min(s['b'],ws[-1]['t']+1.0);SUB.append((s['a']-.04,fin,frase(fr,58,880,COL.get(s['h'],(205,228,255))),1395))
SUB.append((.0,2.9,frase('Cada comprador recibía una excusa distinta.',62,820,(255,236,190)),250))
SUB.append((a[11]+4.0,TOT+1,frase('Hay autos que no se venden.',88,860,(255,246,225)),330))
_c={}
def cuadro(k,i):
    q=(k,i)
    if q not in _c:
        if len(_c)>6:_c.clear()
        n=len(glob.glob(f'/tmp/sv/{k}/[0-9]*.png'));im=Image.open(f'/tmp/sv/{k}/{min(i,n-1):04d}.png').convert('RGB').resize((W,H),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,60,2));x=np.asarray(im,dtype=np.float32)/255
        mem=k in 'ijk';lu=np.clip(x-(.62 if not mem else .42),0,1);b=np.asarray(Image.fromarray((lu*255).astype('uint8')).resize((270,480)).filter(ImageFilter.GaussianBlur(11)).resize((W,H),Image.BILINEAR),dtype=np.float32)/255;x=1-(1-x)*(1-b*(.55 if not mem else .95))
        if mem:x=x*np.array([1.06,1.0,.9],dtype=np.float32)+np.array([.035,.022,.0],dtype=np.float32)
        _c[q]=Image.fromarray((np.clip(x,0,1)*255).astype('uint8'))
    return _c[q]
yy,xx=np.mgrid[0:H,0:W];VI=(1-.30*np.clip((((xx-W/2)/(W/2))**2+((yy-H/2)/(H/2))**2)/2,0,1)**1.4)[...,None].astype(np.float32);RG=np.random.default_rng(1);GR=[RG.normal(0,.011,(H//2,W//2)).repeat(2,0).repeat(2,1)[...,None].astype(np.float32) for _ in range(5)]
sm=lambda x:max(0,min(1,x))**2*(3-2*max(0,min(1,x)))
def saca(t,n):
    j=max(i for i in range(15) if T[i]<=t+1e-6);k=ID[j];u=(t-T[j])/(T[j+1]-T[j]);im=cuadro(k,int((t-T[j])*FPS+1e-4));z0,z1,cx,cy=Z[k];z=z0+(z1-z0)*(sm(u) if k in('l','h2') else u);dy=0
    if k in 'jkn':dy=(1.6*np.sin(t*21)+1.2*np.sin(t*33))
    if k=='k':fr=t-(T[10]+.15);dy+=14*np.exp(-fr*5)*np.sin(fr*24) if fr>0 else 0
    w,h=W/z,H/z;x0=(W-w)*cx;y0=min(max((H-h)*cy+dy,0),H-h);im=im.transform((W,H),Image.AFFINE,(1/z,0,x0,0,1/z,y0),Image.BICUBIC);x=np.asarray(im,dtype=np.float32)/255*VI+GR[n%5]
    # fundidos: blanco calido al entrar a recuerdos, negro al volver
    def mez(c,k):return x*(1-k)+np.array(c,dtype=np.float32)*k
    for tt,c,d in((T[8],(1,.95,.84),.30),(T[9],(1,.95,.84),.16),(T[10],(1,.95,.84),.16),(T[11],(.01,.012,.03),.42),(T[13],(.01,.012,.03),.42)):
        q=1-abs(t-tt)/d
        if q>0:x=mez(c,sm(q))
    if t>TOT-.55:x=x*max(0,(TOT-t)/.55)
    im=Image.fromarray((np.clip(x,0,1)*255).astype('uint8'))
    for t0,t1,g,y in SUB:
        if t0<=t<t1:
            q=min(1,(t-t0)/(.12 if y>1000 else .5)+(1 if t0<=0 else 0),(t1-t)/.12)
            if t>TOT-.55:q*=max(0,(TOT-t)/.55)
            g2=g if q>=1 else Image.merge('RGBA',(*g.split()[:3],g.split()[3].point(lambda v:int(v*q))));im.paste(g2,(0,int(y-(g.height/2 if y>1000 else 0))),g2)
    return im
if __name__=='__main__':
    if len(sys.argv)>2 and sys.argv[1]=='hoja':
        L=[saca(float(q),0).resize((360,640)) for q in sys.argv[2:]];o=Image.new('RGB',(360*len(L),640))
        for i,l in enumerate(L):o.paste(l,(360*i,0))
        o.save('/tmp/sv/hoja.jpg',quality=90);sys.exit()
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-i',A+'/mezcla.wav','-map','0:v','-map','1:a','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','-t',str(TOT),A+'/video.mp4'],stdin=subprocess.PIPE)
    p=p
    for n in range(int(TOT*30)):p.stdin.write(saca(n/30,n).tobytes())
    p.stdin.close();sys.exit(p.wait())

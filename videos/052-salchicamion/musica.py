"""Musica propia que va creciendo: ukelele tranquilo -> bateria -> rock pesado -> coro en el espacio -> silencio en la mordida -> ukelele. Mas los ruidos y la voz -> mezcla.wav"""
import numpy as np,soundfile as sf,json,os,re
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
A=os.path.dirname(os.path.abspath(__file__));EF=A+'/../../motor/efectos/reales/';SR=44100;TL=json.load(open(A+'/tiempos.json'));S=[s['a'] for s in TL['scenes']];TOT=TL['total'];N=int((TOT+3)*SR);R=np.random.default_rng(7)
w=lambda s,k:[q['t'] for q in TL['words'] if q['s']==s][k]
f=lambda m:440*2**((m-69)/12)
fil=lambda x,a,b=None,t='low':sosfilt(butter(3,a if b is None else [a,b],t,fs=SR,output='sos'),x)
def pon(z,x,t,v=1):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,len(z)-i)];z[i:i+len(x)]+=x*v
def cuerda(m,d,br=.6,g=.994):
    p=max(2,int(SR/f(m)-.5));ra=(SR/f(m))/(p+.5);x=R.uniform(-1,1,p);x=np.convolve(np.r_[x,x[:4]],np.ones(4)/4,'same')[:p]*(1-br)+x*br;x-=x.mean();n=int(d*SR);y=np.zeros(n);b=x.copy();k=0
    while k<n:e=min(p,n-k);y[k:k+e]=b[:e];b=g*.5*(b+np.roll(b,1));k+=p
    return np.interp(np.arange(n)/ra,np.arange(n),y)*np.minimum(1,(n-np.arange(n))/(.03*SR))
def bombo(v=1):t=np.arange(int(.35*SR))/SR;return np.tanh(3*np.sin(2*np.pi*(48*t+16*(1-np.exp(-28*t))))*np.exp(-9*t))*v
def caja():t=np.arange(int(.25*SR))/SR;return (fil(R.normal(0,1,len(t)),1200,None,'high')*np.exp(-17*t)*.7+np.sin(2*np.pi*190*t)*np.exp(-24*t))
def plato(d=.06):t=np.arange(int(max(.1,d*5)*SR))/SR;return fil(R.normal(0,1,len(t)),7000,None,'high')*np.exp(-t/d)
def rock(m,d):  # quinta con distorsion
    n=int(d*SR);y=sum(cuerda(m+k,d,.9,.9985) for k in(0,7,12))[:n];t=np.arange(n)/SR;y=np.tanh(y*9);y=fil(fil(y,4200),90,None,'high');return y*np.minimum(1,(d-t)/.02)
def coro(ms,d):
    n=int(d*SR);t=np.arange(n)/SR;y=np.zeros(n)
    for m in ms:
        for de in(-.09,0,.08):
            ph=2*np.pi*f(m+de)*t+.35*np.sin(2*np.pi*5.2*t+de*30);x=sum(np.sin(k*ph)/k for k in range(1,14));y+=fil(x,500,1100,'band')+.6*fil(x,2300,3000,'band')
    return y*np.minimum(1,t/.25)*np.minimum(1,(d-t)/.5)/len(ms)
uk=np.zeros(N);ba=np.zeros(N);ro=np.zeros(N);co=np.zeros(N);T1=w(5,0);T2=S[7];T3=w(9,0);T4=S[10];T5=w(11,1);T6=S[12]
# 1 ukelele
b=60/112;AC=[[60,64,67,72],[57,60,64,69],[53,60,65,69],[55,59,65,67]]
def ukes(t0,t1,v=1):
    t=t0;i=0
    while t<t1-.05:
        a=AC[(i//8)%4];m=a[[0,2,1,3,2,1,3,2][i%8]];pon(uk,cuerda(m,.9,.35,.99),t,v*(1.1 if i%4==0 else .75))
        if i%8==0:pon(uk,cuerda(a[0]-12,1.2,.2),t,v*.9)
        t+=b/2;i+=1
ukes(.05,S[3]-.05);  # se frena cuando raspa
t=S[4];ukes(t,T1,1.0)
# 2 sube: bombo cada negra que acelera
t=T1;i=0;bp=118
while t<T3-.25:
    q=60/bp;pon(ba,bombo(),t,.75+.2*(t>T2));pon(ba,plato(.03),t+q/2,.22)
    if t>S[6]:pon(ba,caja(),t+q/2 if t>T2 else t+q*.75,.32+.2*(t>T2))
    ro_=[40,40,43,45,40,40,47,46][i%8];pon(ro,rock(ro_-0,q*.48),t,.25+.35*(t>T2));pon(ro,rock(ro_,q*.45),t+q/2,.2+.32*(t>T2));t+=q;i+=1;bp=min(176,bp*1.018)
for k in range(8):pon(ba,caja(),T3-.42+k*.05,.2+.06*k)
# 3 rock a fondo
q=60/176;t=T3;i=0;RI=[40,40,43,40,45,40,46,45,40,40,43,40,48,47,45,43]
while t<T4-.02:
    pon(ba,bombo(),t,1);pon(ba,bombo(),t+q/2,.6);pon(ba,plato(.04),t,.25);pon(ba,plato(.04),t+q/2,.2)
    if i%2:pon(ba,caja(),t,.85)
    if i%16==0:pon(ba,plato(.5),t,.7)
    m=RI[i%16];pon(ro,rock(m,q*.5),t,.62);pon(ro,rock(m,q*.46),t+q/2,.5)
    if i%8==0:pon(ro,rock(m+12,q*3.6),t,.33)
    t+=q;i+=1
# 4 espacio: coro
d=T5-T4;pon(co,coro([48,55,60,64],d/2+.3),T4,.5);pon(co,coro([50,57,62,66,69],d/2),T4+d/2,.6)
for k in range(int(d/.42)):pon(ba,bombo(),T4+k*.42,.55)
for k in range(12):pon(ba,caja(),T5-.62+k*.05,.12+.035*k)
ukes(T6-.02,TOT-.55,1.0);pon(uk,cuerda(72,1.4,.4),TOT-.5,1.1);pon(uk,cuerda(60,1.4,.3),TOT-.5,1.1)
ir=R.normal(0,1,int(1.3*SR))*np.exp(-np.arange(int(1.3*SR))/SR*4.5);ir/=np.sqrt((ir**2).sum());rev=lambda x,k:x+k*fftconvolve(x,ir)[:len(x)]
nm=lambda x:x/(np.sqrt(np.mean(x[abs(x)>1e-4]**2))+1e-9)
mu=rev(nm(uk),.25)*.05+nm(ba)*.105+fil(rev(nm(ro),.12),6000)*.085+rev(nm(co),.7)*.12
sf.write(A+'/tema.wav',(mu/abs(mu).max()*.9).astype('float32'),SR)
# ruidos
fx=np.zeros(N)
def ef(n,t,v=.5,p=1.0,mx=None):
    x,s=sf.read(EF+n+'.ogg');x=x.mean(1) if x.ndim>1 else x;x=np.interp(np.arange(0,len(x),p*s/SR),np.arange(len(x)),x);x=x/abs(x).max()
    if mx:x=x[:int(mx*SR)].copy();x[-int(.05*SR):]*=np.linspace(1,0,int(.05*SR))
    pon(fx,x,t,v)
def ruido(t0,t1,lo,hi,v,am=0):
    n=int((t1-t0)*SR);t=np.arange(n)/SR;x=fil(R.normal(0,1,n),lo,hi,'band');x/=x.std();x*=(1+am*np.sin(2*np.pi*23*t))*np.minimum(1,t/.04)*np.minimum(1,(t[-1]-t)/.08);pon(fx,x,t0,v)
def motor(t0,t1,r0,r1,v):
    n=int((t1-t0)*SR);t=np.arange(n)/SR;u=t/(t1-t0);hz=r0+(r1-r0)*u;ph=np.cumsum(hz)/SR;pul=(np.exp(-9*(ph%1))+.7*np.exp(-9*((ph*1+.42)%1)));y=fil(pul*(1+.25*R.normal(0,1,n))-pul.mean(),1400);y+=.5*fil(np.sign(np.sin(2*np.pi*ph)),300);y=np.tanh(1.6*y/y.std());pon(fx,y*np.minimum(1,t/.1)*np.minimum(1,(t1-t0-t)/.2),t0,v)
def silbo(t0,t1,a,b_,v):
    n=int((t1-t0)*SR);t=np.arange(n)/SR;u=(t/(t1-t0))**.7;hz=a+(b_-a)*u;y=np.sin(2*np.pi*np.cumsum(hz)/SR)+.3*np.sin(4*np.pi*np.cumsum(hz)/SR);y+=.5*fil(R.normal(0,1,n),2500,7000,'band');pon(fx,y*np.minimum(1,t/.2)*np.minimum(1,(t1-t0-t)/.08)*(.3+.7*u),t0,v)
def ladra(t,p=1,v=.5):
    n=int(.17*SR);x=np.arange(n)/SR;hz=(520*np.exp(-6*x)+260)*p;ph=np.cumsum(hz)/SR;y=np.tanh(2.4*sum(np.sin(2*np.pi*k*ph)/k for k in range(1,12))+.5*R.normal(0,1,n));y=fil(y,450,2600,'band');pon(fx,y/abs(y).max()*np.minimum(1,x/.012)*np.exp(-13*x),t,v)
def aullo(t,d,v):
    n=int(d*SR);x=np.arange(n)/SR;u=x/d;hz=500+520*np.sin(np.pi*np.minimum(1,u*1.25)**.8)**1.0+14*np.sin(2*np.pi*7*x);ph=np.cumsum(hz)/SR;y=np.tanh(1.8*sum(np.sin(2*np.pi*k*ph)/k**1.2 for k in range(1,9)));y=fil(y,500,3000,'band');pon(fx,y/abs(y).max()*np.minimum(1,x/.03)*np.minimum(1,(d-x)/.25),t,v)
def bocina(t,d,v):
    n=int(d*SR);x=np.arange(n)/SR;y=sum(np.tanh(2.5*sum(np.sin(2*np.pi*k*h*x)/k for k in range(1,14))) for h in(233,277,349,415));y=fil(y,3800);pon(fx,y/abs(y).max()*np.minimum(1,x/.03)*np.minimum(1,(d-x)/.08),t,v)
def cruji(t,v):ef('cruje',t,v)
aullo(.55,.5,.10)
ef('zas',S[1]-.0,.25);ef('golpazo',S[1]+.36,.6);ef('resorte',S[1]+.42,.35);ladra(S[1]+1.25,1.1,.4)
ladra(S[2]+.95,1.15,.45);ladra(S[2]+1.2,1.2,.45);ruido(S[2]+.05,S[3]-.1,300,2200,.05,.5)
ef('fierro',S[3]+1.1,.4);ruido(S[3]+1.1,S[3]+2.55,1800,7000,.09,.6);ef('disco_raya',S[3]+1.05,.35);aullo(S[3]+1.9,.7,.16)
ef('pito_baja',w(4,2)-.4,.25,1.2);ef('golpazo',w(4,2),.6);ef('fierro2',w(4,2)+.03,.35)
for i,t in enumerate((w(5,0),w(5,1),w(5,2)+.12)):ef('golpazo',t,.6+.1*i);ef('boing',t+.05,.35+.08*i,1.25-.2*i);ef('fierro2',t+.08,.3+.1*i)
ef('pito_sube',w(5,2)+.12,.3,.8);ruido(w(5,2)+.12,w(5,2)+.9,500,2500,.05)
t=S[6];
while t<w(6,2)+.3:ef('tic',t,.3,1+.5*(t-S[6]));t+=.055
cruji(w(6,2)-.1,.5);ef('choque',w(6,2)+.35,.6);ef('mal',w(6,2)+.45,.4)
ruido(S[7],w(7,1),200,900,.03,.8);TM=w(7,1)+.05;ef('golpazo',TM,.9);ef('fierro',TM+.04,.45);motor(TM+.33,S[8],9,17,.16)
for t in(w(8,0)-.02,w(8,0)+.27,w(8,1),w(8,1)+.27):ef('herramienta',t,.4,1.2);ef('fierro2',t+.02,.35)
motor(S[8]-.05,S[9],17,46,.17);silbo(w(8,1)+.4,S[9]-.06,700,5200,.07);ef('explota',w(8,1)+1.0,.6);ruido(w(8,1)+.9,S[9]-.05,150,1400,.10,.5)
bocina(T3+.1,.5,.32);bocina(T3+.72,1.2,.38);motor(T3,S[10],50,58,.12);silbo(T3+.4,T3+3,4200,5200,.02);ladra(T3+2.3,.8,.4);ladra(T3+2.55,.8,.4);ef('explota',T3,.6,1.1);ruido(T3,T3+3.1,200,1500,.07,.4)
TK=S[9]+3.1-.05
t=TK
while t<S[10]-.1:ruido(t,t+.09,120,700,.12);t+=.155
ef('grillos',TK+.9,.35,1,1.6);ladra(S[10]-.95,2.6,.0);ef('burbuja',S[10]-1.0,.0)
for k in range(3):pon(fx,(lambda x:np.sin(2*np.pi*(2600*x+900*x*x*8))*np.exp(-28*x))(np.arange(int(.12*SR))/SR),S[10]-1.05+.17*k,.12)
ef('zas',T4-.05,.5,.7);ladra(T5-.35,.8,.3)
ef('plop',T5+.05,.7);ef('papel',T5+.08,.2);ef('duda',T5+.85,.25);TA=T5+.05+2.0;aullo(TA,1.35,.42);ef('boing',TA,.45,.8);ef('vidrio',TA+.5,.25)
for i in range(5):t=T6+.12+(i+.0)/3.2;ruido(t,t+.16,700,2600,.05,.9);ef('llave',t+.02,.18,1.3)
n=int(.5*SR);x=np.arange(n)/SR;hz=700+260*np.sin(np.pi*x/.5);y=np.tanh(2*sum(np.sin(2*np.pi*k*np.cumsum(hz)/SR)/k for k in range(1,9)));pon(fx,fil(y,700,3600,'band')*np.sin(np.pi*x/.5),w(12,2)+.62,.22)
# voz con volumen que sube con la locura
v,s=sf.read(A+'/voz.wav');v=np.interp(np.arange(0,len(v),s/SR),np.arange(len(v)),v);v=np.r_[v,np.zeros(N)][:N];tt=np.arange(N)/SR;g=np.interp(tt,[0,S[4],T1,S[8],T3,T5+1.2,T6-.05,T6],[.62,.66,.85,1.0,1.12,1.1,1.1,.66]);v=v*g
den=fftconvolve(abs(v),np.ones(int(.12*SR))/int(.12*SR),'same');duck=1-.5*np.clip(den/.12,0,1)
fx=np.tanh(fx*.9);x=v*.95+mu*duck*1.0+fx*.55*(1-.3*np.clip(den/.12,0,1));x=x[:int(TOT*SR)];fi=int(.05*SR);x[-fi:]*=np.linspace(1,0,fi)
x=np.tanh(x*1.1)/1.1;sf.write(A+'/mezcla.wav',(x/abs(x).max()*.96).astype('float32'),SR)
for a,b in zip(S,S[1:]+[TOT]):
    i,j=int(a*SR),int(b*SR);r=lambda q:round(20*np.log10(np.sqrt((q[i:j]**2).mean())+1e-6),1);print(round(a,1),'voz',r(v),'musica',r(mu*duck),'ruidos',r(fx*.55),'total',r(x))

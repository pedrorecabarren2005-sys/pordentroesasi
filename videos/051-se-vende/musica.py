"""Tema original "Se vende": guitarra punteada + cuerdas suaves. En la radio (recuerdo y soledad) suena filtrada, con ruido de emisora."""
import numpy as np,soundfile as sf,json,os
from scipy.signal import butter,sosfilt,fftconvolve
A=os.path.dirname(os.path.abspath(__file__));SR=44100;TL=json.load(open(A+'/tiempos.json'));S=[s['a'] for s in TL['scenes']];TOT=TL['total'];N=int((TOT+1)*SR);R=np.random.default_rng(4)
f=lambda m:440*2**((m-69)/12)
def cuerda(m,d,v=1,br=.5):
    p=int(SR/f(m)-.5);ra_=(SR/f(m))/(p+.5);x=R.uniform(-1,1,p);x=np.convolve(np.r_[x,x[:8]],np.ones(5)/5,'same')[:p]*(1-br)+x*br;x-=x.mean();n=int(d*SR);y=np.zeros(n);b=x.copy();g=.9965 if m<60 else .994
    k=0
    while k<n:
        e=min(p,n-k);y[k:k+e]=b[:e];b=g*.5*(b+np.roll(b,1));k+=p
    y=np.interp(np.arange(n)/ra_,np.arange(n),y)
    return v*y*np.minimum(1,(n-np.arange(n))/(.06*SR))
def cuerdas(ms,d,v):
    n=int(d*SR);t=np.arange(n)/SR;y=np.zeros(n)
    for m in ms:
        for de in(-.07,.0,.06):
            h=f(m+de);ph=2*np.pi*h*t+.25*np.sin(2*np.pi*5*t+de*40);y+=sum(np.sin(k*ph)/k**1.9 for k in range(1,6))
    e=np.minimum(1,t/1.1)*np.minimum(1,(d-t)/1.0);return v*y*e/len(ms)
BPM=74;b=60/BPM;C=b*4
# Sol mayor: G  D/F#  Em  C | G  D  C  C
AC=[(43,[59,62,67]),(42,[57,62,66]),(40,[55,59,64]),(48,[55,60,64]),(43,[59,62,67]),(50,[57,62,66]),(48,[55,60,64]),(48,[55,60,64])]
ME=[[(0,71,1.5),(1.5,74,.5),(2,71,2)],[(0,69,1.5),(1.5,71,.5),(2,69,1),(3,66,1)],[(0,67,2),(2,71,1),(3,69,1)],[(0,67,1),(1,64,3)],[(0,71,1.5),(1.5,74,.5),(2,76,1),(3,74,1)],[(0,74,1),(1,71,1),(2,69,2)],[(0,72,1.5),(1.5,71,.5),(2,69,1),(3,67,1)],[(0,67,4)]]
g=np.zeros(N+SR*6);me=g.copy();cu=g.copy()
def pon(z,x,t):
    i=int(t*SR)
    if i<0 or i>=len(z):return
    x=x[:len(z)-i];z[i:i+len(x)]+=x
nc=int(TOT/C)+1
for c in range(nc):
    ba,ac=AC[c%8];t=c*C;pon(g,cuerda(ba,2.6,.55,.25),t);pon(g,cuerda(ba+12 if ba<46 else ba,1.8,.3,.25),t+2*b)
    for i,k in enumerate([0,1,2,1,2,1,2,1]):
        if i:pon(g,cuerda(ac[k],1.6,.26+.05*(i%2==0),.4),t+i*b/2+R.uniform(0,.008))
    for q,m,d in ME[c%8]:pon(me,cuerda(m,d*b+.9,.5,.55),t+q*b)
    pon(cu,cuerdas([ba+12]+ac,C+1.0,.16),t-.2)
ir=R.normal(0,1,int(1.7*SR))*np.exp(-np.arange(int(1.7*SR))/(.38*SR));ir=sosfilt(butter(2,[250,5200],'band',fs=SR,output='sos'),ir);ir/=np.sqrt((ir**2).sum())
rev=lambda x:x+.32*fftconvolve(x,ir)[:len(x)]
T=np.arange(len(g))/SR
env=lambda P:np.interp(T,[p[0] for p in P],[p[1] for p in P])
s8,s9,s10,s11=S[8],S[9],S[10],S[11];lo=s11-8
seco=g*env([(0,.0),(.8,.55),(s8-3.2,.55),(s8-2.2,.18),(s8-.3,.5),(s8+.5,.9),(s9-.2,.9),(s9,0),(s10-.25,0),(s10,.9),(lo-.3,.85),(lo,.0),(s11-1.2,0),(s11-.4,.95),(TOT-1.5,1),(TOT,.0)])
mel=me*env([(0,0),(s8-.6,0),(s8,.75),(s9-.2,.75),(s9,0),(s10-.25,0),(s10,.7),(lo-.3,.6),(lo,0),(s11-1.2,0),(s11-.3,.8),(TOT-1.5,.95),(TOT,0)])
pad=cu*env([(0,0),(s8-3,0),(s8,.6),(s9-.2,.5),(s9,.0),(s10-.2,0),(s10+.3,.7),(lo-.2,.7),(lo+2.5,.0),(lo+3.4,.55),(s11-1.4,.6),(s11,.85),(TOT-1.2,1.1),(TOT,0)])
# radio: la misma cancion, angosta y con ruido
ra=(g*.8+me*1.0)*env([(0,0),(s9-.05,0),(s9,1.35),(s10-.3,1.35),(s10-.1,0),(lo+.95,0),(lo+1.1,.75),(s11-2.9,.8),(s11-1.0,.55),(s11-.4,0),(TOT,0)])
ra=np.tanh(sosfilt(butter(3,[330,3100],'band',fs=SR,output='sos'),ra)*2.2)*.62
ru=R.normal(0,1,len(g));ru=sosfilt(butter(2,[900,5000],'band',fs=SR,output='sos'),ru);ra+=ru*env([(0,0),(s9-.05,0),(s9,.012),(s10-.3,.012),(s10-.2,0),(lo+.68,0),(lo+.72,.16),(lo+1.05,.12),(lo+1.25,.012),(s11-1.2,.01),(s11-.5,0),(TOT,0)])
M=rev(seco+mel)+rev(pad)+ra;M=M[:int(TOT*SR)];M/=np.abs(M).max()/.9;sf.write(A+'/tema.wav',M.astype('float32'),SR);print('tema',len(M)/SR)

# ---- mezcla: voces + tema (baja cuando hablan) + ambiente
from scipy.signal import resample_poly
v,sr=sf.read(A+'/voz.wav');v=resample_poly(v,SR,sr)[:len(M)];v=np.r_[v,np.zeros(len(M)-len(v))]
i8,i9,i10,i11=[int(s*SR) for s in(s8,s9,s10,s11)]
w=v.copy();w[i8:i9]=v[i8:i9]+.35*fftconvolve(v[i8:i9],ir)[:i9-i8];w[i10:i10+int(3.4*SR)]+=.3*fftconvolve(v[i10:i10+int(3.4*SR)],ir)[:int(3.4*SR)]
e=np.convolve(np.abs(v),np.ones(int(.25*SR))/int(.25*SR),'same');duck=1-.5*np.clip(e/.06,0,1)
X=w*.95+M*duck*np.where(np.arange(len(M))<i8,.98,.82)
E2='/home/claude/pordentroesasi/motor/efectos/reales/'
def fx(n,t,vol,d=None):
    x,r=sf.read(E2+n+'.ogg');x=x if x.ndim==1 else x.mean(1);x=resample_poly(x,SR,r);x=x[:int(d*SR)] if d else x;x=x/np.abs(x).max()*vol;k=min(len(x),2000);x[-k:]*=np.linspace(1,0,k);i=int(t*SR);x=x[:len(X)-i];X[i:i+len(x)]+=x
t2=np.arange(len(X))/SR;br=np.cumsum(R.normal(0,1,len(X)));br=sosfilt(butter(2,[45,170],'band',fs=SR,output='sos'),br);br/=np.abs(br).max()
mo=br*(1+.35*np.sin(2*np.pi*23*t2));en=np.interp(t2,[0,s9-.1,s9+.1,lo-.4,lo,s11-.5,s11-.2,TOT-1,TOT],[0,0,.3,.3,0,0,.3,.22,0]);X+=mo*en
vi=sosfilt(butter(2,[250,900],'band',fs=SR,output='sos'),R.normal(0,1,len(X)));X+=vi*.011*(1+.6*np.sin(2*np.pi*.13*t2))
def pajaro(t,f0):
    n=int(.34*SR);q=np.arange(n)/SR;fr=f0*(1+.16*np.sin(2*np.pi*11*q)+.2*q);X[int(t*SR):int(t*SR)+n]+=.022*np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*q/.34)**2*(np.sin(2*np.pi*8*q)>-.4)
for t,h in((.5,3100),(2.6,3600),(6.9,2900),(9.4,3500),(12.6,3200),(26.9,3300),(s11+.6,3400),(s11+2.4,3000)):pajaro(t,h)
for t in(lo+.1,lo+2.6,lo+5.0):fx('grillos',t,.05)
fx('tic',lo+.68,.35);fx('papel',lo+6.1,.3);fx('portazo',s11-1.05,.0+.18)
# auto que se aleja y ultimo respiro
X/=np.abs(X).max()/.92;sf.write(A+'/mezcla.wav',X.astype('float32'),SR);print('mezcla')

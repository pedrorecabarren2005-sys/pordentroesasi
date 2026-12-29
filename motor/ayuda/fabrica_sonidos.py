"""Fabrica sonidos de dibujo animado propios (sin licencia de nadie). python3 motor/ayuda/fabrica_sonidos.py"""
import numpy as np,soundfile as sf,os
from scipy.signal import butter,sosfilt,resample_poly
S=48000;D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../efectos/reales/');R=np.random.default_rng(5)
T=lambda d:np.arange(int(d*S))/S
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=S,output='sos'),x)
def lp(x,a):return sosfilt(butter(2,a,'low',fs=S,output='sos'),x)
fase=lambda f:2*np.pi*np.cumsum(f)/S
def env(t,a,c):return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,(t[-1]-t)/c))
def pito(d,f0,f1,cur=1.):
    t=T(d);u=(t/d)**cur;f=f0*(f1/f0)**u*(1+.012*np.sin(2*np.pi*6*t));p=fase(f);return(np.sin(p)+.18*np.sin(2*p)+.07*np.sin(3*p)+.05*bp(R.normal(size=len(t)),1500,7000))*env(t,.03,.08)
def boing(d=.9,f=150):
    t=T(d);w=f*(1+.55*np.exp(-t*3)*np.sin(2*np.pi*(13-5*t)*t)+.5*np.exp(-t*9));p=fase(w);return(np.sin(p)+.5*np.sin(2.01*p)+.35*np.sin(3.02*p)+.2*np.sin(5.1*p))*np.exp(-t*3.6)*np.minimum(1,t/.004)
def cornetin():
    o=[]
    for d,f in((.16,330),(.05,0),(.3,300)):
        t=T(d);o.append(0*t if not f else lp(np.tanh(3*np.sin(fase(f*(1+.02*np.sin(2*np.pi*30*t)))+.6*np.sin(fase(np.full(len(t),f*2.))))),2600)*env(t,.012,.05))
    return np.concatenate(o)
def salpica():
    t=T(.5);a=bp(R.normal(size=len(t)),250,2600)*np.exp(-t*17)+.9*np.sin(fase(170*np.exp(-t*16)+55))*np.exp(-t*15)
    for i in range(9):
        k=int((.05+.3*R.random())*S);e=T(.05);a[k:k+len(e)]+=.35*np.sin(fase(900*R.random()+500+4000*e))*np.exp(-e*70)
    return a
def xilo(sube=1,n=7):
    E=[0,2,4,7,9,12,14,16];x=np.zeros(int((n*.075+.5)*S))
    for i in range(n):
        f=523.25*2**(E[i if sube else n-1-i]/12);t=T(.5);g=(np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*30))*np.exp(-t*11);k=int(i*.075*S);x[k:k+len(g)]+=g
    return x
def disco():
    t=T(.55);u=t/.55;f=np.abs(np.sin(2*np.pi*2.2*u**.7))*1500+200;q=np.sin(fase(f))*.5+bp(R.normal(size=len(t)),700,5000)*(.4+.8*np.abs(np.cos(2*np.pi*2.2*u**.7)));return np.tanh(q*1.6)*env(t,.004,.12)
def redoble(d=1.1):
    x=np.zeros(int((d+.7)*S));t=0;i=0
    while t<d:
        e=T(.07);g=bp(R.normal(size=len(e)),300,7000)*np.exp(-e*55)*(.35+.65*t/d);k=int(t*S);x[k:k+len(g)]+=g;t+=.034
    return x[:int(d*S)]
def remate():
    x=np.zeros(int(1.5*S))
    def bombo(t0,f,g):
        e=T(.22);q=(np.sin(fase(f*(1+1.2*np.exp(-e*45))))*np.exp(-e*17)+.25*bp(R.normal(size=len(e)),400,4000)*np.exp(-e*60))*g;k=int(t0*S);x[k:k+len(q)]+=q
    bombo(.0,190,.9);bombo(.15,120,1.);e=T(1.1);k=int(.36*S);q=bp(R.normal(size=len(e)),3500,14000)*np.exp(-e*4.2)*.8;x[k:k+len(q)]+=q;bombo(.36,75,.8);return x
def golpazo():
    t=T(.8);return np.tanh(2.2*(np.sin(fase(48+150*np.exp(-t*28)))*np.exp(-t*5.5)+.6*bp(R.normal(size=len(t)),120,1800)*np.exp(-t*13)))
def subida(d=1.4):
    t=T(d);u=t/d;return(bp(R.normal(size=len(t)),500,6500)*.5+np.sin(fase(110*2**(3*u**1.6)))*.4+np.sin(fase(165*2**(3*u**1.6)))*.25)*u**2.2
def grillos(d=2.):
    t=T(d);p=np.zeros(len(t))
    for k in(0.1,1.0):
        for j in range(3):
            m=(t>k+j*.13)&(t<k+j*.13+.085);p[m]=1
    p=lp(p,120);return np.sin(2*np.pi*4450*t)*(.6+.4*np.sin(2*np.pi*52*t))*p
def aplauso(d=1.6):
    x=np.zeros(int((d+.1)*S))
    for i in range(420):
        e=T(.03);k=int(R.random()*d*S);f=900+1500*R.random();x[k:k+len(e)]+=bp(R.normal(size=len(e)),f,f*2.2)*np.exp(-e*130)*(.3+.7*R.random())
    t=T(d+.1);return x[:len(t)]*env(t[:len(x)],.15,.6)
def zas(d=.32):
    t=T(d);u=t/d;f=np.sin(np.pi*u)**2;return bp(R.normal(size=len(t)),500,2500)*f*(1-u*.4)+bp(R.normal(size=len(t)),2500,9000)*f**3*.7
L=dict(pito_sube=pito(.7,420,1900),pito_baja=pito(.85,1900,330,.8),boing=boing(),boing_chico=boing(.55,260),bocina=cornetin(),salpica=salpica(),xilo_sube=xilo(1),xilo_baja=xilo(0),disco_raya=disco(),redoble=redoble(),remate=remate(),golpazo=golpazo(),subida=subida(),grillos=grillos(),aplauso=aplauso(),zas=zas())
for k,x in L.items():
    x=x-x.mean();x=x/np.abs(x).max();r=np.sqrt(np.mean(x[:24000]**2));x*=min(1,.16/r);x[-240:]*=np.linspace(1,0,240);sf.write(D+k+'.ogg',x,S)
    F=np.abs(np.fft.rfft(x));q=np.fft.rfftfreq(len(x),1/S);print(k,round(len(x)/S,2),'s brillo',int((F*q).sum()/F.sum()))

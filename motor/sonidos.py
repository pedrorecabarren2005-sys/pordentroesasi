"""python3 motor/sonidos.py videos/NNN-nombre  -> mezcla.wav (voz + efectos de guion.json)
sonidos: [tipo, frase, palabra, repetición, duración]. Tipos: pop golpe metal error conteo hidraulico chorro motor(solo frase)"""
import sys,json,re,unicodedata,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
C=sys.argv[1].rstrip('/');G=json.load(open(C+'/guion.json'));D=json.load(open(C+'/tiempos.json'))
SR=48000;N=int(D['total']*SR);y=np.zeros(N);R=np.random.default_rng(4);S=[s['a'] for s in D['scenes']]+[D['total']]
nz=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
at=lambda s,w,n=0:[q['t'] for q in D['words'] if q['s']==s and nz(q['w'])==nz(w)][n]
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
T=lambda d:np.arange(int(d*SR))/SR
def put(x,t,g):
    i=max(0,int(t*SR));x=x[:max(0,N-i)];y[i:i+len(x)]+=x*g
def whoosh(d=.45):t=T(d);return bp(R.normal(size=len(t)),350,2600)*np.sin(np.pi*t/d)**2
def pop(f=620):t=T(.12);return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*38)
def golpe():t=T(.7);return np.sin(2*np.pi*(48*t+16*(1-np.exp(-t*22))))*np.exp(-t*6.5)+.35*bp(R.normal(size=len(t)),80,900)*np.exp(-t*24)
def metal():t=T(.35);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in[(410,18),(937,26),(1630,34)])/2
def motor(d,f=29):
    t=T(d);p=f*t+.25*np.sin(2*np.pi*.6*t);s=np.tanh(.8*sum(np.sin(2*np.pi*p*h+h)/h**.8 for h in(1,2,3,4,6,8)))+.25*bp(R.normal(size=len(t)),90,600)*(1+np.sin(4*np.pi*p))/2
    return lp(s,900)*np.minimum(1,np.minimum(t/.25,(d-t)/.35))
def hid(d):t=T(d);f=170+70*np.sin(np.pi*t/d);return(np.sin(2*np.pi*np.cumsum(f)/SR)*.5+bp(R.normal(size=len(t)),500,1500)*.7)*np.sin(np.pi*t/d)**.6
for s in S[1:-1]:put(whoosh(),s-.3,.5)
for q in G.get('sonidos',[]):
    k,s=q[0],q[1]
    if k=='motor':put(motor(S[s+1]-S[s]+(.1 if s else 0)),max(0,S[s]-.15),.09);continue
    t=at(s,q[2],q[3] if len(q)>3 else 0);d=q[4] if len(q)>4 else 1.5
    if k=='pop':put(pop(),t,.28)
    elif k=='golpe':put(golpe(),t,.8)
    elif k=='metal':put(metal(),t,.3)
    elif k=='error':e=T(.3);put(np.sign(np.sin(2*np.pi*150*e))*np.exp(-e*5),t-.2,.1)
    elif k=='conteo':
        for i in range(16):put(pop(320+i*28),t-.1+i*d/16,.1)
    elif k=='hidraulico':put(hid(d),t,.08)
    elif k=='chorro':e=T(d);put(bp(R.normal(size=len(e)),3000,9000)*np.minimum(1,np.minimum(e/.05,(d-e)/.2)),t-.1,.075)
    else:sys.exit('sonido desconocido: '+k)
v,sr=sf.read(C+'/voz.wav');v=resample_poly(v,SR//sr,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v/=abs(v).max()
env=sosfilt(butter(1,6,'low',fs=SR,output='sos'),abs(v));y*=1-.45*np.clip(env/.12,0,1)
m=v*.85+y*.55;m[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR));sf.write(C+'/mezcla.wav',np.column_stack([m,m]).clip(-1,1)*.9,SR);print('mezcla lista')

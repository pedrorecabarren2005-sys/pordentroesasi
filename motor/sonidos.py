"""python3 motor/sonidos.py videos/NNN-nombre  -> mezcla.wav (voz + efectos de guion.json)
sonidos: [tipo, frase, palabra, repetición, duración]. Reales (motor/efectos/reales, el pico cae justo en la palabra; 6.º valor = volumen): portazo choque fierro fierro2 lata resorte resorte2 vidrio explota martillo madera cruje gong chapuzon burbuja plop maquina herramienta puerta bien mal duda tic papel llave pito_sube pito_baja boing boing_chico bocina salpica xilo_sube xilo_baja disco_raya remate golpazo grillos aplauso zas; subida y redoble TERMINAN en la palabra. Fabricados: pop golpe metal error conteo hidraulico chorro motor(solo frase)"""
import os,sys,json,re,unicodedata,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
C=sys.argv[1].rstrip('/');G=json.load(open(C+'/guion.json'));D=json.load(open(C+'/tiempos.json'))
EF=os.path.join(os.path.dirname(os.path.abspath(__file__)),'efectos/reales');SR=48000;N=int(D['total']*SR);y=np.zeros(N);R=np.random.default_rng(4);S=[s['a'] for s in D['scenes']]+[D['total']]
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
def _mot(f,d,k=6):
    # motor deportivo: armónicos impares del encendido más aspereza
    p=np.cumsum(f)/SR;t=np.arange(len(f))/SR;x=sum(np.sin(2*np.pi*p*h+h*h)/h**.75 for h in(.5,1,1.5,2,3,4,5,6)[:k+2]);x=np.tanh(1.1*x)+.22*bp(R.normal(size=len(f)),200,2600)*(1+np.sin(2*np.pi*p))/2
    return lp(x,3200)
def brap():
    t=T(.34);f=np.full(len(t),62.)-60*t;x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-t*7)+.9*bp(R.normal(size=len(t)),120,2200)*np.exp(-t*13)*(1+np.sin(2*np.pi*58*t))
    return lp(np.tanh(1.6*x),2600)*np.minimum(1,t/.003)
def estallido(a=1):
    t=T(.22);return a*np.tanh(2.2*(bp(R.normal(size=len(t)),90,3800)*np.exp(-t*34)*1.5+np.sin(2*np.pi*(75*t+3*np.exp(-t*50)))*np.exp(-t*26)))
def acelera(d):
    # sube de vueltas y pasa dos marchas
    n=3 if d>2.5 else 2 if d>1.3 else 1;L=[]
    for i in range(n):
        m=int(d/n*SR);u=np.arange(m)/m;L.append(95+i*14+(235-95-i*14)*u**.85)
    f=np.concatenate(L);x=_mot(f,d);t=np.arange(len(x))/SR;x*=np.minimum(1,np.minimum(t/.35,(len(x)/SR-t)/.25))*(.55+.45*t/t[-1])
    for i in range(1,n):
        j=int(i*d/n*SR);b=brap()*1.5;x[j:j+len(b)]+=b[:len(x)-j]
    return x
def silbido(d):
    # turbo que carga: sube el tono y el soplido
    t=T(d);u=t/d;f=1500+4200*np.minimum(1,u*1.5)**1.4+60*np.sin(2*np.pi*5*t);p=2*np.pi*np.cumsum(f)/SR;return(np.sin(p)*.5+np.sin(p*1.5)*.15+bp(R.normal(size=len(t)),1500,7000)*.5*u)*np.minimum(1,np.minimum(t/.25,(d-t)/.3))
def disco(d,bpm=124):
    # base disco propia: bombo en cada tiempo, platillo a contratiempo, bajo en octavas y cuerdas
    z=np.zeros(int((d+1)*SR));b=60/bpm;hz=lambda m:440*2**((m-69)/12);A=[57,57,62,64]
    def p(x,t,g):
        i=int(t*SR);x=x[:max(0,len(z)-i)];z[i:i+len(x)]+=x*g
    for i in range(int(d/b)):
        t=i*b;r=A[(i//4)%4];e=T(.3);p(np.sin(2*np.pi*(50*e+7*(1-np.exp(-e*45))))*np.exp(-e*12),t,1.)
        if i%2:e=T(.2);p(bp(R.normal(size=len(e)),900,6000)*np.exp(-e*22),t,.5)
        e=T(.12);p(bp(R.normal(size=len(e)),6000,14000)*np.exp(-e*28),t+b/2,.45)
        for j in range(4):
            e=T(b/4*.9);m=r-24+(12 if j%2 else 0);p(np.tanh(2*np.sin(2*np.pi*hz(m)*e))*np.exp(-e*9),t+j*b/4,.34)
        if i%4 in(0,3):
            e=T(.22)
            for m in(r,r+3 if r==57 else r+4,r+7):p(np.sin(2*np.pi*hz(m+12)*e+1.2*np.sin(2*np.pi*hz(m+12)*2*e))*np.exp(-e*13),t+(b/2 if i%4==3 else 0),.16)
    return z[:int(d*SR)]
def rayon(d):
    t=T(d);f=2300+700*np.sin(2*np.pi*3.1*t)+500*np.sin(2*np.pi*11*t);return(np.sin(2*np.pi*np.cumsum(f)/SR)*.4*(1+np.sin(2*np.pi*47*t))/2+bp(R.normal(size=len(t)),2500,8000)*.8)*np.minimum(1,np.minimum(t/.04,(d-t)/.1))
def cabra(d=.9):
    t=T(d);f=np.cumsum(430+40*np.sin(np.pi*t/d)-90*(t/d)**2+22*np.sign(np.sin(2*np.pi*13*t)))/SR;x=sum(np.sin(2*np.pi*f*h)*a for h,a in((1,.6),(2,1),(3,.8),(4,.5),(5,.35),(7,.2)))
    return bp(np.tanh(x),350,3600)*(.55+.45*np.sin(2*np.pi*13*t))*np.minimum(1,np.minimum(t/.05,(d-t)/.18))
def rebuzno(d=1.4):
    # burro: aspira agudo (iii) y bota grave (aaa), con raspado de garganta
    z=[]
    n=max(1,round(d/.7))
    for i in range(n):
        for f0,f1,L,g,a,b in((620,760,.24,.6,700,4200),(330,240,.42,1.,250,2600)):
            t=T(L);u=t/L;f=f0+(f1-f0)*u;p=2*np.pi*np.cumsum(f)/SR;x=np.tanh(1.8*sum(np.sin(p*h)/h**.6 for h in range(1,8)))*(.62+.38*np.sign(np.sin(2*np.pi*(34 if g<1 else 46)*t)))+.35*bp(R.normal(size=len(t)),900,5000)
            z.append(bp(x,a,b)*g*np.minimum(1,np.minimum(t/.03,(L-t)/.05)))
    return np.concatenate(z)
def pio():
    t=T(.13);return np.sin(2*np.pi*np.cumsum(3100+1500*np.sin(np.pi*t/.13))/SR)*np.sin(np.pi*t/.13)
def chirrido(d):
    # correa: chillido agudo que va y viene con las vueltas
    t=T(d);f=2700+160*np.sin(2*np.pi*1.7*t)+60*np.sin(2*np.pi*23*t);p=2*np.pi*np.cumsum(f)/SR;return(np.sin(p)+.5*np.sin(2*p)+.25*np.sin(3*p)+bp(R.normal(size=len(t)),2000,6000)*.4)*(.45+.55*np.clip(np.sin(2*np.pi*7*t)*2,0,1))*np.minimum(1,np.minimum(t/.05,(d-t)/.12))
def repite(d,hz,f,k,ruido=.5,sube=0):
    # golpes repetidos: tac tac de taqués, toc de biela, clac de homocinética
    x=np.zeros(int((d+.3)*SR));t=0
    while t<d:
        e=T(.12);g=(np.sin(2*np.pi*f*e)+.5*np.sin(2*np.pi*f*2.7*e)+ruido*bp(R.normal(size=len(e)),f*.8,min(f*6,15000)))*np.exp(-e*k)*(.85+.3*R.random());j=int(t*SR);x[j:j+len(g)]+=g[:len(x)-j];t+=1/(hz+sube*t/d)
    return x
def zumbido(d):
    # rodamiento gastado: ronquido grave que sube con la velocidad
    t=T(d);f=np.cumsum(70+75*t/d)/SR;x=np.tanh(1.5*(np.sin(2*np.pi*f)+.6*np.sin(4*np.pi*f+1)+.4*np.sin(6*np.pi*f)))+.6*bp(R.normal(size=len(t)),150,1100)*(1+np.sin(2*np.pi*f*.5))
    return lp(x,1500)*np.minimum(1,np.minimum(t/.3,(d-t)/.2))
def corta(d):
    # esmeril cortando fierro
    t=T(d);p=2*np.pi*np.cumsum(620+25*np.sin(2*np.pi*3*t))/SR;return(np.tanh(np.sin(p)+.6*np.sin(2*p)+.5*np.sin(3.02*p))*.5+bp(R.normal(size=len(t)),2500,11000)*1.1*(.7+.3*np.sin(2*np.pi*31*t)))*np.minimum(1,np.minimum(t/.08,(d-t)/.12))
def pops(d):
    x=np.zeros(int((d+.3)*SR));t=.0
    while t<d:
        e=estallido(.6+.7*R.random());j=int(t*SR);x[j:j+len(e)]+=e[:len(x)-j];t+=.07+.17*R.random()
    return x
for s in S[1:-1]:put(whoosh(),s-.3,.14 if G.get('habla') else .5) # en los cuentos con diálogo, casi sin soplido entre frases
for q in G.get('sonidos',[]):
    k,s=q[0],q[1]
    if k=='motor':put(motor(S[s+1]-S[s]+(.1 if s else 0)),max(0,S[s]-.15),.09);continue
    t=q[3] if q[2]=='@seg' else D['scenes'][s]['b']-G['huecos'][str(s)] if q[2]=='@hueco' else at(s,q[2],q[3] if len(q)>3 else 0);d=q[4] if len(q)>4 else 1.5
    t+=q[6] if len(q)>6 else 0
    if k=='pop':put(pop(),t,.28)
    elif k=='golpe':put(golpe(),t,.8)
    elif k=='metal':put(metal(),t,.3)
    elif k=='error':e=T(.3);put(np.sign(np.sin(2*np.pi*150*e))*np.exp(-e*5),t-.2,.1)
    elif k=='conteo':
        for i in range(16):put(pop(320+i*28),t-.1+i*d/16,.1)
    elif k=='acelera':put(acelera(d),t-.05,.17)
    elif k=='silbido':put(silbido(d),t-.05,.055)
    elif k=='brap':put(brap(),t,.55)
    elif k=='disco':put(disco(d),t,.34)
    elif k=='rayon':put(rayon(d),t,.2)
    elif k=='pops':put(pops(d),t,.42)
    elif k=='cabra':put(cabra(d if len(q)>4 else .9),t,.4)
    elif k=='rebuzno':put(rebuzno(d),t,(q[5] if len(q)>5 else 1)*.42)
    elif k=='pio':put(pio(),t,.4);put(pio(),t+.17,.32)
    elif k=='chirrido':put(chirrido(d),t,.16)
    elif k=='taques':put(repite(d,11,3100,95),t,.62)
    elif k=='biela':put(repite(d,6,170,30,.7),t,.75)
    elif k=='homocinetica':put(repite(d,5,1500,60,.9,6),t,.55)
    elif k=='zumbido':put(zumbido(d),t,.3)
    elif k=='raspa':x=rayon(d)*.5+corta(d)*.5;put(lp(x,5200)*(.55+.45*np.sin(2*np.pi*7*np.arange(len(x))/SR)),t,.62)
    elif k=='corta':put(corta(d),t,.14)
    elif k=='hidraulico':put(hid(d),t,.08)
    elif k=='chorro':e=T(d);put(bp(R.normal(size=len(e)),3000,9000)*np.minimum(1,np.minimum(e/.05,(d-e)/.2)),t-.1,.075)
    elif k=='miau':x,q2=sf.read('motor/efectos/miau.wav');x=x if x.ndim==1 else x.mean(1);x=resample_poly(x,SR,q2);x/=abs(x).max();put(x,t,.62)
    elif os.path.exists(f'{EF}/{k}.ogg'):x,_=sf.read(f'{EF}/{k}.ogg');put(x,t-(len(x) if k in('subida','redoble') else np.argmax(abs(x)>.3*abs(x).max()))/SR,(q[5] if len(q)>5 else 1)*.8)
    else:sys.exit('sonido desconocido: '+k)
# pasos de Actor2D (los escribe render.py carpeta pasos): [segundo,'camina'|'corre','paso'|'pasto',volumen]
for i,(t,m,su,vo) in enumerate(G.get('pasos',[])):
    x,_=sf.read(f'{EF}/{su}_{i%4+1}.ogg');x=x/(abs(x).max()+1e-9);put(x,t-np.argmax(abs(x)>.3)/SR,vo*(.34 if m=='corre' else .2)*(1 if i%2 else .88))
def musica(bpm=94):
    # base suave propia: acordes, bajo, bombo y platillo
    z=np.zeros(N+SR*3);b=60/bpm;A=[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,65]];hz=lambda m:440*2**((m-69)/12);G2=np.random.default_rng(7)
    def p(x,t,g):
        i=int(t*SR);x=x[:max(0,len(z)-i)];z[i:i+len(x)]+=x*g
    n=int(N/SR/b)+1
    for i in range(n):
        t=i*b;ac=A[(i//4)%4]
        if i%4==0:
            e=T(b*4);p(lp(sum(np.sin(2*np.pi*hz(m)*e+.6*np.sin(2*np.pi*hz(m)*2*e)*np.exp(-e*3)) for m in ac),1800)*np.minimum(1,e/.02)*np.exp(-e*.9),t,.10)
        for j,m in enumerate([ac[0],ac[2],ac[1],ac[3]][i%2*2:][:2]):
            e=T(.4);p(np.sin(2*np.pi*hz(m+12)*e)*np.exp(-e*9),t+j*b/2,.13)
        e=T(.35)
        if i%4 in(0,2):p(np.sin(2*np.pi*(52*e+5*(1-np.exp(-e*40))))*np.exp(-e*11),t,.55)
        if i%4 in(1,3):p(bp(G2.normal(size=len(e)),900,5000)*np.exp(-e*26),t,.10)
        for q in(0,.5):e=T(.06);p(bp(G2.normal(size=len(e)),6000,14000)*np.exp(-e*70),t+q*b,.07)
        e=T(b*.9);p(np.tanh(1.5*np.sin(2*np.pi*hz(ac[0]-24)*e))*np.exp(-e*3)*np.minimum(1,e/.01),t,.18 if i%2==0 else .09)
    return z[:N]
v,sr=sf.read(C+'/voz.wav');v=resample_poly(v,SR//sr,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v/=max(abs(v).max(),.01)
env=sosfilt(butter(1,6,'low',fs=SR,output='sos'),abs(v));y*=1-.45*np.clip(env/.12,0,1)
m=v*.85+y*.55;
if G.get('musica'):m+=musica()*float(G['musica'])*(1-.5*np.clip(env/.12,0,1))
m[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR));sf.write(C+'/mezcla.wav',np.column_stack([m,m]).clip(-1,1)*.9,SR);print('mezcla lista')

"""python3 motor/ayuda/saca_movimientos.py biblioteca.gltf motor/mov/mov.json  -> posiciones de las articulaciones a 30 cuadros por segundo
Biblioteca: Universal Animation Library de Quaternius (CC0), github.com/J-Ponzo/gltf-universal-animation-library"""
import json,sys,os,numpy as np
f=sys.argv[1];j=json.load(open(f));B=open(os.path.join(os.path.dirname(f),j['buffers'][0]['uri']),'rb').read()
CT={5126:np.float32,5123:np.uint16,5121:np.uint8};NC={'SCALAR':1,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];n=NC[a['type']];o=v.get('byteOffset',0)+a.get('byteOffset',0)
    return np.frombuffer(B,CT[a['componentType']],a['count']*n,o).reshape(-1,n).astype(float)
N=j['nodes'];pad={c:i for i,n in enumerate(N) for c in n.get('children',[])};ID={n.get('name'):i for i,n in enumerate(N)}
def R(q):
    x,y,z,w=q/np.linalg.norm(q);return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def loc(i,o):
    n=N[i];g=lambda k,d:np.array(o.get((i,k),n.get(k,d)),float);M=np.eye(4)
    if 'matrix' in n:return np.array(n['matrix'],float).reshape(4,4).T
    M[:3,:3]=R(g('rotation',[0,0,0,1]))*g('scale',[1,1,1]);M[:3,3]=g('translation',[0,0,0]);return M
def mundo(i,o,C):
    if i not in C:C[i]=(mundo(pad[i],o,C) if i in pad else np.eye(4))@loc(i,o)
    return C[i]
PT=['hips','spine.003','neck','head']+[a+s for s in('.L','.R') for a in('upper_arm','forearm','hand','f_middle.01','thigh','shin','foot','toe')]
ori=lambda M:M[:3,:3]/np.linalg.norm(M[:3,:3],axis=0)
rep=next(a for a in j['animations'] if a['name']=='A_TPose')
def leer(a):
    L=[]
    for ch in a['channels']:
        s=a['samplers'][ch['sampler']];L.append((ch['target']['node'],ch['target']['path'],acc(s['input'])[:,0],acc(s['output'])))
    return L
def pose(L,t):
    o={}
    for n,p,T,V in L:
        if p=='weights':continue
        k=np.clip(np.searchsorted(T,t)-1,0,max(0,len(T)-2))
        if len(T)<2:o[(n,p)]=V[0];continue
        u=np.clip((t-T[k])/(T[k+1]-T[k]),0,1);a,b=V[k],V[k+1]
        if p=='rotation' and a@b<0:b=-b
        o[(n,p)]=a+(b-a)*u
    return o
def saca(o,ref=None):
    C={};P=[mundo(ID['DEF-'+n],o,C)[:3,3] for n in PT];O={n:ori(mundo(ID['DEF-'+n],o,C)) for n in('hips','spine.003','head')};return P,O
P0,O0=saca(pose(leer(rep),0));print({n:np.round(p,2).tolist() for n,p in zip(PT,P0)})
S={'orden':PT,'fps':30,'clips':{}}
for a in j['animations']:
    if a['name'] in('A_TPose',) or any(k in a['name'] for k in('Pistol','Sword','Spell')):continue
    L=leer(a);d=max(x[2][-1] for x in L);F=[]
    for i in range(int(round(d*30))+1):
        P,O=saca(pose(L,i/30));r=[]
        for p in P:r+=p.tolist()
        for n in('hips','spine.003','head'):r+=(O[n]@O0[n].T).reshape(-1).tolist()
        F.append([round(x,4) for x in r])
    S['clips'][a['name']]=F
json.dump(S,open(sys.argv[2],'w'),separators=(',',':'));print(len(S['clips']),os.path.getsize(sys.argv[2])//1000,'KB',{k:len(v) for k,v in S['clips'].items()})

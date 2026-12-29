import json,numpy as np,sys
d=json.load(open('/home/claude/pordentroesasi/motor/mov/mov.json'));O=d['orden'];K=.87;nq=len(O)*3
ix={n:i*3 for i,n in enumerate(O)}
def slerpm(R,k):
    # potencia de rotación
    a=np.arccos(np.clip((np.trace(R)-1)/2,-1,1))
    if a<1e-5:return np.eye(3)
    ax=np.array([R[2,1]-R[1,2],R[0,2]-R[2,0],R[1,0]-R[0,1]])/(2*np.sin(a));a*=k;c,s=np.cos(a),np.sin(a);X=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+s*X+(1-c)*X@X
u=lambda v:v/np.linalg.norm(v)
out={}
for n,F in d['clips'].items():
    r=dict(antebrazo_en_torso=0,mano_en_torso=0,mano_en_cabeza=0,manos_juntas=0,pie_bajo=0,pie_flota=0,codo_hiper=0);N=len(F)
    for f in F:
        P=lambda x:np.array(f[ix[x]:ix[x]+3])*K
        qh=np.array(f[nq:nq+9]).reshape(3,3);qt=np.array(f[nq+9:nq+18]).reshape(3,3)
        tq=qh@slerpm(qh.T@qt,.65);tq=slerpm(tq,.78);H=P('hips')+[0,.03,0]+np.array([0,.03,0]);Tp=P('hips')+tq@np.array([0,.06,0])
        lt=lambda v:tq@np.array(v)+Tp;head=lt([0,.83,0])+np.array([0,.264,0]);W=[]
        for s,e in(('.L',1),('.R',-1)):
            A=lt([e*.265,.58,0]);d1=u(u(P('forearm'+s)-P('upper_arm'+s))+tq@np.array([e*.12,0,.04]));C=A+d1*.4;d2=u(P('hand'+s)-P('forearm'+s));D=C+d2*.36;d3=u(P('f_middle.01'+s)-P('hand'+s));hh=D+d3*.07;W.append(hh)
            def dentro(p,rad):
                q=tq.T@(p-Tp)-np.array([0,.39,0]);return max(abs(q[0])-.25,abs(q[1])-.30,abs(q[2])-.15)<rad*.4
            if any(dentro(C+(D-C)*t,.06) for t in(.45,.7,1)):r['antebrazo_en_torso']+=1
            if dentro(hh+d3*.06,.05):r['mano_en_torso']+=1
            if np.linalg.norm(hh+d3*.08-head)<.36:r['mano_en_cabeza']+=1
        if np.linalg.norm(W[0]-W[1])<.15:r['manos_juntas']+=1
        lo=min(P('foot'+s)[1] for s in('.L','.R'))-.047
        if lo<-.03:r['pie_bajo']+=1
        if lo>.05:r['pie_flota']+=1
    out[n]={k:round(100*v/N) for k,v in r.items() if v}
for n,v in out.items():print(n,v)

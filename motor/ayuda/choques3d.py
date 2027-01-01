"""choques3d.py carpeta t1 t2 ... -> qué piezas de AutoEntero se atraviesan en esos segundos (vértices de una metidos dentro de otra).
La escena debe dejar window.AE=AutoEntero(...). Lista sistema/pieza con su centro; las uniones a propósito (tubo que entra a su pieza) también salen: mirar cuáles no corresponden."""
import sys,os,json
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.chdir(R)
src=open('motor/render.py').read().split('def tramo')[0].replace('__file__',"'motor/render.py'");exec(src)
with sync_playwright() as p:
    g=pagina(p)
    for t in sys.argv[2:]:
        r=g.evaluate('''t=>{shot(+t);const T=THREE,A=AE,L=[];A.auto.g.updateWorldMatrix(true,true);/* se ignoran las uniones normales: ver docstring */const mira=(o,k)=>o.traverse(q=>{if(!q.isMesh||q.isInstancedMesh||q.material.transparent&&!q.userData.tinta)return;const b=new T.Box3().setFromObject(q);L.push({q,k,b})});
         for(const k in A.G)if(A.G[k].isGroup)mira(A.G[k],k);A.auto.ruedas.forEach((w,i)=>mira(w,'rueda'+i));
         const rc=new T.Raycaster(),d=new T.Vector3(.31,.87,.38).normalize(),v=new T.Vector3(),S={},den=(x,y)=>{rc.set(x,d);const s=y.q.material.side;y.q.material.side=T.DoubleSide;const h=rc.intersectObject(y.q,false);y.q.material.side=s;const u=h.filter((z,i)=>!i||z.distance-h[i-1].distance>1e-6);return u.length%2===1?1:0};
         for(const x of L){const p=x.q.geometry.attributes.position,st=Math.max(1,Math.floor(p.count/160));for(const y of L){if(x===y||x.k===y.k||!x.b.intersectsBox(y.b))continue;let n=0,N=0;for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i).applyMatrix4(x.q.matrixWorld);N++;if(y.b.containsPoint(v)&&den(v,y))n++}if(n>1){const c=x.b.getCenter(new T.Vector3()),e=y.b.getCenter(new T.Vector3()),f=c=>c.toArray().map(z=>z.toFixed(2)).join(',');(S[x.k+' en '+y.k]||=[]).push(n+'/'+N+' ('+f(c)+')->('+f(e)+')')}}}return S}''',t)
        print('t',t)
        for k,l in r.items():print('  ',k,'|',' ; '.join(l[:9]),'...' if len(l)>9 else '')

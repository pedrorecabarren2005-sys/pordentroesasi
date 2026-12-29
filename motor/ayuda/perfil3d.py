"""perfil3d.py videos/NNN t1 t2 ... -> en qué se va el tiempo de cada cuadro 3D (ms)"""
import sys,os,json
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.chdir(R)
src=open('motor/render.py').read().split('def tramo')[0].replace('__file__',"'motor/render.py'");exec(src)
with sync_playwright() as p:
    g=pagina(p)
    print(json.dumps(g.evaluate('''ts=>{const R=E3.R,gl=R.getContext(),px=new Uint8Array(4),fin=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const o=R.render.bind(R);let L=[];R.render=(s,c)=>{const a=performance.now();o(s,c);R.getRenderTarget()||fin();gl.finish();const q=new Uint8Array(4);if(!R.getRenderTarget())fin();L.push(performance.now()-a)};
     return ts.map(t=>{L=[];const a=performance.now();const z=shot(+t);return{t,total:Math.round(performance.now()-a),pases:L.map(x=>Math.round(x)),mallas:(()=>{let n=0,v=0;E3.S.traverseVisible(o=>{if(o.isMesh){n++;v+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3}});return[n,Math.round(v)]})()}})}''',sys.argv[2:]),indent=0))

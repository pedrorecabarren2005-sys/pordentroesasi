"""python3 motor/render.py videos/NNN-nombre                 -> video.mp4 completo
python3 motor/render.py videos/NNN-nombre cuadros 1.5 8 ... -> imágenes de prueba en /tmp/cuadros y hoja.jpg"""
import sys,os,json,base64,subprocess,shutil
from playwright.sync_api import sync_playwright
M=os.path.dirname(os.path.abspath(__file__));C=sys.argv[1].rstrip('/');D3=os.path.exists(C+'/escena3d.js')
def pagina(p):
    ch=shutil.which('google-chrome') or shutil.which('chromium');b=p.chromium.launch(executable_path=ch,args=['--no-sandbox']+(['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if D3 else []));g=b.new_page();E=[]
    g.on('pageerror',lambda e:E.append(str(e)));g.set_content('<body></body>');g.evaluate('x=>{window.TL=x}',json.load(open(C+'/tiempos.json')));g.evaluate('x=>{window.SON=x}',json.load(open(C+'/guion.json')).get('sonidos',[]))
    
    # volumen de la voz por cuadro, para mover bocas: habla(t) -> 0..1
    if os.path.exists(C+'/voz.wav'):
        import soundfile as sf,numpy as np
        v,sr=sf.read(C+'/voz.wav');v=v if v.ndim==1 else v.mean(1);h=sr//30;v=np.sqrt(np.mean(v[:len(v)//h*h].reshape(-1,h)**2,1));v=np.clip(v/(np.percentile(v,95)+1e-9),0,1);g.evaluate('x=>{window.VOL=x}',[round(float(x),2) for x in v])
    g.evaluate("window.habla=(t,d=0)=>{const V=window.VOL||[],q=t*30+d,i=Math.floor(q),f=q-i,a=V[i]||0,b=V[i+1]||0,v=a+(b-a)*f;return v<.12?0:Math.pow(v,.8)}")
    if D3:
        cu='window.MOV='+open(M+'/mov/mov.json').read()+';'+open(M+'/cuerpo.js').read() if 'Cuerpo(' in open(C+'/escena3d.js').read() else ''
        es=open(C+'/escena3d.js').read();pz=''.join(open(M+'/piezas/'+f).read() for f in sorted(os.listdir(M+'/piezas')) if f.endswith('.js')) if 'Motor4(' in es or '/*piezas*/' in es else ''
        g.add_script_tag(content=open(M+'/tres.js').read()+cu+pz+es)
        import re;md=sorted(set(re.findall(r"Modelo\(E,'(\w+)'",open(C+'/escena3d.js').read())))
        if md:g.add_script_tag(content=open(M+'/vendor/gltf.js').read()+open(M+'/modelos.js').read())
        g.evaluate('x=>{window._MD=x}',{n:base64.b64encode(open(f'{M}/modelos/{n}.glb','rb').read()).decode() for n in md})
        g.evaluate("async s=>{window.THREE=await import('data:text/javascript;base64,'+s);window.MODELOS={};if(Object.keys(_MD).length){window.GL=GLTF3(THREE);for(const n in _MD)MODELOS[n]=await new GL.GLTFLoader().parseAsync(Uint8Array.from(atob(_MD[n]),x=>x.charCodeAt(0)).buffer,'')}window.E3=Escena(THREE)}",base64.b64encode(open(M+'/vendor/three.module.min.js','rb').read()).decode())
    g.add_script_tag(content=open(M+'/base.js').read()+(open(M+'/kit2d.js').read() if json.load(open(C+'/guion.json')).get('kit') else '')+open(C+'/escenas.js').read()+open(M+'/cierre.js').read())
    if E:sys.exit('ERROR en escenas.js: '+E[0])
    g.evaluate('init()');return g
def tramo(a,b,o):
    with sync_playwright() as p:
        g=pagina(p);f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','20','-preset','medium',o],stdin=subprocess.PIPE)
        for n in range(a,b):f.stdin.write(base64.b64decode(g.evaluate('t=>shot(t)',n/30)))
        f.stdin.close();assert f.wait()==0
if len(sys.argv)>2 and sys.argv[2]=='cuadros':
    shutil.rmtree('/tmp/cuadros',ignore_errors=True);os.makedirs('/tmp/cuadros')
    with sync_playwright() as p:
        g=pagina(p)
        for i,t in enumerate(sys.argv[3:]):open(f'/tmp/cuadros/{i:02d}.jpg','wb').write(base64.b64decode(g.evaluate('t=>shot(+t)',t)))
    n=len(sys.argv)-3;subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','/tmp/cuadros/%02d.jpg','-vf',f'scale=360:-1,tile=4x{(n+3)//4}','-frames:v','1','/tmp/cuadros/hoja.jpg'],check=True);print('/tmp/cuadros/hoja.jpg')
elif len(sys.argv)>2 and sys.argv[2]=='tramo':tramo(int(sys.argv[3]),int(sys.argv[4]),sys.argv[5])
else:
    N=int(json.load(open(C+'/tiempos.json'))['total']*30);k=max(2,os.cpu_count() or 2);k=min(k,4);T='/tmp/tramos-'+os.path.basename(C);shutil.rmtree(T,ignore_errors=True);os.makedirs(T);L=[N*i//k for i in range(k+1)]
    P=[subprocess.Popen([sys.executable,__file__,C,'tramo',str(L[i]),str(L[i+1]),f'{T}/{i}.mp4']) for i in range(k)]
    if any([q.wait() for q in P]):sys.exit('falló un tramo')
    open(T+'/l.txt','w').write(''.join(f'file {i}.mp4\n' for i in range(k)))
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-i',T+'/l.txt','-c','copy',T+'/v.mp4'],check=True)
    # GitHub no acepta más de 100 MB
    TAM=['-c:v','copy'] if os.path.getsize(T+'/v.mp4')<88e6 else ['-c:v','libx264','-preset','veryfast','-b:v',f'{min(8000,int(78e6*8/(N/30)/1000))}k','-maxrate','12M','-bufsize','16M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709']
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',T+'/v.mp4','-i',C+'/mezcla.wav','-map','0:v','-map','1:a',*TAM,'-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',C+'/video.mp4'],check=True)
    print(C+'/video.mp4',os.path.getsize(C+'/video.mp4')//1000000,'MB')

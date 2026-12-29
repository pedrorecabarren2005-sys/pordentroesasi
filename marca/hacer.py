import json,base64,shutil
from playwright.sync_api import sync_playwright
R=lambda f:open(f).read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'),args=['--no-sandbox']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.set_content('<body></body>')
    g.evaluate('x=>{window.TL=x}',json.load(open('videos/002-presion-de-aceite/tiempos.json')))
    g.add_script_tag(content=R('motor/base.js')+R('videos/002-presion-de-aceite/escenas.js')+R('motor/cierre.js')+R('marca/marca.js'));g.evaluate('init()')
    s=lambda f,x:open(f,'wb').write(base64.b64decode(x))
    for n in ['maquinas','motores','electricidad','naturaleza','ciencia','preguntas']:s(f'marca/destacadas/{n}.png',g.evaluate('n=>destacada(n)',n))
    for n,t in [(1,'001-excavadora'),(2,'002-presion-de-aceite'),(3,'003-refrigerador'),(4,'004-aire-acondicionado-auto')]:s(f'marca/portadas/{t}.png',g.evaluate('n=>portada(n)',n))

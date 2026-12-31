"""12 -> 48 cuadros por segundo con RIFE (gratis, corre sin tarjeta de video). python3 suaviza.py /tmp/sc a b c
Baja https://github.com/nihui/rife-ncnn-vulkan (20221029) en /tmp/rife. El ancho y alto DEBEN ser multiplos de 32 o sale rayado."""
import sys,os,glob,subprocess,shutil,numpy as np
from PIL import Image
B=sys.argv[1];X=glob.glob('/tmp/rife/rife-ncnn*/')[0]
for k in sys.argv[2:]:
    L=sorted(glob.glob(f'{B}/{k}/[0-9]*.png'));t=f'/tmp/rife/t_{k}';shutil.rmtree(t,ignore_errors=True);os.makedirs(t);I=[]
    for i,f in enumerate(L):im=Image.open(f).convert('RGB').resize((672,1152),Image.LANCZOS);im.save(f'{t}/{i:04d}.png',compress_level=1);I.append(np.asarray(im.convert('L').resize((84,144)),dtype=np.float32))
    n=len(L)
    corte={i for i in range(n-1) if abs(I[i+1]-I[i]).mean()>26}
    for p in(2,4):
        o=f'/tmp/rife/t_{k}_{p}';shutil.rmtree(o,ignore_errors=True);os.makedirs(o);subprocess.run([X+'rife-ncnn-vulkan','-i',t,'-o',o,'-m',X+'rife-v2.3','-g','-1','-j','1:2:1','-f','%04d.png'],stderr=subprocess.DEVNULL,check=True);q=sorted(glob.glob(o+'/*.png'));assert len(q)==p*n if p==2 else len(q)==4*n,(len(q),n);shutil.rmtree(t);t=o
    d=f'{B}/s/{k}';shutil.rmtree(d,ignore_errors=True);os.makedirs(d);q=sorted(glob.glob(t+'/*.png'))
    for i in range(4*(n-1)+1):  # rife guarda un poco corrido: cuadro 4*i = original i
        b,r=divmod(i,4);shutil.copy(q[4*b] if b in corte else q[i],f'{d}/{i:05d}.png')
    shutil.rmtree(t);print(k,n,'cortes',sorted(corte),flush=True)

import glob,numpy as np
from PIL import Image
from scipy.ndimage import uniform_filter
for k in ['a','b','c','d','e','f','g','h2','i','j','k','l','m','n','o']:
    L=sorted(glob.glob(f'/tmp/sv/{k}/[0-9]*.png'))
    if len(L)<4:continue
    I=[np.asarray(Image.open(f).convert('L').resize((324,576)),dtype=np.float32) for f in L];out=[]
    for i in range(1,len(I)-1):
        a,b,c=I[i-1],I[i],I[i+1];d=np.minimum(abs(b-a),abs(b-c))*(abs(a-c)<8);d=uniform_filter(d,5);m=d>28
        if m.sum()>60:y,x=np.argwhere(m).mean(0);out.append((i,int(m.sum()),int(x*2),int(y*2)))
    print(k,len(L),out)

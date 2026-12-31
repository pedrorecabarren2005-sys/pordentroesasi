python3 - "$@" <<'P'
from PIL import Image
import glob,sys
L=sorted(glob.glob('/tmp/sc/h_*.png'));n=len(L);c=min(7,n);r=-(-n//c);w=290;h=516;o=Image.new('RGB',(w*c,h*r))
for i,f in enumerate(L):o.paste(Image.open(f).convert('RGB').resize((w,h)),(w*(i%c),h*(i//c)))
o.save('/tmp/sc/H.jpg',quality=88)
P

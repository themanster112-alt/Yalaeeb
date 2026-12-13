# Chroma-key the knight poses -> key/<name>.png (RGBA), and build idle_open from idle_closed + open mouth patch
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
def keyimg(p):
    a=np.asarray(Image.open(p).convert('RGB')).astype(np.float32)
    r,g,b=a[...,0],a[...,1],a[...,2]
    gm=g-np.maximum(r,b)                      # greenness
    al=np.clip(1-(gm-25)/70,0,1)              # 1 = keep
    # spill suppression on edges
    lim=np.maximum(r,b); g2=np.where(g>lim,lim+(g-lim)*0.25,g)
    out=np.dstack([r,g2,b,al*255]).astype(np.uint8)
    im=Image.fromarray(out,'RGBA')
    A=im.getchannel('A').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8)); im.putalpha(A)
    return im
names=['idle_closed','talk','point','laugh','shocked','think','sword','victory']
for n in names: keyimg(f'{n}.png').save(f'key/{n}.png')
c=keyimg('idle_closed.png'); o=keyimg('idle_open.png')
m=Image.new('L',c.size,0); ImageDraw.Draw(m).ellipse([488,330,642,418],fill=255); m=m.filter(ImageFilter.GaussianBlur(10))
io=c.copy(); io.paste(o,(0,0),m); io.save('key/idle_open.png')
print('ok',c.size)

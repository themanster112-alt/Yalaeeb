import sys
from rembg import remove, new_session
from PIL import Image
s=new_session("isnet-general-use")
for n in ["cheer","arms","idle","side"]:
    im=Image.open(f"src/{n}.jpg").convert("RGB")
    W,H=im.size
    box=(int(W*0.38),int(H*0.30),int(W*0.62),int(H*0.95))
    c=im.crop(box)
    o=remove(c,session=s)
    o=o.crop(o.getbbox()); o.save(f"{n}.png"); print(n,o.size)

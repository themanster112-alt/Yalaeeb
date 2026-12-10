import numpy as np, cv2
from PIL import Image, ImageDraw
def open_mouth(img,box,o):
    x0,y0,x1,y1=box; arr=np.array(img); bgr=cv2.cvtColor(arr[:,:,:3],cv2.COLOR_RGB2BGR)
    m=np.zeros(arr.shape[:2],np.uint8); hsv=cv2.cvtColor(bgr,cv2.COLOR_BGR2HSV)
    sub=(hsv[y0-2:y1+3,x0-2:x1+3,2]<120).astype(np.uint8)*255; m[y0-2:y1+3,x0-2:x1+3]=sub
    m=cv2.dilate(m,np.ones((3,3),np.uint8))
    bgr=cv2.inpaint(bgr,m,3,cv2.INPAINT_TELEA); arr[:,:,:3]=cv2.cvtColor(bgr,cv2.COLOR_BGR2RGB)
    img=Image.fromarray(arr); S=4
    ov=Image.new('RGBA',(img.width*S,img.height*S),(0,0,0,0)); d=ImageDraw.Draw(ov)
    cx=(x0+x1)/2*S; hw=(x1-x0)/2*S*(0.95-0.1*o); top=y0*S; bot=y1*S
    xs=np.linspace(-1,1,40); tc=top+(bot-top)*0.45; depth=(bot-top)*(0.55+0.9*o)
    up=[(cx+x*hw, top+S+(tc-top)*(1-x*x)) for x in xs]
    lo=[(cx+x*hw, top+S+(tc-top)*(1-x*x)+depth*(1-x*x)**0.7) for x in xs[::-1]]
    d.polygon(up+lo,fill=(40,12,12,255))
    tw=hw*0.55; tb=lo[20][1]; tg=Image.new('RGBA',ov.size,(0,0,0,0)); ImageDraw.Draw(tg).ellipse([cx-tw,tb-depth*0.45,cx+tw,tb+depth*0.15],fill=(210,70,80,255))
    mk=Image.new('L',ov.size,0); ImageDraw.Draw(mk).polygon(up+lo,fill=255); ov.paste(tg,(0,0),Image.composite(tg.getchannel('A'),Image.new('L',ov.size,0),mk))
    d=ImageDraw.Draw(ov); d.line(up+lo+[up[0]],fill=(15,15,15,255),width=int(1.8*S),joint='curve')
    ov=ov.resize(img.size,Image.LANCZOS); img.alpha_composite(ov); return img

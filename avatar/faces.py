import cv2, numpy as np, json
from PIL import Image, ImageDraw
from scipy import ndimage as nd
F=json.load(open('feat.json'))
def eyes(im,face,m):
    hsv=cv2.cvtColor(im[:,:,:3],cv2.COLOR_BGR2HSV)
    x0,y0,x1,y1=face; dark=hsv[:,:,2]<95
    band=np.zeros_like(dark); band[y0:m['y0']-12, x0+8:x1-8]=1
    l,k=nd.label(dark&band.astype(bool)); res=[]
    for i in range(1,k+1):
        yy,xx=np.where(l==i); w=np.ptp(xx)+1;h=np.ptp(yy)+1
        if 20<len(yy)<200 and h>=1.2*w and h<25 and xx.min()>x0+5: res.append((int(xx.min()),int(yy.min()),int(xx.max()),int(yy.max())))
    return res
def make(n):
    im=cv2.imread(n+'.png',cv2.IMREAD_UNCHANGED); f=F[n]
    m=max(f['comps'],key=lambda c:c['n'])
    # mask: dark pixels near mouth box
    v=cv2.cvtColor(im[:,:,:3],cv2.COLOR_BGR2HSV)[:,:,2]
    mm=np.zeros(v.shape,np.uint8); x0,x1,y0,y1=m['x0']-3,m['x1']+3,m['y0']-3,m['y1']+3
    sub=(v[y0:y1,x0:x1]<150).astype(np.uint8)*255; mm[y0:y1,x0:x1]=sub
    mm=cv2.dilate(mm,np.ones((5,5),np.uint8))
    base=im.copy(); base[:,:,:3]=cv2.inpaint(im[:,:,:3],mm,5,cv2.INPAINT_TELEA)
    E=eyes(im,f['face'],m)
    if n=='idle': E=[(146,99,154,110),(169,94,176,109)]
    if n=='cheer': E=[(214,81,221,97)]+[e for e in E if e[0]<200]
    print(n,'eyes',E)
    em=np.zeros(v.shape,np.uint8)
    for (a,b,c,d) in E: em[b-2:d+3,a-2:c+3]=255
    blinkbase=base.copy(); blinkbase[:,:,:3]=cv2.inpaint(base[:,:,:3],em,5,cv2.INPAINT_TELEA)
    def draw(src,openv,blink=False):
        S=4; pil=Image.fromarray(cv2.cvtColor(src,cv2.COLOR_BGRA2RGBA)); W,H=pil.size
        ov=Image.new('RGBA',(W*S,H*S),(0,0,0,0)); d=ImageDraw.Draw(ov)
        cx=(m['x0']+m['x1'])/2*S; hw=(m['x1']-m['x0'])/2*S; top=m['y0']*S; bot=m['y1']*S; th=3.2*S
        xs=np.linspace(-1,1,60)
        if openv==0:
            pts=[(cx+x*hw, top+(bot-top-th/2)*(1-x*x)**0.9*1.0 + th/2*0) for x in xs]
            d.line(pts,fill=(15,15,15,255),width=int(th),joint='curve')
            for p in (pts[0],pts[-1]): d.ellipse([p[0]-th/2,p[1]-th/2,p[0]+th/2,p[1]+th/2],fill=(15,15,15,255))
        else:
            hw2=hw*(0.95-0.1*openv); tc=top+(bot-top)*0.45
            depth=(bot-top)*(0.55+0.9*openv)
            up=[(cx+x*hw2, top+2*S+(tc-top)*(1-x*x)) for x in xs]
            lo=[(cx+x*hw2, top+2*S+(tc-top)*(1-x*x)+depth*(1-x*x)**0.7) for x in xs[::-1]]
            d.polygon(up+lo,fill=(40,12,12,255))
            # tongue
            tw=hw2*0.55; tb=lo[30][1]; d.ellipse([cx-tw,tb-depth*0.45,cx+tw,tb+depth*0.15],fill=(210,70,80,255))
            # re-mask tongue to mouth
            mask=Image.new('L',ov.size,0); ImageDraw.Draw(mask).polygon(up+lo,fill=255)
            t=Image.new('RGBA',ov.size,(0,0,0,0)); t.paste(ov,(0,0),mask); ov=t; d=ImageDraw.Draw(ov)
            d.line(up+lo+[up[0]],fill=(15,15,15,255),width=int(2.4*S),joint='curve')
        if blink:
            for (a,b,c,e) in E:
                yc=(b+e)/2*S+2*S; d.arc([a*S-3*S,yc-4*S,c*S+3*S,yc+4*S],0,180,fill=(15,15,15,255),width=int(2.6*S))
        ov=ov.resize((W,H),Image.LANCZOS); pil.alpha_composite(ov); return pil
    for k,o in enumerate([0,0.35,0.8]):
        draw(base,o).save(f'p/{n}_m{k}.png')
        if E: draw(blinkbase,o,True).save(f'p/{n}_m{k}_b.png')
import os; os.makedirs('p',exist_ok=True)
for n in ['idle','cheer','arms']: make(n)

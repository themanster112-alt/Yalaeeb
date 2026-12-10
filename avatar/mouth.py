# detect smile arc per keyed frame -> lib/e_mouth.json
import cv2, numpy as np, json, glob
from scipy import ndimage as nd
NM=__import__('sys').argv[1] if len(__import__('sys').argv)>1 else 'e'
res=[]
for f in sorted(glob.glob(f'lib/{NM}/*.png')):
    im=cv2.imread(f,cv2.IMREAD_UNCHANGED); hsv=cv2.cvtColor(im[:,:,:3],cv2.COLOR_BGR2HSV)
    skin=(hsv[:,:,0]>18)&(hsv[:,:,0]<40)&(hsv[:,:,1]>50)&(hsv[:,:,2]>110)&(im[:,:,3]>200)
    lab,k=nd.label(skin)
    if k==0: res.append(None); continue
    sz=nd.sum(skin,lab,range(1,k+1)); face=lab==(1+np.argmax(sz))
    if sz.max()<800: res.append(None); continue
    holes=nd.binary_fill_holes(face)&~face
    hl,hk=nd.label(holes); best=None
    ys,xs=np.where(face); fy0,fy1=ys.min(),ys.max()
    for j in range(1,hk+1):
        yy,xx=np.where(hl==j); w=np.ptp(xx)+1; h=np.ptp(yy)+1
        if len(yy)>25 and w>=1.6*h and yy.mean()>fy0+(fy1-fy0)*0.45:
            if best is None or len(yy)>best[0]: best=(len(yy),int(xx.min()),int(yy.min()),int(xx.max()),int(yy.max()))
    res.append(best[1:] if best else None)
json.dump(res,open(f'lib/{NM}_mouth.json','w'))
print(sum(r is not None for r in res),'/',len(res))

import cv2, numpy as np, json
from scipy import ndimage as nd
out={}
for n in ['idle','cheer','arms','side']:
    im=cv2.imread(n+'.png',cv2.IMREAD_UNCHANGED)
    bgr=im[:,:,:3]; hsv=cv2.cvtColor(bgr,cv2.COLOR_BGR2HSV)
    # face skin: sample center of top third
    H,W=im.shape[:2]
    skin=(hsv[:,:,0]>20)&(hsv[:,:,0]<45)&(hsv[:,:,1]>40)&(hsv[:,:,2]>120)
    lab,k=nd.label(skin); sizes=nd.sum(skin,lab,range(1,k+1)); f=lab==(1+np.argmax(sizes))
    filled=nd.binary_fill_holes(f)
    dark=filled&~f
    dl,dk=nd.label(dark)
    ys,xs=np.where(f); 
    comps=[]
    for i in range(1,dk+1):
        yy,xx=np.where(dl==i)
        if len(yy)<15: continue
        comps.append(dict(n=len(yy),x0=int(xx.min()),x1=int(xx.max()),y0=int(yy.min()),y1=int(yy.max())))
    out[n]=dict(face=[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())],comps=comps)
    print(n,out[n])
json.dump(out,open('feat.json','w'))

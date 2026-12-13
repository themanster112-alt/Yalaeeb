# Key Flow clips -> k/<name>/NNNN.png (RGBA, scaled); listen clip also gets k/listen_open/ with tracked open-mouth patch
import cv2,numpy as np,os,json
CL={'listen':'0cb23cdb','sword':'5c304ced','think':'42a7dc42','shock':'1cb7afe1','enter':'8e34cae3','cheer':'cbbf3cc2'}
SC=0.77
def key(bgr):
    a=bgr.astype(np.float32); b,g,r=a[...,0],a[...,1],a[...,2]
    gm=g-np.maximum(r,b); al=np.clip(1-(gm-25)/70,0,1)
    lim=np.maximum(r,b); g2=np.where(g>lim,lim+(g-lim)*0.25,g)
    al=cv2.GaussianBlur(cv2.erode((al*255).astype(np.uint8),np.ones((3,3),np.uint8)),(0,0),0.8)
    out=np.dstack([b,g2,r]).astype(np.uint8); return np.dstack([out,al])
def frames(f):
    cap=cv2.VideoCapture(f+'.mp4'); fr=[]
    while True:
        ok,x=cap.read()
        if not ok: break
        fr.append(x)
    return fr
def save(name,fr):
    os.makedirs(f'k/{name}',exist_ok=True)
    for k,x in enumerate(fr):
        y=cv2.resize(key(x),None,fx=SC,fy=SC,interpolation=cv2.INTER_AREA)
        cv2.imwrite(f'k/{name}/{k:04d}.png',y,[cv2.IMWRITE_PNG_COMPRESSION,1])
meta={}
for n,f in CL.items():
    fr=frames(f); save(n,fr); meta[n]=len(fr); print(n,len(fr),flush=True)
# open-mouth variant of the listen clip
S=0.83; OX,OY=276-440*S,282-260*S
op=cv2.resize(cv2.imread('/home/user/castle/hero/idle_open.png'),None,fx=S,fy=S)
x0,y0,x1,y1=[int(v) for v in (488*S+OX,330*S+OY,642*S+OX,418*S+OY)]; pw,ph=x1-x0,y1-y0
ix0,iy0=int(488*S),int(330*S); patch=op[iy0:iy0+ph,ix0:ix0+pw].astype(np.float32)
m=np.zeros((ph,pw),np.float32); cv2.ellipse(m,(pw//2,ph//2),(pw//2-6,ph//2-6),0,0,360,1,-1); m=cv2.GaussianBlur(m,(0,0),5)[...,None]
fr=frames(CL['listen']); tpl=fr[0][y0-20:y1+20,x0-20:x1+20]; outs=[]
for f in fr:
    win=f[y0-50:y1+50,x0-50:x1+50]; r=cv2.matchTemplate(win,tpl,cv2.TM_CCOEFF_NORMED); _,_,_,ml=cv2.minMaxLoc(r)
    X,Y=x0+ml[0]-30,y0+ml[1]-30; g=f.copy(); reg=g[Y:Y+ph,X:X+pw].astype(np.float32); g[Y:Y+ph,X:X+pw]=(reg*(1-m)+patch*m).astype(np.uint8); outs.append(g)
save('listen_open',outs); meta['listen_open']=len(outs)
json.dump(meta,open('k/meta.json','w')); print(meta)

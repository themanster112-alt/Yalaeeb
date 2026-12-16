import cv2, numpy as np, subprocess, json, os, sys
from scipy import ndimage as nd
NM=sys.argv[1] if len(sys.argv)>1 else 'e'; src=f'gs/{NM}.mp4'; W,H=[int(v) for v in subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',src]).decode().split(',')]
X0,Y0,CW,CH=(338,140,700,620) if NM=='e' else tuple(int(v) for v in sys.argv[2].split(','))
os.makedirs(f'lib/{NM}',exist_ok=True)
p=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf','fps=30','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
info=[]; i=0
while True:
    b=p.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3)[Y0:Y0+CH,X0:X0+CW].copy()
    hsv=cv2.cvtColor(f,cv2.COLOR_BGR2HSV)
    bg=(hsv[:,:,0]>42)&(hsv[:,:,0]<88)&(hsv[:,:,1]>110)&(hsv[:,:,2]>60)
    fg=~bg
    lab,k=nd.label(fg); 
    if k==0: info.append(None); i+=1; continue
    sz=nd.sum(fg,lab,range(1,k+1)); big=1+np.argmax(sz)
    keep=np.isin(lab,[j+1 for j in range(k) if sz[j]>150])
    # keep only comps near the main body
    main=lab==big; near=cv2.dilate(main.astype(np.uint8),np.ones((25,25),np.uint8)).astype(bool)
    keep=keep&np.isin(lab,np.unique(lab[near&keep]))
    # fill small holes (flag)
    holes=nd.binary_fill_holes(keep)&~keep
    hl,hk=nd.label(holes); hs=nd.sum(holes,hl,range(1,hk+1))
    for j in range(hk):
        if hs[j]<4000:
            h=hl==j+1; ring=cv2.dilate(h.astype(np.uint8),np.ones((5,5),np.uint8)).astype(bool)&~h
            wh=(hsv[:,:,1]<50)&(hsv[:,:,2]>150)
            sk=(hsv[:,:,0]>18)&(hsv[:,:,0]<40)&(hsv[:,:,1]>60)&(hsv[:,:,2]>100)
            if hs[j]<700 and (wh[ring].mean()>0.3 or hs[j]<260) and sk[ring].mean()<0.08 and wh[ring].mean()>0.08: keep[h]=True
            elif hs[j]>=700 and wh[ring].mean()>0.55 and sk[ring].mean()<0.05: keep[h]=True   # green stripe of the Jordan flag on the shirt
    a=keep.astype(np.uint8)*255
    a=cv2.GaussianBlur(a,(3,3),0)
    edge=cv2.dilate(a,np.ones((5,5),np.uint8))>0; edge&=~(cv2.erode(keep.astype(np.uint8),np.ones((5,5),np.uint8))>0)
    fb=f.astype(np.int16); g=fb[:,:,1]; m=np.maximum(fb[:,:,0],fb[:,:,2]); fb[:,:,1]=np.where(edge,np.minimum(g,m),g)
    out=np.dstack([fb.clip(0,255).astype(np.uint8),a])
    cv2.imwrite(f'lib/{NM}/{i:04d}.png',out)
    ys,xs=np.where(keep); info.append([int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())])
    i+=1
json.dump(info,open(f'lib/{NM}_bbox.json','w')); print(i)

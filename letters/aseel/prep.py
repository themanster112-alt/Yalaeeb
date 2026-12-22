# key white bg (border-connected), track face, export RGBA frames + mouth positions
import cv2,numpy as np,json,os,subprocess
from scipy import ndimage
D='/home/user/letters/aseel'
ref=cv2.imread(f'{D}/aseel_start.png');g0=cv2.cvtColor(ref,cv2.COLOR_BGR2GRAY)
TB=(250,300,530,410)  # template box eyes+nose
tpl=g0[TB[1]:TB[3],TB[0]:TB[2]]
M0=(396,435)
out={}
for clip in ['ants','wave','explain']:
    os.makedirs(f'{D}/k/{clip}',exist_ok=True)
    cap=cv2.VideoCapture(f'{D}/src/{clip}.mp4');fr=[]
    while True:
        ok,f=cap.read()
        if not ok:break
        fr.append(f)
    mouths=[];skins=[]
    for i,f in enumerate(fr):
        g=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)
        x0,y0=TB[0]-80,TB[1]-80;win=g[y0:TB[3]+80,x0:TB[2]+80]
        r=cv2.matchTemplate(win,tpl,cv2.TM_CCOEFF_NORMED);_,mv,_,ml=cv2.minMaxLoc(r)
        dx,dy=ml[0]+x0-TB[0],ml[1]+y0-TB[1]
        mx,my=M0[0]+dx,M0[1]+dy;mouths.append([int(mx),int(my),round(mv,2)])
        s=f[my-28:my-20,mx-10:mx+10].reshape(-1,3).mean(0);skins.append('#%02x%02x%02x'%(int(s[2]),int(s[1]),int(s[0])))
        w=f.min(2).astype(np.float32)
        near=w>232;lab,n=ndimage.label(near)
        border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
        bg=np.isin(lab,list(border))
        band=ndimage.binary_dilation(bg,iterations=3)&~bg
        a=np.ones(w.shape,np.float32);a[bg]=0
        a[band]=np.clip((255-w[band])/45,0,1)
        rgba=np.dstack([f,(a*255).astype(np.uint8)])
        cv2.imwrite(f'{D}/k/{clip}/{i:04d}.png',rgba)
    out[clip]={'n':len(fr),'mouth':mouths,'skin':skins}
    print(clip,len(fr),'match min',min(m[2] for m in mouths))
json.dump(out,open(f'{D}/k/track.json','w'))

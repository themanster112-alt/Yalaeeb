# Upscale the gamer clip frames used in episodes -> /home/user/avatar/lib_hd/<set>/<NNNN>.webp at 3x, cropped to bbox
import json,os,sys,time
from PIL import Image
sys.path.insert(0,'/home/user/avatar/esr'); from esr import up
CL={'idle':('g',0,72),'idle2':('g',132,196),'look':('g',196,252),'think':('g',330,400),'facepalm':('g',400,446),'talk':('g',446,500),'point':('g',588,700),'hype':('g',786,850),'laugh':('g',856,930),'shock':('h',225,300),'cheer':('h',794,856),'point2':('h',1340,1400),'wave':('h',1920,2020)}
S=3; OUT='/home/user/avatar/lib_hd'; idx_f=f'{OUT}/index.json'
os.makedirs(OUT,exist_ok=True)
idx=json.load(open(idx_f)) if os.path.exists(idx_f) else {}
jobs=[(s,i) for s,a,b in CL.values() for i in range(a,b)]
t0=time.time();n=0
for s,i in jobs:
    k=f'{s}/{i:04d}'
    if k in idx: continue
    im=Image.open(f'/home/user/avatar/lib/{s}/{i:04d}.png').convert('RGBA')
    bb=im.getbbox(); bb=(max(0,bb[0]-4),max(0,bb[1]-4),min(im.width,bb[2]+4),min(im.height,bb[3]+4))
    o=up(im.crop(bb)); o=o.resize((round((bb[2]-bb[0])*S),round((bb[3]-bb[1])*S)),Image.LANCZOS)
    os.makedirs(f'{OUT}/{s}',exist_ok=True); o.save(f'{OUT}/{k}.webp',lossless=True)
    idx[k]=[bb[0]*S,bb[1]*S]; n+=1
    if n%10==0:
        json.dump(idx,open(idx_f,'w')); print(f'{len(idx)}/{len(jobs)} {(time.time()-t0)/n:.1f}s/frame',flush=True)
json.dump(idx,open(idx_f,'w')); print('DONE',len(idx),flush=True)

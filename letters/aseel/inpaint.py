# make mouthless frames: inpaint the original mouth so a drawn mouth sits on clean skin
import cv2,numpy as np,json,os
D='/home/user/letters/aseel';tr=json.load(open(f'{D}/k/track.json'))
for clip in ['ants','wave','explain']:
    os.makedirs(f'{D}/k/{clip}_nm',exist_ok=True)
    for i in range(tr[clip]['n']):
        im=cv2.imread(f'{D}/k/{clip}/{i:04d}.png',cv2.IMREAD_UNCHANGED);mx,my,_=tr[clip]['mouth'][i]
        m=np.zeros(im.shape[:2],np.uint8)
        x0,x1,y0,y1=mx-66,mx+66,my-26,my+60;box=im[y0:y1,x0:x1,:3].astype(np.int32)
        ring=np.concatenate([box[:4].reshape(-1,3),box[-4:].reshape(-1,3),box[:,:4].reshape(-1,3),box[:,-4:].reshape(-1,3)])
        sk=np.median(ring,0);d=np.abs(box-sk).sum(2)
        bm=((d>40)*255).astype(np.uint8);bm=cv2.dilate(bm,np.ones((3,3),np.uint8),iterations=7)
        m[y0:y1,x0:x1]=bm
        rgb=cv2.inpaint(np.ascontiguousarray(im[:,:,:3]),m,9,cv2.INPAINT_TELEA)
        rgb=cv2.GaussianBlur(rgb,(0,0),2.0)*(m[...,None]/255.0)+rgb*(1-m[...,None]/255.0)
        im[:,:,:3]=rgb.astype(np.uint8);cv2.imwrite(f'{D}/k/{clip}_nm/{i:04d}.png',im)
    print(clip,'ok',flush=True)

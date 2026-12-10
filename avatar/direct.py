import numpy as np, json, wave, math, subprocess, cv2
from PIL import Image, ImageDraw, ImageFilter
FPS=30; DUR=18.0; N=int(DUR*FPS); T0=292.5
BB=json.load(open('lib/e_bbox.json')); MO=json.load(open('lib/e_mouth.json'))
CL={'idle':(135,200),'idle2':(500,540),'think':(72,126),'wave':(204,240),'point':(264,312),
    'cheer':(336,396),'hype':(549,618),'dance':(660,940)}
# timeline: (start,end,clip)
TL=[(0,1.9,'think'),(1.9,3.9,'cheer'),(3.9,7.2,'idle'),(7.2,8.8,'point'),(8.8,9.2,'idle'),
    (9.2,11.5,'hype'),(11.5,13.3,'think'),(13.3,13.95,'idle2'),(13.95,15.95,'cheer'),(15.95,18.1,'dance')]
ZOOMS=[(3.5,5.7),(14.2,15.85)]
# voice envelope
w=wave.open('demo/voice.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.0; sr=w.getframerate(); hop=sr//FPS
db=np.array([20*np.log10(np.sqrt(np.mean(a[i*hop:(i+1)*hop]**2))+1e-9) for i in range(N)])
lvl=np.where(db>-22,2,np.where(db>-32,1,0))*(db>-38)
for i in range(1,N-1):
    if lvl[i-1]==lvl[i+1]!=lvl[i]: lvl[i]=lvl[i-1]
# clip anchors (median feet/center)
def anchor(c):
    s,e=CL[c]; b=np.array([BB[i] for i in range(s,e) if BB[i]])
    return np.median((b[:,0]+b[:,2])/2), np.median(b[:,3])
ANC={c:anchor(c) for c in CL}
def src_frame(t):
    for s,e,c in TL:
        if s<=t<e:
            a,b=CL[c]; L=b-a; k=int((t-s)*FPS)
            if c.startswith('idle') or c=='dance':  # ping-pong loop
                k=k%(2*L-2); k=k if k<L else 2*L-2-k
            else: k=min(k,L-1)
            return a+k,c
    return CL['idle'][0],'idle'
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
def outline(sp):
    A=sp.getchannel('A'); pad=12
    big=Image.new('RGBA',(sp.width+2*pad,sp.height+2*pad),(0,0,0,0)); Ab=Image.new('L',big.size,0); Ab.paste(A,(pad,pad))
    st=Ab.filter(ImageFilter.MaxFilter(7)); sh=st.filter(ImageFilter.GaussianBlur(6))
    big.paste(Image.new('RGBA',big.size,(0,0,0,140)),(4,6),sh); big.paste(Image.new('RGBA',big.size,(255,255,255,255)),(0,0),st)
    big.alpha_composite(sp,(pad,pad)); return big,pad
def ease(x): x=min(max(x,0),1); return x*x*(3-2*x)
def zoomk(t):
    for a,b in ZOOMS:
        if a-0.35<=t<=b+0.35: return ease((t-(a-0.35))/0.35) if t<a else (ease(((b+0.35)-t)/0.35) if t>b else 1)
    return 0
ff=subprocess.Popen(['ffmpeg','-y','-v','error','-ss',str(T0),'-t',str(DUR),'-i','/home/user/iraq/ya_laeeb_iraq_full.mp4',
  '-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r',str(FPS),'-i','-',
  '-filter_complex','[0:v]fps=30[v];[v][1:v]overlay=0:0:format=auto[o]','-map','[o]','-map','0:a',
  '-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','avatar_demo2_iraq.mp4'],stdin=subprocess.PIPE)
for i in range(N):
    t=i/FPS; si,c=src_frame(t)
    sp=Image.open(f'lib/e/{si:04d}.png').convert('RGBA')
    if lvl[i]>0 and MO[si]: sp=open_mouth(sp,MO[si],[0,0.35,0.8][lvl[i]])
    ax,ay=ANC[c]; z=zoomk(t)
    sc=1.05+z*1.0
    spr=sp.resize((round(sp.width*sc),round(sp.height*sc)),Image.LANCZOS)
    spr,pad=outline(spr)
    # anchor target: corner feet (215,1072) -> zoom feet (470,1080+300)
    fx=215+(350-215)*z; fy=1072+(300)*z
    bob=(3*math.sin(t*2.2))*(1-z)
    px=int(fx-ax*sc-pad); py=int(fy-ay*sc-pad+bob)
    fr=Image.new('RGBA',(1920,1080),(0,0,0,int(95*z)))
    fr.alpha_composite(spr,(0,0) if False else (0,0)) if False else None
    tmp=Image.new('RGBA',(1920,1080),(0,0,0,0)); 
    x0,y0=max(px,0),max(py,0); cx0,cy0=x0-px,y0-py
    crop=spr.crop((cx0,cy0,min(spr.width,1920-px),min(spr.height,1080-py)))
    fr.alpha_composite(crop,(x0,y0))
    ff.stdin.write(fr.tobytes())
ff.stdin.close(); ff.wait(); print('done')

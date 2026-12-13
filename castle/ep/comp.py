# Castle Heroes episode compositor: gamer (left) | game (center) | knight (right); full-screen gamer intro.
# usage: python comp.py <chunk> <nchunks>  -> cam/<chunk>.mkv     |  python comp.py test <t>... -> test_<t>.png
import json,subprocess,sys,os,math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0,'/home/user/avatar'); from direct_lib import open_mouth
A='/home/user/avatar'; ROOM=f'{A}/room_castle'; HERO='/home/user/castle/hero/key'; FPS=30; W,H=1920,1080
P=json.load(open('plan.json')); T=P['TOTAL']; N=int(T*FPS); SPLIT=P['SPLIT']; GAME0=P['GAME0']
LN=P['lines']; placed=P['placed']
def ease(x): x=min(max(x,0),1); return x*x*(3-2*x)
# ---------- mouth levels per speaker
sr=16000
def levels(spk):
    v=np.zeros(int(T*sr)+sr)
    for i,st,d in placed:
        if LN[i]['spk']!=spk: continue
        x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'vo/{i}.wav','-ac','1','-ar',str(sr),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768*1.6
        k=int(st*sr); v[k:k+len(x)]+=x[:len(v)-k]
    hop=sr//FPS; db=np.array([20*np.log10(np.sqrt(np.mean(v[i*hop:(i+1)*hop]**2))+1e-9) for i in range(N)])
    l=(np.where(db>-22,2,np.where(db>-32,1,0))*(db>-38)).astype(int)
    for i in range(1,N-1):
        if l[i-1]==l[i+1]!=l[i]: l[i]=l[i-1]
    return l
LG=levels('G'); LK=levels('K')
def speaking(spk,t): return any(LN[i]['spk']==spk and st-0.1<=t<=st+d+0.1 for i,st,d in placed)
# ---------- gamer (HD sprites when available)
CL={'idle':('g',0,72),'idle2':('g',132,196),'look':('g',196,252),'think':('g',330,400),'facepalm':('g',400,446),'talk':('g',446,500),'point':('g',588,700),'hype':('g',786,850),'laugh':('g',856,930),'shock':('h',225,300),'cheer':('h',794,856),'point2':('h',1340,1400),'wave':('h',1920,2020)}
LS={'g':1.0,'h':1.3}; SC=1.35; R=2   # room rendered at 2x
HDI=json.load(open(f'{A}/lib_hd/index.json')) if os.path.exists(f'{A}/lib_hd/index.json') else {}
SH={n:json.load(open(f'{A}/lib/{n}_shirt.json')) for n in 'gh'}; MO={n:json.load(open(f'{A}/lib/{n}_mouth.json')) for n in 'gh'}
def anchor(c):
    n,s,e=CL[c]; b=np.array([SH[n][i][:2] for i in range(s,e) if SH[n][i]]); return np.median(b[:,0]),np.median(b[:,1])
ANC={c:anchor(c) for c in CL}
def pingpong(c,i):
    _,a,b=CL[c]; L=b-a; k=i%(2*L-2); return a+(k if k<L else 2*L-2-k)
ACT=[]
for i,st,d in placed:
    if LN[i]['spk']=='G' and LN[i]['pose'] in CL: ACT.append((st,LN[i]['pose']))
busy=[(st-1.0,st+d+1.0) for i,st,d in placed if LN[i]['spk']=='G']+[(s-0.5,s+3.5) for s,c in ACT]
t=3.0
while t<T-3:
    if not any(a<=t+2.2 and t<=b for a,b in busy): ACT.append((t,'look')); busy.append((t-0.5,t+3.5)); t+=11.0
    else: t+=1.0
ACT.sort()
FADE=8
def mix(l1,l2,w):
    a=np.asarray(l1,np.float32); b=np.asarray(l2,np.float32)
    a1=a[...,3:]/255*(1-w); a2=b[...,3:]/255*w; s=a1+a2
    rgb=(a[...,:3]*a1+b[...,:3]*a2)/np.maximum(s,1e-6)
    al=np.maximum(a[...,3:]*(1-w),b[...,3:]*w)/max(w,1-w)
    return Image.fromarray(np.concatenate([rgb,np.minimum(al,255)],-1).astype(np.uint8),'RGBA')
def idle_mix(i):
    p=i%(FPS*12); a,b=('idle','idle2') if p<FPS*6 else ('idle2','idle'); q=p%(FPS*6)
    w=ease((q-(FPS*6-18))/18) if q>FPS*6-18 else 0
    return a,b,w
def actions(i):
    t=i/FPS; out=[]
    for st,c in ACT:
        _,a,b=CL[c]; L=b-a
        if st<=t<st+L/FPS:
            k=int((t-st)*FPS); w=ease(min(1,(k+1)/FADE,(L-k)/FADE)); out.append((a+k,c,w,t-st))
    return out
CACHE={}
def sprite(si,c,i,pop=1):
    n=CL[c][0]; lv=LG[i] if MO[n][si] else 0; key=(n,si,lv,round(pop,3))
    sc=SC*pop*LS[n]*R
    if key not in CACHE:
        k=f'{n}/{si:04d}'
        if k in HDI:
            sp=Image.open(f'{A}/lib_hd/{k}.webp').convert('RGBA'); ox,oy=HDI[k]; S=3
        else:
            sp=Image.open(f'{A}/lib/{n}/{si:04d}.png').convert('RGBA'); ox,oy=0,0; S=1
        if lv>0:
            x0,y0,x1,y1=MO[n][si]; bx=[round(x0*S-ox),round(y0*S-oy),round(x1*S-ox),round(y1*S-oy)]
            pad=int(14*S); wx0,wy0=max(0,bx[0]-pad),max(0,bx[1]-pad); wx1,wy1=min(sp.width,bx[2]+pad),min(sp.height,bx[3]+pad)
            patch=open_mouth(sp.crop((wx0,wy0,wx1,wy1)),[bx[0]-wx0,bx[1]-wy0,bx[2]-wx0,bx[3]-wy0],[0,0.35,0.8][lv]); sp.paste(patch,(wx0,wy0))
        f=sc/S; sp=sp.resize((max(1,round(sp.width*f)),max(1,round(sp.height*f))),Image.LANCZOS)
        if len(CACHE)>500: CACHE.clear()
        CACHE[key]=(sp,ox*f,oy*f)
    sp,dx,dy=CACHE[key]; ax,ay=ANC[c]
    return sp,int(R*540-ax*sc+dx),int(R*440-ay*sc+dy)
back=Image.open(f'{ROOM}/back.png').convert('RGBA'); front=Image.open(f'{ROOM}/front.png').convert('RGBA')
def layer(si,c,i,pop,sway,bob):
    s,x,y=sprite(si,c,i,pop); l=Image.new('RGBA',back.size,(0,0,0,0)); l.paste(s,(x+sway,y+bob),s); return l
def room(i):
    t=i/FPS; fr=back.copy(); bob=round(R*2*math.sin(t*2.2)); sway=round(R*1.5*math.sin(t*0.9))
    a,b,w=idle_mix(i); lay=layer(pingpong(a,i),a,i,1,sway,bob)
    if w>0: lay=mix(lay,layer(pingpong(b,i),b,i,1,sway,bob),w)
    for si,c,w2,el in actions(i):
        pop=1+0.06*math.exp(-el*5)*math.sin(min(el*12,math.pi)) if c in('hype','laugh','cheer') else 1
        l2=layer(si,c,i,pop,sway,bob); lay=mix(lay,l2,w2) if w2<1 else l2
    fr.alpha_composite(lay); fr.alpha_composite(front); return fr
# ---------- knight (Google Flow clips, keyed; talking = listen clip + tracked open mouth)
KD='/home/user/castle/flow/k'; KM=json.load(open(f'{KD}/meta.json')); KFPS=24
HEADS=json.load(open(f'{KD}/heads.json')); HS=1.10; HX=277.0; HY=251.0
SWORD={'D01','C08','C22','Q11b','Q22b'}; CHEER={'Q22cL','E01L','Q11aL','Q14rL','Q27rL'}; SHOCK=set()
SEG=[]   # (t0,t1,clip)
for i,st,d in placed:
    if LN[i]['spk']!='K': continue
    c='sword' if i in SWORD else 'cheer' if i in CHEER else 'shock' if i in SHOCK else None
    if c=='cheer': SEG.append([st-0.15,min(st+d+0.5,st-0.15+KM[c]/KFPS),c])   # only on laugh lines -> laugh is heard
    elif c: SEG.append([st-0.15,min(st+d+0.6,st-0.15+KM[c]/KFPS),c])   # sword clip moves its mouth -> play it while he speaks
pl={i:(st,d) for i,st,d in placed}
SEG.append([pl['Q08a'][0],pl['Q08c'][0]+0.05,'shock'])   # shocked while the gamer steals, then talks
SEG.append([pl['Q28s'][0]+pl['Q28s'][1]-0.1,pl['Q28s'][0]+pl['Q28s'][1]+2.6,'shock'])   # says it, then shocked pose
SEG.append([pl['Q22'][0]+pl['Q22'][1]+0.1,pl['Q22b'][0]-0.1,'think'])
ENT0=SPLIT+0.5; SEG.append([ENT0,ENT0+5.2,'enter'])
SEG.sort()
FCACHE={}
def kframe(c,k):
    k=max(0,min(KM[c]-1,k)); key=(c,k)
    if key not in FCACHE:
        if len(FCACHE)>400: FCACHE.clear()
        im=Image.open(f'{KD}/{c}/{k:04d}.png').convert('RGBA'); h=HEADS.get(c)
        if h:   # same head size + position in every clip (silent vs talking no longer jumps)
            f=min(HS/h['s'],1.25 if c=='sword' else 9); A=1/f
            im=im.transform(im.size,Image.AFFINE,(A,0,h['cx']-A*HX,0,A,h['cy']-A*HY),Image.BICUBIC)
        FCACHE[key]=im
    return FCACHE[key]
KTALK=[(st-0.1,st+d+0.1,n) for n,(i,st,d) in enumerate([p for p in placed if LN[p[0]]['spk']=='K'])]
def pp(c,x):
    L=KM[c]; k=int(x*KFPS)%(2*L-2); return k if k<L else 2*L-2-k
def listen_frame(t,lv):
    lf=kframe('listen',pp('listen',t))
    for a,b,n in KTALK:
        if a-0.25<=t<=b+0.25:
            tf=kframe('talk',pp('talk',t-a+n*2.3))
            w=ease(min((t-(a-0.25))/0.25,((b+0.25)-t)/0.25,1))
            return tf if w>=1 else mix(lf,tf,w)
    return lf
GW=600; PW,PH=(1920-GW-80)//2,1040
TH=Image.open('/home/user/castle/hero/throne_bg.png').convert('RGB'); s=PH/TH.height; TH=TH.resize((round(TH.width*s),PH),Image.LANCZOS)
TH=TH.crop(((TH.width-PW)//2,0,(TH.width-PW)//2+PW,PH)); TH=Image.blend(TH,Image.new('RGB',TH.size,(20,12,6)),0.15).convert('RGBA')
def knight_panel(i):
    t=i/FPS; lv=LK[i]; pn=TH.copy()
    seg=None
    for t0,t1,c in SEG:
        if t0<=t<t1: seg=(t0,t1,c); break
    entering = t<ENT0+5.2
    base=None if (entering and (seg is None or seg[2]!='enter')) else listen_frame(t,lv)
    if seg and seg[2] in ('shock','think') and any(a<=t<=b for a,b,_ in KTALK): seg=None   # those clips keep the mouth still: talk clip while he speaks
    if seg:
        t0,t1,c=seg; fr=kframe(c,int((t-t0)*KFPS)+(21 if c=='cheer' else 0))   # cheer clip: open-mouth laugh starts ~0.9 s in
        w=1.0 if c=='enter' and t<t1-0.4 else ease(min((t-t0)/0.25,(t1-t)/0.4,1))
        if base is None: im=fr
        elif w>=1: im=fr
        else: im=mix(base,fr,w)
    else: im=base
    if im is not None:
        x=(PW-im.width)//2+30; y=PH-im.height+8; pn.alpha_composite(im,(x,y))
    return pn
# ---------- layout
BGF=Image.open('/home/user/castle/hero/throne_bg.png').convert('RGB'); s=W/BGF.width; BGF=BGF.resize((W,round(BGF.height*s)),Image.LANCZOS).crop((0,300,W,300+H))
BGF=Image.blend(BGF.filter(ImageFilter.GaussianBlur(30)),Image.new('RGB',(W,H),(10,8,24)),0.7).convert('RGBA')
GX=(W-GW)//2; LB=(20,20,PW,PH); RB=(W-20-PW,20,PW,PH)
GC=(331,60,748,760)   # gamer portrait crop in 1080-room coords
FC=(0,40,1080,647)    # full-screen crop
PL={n:Image.open(f'ov/plate_{n}.png').convert('RGBA') for n in 'gk'}
def rr_mask(w,h,r):
    m=Image.new('L',(w,h),0); ImageDraw.Draw(m).rounded_rectangle([0,0,w-1,h-1],r,fill=255); return m
def frame_box(out,box,img,r,glow):
    x,y,w,h=[int(v) for v in box]; pad=6
    col=(255,210,63,255) if glow else (150,120,60,255)
    if glow:
        g=Image.new('RGBA',(w+80,h+80),(0,0,0,0)); ImageDraw.Draw(g).rounded_rectangle([40-pad,40-pad,40+w+pad,40+h+pad],r+pad,fill=(255,200,60,150)); g=g.filter(ImageFilter.GaussianBlur(16)); out.alpha_composite(g,(x-40,y-40))
    ImageDraw.Draw(out).rounded_rectangle([x-pad,y-pad,x+w+pad,y+h+pad],r+pad,fill=col)
    out.paste(img.resize((w,h),Image.LANCZOS) if img.size!=(w,h) else img,(x,y),rr_mask(w,h,r))
def lerp(a,b,k): return [u+(v-u)*k for u,v in zip(a,b)]
def frame(i,gf):
    t=i/FPS; k=ease((t-SPLIT)/0.8) if t>=SPLIT else 0
    if k==0:   # full-screen gamer
        rm=room(i).crop(tuple(int(v*R) for v in FC)).resize((W,H),Image.LANCZOS); return rm
    out=BGF.copy()
    # game column
    if gf is not None:
        g=gf.copy(); 
        if k<1: g.putalpha(int(255*k))
        frame_box(out,(GX,0,GW,1080),g,0,False) if k>=1 else out.alpha_composite(g,(GX,0))
    # knight slides in
    kx=lerp([W+40],[RB[0]],ease((t-SPLIT-0.3)/0.9))[0]
    if kx<W: frame_box(out,(kx,RB[1],PW,PH),knight_panel(i),28,speaking('K',t))
    # gamer shrinks from full screen to the left panel
    crop=lerp(FC,GC,k); box=lerp((0,0,W,H),LB,k)
    rm=room(i).crop(tuple(int(v*R) for v in crop)); frame_box(out,box,rm,int(28*k),k>=1 and speaking('G',t))
    if k>=1:
        p=PL['g']; out.alpha_composite(p,(LB[0]+(PW-p.width)//2,LB[1]+16))
        p=PL['k']; out.alpha_composite(p,(int(kx)+(PW-p.width)//2,RB[1]+16))
    return out.convert('RGB')
def game_reader(i0):
    g0=int(SPLIT*FPS); skip=max(0,i0-g0)
    p=subprocess.Popen(['ffmpeg','-v','error','-i',os.environ.get('GAME','game.mkv'),'-vf',f'select=gte(n\\,{skip})','-vsync','0','-f','rawvideo','-pix_fmt','rgba','-'],stdout=subprocess.PIPE)
    sz=GW*1080*4
    def get(i):
        if i<g0: return None
        b=p.stdout.read(sz)
        if len(b)<sz: return get.last
        get.last=Image.frombytes('RGBA',(GW,1080),b); return get.last
    get.last=None; return get
if __name__=='__main__':
    if sys.argv[1]=='test':
        for tt in sys.argv[2:]:
            i=int(float(tt)*FPS); rd=game_reader(i); frame(i,rd(i)).convert('RGB').save(f'test_{tt}.png')
        sys.exit()
    os.makedirs('cam',exist_ok=True)
    if sys.argv[1]=='range': i0,i1=int(float(sys.argv[2])*FPS),int(float(sys.argv[3])*FPS); K=sys.argv[4]
    else:
        K,KN=int(sys.argv[1]),int(sys.argv[2]); i0=N*K//KN; i1=N*(K+1)//KN
    rd=game_reader(i0)
    ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',(f'cam/{K:02d}.mkv' if isinstance(K,int) else f'cam/{K}.mkv')],stdin=subprocess.PIPE)
    for i in range(i0,i1):
        ff.stdin.write(frame(i,rd(i)).convert('RGB').tobytes())
        if (i-i0)%300==0: print(K,i-i0,'/',i1-i0,flush=True)
    ff.stdin.close(); ff.wait(); print('chunk done',K)

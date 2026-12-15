# Gamer-cam layer for the long video (1920x1080), rendered in chunks.
# usage: python cam.py <chunk> <nchunks>   -> cam/<chunk>.mkv (pass1 + cam overlay, video only)
import json,subprocess,sys,os,math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0,'/home/user/avatar'); from direct_lib import open_mouth
from segs import *
A='/home/user/avatar'; ROOM=f'{A}/room_ma'; FPS=30
T=round(total(),3); N=int(T*FPS); GE=game_end()
placed=json.load(open('placed.json'))
# ---- mouth level from voice envelope
sr=16000; voice=np.zeros(int(T*sr)+sr)
for i,st,d in placed:
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'vo/{i}.wav','-ac','1','-ar',str(sr),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768*1.6
    k=int(st*sr); voice[k:k+len(x)]+=x[:len(voice)-k]
hop=sr//FPS; db=np.array([20*np.log10(np.sqrt(np.mean(voice[i*hop:(i+1)*hop]**2))+1e-9) for i in range(N)])
lvl=(np.where(db>-22,2,np.where(db>-32,1,0))*(db>-38)).astype(int)
for i in range(1,N-1):
    if lvl[i-1]==lvl[i+1]!=lvl[i]: lvl[i]=lvl[i-1]
# ---- clips
CL={'idle':('g',0,72),'idle2':('g',132,196),'look':('g',196,252),'think':('g',330,400),'facepalm':('g',400,446),'talk':('g',446,500),'point':('g',588,700),'hype':('g',786,850),'laugh':('g',856,930),'shock':('h',225,300),'cheer':('h',794,856),'point2':('h',1340,1400),'wave':('h',1920,2020),
    'ftalk':('ftalk',0,240),'fthink':('fthink',0,151),'fshock':('fshock',80,240),'fsad':('fsad',45,240),'fwin':('fwin',0,240),'fbye':('fbye',0,240)}
LS={'g':1.0,'h':1.3}  # flow libs are filled in below from FLS
FLS=json.load(open('/home/user/avatar/lib/flow_scale.json')); LS.update(FLS)
FINDIDS=set()
for ln in open('lines.tsv',encoding='utf8'):
    i,t,_=ln.rstrip('\n').split('\t')
    try:
        if float(t) in FINDS: FINDIDS.add(i)
    except ValueError: pass
ACTMAP=dict(H='hype',B01='wave',B02='ftalk',A01='ftalk',A02='ftalk',A03='ftalk',A04='hype',A08='point2',A11='ftalk',A12='ftalk',A13='ftalk',
 A16='fthink',A17='ftalk',A18='point2',A19='fwin',A20='ftalk',C01='point2',C04='ftalk',C06='ftalk',C09='point2',C11='fthink',C12='ftalk',C13='hype',
 C13b='cheer',C15='ftalk',C16='fthink',C17='fthink',C18='fsad',C19='ftalk',C20='ftalk',C21='ftalk',C22='hype',C24='fthink',C25='fthink',
 C26='ftalk',C26b='cheer',C27='ftalk',C28='fwin',C29='ftalk',P01='ftalk',P02='hype',P03='fsad',P04='fsad',P05='facepalm',P06='ftalk',P07='fwin',
 P08='ftalk',P09='fsad',P10='fthink',P11='cheer',P12='ftalk',E01='ftalk',E02='ftalk',E03='fbye')
_rot=['hype','point2','cheer']
for n,i in enumerate(sorted(FINDIDS,key=lambda x:[p[1] for p in placed if p[0]==x][0])):
    ACTMAP.setdefault(i,_rot[n%3])
BIGIDS='A19 C13b C26b C28 P07 P11'.split()
# flow clips have lips baked in: never let them run past the spoken line
def _cap(c,d): return max(d+0.35,1.2) if c.startswith('f') else 99
ACT=[(s,ACTMAP.get(i,'talk'),_cap(ACTMAP.get(i,'talk'),d)) for i,s,d in placed]
# silent shock right after he says he spotted the hidden player, then the video moves on
ACT.append((out_t(531.0)+2.65,'fshock',1.3))
# small head turns while silent (no voice within the window, no other gesture nearby)
busy=[(s-1.0,s+d+1.0) for i,s,d in placed]+[(s-0.5,s+3.5) for s,c,m in ACT]
t=INTRO+4.0
while t<GE-3:
    if not any(a<=t+2.2 and t<=b for a,b in busy): ACT.append((t,'look',99)); busy.append((t-0.5,t+3.5)); t+=13.0
    else: t+=1.0
ACT.sort()
def ease(x): x=min(max(x,0),1); return x*x*(3-2*x)
BIG=[]
for i,s,d in placed:
    if i in BIGIDS:
        a,b=s-0.2,s+max(d,2.8)+0.3
        if BIG and a<=BIG[-1][1]+0.8: BIG[-1]=(BIG[-1][0],max(BIG[-1][1],b))
        else: BIG.append((a,b))
json.dump({'act':ACT,'big':BIG},open('cam_plan.json','w'))
LIBS=sorted(set(v[0] for v in CL.values()))
SH={n:json.load(open(f'{A}/lib/{n}_shirt.json')) for n in LIBS}; MO={n:json.load(open(f'{A}/lib/{n}_mouth.json')) for n in LIBS}
def anchor(c):
    n,s,e=CL[c]; b=np.array([SH[n][i][:2] for i in range(s,e) if SH[n][i]]); return np.median(b[:,0]),np.median(b[:,1])
ANC={c:anchor(c) for c in CL}
def pingpong(c,i):
    _,a,b=CL[c]; L=b-a; k=i%(2*L-2); return a+(k if k<L else 2*L-2-k)
FADE=8
def mix(l1,l2,w):
    # crossfade two sprite layers without making the body see-through
    a=np.asarray(l1,np.float32); b=np.asarray(l2,np.float32)
    a1=a[...,3:]/255*(1-w); a2=b[...,3:]/255*w; s=a1+a2
    rgb=(a[...,:3]*a1+b[...,:3]*a2)/np.maximum(s,1e-6)
    al=np.maximum(a[...,3:]*(1-w),b[...,3:]*w)/max(w,1-w)
    return Image.fromarray(np.concatenate([rgb,np.minimum(al,255)],-1).astype(np.uint8),'RGBA')
def idle_mix(i):
    # alternate the two "hands on keyboard" loops every 6 s, crossfading over 0.6 s
    p=i%(FPS*12); a,b=('idle','idle2') if p<FPS*6 else ('idle2','idle'); q=p%(FPS*6)
    w=ease((q-(FPS*6-18))/18) if q>FPS*6-18 else 0
    return a,b,w
def actions(i):
    t=i/FPS; out=[]
    for st,c,m in ACT:
        _,a,b=CL[c]; L=min(b-a,int(m*FPS))
        if st<=t<st+L/FPS:
            k=int((t-st)*FPS); w=ease(min(1,(k+1)/FADE,(L-k)/FADE)); out.append((a+k,c,w,t-st))
    return out
SC=1.35; CACHE={}
def sprite(si,c,i,pop=1):
    n=CL[c][0]; key=(n,si,lvl[i] if MO[n][si] else 0,round(pop,3))
    if key not in CACHE:
        sp=Image.open(f'{A}/lib/{n}/{si:04d}.png').convert('RGBA')
        if key[2]>0: sp=open_mouth(sp,MO[n][si],[0,0.35,0.8][key[2]])
        sc=SC*pop*LS[n]; sp=sp.resize((round(sp.width*sc),round(sp.height*sc)),Image.LANCZOS)
        if len(CACHE)>600: CACHE.clear()
        CACHE[key]=sp
    sc=SC*pop*LS[n]; ax,ay=ANC[c]; return CACHE[key],int(540-ax*sc),int(440-ay*sc)
back=Image.open(f'{ROOM}/back.png').convert('RGBA'); front=Image.open(f'{ROOM}/front.png').convert('RGBA')
def layer(si,c,i,pop,sway,bob,size):
    s,x,y=sprite(si,c,i,pop); l=Image.new('RGBA',size,(0,0,0,0)); l.paste(s,(x+sway,y+bob),s); return l
def room(i):
    t=i/FPS; fr=back.copy(); bob=round(2*math.sin(t*2.2)); sway=round(1.5*math.sin(t*0.9))
    a,b,w=idle_mix(i); lay=layer(pingpong(a,i),a,i,1,sway,bob,fr.size)
    if w>0: lay=mix(lay,layer(pingpong(b,i),b,i,1,sway,bob,fr.size),w)
    for si,c,w2,el in actions(i):
        pop=1+0.06*math.exp(-el*5)*math.sin(min(el*12,math.pi)) if c in('hype','laugh','cheer') else 1
        lay=mix(lay,layer(si,c,i,pop,sway,bob,fr.size),w2) if w2<1 else layer(si,c,i,pop,sway,bob,fr.size)
    fr.alpha_composite(lay); fr.alpha_composite(front); return fr
# ---- layout
def lerp(a,b,k): return [x+(y-x)*k for x,y in zip(a,b)]
FULL_C=(0,40,1080,647); FULL_B=(0,0,1920,1080)
SM_C=(250,115,830,550); SM_B=(1464,36,420,315)
BG_C=(90,100,990,733); BG_B=(1104,36,780,549)
def bigk(t):
    v=0
    for a,b in BIG:
        if a-0.35<=t<=b+0.35: v=max(v,ease((t-(a-0.35))/0.35) if t<a else (ease((b+0.35-t)/0.35) if t>b else 1))
    return v
IN_C=(136,30,944,730); IN_B=(990,150,900,780)
def introk(t):
    if t<INTRO-0.7: return 1
    if t<INTRO: return 1-ease((t-(INTRO-0.7))/0.7)
    return 0
def endk(t): return ease((t-(GE-0.6))/0.6) if t>=GE-0.6 else 0
def mk_intro_bg():
    im=Image.open('login.jpg').convert('RGB'); bg=im.resize((1920,int(1920*im.height/im.width))).crop((0,0,1920,1080)) if im.width/im.height<1920/1080 else im.resize((int(1080*im.width/im.height),1080))
    bg=bg.crop((0,0,1920,1080)).filter(ImageFilter.GaussianBlur(28)); bg=Image.blend(bg,Image.new('RGB',bg.size,(8,12,24)),0.55).convert('RGBA')
    w=900; h=int(w*im.height/im.width); x,y=40,(1080-h)//2-40; d=ImageDraw.Draw(bg)
    d.rounded_rectangle([x-8,y-8,x+w+8,y+h+8],30,fill=(255,210,63,255))
    m=Image.new('L',(w,h),0); ImageDraw.Draw(m).rounded_rectangle([0,0,w-1,h-1],24,fill=255); bg.paste(im.resize((w,h),Image.LANCZOS),(x,y),m)
    return bg
INBG=mk_intro_bg()
cues=json.load(open('cues.json')); TOP=[(Image.open(f'ov/{c[0]}.png').convert('RGBA'),c[1],c[2]) for c in cues if c[3]]
def frame(i):
    t=i/FPS; ik=introk(t); k=max(bigk(t),endk(t))
    crop=lerp(lerp(SM_C,BG_C,k),IN_C,ik); box=lerp(lerp(SM_B,BG_B,k),IN_B,ik)
    rm=room(i).crop(tuple(int(v) for v in crop)); bw,bh=int(box[2]),int(box[3]); rm=rm.resize((bw,bh),Image.LANCZOS)
    out=Image.new('RGBA',(1920,1080),(0,0,0,int(110*bigk(t)*(1-ik)*(1-endk(t)))))
    if ik>0:
        bg=INBG.copy(); bg.putalpha(int(255*ik)); out.alpha_composite(bg)
    bx,by=int(box[0]),int(box[1]); rad=int(24+8*max(k,ik)); pad=7
    m=Image.new('L',(bw,bh),0); ImageDraw.Draw(m).rounded_rectangle([0,0,bw-1,bh-1],rad,fill=255)
    sh=Image.new('L',(bw+60,bh+60),0); ImageDraw.Draw(sh).rounded_rectangle([30,30,30+bw,30+bh],rad,fill=160); sh=sh.filter(ImageFilter.GaussianBlur(14))
    out.paste(Image.new('RGBA',sh.size,(0,0,0,255)),(bx-30+6,by-30+10),sh)
    ImageDraw.Draw(out).rounded_rectangle([bx-pad,by-pad,bx+bw+pad,by+bh+pad],rad+pad,fill=(255,210,63,255))
    out.paste(rm,(bx,by),m)
    for im,a,b in TOP:
        if a<=t<=b: out.alpha_composite(im)
    return out
if __name__=='__main__':
    K,KN=int(sys.argv[1]),int(sys.argv[2]); os.makedirs('cam',exist_ok=True)
    i0=N*K//KN; i1=N*(K+1)//KN; t0=i0/FPS; dur=(i1-i0)/FPS
    ff=subprocess.Popen(['ffmpeg','-y','-v','error','-ss',f'{t0:.4f}','-i','pass1.mkv','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r',str(FPS),'-i','-',
        '-filter_complex','[0:v]setpts=PTS-STARTPTS[b];[1:v]setpts=PTS-STARTPTS[c];[b][c]overlay=0:0:format=auto:eof_action=repeat[v]','-map','[v]','-t',f'{dur:.4f}','-an',
        '-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','60',f'cam/{K:02d}.mkv'],stdin=subprocess.PIPE)
    for i in range(i0,i1):
        ff.stdin.write(frame(i).tobytes())
        if (i-i0)%600==0: print(K,i-i0,'/',i1-i0,flush=True)
    ff.stdin.close(); ff.wait(); print('chunk done',K)

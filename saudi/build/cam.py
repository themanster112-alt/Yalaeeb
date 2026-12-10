# Gamer-cam layer for the long video (1920x1080), rendered in chunks.
# usage: python cam.py <chunk> <nchunks>   -> cam/<chunk>.mkv (pass1 + cam overlay, video only)
import json,subprocess,sys,os,math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0,'/home/user/avatar'); from direct_lib import open_mouth
from segs import *
A='/home/user/avatar'; ROOM=f'{A}/room_sa'; FPS=30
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
CL={'idle':('g',0,72),'idle2':('g',132,196),'look':('g',196,252),'think':('g',330,400),'facepalm':('g',400,446),'talk':('g',446,500),'point':('g',588,700),'hype':('g',786,850),'laugh':('g',856,930),'shock':('h',225,300),'cheer':('h',794,856),'point2':('h',1340,1400),'wave':('h',1920,2020)}
LS={'g':1.0,'h':1.3}
ACTMAP=dict(H='hype',B01='wave',B02='point',D01='think',D02='point2',D03='talk',D04='point2',D05='think',D06='point2',D07='point',D08='hype',D09='think',D10='laugh',D11='point2',D12='look',D13='point',D14='cheer',D15='hype',D16='cheer',
 R01='hype',R02='point2',R03='point2',R04='shock',R05='talk',R06='hype',R07='cheer',R08='point2',R09='point',R10='cheer',R11='talk',R12='point2',R13='laugh',R14='point2',R15='think',R16='talk',R17='point2',R18='point2',R19='hype',R20='talk',R21='look',R22='laugh',R23='shock',R24='cheer',R25='hype',R26='shock',R27='talk',E01='think',E02='wave',G1='talk',G2='talk',G3='talk',G4='laugh',H1='look',H2='look',H3='look',R15b='point',R26b='hype',R28='point',R29='cheer')
BIGIDS='D06 D08 D10 D14 D15 D16 R04 R07 R09 R10 R24 R25 R26 R26b R29'.split()
ACT=[(s,ACTMAP.get(i,'talk')) for i,s,d in placed]
# small head turns while silent (no voice within the window, no other gesture nearby)
busy=[(s-1.0,s+d+1.0) for i,s,d in placed]+[(s-0.5,s+3.5) for s,c in ACT]
t=INTRO+4.0
while t<GE-3:
    if not any(a<=t+2.2 and t<=b for a,b in busy): ACT.append((t,'look')); busy.append((t-0.5,t+3.5)); t+=13.0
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
SH={n:json.load(open(f'{A}/lib/{n}_shirt.json')) for n in 'gh'}; MO={n:json.load(open(f'{A}/lib/{n}_mouth.json')) for n in 'gh'}
def anchor(c):
    n,s,e=CL[c]; b=np.array([SH[n][i][:2] for i in range(s,e) if SH[n][i]]); return np.median(b[:,0]),np.median(b[:,1])
ANC={c:anchor(c) for c in CL}
def pingpong(c,i):
    _,a,b=CL[c]; L=b-a; k=i%(2*L-2); return a+(k if k<L else 2*L-2-k)
def idle_pose(i):
    # alternate the two "hands on keyboard" loops every ~6 s
    return 'idle' if (i//(FPS*6))%2==0 else 'idle2'
def action(i):
    t=i/FPS
    for st,c in reversed(ACT):
        _,a,b=CL[c]; L=b-a
        if st<=t<st+L/FPS:
            k=int((t-st)*FPS); w=min(1,(k+1)/4,(L-k)/4); return a+k,c,w,t-st
    return None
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
def room(i):
    t=i/FPS; fr=back.copy(); bob=round(2*math.sin(t*2.2)); sway=round(1.5*math.sin(t*0.9))
    c0=idle_pose(i); s,x,y=sprite(pingpong(c0,i),c0,i); lay=Image.new('RGBA',fr.size,(0,0,0,0)); lay.paste(s,(x+sway,y+bob),s)
    a=action(i)
    if a:
        si,c,w,el=a; pop=1+0.06*math.exp(-el*5)*math.sin(min(el*12,math.pi)) if c in('hype','laugh','cheer') else 1
        s2,x2,y2=sprite(si,c,i,pop); l2=Image.new('RGBA',fr.size,(0,0,0,0)); l2.paste(s2,(x2+sway,y2+bob),s2)
        lay=Image.blend(lay,l2,w)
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
def fullk(t):
    if t<INTRO-0.6: return 1
    if t<INTRO: return 1-ease((t-(INTRO-0.6))/0.6)
    if t>=GE: return 1
    if t>=GE-0.6: return ease((t-(GE-0.6))/0.6)
    return 0
cues=json.load(open('cues.json')); TOP=[(Image.open(f'ov/{c[0]}.png').convert('RGBA'),c[1],c[2]) for c in cues if c[3]]
def frame(i):
    t=i/FPS; k=bigk(t); f=fullk(t)
    crop=lerp(lerp(SM_C,BG_C,k),FULL_C,f); box=lerp(lerp(SM_B,BG_B,k),FULL_B,f)
    rm=room(i).crop(tuple(int(v) for v in crop)); bw,bh=int(box[2]),int(box[3]); rm=rm.resize((bw,bh),Image.BILINEAR if f>0.5 else Image.LANCZOS)
    out=Image.new('RGBA',(1920,1080),(0,0,0,int(110*k*(1-f))))
    bx,by=int(box[0]),int(box[1])
    if f<0.98:
        rad=int((24+8*k)*(1-f)); pad=int(7*(1-f))
        m=Image.new('L',(bw,bh),0); ImageDraw.Draw(m).rounded_rectangle([0,0,bw-1,bh-1],rad,fill=255)
        sh=Image.new('L',(bw+60,bh+60),0); ImageDraw.Draw(sh).rounded_rectangle([30,30,30+bw,30+bh],rad,fill=int(160*(1-f))); sh=sh.filter(ImageFilter.GaussianBlur(14))
        out.paste(Image.new('RGBA',sh.size,(0,0,0,255)),(bx-30+6,by-30+10),sh)
        ImageDraw.Draw(out).rounded_rectangle([bx-pad,by-pad,bx+bw+pad,by+bh+pad],rad+pad,fill=(255,210,63,255))
        out.paste(rm,(bx,by),m)
    else: out.paste(rm,(bx,by))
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

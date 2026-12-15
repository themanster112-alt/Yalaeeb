import json,subprocess,sys,os,math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0,'/home/user/avatar'); from direct_lib import open_mouth
R='/home/user/morocco/reels'; name=sys.argv[1]; C=json.load(open(f'{R}/reels.json'))[name]; RW=f'{R}/w_{name}'
FPS=30; S=C['segs']; ROOM=sys.argv[2] if len(sys.argv)>2 else 'room_ma'
def ot(s):
    t=0
    for sg in S:
        a,b,sp=sg[:3]; h=sg[3] if len(sg)>3 else 0
        if s<=b: return t+max(0,s-a)/sp
        t+=(b-a)/sp+h
    return t
def tt(x):
    if isinstance(x,list): return ot(x[0])+x[1]
    return END+float(x[1:]) if isinstance(x,str) else ot(x)
def vop(i): return f'{R}/vo/{i}.wav' if os.path.exists(f'{R}/vo/{i}.wav') else f'/home/user/morocco/build/vo/{i}.wav'
END=ot(1e9); T=round(END+C['endfz'],3); N=int(T*FPS)
VO=[(i,tt(s) if not s=='end' else END+0.2) for i,s in C['vo']]
# voice env
sr=16000; voice=np.zeros(int(T*sr)+sr)
for i,st in VO:
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',vop(i),'-ac','1','-ar',str(sr),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768*1.6
    k=int(st*sr); voice[k:k+len(x)]+=x[:len(voice)-k]
hop=sr//FPS; db=np.array([20*np.log10(np.sqrt(np.mean(voice[i*hop:(i+1)*hop]**2))+1e-9) for i in range(N)])
lvl=(np.where(db>-22,2,np.where(db>-32,1,0))*(db>-38)).astype(int)
for i in range(1,N-1):
    if lvl[i-1]==lvl[i+1]!=lvl[i]: lvl[i]=lvl[i-1]
CL={'idle':('g',0,72),'look':('g',196,252),'think':('g',330,400),'facepalm':('g',400,446),'talk':('g',446,500),'point':('g',588,700),'hype':('g',786,850),'laugh':('g',856,930),'shock':('h',225,300),'cheer':('h',794,856),'point2':('h',1340,1400),'wave':('h',1920,2020),
    'ftalk':('ftalk',0,240),'fthink':('fthink',0,151),'fshock':('fshock',80,240),'fsad':('fsad',45,240),'fwin':('fwin',0,240),'fbye':('fbye',0,240)}
LS={'g':1.0,'h':1.3}; LS.update(json.load(open('/home/user/avatar/lib/flow_scale.json')))
ACT=[(tt(x[0]),x[1],x[2] if len(x)>2 else 99) for x in C['act']]
SH={n:json.load(open(f'/home/user/avatar/lib/{n}_shirt.json')) for n in sorted(set(v[0] for v in CL.values()))}; MO={n:json.load(open(f'/home/user/avatar/lib/{n}_mouth.json')) for n in sorted(set(v[0] for v in CL.values()))}
def anchor(c):
    n,s,e=CL[c]; b=np.array([SH[n][i][:2] for i in range(s,e) if SH[n][i]]); return np.median(b[:,0]), np.median(b[:,1])
ANC={c:anchor(c) for c in CL}
def ease(x): x=min(max(x,0),1); return x*x*(3-2*x)
def mix(l1,l2,w):
    a=np.asarray(l1,np.float32); b=np.asarray(l2,np.float32)
    a1=a[...,3:]/255*(1-w); a2=b[...,3:]/255*w; s=a1+a2
    rgb=(a[...,:3]*a1+b[...,:3]*a2)/np.maximum(s,1e-6)
    al=np.maximum(a[...,3:]*(1-w),b[...,3:]*w)/max(w,1-w)
    return Image.fromarray(np.concatenate([rgb,np.minimum(al,255)],-1).astype(np.uint8),'RGBA')
def idle_frame(i):
    _,a,b=CL['idle']; L=b-a; k=i%(2*L-2); return a+(k if k<L else 2*L-2-k)
def action(i):
    t=i/FPS
    for st,c,m in sorted(ACT,reverse=True):
        _,a,b=CL[c]; L=min(b-a,int(m*FPS))
        if st<=t<st+L/FPS:
            k=int((t-st)*FPS); w=ease(min(1,(k+1)/8,(L-k)/8)); return a+k,c,w,t-st
    return None
SC=1.35
def sprite(si,c,i,pop=1):
    n=CL[c][0]; sp=Image.open(f'/home/user/avatar/lib/{n}/{si:04d}.png').convert('RGBA')
    if lvl[i]>0 and MO[n][si]: sp=open_mouth(sp,MO[n][si],[0,0.35,0.8][lvl[i]])
    sc=SC*pop*LS[n]; ax,ay=ANC[c]; spr=sp.resize((round(sp.width*sc),round(sp.height*sc)),Image.LANCZOS)
    return spr,int(540-ax*sc),int(440-ay*sc)
back=Image.open(f'/home/user/avatar/{ROOM}/back.png').convert('RGBA'); front=Image.open(f'/home/user/avatar/{ROOM}/front.png').convert('RGBA')
def room(i):
    t=i/FPS; fr=back.copy(); bob=int(2*math.sin(t*2.2))
    s,x,y=sprite(idle_frame(i),'idle',i); lay=Image.new('RGBA',fr.size,(0,0,0,0)); lay.paste(s,(x,y+bob),s)
    a=action(i)
    if a:
        si,c,w,el=a; pop=1+0.06*math.exp(-el*5)*math.sin(min(el*12,math.pi)) if c in('hype','laugh','cheer') else 1
        s2,x2,y2=sprite(si,c,i,pop); l2=Image.new('RGBA',fr.size,(0,0,0,0)); l2.paste(s2,(x2,y2+bob),s2)
        lay=mix(lay,l2,w) if w<1 else l2
    fr.alpha_composite(lay); fr.alpha_composite(front); return fr
# camera layout
def ease(x): x=min(max(x,0),1); return x*x*(3-2*x)
BIG=[(tt(a),tt(b)) for a,b in C['big']]
def bigk(t):
    v=0
    for a,b in BIG:
        if a-0.3<=t<=b+0.3: v=max(v, ease((t-(a-0.3))/0.3) if t<a else (ease((b+0.3-t)/0.3) if t>b else 1))
    return v
def lerp(a,b,k): return [x+(y-x)*k for x,y in zip(a,b)]
SM_CROP=(250,115,830,550); SM_BOX=(585,105,455,341)
BG_CROP=(90,100,990,733); BG_BOX=(40,560,1000,703)
EN_BOX=(40,230,1000,703)
ff=subprocess.Popen(['ffmpeg','-y','-v','error','-i',f'{RW}/base.mkv','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r',str(FPS),'-i','-',
  *sum([['-i',f'{RW}/ov_b/{c[0]}.png'] for c in C['caps']],[]),'-i',f'end_{name}.png',
  *sum([['-i',vop(i)] for i,_ in VO],[]),'-i','/home/user/morocco/build/music/m1.mp3',
  '-filter_complex',open(f'fc_{name}.txt').read(),'-map','[vout]','-map','[ao]','-t',str(T),'-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r',str(FPS),'-c:a','aac','-b:a','192k','-movflags','+faststart',f'/home/user/morocco/ya_laeeb_morocco_{name}_reel.mp4'],stdin=subprocess.PIPE) if os.path.exists(f'fc_{name}.txt') else None
def write_fc():
    cues=[(c[0],ot(c[3]),ot(c[4])) for c in C['caps']]
    fc=['[0:v]fps=30[b0]']; v='[b0]'
    for k,(id,a,b) in enumerate(cues):
        fc.append(f"{v}[{k+2}:v]overlay=0:0:enable='between(t,{a:.3f},{b:.3f})'[c{k}]"); v=f'[c{k}]'
    fc.append(f"{v}[1:v]overlay=0:0:format=auto[cam]")
    ne=len(cues)+2; fc.append(f"[cam][{ne}:v]overlay=0:0:enable='between(t,{END:.3f},{T})'[vout]")
    n=ne+1; xs=[]
    for j,(id,st) in enumerate(VO):
        ms=int(st*1000); fc.append(f"[{n+j}:a]volume=1.6,adelay={ms}|{ms}[x{j}]"); xs.append(f'[x{j}]')
    fc.append(f"{''.join(xs)}amix=inputs={len(xs)}:normalize=0,apad,atrim=0:{T},asplit[voice][sc]")
    ds=[]
    for j,t in enumerate(C['dings']):
        ms=int(ot(t)*1000); fc.append(f"aevalsrc='0.35*sin(2*PI*1320*t)*exp(-7*t)+0.25*sin(2*PI*1980*t)*exp(-9*t)':s=48000:d=0.6,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]"); ds.append(f'[d{j}]')
    if ds: fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
    else: fc.append(f"anullsrc=r=48000:cl=stereo,atrim=0:{T}[dg]")
    fc.append(f"[{n+len(VO)}:a]volume=0.22,aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{T}[g];[g][sc]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=500[gd];[gd][voice][dg]amix=inputs=3:normalize=0,afade=t=out:st={T-0.8}:d=0.8,alimiter=limit=0.95[ao]")
    open(f'fc_{name}.txt','w').write(';'.join(fc))
if ff is None:
    write_fc(); os.execv(sys.executable,[sys.executable]+sys.argv)
for i in range(N):
    t=i/FPS; k=bigk(t); e=ease((t-(END-0.3))/0.3) if t>=END-0.3 else 0
    crop=lerp(SM_CROP,BG_CROP,max(k,e)); box=lerp(lerp(SM_BOX,BG_BOX,k),EN_BOX,e)
    rm=room(i).crop(tuple(int(v) for v in crop)); bw,bh=int(box[2]),int(box[3])
    rm=rm.resize((bw,bh),Image.LANCZOS)
    rad=int(26+10*max(k,e)); m=Image.new('L',(bw,bh),0); ImageDraw.Draw(m).rounded_rectangle([0,0,bw-1,bh-1],rad,fill=255)
    out=Image.new('RGBA',(1080,1920),(0,0,0,int(max(140*k,220*e))))
    bx,by=int(box[0]),int(box[1]); pad=8
    sh=Image.new('L',(bw+60,bh+60),0); ImageDraw.Draw(sh).rounded_rectangle([30,30,30+bw,30+bh],rad,fill=170); sh=sh.filter(ImageFilter.GaussianBlur(14))
    out.paste(Image.new('RGBA',sh.size,(0,0,0,255)),(bx-30+6,by-30+10),sh)
    ImageDraw.Draw(out).rounded_rectangle([bx-pad,by-pad,bx+bw+pad,by+bh+pad],rad+pad,fill=(255,210,63,255))
    out.paste(rm,(bx,by),m)
    ff.stdin.write(out.tobytes())
ff.stdin.close(); ff.wait(); print('done')

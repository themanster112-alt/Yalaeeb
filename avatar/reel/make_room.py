import json,subprocess,sys,os,math,wave
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0,'/home/user/avatar')
SRC='/home/user/iraq/src/raw.mp4'; R='/home/user/iraq/reels'
name=sys.argv[1]; C=json.load(open(f'{R}/reels.json'))[name]; W=f'w_{name}'; os.makedirs(W+'/ov',exist_ok=True)
FPS=30; S=C['segs']
def ot(s):
    t=0
    for a,b,sp in S:
        if s<=b: return t+max(0,s-a)/sp
        t+=(b-a)/sp
    return t
END=ot(1e9); T=round(END+C['endfz'],3); N=int(T*FPS)
# ---- game base (bottom 1160px)
if not os.path.exists(f'{W}/base.mkv'):
    lst=[]
    for i,(a,b,sp) in enumerate(S):
        last=i==len(S)-1; d=b-a; dur=round(d/sp+(C['endfz'] if last else 0),3)
        post=f",tpad=stop_mode=clone:stop_duration={C['endfz']}" if last else ""
        fc=(f"[0:v]crop=1132:1216:778:0,scale=1080:1160,setsar=1,pad=1080:1920:0:760,setpts=(PTS-STARTPTS)/{sp},fps={FPS}{post}[v];"
            f"[0:a]{'atempo='+str(sp)+',' if sp!=1 else ''}aresample=48000,apad[a1]")
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(a),'-t',str(d),'-i',SRC,'-filter_complex',fc,'-map','[v]','-map','[a1]','-t',str(dur),'-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r',str(FPS),'-c:a','pcm_s16le','-ar','48000','-ac','2',f'{W}/s{i}.mkv'],check=True)
        lst.append(f"file 's{i}.mkv'")
    open(f'{W}/list.txt','w').write('\n'.join(lst)+'\n')
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',f'{W}/list.txt','-c','copy',f'{W}/base.mkv'],check=True)
# ---- captions
caps=[{'id':c[0],'html':f'<div class="cap {c[2]}"><div class="t">{c[1]}</div></div>'} for c in C['caps']]
caps.append({'id':'end','html':f'<div class="end"><div class="a">{C["end"][0]}</div><div class="b">{C["end"][1]}</div><div class="c">العب «يا لعيب» على روبلوكس 🎮</div></div>'})
json.dump(caps,open(f'{W}/caps.json','w'),ensure_ascii=False)
subprocess.run(['node','cap2.js',W],check=True)
cues=[(c[0],ot(c[3]),ot(c[4])) for c in C['caps']]+[('end',END,T)]
# ---- voice placement
VO=[(i,END+0.2 if s=='end' else ot(s)) for i,s in C['vo']]
sr=16000; voice=np.zeros(int(T*sr)+sr)
for i,st in VO:
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{R}/vo/{i}.wav','-ac','1','-ar',str(sr),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768*1.6
    k=int(st*sr); voice[k:k+len(x)]+=x[:len(voice)-k]
hop=sr//FPS; db=np.array([20*np.log10(np.sqrt(np.mean(voice[i*hop:(i+1)*hop]**2))+1e-9) for i in range(N)])
lvl=(np.where(db>-22,2,np.where(db>-32,1,0))*(db>-38)).astype(int)
for i in range(1,N-1):
    if lvl[i-1]==lvl[i+1]!=lvl[i]: lvl[i]=lvl[i-1]
talking=np.convolve(db>-38,np.ones(int(1.2*FPS)),'same')>0
# ---- avatar action timeline
CL={'idle':(135,200),'think':(72,126),'wave':(204,240),'point':(264,312),'cheer':(336,396),'hype':(549,618),'dance':(660,800)}
ACT=[(ot(a) if not isinstance(a,str) else END+float(a[1:]),c) for a,c in C['act']]
BB=json.load(open('/home/user/avatar/lib/e_bbox.json')); MO=json.load(open('/home/user/avatar/lib/e_mouth.json'))
def anchor(c):
    s,e=CL[c]; b=np.array([BB[i] for i in range(s,e) if BB[i]]); return np.median((b[:,0]+b[:,2])/2), np.median(b[:,3])
ANC={c:anchor(c) for c in CL}
def pick(i):
    t=i/FPS
    for st,c in sorted(ACT,reverse=True):
        a,b=CL[c]; L=b-a
        if st<=t<st+L/FPS: return a+int((t-st)*FPS),c,t-st
    c='idle' if talking[i] else 'think'
    a,b=CL[c]; L=b-a; k=i%(2*L-2); k=k if k<L else 2*L-2-k
    return a+k,c,99
from direct_lib import open_mouth
back=Image.open('/home/user/avatar/room/back.png').convert('RGBA'); front=Image.open('/home/user/avatar/room/front.png').convert('RGBA')
ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x760','-r',str(FPS),'-i','-','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p',f'{W}/top.mp4'],stdin=subprocess.PIPE)
SC=1.35; prevc=None
for i in range(N):
    t=i/FPS; si,c,el=pick(i)
    sp=Image.open(f'/home/user/avatar/lib/e/{si:04d}.png').convert('RGBA')
    if lvl[i]>0 and MO[si]: sp=open_mouth(sp,MO[si],[0,0.35,0.8][lvl[i]])
    pop=1+0.07*math.exp(-el*5)*math.sin(min(el*12,math.pi)) if c in('cheer','hype') else 1
    sc=SC*pop; ax,ay=ANC[c]
    spr=sp.resize((round(sp.width*sc),round(sp.height*sc)),Image.LANCZOS)
    fr=back.copy(); bob=3*math.sin(t*2.2)
    # soft shadow/rim
    A=spr.getchannel('A').filter(ImageFilter.GaussianBlur(10)); glow=Image.new('RGBA',spr.size,(122,92,255,0)); glow.putalpha(A.point(lambda v:int(v*0.55)))
    px=int(540-ax*sc); py=int(775-ay*sc+bob)
    fr.alpha_composite(glow,(px,py)) if px>=0 and py>=0 else fr.paste(glow,(px,py),glow)
    fr.paste(spr,(px,py),spr) if (px<0 or py<0) else fr.alpha_composite(spr,(px,py))
    fr.alpha_composite(front)
    ff.stdin.write(fr.convert('RGB').tobytes())
ff.stdin.close(); ff.wait()
# ---- final composite
inp=['-i',f'{W}/base.mkv','-i',f'{W}/top.mp4'];fc=['[0:v][1:v]overlay=0:0[v0]'];v='[v0]'
for k,(id,a,b) in enumerate(cues,2):
    inp+=['-i',f'{W}/ov/{id}.png']; fc.append(f"{v}[{k}:v]overlay=0:0:enable='between(t,{a:.3f},{b:.3f})'[v{k}]"); v=f'[v{k}]'
fc.append(f"{v}drawbox=x=0:y=752:w=1080:h=10:color=0xFFD23F:t=fill[vo]"); v='[vo]'
n=len(cues)+2; xs=[]
for j,(id,st) in enumerate(VO):
    ms=int(st*1000); inp+=['-i',f'{R}/vo/{id}.wav']; fc.append(f"[{n+j}:a]volume=1.6,adelay={ms}|{ms}[x{j}]"); xs.append(f'[x{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(xs)}:normalize=0,apad,atrim=0:{T},asplit[voice][sc]")
ds=[]
for j,t in enumerate(C['dings']):
    ms=int(ot(t)*1000); fc.append(f"aevalsrc='0.35*sin(2*PI*1320*t)*exp(-7*t)+0.25*sin(2*PI*1980*t)*exp(-9*t)':s=48000:d=0.6,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]"); ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[0:a]volume=1.1,apad,atrim=0:{T}[g];[g][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[gd];[gd][voice][dg]amix=inputs=3:normalize=0,afade=t=out:st={T-0.8}:d=0.8,alimiter=limit=0.95[ao]")
out=f'/home/user/avatar/ya_laeeb_iraq_{name}_reel_gamer.mp4'
subprocess.run(['ffmpeg','-nostdin','-v','error','-y']+inp+['-filter_complex',';'.join(fc),'-map',v,'-map','[ao]','-t',str(T),'-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r',str(FPS),'-c:a','aac','-b:a','192k','-movflags','+faststart',out],check=True)
print('done',out,T)

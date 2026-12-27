import json,subprocess,numpy as np,os,shutil
D='/home/user/castle/promo7';FPS=30
Rows=[l.rstrip('\n').split('\t') for l in open(f'{D}/lines.tsv',encoding='utf8')];IDS=[r[0] for r in Rows];SPK={r[0]:r[1] for r in Rows}
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
GAP={'A1':0.35,'M2':0.4,'A2':0.5,'M3':1.5,'A3':2.2,'M4':0.35,'A4':0.9}
L={};t=0.6
for k,i in enumerate(IDS):
    d=dur(i);t+=GAP.get(i,0.4) if k else 0
    L[i]={'st':round(t,3),'d':d,'sp':SPK[i],'words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+3.0,2);N=int(T*FPS)
st=lambda i:L[i]['st'];en=lambda i:round(L[i]['st']+L[i]['d'],3)
def fw(i,sub,n=0):
    ws=L[i]['words'];h=[k for k,w in enumerate(ws) if sub in w[0]];return round(L[i]['st']+ws[h[n]][1],3)
nxt=lambda i:st(IDS[IDS.index(i)+1]) if IDS.index(i)+1<len(IDS) else T
J='drive/'
SEG=[];shutil.rmtree(f'{D}/fr',ignore_errors=True)
def seg(kind,src,ss,t0,t1,w):
    n=len(SEG);os.makedirs(f'{D}/fr/s{n}')
    vf=f'fps=30,scale={w}:-2' if kind=='game' else 'fps=30,scale=1080:1920'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(ss),'-t',str(round(t1-t0+0.2,3)),'-i',f'{D}/{src}','-vf',vf,'-q:v','3',f'{D}/fr/s{n}/%05d.jpg'],check=True)
    SEG.append({'kind':kind,'t0':round(t0,3),'t1':round(t1,3),'n':n,'cnt':len(os.listdir(f'{D}/fr/s{n}'))})
know=fw('M3','بعرف');clip1=st('M3')-1.3;grab=fw('M3','هات');later=round(en('M3')+0.35,3)
seg('full','in/a.mp4',0.2,0,st('A1')-0.1,0)
seg('full','in/d.mp4',1.6,st('A1')-0.1,st('M2')-0.1,0)
seg('full','in/d.mp4',9.6,st('M2')-0.1,st('A2')-0.2,0)
c=[st('A2')-0.2,fw('A2','ألعاب')-0.15,fw('A2','وبركّب')-0.15,fw('A2','وبنافس')-0.15,clip1]
for k,(f,ss) in enumerate([(J+'04-castle-quiz.mp4',3.0),(J+'11-memory.mp4',10.0),(J+'10-word-build.mp4',3.0),(J+'12-online-lobby.mp4',9.0)]):
    seg('game','game/'+f,ss,c[k],c[k+1],560)
ws=L['M3']['words'];ja=[k for k,w in enumerate(ws) if 'الجواب' in w[0]][0];green=st('M3')+ws[ja][2]+0.15
seg('game','game/'+J+'04-castle-quiz.mp4',max(4.2,8.05-(green-clip1)),clip1,later,560)
print('green at',round(green,2),'ss',round(8.05-(green-clip1),2))
seg('full','in/d.mp4',16.2,st('A3')-0.15,st('M4')-0.1,0)
seg('full','in/d.mp4',22.05,st('M4')-0.1,st('A4')-0.1,0)
seg('full','in/d.mp4',23.9,st('A4')-0.1,T,0)
E={'hour':fw('M1','ساعة'),'leave':fw('M1','اتركه'),'learn':fw('A1','بتعلّم'),'show':fw('M2','ورجيني'),'c1':fw('A2','أسئلة'),'c2':fw('A2','ألعاب'),'c3':fw('A2','وبركّب'),'c4':fw('A2','وبنافس'),
 'know':fw('M3','بعرف'),'grab':fw('M3','هات'),'later':round(en('M3')+0.35,3),'a3':st('A3'),'m4':st('M4'),'gp':st('A4'),'end':en('A4'),'clip0':st('A2')-0.25,'clip1':st('M3')-1.3}
def pcm(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True);return np.frombuffer(r.stdout,np.int16).astype(float)/32768
env={'A':np.zeros(N),'M':np.zeros(N)}
for i in IDS:
    x=pcm(f'{D}/vo/{i}.wav');hop=16000//FPS;e=env[SPK[i]]
    for k in range(len(x)//hop):
        f=int(L[i]['st']*FPS)+k
        if f<N:e[f]=max(e[f],np.sqrt(np.mean(x[k*hop:(k+1)*hop]**2)))
M={s:[round(v,2) for v in np.convolve(np.clip((e-0.012)/0.09,0,1),[0.25,0.5,0.25],'same')] for s,e in env.items()}
json.dump({'T':T,'N':N,'FPS':FPS,'L':L,'IDS':IDS,'E':E,'SEG':SEG,'mouth':M},open(f'{D}/tl.json','w'),ensure_ascii=False)
print('T',T,'segs',[(s['kind'],s['t0'],s['t1'],s['cnt']) for s in SEG])
ins=sum([['-i',f'{D}/vo/{i}.wav'] for i in IDS],[]);fc=[];xs=[]
for j,i in enumerate(IDS):
    ms=int(L[i]['st']*1000);fc.append(f'[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.5,adelay={ms}|{ms}[x{j}]');xs.append(f'[x{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(IDS)}:normalize=0,apad,atrim=0:{T}[voice]")
A=lambda n:f'{D}/../../castle_heroes/assets/audio/{n}'
sfx=[(E[k],'ding') for k in ['c1','c2','c3','c4']]+[(E['hour'],'boom'),(E['later'],'wh'),(E['gp'],'ding'),(E['grab'],'pop'),(E['m4'],'pop')]+[(s['t0'],'wh') for s in SEG]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.25"
    elif kind=='pop':src="aevalsrc='0.3*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='buzz':src="aevalsrc='0.15*sgn(sin(2*PI*140*t))':s=48000:d=0.45,lowpass=f=1800,afade=t=out:st=0.33:d=0.1"
    elif kind=='boom':src="aevalsrc='0.6*sin(2*PI*(80-40*t)*t)*exp(-6*t)':s=48000:d=0.7"
    else:src="aevalsrc='0.28*sin(2*PI*1320*t)*exp(-6*t)+0.2*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[voice][dg]amix=inputs=2:normalize=0,afade=t=in:d=0.1,afade=t=out:st={T-1.0}:d=1.0,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

import json,subprocess,numpy as np
D='/home/user/letters/sv_i';FPS=30
IDS=['V00','V01','VNO','V02','V03','V04','MS','V4B','V05','V06','M1','M2','M3','V07','V08','W1','W2','W3','W4','W5','V09','V10','V11','V12','V13','V14']
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
GAP={'V01':0.5,'VNO':0.35,'V02':0.8,'V03':0.7,'V04':0.8,'MS':0.25,'V4B':0.5,'V05':0.8,'V06':0.4,'M1':1.6,'V07':0.6,'V08':0.7,'W1':1.4,'W2':1.4,'W3':1.4,'W4':1.4,'W5':1.4,'V09':1.0,'V10':1.0,'V11':0.4,'V12':3.4,'V13':0.7,'V14':0.7}
L={};t=0.5
for k,i in enumerate(IDS):
    d=dur(i)
    if i in('M2','M3'): t=L['M1' if i=='M2' else 'M2']['st']+2.3
    else: t+=GAP.get(i,0.4) if k else 0
    L[i]={'st':round(t,3),'d':d,'words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+2.2,2);N=int(T*FPS)
def st(i):return L[i]['st']
def fw(i,sub,n=0):
    ws=L[i]['words'];hits=[k for k,w in enumerate(ws) if sub in w[0]]
    return round(L[i]['st']+ws[hits[n]][1],3)
E={'hk':st('V00'),'fish0':fw('V00','Fish'),'q':st('V01'),'iname':fw('V01','I'),'no':st('VNO'),'logo0':round(st('V02')+0.1,3),'svs':fw('V03','Short'),'iI':fw('V03','I.'),
 'nm':fw('V04','I،'),'snd':st('MS'),'fw':fw('V4B','Fish'),'mv':st('V05'),'mouse':fw('V05','فئران'),'wh':fw('V05','شوارب'),'hands':st('V06'),'nose':fw('V06','أنف'),
 'm0':st('M1'),'m1':st('M2'),'m2':st('M3'),'good':st('V07'),'see':st('V08'),'nt':st('V09'),'beg':fw('V09','ببداية'),'mid':fw('V09','وبنص'),
 'ch':st('V10'),'c0':fw('V11','Sit'),'c1':fw('V11','Fish'),'c2':fw('V11','Bike'),'cd':round(st('V11')+L['V11']['d']+0.3,3),'cm':st('V12'),
 'fol':fw('V13','تتابعوا'),'shr':fw('V13','وتشاركوا'),'bye':st('V14')}
for k in range(5):E[f'w{k}']=st(f'W{k+1}')
SC=[0]+[round(st(i)-0.15,3) for i in ['V02','V03','V04','V05','V08','V09','V10','V13','V14']]
def pcm(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True);return np.frombuffer(r.stdout,np.int16).astype(float)/32768
env=np.zeros(N)
for i in IDS:
    x=pcm(f'{D}/vo/{i}.wav');hop=16000//FPS
    for k in range(len(x)//hop):
        f=int(L[i]['st']*FPS)+k
        if f<N:env[f]=max(env[f],np.sqrt(np.mean(x[k*hop:(k+1)*hop]**2)))
env=np.clip((env-0.012)/0.09,0,1);env=np.convolve(env,[0.25,0.5,0.25],'same')
json.dump({'T':T,'N':N,'FPS':FPS,'L':L,'E':E,'SC':SC,'mouth':[round(v,2) for v in env]},open(f'{D}/tl.json','w'),ensure_ascii=False)
print('T',T,'SC',SC)
# audio: voice + light SFX, no music
ins=sum([['-i',f'{D}/vo/{i}.wav'] for i in IDS],[]);fc=[];xs=[]
for j,i in enumerate(IDS):
    ms=int(L[i]['st']*1000);fc.append(f'[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.4,adelay={ms}|{ms}[x{j}]');xs.append(f'[x{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(IDS)}:normalize=0,apad,atrim=0:{T}[voice]")
sfx=[(s,'wh') for s in SC[1:]]+[(E[f'w{k}'],'pop') for k in range(5)]+[(E[k],'pop') for k in ('svs','iI','nm','c0','c1','c2','fol','shr','beg','mid','fish0')]+[(E['no'],'pop')]+[(E['cd']+k,'tick') for k in range(3)]+[(E['good'],'ding'),(E['bye'],'ding')]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.3"
    elif kind=='pop':src="aevalsrc='0.32*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='tick':src="aevalsrc='0.35*sin(2*PI*1000*t)*exp(-40*t)':s=48000:d=0.15"
    elif kind=='crack':src="anoisesrc=color=white:d=0.12:a=0.8,highpass=f=2000,afade=t=out:st=0.01:d=0.11,volume=0.55"
    else:src="aevalsrc='0.3*sin(2*PI*1320*t)*exp(-6*t)+0.22*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[voice][dg]amix=inputs=2:normalize=0,afade=t=in:d=0.2,afade=t=out:st={T-1.2}:d=1.2,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

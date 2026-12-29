import json,subprocess,numpy as np
D='/home/user/letters/sv_o';FPS=30
IDS=['V00','V01','V02','V03','V04','V4B','M1','M2','M3','M4','V05','M5','M6','M7','M8','V06','V07','W1','W2','W3','W4','W5','W6','V08','V09','V10','V11','V12','V13']
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
GAP={'V00':0,'V01':0.4,'V02':0.8,'V03':0.6,'V04':0.8,'V4B':0.3,'M1':0.5,'M2':0.35,'M3':0.8,'M4':0.35,'V05':0.9,'M5':0.4,'M6':0.35,'M7':0.8,'M8':0.35,'V06':0.7,'V07':0.8,
 'W1':0.9,'W2':1.3,'W3':1.3,'W4':1.3,'W5':1.3,'W6':1.3,'V08':1.2,'V09':0.5,'V10':3.4,'V11':0.7,'V12':0.7,'V13':0.7}
L={};t=1.6
for i in IDS:
    t+=GAP.get(i,0.4);d=dur(i);L[i]={'st':round(t,3),'d':d,'words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+2.2,2);N=int(T*FPS)
st=lambda i:L[i]['st']
def fw(i,sub,n=0):
    ws=L[i]['words'];hits=[k for k,w in enumerate(ws) if sub in w[0]];return round(L[i]['st']+ws[hits[n]][1],3)
E={'hk':st('V00'),'nm':fw('V00','اسمه'),'q1':st('V01'),'snd':fw('V01','القصير'),'logo0':round(st('V02')+0.1,3),'ep':fw('V03','الرابعة'),'svs':fw('V03','Short'),'oO':fw('V03','O'),
 'how':st('V04'),'sw':fw('V4B','مفتاح'),'tr':st('V05'),'good':st('V06'),'see':st('V07'),'ch':st('V08'),
 'c0':fw('V09','Cat'),'c1':fw('V09','Fox'),'c2':fw('V09','Fish'),'cd':round(st('V09')+L['V09']['d']+0.3,3),'cm':st('V10'),'done':st('V11'),
 'fol':fw('V12','تتابعوني'),'shr':fw('V12','وتشاركوا'),'bye':st('V13')}
for k in range(8):E[f'm{k}']=st(f'M{k+1}')
for k in range(6):E[f'w{k}']=st(f'W{k+1}')
SC=[0]+[round(st(i)-0.15,3) for i in ['V02','V03','V04','V07','V08','V11','V13']]
FL=[0.15,0.6,1.05]+[E[f'm{k}'] for k in range(8)]
def pcm(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True);return np.frombuffer(r.stdout,np.int16).astype(float)/32768
env=np.zeros(N)
for i in IDS:
    x=pcm(f'{D}/vo/{i}.wav');hop=16000//FPS
    for k in range(len(x)//hop):
        f=int(L[i]['st']*FPS)+k
        if f<N:env[f]=max(env[f],np.sqrt(np.mean(x[k*hop:(k+1)*hop]**2)))
env=np.clip((env-0.012)/0.09,0,1);env=np.convolve(env,[0.25,0.5,0.25],'same')
json.dump({'T':T,'N':N,'FPS':FPS,'L':L,'E':E,'SC':SC,'FL':FL,'mouth':[round(v,2) for v in env]},open(f'{D}/tl.json','w'),ensure_ascii=False)
print('T',T,'SC',SC)
ins=sum([['-i',f'{D}/vo/{i}.wav'] for i in IDS],[]);fc=[];xs=[]
for j,i in enumerate(IDS):
    ms=int(L[i]['st']*1000);fc.append(f'[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.4,adelay={ms}|{ms}[x{j}]');xs.append(f'[x{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(IDS)}:normalize=0,apad,atrim=0:{T}[voice]")
sfx=[(s,'wh') for s in SC[1:]]+[(E[f'w{k}'],'pop') for k in range(6)]+[(E[k],'pop') for k in ('nm','snd','ep','svs','oO','c0','c1','c2','fol','shr')]+[(E['cd']+k,'tick') for k in range(3)]+[(E['good'],'ding'),(E['bye'],'ding')]+[(a,'click') for a in FL]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.3"
    elif kind=='pop':src="aevalsrc='0.32*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='tick':src="aevalsrc='0.35*sin(2*PI*1000*t)*exp(-40*t)':s=48000:d=0.15"
    elif kind=='click':src="aevalsrc='0.5*sin(2*PI*2400*t)*exp(-90*t)+0.3*sin(2*PI*700*t)*exp(-60*t)':s=48000:d=0.12"
    else:src="aevalsrc='0.3*sin(2*PI*1320*t)*exp(-6*t)+0.22*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[voice][dg]amix=inputs=2:normalize=0,afade=t=out:st={T-1.2}:d=1.2,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

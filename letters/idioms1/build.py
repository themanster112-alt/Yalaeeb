import json,subprocess,numpy as np
D='/home/user/letters/idioms1';FPS=30
IDS=['H1','V1','I1','S1','A1','S2','A2','S3','A3','S4','A4','C1','C2','E1','E2']
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
GAP={'V1':0.9,'I1':0.6,'S1':1.6,'A1':0.8,'S2':1.6,'A2':0.8,'S3':1.6,'A3':0.8,'S4':1.6,'A4':0.8,'C1':1.2,'C2':3.8,'E1':1.0,'E2':0.6}
L={};t=0.5
for k,i in enumerate(IDS):
    d=dur(i);t+=GAP.get(i,0.4) if k else 0
    L[i]={'st':round(t,3),'d':d,'words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+2.0,2);N=int(T*FPS)
def st(i):return L[i]['st']
def en(i):return round(L[i]['st']+L[i]['d'],3)
def fw(i,sub,n=0):
    ws=L[i]['words'];hits=[k for k,w in enumerate(ws) if sub in w[0]]
    return round(L[i]['st']+ws[hits[n]][1],3)
E={'ser':st('I1'),'c1':st('C1'),'cd':round(en('C1')+0.3,3),'cm':st('C2'),'fol':fw('E1','Follow'),'shr':fw('E1','وتشاركوا'),'bye':st('E2')}
for n in range(1,5):
    E[f's{n}']=st(f'S{n}');E[f'a{n}']=st(f'A{n}');ws=L[f'A{n}']['words'];hits=[k for k,w in enumerate(ws) if 'يعني' in w[0]]
    E[f'b{n}']=round(st(f'A{n}')+ws[hits[0]][1],3);E[f'r{n}']=round(st(f'A{n}')+ws[hits[1]][1],3) if len(hits)>1 else E[f'b{n}']+1.5
SC=[0]+[round(st(i)-0.15,3) for i in ['V1','S1','S2','S3','S4','C1','E1','E2']]
SC[2]=round(st('S1')-1.4,3);SC[3]=round(st('S2')-1.4,3);SC[4]=round(st('S3')-1.4,3);SC[5]=round(st('S4')-1.4,3)
def pcm(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True);return np.frombuffer(r.stdout,np.int16).astype(float)/32768
env=np.zeros(N)
env2=np.zeros(N)
for i in IDS:
    tgt=env2 if i.startswith('S') else env
    x=pcm(f'{D}/vo/{i}.wav');hop=16000//FPS
    for k in range(len(x)//hop):
        f=int(L[i]['st']*FPS)+k
        if f<N:tgt[f]=max(tgt[f],np.sqrt(np.mean(x[k*hop:(k+1)*hop]**2)))
env=np.clip((env-0.012)/0.09,0,1);env=np.convolve(env,[0.25,0.5,0.25],'same');env2=np.clip((env2-0.012)/0.09,0,1);env2=np.convolve(env2,[0.25,0.5,0.25],'same')
json.dump({'T':T,'N':N,'FPS':FPS,'L':L,'E':E,'SC':SC,'mouth':[round(v,2) for v in env],'mouth2':[round(v,2) for v in env2]},open(f'{D}/tl.json','w'),ensure_ascii=False)
print('T',T,'SC',SC)
ins=sum([['-i',f'{D}/vo/{i}.wav'] for i in IDS],[]);fc=[];xs=[]
for j,i in enumerate(IDS):
    ms=int(L[i]['st']*1000);fc.append(f'[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.4,adelay={ms}|{ms}[x{j}]');xs.append(f'[x{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(IDS)}:normalize=0,apad,atrim=0:{T}[voice]")
sfx=[(s,'wh') for s in SC[1:]]+[(SC[k]+0.5,'clap') for k in range(2,6)]+[(E[f'b{n}'],'pop') for n in range(1,5)]+[(E[f'r{n}'],'pop') for n in range(1,5)]+[(E['cd']+k,'tick') for k in range(3)]+[(E['fol'],'pop'),(E['bye'],'ding')]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.3"
    elif kind=='pop':src="aevalsrc='0.3*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='clap':src="anoisesrc=color=white:d=0.09:a=0.9,highpass=f=900,afade=t=out:st=0.005:d=0.08,volume=0.7"
    elif kind=='tick':src="aevalsrc='0.35*sin(2*PI*1000*t)*exp(-40*t)':s=48000:d=0.15"
    elif kind=='buzz':src="aevalsrc='0.16*sgn(sin(2*PI*140*t))':s=48000:d=0.5,lowpass=f=1800,afade=t=out:st=0.38:d=0.1"
    elif kind=='thump':src="aevalsrc='0.6*sin(2*PI*(90-40*t)*t)*exp(-9*t)':s=48000:d=0.5"
    else:src="aevalsrc='0.3*sin(2*PI*1320*t)*exp(-6*t)+0.22*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[voice][dg]amix=inputs=2:normalize=0,afade=t=in:d=0.2,afade=t=out:st={T-1.2}:d=1.2,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

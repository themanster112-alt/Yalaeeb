import json,subprocess,numpy as np
D='/home/user/letters/confuse2';FPS=30
IDS=[l.split('\t')[0] for l in open(f'{D}/lines.tsv',encoding='utf8')]
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
GAP={'P2':0.4,'V1':0.9,'I1':0.6,'A1':1.0,'A2':0.6,'A3':0.5,'B1':1.0,'B2':0.6,'B3':0.6,'C1':1.0,'C2':0.6,'C3':0.6,'T1':1.0,'T2':0.4,'T3':0.5,'T4':0.5,'C4':1.1,'Q1':0.6,'Q2':1.0,'C5':4.0,'E1':0.9,'E2':0.6}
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
E={'wr':fw('P1',"I'm"),'why':st('P2'),'ser':fw('V1','Welcome'),'i0':st('I1'),'ia':fw('I1','I',0),'ib':fw('I1',"I'm"),'ic':fw('I1',"I'd"),
 'a1':fw('A1','finished'),'a1m':fw('A1','خلّصت'),'a2':st('A2'),'a3':st('A3'),'a3e':fw('A3','E'),
 'b1':fw('B1','finished'),'b1m':fw('B1','خلصت'),'b1s':fw('B1','حالتي'),'b2':st('B2'),'b3':st('B3'),'b3w':fw('B3','with'),
 'c1':fw('C1','like'),'c1m':fw('C1','بحب'),'c2':st('C2'),'c3':st('C3'),'c3t':fw('C3','to'),
 't2':st('T2'),'t3':st('T3'),'t4':st('T4'),'c4':st('C4'),'q1':st('Q1'),'q2':st('Q2'),'cd':round(en('Q2')+0.4,3),'cm':st('C5'),
 'fol':fw('E1','Follow'),'shr':fw('E1','وتشاركوا'),'bye':st('E2')}
SC=[0]+[round(st(i)-0.15,3) for i in ['V1','A1','B1','C1','T1','C4','E1','E2']]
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
ins=sum([['-i',f'{D}/vo/{i}.wav'] for i in IDS],[]);fc=[];xs=[]
for j,i in enumerate(IDS):
    ms=int(L[i]['st']*1000);fc.append(f'[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.4,adelay={ms}|{ms}[x{j}]');xs.append(f'[x{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(IDS)}:normalize=0,apad,atrim=0:{T}[voice]")
sfx=[(s,'wh') for s in SC[1:]]+[(E[k],'pop') for k in ['ia','ib','ic','a1m','b1m','b1s','c1m','b3w','c3t','a3e','t2','t3','t4']]+[(E[k],'ding') for k in ['a2','b2','c2']]+[(en('P1'),'pop')]+[(E['cd']+k,'tick') for k in range(3)]+[(E['fol'],'pop'),(E['bye'],'ding')]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.3"
    elif kind=='pop':src="aevalsrc='0.3*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='tick':src="aevalsrc='0.35*sin(2*PI*1000*t)*exp(-40*t)':s=48000:d=0.15"
    elif kind=='buzz':src="aevalsrc='0.16*sgn(sin(2*PI*140*t))':s=48000:d=0.5,lowpass=f=1800,afade=t=out:st=0.38:d=0.1"
    elif kind=='thump':src="aevalsrc='0.6*sin(2*PI*(90-40*t)*t)*exp(-9*t)':s=48000:d=0.5"
    else:src="aevalsrc='0.3*sin(2*PI*1320*t)*exp(-6*t)+0.22*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[voice][dg]amix=inputs=2:normalize=0,afade=t=in:d=0.2,afade=t=out:st={T-1.2}:d=1.2,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

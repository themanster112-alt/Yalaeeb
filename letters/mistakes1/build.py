import json,subprocess,numpy as np
D='/home/user/letters/mistakes1';FPS=30
IDS=[l.split('\t')[0] for l in open(f'{D}/lines.tsv',encoding='utf8')]
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
GAP={'P0':0.8,'P1':0.35,'H':1.0,'V1':0.6,'A1':0.8,'AX':0.35,'A2':0.7,'B1':1.2,'BX':0.3,'B2':0.7,'C1':1.2,'CX':0.3,'C2':0.7,'R1':1.2,'R2':0.4,'CH':1.2,'E1':4.2,'E2':0.6}
L={};t=1.4
for k,i in enumerate(IDS):
    d=dur(i);t+=GAP.get(i,0.4) if k else 0
    L[i]={'st':round(t,3),'d':d,'words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+2.0,2);N=int(T*FPS)
def st(i):return L[i]['st']
def en(i):return round(L[i]['st']+L[i]['d'],3)
def fw(i,sub,n=0):
    ws=L[i]['words'];hits=[k for k,w in enumerate(ws) if sub in w[0]]
    return round(L[i]['st']+ws[hits[n]][1],3)
E={'p0':st('P0'),'psyl':[round(st('P0')+w[1],3) for w in L['P0']['words']],'bad':st('P1'),'hk':st('H'),'ser':fw('V1','Easy'),'chq':fw('CH','أي'),'cm':fw('CH','اكتبولنا'),'cd':round(en('CH')+0.3,3),'fol':fw('E1','تابعونا'),'bye':st('E2')}
for p in 'ABC':
    E[p+'0']=st(p+'1');E[p+'x']=st(p+'X');E[p+'ok']=fw(p+'2','الصح')+0.0;E[p+'w']=round(L[p+'2']['st']+[w for w in L[p+'2']['words'] if any(c.isascii() and c.isalpha() for c in w[0])][0][1],3);E[p+'sl']=fw(p+'2','حرف')
    E[p+'syl']=[round(st(p+'X')+w[1],3) for w in L[p+'X']['words']]
E['rev']=[round(st('R2')+w[1],3) for w in L['R2']['words']];E['r0']=st('R1')
SC=[0]+[round(st(i)-0.15,3) for i in ['H','V1','A1','B1','C1','R1','CH','E1','E2']]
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
sfx=[(s,'wh') for s in SC[1:]]+[(E['hk']+0.05,'thump'),(E['bad']-0.03,'buzz'),(0.6,'pop')]+[(E[p+'x']-0.05,'buzz') for p in 'ABC']+[(E[p+'w'],'ding') for p in 'ABC']+[(E[p+'sl'],'pop') for p in 'ABC']+[(E[p+'0']+0.1,'pop') for p in 'ABC']+[(r,'pop') for r in E['rev']]+[(E['cd']+k,'tick') for k in range(3)]+[(E['fol'],'pop'),(E['bye'],'ding')]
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

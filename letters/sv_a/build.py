import json,subprocess,numpy as np
D='/home/user/letters/sv_a';FPS=30
IDS=[l.split('\t')[0] for l in open(f'{D}/lines.tsv',encoding='utf8')]
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
L={};t=0.5
for k,i in enumerate(IDS):
    t+=0 if k==0 else (0.7 if i in('V01','V02','V03','V04','V07','V09','V12','V13','V15') else 0.5 if i in('V06','V11') else 0.4)
    d=dur(i);L[i]={'st':round(t,3),'d':d,'words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+2.2,2);N=int(T*FPS)
def wt(i,k):return round(L[i]['st']+L[i]['words'][k][1],3)
def st(i):return L[i]['st']
def fw(i,sub,n=0):
    ws=L[i]['words'];hits=[k for k,w in enumerate(ws) if sub in w[0]]
    return round(L[i]['st']+ws[hits[n]][1],3)
E={'logo0':round(st('V01')+0.1,3),'hk':st('V00'),'vow':fw('V02','vowels'),'read':fw('V02','قراءة'),'svs':fw('V03','Short'),'aA':fw('V04','A'),'nm':fw('V05','اسمه'),'snd':fw('V05','صوته…'),
 'l0':fw('V06','أَ',0),'l1':fw('V06','أَ',1),'l2':fw('V06','أَ',2),'mv':st('V07'),'ant':fw('V08','نملة'),'fing':fw('V08','حرّكوا'),'m0':fw('V08','أَ',0),'m1':fw('V08','أَ',1),'m2':fw('V08','أَ',2),
 'wh':st('V09'),'note':fw('V11','أَ'),'turn':st('V12'),'cm':st('V13'),'fol':fw('V14','Follow'),'shr':fw('V14','وتشاركوا'),'bye':st('V15')}
for k in range(5):E[f'w{k}']=round(st('V10')+L['V10']['words'][k][1],3)
SC=[0]+[round(st(i)-0.15,3) for i in ['V01','V02','V03','V04','V07','V09','V12','V13','V15']]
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
fc.append(f"{''.join(xs)}amix=inputs={len(IDS)}:normalize=0,apad,atrim=0:{T},asplit[voice][sc]")
sfx=[(s,'wh') for s in SC[1:]]+[(E[k],'pop') for k in ('vow','read','svs','aA','nm','snd','l0','l1','l2','m0','m1','m2','w0','w1','w2','w3','w4','cm','fol','shr')]+[(E['note'],'ding'),(E['bye'],'ding')]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.3"
    elif kind=='pop':src="aevalsrc='0.32*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='tick':src="aevalsrc='0.35*sin(2*PI*1000*t)*exp(-40*t)':s=48000:d=0.15"
    else:src="aevalsrc='0.3*sin(2*PI*1320*t)*exp(-6*t)+0.22*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
n=len(IDS)
fc.append(f"[{n}:a]volume=0.14,aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{T}[g];[g][sc]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=400[gd];[gd][voice][dg]amix=inputs=3:normalize=0,afade=t=in:d=0.3,afade=t=out:st={T-1.5}:d=1.5,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-stream_loop','-1','-i','/home/user/castle/ep/music/m1.mp3','-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

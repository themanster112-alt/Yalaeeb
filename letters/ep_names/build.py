import json,subprocess,numpy as np
D='/home/user/letters/ep_names';FPS=30
IDS=[l.split('\t')[0] for l in open(f'{D}/lines.tsv',encoding='utf8')]
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
L={};t=0.5
for k,i in enumerate(IDS):
    t+=0 if k==0 else (0.55 if i in('F02','F05','F06','F09','F10','F11','F13') else 0.35)
    d=dur(i);L[i]={'st':round(t,3),'d':d,'words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+2.2,2);N=int(T*FPS)
def wt(i,k):return round(L[i]['st']+L[i]['words'][k][1],3)
def st(i):return L[i]['st']
def fw(i,sub,n=0):
    ws=L[i]['words'];hits=[k for k,w in enumerate(ws) if sub in w[0]]
    return round(L[i]['st']+ws[hits[n]][1],3)
E={'logo0':0.25,'warn':fw('F02','خطأ'),'hard':fw('F02','صعوبة'),'abc':fw('F02','حافظ'),'nm':fw('F03','أسماء'),'snd':fw('F03','أصواتها'),
   'q':fw('F04','الفرق'),'q2':fw('F04','لازم'),'disc':st('F05'),
   'r1':st('F06'),'n1':fw('F06','إيه'),'s1':fw('F06','أَ'),'w1':fw('F06','Apple'),
   'r2':st('F07'),'n2':fw('F07','بي'),'s2':fw('F07','بْ'),'w2':fw('F07','Ball'),
   'r3':st('F08'),'n3':fw('F08','سي'),'s3':fw('F08','كْ'),'w3':fw('F08','Cat'),
   'd1':fw('F09','الفرق'),'d2':fw('F09','ثاني'),'b1':fw('F10','أصوات'),'b2':fw('F10','يدمج'),'b3':fw('F10','كلمات'),
   'qq':fw('F11','سؤال'),'cm':fw('F11','احكولنا'),'st1':fw('F12','خطوة'),'fol':fw('F12','تابعوني'),'brk':fw('F12','لنكسر'),'fin':st('F13')}
SC=[0]+[round(st(i)-0.15,3) for i in ['F02','F03','F04','F05','F06','F09','F10','F11','F12','F13']]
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
sfx=[(s,'wh') for s in SC[1:]]+[(E[k],'pop') for k in E if k not in('logo0','fin','disc','r1','r2','r3')]+[(E['fin'],'ding')]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.3"
    elif kind=='pop':src="aevalsrc='0.32*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    else:src="aevalsrc='0.3*sin(2*PI*1320*t)*exp(-6*t)+0.22*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
n=len(IDS)
fc.append(f"[{n}:a]volume=0.14,aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{T}[g];[g][sc]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=400[gd];[gd][voice][dg]amix=inputs=3:normalize=0,afade=t=in:d=0.3,afade=t=out:st={T-1.5}:d=1.5,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-stream_loop','-1','-i','/home/user/castle/ep/music/m1.mp3','-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

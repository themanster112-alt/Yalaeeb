# timeline + lip envelope + audio mix for the letter-A reel
import json,subprocess,numpy as np,sys
D='/home/user/letters/a_short';FPS=30
IDS=[l.split('\t')[0] for l in open(f'{D}/lines.tsv',encoding='utf8')]
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
GAP={'L2':0.45,'L3':0.5,'L4':0.3,'L5':0.55,'L6':0.5,'L7':0.4}
L={};t=0.6
for i in IDS:
    t+=GAP.get(i,0);d=dur(i);L[i]={'st':round(t,3),'d':d,'words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+1.8,2);N=int(T*FPS)
def wt(i,k):return round(L[i]['st']+L[i]['words'][k][1],3)
E={'A1':wt('L1',4),'A2':wt('L2',1),'fat':wt('L2',5),'fatL':wt('L2',7),'fing':wt('L4',1),
   'a1':wt('L4',6),'a2':wt('L4',7),'a3':wt('L4',8),
   'w0':wt('L5',0),'m0':wt('L5',1),'w1':wt('L5',2),'m1':wt('L5',3),'w2':wt('L5',4),'m2':wt('L5',5),'w3':wt('L5',6),'m3':wt('L5',7),
   'brav':wt('L6',0),'A6':wt('L6',5),'cmt':wt('L7',7)}
SC=[0,L['L2']['st']-0.15,L['L3']['st']-0.2,L['L5']['st']-0.2,L['L6']['st']-0.2,L['L7']['st']-0.2]
# lip envelope
def pcm(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True);return np.frombuffer(r.stdout,np.int16).astype(float)/32768
env=np.zeros(N)
for i in IDS:
    x=pcm(f'{D}/vo/{i}.wav');hop=16000//FPS
    for k in range(len(x)//hop):
        f=int((L[i]['st'])*FPS)+k
        if f<N: env[f]=max(env[f],np.sqrt(np.mean(x[k*hop:(k+1)*hop]**2)))
env=np.clip((env-0.012)/0.09,0,1);env=np.convolve(env,[0.25,0.5,0.25],'same')
json.dump({'T':T,'N':N,'FPS':FPS,'L':L,'E':E,'SC':SC,'mouth':[round(v,2) for v in env]},open(f'{D}/tl.json','w'),ensure_ascii=False)
print('T',T,'scenes',[round(s,2) for s in SC]);print(E)
if len(sys.argv)>1 and sys.argv[1]=='audio':
    ins=sum([['-i',f'{D}/vo/{i}.wav'] for i in IDS],[]);fc=[];xs=[]
    for j,i in enumerate(IDS):
        ms=int(L[i]['st']*1000);fc.append(f'[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.5,adelay={ms}|{ms}[x{j}]');xs.append(f'[x{j}]')
    fc.append(f"{''.join(xs)}amix=inputs={len(IDS)}:normalize=0,apad,atrim=0:{T},asplit[voice][sc]")
    sfx=[(s,'wh') for s in SC[1:]]+[(E[k],'pop') for k in ['A1','A2','fat','a1','a2','a3','w0','w1','w2','w3','A6','cmt']]+[(E['brav'],'ding')]
    ds=[]
    for j,(a,kind) in enumerate(sfx):
        ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
        if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.4"
        elif kind=='pop':src="aevalsrc='0.4*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
        else:src="aevalsrc='0.3*sin(2*PI*1320*t)*exp(-6*t)+0.22*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
        fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
    fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
    n=len(IDS)
    fc.append(f"[{n}:a]volume=0.16,aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{T}[g];[g][sc]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=400[gd];[gd][voice][dg]amix=inputs=3:normalize=0,afade=t=in:d=0.3,afade=t=out:st={T-1.2}:d=1.2,alimiter=limit=0.95[ao]")
    subprocess.run(['ffmpeg','-v','error','-y',*ins,'-stream_loop','-1','-i','/home/user/castle/ep/music/m1.mp3','-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

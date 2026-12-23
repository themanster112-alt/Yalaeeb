import numpy as np,subprocess,sys
SR=48000;T=31.6
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;return np.frombuffer(r,np.float32).astype(float)
def tempo(x,k):
    if k<=1: return x
    open('/tmp/claude-0/s/719181270319/scratchpad/t.raw','wb').write(x.astype(np.float32).tobytes())
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/claude-0/s/719181270319/scratchpad/t.raw','-af',f'atempo={k}','-f','f32le','-'],capture_output=True).stdout;return np.frombuffer(r,np.float32).astype(float)
N=int(T*SR);t=np.arange(N)/SR
# music: soft pad + plucked arpeggio, C G Am F, 96 bpm
bt=60/96;ch=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]];mus=np.zeros(N)
hz=lambda m:440*2**((m-69)/12)
bar=4*bt
for b in range(int(T/bar)+1):
    c=ch[b%4];s0=int(b*bar*SR);s1=min(N,int((b+1)*bar*SR))
    if s0>=N:break
    tt=np.arange(s1-s0)/SR;env=np.minimum(1,tt/0.4)*np.minimum(1,(bar-tt)/0.4)
    for m in c: mus[s0:s1]+=0.05*env*(np.sin(2*np.pi*hz(m-12)*tt)+0.3*np.sin(2*np.pi*hz(m)*tt))
    for k in range(8):
        a=int((b*bar+k*bt/2)*SR)
        if a>=N:break
        m=c[[0,1,2,1,0,2,1,2][k]]+12;L=min(N-a,int(0.6*SR));tt=np.arange(L)/SR
        mus[a:a+L]+=0.06*np.exp(-tt*7)*(np.sin(2*np.pi*hz(m)*tt)+0.4*np.sin(4*np.pi*hz(m)*tt))
mus*=0.55*np.minimum(1,t/1.0)*np.clip((T-t)/1.5,0,1)
voice=np.zeros(N)
fit={'M1':3.7,'M2':4.75,'M3':4.75,'M4':4.75,'M5':4.75,'M6':2.65,'M7':4.3}
tag=sys.argv[1]
for ln in open('lines.tsv',encoding='utf8'):
    i,st,_=ln.rstrip('\n').split('\t');st=float(st)+(0.2 if i=='M7' else 0)
    x=load(f'vo/{tag}_{i}.wav');k=len(x)/SR/fit[i]
    if k>1:x=tempo(x,k)
    a=int(st*SR);voice[a:a+len(x)]+=x[:N-a]
# duck music under voice
env=np.convolve(np.abs(voice),np.ones(4800)/4800,'same');duck=1-0.55*np.clip(env/0.03,0,1)
sfx=np.zeros(N)
for s in [4,9,14,19,24,27]:
    a=int((s-0.15)*SR);L=int(0.35*SR);tt=np.arange(L)/SR;nz=np.random.default_rng(s).standard_normal(L)
    w=np.convolve(nz,np.ones(30)/30,'same')*np.sin(np.pi*tt/0.35)**2*0.18;sfx[a:a+L]+=w
a=int(24.15*SR);L=int(1.2*SR);tt=np.arange(L)/SR;sfx[a:a+L]+=0.16*np.exp(-tt*4)*(np.sin(2*np.pi*1320*tt)+0.5*np.sin(2*np.pi*1980*tt))
out=voice+mus*duck*(0 if 'nomusic' in sys.argv else 1)+sfx
out=out/max(1,np.abs(out).max()/0.95)
open('/tmp/claude-0/s/719181270319/scratchpad/o.raw','wb').write(out.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/claude-0/s/719181270319/scratchpad/o.raw','-ac','2',f'mix_{tag}.wav'],check=True);print('ok',tag)

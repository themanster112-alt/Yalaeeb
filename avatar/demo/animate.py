import numpy as np, wave, os, math, subprocess
from PIL import Image, ImageFilter
FPS=30; DUR=18.0; T0=292.5; N=int(DUR*FPS)
DINGS=[294.496-T0,301.746-T0,306.496-T0]
w=wave.open('voice.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.0; sr=w.getframerate()
hop=sr//FPS; rms=np.array([np.sqrt(np.mean(a[i*hop:(i+1)*hop]**2)+1e-9) for i in range(N)])
db=20*np.log10(rms); talk=db>-38
lvl=np.where(db>-22,2,np.where(db>-32,1,0))*talk
# smooth: avoid single-frame flicker
for i in range(1,N-1):
    if lvl[i-1]==lvl[i+1]!=lvl[i]: lvl[i]=lvl[i-1]
env=np.convolve(np.clip((db+40)/25,0,1),np.ones(4)/4,'same')
H=380  # avatar height on screen
def prep(path):
    im=Image.open(path).convert('RGBA'); s=H/610; im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    A=im.getchannel('A'); pad=14
    big=Image.new('RGBA',(im.width+2*pad,im.height+2*pad),(0,0,0,0))
    Ab=Image.new('L',big.size,0); Ab.paste(A,(pad,pad))
    stroke=Ab.filter(ImageFilter.MaxFilter(9))
    shadow=Ab.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(6))
    out=Image.new('RGBA',big.size,(0,0,0,0))
    out.paste(Image.new('RGBA',big.size,(0,0,0,150)),(4,6),shadow)
    out.paste(Image.new('RGBA',big.size,(255,255,255,255)),(0,0),stroke)
    out.alpha_composite(im,(pad,pad)); return out
S={}
for p in ['idle','cheer']:
    for m in range(3):
        for b in ['','_b']:
            f=f'../p/{p}_m{m}{b}.png'
            if os.path.exists(f): S[(p,m,b)]=prep(f)
CW,CH=460,470
os.makedirs('fr',exist_ok=True)
rng=np.random.default_rng(3); blinks=set(); t=1.0
while t<DUR: blinks.update(range(int(t*FPS),int(t*FPS)+4)); t+=rng.uniform(2.5,4.5)
for i in range(N):
    t=i/FPS; pose='idle'; hop=0
    for d in DINGS:
        if d-0.05<=t<d+1.8: pose='cheer'; u=(t-d)/0.45; hop=max(0,math.sin(math.pi*min(u,1)))*40 if u<1 else 0
    m=int(lvl[i]); b='_b' if (i in blinks and (pose,m,'_b') in S) else ''
    sp=S[(pose,m,b)]
    bob=env[i]*8*abs(math.sin(t*9)) + 3*math.sin(t*2.2)   # talking bob + breathing
    sq=1+0.025*env[i]*math.sin(t*9)
    sp2=sp.resize((round(sp.width/sq),round(sp.height*sq)),Image.BILINEAR)
    c=Image.new('RGBA',(CW,CH),(0,0,0,0))
    c.alpha_composite(sp2,((CW-sp2.width)//2, int(CH-sp2.height-bob-hop)))
    c.save(f'fr/{i:04d}.png')
print('frames',N,'talk%',talk.mean())

# Mix: VO (loudness-matched per line) + music bed (ducked) + answer SFX -> mix.wav
import json,subprocess,re
P=json.load(open('plan.json')); T=P['TOTAL']; GAME0=P['GAME0']
pieces=P['pieces']; fr=P['freezes']
def out(tr):
    o=GAME0
    for a,b,sp in pieces:
        if tr<=a: break
        o+=(min(tr,b)-a)/sp
    return o+sum(d for f,d in fr if f<tr)
def lufs(f):
    s=subprocess.run(['ffmpeg','-nostats','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',s)[-1])
OK=[25.1,38.8,56.3,72.2,89.7,109.7,131.3,147.6,198.5,264.0,361.6,382.3,473.3,508.4,554.4,567.7,579.7,176.0,247.1]
BAD=[165.9,221.7,237.6,281.8,309.2,337.4,492.5,524.3,543.4]
BOOM=[423.1,453.7]
inputs=['-i','music/bed.wav']; fc=[]; xs=[]
for j,(i,st,d) in enumerate(P['placed']):
    g=-16.5-lufs(f'vo/{i}.wav'); inputs+=['-i',f'vo/{i}.wav']; ms=int(st*1000)
    fc.append(f'[{j+1}:a]volume={g:.2f}dB,adelay={ms}|{ms}[v{j}]'); xs.append(f'[v{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(xs)}:normalize=0,apad,atrim=0:{T:.3f},asplit[voice][sc]")
sfx=[]
def add(expr,d,t,k):
    ms=int(out(t)*1000); fc.append(f"aevalsrc='{expr}':s=48000:d={d},aformat=channel_layouts=stereo,adelay={ms}|{ms}[s{k}]"); sfx.append(f'[s{k}]')
k=0
for t in OK: add('0.30*sin(2*PI*1320*t)*exp(-7*t)+0.22*sin(2*PI*1980*t)*exp(-9*t)',0.6,t,k); k+=1
for t in BAD: add('0.28*sin(2*PI*(180-60*t)*t)*exp(-3*t)+0.12*sin(2*PI*(270-90*t)*t)*exp(-3*t)',0.7,t,k); k+=1
for t in BOOM: add('0.45*sin(2*PI*(90-40*t)*t)*exp(-4*t)+0.15*(random(0)-0.5)*exp(-8*t)+0.25*sin(2*PI*1320*t)*exp(-6*t)',1.0,t,k); k+=1
fc.append(f"{''.join(sfx)}amix=inputs={len(sfx)}:normalize=0,apad,atrim=0:{T:.3f}[fx]")
fc.append(f"[0:a]volume=0.20,atrim=0:{T:.3f},afade=t=in:d=1.5[m];[m][sc]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=500[md];[md][voice][fx]amix=inputs=3:normalize=0,afade=t=out:st={T-1.5:.3f}:d=1.5,alimiter=limit=0.95[ao]")
open('fc_audio.txt','w').write(';'.join(fc))
subprocess.run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex_script','fc_audio.txt','-map','[ao]','-ar','48000','-ac','2','mix.wav'],check=True)
print('mix ok',T)

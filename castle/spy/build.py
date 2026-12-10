import subprocess
caps=[('hook',0,4.84),('r1',4.84,13.133),('rev1',13.133,17.516),('r2',17.516,26.916),('rev2',26.916,31.049),('r3',31.049,37.46),('ask',37.46,99),('promo',40.0,99),
      ('cd3',10.133,11.133),('cd2',11.133,12.133),('cd1',12.133,13.133),('cd3',23.916,24.916),('cd2',24.916,25.916),('cd1',25.916,26.916)]
vo=[('L1',0.15),('L2',4.84),('L3',13.48),('L4',17.67),('L5',27.27),('L6',31.2),('L7',37.46)]
ticks=[10.133,11.133,12.133,23.916,24.916,25.916]; dings=[13.28,27.02]
a=['ffmpeg','-v','error','-y','-i','joined.mp4']
for c,_,_ in caps: a+=['-i',f'ov/{c}.png']
for v,_ in vo: a+=['-i',f'vo/{v}.wav']
nt=len(caps)+len(vo)+1
a+=['-f','lavfi','-t','0.25','-i','aevalsrc=0.6*sin(2*PI*1400*t)*exp(-30*t)|0.6*sin(2*PI*1400*t)*exp(-30*t):s=48000']
a+=['-f','lavfi','-t','1.2','-i','aevalsrc=0.5*(sin(2*PI*1568*t)+0.6*sin(2*PI*2349*t))*exp(-5*t)*(1-exp(-200*t))|0.5*(sin(2*PI*1568*t)+0.6*sin(2*PI*2349*t))*exp(-5*t)*(1-exp(-200*t)):s=48000']
fc=[];prev='0:v'
for i,(c,s,e) in enumerate(caps):
    out='v' if i==len(caps)-1 else f'o{i}'
    fc.append(f"[{prev}][{i+1}:v]overlay=enable='between(t,{s},{e})'[{out}]");prev=out
b=len(caps)+1;mix=''
for j,(v,t) in enumerate(vo):
    ms=int(t*1000);fc.append(f"[{b+j}:a]volume=1.3,adelay={ms}|{ms}[w{j}]");mix+=f'[w{j}]'
fc.append(f"[{nt}:a]asplit={len(ticks)}"+''.join(f'[t{k}]' for k in range(len(ticks))))
for k,t in enumerate(ticks):
    ms=int(t*1000);fc.append(f"[t{k}]adelay={ms}|{ms}[tt{k}]");mix+=f'[tt{k}]'
fc.append(f"[{nt+1}:a]asplit=2[d0][d1]")
for k,t in enumerate(dings):
    ms=int(t*1000);fc.append(f"[d{k}]adelay={ms}|{ms}[dd{k}]");mix+=f'[dd{k}]'
n=len(vo)+len(ticks)+len(dings)
fc.append(f"{mix}amix=inputs={n}:normalize=0,apad[fx]")
fc.append("[fx]asplit[fxo][sc]")
fc.append("[0:a]volume=1.4[g]")
fc.append("[g][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[gd]")
fc.append("[gd][fxo]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]")
a+=['-filter_complex',';'.join(fc),'-map','[v]','-map','[a]','-t','44.5','-c:v','libx264','-preset','slow','-crf','20','-pix_fmt','yuv420p','-r','60','-c:a','aac','-b:a','192k','-movflags','+faststart','/home/user/castle/abtal_spy_reel.mp4']
subprocess.run(a,check=True)

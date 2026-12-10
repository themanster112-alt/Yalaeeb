import subprocess
caps=[('hook',0,3.3),('vs',3.3,8.1),('wrong',8.1,10.5),('steal',10.5,13.9),('dbl',13.9,16.9),('win',16.9,20.8),('ask',20.8,99),('promo',16.9,99)]
vo=[('L1',0.15),('L2',3.45),('L3',8.2),('L4',10.6),('L5',14.1),('L6',17.2),('L7',20.9)]
dings=[11.9,14.45,17.0]; T=24.4
a=['ffmpeg','-v','error','-y','-i','joined.mp4']
for c,_,_ in caps: a+=['-i',f'ov/{c}.png']
for v,_ in vo: a+=['-i',f'vo/{v}.wav']
nd=len(caps)+len(vo)+1
a+=['-f','lavfi','-t','1.2','-i','aevalsrc=0.5*(sin(2*PI*1568*t)+0.6*sin(2*PI*2349*t))*exp(-5*t)*(1-exp(-200*t))|0.5*(sin(2*PI*1568*t)+0.6*sin(2*PI*2349*t))*exp(-5*t)*(1-exp(-200*t)):s=48000']
fc=[];prev='0:v'
for i,(c,s,e) in enumerate(caps):
    out='v' if i==len(caps)-1 else f'o{i}'
    fc.append(f"[{prev}][{i+1}:v]overlay=enable='between(t,{s},{e})'[{out}]");prev=out
b=len(caps)+1;mix=''
for j,(v,t) in enumerate(vo):
    ms=int(t*1000);fc.append(f"[{b+j}:a]volume=1.3,adelay={ms}|{ms}[w{j}]");mix+=f'[w{j}]'
fc.append(f"[{nd}:a]asplit={len(dings)}"+''.join(f'[d{k}]' for k in range(len(dings))))
for k,t in enumerate(dings):
    ms=int(t*1000);fc.append(f"[d{k}]volume=0.7,adelay={ms}|{ms}[dd{k}]");mix+=f'[dd{k}]'
fc.append(f"{mix}amix=inputs={len(vo)+len(dings)}:normalize=0,apad[fx]")
fc.append("[fx]asplit[fxo][sc]")
fc.append("[0:a]volume=1.4[g]")
fc.append("[g][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[gd]")
fc.append(f"[gd][fxo]amix=inputs=2:normalize=0:duration=first,afade=t=out:st={T-0.6}:d=0.6,alimiter=limit=0.95[a]")
a+=['-filter_complex',';'.join(fc),'-map','[v]','-map','[a]','-t',str(T),'-c:v','libx264','-preset','slow','-crf','20','-pix_fmt','yuv420p','-r','60','-c:a','aac','-b:a','192k','-movflags','+faststart','/home/user/castle/abtal_ahmad_story.mp4']
subprocess.run(a,check=True)

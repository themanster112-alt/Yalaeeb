import subprocess
caps=[('c1',0,3.0),('c2',3.0,5.6),('c3',5.6,8.03),('c4',8.03,10.93),('c5',10.93,15.25),('c6',15.25,17.3),('c7',17.3,19.5),('c8',19.5,20.9),('fact',20.9,26.6),('end',26.6,99)]
vo=[('V1',0.12),('V2',3.1),('V3',8.1),('V4',11.0),('V5',15.15),('V6',19.6),('V7',21.1),('V8',26.8)]
T=29.8
a=['ffmpeg','-nostdin','-v','error','-y','-i','joined.mp4']
for c,_,_ in caps: a+=['-i',f'ov/{c}.png']
for v,_ in vo: a+=['-i',f'vo/{v}.wav']
fc=[];prev='0:v'
for i,(c,s,e) in enumerate(caps):
    out='v' if i==len(caps)-1 else f'o{i}'
    fc.append(f"[{prev}][{i+1}:v]overlay=enable='between(t,{s},{e})'[{out}]");prev=out
b=len(caps)+1;mix=''
for j,(v,t) in enumerate(vo):
    ms=int(t*1000);fc.append(f"[{b+j}:a]volume=1.3,adelay={ms}|{ms}[w{j}]");mix+=f'[w{j}]'
fc.append(f"{mix}amix=inputs={len(vo)}:normalize=0,apad[fx]")
fc.append("[fx]asplit[fxo][sc]")
fc.append("[0:a]volume=1.2[g]")
fc.append("[g][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[gd]")
fc.append(f"[gd][fxo]amix=inputs=2:normalize=0:duration=first,afade=t=out:st={T-0.6}:d=0.6,alimiter=limit=0.95[a]")
a+=['-filter_complex',';'.join(fc),'-map','[v]','-map','[a]','-t',str(T),'-c:v','libx264','-preset','slow','-crf','20','-pix_fmt','yuv420p','-r','60','-c:a','aac','-b:a','192k','-movflags','+faststart','/home/user/messi/ya_laeeb_messi_rosario.mp4']
subprocess.run(a,check=True)

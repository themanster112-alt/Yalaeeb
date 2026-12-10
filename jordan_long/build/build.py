import json,subprocess
from segs import total
T=round(total(),3)
cues=json.load(open('cues.json')); placed=json.load(open('placed.json')); dings=json.load(open('dings.json'))
inp=['-i','base.mkv']; fc=[]; v='[0:v]'
for k,(id,a,b) in enumerate(cues,1):
    inp+=['-i',f'ov/{id}.png']
    fc.append(f"{v}[{k}:v]overlay=0:0:enable='between(t,{a},{b})'[v{k}]"); v=f'[v{k}]'
n=len(cues)+1
vo=[]
for j,(id,s,d) in enumerate(placed):
    inp+=['-i',f'vo/{id}.wav']; ms=int(s*1000)
    fc.append(f"[{n+j}:a]volume=1.6,adelay={ms}|{ms}[x{j}]"); vo.append(f'[x{j}]')
fc.append(f"{''.join(vo)}amix=inputs={len(vo)}:normalize=0:dropout_transition=0,apad,atrim=0:{T},asplit[voice][sc]")
dl=[]
for j,t in enumerate(dings):
    ms=int(t*1000)
    fc.append(f"aevalsrc='0.35*sin(2*PI*1320*t)*exp(-7*t)+0.25*sin(2*PI*1980*t)*exp(-9*t)':s=48000:d=0.6,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]"); dl.append(f'[d{j}]')
fc.append(f"{''.join(dl)}amix=inputs={len(dl)}:normalize=0,apad,atrim=0:{T}[dings]")
fc.append(f"[0:a]volume=0.9,apad,atrim=0:{T}[g];[g][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=350[gd]")
fc.append(f"[gd][voice][dings]amix=inputs=3:normalize=0,afade=t=out:st={T-1.5}:d=1.5,alimiter=limit=0.95[aout]")
cmd=['ffmpeg','-nostdin','-v','error','-y']+inp+['-filter_complex',';'.join(fc),'-map',v,'-map','[aout]','-t',str(T),'-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-r','60','-c:a','aac','-b:a','192k','-movflags','+faststart','/home/user/jordan_long/ya_laeeb_jordan_full.mp4']
subprocess.run(cmd,check=True); print('ok')

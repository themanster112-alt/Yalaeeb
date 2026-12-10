import subprocess,os
from segs import *
os.makedirs('seg',exist_ok=True)
jobs=[('h',HOOK[0],HOOK[1],1.0,0)]+[(f'{i:02d}',a,b,sp,ENDFREEZE if i==len(SEGS)-1 else 0) for i,(a,b,sp) in enumerate(SEGS)]
lst=[]
for n,a,b,sp,fz in jobs:
    d=b-a; dur=round(d/sp+fz,3)
    vf=f"crop=2160:1216:264:0,scale=1920:1080,setsar=1,setpts=(PTS-STARTPTS)/{sp},fps=60"
    if fz: vf+=f",tpad=stop_mode=clone:stop_duration={fz}"
    at=f"atempo={sp}," if sp!=1 else ""
    cmd=['ffmpeg','-nostdin','-v','error','-y','-ss',str(a),'-t',str(d),'-i',SRC,'-filter_complex',f"[0:v]{vf}[v];[0:a]{at}aresample=48000,apad[a]",'-map','[v]','-map','[a]','-t',str(dur),'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-r','60','-c:a','pcm_s16le','-ar','48000','-ac','2',f'seg/{n}.mkv']
    subprocess.run(cmd,check=True); lst.append(f"file 'seg/{n}.mkv'")
open('list.txt','w').write('\n'.join(lst)+'\n')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i','list.txt','-c','copy','base.mkv'],check=True)
print('done', total())

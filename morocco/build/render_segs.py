import subprocess,os
from segs import *
os.makedirs('seg',exist_ok=True)
VF="crop=2160:1216:264:0,scale=1920:1080,setsar=1"
lst=[]
# intro: frozen first frame, silent
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',SRC,'-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-filter_complex',f"[0:v]trim=0:0.05,{VF},setpts=PTS-STARTPTS,fps=60,tpad=stop_mode=clone:stop_duration={INTRO}[v]",'-map','[v]','-map','1:a','-t',str(INTRO),'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-r','60','-c:a','pcm_s16le','-ar','48000','-ac','2','seg/i.mkv'],check=True)
lst.append("file 'seg/i.mkv'")
for i,(a,b,sp) in enumerate(SEGS):
    fz=ENDFREEZE if i==len(SEGS)-1 else 0; d=b-a; dur=round(d/sp+fz,3); n=f's{a:.2f}_{b:.2f}_{sp}_{fz}'
    vf=f"{VF},setpts=(PTS-STARTPTS)/{sp},fps=60"+(f",tpad=stop_mode=clone:stop_duration={fz}" if fz else "")
    at=f"atempo={sp}," if sp!=1 else ""
    if not os.path.exists(f'seg/{n}.mkv'):
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(a),'-t',str(d),'-i',SRC,'-filter_complex',f"[0:v]{vf}[v];[0:a]{at}aresample=48000,apad[a]",'-map','[v]','-map','[a]','-t',str(dur),'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-r','60','-c:a','pcm_s16le','-ar','48000','-ac','2',f'seg/{n}.mkv'],check=True)
    lst.append(f"file 'seg/{n}.mkv'"); print(n,flush=True)
open('list.txt','w').write('\n'.join(lst)+'\n')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i','list.txt','-c','copy','base.mkv'],check=True)
print('done',total())

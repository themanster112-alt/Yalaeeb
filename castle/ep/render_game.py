# Game column: raw footage cut to the plan (speeds + freezes) -> game.mkv (516x1080, 30fps, no audio)
import json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
P=json.load(open('plan.json')); SRC='/home/user/castle/src/castle_raw.mp4'; FPS=30
VF='crop=1216:2544:0:96,scale=516:1080:flags=lanczos'
fr=sorted((float(a),float(b)) for a,b in P['freezes'])
ops=[('F',0.3,P['GAME0']-P['SPLIT'])]   # menu frame held under the 3-column greeting
for a,b,sp in P['pieces']:
    cuts=[a]+[f for f,_ in fr if a<f<b]+[b]
    for u,v in zip(cuts,cuts[1:]):
        ops.append(('P',u,v,sp))
        for f,d in fr:
            if abs(f-v)<1e-6 and v<b: ops.append(('F',f,d))
    for f,d in fr:
        if abs(f-b)<1e-6: ops.append(('F',f-0.04,d))
os.makedirs('seg',exist_ok=True)
NF=[];acc=0.0
for o in ops:
    d=(o[2]-o[1])/o[3] if o[0]=='P' else o[2]
    NF.append(round((acc+d)*FPS)-round(acc*FPS)); acc+=d
def run(k):
    o=ops[k]; out=f'seg/{k:04d}.mkv'
    if o[0]=='P':
        _,u,v,sp=o
        cmd=['ffmpeg','-v','error','-y','-ss',f'{u:.3f}','-t',f'{v-u:.3f}','-i',SRC,'-vf',f'{VF},setpts=(PTS-STARTPTS)/{sp},fps={FPS},tpad=stop_mode=clone:stop_duration=1','-an']
    else:
        _,f,d=o
        cmd=['ffmpeg','-v','error','-y','-ss',f'{f:.3f}','-i',SRC,'-frames:v','1','-vf',f'{VF},loop=loop=-1:size=1,fps={FPS},trim=duration={d:.3f}','-an']
    if NF[k]<=0: return None
    subprocess.run(cmd+['-frames:v',str(NF[k]),'-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p',out],check=True)
    return out
with ThreadPoolExecutor(3) as ex: outs=list(ex.map(run,range(len(ops))))
open('seg/list.txt','w').write(''.join(f"file '{os.path.basename(x)}'\n" for x in outs if x))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','seg/list.txt','-c','copy','game.mkv'],check=True)
d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','game.mkv'],capture_output=True,text=True).stdout)
print(len(ops),'ops; game.mkv',round(d,2),'expected',round(P['TOTAL']-P['SPLIT'],2))

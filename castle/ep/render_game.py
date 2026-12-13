# Game column: raw footage cut to the plan (speeds + freezes) -> game.mkv (516x1080, 30fps, no audio)
import json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
P=json.load(open('plan.json')); SRC='/home/user/castle/src/castle_raw.mp4'; FPS=30
GW=600
# castle screens: zoom (drop status bar + sky); other screens: fit full content, pad sides with a blurred copy
VF_C=('crop=1216:2189:0:471',f'scale={GW}:1080:flags=lanczos')
VF_F=('crop=1216:2430:0:150',f'split[a][b];[a]scale={GW}:1080,boxblur=30:2,eq=brightness=-0.25[bg];[b]scale=-2:1080:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:0')
RUNS=[]
for r in open('place.py').read().split('RUNS="')[1].split('"')[0].split():
    RUNS.append((r[0],int(r[1:].split('-')[0]),int(r[1:].split('-')[1])+1))
def vf_at(t):
    for k,a,b in RUNS:
        if a<=t<b: return VF_C if (k=='C' and 2<=a and a<585) else VF_F
    return VF_F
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
SEGD=os.environ.get('SEGD','seg'); GOUT=os.environ.get('GAME','game.mkv')
os.makedirs(SEGD,exist_ok=True)
NF=[];acc=0.0
for o in ops:
    d=(o[2]-o[1])/o[3] if o[0]=='P' else o[2]
    NF.append(round((acc+d)*FPS)-round(acc*FPS)); acc+=d
def run(k):
    o=ops[k]; out=f'{SEGD}/{k:04d}.mkv'
    if o[0]=='P':
        _,u,v,sp=o
        cmd=['ffmpeg','-v','error','-y','-ss',f'{u:.3f}','-t',f'{v-u:.3f}','-i',SRC,'-vf','{0[0]},setpts=(PTS-STARTPTS)/{1},fps={2},tpad=stop_mode=clone:stop_duration=1,{0[1]}'.format(vf_at((u+v)/2),sp,FPS),'-an']
    else:
        _,f,d=o
        cmd=['ffmpeg','-v','error','-y','-ss',f'{f:.3f}','-i',SRC,'-frames:v','1','-vf','{0[0]},loop=loop=-1:size=1,fps={1},trim=duration={2:.3f},tpad=stop_mode=clone:stop_duration=1,{0[1]}'.format(vf_at(f),FPS,d),'-an']
    if NF[k]<=0: return None
    subprocess.run(cmd+['-frames:v',str(NF[k]),'-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p',out],check=True)
    return out
with ThreadPoolExecutor(3) as ex: outs=list(ex.map(run,range(len(ops))))
open(f'{SEGD}/list.txt','w').write(''.join(f"file '{os.path.basename(x)}'\n" for x in outs if x))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{SEGD}/list.txt','-c','copy',GOUT],check=True)
d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',GOUT],capture_output=True,text=True).stdout)
print(len(ops),'ops; game.mkv',round(d,2),'expected',round(P['TOTAL']-P['SPLIT'],2))

import subprocess, os
from segs import *
os.makedirs('seg', exist_ok=True)
VF1 = "crop=2160:1216:264:0,scale=1920:1080,setsar=1"          # part 1: 2688x1216
VF2 = "crop=1280:720:156:0,scale=1920:1080,setsar=1"           # part 2: 1592x720 (same aspect)
ENC = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '60', '-an']


def src(a):
    return (SRC2, a - P0, VF2) if a >= P0 else (SRC, a, VF1)


def run(args, out):
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y'] + args + ENC + [out], check=True)


lst = []
# intro: frozen first frame (the cam layer covers it with the home page)
if not os.path.exists('seg/i.mkv'):
    run(['-i', SRC, '-vf', f"trim=0:0.05,{VF1},setpts=PTS-STARTPTS,fps=60,tpad=stop_mode=clone:stop_duration={INTRO}",
         '-t', str(INTRO)], 'seg/i.mkv')
lst.append("file 'seg/i.mkv'")
for k, (a, b, sp, hold) in enumerate(SEGS):
    last = k == len(SEGS) - 1
    f, ss, vf = src(a)
    if sp == 0:                                   # hold one frame
        n = f'z{a:.2f}_{hold}'
        if not os.path.exists(f'seg/{n}.mkv'):
            run(['-ss', str(ss), '-i', f, '-vf', f"trim=0:0.05,{vf},setpts=PTS-STARTPTS,fps=60,tpad=stop_mode=clone:stop_duration={hold}",
                 '-t', str(hold)], f'seg/{n}.mkv')
    else:
        fz = ENDFREEZE if last else 0
        d = b - a; dur = round(d / sp + fz, 3); n = f's{a:.2f}_{b:.2f}_{sp}_{fz}'
        v = f"{vf},setpts=(PTS-STARTPTS)/{sp},fps=60" + (f",tpad=stop_mode=clone:stop_duration={fz}" if fz else "")
        if not os.path.exists(f'seg/{n}.mkv'):
            run(['-ss', str(ss), '-t', str(d), '-i', f, '-vf', v, '-t', str(dur)], f'seg/{n}.mkv')
    lst.append(f"file 'seg/{n}.mkv'"); print(n, flush=True)
open('list.txt', 'w').write('\n'.join(lst) + '\n')
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', 'base.mkv'], check=True)
print('done', total())

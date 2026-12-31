# python3 comp.py draft|final -> pubg_cod_<mode>.mp4
import json,subprocess,sys,os
from PIL import Image
mode=sys.argv[1];W,H,FPS={'draft':(960,540,15),'final':(1920,1080,30)}[mode];k=W/1920
tl=json.load(open('tl.json'));D=f'cmp/{mode}';os.makedirs(D,exist_ok=True)
bg=Image.new('RGB',(W,H));px=bg.load()
for y in range(H):
    for x in range(W):
        v=0.07+0.07*max(0,1-(((x-W*.5)/W)**2*1.4+((y-H*.45)/H)**2*3));px[x,y]=(int(255*v*.95),int(255*v*.97),int(255*v*1.1))
bg.save(f'{D}/bg.png')
def run(a):subprocess.run(['ffmpeg','-v','error','-y']+a,check=True)
ev=lambda v:int(round(v*k/2))*2
parts=[]
for i,s in enumerate(tl['SEG']):
    d=round(s['b']-s['a'],3);o=f'{D}/p{i:02d}.mp4';parts.append(o)
    if 'ft' not in s:
        run(['-framerate',str(FPS),'-i',f"fr/{mode}/{s['shot']}/%04d.jpg",'-vf',f'scale={W}:{H},tpad=stop_mode=clone:stop_duration=1,fps={FPS}','-t',str(d),'-an','-c:v','libx264','-crf','18','-pix_fmt','yuv420p',o]);continue
    ins=['-loop','1','-i',f'{D}/bg.png'];fc=[];last='0:v'
    for j,c in enumerate(s['ft']):
        x,y,w,h=[ev(v) for v in c['rect']];ins+=['-ss',str(c['ss']),'-t',str(c['e']-c['f']),'-i',f"in/{c['src']}.mp4"]
        fc.append(f"[{j+1}:v]fps={FPS},scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},setpts=PTS-STARTPTS+{c['f']}/TB[c{j}]")
        fc.append(f"[{last}][c{j}]overlay={x}:{y}:eof_action=pass:enable='between(t,{c['f']},{c['e']})'[o{j}]");last=f'o{j}'
    n=len(s['ft'])+1;ins+=['-framerate',str(FPS),'-i',f"fr/{mode}/{s['shot']}/%04d.png"]
    fc.append(f"[{n}:v]scale={W}:{H},format=rgba[g];[{last}][g]overlay=0:0:eof_action=repeat,format=yuv420p[v]")
    run(ins+['-filter_complex',';'.join(fc),'-map','[v]','-t',str(d),'-r',str(FPS),'-an','-c:v','libx264','-crf','18',o])
open(f'{D}/parts.txt','w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
run(['-f','concat','-safe','0','-i',f'{D}/parts.txt','-c','copy',f'{D}/video.mp4'])
end=[l for l in tl['L'] if l['id']=='I7'][0];endT=next(w[1] for w in end['w'] if w[0].startswith('اشترك'))+2.2;endT=tl['T']+10  # the I7 scene already shows its own Subscribe button
subprocess.run(['node','-e',f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:{W},height:{H}}}}});
await p.setContent(`<html><body style="margin:0;background:transparent"><div style="position:absolute;top:{int(780*k)}px;width:100%;text-align:center;font-family:'Noto Sans','Noto Kufi Arabic';font-weight:700">
<span style="display:inline-block;background:#F2B705;color:#121317;font-size:{int(70*k)}px;padding:{int(14*k)}px {int(46*k)}px;border-radius:{int(60*k)}px">Subscribe 🔔</span></div></body></html>`);
await p.screenshot({{path:'{D}/end.png',omitBackground:true}});await b.close()}})()"""],check=True)
cap=f'caps/{mode}/list.txt'
run(['-i',f'{D}/video.mp4','-f','concat','-safe','0','-i',cap,'-loop','1','-i',f'{D}/end.png','-i','mix.wav',
     '-filter_complex',f"[1:v]fps={FPS},format=rgba[c];[0:v][c]overlay=0:0:shortest=0[v1];[2:v]format=rgba,fade=in:st={endT}:d=0.3:alpha=1[e];[v1][e]overlay=0:0:enable='gte(t,{endT})'[v]",
     '-map','[v]','-map','3:a','-t',str(tl['T']),'-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k',f'top2026_ep_{mode}.mp4'])
print('done',f'top2026_ep_{mode}.mp4')

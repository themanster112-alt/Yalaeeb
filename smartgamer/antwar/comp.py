# python3 comp.py draft|final -> antwar_<mode>.mp4
import json,subprocess,sys,os
from PIL import Image,ImageDraw,ImageFilter
mode=sys.argv[1];W,H,FPS={'draft':(540,960,15),'final':(1080,1920,30)}[mode];k=W/1080
SRC=os.environ.get('SRC','fr3d');NAME=os.environ.get('NAME','antwar')
tl=json.load(open('tl.json'));D=f'cmp/{SRC}_{mode}';os.makedirs(D,exist_ok=True)
# studio background like the 3D renders
bg=Image.new('RGB',(W,H));px=bg.load()
for y in range(H):
    for x in range(0,W):
        v=0.04+0.13*max(0,1-(((x-W*0.5)/W)**2*1.4+((y-H*0.62)/H)**2*3.2));px[x,y]=(int(255*v*1.12),int(255*v),int(255*v*0.92))
bg.save(f'{D}/bg.png')
FW=int(W*0.94);FH=int(FW*720/1592);R=int(28*k);B=int(7*k)
fr=Image.new('RGBA',(FW+2*B,FH+2*B),(0,0,0,0));d=ImageDraw.Draw(fr)
d.rounded_rectangle([0,0,FW+2*B-1,FH+2*B-1],R+B,fill=(232,87,27,255));d.rounded_rectangle([B,B,FW+B-1,FH+B-1],R,fill=(0,0,0,0))
fr.save(f'{D}/frame.png')
mask=Image.new('L',(FW,FH),0);ImageDraw.Draw(mask).rounded_rectangle([0,0,FW-1,FH-1],R,fill=255);mask.save(f'{D}/mask.png')
FY=int(H*0.56-FH/2)
def run(a):subprocess.run(['ffmpeg','-v','error','-y']+a,check=True)
parts=[]
for i,s in enumerate(tl['SEG']):
    d=round(s['b']-s['a'],3);o=f'{D}/p{i:02d}.mp4';parts.append(o)
    if s['k']=='3d':
        run(['-framerate',str(FPS),'-i',f"{SRC}/{mode}/{s['shot']}/%04d.jpg",'-vf',f'scale={W}:{H},tpad=stop_mode=clone:stop_duration=1,fps={FPS}','-t',str(d),'-an','-c:v','libx264','-crf','18','-pix_fmt','yuv420p',o])
    else:
        N=int(d*FPS)+1;z=f"scale={FW*2}:{FH*2},zoompan=z='1+0.06*on/{N}':d=1:s={FW}x{FH}:fps={FPS}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
        run(['-loop','1','-i',f'{D}/bg.png','-ss',str(s['ss']),'-t',str(d),'-i',f"in/{s['src']}.mp4",'-loop','1','-i',f'{D}/mask.png','-loop','1','-i',f'{D}/frame.png',
             '-filter_complex',f"[1:v]fps={FPS},{z},format=rgba[v];[2:v]format=gray[m];[v][m]alphamerge[vm];[0:v][vm]overlay={(W-FW)//2}:{FY}[a];[a][3:v]overlay={(W-FW)//2-B}:{FY-B},format=yuv420p",
             '-t',str(d),'-r',str(FPS),'-an','-c:v','libx264','-crf','18',o])
open(f'{D}/parts.txt','w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
run(['-f','concat','-safe','0','-i',f'{D}/parts.txt','-c','copy',f'{D}/video.mp4'])
# end card overlay (Follow + link in bio) during last line
end=[l for l in tl['L'] if l['id']=='N16'][0]
subprocess.run(['node','-e',f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:{W},height:{H}}}}});
await p.setContent(`<html><body style="margin:0;background:transparent"><div style="position:absolute;top:{int(1430*k)}px;width:100%;text-align:center;font-family:'Noto Sans','Noto Kufi Arabic';font-weight:700">
<span style="display:inline-block;background:#E8571B;color:#fff;font-size:{int(70*k)}px;padding:{int(14*k)}px {int(46*k)}px;border-radius:{int(60*k)}px">Follow +</span><br>
<span style="display:inline-block;margin-top:{int(30*k)}px;background:#1d1d22;color:#fff;font-size:{int(52*k)}px;padding:{int(12*k)}px {int(36*k)}px;border-radius:{int(40*k)}px;direction:rtl">🔗 الرابط بالبايو</span></div></body></html>`);
await p.screenshot({{path:'{D}/end.png',omitBackground:true}});await b.close()}})()"""],check=True)
cap=f'caps/{mode}/list.txt'
run(['-i',f'{D}/video.mp4','-f','concat','-safe','0','-i',cap,'-loop','1','-i',f'{D}/end.png','-i','mix.wav',
     '-filter_complex',f"[1:v]fps={FPS},format=rgba[c];[0:v][c]overlay=0:0:shortest=0[v1];[2:v]format=rgba,fade=in:st={end['t']+0.3}:d=0.3:alpha=1[e];[v1][e]overlay=0:0:enable='gte(t,{end['t']+0.3})'[v]",
     '-map','[v]','-map','3:a','-t',str(tl['T']),'-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k',f'{NAME}_{mode}.mp4'])
print('done',f'{NAME}_{mode}.mp4')

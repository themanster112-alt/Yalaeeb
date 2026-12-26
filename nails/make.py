import json,subprocess
V='/root/.claude/uploads/ad730716-4a29-5bf5-a63a-cceebe7ac2c4/2714da37-122601_1798295925970.mp4'
M=json.load(open('cards/meta.json'));W=1080
T=[('c1',0.4,3.1,170),('c2',3.4,6.8,150),('c3',7.0,9.3,190),('c4',9.5,11.8,190),('c5',12.0,14.3,190),('c6',14.5,17.3,170),('c7',17.5,21.3,170),
   ('s1',21.6,28.6,170),('s2',23.4,28.6,340),('s3',25.2,28.6,510),('c9',28.9,32.85,170)]
END=33.15;TOT=39.5
ins=['-i',V];fc=[f"[0:v]tpad=stop_mode=add:stop_duration={TOT-34.3+0.1}:color=black,trim=0:{TOT},setpts=PTS-STARTPTS[v0]"]
cur='v0';k=1
def add(png,t0,t1,x,y,slide=30,extra=''):
    global cur,k
    ins.extend(['-loop','1','-t',str(TOT),'-i',png])
    fo=f",fade=out:st={t1-0.4}:d=0.4:alpha=1" if t1<TOT else ''
    fc.append(f"[{k}:v]format=rgba{extra},fade=in:st={t0}:d=0.45:alpha=1{fo}[o{k}]")
    fc.append(f"[{cur}][o{k}]overlay=x={x}:y='{y}+{slide}*(1-min(1,max(0,(t-{t0})/0.45)))':enable='between(t,{t0},{t1})'[v{k}]")
    cur=f'v{k}';k+=1
for id,a,b,y in T:
    w,h=M[id];add(f'cards/{id}.png',a,b,(W-w)//2,y)
add('cards/logo_crop.png',END,TOT,(W-840)//2,330,40,',scale=840:-1')
w,h=M['e1'];add('cards/e1.png',END+0.9,TOT,(W-w)//2,880)
w,h=M['e2'];add('cards/e2.png',END+1.6,TOT,(W-w)//2,1060)
fc.append(f"[{cur}]fade=out:st={TOT-0.6}:d=0.6[vo]")
fc.append(f"[0:a]apad,atrim=0:{TOT},afade=t=out:st=32.6:d=1.7[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[vo]','-map','[ao]','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-r','30','-movflags','+faststart','infinity_nails_home_service.mp4'],check=True);print('ok')

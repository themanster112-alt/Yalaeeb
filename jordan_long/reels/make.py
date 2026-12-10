import json,subprocess,sys,os
SRC='/home/user/jordan_long/src/raw.mp4'
name=sys.argv[1]; C=json.load(open('reels.json'))[name]; W=f'w_{name}'; os.makedirs(W+'/ov',exist_ok=True)
S=C['segs']
def ot(s):
    t=0
    for a,b,sp in S:
        if s<=b: return t+max(0,s-a)/sp
        t+=(b-a)/sp
    return t
END=ot(1e9); T=round(END+C['endfz'],3)
# segments
lst=[]
for i,(a,b,sp) in enumerate(S):
    last=i==len(S)-1; d=b-a; dur=round(d/sp+(C['endfz'] if last else 0),3)
    post=f",tpad=stop_mode=clone:stop_duration={C['endfz']}" if last else ""
    fc=(f"[0:v]split[a][b];[a]crop=684:1216:(iw-684)/2:0,scale=1080:1920,boxblur=30:3,eq=brightness=-0.18:saturation=1.2[bg];"
        f"[b]crop=1400:1216:644:0,scale=1080:-2,setsar=1[fg];[bg][fg]overlay=0:(H-h)/2,setpts=(PTS-STARTPTS)/{sp},fps=60{post}[v];"
        f"[0:a]{'atempo='+str(sp)+',' if sp!=1 else ''}aresample=48000,apad[a1]")
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(a),'-t',str(d),'-i',SRC,'-filter_complex',fc,'-map','[v]','-map','[a1]','-t',str(dur),'-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','60','-c:a','pcm_s16le','-ar','48000','-ac','2',f'{W}/s{i}.mkv'],check=True)
    lst.append(f"file 's{i}.mkv'")
open(f'{W}/list.txt','w').write('\n'.join(lst)+'\n')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',f'{W}/list.txt','-c','copy',f'{W}/base.mkv'],check=True)
# captions
caps=[{'id':c[0],'html':f'<div class="cap {c[2]}"><div class="t">{c[1]}</div></div>'} for c in C['caps']]
caps.append({'id':'end','html':f'<div class="end"><div class="a">{C["end"][0]}</div><div class="b">{C["end"][1]}</div><div class="c">العب «يا لعيب» على روبلوكس 🎮</div></div>'})
json.dump(caps,open(f'{W}/caps.json','w'),ensure_ascii=False)
subprocess.run(['node','/home/user/jordan_long/reels/cap.js',W],check=True)
cues=[(c[0],ot(c[3]),ot(c[4])) for c in C['caps']]+[('end',END,T)]
inp=['-i',f'{W}/base.mkv'];fc=[];v='[0:v]'
for k,(id,a,b) in enumerate(cues,1):
    inp+=['-i',f'{W}/ov/{id}.png']; fc.append(f"{v}[{k}:v]overlay=0:0:enable='between(t,{a:.3f},{b:.3f})'[v{k}]"); v=f'[v{k}]'
n=len(cues)+1; xs=[]
for j,(id,s) in enumerate(C['vo']):
    st=END+0.2 if s=='end' else ot(s); ms=int(st*1000)
    inp+=['-i',f'vo/{id}.wav']; fc.append(f"[{n+j}:a]volume=1.6,adelay={ms}|{ms}[x{j}]"); xs.append(f'[x{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(xs)}:normalize=0,apad,atrim=0:{T},asplit[voice][sc]")
ds=[]
for j,t in enumerate(C['dings']):
    ms=int(ot(t)*1000); fc.append(f"aevalsrc='0.35*sin(2*PI*1320*t)*exp(-7*t)+0.25*sin(2*PI*1980*t)*exp(-9*t)':s=48000:d=0.6,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]"); ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[0:a]volume=1.1,apad,atrim=0:{T}[g];[g][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[gd];[gd][voice][dg]amix=inputs=3:normalize=0,afade=t=out:st={T-0.8}:d=0.8,alimiter=limit=0.95[ao]")
out=f'/home/user/jordan_long/ya_laeeb_jordan_{name}_reel.mp4'
subprocess.run(['ffmpeg','-nostdin','-v','error','-y']+inp+['-filter_complex',';'.join(fc),'-map',v,'-map','[ao]','-t',str(T),'-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','60','-c:a','aac','-b:a','192k','-movflags','+faststart',out],check=True)
print(name,'T=',T,[ (id,round(a,2)) for id,a,b in cues])

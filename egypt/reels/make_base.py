# builds w_<name>/base.mkv (9:16: game band + blurred background) and caption PNGs
import json,subprocess,sys,os
SRC='/home/user/egypt/src/raw.mp4'
name=sys.argv[1]; C=json.load(open('reels.json'))[name]; W=f'w_{name}'; os.makedirs(W+'/ov_b',exist_ok=True)
S=C['segs']; lst=[]
for i,sg in enumerate(S):
    a,b,sp=sg[:3]; hold=sg[3] if len(sg)>3 else 0
    last=i==len(S)-1; fz=C['endfz'] if last else hold; d=b-a; dur=round(d/sp+fz,3)
    post=f",tpad=stop_mode=clone:stop_duration={fz}" if fz else ""
    fc=(f"[0:v]split[a][b];[a]crop=684:1216:(iw-684)/2:0,scale=1080:1920,boxblur=30:3,eq=brightness=-0.18:saturation=1.2[bg];"
        f"[b]crop=1400:1216:644:0,scale=1080:-2,setsar=1[fg];[bg][fg]overlay=0:(H-h)/2,setpts=(PTS-STARTPTS)/{sp},fps=60{post}[v];"
        f"[0:a]{'atempo='+str(sp)+',' if sp!=1 else ''}aresample=48000,apad[a1]")
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(a),'-t',str(d),'-i',SRC,'-filter_complex',fc,'-map','[v]','-map','[a1]','-t',str(dur),'-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','60','-c:a','pcm_s16le','-ar','48000','-ac','2',f'{W}/s{i}.mkv'],check=True)
    lst.append(f"file 's{i}.mkv'")
open(f'{W}/list.txt','w').write('\n'.join(lst)+'\n')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',f'{W}/list.txt','-c','copy',f'{W}/base.mkv'],check=True)
caps=[{'id':c[0],'html':f'<div class="cap {c[2]}"><div class="t">{c[1]}</div></div>'} for c in C['caps']]
json.dump(caps,open(f'{W}/caps.json','w'),ensure_ascii=False)
subprocess.run(['node','cap_b.js',W],check=True)
subprocess.run(['node','/home/user/avatar/cam/endcard.js',C['end'][0],C['end'][1],f'end_{name}.png'],check=True)
print('base ok',name)

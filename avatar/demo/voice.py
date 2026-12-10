import json,subprocess
T0,DUR=292.5,18.0
p=json.load(open('/home/user/iraq/build/placed.json'))
ins=[];fc=[];k=0
for i,t,d in p:
    if t+d>T0 and t<T0+DUR:
        ms=int((t-T0)*1000); ins+=['-i',f'/home/user/iraq/build/vo/{i}.wav']
        fc.append(f'[{k}:a]adelay={max(ms,0)}|{max(ms,0)}[a{k}]');k+=1
fc.append(''.join(f'[a{j}]' for j in range(k))+f'amix=inputs={k}:normalize=0,atrim=0:{DUR},apad=whole_dur={DUR}[o]')
subprocess.run(['ffmpeg','-y','-v','error',*ins,'-filter_complex',';'.join(fc),'-map','[o]','-ac','1','-ar','16000','voice.wav'],check=True)
subprocess.run(['ffmpeg','-y','-v','error','-ss',str(T0),'-t',str(DUR),'-i','/home/user/iraq/ya_laeeb_iraq_full.mp4','-c','copy','clip.mp4'],check=True)
print(k)

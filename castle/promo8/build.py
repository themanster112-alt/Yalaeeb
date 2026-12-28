import json,subprocess,numpy as np,os,shutil
D='/home/user/castle/promo8';FPS=30
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
# timeline (seconds)
POP=98.7          # fail popup appears in the recording
P={'rule':3.0,'fast':6.5,'slow':17.0,'fail':20.0,'card':22.6}
A1=23.0;d=dur(f'{D}/vo/A1.wav');T=round(A1+d+1.8,2);N=int(T*FPS)
L={'A1':{'st':A1,'d':d,'sp':'A','words':json.load(open(f'{D}/vo/A1.words.json'))}}
fw=lambda sub:round(A1+[w for w in L['A1']['words'] if sub in w[0]][0][1],3)
SEG=[];shutil.rmtree(f'{D}/fr',ignore_errors=True)
def seg(ss,sd,t0,t1):
    n=len(SEG);os.makedirs(f'{D}/fr/s{n}');k=sd/(t1-t0) if sd>0 else 0
    vf=(f'setpts=PTS/{k},' if k>0 else '')+'fps=30,scale=600:-2'
    a=['ffmpeg','-v','error','-y','-ss',str(ss),'-t',str(round(sd+0.3*max(k,1),3) if sd>0 else 0.1),'-i',f'{D}/in/rec.mp4','-vf',vf,'-q:v','3']
    if sd<=0:a+=['-frames:v','1']
    subprocess.run(a+[f'{D}/fr/s{n}/%05d.jpg'],check=True)
    SEG.append({'t0':t0,'t1':t1,'n':n,'k':round(k,2),'cnt':len(os.listdir(f'{D}/fr/s{n}'))})
seg(1.2,0,0,P['rule'])
seg(1.2,P['fast']-P['rule'],P['rule'],P['fast'])
s2=1.2+P['fast']-P['rule'];s3=POP-(P['fail']-P['slow'])
seg(s2,s3-s2,P['fast'],P['slow'])
seg(s3,POP-s3,P['slow'],P['fail'])
seg(POP-0.05,P['card']-P['fail'],P['fail'],P['card'])
E={**P,'A1':A1,'gp':fw('حمّل'),'end':A1+d}
json.dump({'T':T,'N':N,'FPS':FPS,'L':L,'IDS':['A1'],'E':E,'SEG':SEG},open(f'{D}/tl.json','w'),ensure_ascii=False)
print('T',T,[(s['t0'],s['t1'],s['k'],s['cnt']) for s in SEG],E)
fc=[f"[0:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.5,adelay={int(A1*1000)}|{int(A1*1000)},apad,atrim=0:{T}[voice]"]
sfx=[(0.15,'pop'),(P['rule'],'wh'),(P['fast'],'wh'),(P['slow'],'wh'),(P['fail'],'boom'),(P['card'],'wh'),(E['gp'],'ding')]
sfx+=[(P['fast']+0.35+i*0.42,'tick') for i in range(int((P['slow']-P['fast']-0.5)/0.42))]
sfx+=[(P['slow']+0.4+i*0.7,'tick') for i in range(4)]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.25"
    elif kind=='pop':src="aevalsrc='0.3*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='tick':src="aevalsrc='0.12*sin(2*PI*1700*t)*exp(-60*t)':s=48000:d=0.08"
    elif kind=='boom':src="aevalsrc='0.6*sin(2*PI*(80-40*t)*t)*exp(-6*t)':s=48000:d=0.7"
    else:src="aevalsrc='0.28*sin(2*PI*1320*t)*exp(-6*t)+0.2*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[voice][dg]amix=inputs=2:normalize=0,afade=t=in:d=0.1,afade=t=out:st={T-1.0}:d=1.0,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/vo/A1.wav','-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

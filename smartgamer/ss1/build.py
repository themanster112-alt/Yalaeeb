import json,subprocess,os,shutil,sys,re
D='/home/user/smartgamer/ss1';FPS=30;SRC=f'{D}/in/src.mp4'
CFG={
 'purple':{'title':'🟣 الضربة البنفسجية','sub':'بأقل من دقيقة','hook':112.0,'segs':[(60.1,71.25),(71.6,77.95),(104.95,116.7),(122.8,137.55)],
   'chips':[('أفلت','🕹️ فلّت الجويستيك'),('Jump','⬆️ اضغط Jump'),('جرب','🏋️ تمرين')],'col':'#B061FF'},
 'golden':{'title':'🟡 الضربة الذهبية','sub':'بأقل من دقيقة','hook':237.8,'segs':[(218.3,243.2),(258.75,269.0)],
   'chips':[('أوجه','🎯 وجّه السيارة للكرة'),('Nitro','🚀 Nitro لتقلب السيارة'),('أفلت','🕹️ لا تفلّت الجويستيك!'),('Jump','⬆️ اضغط Jump'),('Training','🏋️ تمرين')],'col':'#FFC21A'}}
name=sys.argv[1];C=CFG[name];O=f'{D}/{name}';os.makedirs(O,exist_ok=True)
ws=[w for w in json.load(open(f'{D}/in/stt.json'))['words'] if w.get('type')=='word']
clean=lambda s:re.sub('[\u202a-\u202e\u2066-\u2069]','',s)
t=0.0;SEG=[];words=[];shutil.rmtree(f'{O}/fr',ignore_errors=True)
for k,(a,b) in enumerate(C['segs']):
    os.makedirs(f'{O}/fr/s{k}')
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',str(round(b-a+0.1,3)),'-i',SRC,'-vf','fps=30,scale=1080:-2','-q:v','3',f'{O}/fr/s{k}/%05d.jpg'],check=True)
    SEG.append({'t0':round(t,3),'t1':round(t+b-a,3),'n':k,'cnt':len(os.listdir(f'{O}/fr/s{k}'))})
    for w in ws:
        if w['start']>=a-0.02 and w['end']<=b+0.3:
            x=clean(w['text']).strip()
            if x and not x.startswith('آآ'):words.append([x,round(t+w['start']-a,3),round(t+min(w['end'],b)-a,3)])
    t+=b-a
os.makedirs(f'{O}/fr/h');subprocess.run(['ffmpeg','-v','error','-y','-ss',str(C['hook']),'-t','1.6','-i',SRC,'-vf','fps=30,scale=1080:-2','-q:v','3',f'{O}/fr/h/%05d.jpg'],check=True)
VEND=round(t,3);T=round(t+3.0,2);N=int(T*FPS)
CH=[]
for key,lab in C['chips']:
    h=[w for w in words if key in w[0]]
    if h:CH.append([h[0][1],lab])
CH.sort()
L={'X':{'st':0,'d':VEND,'sp':'G','words':words}}
json.dump({'T':T,'N':N,'FPS':FPS,'L':L,'IDS':['X'],'E':{},'SEG':SEG,'VEND':VEND,'CH':CH,'title':C['title'],'sub':C['sub'],'col':C['col'],'name':name},open(f'{O}/tl.json','w'),ensure_ascii=False)
fc=[];xs=[]
for k,(a,b) in enumerate(C['segs']):
    fc.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={round(b-a-0.05,3)}:d=0.05[s{k}]");xs.append(f'[s{k}]')
fc.append(f"{''.join(xs)}concat=n={len(xs)}:v=0:a=1,loudnorm=I=-15:TP=-1.5,aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{T}[voice]")
sfx=[(0.0,'boom')]+[(s['t0'],'wh') for s in SEG[1:]]+[(c[0],'pop') for c in CH]+[(VEND+0.1,'ding')]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.2"
    elif kind=='pop':src="aevalsrc='0.18*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='boom':src="aevalsrc='0.45*sin(2*PI*(90-40*t)*t)*exp(-5*t)':s=48000:d=0.8"
    else:src="aevalsrc='0.2*sin(2*PI*1320*t)*exp(-6*t)+0.14*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[voice][dg]amix=inputs=2:normalize=0,afade=t=out:st={T-0.6}:d=0.6,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y','-i',SRC,'-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{O}/mix.wav'],check=True)
print(name,'T',T,'chips',CH)

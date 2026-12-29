import json,subprocess,os,shutil
D='/home/user/smartgamer/make1';FPS=30
Rows=[l.rstrip('\n').split('\t') for l in open(f'{D}/lines.tsv',encoding='utf8')];IDS=[r[0] for r in Rows]
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
GAP={'D1':0.35,'N1':0.6,'O1':0.6,'S1':0.5,'T1':0.6,'P1':0.6,'E1':0.6}
L={};t=0.3
for i in IDS:
    t+=GAP.get(i,0);d=dur(i);L[i]={'st':round(t,3),'d':d,'sp':'G','words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+1.5,2);N=int(T*FPS)
st=lambda i:L[i]['st'];en=lambda i:round(L[i]['st']+L[i]['d'],3)
def fw(i,sub,n=0):
    h=[w for w in L[i]['words'] if sub in w[0]];return round(L[i]['st']+h[n][1],3)
E={'h_make':fw('H1','تعمل'),'d1':st('D1'),'d_fr':fw('D1','صحابك'),'d_money':fw('D1','مصدر'),'n1':st('N1'),'n_num':fw('N1','مليار'),'n_not':fw('N1','مش'),'n_door':fw('N1','الباب'),
 'o1':st('O1'),'o_code':fw('O1','مبرمج'),'o_des':fw('O1','التصميم'),'o_no':fw('O1','مهم'),'s1':st('S1'),'s_idea':fw('S1','الفكرة'),
 't1':st('T1'),'t_1':fw('T1','أول'),'t_2':fw('T1','تاني'),'t_3':fw('T1','تالت'),'p1':st('P1'),'p_end':en('P1'),'p_no':fw('P1','وبدون'),
 'e1':st('E1'),'e_eval':fw('E1','بقيّملك'),'e_fol':fw('E1','وتابعني')}
SEG=[];shutil.rmtree(f'{D}/fr',ignore_errors=True)
shots=[('/home/user/oman/src/raw.mp4',1.0),('/home/user/egypt/src/raw.mp4',34.0),('/home/user/oman/src/raw.mp4',337.4),('/home/user/oman/src/raw.mp4',330.2)]
a=st('P1')-0.3;b=st('E1')-0.1;w=(b-a)/len(shots)
for k,(f,ss) in enumerate(shots):
    t0=a+k*w;n=len(SEG);os.makedirs(f'{D}/fr/s{n}')
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(ss),'-t',str(round(w+0.2,3)),'-i',f,'-vf','fps=30,scale=960:-2','-q:v','3',f'{D}/fr/s{n}/%05d.jpg'],check=True)
    SEG.append({'t0':round(t0,3),'t1':round(t0+w,3),'n':n,'cnt':len(os.listdir(f'{D}/fr/s{n}'))})
json.dump({'T':T,'N':N,'FPS':FPS,'L':L,'IDS':IDS,'E':E,'SEG':SEG},open(f'{D}/tl.json','w'),ensure_ascii=False)
print('T',T,E)
ins=sum([['-i',f'{D}/vo/{i}.wav'] for i in IDS],[]);fc=[];xs=[]
for j,i in enumerate(IDS):
    ms=int(st(i)*1000);fc.append(f'[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.4,adelay={ms}|{ms}[x{j}]');xs.append(f'[x{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(IDS)}:normalize=0,apad,atrim=0:{T}[voice]")
sfx=[(st(i),'wh') for i in IDS[1:]]+[(E[k],'pop') for k in ['h_make','d_fr','n_num','s_idea','t_1','t_2','t_3','e_eval','e_fol']]+[(E[k],'buzz') for k in ['o_code','o_des']]+[(E[k],'ding') for k in ['d_money','n_door','o_no','p_no']]+[(s['t0'],'wh') for s in SEG[1:]]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.22"
    elif kind=='pop':src="aevalsrc='0.25*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='buzz':src="aevalsrc='0.12*sgn(sin(2*PI*140*t))':s=48000:d=0.35,lowpass=f=1800,afade=t=out:st=0.25:d=0.1"
    else:src="aevalsrc='0.2*sin(2*PI*1320*t)*exp(-6*t)+0.14*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[voice][dg]amix=inputs=2:normalize=0,afade=t=in:d=0.05,afade=t=out:st={T-0.8}:d=0.8,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

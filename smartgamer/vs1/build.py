import json,subprocess,numpy as np
D='/home/user/smartgamer/vs1';FPS=30
Rows=[l.rstrip('\n').split('\t') for l in open(f'{D}/lines.tsv',encoding='utf8')];IDS=[r[0] for r in Rows]
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
GAP={'R1':0.7,'R2':0.8,'R3':0.8,'R4':0.8,'B1':0.9,'B2':0.5,'E1':0.8}
L={};t=0.4
for i in IDS:
    t+=GAP.get(i,0);d=dur(i);L[i]={'st':round(t,3),'d':d,'sp':'G','words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+1.6,2);N=int(T*FPS)
st=lambda i:L[i]['st']
def fw(i,sub,n=0,end=False):
    ws=L[i]['words'];h=[w for w in ws if sub in w[0]];return round(L[i]['st']+h[n][2 if end else 1],3)
E={'r1':st('R1'),'r1a':fw('R1','ألفين',0),'r1b':fw('R1','ألفين',1),'r1q':fw('R1','بيفكروا'),'r1n':fw('R1','لأ'),
 'r2':st('R2'),'r2a':fw('R2','مية',0),'r2d':fw('R2','باليوم'),'r2b':fw('R2','مية',1),'r2m':fw('R2','بالشهر'),'r2w':fw('R2','انتبهوا'),
 'r3':st('R3'),'r3b':fw('R3','تلتمية'),'r3h':fw('R3','أكتر',1),'r3a':fw('R3','ولا'),'r3f':fw('R3','مجانية'),
 'r4':st('R4'),'r4i':fw('R4','بتشتريها'),'r4b':fw('R4','اشترت'),'r4a':fw('R4','أربعة'),'b1':st('B1'),'b1n':fw('B1','مليار'),'b2':st('B2'),'b2n':fw('B2','تلتمية'),'b2s':fw('B2','بسبع'),'e1':st('E1'),'e1q':fw('E1','حابب'),'e1p':fw('E1','مبرمج'),'e1f':fw('E1','تابعني')}
E['r1c']=round(E['r1a']+0.9,3)
json.dump({'T':T,'N':N,'FPS':FPS,'L':L,'IDS':IDS,'E':E},open(f'{D}/tl.json','w'),ensure_ascii=False)
print('T',T,E)
ins=sum([['-i',f'{D}/vo/{i}.wav'] for i in IDS],[]);fc=[];xs=[]
for j,i in enumerate(IDS):
    ms=int(st(i)*1000);fc.append(f'[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.4,adelay={ms}|{ms}[x{j}]');xs.append(f'[x{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(IDS)}:normalize=0,apad,atrim=0:{T}[voice]")
sfx=[(0.05,'boom')]+[(E[k],'wh') for k in ['r1','r2','r3','r4','b1','b2','e1']]+[(E[k],'pop') for k in ['r1a','r1b','r2a','r2b','r3b','r3a','r4i','r4b','r4a','b2n','e1q']]+[(E[k],'ding') for k in ['r1c','r2w','r3h','r3f','b1n','b2s','e1p','e1f']]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.25"
    elif kind=='pop':src="aevalsrc='0.25*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='boom':src="aevalsrc='0.5*sin(2*PI*(80-40*t)*t)*exp(-6*t)':s=48000:d=0.7"
    else:src="aevalsrc='0.2*sin(2*PI*1320*t)*exp(-6*t)+0.14*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[voice][dg]amix=inputs=2:normalize=0,afade=t=in:d=0.05,afade=t=out:st={T-0.8}:d=0.8,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

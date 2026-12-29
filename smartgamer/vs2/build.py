import json,subprocess,os
D='/home/user/smartgamer/vs2';FPS=30
Rows=[l.rstrip('\n').split('\t') for l in open(f'{D}/lines.tsv',encoding='utf8')];IDS=[r[0] for r in Rows]
def dur(i):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/vo/{i}.wav'],capture_output=True,text=True).stdout)
L={};t=0.03
for i in IDS:
    t+=0 if i=='H1' else 0.4;d=dur(i);L[i]={'st':round(t,3),'d':d,'sp':'G','words':json.load(open(f'{D}/vo/{i}.words.json'))};t+=d
T=round(t+1.4,2);N=int(T*FPS)
st=lambda i:L[i]['st'];en=lambda i:round(L[i]['st']+L[i]['d'],3)
def fw(i,sub,n=0):
    h=[w for w in L[i]['words'] if sub in w[0]];return round(L[i]['st']+h[n][1],3)
E={'h_q':fw('H1','بيخرّب'),
 'r1_f':fw('R1','فري'),'r1_p':fw('R1','وببجي'),'r1_t':fw('R1','توأم'),
 'r2_p':fw('R2','ببجي'),'r2_f':fw('R2','فري'),'r2_y':fw('R2','يعني'),
 'g_s':fw('G1','شوف'),'g_snow':fw('G1','الثلج'),'g_f':fw('G1','فري'),'g_w':fw('G1','الواقعية'),
 'r3_lag':fw('R3','محترم'),'r3_sl':fw('R3','سلايدات'),'r3_f':fw('R3','فري'),'r3_ok':fw('R3','العادية'),
 'c_p':fw('C1','محاكي'),'c_o':fw('C1','أصلية'),'c_f':fw('C1','فري'),
 'd1_n':fw('D1','المليار'),'d1_t':fw('D1','تعادل'),
 'r4_p':fw('R4','ببجي'),'r4_k':fw('R4','بتكسح'),'r4_n':fw('R4','عشرة'),'r4_f':fw('R4','وفري'),
 'a1_p':fw('A1','ببجي'),'a1_s':fw('A1','سكواد'),'a2_f':st('A2'),'a2_m':fw('A2','ماتش'),
 'v_f':fw('V2','فري'),'v_p':fw('V2','بس'),'v_k':fw('V2','الأقوى'),'v_1':fw('V2','جرافيكس'),'v_2':fw('V2','وأرباح'),'v_3':fw('V2','ونسخة'),'v_c':fw('V2','اكتبلي'),
 'e1_c':fw('E1','وكود'),'e1_f':fw('E1','تابعوني')}
SEC=[0]+[round(st(i)-0.12,3) for i in IDS[1:]]+[T]
# per-section start offsets (seconds) in each recording: P=PUBG 62.9s, F=Free Fire 32.8s
OFF={'P':[48,0,0,33,7,0,0,0,16,45,0,0],'F':[12,0,0,0,14,0,0,0,20,2,0,0]}
CNT={'P':len(os.listdir(f'{D}/fr/P')),'F':len(os.listdir(f'{D}/fr/F'))}
json.dump({'T':T,'N':N,'FPS':FPS,'L':L,'IDS':IDS,'E':E,'SEC':SEC,'OFF':OFF,'CNT':CNT,'SEG':[]},open(f'{D}/tl.json','w'),ensure_ascii=False)
print('T',T)
ins=sum([['-i',f'{D}/vo/{i}.wav'] for i in IDS],[]);fc=[];xs=[]
for j,i in enumerate(IDS):
    ms=int(st(i)*1000);fc.append(f'[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.4,adelay={ms}|{ms}[x{j}]');xs.append(f'[x{j}]')
fc.append(f"{''.join(xs)}amix=inputs={len(IDS)}:normalize=0,apad,atrim=0:{T}[voice]")
sfx=[(s,'wh') for s in SEC[1:-1]]+[(E[k],'pop') for k in ['r1_f','r1_p','r2_p','r2_f','g_s','g_f','r3_f','r3_sl','c_p','c_f','d1_n','r4_p','r4_f','a1_s','a2_m','v_1','v_2','v_3','e1_f']]+[(E[k],'ding') for k in ['r1_t','r2_y','g_w','r3_ok','c_o','d1_t','r4_k']]+[(E['v_k'],'boom'),(E['r3_lag'],'buzz'),(E['e1_c'],'wh'),(0.02,'boom')]
ds=[]
for j,(a,kind) in enumerate(sfx):
    ms=max(0,int((a-(0.15 if kind=='wh' else 0.02))*1000))
    if kind=='wh':src="anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.22"
    elif kind=='pop':src="aevalsrc='0.25*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
    elif kind=='buzz':src="aevalsrc='0.12*sgn(sin(2*PI*140*t))':s=48000:d=0.35,lowpass=f=1800,afade=t=out:st=0.25:d=0.1"
    elif kind=='boom':src="aevalsrc='0.5*sin(2*PI*(90-40*t)*t)*exp(-5*t)':s=48000:d=0.8"
    else:src="aevalsrc='0.2*sin(2*PI*1320*t)*exp(-6*t)+0.14*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
    fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]");ds.append(f'[d{j}]')
fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
fc.append(f"[voice][dg]amix=inputs=2:normalize=0,afade=t=out:st={T-0.8}:d=0.8,alimiter=limit=0.95[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[ao]','-t',str(T),f'{D}/mix.wav'],check=True);print('audio ok')

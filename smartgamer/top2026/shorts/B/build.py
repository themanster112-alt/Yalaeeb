# timeline + audio mix -> tl.json, mix.wav
import json,subprocess,numpy as np,wave
IDS=[l.split('\t')[0] for l in open('lines.tsv',encoding='utf8')]
GAP=0.26;T0=0.3;TAIL=1.3
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
L=[];t=T0
for i in IDS:
    d=dur(f'vo/{i}.wav');w=json.load(open(f'vo/{i}.words.json'))
    L.append({'id':i,'t':round(t,3),'d':round(d,3),'w':[[x,round(t+a,3),round(t+b,3)] for x,a,b in w]});t+=d+GAP
T=round(t-GAP+TAIL,3)
# footage rects (1080x1920 space)
R={'one':[32,760,1016,460],'top':[32,520,1016,460],'bot':[32,1080,1016,460]}
# footage per line: (rect, src, ss, from_word or None)
FT={}
SECOF={'H1': 'H', 'I1': 'D', 'D0': 'D', 'D1': 'D', 'D2': 'D', 'D3': 'D', 'R0': 'R', 'R1': 'R', 'R2': 'R', 'R3': 'R', 'I3': 'X', 'X1': 'X', 'I4': 'A', 'A1': 'A', 'I5': 'A', 'I6': 'S', 'S1': 'S', 'E1': 'E'}
SEG=[]
for k,l in enumerate(L):
    a=0 if k==0 else l['t']-0.15;b=T if k==len(L)-1 else L[k+1]['t']-0.15
    s={'a':round(a,3),'b':round(b,3),'shot':l['id'],'line':l['id']}
    if l['id'] in FT:
        cl=[]
        for j,(r,src,ss,fw) in enumerate(FT[l['id']]):
            f0=0 if fw is None else next(x[1] for x in l['w'] if x[0].startswith(fw))-a-0.1
            cl.append({'rect':R[r],'src':src,'ss':ss,'f':round(f0,3)})
        for j,c in enumerate(cl):
            nxt=[d['f'] for d in cl[j+1:] if d['rect']==c['rect']];c['e']=round(nxt[0] if nxt else b-a,3)
        s['ft']=cl
    if k>0 and SECOF[l['id']]!=SECOF[L[k-1]['id']]:s['prev']=SECOF[L[k-1]['id']]
    SEG.append(s)
json.dump({'T':T,'L':L,'SEG':SEG,'R':R},open('tl.json','w'),ensure_ascii=False,indent=1)
sr=48000;n=int(T*sr)+sr;mix=np.zeros((n,2))
def rd(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','2','-ar',str(sr),'-'],capture_output=True).stdout
    return np.frombuffer(raw,np.int16).reshape(-1,2)/32768.0
def add(x,t,g=1.0):
    i=int(t*sr);m=min(len(x),n-i);mix[i:i+m]+=x[:m]*g
for l in L:add(rd(f"vo/{l['id']}.wav"),l['t'])
for s in SEG:
    for c in s.get('ft',[]):
        if c['rect']==R['bot'] and any(d['rect']==R['top'] for d in s['ft']):continue  # one game's sound in split screens
        d=c['e']-c['f'];x=rd(f"in/{c['src']}.mp4")[int(c['ss']*sr):int((c['ss']+d)*sr)].copy()
        f=int(0.08*sr);x[:f]*=np.linspace(0,1,f)[:,None];x[-f:]*=np.linspace(1,0,f)[:,None]
        add(x,s['a']+c['f'],0.2)
rng=np.random.default_rng(1)
def whoosh():
    m=int(0.42*sr);z=np.convolve(rng.standard_normal(m),np.ones(40)/40,'same');e=np.sin(np.pi*np.arange(m)/m)**2
    return np.stack([z*e,z*e],1)*1.6
for s in SEG[1:]:add(whoosh(),s['a']-0.2,0.3)
pk=np.max(np.abs(mix));mix=mix/pk*0.9 if pk>0.9 else mix
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
print('T',T);[print(s['shot'],s['a'],s['b'],s.get('ft','')) for s in SEG]

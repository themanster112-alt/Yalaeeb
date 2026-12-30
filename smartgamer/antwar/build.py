# timeline + audio mix -> tl.json, mix.wav
import json,subprocess,os
IDS=[l.split('\t')[0] for l in open('lines.tsv',encoding='utf8')]
GAP=0.38;T0=0.35;TAIL=1.4
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
L=[];t=T0
for i in IDS:
    d=dur(f'vo/{i}.wav');w=json.load(open(f'vo/{i}.words.json'))
    L.append({'id':i,'t':round(t,3),'d':round(d,3),'w':[[x,round(t+a,3),round(t+b,3)] for x,a,b in w]});t+=d+GAP
T=round(t-GAP+TAIL,3)
def W(li,k):return L[li]['w'][k][1]
# segment kinds per line
VIS={'N01':('3d','S01'),'N02':('3d','S02'),'N03':('3d','S03'),'N04':('3d','S04'),'N05':('3d','S06'),'N06':('3d','S07'),'N07':('3d','S08'),
 'N08':('3d','S09'),'N09':('3d','S10'),'N10':('ft',[('a',0.0)]),'N11':('ft',[('b',29.0)]),'N12':('ft',[('a',2.5),('b',65.0)]),
 'N13':('ft',[('b',52.1),('a',13.3),('b',49.9)]),'N14':('3d','S11'),'N15':('3d','S12'),'N16':('ft',[('b',37.0)])}
SEG=[]
for k,l in enumerate(L):
    a=0 if k==0 else l['t']-0.15;b=T if k==len(L)-1 else L[k+1]['t']-0.15
    kind,v=VIS[l['id']]
    if kind=='3d':SEG.append({'a':round(a,3),'b':round(b,3),'k':'3d','shot':v,'line':l['id']})
    else:
        # split points: L05 at word 'وفيها'..: second clip from word index of 'الواي'; L09 at 'مهمة','وشاشة'
        cuts=[a]
        if l['id']=='N12':cuts.append(next(x[1] for x in l['w'] if 'الواي' in x[0])-0.1)
        if l['id']=='N13':cuts+= [next(x[1] for x in l['w'] if 'ومهمات' in x[0])-0.1, next(x[1] for x in l['w'] if 'وشاشة' in x[0])-0.1]
        cuts.append(b)
        for j,(src,ss) in enumerate(v):SEG.append({'a':round(cuts[j],3),'b':round(cuts[j+1],3),'k':'ft','src':src,'ss':ss,'line':l['id']})
json.dump({'T':T,'L':L,'SEG':SEG},open('tl.json','w'),ensure_ascii=False,indent=1)
# audio: voice + game audio under footage (low) + whoosh at cuts
import numpy as np,wave
sr=48000;n=int(T*sr)+sr;mix=np.zeros((n,2))
def rd(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','2','-ar',str(sr),'-'],capture_output=True).stdout
    return np.frombuffer(raw,np.int16).reshape(-1,2)/32768.0
def add(x,t,g=1.0):
    i=int(t*sr);m=min(len(x),n-i);mix[i:i+m]+=x[:m]*g
for l in L:add(rd(f"vo/{l['id']}.wav"),l['t'])
for s in SEG:
    if s['k']!='ft':continue
    d=s['b']-s['a'];x=rd(f"in/{s['src']}.mp4")[int(s['ss']*sr):int((s['ss']+d)*sr)].copy()
    f=int(0.08*sr);x[:f]*=np.linspace(0,1,f)[:,None];x[-f:]*=np.linspace(1,0,f)[:,None]
    add(x,s['a'],0.22)
rng=np.random.default_rng(1)
def whoosh():
    m=int(0.42*sr);z=np.convolve(rng.standard_normal(m),np.ones(40)/40,'same');e=np.sin(np.pi*np.arange(m)/m)**2
    return np.stack([z*e,z*e],1)*1.6
for s in SEG[1:]:add(whoosh(),s['a']-0.2,0.35)
pk=np.max(np.abs(mix));mix=mix/pk*0.9 if pk>0.9 else mix
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
print('T',T);[print(s) for s in SEG]

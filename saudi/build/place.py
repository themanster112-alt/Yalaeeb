import subprocess,json
from segs import *
FT=set(FINDS)
def when(a):
    if a.startswith('i'): return float(a[1:]),False
    if a.startswith('e'): return game_end()+float(a[1:]),False
    a=float(a); return out_t(a),a in FT
L=[]
for ln in open('lines.tsv',encoding='utf8'):
    i,a,t=ln.rstrip('\n').split('\t')
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/{i}.wav']))
    o,f=when(a); L.append([i,o,d,f,t])
placed=[];prev=0
for k,(i,o,d,f,t) in enumerate(L):
    nxt=next((x[1] for x in L[k+1:] if x[3]),1e9)
    s=max(o,prev+0.15)
    if not f and s+d>nxt-0.1: print('TIGHT',i,'start',round(s,2),'dur',round(d,2),'next find',round(nxt,2))
    if f and s>o+0.6: print('LATE',i,round(s-o,2))
    placed.append((i,round(s,3),d)); prev=s+d
json.dump(placed,open('placed.json','w'))
print(len(placed),'placed; end',round(prev,1),'game_end',round(game_end(),1),'total',round(total(),1))

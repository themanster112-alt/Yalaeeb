import subprocess
from segs import *
FIND="E02 E04 E06 E08 E10 E11 E13 E15 G03 G08 G10 G16 G18 G19 G20 G22 G24 G25 G26 G28 G30 G05 G06 G12 G13 G14".split()
L=[]
for ln in open('lines.tsv',encoding='utf8'):
    i,a,t=ln.rstrip('\n').split('\t')
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/{i}.wav']))
    a=float(a)
    o=0.2 if a<0 else (total()-ENDFREEZE+0.3 if a>900 else out_t(a)+(HOOK[1]-HOOK[0] if False else 0))
    L.append([i,o,d,t])
# hook line within hook; A01 starts at intro
placed=[];prev=0
for k,(i,o,d,t) in enumerate(L):
    nxt=next((out_t(0) if False else x[1] for x in L[k+1:] if x[0] in FIND),1e9)
    s=max(o,prev+0.15)
    if i not in FIND and s+d>nxt-0.1:
        print('DROP',i,round(s,2),round(d,2),'next find',round(nxt,2)); continue
    if i in FIND and s>o+0.6: print('LATE',i,round(s-o,2))
    placed.append((i,round(s,3),d)); prev=s+d
import json; json.dump(placed,open('placed.json','w'))
print(len(placed),'placed; end',round(prev,1),'total',round(total(),1))

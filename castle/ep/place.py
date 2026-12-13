# Build output timeline: intro (pre-game) + raw playback with speeds and freezes so every line fits its scene.
import json,subprocess
RUNS="C0-1 D2-12 C13-18 D19-19 P20-27 C28-31 D32-32 P33-41 C42-45 D46-46 P47-58 C59-62 D63-63 P64-74 C75-79 D80-80 P81-92 D93-95 C96-99 P100-112 D113-115 C116-120 D121-121 P122-133 C134-139 P140-150 C151-156 P157-165 C166-169 D170-173 P174-174 C175-175 D176-178 C179-185 D186-186 P187-201 C202-209 P210-224 C225-227 D228-228 P229-237 C238-241 D242-244 P245-246 C247-247 D248-249 C250-254 D255-255 P256-266 C267-271 D272-272 P273-284 C285-288 D289-289 P290-300 D301-302 P303-311 C312-314 D315-315 P316-329 D330-330 P331-339 C340-347 P348-355 D356-357 P358-364 D365-367 C368-373 D374-374 P375-384 D385-388 C389-393 D394-396 C397-402 P403-422 C423-423 D424-425 C426-433 D434-436 C437-439 D440-440 P441-453 C454-454 D455-456 C457-462 D463-463 P464-475 C476-479 D480-480 P481-495 C496-499 D500-500 P501-510 C511-516 P517-526 C527-532 P533-545 C546-548 D549-549 P550-557 C558-559 D560-560 P561-570 C571-572 D573-573 P574-582 D583-584 C585-599"
RAWEND=600.3; FAST=2.2; GAP=0.25; PAD=0.35
L=[]
for ln in open('lines.tsv',encoding='utf8'):
    i,spk,s,h,pose,t=ln.rstrip('\n').split('\t')
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/{i}.wav'],capture_output=True,text=True).stdout)
    L.append(dict(id=i,spk=spk,s=None if s=='-' else float(s),h=None if h=='-' else float(h),pose=pose,d=d))
intro=[x for x in L if x['s'] is None]; game=[x for x in L if x['s'] is not None]
# ---- intro: full-screen gamer (I01-I04) then 3 columns with game frozen on menu (I05-I08)
t=0.6; placed=[]
for x in intro:
    if x["id"]=="I05": t+=5.0      # knight walks in
    placed.append((x['id'],round(t,3),x['d'])); t+=x['d']+GAP+0.15
SPLIT=[p[1] for p in placed if p[0]=="I05"][0]-5.0   # 3-column layout starts here
GAME0=t+0.2                                           # raw t=0 starts here
# ---- speeds: castle/transition runs with no line start inside -> FAST
runs=[]
for r in RUNS.split():
    k=r[0]; a,b=map(int,r[1:].split('-')); runs.append([k,a,b+1])
runs[-1][2]=RAWEND
starts=[x['s'] for x in game]
def run_speed(k,a,b):
    if k=='C' and not any(a-0.3<=s<b for s in starts): return FAST
    return 1.0
import sys
ANS=[a for a in json.load(open('ans.json')) if a]+[165.9,237.6,382.3,176.0,247.1]
BUSY=json.load(open('busy.json')) if len(sys.argv)>1 else []
KEEP=BUSY+[[a-0.4,a+1.6] for a in ANS]
def split_P(a,b):
    # inside question screens: 1.0 where something happens, IDLE elsewhere
    cuts=sorted(set([a,b]+[min(max(x,a),b) for k in KEEP for x in k]))
    out=[]
    for u,v in zip(cuts,cuts[1:]):
        if v-u<0.05: continue
        m=(u+v)/2; busy=any(k[0]<=m<=k[1] for k in KEEP)
        out.append((u,v,1.0 if busy or v-u<0.8 else IDLE))
    return out
IDLE=2.2
pieces=[]
for k,a,b in runs:
    if k=='P' and BUSY: pieces+=split_P(a,b)
    else: pieces.append((a,b,run_speed(k,a,b)))
freezes={75.01:0.009896}   # raw time -> seconds; 75.01: keeps part 1 identical to the approved cut after the Q03g edit (13/12/2026)
def out(tr):
    o=GAME0
    for a,b,sp in pieces:
        if tr<=a: break
        o+=(min(tr,b)-a)/sp
    o+=sum(d for f,d in freezes.items() if f<tr)
    return o
prev=GAME0
for x in game:
    st=max(out(x['s']),prev+GAP)
    end=st+x['d']
    lim=out(x['h'])+freezes.get(x['h'],0)
    if end+PAD>lim: freezes[x['h']]=freezes.get(x['h'],0)+end+PAD-lim
    placed.append((x['id'],round(st,3),x['d'])); prev=end
def inv(o):
    lo,hi=0,RAWEND
    for _ in range(50):
        m=(lo+hi)/2
        if out(m)<o: lo=m
        else: hi=m
    return lo
busy=[[inv(st)-0.4,inv(st+d)+0.4] for i,st,d in placed if st>=GAME0]
json.dump(busy,open('busy.json','w'))
TOTAL=out(RAWEND)+freezes.get(RAWEND,0)+0.0
# end: freeze last frame so outro lines finish
endneed=prev+2.5-TOTAL
if endneed>0: freezes[RAWEND-0.25]=freezes.get(RAWEND-0.25,0)+endneed; TOTAL+=endneed
json.dump(dict(placed=placed,pieces=pieces,freezes=sorted(freezes.items()),SPLIT=SPLIT,GAME0=GAME0,TOTAL=TOTAL,lines={x['id']:x for x in L}),open('plan.json','w'),ensure_ascii=False,indent=0)
print(f'intro {GAME0:.1f}s  total {TOTAL:.1f}s  freezes {sum(freezes.values()):.1f}s in {len(freezes)}')
for f,d in sorted(freezes.items()):
    if d>4: print(' big freeze',f,round(d,1))

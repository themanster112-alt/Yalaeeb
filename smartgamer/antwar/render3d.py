# python3 render3d.py draft|final [SHOTS] [chk]
import json,os,subprocess,sys
mode=sys.argv[1];only=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2]!='all' else None;chk=len(sys.argv)>3
Q={'draft':dict(W=540,H=960,FPS=15,SAMPLES=8),'final':dict(W=1080,H=1920,FPS=30,SAMPLES=24)}[mode]
tl=json.load(open('tl.json'));L={l['id']:l for l in tl['L']}
CUE={'S04':{'g0':'استراتيجية','g1':'أكشن','g2':'مغامرة'},'S06':{'free':'مجاني','open':'ومفتوح'},'S07':{'ai':'بمساعدة'},'S08':{'w0':'بتوصفله','w1':'بيكتب','w2':'بتجرّب'},'S09':{'m':'مراحل','q':'مهمات','win':'فوز'},'S10':{'up':'بترفعها'},'S11':{'idea':'الفكرة'},'S12':{'idea':'فكرة'}}
for s in tl['SEG']:
    if s['k']!='3d' or (only and s['shot'] not in only):continue
    wt={}
    for k,word in CUE.get(s['shot'],{}).items():
        hit=[w for w in L[s['line']]['w'] if word in w[0]]
        if hit:wt[k]=round(hit[0][1]-s['a'],3)
    out=f"fr3d/{mode}/{s['shot']}";os.makedirs(out,exist_ok=True)
    env=dict(os.environ,SHOT=s['shot'],DUR=str(round(s['b']-s['a'],3)),OUT=os.path.abspath(out),WT=json.dumps(wt),**{k:str(v) for k,v in Q.items()})
    if chk:
        n=round((s['b']-s['a'])*Q['FPS']);env['FR']=f"{max(1,n//3)},{n-2}"
    r=subprocess.run(['xvfb-run','-a','-s','-screen 0 1280x1024x24','blender','-b','-P','shots.py'],env=env,capture_output=True,text=True)
    err=[l for l in (r.stdout+r.stderr).splitlines() if ('Error' in l or 'Traceback' in l) and 'distutils' not in l and 'Denoiser' not in l]
    print(s['shot'],'done',len(os.listdir(out)),'files',err[:3],flush=True)

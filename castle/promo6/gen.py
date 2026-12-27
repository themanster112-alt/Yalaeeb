# two-voice lines -> vo/<id>.wav (trimmed) + vo/<id>.words.json + vo/<id>.ts.json (chars)
import json,subprocess,time,os,sys,base64,re
V={'A':("jfMoB4tGRrc1xN0Tm05l",{"stability":0.0,"similarity_boost":0.8,"style":0.5,"speed":1.1}),
   'M':("zAHOVUiYXuxggpSljiCQ",{"stability":0.0,"similarity_boost":0.8,"style":0.5,"speed":1.05}),
   'B':("H48IdiQwyf50CXpP0dy0",{"stability":0.0,"similarity_boost":0.8,"style":0.6,"speed":1.08})}
def BODY(sp,t): return {"text":t,"model_id":"eleven_v4","voice_settings":V[sp][1]}
for ln in open('lines.tsv',encoding='utf8'):
    i,sp,t=ln.rstrip('\n').split('\t'); B=BODY(sp,t)
    if os.path.exists(f'vo/{i}.wav') and os.path.exists(f'vo/{i}.json') and json.load(open(f'vo/{i}.json'))==B: continue
    json.dump(B,open(f'vo/{i}.json','w'))
    for k in range(4):
        r=subprocess.run(['curl','-sS','-o',f'vo/{i}.ts.json','-w','%{http_code}','-X','POST',f'https://api.elevenlabs.io/v1/text-to-speech/{V[sp][0]}/with-timestamps?output_format=mp3_44100_128','-H','xi-api-key: x','-H','Content-Type: application/json','--data-binary',f'@vo/{i}.json'],capture_output=True,text=True,stdin=subprocess.DEVNULL)
        if r.stdout=='200': break
        print(i,'retry',r.stdout); time.sleep(3*(k+1))
    else: sys.exit('fail '+i)
    d=json.load(open(f'vo/{i}.ts.json')); open(f'vo/{i}.mp3','wb').write(base64.b64decode(d['audio_base64']))
    al=d.get('normalized_alignment') or d['alignment']
    ch,st,en=al['characters'],al['character_start_times_seconds'],al['character_end_times_seconds']
    s=''.join(ch); words=[]
    for m in re.finditer(r'\[[^\]]*\]|[^\s\[\]]+',s):
        if m.group().startswith('['): continue
        a,b=m.start(),m.end()-1; words.append([m.group(),st[a],en[b]])
    t0=max(0,words[0][1]-0.04); t1=words[-1][2]+0.12
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'vo/{i}.mp3','-af',f'atrim={t0}:{t1},asetpts=PTS-STARTPTS','-ar','48000','-ac','2',f'vo/{i}.wav'],check=True)
    json.dump([[w,round(a-t0,3),round(b-t0,3)] for w,a,b in words],open(f'vo/{i}.words.json','w'),ensure_ascii=False)
    print(i,'ok',round(t1-t0,2),flush=True)

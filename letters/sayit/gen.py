# knight voice lines with character timestamps -> vo/<id>.wav (trimmed) + vo/<id>.words.json
import json,subprocess,time,os,sys,base64,re
KID=lambda i:i.startswith("K") or i=="H1"
VOICE=lambda i:"tJHJUEHzOkMoPmJJ5jo2" if KID(i) else "XStdOGrEnYcHDtPeO41v"
def BODY(t,i): return {"text":t,"model_id":"eleven_v4","voice_settings":({"stability":0.4,"similarity_boost":0.8,"style":0.4,"speed":1.0} if KID(i) else {"stability":0.7,"similarity_boost":1.0,"style":0.0,"speed":1.0})}
for ln in open(sys.argv[1] if len(sys.argv)>1 else 'lines.tsv',encoding='utf8'):
    i,t=ln.rstrip('\n').split('\t')
    if os.path.exists(f'vo/{i}.wav') and os.path.exists(f'vo/{i}.json') and json.load(open(f'vo/{i}.json'))==BODY(t,i): continue
    json.dump(BODY(t,i),open(f'vo/{i}.json','w'))
    for k in range(4):
        r=subprocess.run(['curl','-sS','-o',f'vo/{i}.ts.json','-w','%{http_code}','-X','POST',f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE(i)}/with-timestamps?output_format=mp3_44100_128','-H','xi-api-key: x','-H','Content-Type: application/json','--data-binary',f'@vo/{i}.json'],capture_output=True,text=True,stdin=subprocess.DEVNULL)
        if r.stdout=='200': break
        print(i,'retry',r.stdout,open(f'vo/{i}.ts.json','rb').read()[:200]); time.sleep(3*(k+1))
    else: sys.exit('fail '+i)
    d=json.load(open(f'vo/{i}.ts.json')); open(f'vo/{i}.mp3','wb').write(base64.b64decode(d['audio_base64']))
    al=d.get('normalized_alignment') or d['alignment']
    ch,st,en=al['characters'],al['character_start_times_seconds'],al['character_end_times_seconds']
    # words (skip [tags])
    s=''.join(ch); words=[]; k=0
    for m in re.finditer(r'\[[^\]]*\]|[^\s\[\]]+',s):
        if m.group().startswith('['): continue
        a,b=m.start(),m.end()-1; words.append([m.group(),st[a],en[b]])
    t0=max(0,words[0][1]-0.04); t1=words[-1][2]+0.12
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'vo/{i}.mp3','-af',f'atrim={t0}:{t1},asetpts=PTS-STARTPTS','-ar','48000','-ac','2',f'vo/{i}.wav'],check=True)
    json.dump([[w,round(a-t0,3),round(b-t0,3)] for w,a,b in words],open(f'vo/{i}.words.json','w'),ensure_ascii=False)
    print(i,'ok',round(t1-t0,2),flush=True)

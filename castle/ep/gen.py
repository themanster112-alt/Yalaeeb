import json,subprocess,time,os,sys
STAB={'E00b':0.5,'E01':0.5,'E04':0.5}   # ending drifted to Egyptian at stability 0 -> steadier
V={'G':("jfMoB4tGRrc1xN0Tm05l",1.12),'K':("jN2L0WufWIAXnexEWTfh",1.05)}
def BODY(t,i,sp): return {"text":t,"model_id":"eleven_v4","voice_settings":{"stability":STAB.get(i,0.0),"similarity_boost":0.8,"style":0.5,"speed":sp}}
for ln in open('lines.tsv',encoding='utf8'):
    i,spk,_,_,_,t=ln.rstrip('\n').split('\t'); vid,sp=V[spk]
    if os.path.exists(f'vo/{i}.wav') and os.path.exists(f'vo/{i}.json') and json.load(open(f'vo/{i}.json'))==BODY(t,i,sp): continue
    body=BODY(t,i,sp)
    json.dump(body,open(f'vo/{i}.json','w'))
    for k in range(4):
        r=subprocess.run(['curl','-sS','-o',f'vo/{i}.mp3','-w','%{http_code}','-X','POST',f'https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128','-H','xi-api-key: x','-H','Content-Type: application/json','--data-binary',f'@vo/{i}.json'],capture_output=True,text=True,stdin=subprocess.DEVNULL)
        if r.stdout=='200': break
        print(i,'retry',r.stdout,open(f'vo/{i}.mp3','rb').read()[:200]); time.sleep(3*(k+1))
    else: sys.exit('fail '+i)
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'vo/{i}.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','2',f'vo/{i}.wav'])
    print(i,'ok',flush=True)

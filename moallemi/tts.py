import sys,json,subprocess,urllib.request
vid,tag=sys.argv[1],sys.argv[2]
for ln in open(sys.argv[3] if len(sys.argv)>3 else 'lines.tsv',encoding='utf8'):
    i,st,tx=ln.rstrip('\n').split('\t')
    body=json.dumps({'text':tx,'model_id':'eleven_v4','voice_settings':{'stability':0.5,'similarity_boost':0.8,'style':0.0,'speed':1.08}}).encode()
    r=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128',body,{'xi-api-key':'x','Content-Type':'application/json'})
    try: open(f'vo/{tag}_{i}.mp3','wb').write(urllib.request.urlopen(r).read())
    except Exception as e: print(i,e,getattr(e,'read',lambda:b'')()[:300]);sys.exit(1)
    d=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/{tag}_{i}.mp3'],capture_output=True,text=True).stdout.strip();print(tag,i,d)

import json,sys,urllib.request
def tts(vid,text,out,stab=0.4,sim=0.8,style=0.4):
    b=json.dumps({"text":text,"model_id":"eleven_v4","voice_settings":{"stability":stab,"similarity_boost":sim,"style":style,"speed":1.0}}).encode()
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{vid}",b,{"xi-api-key":"x","Content-Type":"application/json"})
    open(out,'wb').write(urllib.request.urlopen(r).read())
if __name__=='__main__':tts(*sys.argv[1:4])

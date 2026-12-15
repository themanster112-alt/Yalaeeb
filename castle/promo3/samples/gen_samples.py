import json,subprocess,sys
V={'A_faisal_saudi':('7398804d9eaf2f463899a907587c33a390591775784f87857b6d0e1e4e3e66f6','H48IdiQwyf50CXpP0dy0'),
   'B_zain_jordan':('6d7eec5e8a541fa75b9a55c53d7576fb69fc39dc7be8e1fa954ead145a39466d','yj98XMKoIiQ9r3DGZiml'),
   'C_mohammad_levant':('41839c1c92b75d730d7f38526b5fd3908382193965c766459add69a68e8c80a7','vszNunPGBVqJg1Qd4H7Z'),
   'D_rami_levant':('64cbc624eb5aab4e95a968e1f41d75402277cca6e549036ed17e56ea33bbbc9e','Ughw9ouHSYmmbRa0am9u')}
T="[excited] اللعبة الوحيدة اللي… بتتعلّم فيها وإنت بتلعب! كل مرحلة… لعبة جديدة! صورة مموّهة… اعرف شو هي! جاسوس مخبّى بين الحراس… لاقيه!"
def cr(*a): return subprocess.run(['curl','-sS',*a,'-H','xi-api-key: x'],capture_output=True,text=True).stdout
for n,(o,v) in V.items():
    if not sys.argv[1:] or n in sys.argv[1:]:
        print(n,'add',cr('-X','POST',f'https://api.elevenlabs.io/v1/voices/add/{o}/{v}','-H','Content-Type: application/json','-d',json.dumps({'new_name':n}))[:150])
        b=json.dumps({"text":T,"model_id":"eleven_v4","voice_settings":{"stability":0.0,"similarity_boost":0.8,"style":0.6,"speed":1.12}})
        r=subprocess.run(['curl','-sS','-o',f'{n}.mp3','-w','%{http_code}','-X','POST',f'https://api.elevenlabs.io/v1/text-to-speech/{v}?output_format=mp3_44100_128','-H','xi-api-key: x','-H','Content-Type: application/json','-d',b],capture_output=True,text=True)
        print(n,r.stdout)

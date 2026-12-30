"""Download CC0 models + studio HDRIs from Poly Haven into lib/, and write LICENSES.md."""
import json,os,sys,urllib.request,hashlib
MODELS=['gamepad','gaming_console','classic_laptop','circuit_board','Television_01','television_02','treasure_chest',
 'chess_set','rubber_duck_toy','lightbulb_01','Camera_01','Megaphone_01','boombox','football','baseball_01',
 'cardboard_box_01','digital_wrist_watch','metal_toolbox','dartboard','alarm_clock_01']
HDRIS=['cyclorama_hard_light','brown_photostudio_02','studio_small_09']
API='https://api.polyhaven.com'
def get(u):
    r=urllib.request.Request(u,headers={'User-Agent':'asset-fetch/1.0'});return urllib.request.urlopen(r,timeout=60).read()
def dl(u,p,md5=None):
    if os.path.exists(p) and (not md5 or hashlib.md5(open(p,'rb').read()).hexdigest()==md5):return
    os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'wb').write(get(u))
rows=[]
for kind,ids in [('models',MODELS),('hdris',HDRIS)]:
    for a in ids:
        try:
            info=json.loads(get(f'{API}/info/{a}'));f=json.loads(get(f'{API}/files/{a}'))
        except Exception as e:print('skip',a,e);continue
        if kind=='models':
            g=f['gltf']['1k']['gltf'];base=f'lib/models/{a}/'
            dl(g['url'],base+a+'.gltf',g['md5'])
            for rel,v in g['include'].items():dl(v['url'],base+rel,v['md5'])
        else:
            h=f['hdri']['1k']['hdr'];dl(h['url'],f'lib/hdri/{a}_1k.hdr',h['md5'])
        rows.append((kind,a,info['name'],', '.join(info.get('authors',{}).keys()),f'https://polyhaven.com/a/{a}'));print('ok',a)
with open('LICENSES.md','w') as o:
    o.write('# Asset licences\n\nAll assets below are from Poly Haven under **CC0** (public domain): free for commercial use, no attribution required.\n\n| Type | ID | Name | Author(s) | Source |\n|---|---|---|---|---|\n')
    for r in rows:o.write('| '+' | '.join(r)+' |\n')

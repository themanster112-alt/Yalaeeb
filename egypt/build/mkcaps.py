import json
from segs import *
ar=lambda n:str(n).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
caps=[];cues=[]
def add(id,html,a,b,top=False): caps.append({'id':id,'html':html}); cues.append((id,round(a,3),round(b,3),top))
GE=game_end()
# per-stadium counters + find cards
ST=STADIUMS+[(1e9,'',0)]
k0=0
for si,(s0,name,n) in enumerate(STADIUMS):
    fs=FINDS[k0:k0+n]; k0+=n
    a=out_t(s0) if si==0 else out_t(fs[0])-20  # counter starts with the stadium card
    a=out_t({0:0.0,1:66.0,2:146.0}[si]); end=out_t({0:61.8,1:141.2,2:394.6}[si])+0.1
    pts=[a]+[out_t(t) for t in fs]
    for k in range(n+1):
        if pts[k]<end: add(f'cnt{si}_{k}',f'<div class="cnt">👥 لقيت <b>{ar(k)}</b> من {ar(n)}</div>',pts[k],pts[k+1] if k<n else end)
    for j,t in enumerate(fs,1):
        nm=NAMES[FINDS.index(t)]
        add(f'f{si}_{j}',f'<div class="find"><div class="a">🎉 لقيت {nm}!</div><div class="b">{ar(j)} من {ar(n)}</div></div>',out_t(t),out_t(t)+3.2)
    add(f'stg{si}',f'<div class="stage"><div><div class="t">{name}</div><div class="s">{ar(n)} لاعبين مختبئين</div></div></div>' if n<11 else f'<div class="stage"><div><div class="t">{name}</div><div class="s">{ar(n)} لاعب مختبئ!</div></div></div>',out_t({0:0.3,1:66.0,2:146.0}[si]),out_t({0:0.3,1:66.0,2:146.0}[si])+3.6)
add('ok0','<div class="cap y"><span>✅ أسوان: ٦ من ٦</span></div>',out_t(61.8),out_t(64.5))
add('ok1','<div class="cap y"><span>✅ الإسكندرية: ٧ من ٧</span></div>',out_t(141.2),out_t(144.5))
add('ghost','<div class="cap r"><span>👻 شبح الفرعون بيهرب!</span></div>',out_t(281.5),out_t(286.0))
add('last','<div class="cap r"><span>ضل واحد بس!! 😱</span></div>',out_t(358.5),out_t(384.0))
add('win','<div class="cap y"><span>🏆 ٢٥ من ٢٥!! أنقذت كرة القدم بمصر</span></div>',out_t(396.5),out_t(397.9))
# drawn above the gamer cam
add('hook',f'<div class="hook"><span>٢٥ لاعب مختبئ بمصر 🇪🇬<br>وواحد منهم شبح فرعون! 👻</span></div>',0.2,5.7,True)
add('end','<div class="end"><div class="a">الحلقة الجاية: المغرب 🇲🇦</div><div class="b">وين بتتوقعوا نلاقي اللاعبين؟ اكتبولي بالتعليقات 💬</div><div class="c"><div style="background:#FF0033;color:#fff">🔔 اشترك</div><div style="background:#FFD23F;color:#111">🎮 العب «يا لعيب»</div></div></div>',GE+0.3,total(),True)
json.dump(caps,open('caps.json','w'),ensure_ascii=False); json.dump(cues,open('cues.json','w'))
json.dump([round(out_t(t),3) for t in FINDS],open('dings.json','w'))
print(len(caps))

import json
from segs import *
ar=lambda n:str(n).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
caps=[];cues=[]
def add(id,html,a,b,top=False): caps.append({'id':id,'html':html}); cues.append((id,round(a,3),round(b,3),top))
GE=game_end()
# per-stadium counters + find cards
k0=0
ST_A={0:0.0,1:169.0}; ST_E={0:166.5,1:547.0}
for si,(s0,name,n) in enumerate(STADIUMS):
    fs=FINDS[k0:k0+n]; k0+=n
    a=out_t(ST_A[si]); end=out_t(ST_E[si])
    pts=[a]+[out_t(t) for t in fs]
    for k in range(n+1):
        if pts[k]<end: add(f'cnt{si}_{k}',f'<div class="cnt">👥 لقيت <b>{ar(k)}</b> من {ar(n)}</div>',pts[k],pts[k+1] if k<n else end)
    for j,t in enumerate(fs,1):
        nm=NAMES[FINDS.index(t)]
        add(f'f{si}_{j}',f'<div class="find"><div class="a">🎉 لقيت {nm}!</div><div class="b">{ar(j)} من {ar(n)}</div></div>',out_t(t),out_t(t)+3.2)
    st=out_t(ST_A[si]+0.3)
    add(f'stg{si}',f'<div class="stage"><div><div class="t">{name}</div><div class="s">{ar(n)} لاعبين مختبئين</div></div></div>',st,st+3.6)
add('ok0','<div class="cap y"><span>✅ مراكش: ٨ من ٨</span></div>',out_t(166.6),out_t(168.9))
add('zel','<div class="cap y"><span>🟩 امشي عالزليج بالترتيب!</span></div>',out_t(320.5),out_t(325.0)+14.0)
add('last','<div class="cap r"><span>ضل واحد بس!! 😱</span></div>',out_t(490.0),out_t(531.5))
add('win','<div class="cap y"><span>🏆 ١٨ من ١٨!! أنقذت كرة القدم بالمغرب</span></div>',out_t(545.0),out_t(548.5))
add('packs','<div class="cap y"><span>🎁 فتح أظرف اللاعبين المميّزين</span></div>',out_t(P0+10.0),out_t(P0+14.0))
# drawn above the gamer cam
add('hook','<div class="hook"><span>١٨ لاعب مختبئ بالمغرب 🇲🇦<br>وواحد منهم جوّا مَعْلَم تاريخي! 🚪</span></div>',0.2,6.4,True)
add('end','<div class="end"><div class="a">الحلقة الجاية: قطر 🇶🇦</div><div class="b">وين بتتوقعوا نلاقي اللاعبين؟ اكتبولي بالتعليقات 💬</div><div class="c"><div style="background:#FF0033;color:#fff">🔔 اشترك</div><div style="background:#FFD23F;color:#111">🎮 العب «يا لعيب»</div></div></div>',GE+0.3,total(),True)
json.dump(caps,open('caps.json','w'),ensure_ascii=False); json.dump(cues,open('cues.json','w'))
json.dump([round(out_t(t),3) for t in FINDS],open('dings.json','w'))
print(len(caps))

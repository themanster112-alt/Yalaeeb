import json
from segs import *
ar=lambda n:str(n).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
caps=[];cues=[]
def add(id,html,a,b,top=False): caps.append({'id':id,'html':html}); cues.append((id,round(a,3),round(b,3),top))
G0=out_t(0); GE=game_end(); N=len(FINDS)
# counter (left, under game menu icon)
pts=[G0]+[out_t(t) for t in FINDS]
for k in range(N+1):
    add(f'cnt{k}',f'<div class="cnt">👥 لقيت <b>{ar(k)}</b> من {ar(N)}</div>',pts[k],pts[k+1] if k<N else GE)
for n,(t,name) in enumerate(zip(FINDS,NAMES),1):
    add(f'f{n}',f'<div class="find"><div class="a">🎉 لقيت {name}!</div><div class="b">{ar(n)} من {ar(N)}</div></div>',out_t(t),out_t(t)+3.2)
add('stg0','<div class="stage"><div><div class="t">ملعب الدمام 🇸🇦</div><div class="s">٩ لاعبين مختبئين</div></div></div>',out_t(44),out_t(44)+3.6)
add('dmok','<div class="cap y"><span>✅ الدمام: ٩ من ٩</span></div>',out_t(234),out_t(240.5))
add('stg1','<div class="stage"><div><div class="t">ملعب الرياض الكبير 🏟️</div><div class="s">١٣ لاعب مختبئ!</div></div></div>',out_t(241),out_t(241)+3.8)
add('cof','<div class="cap y"><span>☕ مهمة: اشرب ٣ فناجين… وامسكه!</span></div>',out_t(272),out_t(276.5))
add('last','<div class="cap r"><span>ضل واحد بس!! 😱</span></div>',out_t(499),out_t(510))
add('win',f'<div class="cap y"><span>🏆 {ar(N)} من {ar(N)}!! أنقذت كرة القدم بالسعودية</span></div>',out_t(521),out_t(525))
# drawn above the gamer cam
add('hook',f'<div class="hook"><span>{ar(N)} لاعب مختبئ بالسعودية 🇸🇦<br>وواحد بدّه يشربني قهوة! ☕</span></div>',0.2,5.9,True)
add('end','<div class="end"><div class="a">الحلقة الجاية: مصر 🇪🇬</div><div class="b">وين بتتوقعوا نلاقي اللاعبين؟ اكتبولي بالتعليقات 💬</div><div class="c"><div style="background:#FF0033;color:#fff">🔔 اشترك</div><div style="background:#FFD23F;color:#111">🎮 العب «يا لعيب»</div></div></div>',GE+0.3,total(),True)
json.dump(caps,open('caps.json','w'),ensure_ascii=False); json.dump(cues,open('cues.json','w'))
json.dump([round(out_t(t),3) for t in FINDS],open('dings.json','w'))
print(len(caps))

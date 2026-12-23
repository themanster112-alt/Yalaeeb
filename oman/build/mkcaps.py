import json
from segs import *
ar=lambda n:str(n).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
caps=[];cues=[]
def add(id,html,a,b,top=False): caps.append({'id':id,'html':html}); cues.append((id,round(a,3),round(b,3),top))
GE=game_end()
s0,name,n=STADIUMS[0]
a=out_t(16.0); end=out_t(329.5)
pts=[a]+[out_t(t) for t in FINDS]
for k in range(n+1):
    if pts[k]<end: add(f'cnt_{k}',f'<div class="cnt">👥 لقيت <b>{ar(k)}</b> من {ar(n)}</div>',pts[k],pts[k+1] if k<n else end)
for j,t in enumerate(FINDS,1):
    add(f'f_{j}',f'<div class="find"><div class="a">🎉 لقيت {NAMES[j-1]}!</div><div class="b">{ar(j)} من {ar(n)}</div></div>',out_t(t),out_t(t)+3.2)
st=out_t(16.3)
add('stg',f'<div class="stage"><div><div class="t">{name}</div><div class="s">{ar(n)} لاعب مختبئ</div></div></div>',st,st+3.6)
add('lineup','<div class="cap y"><span>⭐ تشكيلتي: ٩١ • ناقصني جناح يمين</span></div>',out_t(6.2),out_t(10.8))
add('event','<div class="cap y"><span>📅 الحدث: الجمعة • ٨ المسا</span></div>',out_t(27.2),out_t(33.0))
add('attar','<div class="cap r"><span>👻 العطّار الخفي: اتبع حامي وبارد!</span></div>',out_t(78.5),out_t(85.8))
add('friend','<div class="cap y"><span>🤝 العب مع صاحبك وخلّصوا الدول سوا</span></div>',out_t(152.5),out_t(161.5))
add('radar','<div class="cap y"><span>📡 اشتريت الرادار</span></div>',out_t(195.3),out_t(198.3))
add('run','<div class="cap r"><span>🏃 الخفي بيهرب! ⚽ شوط عليه</span></div>',out_t(318.6),out_t(327.4))
add('win','<div class="cap y"><span>🏆 ١٢ من ١٢!! أنقذت كرة القدم بعُمان</span></div>',out_t(331.3),out_t(333.6))
add('packs','<div class="cap y"><span>🎁 فتح أظرف الألبوم</span></div>',out_t(348.2),out_t(352.3))
add('libya','<div class="cap y"><span>🇱🇾 ملعب طرابلس الكبير: آخر ملاعب العرب</span></div>',out_t(432.2),out_t(437.5))
add('hook','<div class="hook"><span>١٢ لاعب مختبئ بملعب مسقط 🇴🇲<br>وواحد منهم ما بينشاف أبداً! 👻</span></div>',0.2,5.7,True)
add('end','<div class="end"><div class="a">الحلقة الجاية: ليبيا 🇱🇾</div><div class="b">وين بتتوقعوا نلاقي اللاعبين؟ اكتبولي بالتعليقات 💬</div><div class="c"><div style="background:#FF0033;color:#fff">🔔 اشترك</div><div style="background:#FFD23F;color:#111">🎮 العب «يا لعيب»</div></div></div>',GE+0.3,total(),True)
json.dump(caps,open('caps.json','w'),ensure_ascii=False); json.dump(cues,open('cues.json','w'))
json.dump([round(out_t(t),3) for t in FINDS],open('dings.json','w'))
print(len(caps))

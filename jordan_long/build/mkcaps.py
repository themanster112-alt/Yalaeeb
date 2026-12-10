import json
from segs import *
ar=lambda n:str(n).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
finds=[(23.5,'الحارس النايم 😴'),(29.5,'الجناح الطاير 🪽'),(39.5,'المدافع الصخرة 🪨'),(50.5,'أبو صاروخ 🚀'),(78,'الكابتن خجول 😳'),
(93,'الشبح 👻'),(104,'أبو الكعب 👟'),(118,'الجوعان 🍔'),(195.5,'عبّود البتراوي 🏛️'),(246,'عدّاء السيل ⭐🏃'),(255.5,'أبو كرة ⚽'),(261,'المصاب 🚑'),
(274.5,'الظهير الطاير 🦅'),(304.5,'الهدّاف الصغير 🎯'),(323.5,'المدلّل 👑'),(333.5,'العنيد 😤'),(411.5,'الحريف 🔥')]
caps=[];cues=[]
def add(id,html,a,b): caps.append({'id':id,'html':html}); cues.append((id,round(a,3),round(b,3)))
H=HOOK[1]-HOOK[0]; END=total()-ENDFREEZE
add('hook','<div class="hook"><span>١٧ لاعب مختبئ بملاعب الأردن 🇯🇴<br>قدرت ألاقيهم كلهم؟ 🔍</span></div>',0,H)
# counter
pts=[out_t(12)]+[out_t(t) for t,_ in finds]+[END]
for k in range(18):
    if k<17: a,b=pts[k],pts[k+1]
    else: a,b=pts[17],END
    add(f'cnt{k}',f'<div class="cnt st" style="-webkit-text-stroke:0">👥 لقيت <b>{ar(k)}</b> من ١٧</div>',a,b)
for n,(t,name) in enumerate(finds,1):
    add(f'f{n}',f'<div class="find"><div class="a">🎉 لقيت {name}!</div><div class="b st">{ar(n)} من ١٧</div></div>',out_t(t),out_t(t)+3.2)
add('stg1','<div class="stage"><div><div class="t">ملعب الأردن الصغير 🇯🇴</div><div class="s">٥ لاعبين مختبئين</div></div></div>',out_t(12),out_t(12)+3.2)
add('stg2','<div class="stage"><div><div class="t">ملعب الأردن الكبير 🏟️</div><div class="s">١٢ لاعب مختبئ!</div></div></div>',out_t(84),out_t(84)+3.4)
for id,txt,cls,a,b in [('c1','وين راحوا؟ 🤔','',18,23),('c2','⏱️ تحدّي: بتلحقني؟ قبل ٣٩ ثانية!','y',128,140),('c3','❌ ما لحقته!','r',163,170),
  ('c4','مرة كمان! 💪','y',172,180),('c5','خزنة البترا؟! 😮','y',189,195),('c6','رجع عدّاء السيل! 🏃','y',238,245.5),
  ('c7','مش عارف مين ضل 😩','',283,300),('c8','ضل واحد بس!! 😱','r',335,342),('c9','📡 اشتريت الرادار!','y',348,352),('c10','قريب… قريب… 👀','',390,402),('c11','🏆 ١٧ من ١٧!! لقيتهم كلهم','y',414.5,421)]:
    add(id,f'<div class="cap {cls}"><span>{txt}</span></div>',out_t(a),out_t(b))
add('fact1','<div class="fact"><div class="h">🏛️ هل تعرف؟</div><div class="b">خزنة البترا محفورة بالصخر من أكتر من ٢٠٠٠ سنة،<br>وهي من عجائب الدنيا السبع الجديدة 🇯🇴</div></div>',out_t(199),out_t(206)+2.5)
add('fact2','<div class="fact"><div class="h">⚽ هل تعرف؟</div><div class="b">منتخب الأردن وصل لنهائي كاس آسيا ٢٠٢٣،<br>وتأهّل لكاس العالم ٢٠٢٦ لأول مرة بتاريخه! 🇯🇴</div></div>',out_t(427),END)
add('end','<div class="end"><div class="a">أي دولة بدكم الحلقة الجاية؟ 👇</div><div class="b">اكتبولي بالتعليقات 💬<br>«يا لعيب» لعبة عربية على روبلوكس<br>فيها ملاعب دول ولاعبين مخبّايين 🌍</div><div class="c"><div style="background:#FF0033;color:#fff">🔔 اشترك</div><div style="background:#FFD23F;color:#111">🎮 العب «يا لعيب»</div></div></div>',END,total())
json.dump(caps,open('caps.json','w'),ensure_ascii=False); json.dump(cues,open('cues.json','w'))
json.dump([round(out_t(t),3) for t,_ in finds],open('dings.json','w'))
print(len(caps))

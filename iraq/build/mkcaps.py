import json
from segs import *
ar=lambda n:str(n).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
basra=[(8,),(22,),(38,),(52,),(66,),(76,)]
finds=[(87.5,'الخفي 🫥'),(96.75,'الحريف الصغير ⚡'),(108,'أبو الأخبار 📰'),(133.5,'حارس القلعة 🏰'),(144.25,'الكزّاوي 😎'),(153.5,'الحلواني 🍬'),(166.25,'فوق السطوح 🏠'),(190.25,'أبو جبيرة 🩹'),
(228,'المعلّق 🎙️'),(275.75,'أبو دجلة 🌊'),(292.5,'سومر البابلي 🏛️'),(353,'أبو التمر ⭐🌴'),(363.75,'أبو الباص 🚌'),(372.5,'الأمير 👑'),(383.5,'البرق ⚡'),(398.75,'نجم الشاشة 📺'),
(417,'أبو سمچة 🐟'),(424.25,'الكزّاي 😏'),(429,'المكسور 🤕'),(444,'الطاير 🕊️'),(469.25,'النسر 🦅')]
caps=[];cues=[]
def add(id,html,a,b): caps.append({'id':id,'html':html}); cues.append((id,round(a,3),round(b,3)))
H=HOOK[1]-HOOK[0]; END=total()-ENDFREEZE
add('hook','<div class="hook"><span>٢٧ لاعب مختبئ بملاعب العراق 🇮🇶<br>وواحد طلب مني تمر! 🌴</span></div>',0,H)
pts=[out_t(0)]+[out_t(t[0]) for t in basra]+[out_t(t) for t,_ in finds]
for k in range(28):
    a=pts[k]; b=pts[k+1] if k<27 else END
    add(f'cnt{k}',f'<div class="cnt st" style="-webkit-text-stroke:0">👥 لقيت <b>{ar(k)}</b> من ٢٧</div>',a,b)
for n,(t,name) in enumerate(finds,7):
    add(f'f{n}',f'<div class="find"><div class="a">🎉 لقيت {name}!</div><div class="b st">{ar(n)} من ٢٧</div></div>',out_t(t),out_t(t)+3.2)
add('stg0','<div class="stage"><div><div class="t">ملعب البصرة 🇮🇶 ⚡</div><div class="s">السهم • الكابتن • الحارس الأخضر<br>أبو نخلة • البحّار • أبو هدف</div></div></div>',out_t(4),out_t(72))
add('basok','<div class="cap y"><span>✅ البصرة: ٦ من ٦</span></div>',out_t(72),out_t(79))
add('stg1','<div class="stage"><div><div class="t">ملعب أربيل 🏰</div><div class="s">٨ لاعبين مختبئين</div></div></div>',out_t(79),out_t(79)+3.2)
add('stg2','<div class="stage"><div><div class="t">ملعب بغداد الكبير 🏟️</div><div class="s">١٣ لاعب مختبئ!</div></div></div>',out_t(197),out_t(197)+3.4)
dates=[(240,'١'),(245.75,'٢'),(308.25,'٣'),(317.75,'٤'),(330,'٥')]
for id,txt,cls,a,b in [('q1','🌴 مهمة: جيبلي ٥ تمرات!','y',231.5,239.5),('c7','مش عارف وين الباقي 🤔','',113,128),('c8','✅ خلصنا أربيل!','y',192.75,197),
  ('c9','نهر دجلة 🌊','',258,272),('c10','بوابة عشتار 💙','y',281,291),('c11','ضل واحد بس!! 😱','r',446,466),('c12','🏆 ٢٧ من ٢٧!! لقيتهم كلهم','y',472.5,477),('c13','📞 عرض جديد… من السعودية! 🇸🇦','y',477,482)]:
    add(id,f'<div class="cap {cls}"><span>{txt}</span></div>',out_t(a),out_t(b))
for k,(t,n) in enumerate(dates):
    add(f'dt{k}',f'<div class="cap y"><span>🌴 تمرات: {n} من ٥</span></div>',out_t(t),out_t(t)+3)
add('fact0','<div class="fact"><div class="h">🏰 هل تعرف؟</div><div class="b">قلعة أربيل من أقدم الأماكن المسكونة بالعالم،<br>ومسجّلة بالتراث العالمي لليونسكو 🇮🇶</div></div>',out_t(141),out_t(148)+1)
add('fact1','<div class="fact"><div class="h">🏛️ هل تعرف؟</div><div class="b">بوابة عشتار انبنت ببابل من أكتر من ٢٥٠٠ سنة،<br>وكانت من أجمل بوابات العالم القديم 💙</div></div>',out_t(296),out_t(305))
add('fact2','<div class="fact"><div class="h">⚽ هل تعرف؟</div><div class="b">منتخب العراق فاز بكاس آسيا سنة ٢٠٠٧ 🏆<br>ولعب بكاس العالم ١٩٨٦ 🇮🇶</div></div>',out_t(485.5),END)
add('end','<div class="end"><div class="a">الحلقة الجاية: السعودية 🇸🇦</div><div class="b">شو رأيكم؟ اكتبولي بالتعليقات 💬<br>«يا لعيب» لعبة عربية على روبلوكس<br>فيها ملاعب دول ولاعبين مخبّايين 🌍</div><div class="c"><div style="background:#FF0033;color:#fff">🔔 اشترك</div><div style="background:#FFD23F;color:#111">🎮 العب «يا لعيب»</div></div></div>',END,total())
json.dump(caps,open('caps.json','w'),ensure_ascii=False); json.dump(cues,open('cues.json','w'))
json.dump([round(out_t(t[0]),3) for t in basra]+[round(out_t(t),3) for t,_ in finds]+[round(out_t(t),3) for t,_ in dates],open('dings.json','w'))
print(len(caps))

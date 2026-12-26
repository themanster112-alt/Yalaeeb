const {chromium}=require('playwright');const fs=require('fs');
const C=[
 ['c1','<div>💅💕 <span class="big">جمالك لباب بيتك!</span> 💕</div>'],
 ['c2','<div>قسم الأظافر في</div><div class="en">Infinity Beauty Nails</div><div class="sm">بيوفرلك خدمة منزلية بكل راحة وخصوصية 🌸</div>'],
 ['c3','<div>مشغولة وما عندك وقت تطلعي؟</div>'],
 ['c4','<div>والدة ومش قادرة تتركي البيبي؟</div>'],
 ['c5','<div>عندك أطفال وصعب تتركيهم؟</div>'],
 ['c6','<div>بتحبي تهتمي بجمالك</div><div>وإنتِ مرتاحة في بيتك؟ 🥰</div>'],
 ['c7','<div>إحنا بنوصلك وين ما كنتِ</div><div class="sm">وبنهتم بجمالك من غير ما تتعبي حالك 💗</div>'],
 ['s1','<div>✨ منكير وبديكير</div>'],['s2','<div>✨ جل كلر</div>'],['s3','<div>✨ عناية وجمال لأظافرك</div>'],
 ['c9','<div class="sm">📞 للحجز والاستفسار</div><div class="num">0781130405</div>'],
 ['e1','<div class="num big2">📞 0781130405</div>','end'],
 ['e2','<div class="slog">جمالك عنا بلا حدود 💕</div>','end']];
const css=`body{margin:0;background:transparent}
.card{display:inline-block;direction:rtl;text-align:center;padding:26px 54px;border-radius:44px;background:linear-gradient(180deg,rgba(18,12,10,.78),rgba(40,26,18,.78));border:3px solid #D4A94F;box-shadow:0 0 0 2px rgba(0,0,0,.35),0 10px 30px rgba(0,0,0,.35);
font-family:'Noto Naskh Arabic','Noto Color Emoji';font-weight:700;font-size:64px;line-height:1.45;color:#fff}
.card.end{background:none;border:none;box-shadow:none}
.big{font-size:80px;background:linear-gradient(180deg,#FFE6A8,#D4A94F 60%,#B07F2A);-webkit-background-clip:text;color:transparent}
.sm{font-size:50px;color:#F3DDB0}.en{font-family:'DejaVu Serif';font-size:52px;color:#E9C46A;letter-spacing:1px;unicode-bidi:isolate;direction:ltr}
.num{font-family:'DejaVu Serif','Noto Color Emoji';direction:ltr;unicode-bidi:isolate;font-size:76px;color:#E9C46A;letter-spacing:3px}
.big2{font-size:70px;color:#fff}.slog{font-size:72px;color:#F6D58E}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:600}});const meta={};
 for(const [id,h,cls] of C){await p.setContent(`<html><head><style>${css}</style></head><body><div id="c" class="card ${cls||''}">${h}</div></body></html>`);await p.evaluate(()=>document.fonts.ready);
  const el=await p.$('#c');await el.screenshot({path:`cards/${id}.png`,omitBackground:true});const bb=await el.boundingBox();meta[id]=[Math.round(bb.width),Math.round(bb.height)]}
 fs.writeFileSync('cards/meta.json',JSON.stringify(meta));await b.close()})();

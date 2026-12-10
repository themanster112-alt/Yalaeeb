const { chromium } = require('playwright');
const caps = [
 ['hook','🕵️ بتعرف تجاوب؟<br><span class="s">وحدة من الأربعة جاسوس!</span>','band'],
 ['r1','الجولة 1️⃣ • مين الجاسوس؟ 🤔','band'],
 ['rev1','✅ الجاسوس: العراق!<br><span class="s">الباقي كلهم بمجلس التعاون الخليجي</span>','band win'],
 ['r2','الجولة 2️⃣ • مين الجاسوس؟ 🤔','band'],
 ['rev2','✅ الجاسوس: الألمنيوم!<br><span class="s">الباقي كلهم معادن ثمينة 💎</span>','band win'],
 ['r3','الجولة الأخيرة 3️⃣ 🔥','band'],
 ['ask','❓ مين الجاسوس؟<br><span class="s">اكتب جوابك بالتعليقات 👇</span>','band win'],
 ['promo','🏰 أبطال القلعة • قريباً على Google Play','promo'],
 ['cd3','3','cd'],['cd2','2','cd'],['cd1','1','cd'],
];
const css = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;overflow:hidden}
body{font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl;position:relative}
.band{position:absolute;left:30px;right:30px;top:18px;height:220px;display:flex;align-items:center;justify-content:center}
.box{background:linear-gradient(180deg,rgba(40,24,10,.93),rgba(20,12,6,.93));border:5px solid #E8B64C;border-radius:34px;padding:10px 40px;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.5);font-weight:900;color:#FFE7A3;font-size:60px;line-height:1.35}
.win .box{border-color:#5BD16A;color:#C9FFB8}
.s{font-size:40px;color:#fff;font-weight:800}
.promo{position:absolute;left:60px;right:60px;top:1640px;display:flex;justify-content:center}
.promo .box{font-size:44px;padding:14px 36px;background:rgba(232,182,76,.95);color:#1c1006;border-color:#2a1606}
.cd{position:absolute;left:0;right:0;top:1580px;display:flex;justify-content:center}
.cd .c{width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,#3a220c,#1a0f05);border:12px solid #FFD54A;display:flex;align-items:center;justify-content:center;font-size:200px;font-weight:900;color:#FFD54A;font-family:'Noto Kufi Arabic';box-shadow:0 0 60px rgba(255,213,74,.6)}
`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [id, text, kind] of caps) {
    let body;
    if (kind==='cd') body=`<div class="cd"><div class="c">${text}</div></div>`;
    else if (kind==='promo') body=`<div class="promo"><div class="box">${text}</div></div>`;
    else body=`<div class="${kind}"><div class="box">${text}</div></div>`;
    await p.setContent(`<html><head><style>${css}</style></head><body>${body}</body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `ov/${id}.png`, omitBackground: true });
  }
  await b.close();
})();

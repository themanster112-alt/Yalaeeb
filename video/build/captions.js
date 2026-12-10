const { chromium } = require('playwright');
const caps = [
  ['v01', 'رونالدو عم يهرب مني!! 😱', 'hook'],
  ['v02', 'بلّشت رحلتي بملعب لشبونة 🏟️🇵🇹', 'n'],
  ['v03', 'وأول لاعب طلعلي... الدون! 🐐', 'n'],
  ['v04', 'ولك ارجع هووون!! 😤', 'n'],
  ['v05', 'يا رونالدو ارحمني شوي! 😩', 'n'],
  ['v06', 'مش مباراة نهائي هي! 😂', 'n'],
  ['v07', 'أخيرااا مسكته!! 🔥', 'win'],
  ['v08', 'في لاعب تاني مخبّى بالملعب... 👀', 'n'],
  ['v09', 'وين ممكن يكون؟ 🤔', 'n'],
  ['v10', 'شكلها بدها طلعة لفوق 🧗‍♂️', 'n'],
  ['v11', 'يلا يا لعيب، شد حيلك! 💪', 'n'],
  ['v12', 'كمان شوي... قربنا... ⬆️', 'n'],
  ['v13', 'مين يا ترى؟ 🤔', 'n'],
  ['v14', 'لقيت حارس الأضواء!! 🎉', 'win'],
];
const css = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;overflow:hidden}
body{font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl;position:relative}
.cap{position:absolute;left:50px;right:50px;top:230px;height:300px;display:flex;align-items:center;justify-content:center;text-align:center}
.t{font-weight:900;color:#fff;font-size:78px;line-height:1.35;paint-order:stroke fill;-webkit-text-stroke:16px #000;
   text-shadow:0 8px 0 rgba(0,0,0,.55)}
.hook .t{font-size:92px;color:#FFE135}
.win .t{font-size:98px;color:#FFE135;transform:rotate(-3deg)}
.badge{position:absolute;left:0;right:0;top:1465px;display:flex;justify-content:center}
.badge span{background:rgba(0,0,0,.6);border:4px solid #FFD23F;color:#fff;border-radius:60px;padding:10px 44px;
   font-weight:800;font-size:46px}
.end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;text-align:center;padding:0 60px}
.end .a{font-weight:900;font-size:96px;color:#FFE135;paint-order:stroke fill;-webkit-text-stroke:16px #000}
.end .b{font-weight:800;font-size:62px;color:#fff;paint-order:stroke fill;-webkit-text-stroke:12px #000;line-height:1.5}
.end .c{margin-top:30px;background:#FFD23F;color:#111;border-radius:70px;padding:18px 56px;font-weight:900;font-size:58px;border:6px solid #000}
`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [id, text, kind] of caps) {
    let body;
    if (kind === 'badge') body = `<div class="badge"><span>🎮 يا لعيب • روبلوكس</span></div>`;
    else if (kind === 'end') body = `<div class="end"><div class="a">باقي ١٢ لاعب... 👀</div>
      <div class="b">مين بدك ألاقي بالحلقة الجاية؟<br>اكتبلي بالتعليقات 👇</div>
      <div class="c">العب «يا لعيب» على روبلوكس 🎮</div></div>`;
    else body = `<div class="cap ${kind}"><div class="t">${text}</div></div>`;
    await p.setContent(`<html><head><style>${css}</style></head><body>${body}</body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `/home/user/video/build/ov/${id}.png`, omitBackground: true });
  }
  await b.close();
})();

const { chromium } = require('playwright');
const caps = [
  ['j01', 'آخر لاعب بالأردن كان مخبّى بمكان ما بتتوقعه!! 😱', 'hook'],
  ['j02', 'ملعب الأردن الكبير 🇯🇴', 'n'],
  ['j03', 'لقيت اللاعب ١١! 🎉', 'win'],
  ['j04', 'ضل لاعب واحد... وينه؟! 🤔', 'n'],
  ['j05', 'دوّرت بكل زاوية بالملعب 🔍', 'n'],
  ['j06', 'استنى... شو هاد؟! 😳', 'n'],
  ['j07', 'البتراء جنب الملعب!! 😍🇯🇴', 'win'],
  ['j08', 'خلّيني فوت جوّا... 👀', 'n'],
  ['j09', 'لقيته!! آخر لاعب 🔥', 'win'],
  ['j10', '', 'fact'],
  ['j11', 'خلّصت الأردن!! 🏆🇯🇴', 'win'],
  ['j12', 'وإجاني عرض من العراق 📞🇮🇶', 'n'],
  ['jend', '', 'end'],
];
const css = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;overflow:hidden}
body{font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl;position:relative}
.cap{position:absolute;left:50px;right:50px;top:200px;height:330px;display:flex;align-items:center;justify-content:center;text-align:center}
.t{font-weight:900;color:#fff;font-size:76px;line-height:1.35;paint-order:stroke fill;-webkit-text-stroke:16px #000;text-shadow:0 8px 0 rgba(0,0,0,.55)}
.hook .t{font-size:74px;color:#FFE135}
.win .t{font-size:94px;color:#FFE135;transform:rotate(-3deg)}
.fact{position:absolute;left:50px;right:50px;top:150px;background:rgba(10,20,40,.88);border:6px solid #FFD23F;border-radius:40px;padding:34px 40px;text-align:center}
.fact .h{font-weight:900;font-size:68px;color:#FFE135}
.fact .b{margin-top:14px;font-weight:800;font-size:50px;color:#fff;line-height:1.6}
.end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:36px;text-align:center;padding:0 60px}
.end .a{font-weight:900;font-size:92px;color:#FFE135;paint-order:stroke fill;-webkit-text-stroke:16px #000}
.end .b{font-weight:800;font-size:56px;color:#fff;paint-order:stroke fill;-webkit-text-stroke:12px #000;line-height:1.5}
.end .c{margin-top:24px;background:#FFD23F;color:#111;border-radius:70px;padding:18px 56px;font-weight:900;font-size:56px;border:6px solid #000}
`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [id, text, kind] of caps) {
    let body;
    if (kind === 'fact') body = `<div class="fact"><div class="h">🏛️ هل تعرف؟</div><div class="b">البتراء منحوتة بالصخر الوردي من أكتر من ٢٠٠٠ سنة، ووحدة من عجائب الدنيا السبع الجديدة! 🤩</div></div>`;
    else if (kind === 'end') body = `<div class="end"><div class="a">الحلقة الجاية: العراق 🇮🇶</div>
      <div class="b">«يا لعيب» لعبة عربية لكل الأعمار<br>فيها دول كتير ومعلومات عن كل دولة 🌍</div>
      <div class="b">شو الدولة اللي بدكم ياها بعدها؟ 👇</div>
      <div class="c">العب «يا لعيب» على روبلوكس 🎮</div></div>`;
    else body = `<div class="cap ${kind}"><div class="t">${text}</div></div>`;
    await p.setContent(`<html><head><style>${css}</style></head><body>${body}</body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `ov/${id}.png`, omitBackground: true });
  }
  await b.close();
})();

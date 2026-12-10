const { chromium } = require('playwright');
const caps = [
  ['c01','لعبة عربية بتتعلّم فيها<br>وإنت عم تلعب! 🧠','t2'],
  ['c02','أكتر من 300 مرحلة 🗺️','t1'],
  ['c03','🧱 ركّب الجمع','mode'],
  ['c04','✅ صح ولا خطأ ❌','mode'],
  ['c05','🔍 الصورة الغامضة','mode'],
  ['c06','🃏 ذاكرة الحارس','mode'],
  ['c07','🕵️ الجاسوس','mode'],
  ['c08','📜 رسالة الملك','mode'],
  ['c09','⚔️ تحدّى صحابك!<br><span class="s">على نفس الموبايل أو أونلاين 🌐</span>','t2'],
  ['c10','👦 أسئلة للصغار<br>🧔 وأسئلة للكبار','t2'],
  ['c11','جاوب صح... واضرب<br>قلعة خصمك! 🏰💥','t2'],
  ['c12','أو اسرق غنيمته! 💰','t1'],
  ['c13','👑 اللي بيحتل القلعة<br>هو البطل!','t2'],
  ['end','','end'],
];
const css = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;overflow:hidden}
body{font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl;position:relative}
.band{position:absolute;left:30px;right:30px;top:18px;height:220px;display:flex;align-items:center;justify-content:center}
.box{background:linear-gradient(180deg,rgba(40,24,10,.92),rgba(20,12,6,.92));border:5px solid #E8B64C;border-radius:34px;padding:10px 40px;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.5)}
.txt{font-weight:900;color:#FFE7A3;line-height:1.35}
.t1 .txt{font-size:66px}.t2 .txt{font-size:56px}.mode .txt{font-size:76px;color:#FFD54A}
.s{font-size:42px;color:#fff;font-weight:800}
.end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;text-align:center;padding:0 60px}
.end .a{font-weight:900;font-size:118px;color:#FFD54A;paint-order:stroke fill;-webkit-text-stroke:18px #2a1606;text-shadow:0 10px 0 rgba(0,0,0,.5)}
.end .b{font-weight:800;font-size:54px;color:#fff;paint-order:stroke fill;-webkit-text-stroke:10px #000;line-height:1.5}
.end .c{background:#E8B64C;color:#1c1006;border-radius:70px;padding:20px 54px;font-weight:900;font-size:58px;border:6px solid #2a1606}
`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [id, text, kind] of caps) {
    const body = kind === 'end'
      ? `<div class="end"><div class="a">أبطال القلعة 🏰</div>
         <div class="b">مراحل فردية • تحدّي جماعي<br>أسئلة للصغار والكبار</div>
         <div class="c">قريباً على Google Play ▶️</div>
         <div class="b">منشن صاحبك اللي بدك تتحدّاه 👇</div></div>`
      : `<div class="band ${kind}"><div class="box"><div class="txt">${text}</div></div></div>`;
    await p.setContent(`<html><head><style>${css}</style></head><body>${body}</body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `ov/${id}.png`, omitBackground: true });
  }
  await b.close();
})();

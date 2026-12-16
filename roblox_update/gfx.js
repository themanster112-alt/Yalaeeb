const { chromium } = require('playwright'); const fs = require('fs'); const D = process.argv[2];
const items = JSON.parse(fs.readFileSync(D + '/cap/items.json', 'utf8'));
const im = n => 'data:image/png;base64,' + fs.readFileSync(D + '/img/' + n + '.png').toString('base64');
const base = `*{margin:0;padding:0;box-sizing:border-box}html,body{background:transparent;overflow:hidden}
body{font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl}`;
const capcss = `.cap{width:1080px;height:260px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 30px}
.t{font-weight:900;font-size:86px;line-height:1.25;color:#fff;paint-order:stroke fill;-webkit-text-stroke:15px #120a02;text-shadow:0 8px 0 rgba(0,0,0,.55)}
.t span{display:inline-block;margin:0 9px}.t span.on{color:#FFD23F;transform:scale(1.14)}`;
const big = `font-weight:900;paint-order:stroke fill;-webkit-text-stroke:14px #120a02;text-shadow:0 8px 0 rgba(0,0,0,.5)`;
const pages = {
 header: [`.h{display:inline-block;margin:10px;padding:14px 40px;border-radius:60px;background:rgba(20,12,40,.85);border:4px solid #FFD23F;font-weight:900;font-size:46px;color:#FFD23F}`,
          `<div class="h">🎮 يا لعيب · اللاعب الذكي</div>`, 1080, 140],
 ideas: [`.c{width:900px;height:1100px;border-radius:44px;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 20%,#2c5bd6,#10173d 75%)}
  .t{position:absolute;top:70px;left:0;right:0;text-align:center;font-size:96px;color:#FFD23F;${big}}
  .s{position:absolute;top:220px;left:0;right:0;text-align:center;font-size:150px}`,
  `<div class="c"><div class="t">شو كان ناقص؟</div><div class="s">🤔</div></div>`, 900, 1100],
 b1: [`.p{display:inline-block;margin:14px;max-width:760px;padding:26px 40px;border-radius:44px 44px 44px 10px;background:#fff;color:#1a1a2e;font-weight:900;font-size:54px;line-height:1.35;box-shadow:0 12px 26px rgba(0,0,0,.45)}`, `<div class="p">ياريت تضيفوا<br>حيوانات أليفة 🐶</div>`, 820, 250],
 b2: [`.p{display:inline-block;margin:14px;max-width:760px;padding:26px 40px;border-radius:44px 44px 10px 44px;background:#FFD23F;color:#1a1a2e;font-weight:900;font-size:52px;line-height:1.35;box-shadow:0 12px 26px rgba(0,0,0,.45)}`, `<div class="p">ليش ما في لاعبين بيهربوا<br>واحنا نلحقهم؟ 🏃</div>`, 820, 250],
 b3: [`.p{display:inline-block;margin:14px;max-width:760px;padding:26px 40px;border-radius:44px 44px 44px 10px;background:#3DB26B;color:#fff;font-weight:900;font-size:54px;line-height:1.35;box-shadow:0 12px 26px rgba(0,0,0,.45)}`, `<div class="p">امتى الحدث ببلش؟ 📅</div>`, 820, 250],
 event: [`.c{width:900px;height:1100px;border-radius:44px;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 35%,#c62828,#3a0b18 75%)}
  .r{position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 35%,rgba(255,210,63,.12) 0 10deg,transparent 10deg 20deg)}
  .cal{position:absolute;top:80px;left:50%;transform:translateX(-50%);width:420px;border-radius:40px;overflow:hidden;background:#fff;box-shadow:0 16px 36px rgba(0,0,0,.5);text-align:center}
  .cal .top{background:#FFD23F;color:#1a1a2e;font-weight:900;font-size:58px;padding:14px}.cal .d{font-weight:900;font-size:110px;color:#1a1a2e;padding:16px 0 6px}
  .cal .tm{font-weight:900;font-size:64px;color:#c62828;padding-bottom:26px;direction:rtl}
  .t1{position:absolute;bottom:250px;left:0;right:0;text-align:center;font-size:104px;color:#FFD23F;${big}}
  .t2{position:absolute;bottom:120px;left:0;right:0;text-align:center}.t2 span{display:inline-block;background:#fff;color:#1a1a2e;font-weight:900;font-size:56px;border-radius:30px;padding:8px 40px}`,
  `<div class="c"><div class="r"></div><div class="cal"><div class="top">📅 الحدث</div><div class="d">الجمعة</div><div class="tm">8:00 مساءً</div></div><div class="t1">ع موعدنا!</div><div class="t2"><span>🇯🇴 بتوقيت الأردن</span></div></div>`, 900, 1100],
 end: [`.c{width:900px;height:1100px;border-radius:44px;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 30%,#2a3f8f,#0d1230 75%)}
  .lg{position:absolute;top:60px;left:50%;transform:translateX(-50%);width:440px}
  .q{position:absolute;top:560px;left:40px;right:40px;text-align:center;font-size:76px;line-height:1.3;color:#fff;${big}}
  .cm{position:absolute;bottom:80px;left:0;right:0;text-align:center}.cm span{display:inline-block;background:#FFD23F;color:#1a1a2e;font-weight:900;font-size:58px;border-radius:30px;padding:10px 44px}`,
  `<div class="c"><img class="lg" src="${im('logo')}"><div class="q">شو بتحب نضيف<br>ع اللعبة؟ 🤔</div><div class="cm"><span>💬 اكتبلنا بالتعليقات</span></div></div>`, 900, 1100],
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 260 } });
  for (const c of items) {
    await p.setContent(`<html><head><style>${base}${capcss}</style></head><body><div class="cap"><div class="t">${c.html}</div></div></body></html>`);
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: D + '/cap/' + c.id + '.png', omitBackground: true });
  }
  for (const [n, [css, html, w, h]] of Object.entries(pages)) {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<html><head><style>${base}${css}</style></head><body style="text-align:center">${html}</body></html>`, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: D + '/gfx/' + n + '.png', omitBackground: true });
  }
  await b.close();
})();

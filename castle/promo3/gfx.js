const { chromium } = require('playwright'); const fs = require('fs'); const D = process.argv[2];
const items = JSON.parse(fs.readFileSync(D + '/cap/items.json', 'utf8'));
const base = `*{margin:0;padding:0;box-sizing:border-box}html,body{background:transparent;overflow:hidden}
body{font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl}`;
const capcss = `.cap{width:1080px;height:260px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 30px}
.t{font-weight:900;font-size:86px;line-height:1.25;color:#fff;paint-order:stroke fill;-webkit-text-stroke:15px #120a02;text-shadow:0 8px 0 rgba(0,0,0,.55)}
.t span{display:inline-block;margin:0 9px}.t span.on{color:#FFD23F;transform:scale(1.14)}`;
const badge = `<div class="b"><div class="tri"></div><div class="x"><div class="s">GET IT ON</div><div class="n">Google Play</div></div></div>`;
const bcss = `.b{display:inline-flex;align-items:center;gap:18px;background:#000;color:#fff;border:3px solid #bbb;border-radius:22px;padding:14px 34px;direction:ltr}
.b .tri{width:0;height:0;border-left:50px solid #34A853;border-top:30px solid transparent;border-bottom:30px solid transparent}
.b .x{text-align:left}.b .s{font-size:24px;font-family:sans-serif;letter-spacing:1px}.b .n{font-size:46px;font-weight:700;font-family:sans-serif}`;
const hero = 'data:image/png;base64,' + fs.readFileSync(D + '/heroes.png').toString('base64');
const pages = {
 header: [`.h{display:inline-block;margin:10px;padding:14px 40px;border-radius:60px;background:rgba(20,12,40,.85);border:4px solid #FFD23F;font-weight:900;font-size:50px;color:#FFD23F}`,
          `<div class="h">⚔️ أبطال القلعة</div>`, 1080, 140],
 free: [`.c{width:900px;height:1180px;border-radius:44px;overflow:hidden;position:relative;background:url(${hero}) center/cover}
 .c:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 35%,rgba(10,5,25,.92))}
 .st{position:absolute;z-index:2;left:0;right:0;bottom:120px;text-align:center}
 .big{display:inline-block;transform:rotate(-6deg);font-weight:900;font-size:150px;color:#FFD23F;paint-order:stroke fill;-webkit-text-stroke:18px #120a02;text-shadow:0 10px 0 rgba(0,0,0,.5)}
 .pct{display:inline-block;margin-top:10px;padding:10px 46px;border-radius:30px;background:#2e9d4a;color:#fff;font-weight:900;font-size:64px;border:5px solid #fff;transform:rotate(-6deg)}`,
  `<div class="c"><div class="st"><div class="big">مجانية</div><br><div class="pct">100% بالكامل</div></div></div>`, 900, 1180],
 end: [`.c{width:900px;height:1180px;border-radius:44px;overflow:hidden;position:relative;background:url(${hero}) center top/cover}
 .c:after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(10,5,25,.1) 30%,rgba(10,5,25,.95) 62%)}
 .st{position:absolute;z-index:2;left:0;right:0;bottom:70px;text-align:center}
 .tt{font-weight:900;font-size:104px;color:#FFD23F;paint-order:stroke fill;-webkit-text-stroke:14px #120a02}
 .bio{margin-top:34px;font-weight:900;font-size:62px;color:#fff;paint-order:stroke fill;-webkit-text-stroke:10px #120a02}${bcss}`,
  `<div class="c"><div class="st"><div class="tt">⚔️ أبطال القلعة</div><div style="margin-top:26px">${badge}</div><div class="bio">الرابط بالبايو ☝️</div></div></div>`, 900, 1180],
 chip1: [`.p{display:inline-block;margin:8px;padding:16px 40px;border-radius:50px;background:#1f6fd6;border:5px solid #fff;color:#fff;font-weight:900;font-size:54px;box-shadow:0 10px 24px rgba(0,0,0,.5)}`, `<div class="p">🌐 أونلاين</div>`, 460, 150],
 chip2: [`.p{display:inline-block;margin:8px;padding:16px 40px;border-radius:50px;background:#2e9d4a;border:5px solid #fff;color:#fff;font-weight:900;font-size:54px;box-shadow:0 10px 24px rgba(0,0,0,.5)}`, `<div class="p">📱 نفس الجهاز</div>`, 520, 150],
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

const { chromium } = require('playwright'); const fs = require('fs'); const OUT = process.argv[2];
const items = JSON.parse(fs.readFileSync(OUT + '/items.json', 'utf8'));
const css = `*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;background:transparent;overflow:hidden}
body{font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl;position:relative}
.cap{position:absolute;left:30px;right:30px;top:1712px;height:200px;display:flex;align-items:center;justify-content:center;text-align:center}
.t{font-weight:900;font-size:78px;line-height:1.3;color:#fff;paint-order:stroke fill;-webkit-text-stroke:14px #1a0f05;text-shadow:0 7px 0 rgba(0,0,0,.5)}
.t span{display:inline-block;margin:0 8px;transition:none}.t span.on{color:#FFD23F;transform:scale(1.12)}
.gp{position:absolute;left:330px;right:50px;top:1215px;background:linear-gradient(#2b1a4a,#1a0f2e);border:7px solid #FFD23F;border-radius:44px;padding:30px 26px;text-align:center;box-shadow:0 16px 40px rgba(0,0,0,.6)}
.gp .h{font-weight:900;font-size:66px;color:#FFD23F;paint-order:stroke fill;-webkit-text-stroke:8px #1a0f05}
.gp .b{margin-top:18px;display:inline-flex;align-items:center;gap:16px;background:#000;color:#fff;border:3px solid #aaa;border-radius:20px;padding:12px 30px;direction:ltr}
.gp .b .tri{width:0;height:0;border-left:46px solid #34A853;border-top:28px solid transparent;border-bottom:28px solid transparent}
.gp .b .x{text-align:left}.gp .b .s{font-size:22px;font-family:sans-serif;letter-spacing:1px}.gp .b .n{font-size:42px;font-weight:700;font-family:sans-serif}`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const c of items) {
    await p.setContent(`<html><head><style>${css}</style></head><body><div class="cap"><div class="t">${c.html}</div></div></body></html>`);
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: OUT + '/' + c.id + '.png', omitBackground: true });
  }
  await p.setContent(`<html><head><style>${css}</style></head><body><div class="gp"><div class="h">⚔️ أبطال القلعة</div>
   <div class="b"><div class="tri"></div><div class="x"><div class="s">GET IT ON</div><div class="n">Google Play</div></div></div></div></body></html>`);
  await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: OUT + '/../gp.png', omitBackground: true });
  await b.close();
})();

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
 channel: [`.c{width:900px;height:1100px;border-radius:44px;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 38%,#e53935,#7a0d0d 70%)}
  .av{position:absolute;left:50%;top:60px;transform:translateX(-50%);height:640px}
  .n{position:absolute;left:0;right:0;bottom:200px;text-align:center;font-size:104px;color:#fff;${big}}
  .e{position:absolute;left:0;right:0;bottom:110px;text-align:center;font-size:52px;color:#FFD23F;font-weight:900;direction:ltr;letter-spacing:2px}
  .yt{position:absolute;top:40px;right:40px;background:#fff;color:#e53935;border-radius:20px;padding:6px 26px;font-size:46px;font-weight:900;direction:ltr}`,
  `<div class="c"><img class="av" src="${im('avatar')}"><div class="yt">▶ YouTube</div><div class="n">اللاعب الذكي</div><div class="e">SMART GAMER</div></div>`, 900, 1100],
 dm: [`.c{width:900px;height:1100px;border-radius:44px;overflow:hidden;position:relative;background:linear-gradient(135deg,#feda75 0%,#fa7e1e 25%,#d62976 55%,#962fbf 80%,#4f5bd5 100%)}
  .ic{position:absolute;top:60px;left:0;right:0;text-align:center;font-size:150px}
  .tt{position:absolute;top:250px;left:0;right:0;text-align:center;font-size:84px;color:#fff;${big}}
  .bub{position:absolute;right:70px;left:170px;top:430px;background:#fff;border-radius:40px 40px 8px 40px;padding:22px;box-shadow:0 14px 30px rgba(0,0,0,.35)}
  .bub img{width:100%;border-radius:26px;display:block}.bub .m{font-size:52px;font-weight:900;color:#222;margin-top:12px;text-align:center}
  .pl{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:120px;height:120px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;font-size:64px;display:flex;align-items:center;justify-content:center}`,
  `<div class="c"><div class="ic">📩</div><div class="tt">دايركت إنستغرام</div><div class="bub"><div style="position:relative"><img src="${im('sa_catch')}"><div class="pl">▶</div></div><div class="m">مسكت لاعب مميز! ⭐</div></div></div>`, 900, 1100],
 feat: [`.c{width:900px;height:1100px;border-radius:44px;overflow:hidden;position:relative;background:#111 url(${im('eg_catch')}) center/cover}
  .c:after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.35),transparent 30%,transparent 55%,rgba(0,0,0,.85))}
  .tag{position:absolute;z-index:2;top:40px;left:0;right:0;text-align:center}.tag span{display:inline-block;background:#e53935;color:#fff;font-weight:900;font-size:50px;border-radius:24px;padding:8px 30px}
  .bt{position:absolute;z-index:2;left:40px;right:40px;bottom:60px;text-align:center;font-size:70px;color:#fff;${big}}`,
  `<div class="c"><div class="tag"><span>▶ على قناة اللاعب الذكي</span></div><div class="bt">⭐ أحلى مسكة</div></div>`, 900, 1100],
 trophy: [`.c{width:900px;height:1100px;border-radius:44px;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 40%,#3a2a8a,#120a30 72%)}
  .r{position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 40%,rgba(255,210,63,.13) 0 10deg,transparent 10deg 20deg)}
  .tr{position:absolute;top:110px;left:0;right:0;text-align:center;font-size:330px}
  .t1{position:absolute;bottom:250px;left:0;right:0;text-align:center;font-size:110px;color:#FFD23F;${big}}
  .t2{position:absolute;bottom:110px;left:0;right:0;text-align:center}.t2 span{display:inline-block;background:#fff;color:#120a30;font-weight:900;font-size:64px;border-radius:30px;padding:6px 40px}`,
  `<div class="c"><div class="r"></div><div class="tr">🏆</div><div class="t1">مسكة الأسبوع</div><div class="t2"><span style="direction:ltr;display:inline-block">#1 ؟؟؟</span></div></div>`, 900, 1100],
 end: [`.c{width:900px;height:1100px;border-radius:44px;overflow:hidden;position:relative;background:#111 url(${im('eg_field')}) center/cover}
  .c:after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(10,5,25,.15),rgba(10,5,25,.9) 70%)}
  .st{position:absolute;z-index:2;left:0;right:0;bottom:90px;text-align:center}
  .tt{font-size:140px;color:#FFD23F;${big}}.rb{display:inline-block;margin-top:10px;background:#fff;color:#111;font-weight:900;font-size:52px;border-radius:18px;padding:6px 30px;direction:ltr}
  .ln{margin-top:40px;font-size:66px;color:#fff;${big}}`,
  `<div class="c"><div class="st"><div class="tt">يا لعيب 🎮</div><div class="rb">ROBLOX</div><div class="ln">رابط الماب تحت 👇</div></div></div>`, 900, 1100],
 name: [`.p{display:inline-block;margin:10px;padding:16px 46px;border-radius:50px;background:#FFD23F;border:6px solid #fff;color:#120a02;font-weight:900;font-size:60px;box-shadow:0 10px 24px rgba(0,0,0,.5)}`, `<div class="p">✨ اسمك هون</div>`, 700, 160],
 rec: [`.p{display:inline-flex;align-items:center;gap:14px;margin:10px;padding:10px 30px;border-radius:16px;background:rgba(0,0,0,.65);color:#fff;font-weight:900;font-size:52px;direction:ltr;font-family:sans-serif}.d{width:34px;height:34px;border-radius:50%;background:#ff2d2d}`, `<div class="p"><div class="d"></div>REC</div>`, 260, 110],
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

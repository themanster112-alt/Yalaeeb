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
const MSGS = [['لاعب 1','اللعبة حلوة كثير 😍','0:04','#7E57C2'],['لاعب 2','ياريت تضيفوا حيوانات أليفة 🐶','0:06','#26A69A'],['لاعب 3','ليش ما في لاعبين بيهربوا<br>واحنا نلحقهم؟ 🏃','0:07','#EF6C00'],['لاعب 4','امتى الحدث ببلش؟ 📅','0:03','#1E88E5']];
const vcss = `.w{width:820px;padding:10px 14px;display:flex;flex-direction:row;align-items:flex-start;gap:16px}
 .av{flex:none;width:96px;height:96px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:54px;border:4px solid #fff;box-shadow:0 6px 14px rgba(0,0,0,.35)}
 .b{flex:1;background:#fff;border-radius:10px 40px 40px 40px;padding:18px 26px 20px;box-shadow:0 10px 24px rgba(0,0,0,.4)}
 .nm{font-size:30px;font-weight:900;margin-bottom:6px}.row{display:flex;align-items:center;gap:16px;direction:ltr}
 .pl{flex:none;width:60px;height:60px;border-radius:50%;background:#25a35a;display:flex;align-items:center;justify-content:center}.tr{width:0;height:0;border-left:22px solid #fff;border-top:14px solid transparent;border-bottom:14px solid transparent;margin-left:6px}.pz{width:20px;height:24px;border-left:7px solid #fff;border-right:7px solid #fff}
 .wv{flex:1;display:flex;align-items:center;gap:5px;height:56px}.wv i{display:block;width:7px;border-radius:4px;background:#b8c0cc}
 .on .wv i{background:#25a35a}.du{font-size:28px;color:#667;font-weight:700;font-family:sans-serif}
 .tx{margin-top:6px;font-size:42px;font-weight:900;color:#1a1a2e;line-height:1.35}`;
function bars(seed){let h='';let x=seed*97;for(let i=0;i<34;i++){x=(x*9301+49297)%233280;const v=12+Math.round((x/233280)*40*Math.abs(Math.sin(i*0.5+seed)));h+=`<i style="height:${v}px"></i>`}return h}
MSGS.forEach(([nm,tx,du,col],k)=>{
 for (const on of [false,true]) pages['v'+(k+1)+(on?'_p':'')] = [vcss, `<div class="w ${on?'on':''}"><div class="av" style="background:${col}">🎮</div><div class="b"><div class="row"><div class="pl">${on?'<span class="pz"></span>':'<span class="tr"></span>'}</div><div class="wv">${bars(k+1)}</div><div class="du">${du}</div></div><div class="tx">${tx}</div></div></div>`, 820, k==2?250:200];
});
pages.chat = [`.c{width:900px;height:1100px;border-radius:44px;overflow:hidden;position:relative;background:#e9e2d6;background-image:radial-gradient(rgba(0,0,0,.05) 2px,transparent 2px);background-size:34px 34px}
  .hd{position:absolute;top:0;left:0;right:0;height:130px;background:#1f2b48;display:flex;align-items:center;justify-content:center;gap:16px;color:#fff;font-weight:900;font-size:56px}
  .hd small{font-size:30px;color:#9fb0d0;font-weight:700}`,
 `<div class="c"><div class="hd">🎤 رسائلكم<small>· 4 رسائل صوتية</small></div></div>`, 900, 1100];
pages.done = [`.p{display:inline-block;margin:20px;padding:20px 50px;border-radius:30px;background:#25a35a;border:8px solid #fff;color:#fff;font-weight:900;font-size:84px;transform:rotate(-8deg);box-shadow:0 14px 30px rgba(0,0,0,.5)}`, `<div class="p">✅ عملناها!</div>`, 700, 260];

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

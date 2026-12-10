const { chromium } = require('playwright');
const [a,b,out]=process.argv.slice(2);
const css=`*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;background:transparent;overflow:hidden}
body{font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl;position:relative}
.end{position:absolute;left:0;right:0;top:1000px;bottom:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;text-align:center;padding:0 60px}
.a{font-weight:900;font-size:92px;color:#FFE135;paint-order:stroke fill;-webkit-text-stroke:16px #000}
.b{font-weight:800;font-size:58px;color:#fff;paint-order:stroke fill;-webkit-text-stroke:12px #000;line-height:1.5}
.c{margin-top:20px;background:#FFD23F;color:#111;border-radius:70px;padding:18px 56px;font-weight:900;font-size:54px;border:6px solid #000}`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<html><head><style>${css}</style></head><body><div class="end"><div class="a">${a}</div><div class="b">${b}</div><div class="c">العب «يا لعيب» على روبلوكس 🎮</div></div></body></html>`);
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out,omitBackground:true});await br.close();})();

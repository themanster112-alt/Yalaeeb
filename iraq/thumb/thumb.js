const { chromium } = require('playwright');
const fs=require('fs');
const bg='data:image/png;base64,'+fs.readFileSync('bg.png').toString('base64');
const html=`<html><head><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1280px;height:720px;overflow:hidden;position:relative;font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl;background:#000}
.bg{position:absolute;inset:0;background:url(${bg}) center/cover}
.shade{position:absolute;inset:0;background:linear-gradient(to left,rgba(0,0,0,0) 40%,rgba(0,0,0,.55) 70%)}
.txt{position:absolute;left:10px;top:150px;width:680px;text-align:center;white-space:nowrap}
.n{font-size:170px;font-weight:900;color:#FFE135;line-height:1.05;-webkit-text-stroke:22px #000;paint-order:stroke fill;transform:rotate(-4deg)}
.m{font-size:130px;font-weight:900;color:#fff;line-height:1.2;-webkit-text-stroke:18px #000;paint-order:stroke fill;transform:rotate(-4deg)}
.flag{position:absolute;right:28px;top:18px;font-size:150px;transform:rotate(8deg);filter:drop-shadow(0 6px 6px rgba(0,0,0,.6))}
.ring{position:absolute;left:700px;top:18px;width:250px;height:250px;border:12px solid #FF2D2D;border-radius:50%;box-shadow:0 0 18px rgba(255,0,0,.8)}
.basket{position:absolute;left:1000px;top:330px;font-size:150px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.6))}
.palm{position:absolute;left:1110px;top:260px;font-size:110px;transform:rotate(-12deg);filter:drop-shadow(0 6px 6px rgba(0,0,0,.6))}
.brand{position:absolute;left:0;bottom:26px;background:#FFD23F;color:#111;font-weight:900;font-size:40px;padding:6px 34px 14px 30px;border:5px solid #000;border-left:none;border-radius:0 40px 40px 0}
</style></head><body><div class="bg"></div><div class="shade"></div>
<div class="ring"></div><div class="palm">🌴</div><div class="basket">🧺</div>
<div class="flag">🇮🇶</div>
<div class="txt"><div class="n">٢٧ لاعب</div><div class="m">مختبئ!</div></div>
<div class="brand">🎮 يا لعيب • العراق</div>
</body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'thumb_iraq.png'});await b.close();})();

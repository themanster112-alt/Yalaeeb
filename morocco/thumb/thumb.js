const { chromium } = require('playwright');
const fs=require('fs');
const bg='data:image/png;base64,'+fs.readFileSync('bg.png').toString('base64');
const gm='data:image/png;base64,'+fs.readFileSync('cam_box.png').toString('base64');
const html=`<html><head><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1280px;height:720px;overflow:hidden;position:relative;font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl;background:#000}
.bg{position:absolute;inset:0;background:url(${bg}) center/cover}
.shade{position:absolute;inset:0;background:linear-gradient(to left,rgba(0,0,0,0) 45%,rgba(0,0,0,.5) 75%)}
.txt{position:absolute;left:0px;top:${process.env.TT||4}px;width:640px;text-align:center;white-space:nowrap}
.n{font-size:140px;font-weight:900;color:#FFE135;line-height:1.05;-webkit-text-stroke:22px #000;paint-order:stroke fill;transform:rotate(-4deg)}
.m{font-size:105px;font-weight:900;color:#fff;line-height:1.2;-webkit-text-stroke:18px #000;paint-order:stroke fill;transform:rotate(-4deg)}
.flag{position:absolute;right:24px;top:-6px;font-size:110px;transform:rotate(8deg);filter:drop-shadow(0 6px 6px rgba(0,0,0,.6))}
.ring{position:absolute;left:585px;top:285px;width:260px;height:330px;border:12px solid #FF2D2D;border-radius:50%;box-shadow:0 0 18px rgba(255,0,0,.8)}
.emo{position:absolute;left:850px;top:240px;font-size:96px;transform:rotate(12deg);filter:drop-shadow(0 6px 6px rgba(0,0,0,.6))}
.cam{position:absolute;left:14px;bottom:10px;width:510px;border:8px solid #FFD23F;border-radius:22px;transform:rotate(-2deg);box-shadow:0 8px 20px rgba(0,0,0,.6)}
.brand{position:absolute;right:0;bottom:26px;background:#FFD23F;color:#111;font-weight:900;font-size:40px;padding:6px 34px 14px 30px;border:5px solid #000;border-right:none;border-radius:40px 0 0 40px}
</style></head><body><div class="bg"></div><div class="shade"></div>
<div class="ring"></div><div class="emo">${process.env.EMO||"😱"}</div>
<div class="flag">🇲🇦</div>
<div class="txt"><div class="n">${process.env.L1||"١٨ لاعب"}</div><div class="m" style="font-size:${process.env.M2||105}px">${process.env.L2||"مختبئ!"}</div></div>
<img class="cam" src="${gm}"><div class="brand">🎮 يا لعيب • المغرب</div>
</body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:process.env.OUT||"thumb_morocco.png"});await b.close();})();

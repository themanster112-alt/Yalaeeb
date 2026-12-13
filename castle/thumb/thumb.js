const {chromium}=require('playwright');const fs=require('fs');
const b64=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const html=`<html><head><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1280px;height:720px;overflow:hidden;position:relative;font-family:'Noto Kufi Arabic',sans-serif;background:#120c22}
.bg{position:absolute;left:290px;top:-60px;width:700px;height:870px;object-fit:cover;object-position:center 30%;filter:saturate(1.2) brightness(.9)}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,#1a1050 0%,rgba(26,16,80,.85) 22%,rgba(0,0,0,0) 40%,rgba(0,0,0,0) 60%,rgba(80,10,10,.85) 78%,#4a0b0b 100%)}
.vig{position:absolute;inset:0;box-shadow:inset 0 0 160px rgba(0,0,0,.8)}
.g{position:absolute;left:-10px;bottom:-30px;height:560px;filter:drop-shadow(0 0 18px rgba(80,140,255,.9)) drop-shadow(0 8px 10px #000)}
.k{position:absolute;right:-40px;bottom:-330px;height:1000px;filter:drop-shadow(0 0 18px rgba(255,90,60,.9)) drop-shadow(0 8px 10px #000)}
.t{position:absolute;top:18px;left:0;right:0;text-align:center;font-weight:900;font-size:92px;line-height:1.25;color:#FFD23F;-webkit-text-stroke:5px #1a0a00;paint-order:stroke fill;text-shadow:0 8px 0 #000,0 0 30px rgba(0,0,0,.7)}
.vs{position:absolute;left:50%;top:330px;transform:translateX(-50%) rotate(-6deg);font-family:Impact,'Noto Kufi Arabic',sans-serif;font-weight:900;font-size:150px;color:#fff;-webkit-text-stroke:6px #c0001a;paint-order:stroke fill;text-shadow:0 0 25px #ff2a2a,0 8px 0 #000}
.tag{position:absolute;bottom:26px;left:50%;transform:translateX(-50%);background:linear-gradient(180deg,#ffdf5a,#f0a800);color:#2a1300;font-weight:900;font-size:44px;padding:4px 34px 14px;border-radius:18px;border:4px solid #2a1300;box-shadow:0 8px 0 #000;white-space:nowrap}
</style></head><body dir="rtl">
<img class="bg" src="${b64('castle.png')}"><div class="shade"></div><div class="vig"></div>
<img class="g" src="${b64('gamer.png')}"><img class="k" src="${b64('knight.png')}">
<div class="vs">VS</div>
<div class="t">مين بيربح القلعة؟</div>
<div class="tag">⚔️ تحدي معلومات</div>
</body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'thumbnail.png'});await br.close();})();

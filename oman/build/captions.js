const { chromium } = require('playwright');
const fs=require('fs');
const caps=JSON.parse(fs.readFileSync('caps.json','utf8'));
const css=`*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1920px;height:1080px;background:transparent;overflow:hidden}
body{font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl;position:relative}
.st{position:absolute;-webkit-text-stroke:12px #000;paint-order:stroke fill;font-weight:900}
.find{position:absolute;bottom:50px;left:0;right:0;display:flex;flex-direction:column;align-items:center}
.find .a{background:linear-gradient(#FFE66B,#FFB800);color:#1a1200;border:7px solid #000;border-radius:60px;padding:10px 60px 22px;font-size:78px;font-weight:900;box-shadow:0 10px 0 rgba(0,0,0,.5);transform:rotate(-2deg)}
.find .b{position:static;margin-top:14px;font-size:50px;color:#fff}
.cnt{position:absolute;top:110px;left:30px;background:rgba(10,18,35,.85);border:5px solid #FFD23F;border-radius:30px;padding:4px 26px 12px;color:#fff;font-size:44px;font-weight:900}
.cnt b{color:#FFE135}
.cap{position:absolute;bottom:90px;left:0;right:0;text-align:center}
.cap span{font-size:72px;color:#fff;-webkit-text-stroke:14px #000;paint-order:stroke fill;font-weight:900}
.cap.y span{color:#FFE135}.cap.r span{color:#FF6B5E}
.hook{position:absolute;bottom:0;left:0;right:0;text-align:center;padding:60px 0 34px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.75) 45%)}
.hook span{font-size:78px;color:#FFE135;-webkit-text-stroke:18px #000;paint-order:stroke fill;font-weight:900;line-height:1.5}
.stage{position:absolute;top:330px;left:0;right:0;display:flex;justify-content:center}
.stage>div{background:rgba(10,18,35,.9);border:7px solid #FFD23F;border-radius:44px;padding:20px 70px 34px;text-align:center}
.stage .t{font-size:88px;font-weight:900;color:#FFE135}.stage .s{font-size:54px;font-weight:800;color:#fff}
.fact{position:absolute;bottom:70px;left:220px;right:220px;background:rgba(10,20,40,.9);border:6px solid #FFD23F;border-radius:40px;padding:22px 40px 30px;text-align:center}
.fact .h{font-weight:900;font-size:56px;color:#FFE135}.fact .b{margin-top:8px;font-weight:800;font-size:46px;color:#fff;line-height:1.6}
.end{position:absolute;left:0;right:0;bottom:0;padding:60px 0 26px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.75) 40%);display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
.end .a{font-weight:900;font-size:76px;color:#FFE135;-webkit-text-stroke:16px #000;paint-order:stroke fill}
.end .b{font-weight:900;font-size:42px;color:#fff;-webkit-text-stroke:10px #000;paint-order:stroke fill}
.end .c{display:flex;gap:30px;margin-top:6px}.end .c div{border-radius:70px;padding:10px 40px 18px;font-weight:900;font-size:44px;border:6px solid #000}
`;
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
 for(const c of caps){
  await p.setContent(`<html><head><style>${css}</style></head><body>${c.html}</body></html>`);
  await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:`ov/${c.id}.png`,omitBackground:true});
 }
 await b.close();
})();

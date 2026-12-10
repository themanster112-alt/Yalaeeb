const { chromium } = require('playwright');const fs=require('fs');const W=process.argv[2];
const caps=JSON.parse(fs.readFileSync(W+'/caps.json','utf8'));
const css = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;overflow:hidden}
body{font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif;direction:rtl;position:relative}
.cap{position:absolute;left:50px;right:50px;top:1540px;height:330px;display:flex;align-items:center;justify-content:center;text-align:center}
.t{font-weight:900;color:#fff;font-size:76px;line-height:1.35;paint-order:stroke fill;-webkit-text-stroke:16px #000;text-shadow:0 8px 0 rgba(0,0,0,.55)}
.hook .t{font-size:74px;color:#FFE135}
.win .t{font-size:94px;color:#FFE135;transform:rotate(-3deg)}
.fact{position:absolute;left:50px;right:50px;top:150px;background:rgba(10,20,40,.88);border:6px solid #FFD23F;border-radius:40px;padding:34px 40px;text-align:center}
.fact .h{font-weight:900;font-size:68px;color:#FFE135}
.fact .b{margin-top:14px;font-weight:800;font-size:50px;color:#fff;line-height:1.6}
.end{position:absolute;left:0;right:0;top:760px;bottom:0;background:rgba(8,6,20,.78);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:36px;text-align:center;padding:0 60px}
.end .a{font-weight:900;font-size:92px;color:#FFE135;paint-order:stroke fill;-webkit-text-stroke:16px #000}
.end .b{font-weight:800;font-size:56px;color:#fff;paint-order:stroke fill;-webkit-text-stroke:12px #000;line-height:1.5}
.end .c{margin-top:24px;background:#FFD23F;color:#111;border-radius:70px;padding:18px 56px;font-weight:900;font-size:56px;border:6px solid #000}
`;

(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const c of caps){await p.setContent(`<html><head><style>${css}</style></head><body>${c.html}</body></html>`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:W+'/ov/'+c.id+'.png',omitBackground:true});}
await b.close();})();
const {chromium}=require('playwright');
const css=`*{margin:0;padding:0}body{background:transparent;font-family:'Noto Naskh Arabic','Noto Color Emoji',sans-serif}
.p{display:inline-flex;align-items:center;gap:14px;padding:8px 30px 12px;border-radius:40px;font-weight:700;font-size:44px;color:#fff;border:4px solid #FFD23F;box-shadow:0 6px 18px rgba(0,0,0,.55)}`;
const items=[['plate_g','background:linear-gradient(180deg,#3a2a8a,#1a1240)','🎮 اللاعب الذكي'],['plate_k','background:linear-gradient(180deg,#8a1d1d,#3d0d0d)','⚔️ الفارس']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:1});
for(const [n,bg,t] of items){await p.setContent(`<html><head><style>${css}</style></head><body><div class="p" id="x" style="${bg}" dir="rtl">${t}</div></body></html>`);await p.evaluate(()=>document.fonts.ready);await (await p.$('#x')).screenshot({path:'ov/'+n+'.png',omitBackground:true});}
await b.close();})();

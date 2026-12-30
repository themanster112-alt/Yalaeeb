const {chromium}=require('playwright');
// [start,end,html]
const C=[[0.2,1.2,'بدل ما <b>تلعب</b>'],[1.2,3.3,'اكبس <b>PLAY</b> على لعبتك'],[3.4,5.0,'الذكاء الاصطناعي'],[5.0,6.6,'بيكتبلك <b>الكود</b>'],[6.7,8.2,'وإنت بتجمع'],[8.2,10,'<b>الأرباح</b> 💰']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});
for(let i=0;i<C.length;i++){await p.setContent(`<html><body style="margin:0;background:transparent"><div style="position:absolute;top:120px;width:100%;text-align:center;direction:rtl;font-family:\x27Noto Sans\x27,\x27Noto Kufi Arabic\x27;font-weight:700;font-size:56px;white-space:nowrap;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.6)">${C[i][2].replace(/<b>/g,'<span style="background:#E8571B;padding:0 18px;border-radius:14px;display:inline-block;line-height:1.35">').replace(/<\/b>/g,'</span>')}</div></body></html>`);
await p.screenshot({path:`out/cap${i}.png`,omitBackground:true})}
await b.close();require('fs').writeFileSync('out/caps.json',JSON.stringify(C.map(c=>[c[0],c[1]])))})();

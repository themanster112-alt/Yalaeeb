const {chromium}=require('playwright');const {draw}=require('./zaid.js');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:1100},deviceScaleFactor:2});
await p.setContent(`<body style="margin:0;background:#fff;display:flex;justify-content:center;padding-top:20px">${draw({pose:'idle',mouth:0,look:0})}</body>`);
await p.screenshot({path:'zaid_reference.png'});await b.close();})();

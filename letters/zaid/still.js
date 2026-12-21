const {chromium}=require('playwright');const {draw}=require('./zaid.js');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:1060},deviceScaleFactor:1});
const a=draw({t:0.08,wig:0.6,mouth:0.6,ants:[{u:0.32,phase:0,s:1.6},{u:0.52,phase:1.5,s:1.6},{u:0.72,phase:3,s:1.6}]});
const w=draw({pose:'wave',wig:0.8,mouth:0,look:0});
await p.setContent(`<body style="margin:0;background:#EAF6FF;display:flex">${w}${a}</body>`);
await p.screenshot({path:'zaid_still.png'});await b.close();})();

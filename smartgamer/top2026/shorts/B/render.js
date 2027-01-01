// node mg/render.js draft|final [SHOTS|all] [chk] -> fr/<mode>/<shot>/%04d.(jpg|png)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const mode=process.argv[2];const only=process.argv[3]&&process.argv[3]!=='all'?process.argv[3].split(','):null;const chk=!!process.argv[4];
const Q={draft:{k:.5,FPS:15},final:{k:1,FPS:30}}[mode];
const tl=JSON.parse(fs.readFileSync('tl.json'));const L=Object.fromEntries(tl.L.map(l=>[l.id,l]));
(async()=>{const b=await chromium.launch();const t0=Date.now();
 for(const s of tl.SEG){if(only&&!only.includes(s.shot))continue;
  const ft=!!s.ft,ext=ft?'png':'jpg',rects=ft?[...new Set(s.ft.map(c=>JSON.stringify(c.rect)))].map(JSON.parse):[];
  const dur=s.b-s.a,n=Math.round(dur*Q.FPS),out=`fr/${mode}/${s.shot}`;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
  const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:Q.k});
  await p.goto('file://'+path.resolve('../sh.html')+`?shot=${s.shot}&prev=${s.prev||''}&dur=${dur}&ft=${ft?1:0}&rects=${encodeURIComponent(JSON.stringify(rects))}&words=${encodeURIComponent(JSON.stringify(L[s.line].w.map(w=>[w[0],+(w[1]-s.a).toFixed(3)])))}`);
  await p.waitForFunction(()=>window.ready);
  const frames=chk?[...new Set(L[s.line].w.map(w=>Math.min(n-1,Math.round((w[1]-s.a+.3)*Q.FPS))))]:[...Array(n).keys()];
  for(const f of frames){await p.evaluate(t=>window.seek(t),f/Q.FPS);await p.screenshot({path:`${out}/${chk?'chk_':''}${String(f+1).padStart(4,'0')}.${ext}`,type:ft?'png':'jpeg',...(ft?{omitBackground:true}:{quality:92})})}
  await p.close();console.log(s.shot,frames.length,'frames',((Date.now()-t0)/1000).toFixed(0)+'s')}
 await b.close()})();

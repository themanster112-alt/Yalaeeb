// node mg/render2d.js draft|final [SHOTS|all] [chk]  -> fr2d/<mode>/<shot>/%04d.jpg (same layout as fr3d)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const mode=process.argv[2];const only=process.argv[3]&&process.argv[3]!=='all'?process.argv[3].split(','):null;const chk=!!process.argv[4];
const Q={draft:{k:.5,FPS:15},final:{k:1,FPS:30}}[mode];
const tl=JSON.parse(fs.readFileSync('tl.json'));const L=Object.fromEntries(tl.L.map(l=>[l.id,l]));
const CUE={S04:{g0:'استراتيجية',g1:'أكشن',g2:'مغامرة'},S06:{free:'مجاني',open:'ومفتوح'},S07:{ai:'بمساعدة'},S08:{w0:'بتوصفله',w1:'بيكتب',w2:'بتجرّب'},S09:{m:'مراحل',q:'مهمات',win:'فوز'},S10:{up:'بترفعها'},S11:{idea:'الفكرة'},S12:{idea:'فكرة'}};
(async()=>{const b=await chromium.launch();const t0=Date.now();
 for(const s of tl.SEG){if(s.k!=='3d'||(only&&!only.includes(s.shot)))continue;
  const wt={};for(const [k,word] of Object.entries(CUE[s.shot]||{})){const h=L[s.line].w.find(w=>w[0].includes(word));if(h)wt[k]=+(h[1]-s.a).toFixed(3)}
  const dur=s.b-s.a,n=Math.round(dur*Q.FPS),out=`fr2d/${mode}/${s.shot}`;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
  const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:Q.k});
  await p.goto('file://'+path.resolve('mg/mg.html')+`?shot=${s.shot}&dur=${dur}&words=${encodeURIComponent(JSON.stringify(L[s.line].w.map(w=>[w[0],+(w[1]-s.a).toFixed(3)])))}`);
  await p.waitForFunction(()=>window.ready);
  const frames=chk?[...new Set(L[s.line].w.map(w=>Math.min(n-1,Math.round((w[1]-s.a+.3)*Q.FPS))))]:[...Array(n).keys()];
  for(const f of frames){await p.evaluate(t=>window.seek(t),f/Q.FPS);await p.screenshot({path:`${out}/${chk?'chk_':''}${String(f+1).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}
  await p.close();console.log(s.shot,frames.length,'frames',((Date.now()-t0)/1000).toFixed(0)+'s')}
 await b.close()})();

const { chromium } = require('playwright');
const FLAG=process.argv[2]||'🇮🇶';
const base=`*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:760px;overflow:hidden;background:transparent}
body{position:relative;font-family:'Noto Kufi Arabic','Noto Color Emoji',sans-serif}`;
const back=`<div style="position:absolute;inset:0;background:radial-gradient(ellipse 520px 420px at 540px 430px,#3b2a78 0%,#1d1540 55%,#0d0a22 100%)"></div>
<div style="position:absolute;left:0;right:0;top:0;height:14px;background:linear-gradient(90deg,#ff2ea6,#7a5cff,#21d4fd,#7a5cff,#ff2ea6);box-shadow:0 0 40px 12px rgba(122,92,255,.55)"></div>
<div style="position:absolute;left:40px;top:70px;width:300px;text-align:center;transform:rotate(-4deg)">
 <div style="font-family:'DejaVu Sans',sans-serif;font-weight:900;font-size:56px;line-height:1.05;color:#e9fbff;text-shadow:0 0 8px #21d4fd,0 0 22px #21d4fd,0 0 44px #21d4fd;letter-spacing:2px">SMART<br>GAMER</div>
 <div style="font-weight:900;font-size:38px;color:#ffe9f7;text-shadow:0 0 8px #ff2ea6,0 0 22px #ff2ea6;margin-top:4px">اللاعب الذكي</div></div>
<div style="position:absolute;right:50px;top:80px;width:250px;height:170px;border-radius:18px;background:#120d2a;border:6px solid #5a48c9;box-shadow:0 0 30px rgba(90,72,201,.6);display:flex;align-items:center;justify-content:center;font-size:120px">${FLAG}</div>
<div style="position:absolute;right:40px;top:330px;width:290px;height:16px;background:#4a3a8f;border-radius:6px;box-shadow:0 8px 20px rgba(0,0,0,.5)"></div>
<div style="position:absolute;right:60px;top:262px;font-size:64px">🏆</div><div style="position:absolute;right:160px;top:272px;font-size:56px">⚽</div><div style="position:absolute;right:250px;top:274px;font-size:52px">🎮</div>
<div style="position:absolute;left:60px;top:470px;width:230px;height:16px;background:#4a3a8f;border-radius:6px;box-shadow:0 8px 20px rgba(0,0,0,.5)"></div>
<div style="position:absolute;left:80px;top:410px;font-size:56px">👾</div><div style="position:absolute;left:170px;top:406px;font-size:60px">🕹️</div>`+(process.env.CHAIR?`<svg style="position:absolute;left:0;top:0" width="1080" height="760"><defs><linearGradient id="cb" x1="0" x2="1"><stop offset="0" stop-color="#14101f"/><stop offset=".5" stop-color="#2a2140"/><stop offset="1" stop-color="#14101f"/></linearGradient></defs>
<path d="M330 640 L318 250 Q318 150 400 132 L680 132 Q762 150 762 250 L750 640 Z" fill="url(#cb)" stroke="#ff2ea6" stroke-width="7"/>
<path d="M395 160 L685 160 L670 250 L410 250 Z" fill="#ff2ea6" opacity=".9"/>
<path d="M440 175 L640 175 L630 232 L450 232 Z" fill="#1a1428"/>
<rect x="470" y="190" width="140" height="28" rx="8" fill="#21d4fd" opacity=".85"/>
<path d="M345 300 L372 300 L380 630 L352 630 Z" fill="#21d4fd" opacity=".7"/><path d="M735 300 L708 300 L700 630 L728 630 Z" fill="#21d4fd" opacity=".7"/>
</svg>`:'');
const front=`<div style="position:absolute;z-index:5;left:0;right:0;top:655px;display:flex;justify-content:center"><div style="background:#FFD23F;color:#111;font-weight:900;font-size:44px;border-radius:60px;padding:6px 44px;border:5px solid #000;box-shadow:0 0 24px rgba(255,210,63,.6)">${process.env.SIGN||('🎮 يا لعيب • '+(process.argv[3]||'العراق')+' '+FLAG)}</div></div>
<div style="position:absolute;left:-20px;right:-20px;top:598px;height:10px;background:linear-gradient(90deg,#ff2ea6,#7a5cff,#21d4fd,#36ff8b,#ffd23f,#ff2ea6);box-shadow:0 0 30px 8px rgba(122,92,255,.7)"></div>
<div style="position:absolute;left:-20px;right:-20px;top:606px;bottom:0;background:linear-gradient(#2a2340,#120e20)"></div>
<div style="position:absolute;left:300px;top:575px;width:480px;height:50px;border-radius:12px;background:#15121f;border:3px solid #3a3358;box-shadow:0 0 18px rgba(33,212,253,.5),inset 0 0 0 4px rgba(122,92,255,.25)"></div>
<div style="position:absolute;left:315px;top:584px;width:450px;height:30px;border-radius:6px;background:repeating-linear-gradient(90deg,#2b2440 0 26px,#15121f 26px 30px);opacity:.9"></div>
<div style="position:absolute;left:820px;top:580px;width:56px;height:40px;border-radius:28px 28px 22px 22px;background:#1b1728;border:3px solid #3a3358;box-shadow:0 0 14px #ff2ea6"></div>
<div style="position:absolute;left:105px;top:530px;font-size:70px">${FLAG}</div>
<svg style="position:absolute;left:0;top:0" width="1080" height="760">
 <path d="M1090 300 L880 360 L735 440" stroke="#26222f" stroke-width="16" fill="none" stroke-linecap="round"/>
 <path d="M1090 300 L880 360 L735 440" stroke="#3b3550" stroke-width="6" fill="none" stroke-linecap="round"/>
 <circle cx="880" cy="360" r="14" fill="#3b3550"/>
 <g transform="translate(705 440) rotate(-18)">
  <rect x="-34" y="-10" width="68" height="120" rx="34" fill="#1d1a26" stroke="#4a4560" stroke-width="5"/>
  <rect x="-26" y="0" width="52" height="68" rx="26" fill="url(#g)"/>
  <rect x="-36" y="66" width="72" height="12" rx="6" fill="#ff2ea6"/>
 </g>
 <defs><pattern id="g" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#2c2838"/><circle cx="4" cy="4" r="2.2" fill="#6d6787"/></pattern></defs>
</svg>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:760},deviceScaleFactor:+(process.env.SCALE||1)});
for(const [n,h] of [['back',back],['front',front]]){await p.setContent(`<html><head><style>${base}</style></head><body>${h}</body></html>`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:n+'.png',omitBackground:true});}
await b.close();})();

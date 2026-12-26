const {chromium}=require('playwright');const fs=require('fs');
const D='/home/user/castle/promo5';const TL=JSON.parse(fs.readFileSync(D+'/tl.json'));
const html=`<html><head><style>body{margin:0;width:1080px;height:1920px;overflow:hidden}#s{position:absolute;left:0;top:0}</style></head><body>
<svg id="s" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg><div id="cap"></div>
<script>const TL=${JSON.stringify(TL)};${fs.readFileSync(D+'/scene.js','utf8')}
function cover(){const t=3;let s=bg(t);
 s+=stroke('مين قال',540,230,120,'#fff')+stroke('ما منها فايدة؟',540,390,120,GD2);
 s+=at(540,520,1,'<line x1="-330" y1="0" x2="330" y2="0" stroke="'+RED+'" stroke-width="0"/>');
 const img='<image href="file://'+'${D}'+'/fr/s0/00030.jpg" x="-210" y="-460" width="420" height="920" preserveAspectRatio="xMidYMid slice"/>';
 s+=at(540,1000,0.92,'<defs><clipPath id="cc"><rect x="-210" y="-460" width="420" height="920" rx="36"/></clipPath></defs><rect x="-224" y="-474" width="448" height="948" rx="46" fill="'+GD+'" stroke="'+INK+'" stroke-width="6"/><g clip-path="url(#cc)">'+img+'</g>',-4);
 s+=at(225,700,1,emo('🧠',0,0,120))+at(860,760,1,emo('🎯',0,0,120))+at(200,1180,1,emo('🧩',0,0,120))+at(880,1220,1,emo('🏆',0,0,120));
 s+=at(540,1500,1,'<rect x="-400" y="-80" width="800" height="160" rx="50" fill="'+GRN+'" stroke="'+INK+'" stroke-width="8"/>'+txt('✅ لعبة مفيدة للعيلة!',0,24,64,'#fff'));
 s+=guy('B',900,2060,0.62,{look:-1,brow:0.6,m:0},t)+guy('A',180,2060,0.62,{look:1,pose:'point',brow:0.6,m:0.5},t);
 s+=at(540,1760,1,'<image href="file://${D}/assets/logo.png" x="-110" y="-110" width="220" height="220"/>');
 document.getElementById('s').innerHTML=s}</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});fs.writeFileSync(D+'/cover.html',html);await p.goto('file://'+D+'/cover.html');
 await p.evaluate(async()=>{cover();await Promise.all([...document.querySelectorAll('image')].map(i=>new Promise(r=>{i.addEventListener('load',r,{once:true});setTimeout(r,1500)})))});
 await p.screenshot({path:D+'/abtal_alqalaa_useful_cover.png'});await b.close()})();

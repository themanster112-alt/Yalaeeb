const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const NM=process.argv[2];const D='/home/user/smartgamer/ss1';const SRC=D+'/'+NM;
const TL=JSON.parse(fs.readFileSync(SRC+'/tl.json'));
const Z='';
const html=`<html><head><style>body{margin:0;width:1080px;height:1920px;overflow:hidden}#s{position:absolute;left:0;top:0}
#cap{position:absolute;left:60px;right:60px;top:1515px;text-align:center;direction:rtl;font-family:'Noto Kufi Arabic',sans-serif;font-weight:900;font-size:62px;line-height:1.3;color:#fff;-webkit-text-stroke:12px #0B0F1A;paint-order:stroke fill}
#cap span{display:inline-block;margin:0 8px}#cap span.on{transform:scale(1.1)}#cap .A span.on{color:#6FE0CF}#cap .M span.on{color:#FF9EC0}#cap .G span.on{color:#FFD54A}</style></head><body>
<svg id="s" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg><div id="cap"></div>
<script>const TL=${JSON.stringify(TL)};const FR='file://'+'/home/user/smartgamer/ss1/'+TL.name+'/fr/';${Z};${fs.readFileSync(D+'/scene.js','utf8')}</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});fs.writeFileSync(SRC+'/page.html',html);await p.goto('file://'+SRC+'/page.html');
 const only=process.argv[3];
 if(only){for(const t of only.split(',').map(Number)){await p.evaluate(async t=>{frame(t);await Promise.all([...document.querySelectorAll('image')].map(i=>new Promise(r=>{if(i.dataset.ok)r();i.addEventListener('load',r,{once:true});setTimeout(r,800)})))},t);await p.screenshot({path:`${D}/chk/${NM}_${t}.jpg`,type:'jpeg',quality:80});}await b.close();return}
 const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(TL.FPS),'-c:v','mjpeg','-i','-','-i',SRC+'/mix.wav','-map','0:v','-map','1:a','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',D+'/sideswipe_'+NM+'.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<TL.N;f++){await p.evaluate(async t=>{frame(t);await Promise.all([...document.querySelectorAll('image')].map(i=>new Promise(r=>{i.addEventListener('load',r,{once:true});i.addEventListener('error',r,{once:true});setTimeout(r,800)})))},f/TL.FPS);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%150===0)console.log(f,'/',TL.N);}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done')})();

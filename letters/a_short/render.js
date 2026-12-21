const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const D='/home/user/letters/a_short';
const TL=JSON.parse(fs.readFileSync(D+'/tl.json'));
const Z=fs.readFileSync('/home/user/letters/zaid/zaid.js','utf8').replace(/module\.exports.*$/m,'');
const html=`<html><head><style>body{margin:0;width:1080px;height:1920px;overflow:hidden}#s{position:absolute;left:0;top:0}
#cap{position:absolute;left:60px;right:60px;top:1515px;text-align:center;direction:rtl;font-family:'Noto Kufi Arabic',sans-serif;font-weight:900;font-size:74px;line-height:1.3;color:#fff;-webkit-text-stroke:14px #14213D;paint-order:stroke fill}
#cap span{display:inline-block;margin:0 8px}#cap span.on{color:#FEC93B;transform:scale(1.12)}</style></head><body>
<svg id="s" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg><div id="cap"></div>
<script>const TL=${JSON.stringify(TL)};${Z};${fs.readFileSync(D+'/scene.js','utf8')}</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});await p.setContent(html);
 const only=process.argv[2];
 if(only){for(const t of only.split(',').map(Number)){await p.evaluate(t=>frame(t),t);await p.screenshot({path:`${D}/chk/f_${t}.jpg`,type:'jpeg',quality:80});}await b.close();return}
 const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(TL.FPS),'-c:v','mjpeg','-i','-','-i',D+'/mix.wav','-map','0:v','-map','1:a','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',D+'/letter_A_short_sound.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<TL.N;f++){await p.evaluate(t=>frame(t),f/TL.FPS);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%150===0)console.log(f,'/',TL.N);}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done')})();

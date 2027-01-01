// caption states -> caps/<mode>/c###.png + caps/<mode>/list.txt (concat demuxer)
const {chromium}=require('playwright');const fs=require('fs');
const mode=process.argv[2],W=+process.argv[3],H=+process.argv[4];const k=W/1080;
const tl=JSON.parse(fs.readFileSync('tl.json'));
const ACC={H:'#F2B705',D:'#36C5F0',R:'#F2B705',X:'#B98CFF',A:'#3DDC84',S:'#FF8A3D',E:'#F2B705'};const SECOF={"H1": "H", "I1": "D", "D0": "D", "D1": "D", "D2": "D", "D3": "D", "R0": "R", "R1": "R", "R2": "R", "R3": "R", "I3": "X", "X1": "X", "I4": "A", "A1": "A", "I5": "A", "I6": "S", "S1": "S", "E1": "E"};const colAt=t=>{let c=ACC.H;for(const l of tl.L)if(l.t-0.2<=t)c=ACC[SECOF[l.id]];return c};const dir=`caps/${mode}`;fs.mkdirSync(dir,{recursive:true});
const clean=s=>s.replace(/[…،,:.!؟?]+/g,'').trim();
// chunks: max 3 words, break after punctuation
let st=[];
for(const l0 of tl.L){const l={w:[]};for(const w of l0.w){const p=l.w[l.w.length-1];if(p&&/^[A-Za-z]+$/.test(clean(p[0]))&&/^[A-Za-z]+[…،,:.!؟?]*$/.test(w[0])){p[0]=clean(p[0])+'\u00a0'+w[0];p[2]=w[2]}else l.w.push([...w])}let ch=[];const flush=()=>{if(ch.length){st.push(ch);ch=[]}};
 l.w.forEach((w,i)=>{ch.push(w);const nb=/^(صب|واي|سيرفرز|زينليس|زون|بلوك|فري|هونر|أوف|غوسيب|رويال|مونوبولي|جوجل|ببجي|موبايل|آركنايتس|لودو)$/.test(w[0]);if(!nb&&(ch.length>=3||/[…،,:.!؟?]$/.test(w[0])))flush()});flush()}
let ev=[];// [t,html]
st.forEach(ch=>ch.forEach((w,j)=>{const html=ch.map((x,m)=>{const c=clean(x[0]);const t=/[A-Za-z]/.test(c)?`<bdi dir="ltr">${c}</bdi>`:c;return m===j?`<span class="hi" style="color:${colAt(w[1])}">${t}</span>`:t}).join(' ');ev.push([w[1],html,ch[ch.length-1][2]])}));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H}});
 const css=`body{margin:0;background:transparent}div{position:absolute;top:${Math.round(250*k)}px;width:100%;text-align:center;direction:rtl;font-family:'Noto Sans','Noto Kufi Arabic';font-weight:700;font-size:${Math.round(66*k)}px;color:#fff;text-shadow:0 ${4*k}px ${18*k}px rgba(0,0,0,.7);white-space:nowrap}
 .hi{display:inline-block;transform:scale(1.14);margin:0 ${10*k}px;line-height:1.4;text-shadow:0 ${3*k}px ${14*k}px rgba(0,0,0,.85)}`;
 const shot=async(html,f)=>{await p.setContent(`<html><head><style>${css}</style></head><body><div>${html}</div></body></html>`);await p.screenshot({path:f,omitBackground:true})};
 await shot('',`${dir}/blank.png`);let list=[],t=0,n=0;
 for(let i=0;i<ev.length;i++){const [a,html,cend]=ev[i];const nxt=i+1<ev.length?ev[i+1][0]:tl.T;
  if(a>t){list.push(`file 'blank.png'\nduration ${(a-t).toFixed(3)}`);t=a}
  const f=`c${String(n++).padStart(3,'0')}.png`;await shot(html,`${dir}/${f}`);
  const end=Math.min(nxt,Math.max(cend+0.25,a+0.1));list.push(`file '${f}'\nduration ${(end-a).toFixed(3)}`);t=end}
 if(t<tl.T)list.push(`file 'blank.png'\nduration ${(tl.T-t).toFixed(3)}`);list.push(`file 'blank.png'`);
 fs.writeFileSync(`${dir}/list.txt`,list.join('\n')+'\n');await b.close();console.log('caps',n)})();

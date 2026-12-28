const W=1080,H=1920;
const ease=x=>{x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)};
const back=(x,s=1.9)=>{x=Math.min(Math.max(x,0),1)-1;return x*x*((s+1)*x+s)+1};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const mix=(a,b,k)=>a+(b-a)*k;
const E=TL.E,L=TL.L,IDS=TL.IDS,SEG=TL.SEG,FPS=TL.FPS;
const NV='#0E1A33',NV2='#1C2C52',GD='#E8B84A',GD2='#F6D77F',RED='#E05A4F',GRN='#4FB06D',INK='#13203D';
const LAT="'DejaVu Sans',sans-serif",AR="'Noto Kufi Arabic','Noto Color Emoji',sans-serif",EM="'Noto Color Emoji'";
const FR='file:///home/user/castle/promo8/fr/';
function pop(t,t0,d=0.4){return t<t0?0:back((t-t0)/d)}
function at(x,y,s,inner,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${inner}</g>`}
function txt(s,x,y,size,fill,font=AR,extra=''){return `<text x="${x}" y="${y}" font-family="${font}" font-weight="800" font-size="${size}" text-anchor="middle" direction="${font===LAT?'ltr':'rtl'}" fill="${fill}" ${extra}>${s}</text>`}
function stroke(s,x,y,size,fill,font=AR,sc=INK){return txt(s,x,y,size,fill,font,`stroke="${sc}" stroke-width="${size*0.14}" paint-order="stroke" stroke-linejoin="round"`)}
function emo(e,x,y,size){return `<text x="${x}" y="${y}" font-family="${EM}" font-size="${size}" text-anchor="middle">${e}</text>`}
function chip(label,x,y,p,fill,col='#fff',w=460,h=100,size=46){return p<=0?'':at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${INK}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col))}
const mouth=(sp,t)=>{const a=TL.mouth[sp];const f=t*FPS;const i=Math.floor(f);return i<0||i>=a.length-1?0:mix(a[i],a[i+1],f-i)};
function lineAt(t){let c=null;for(const i of IDS){if(t>=L[i].st-0.05&&t<L[i].st+L[i].d+0.1)c=i}return c}


function bgN(){let s=`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NV}"/><stop offset="1" stop-color="${NV2}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>`;
 for(let i=0;i<40;i++){const x=(i*233)%W,y=(i*389)%1900;s+=`<circle cx="${x}" cy="${y}" r="${2+i%3}" fill="${GD2}" opacity="0.4"/>`}return s}
const RW=600,RH=1327,RY=200;
function clip(t){const sg=SEG.find(s=>t>=s.t0&&t<s.t1);if(!sg)return '';const f=Math.max(1,Math.min(sg.cnt,1+Math.floor((t-sg.t0)*30)));
 let sx=0,sy=0;if(t>=E.fail&&t<E.fail+0.5){const a=(1-(t-E.fail)/0.5)*14;sx=a*Math.sin(t*90);sy=a*Math.cos(t*77)}
 const z=sg.t0===E.slow?1+0.06*ease((t-E.slow)/3):sg.t0===E.fail?1+0.35*ease((t-E.fail-0.3)/0.6):1;
 return at(540+sx,RY+RH/2+sy,1,`<defs><clipPath id="rc"><rect x="${-RW/2}" y="${-RH/2}" width="${RW}" height="${RH}" rx="40"/></clipPath></defs><rect x="${-RW/2-14}" y="${-RH/2-14}" width="${RW+28}" height="${RH+28}" rx="52" fill="${GD}" stroke="${INK}" stroke-width="6"/><g clip-path="url(#rc)"><rect x="${-RW/2}" y="${-RH/2}" width="${RW}" height="${RH}" fill="#000"/><image href="${FR}s${sg.n}/${String(f).padStart(5,'0')}.jpg" x="${-RW/2*z}" y="${-RH/2*z+(z-1)*200}" width="${RW*z}" height="${RH*z}" preserveAspectRatio="xMidYMid slice"/></g>`)}
function gplay(){return `<rect x="-300" y="-70" width="600" height="140" rx="30" fill="#000" stroke="${GD}" stroke-width="5"/><path d="M-250,-40 L-250,40 L-180,0Z" fill="${GRN}"/><path d="M-250,-40 L-180,0 L-205,14Z" fill="#4FA3E0"/>`+txt('GET IT ON',40,-12,28,'#ddd',LAT)+txt('Google Play',40,40,54,'#fff',LAT)}
function low(t,a,b,inner){return t>=a&&t<b?at(540,1700,pop(t,a+0.05,0.45),inner):''}
function scene(t){let s=bgN();
 if(t<E.card){s+=at(540,110,1,stroke('🏰 أبطال القلعة',0,22,62,GD2))+clip(t);
  s+=low(t,0,E.rule,stroke('هاي المرحلة كسرتني 😅',0,40,82,'#fff'));
  s+=low(t,E.rule,E.fast,stroke('اسحب السهم إذا طريقه فاضي…',0,0,58,'#fff')+stroke('وإلا بيصطدم! 💥',0,95,64,GD2));
  if(t>=E.fast&&t<E.slow)s+=chip('⏩ سرعة 9 أضعاف',540,1700,pop(t,E.fast+0.05,0.4),'#4FA3E0','#fff',520,110,52);
  s+=low(t,E.slow,E.fail,stroke('آخر كم سهم… 😬',0,40,78,'#fff'));
  s+=low(t,E.fail,E.card,stroke('💥 اصطدمت كتير!',0,40,82,RED,AR,'#fff'));
  return s}
 const g=t>=E.gp;
 if(!g){s+=at(540,560,pop(t,E.card+0.05,0.5),emo('🏹',0,80,240))+at(540,820,pop(t,E.card+0.2,0.45),stroke('دورك! 👇',0,0,120,GD2))+at(540,1010,pop(t,E.card+0.4,0.45),chip('المرحلة 641',0,0,1,'#4FA3E0','#fff',520,120,60))+at(540,1210,pop(t,E.card+0.6,0.45),stroke('بتقدر تحلها؟',0,0,96,'#fff'))}
 else{s+=at(540,560,pop(t,E.gp,0.5),`<image href="file:///home/user/castle/promo8/assets/logo.png" x="-210" y="-210" width="420" height="420"/>`)+at(540,960,pop(t,E.gp+0.25,0.45),stroke('حمّل أبطال القلعة الآن',0,0,76,GD2))+at(540,1150,pop(t,E.gp+0.5,0.45)*(1+0.03*Math.sin(t*6)),gplay())}
 return s}
const CHK=[];IDS.forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach(w=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,—]$/.test(w[0])){CHK.push({w:cur,sp:ln.sp});cur=[]}});if(cur.length)CHK.push({w:cur,sp:ln.sp})});
CHK.forEach((c,i)=>{const l=c.w[c.w.length-1][2];c.end=(i+1<CHK.length&&CHK[i+1].w[0][1]-l<0.45)?CHK[i+1].w[0][1]:l+0.3});
function caps(t){const c=CHK.filter(c=>t>=c.w[0][1]-0.05&&t<c.end).pop();if(!c)return '';const k=c.w.filter(w=>t>=w[1]-0.03).length-1;
 let o='',lat=[];const fl=()=>{if(lat.length){o+=`<span dir="ltr" style="unicode-bidi:isolate">${lat.join(' ')}</span> `;lat=[]}};
 c.w.forEach((w,j)=>{const sp=`<span class="${j===k?'on':''}">${w[0]}</span>`;if(/[A-Za-z]/.test(w[0]))lat.push(sp);else{fl();o+=sp+' '}});fl();
 return `<div class="${c.sp}">${o}</div>`}
function frame(t){document.getElementById('s').innerHTML=scene(t);const c=document.getElementById('cap');c.innerHTML=caps(t);c.style.top='1480px'}

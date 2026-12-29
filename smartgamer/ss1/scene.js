const W=1080,H=1920;
const ease=x=>{x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)};
const back=(x,s=1.9)=>{x=Math.min(Math.max(x,0),1)-1;return x*x*((s+1)*x+s)+1};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const mix=(a,b,k)=>a+(b-a)*k;
const E=TL.E,L=TL.L,IDS=TL.IDS,FPS=TL.FPS,SEG=TL.SEG;
const NV='#0E1A33',NV2='#1C2C52',GD='#E8B84A',GD2='#F6D77F',RED='#E05A4F',GRN='#4FB06D',INK='#13203D';
const LAT="'DejaVu Sans',sans-serif",AR="'Noto Kufi Arabic','Noto Color Emoji',sans-serif",EM="'Noto Color Emoji'";
function pop(t,t0,d=0.4){return t<t0?0:back((t-t0)/d)}
function at(x,y,s,inner,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${inner}</g>`}
function txt(s,x,y,size,fill,font=AR,extra=''){return `<text x="${x}" y="${y}" font-family="${font}" font-weight="800" font-size="${size}" text-anchor="middle" direction="${font===LAT?'ltr':'rtl'}" fill="${fill}" ${extra}>${s}</text>`}
function stroke(s,x,y,size,fill,font=AR,sc=INK){return txt(s,x,y,size,fill,font,`stroke="${sc}" stroke-width="${size*0.14}" paint-order="stroke" stroke-linejoin="round"`)}
function emo(e,x,y,size){return `<text x="${x}" y="${y}" font-family="${EM}" font-size="${size}" text-anchor="middle">${e}</text>`}
function chip(label,x,y,p,fill,col='#fff',w=460,h=100,size=46){return p<=0?'':at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${INK}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col))}
const mouth=(sp,t)=>{const a=TL.mouth[sp];const f=t*FPS;const i=Math.floor(f);return i<0||i>=a.length-1?0:mix(a[i],a[i+1],f-i)};
function lineAt(t){let c=null;for(const i of IDS){if(t>=L[i].st-0.05&&t<L[i].st+L[i].d+0.1)c=i}return c}



const RB='#E8423A',MC='#5DAA3A',BG1='#0B0F1A',BG2='#151B2E';
function bg(t){let s=`<defs><radialGradient id="g" cx="0.5" cy="0.35" r="0.9"><stop offset="0" stop-color="${BG2}"/><stop offset="1" stop-color="${BG1}"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>`;
 for(let i=0;i<30;i++){const x=(i*233)%W,y=(i*389)%1900;s+=`<rect x="${x}" y="${y}" width="6" height="6" fill="#fff" opacity="${0.05+0.05*Math.sin(t*2+i)}"/>`}return s}


const COL=TL.col,VEND=TL.VEND,CH=TL.CH;const VW=1080,VH=600,VY=930;
function bg(t){let s=`<defs><radialGradient id="g" cx="0.5" cy="0.4" r="0.9"><stop offset="0" stop-color="#1B2140"/><stop offset="1" stop-color="#0B0F1A"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>`;
 for(let i=0;i<24;i++){const x=(i*233)%W,y=(1920-((t*50*(1+i%3)+i*157)%1920));s+=`<circle cx="${x}" cy="${y}" r="${3+i%3}" fill="${COL}" opacity="0.3"/>`}return s}
function vid(t){let src;if(t<1.4)src=`h/${String(Math.min(48,1+Math.floor(t*30))).padStart(5,'0')}`;else{const sg=SEG.find(s=>t>=s.t0&&t<s.t1)||SEG[SEG.length-1];const f=Math.max(1,Math.min(sg.cnt,1+Math.floor((t-sg.t0)*30)));src=`s${sg.n}/${String(f).padStart(5,'0')}`}
 const z=1+0.03*Math.sin(t*0.5);
 return `<defs><clipPath id="vc"><rect x="${-VW/2}" y="${-VH/2}" width="${VW}" height="${VH}"/></clipPath></defs><rect x="${-VW/2}" y="${-VH/2-10}" width="${VW}" height="${VH+20}" fill="${COL}"/><g clip-path="url(#vc)"><image href="${FR}${src}.jpg" x="${-VW/2*z}" y="${-VH/2*z}" width="${VW*z}" height="${VH*z}" preserveAspectRatio="xMidYMid slice"/></g>`}
function scene(t){let s=bg(t);
 if(t<VEND+0.15){
  s+=at(540,330,1+0.02*Math.sin(t*5),stroke(TL.title,0,0,96,COL,AR,'#000'));
  s+=at(540,450,t<0.05?1:pop(t,0,0.3),`<rect x="-230" y="-42" width="460" height="84" rx="42" fill="#fff"/>`+txt('⏱️ '+TL.sub,0,15,42,'#111'));
  const sk=t<0.35?(1-t/0.35)*14*Math.sin(t*90):0;
  s+=at(540+sk,VY,1,vid(t));
  if(t<1.4)s+=at(540,VY,1,`<rect x="-150" y="${-VH/2+20}" width="300" height="70" rx="35" fill="#D7263D"/>`+txt('🔥 شوف!',0,-VH/2+68,40,'#fff'));
  SEG.slice(1).forEach(sg=>{if(t>=sg.t0&&t<sg.t0+0.25)s+=`<rect width="${W}" height="${H}" fill="#fff" opacity="${0.5*(1-(t-sg.t0)/0.25)}"/>`});
  const c=CH.filter(c=>t>=c[0]).pop();if(c)s+=at(540,1340,pop(t,c[0],0.4),`<rect x="-400" y="-58" width="800" height="116" rx="58" fill="#1F2740" stroke="${COL}" stroke-width="6"/>`+txt(c[1],0,20,54,'#fff'));
 }else{const k=t-VEND;
  s+=at(540,560,pop(t,VEND,0.45),emo('📺',0,90+12*Math.sin(t*4),260));
  s+=at(540,860,pop(t,VEND+0.15,0.45),stroke('الشرح الكامل',0,0,96,COL,AR,'#000'));
  s+=at(540,990,pop(t,VEND+0.3,0.45),txt('للضربة الذهبية والبنفسجية',0,0,54,'#fff'));
  s+=at(540,1200+10*Math.sin(t*6),pop(t,VEND+0.5,0.45),`<rect x="-300" y="-62" width="600" height="124" rx="62" fill="#D7263D" stroke="#fff" stroke-width="6"/>`+txt('👇 الرابط تحت',0,20,58,'#fff'));}
 s+=txt('🎮 اللاعب الذكي',540,1880,36,'#8A93AE');
 return s}

const CHK=[];IDS.forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach(w=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,—]$/.test(w[0])){CHK.push({w:cur,sp:ln.sp});cur=[]}});if(cur.length)CHK.push({w:cur,sp:ln.sp})});
CHK.forEach((c,i)=>{const l=c.w[c.w.length-1][2];c.end=(i+1<CHK.length&&CHK[i+1].w[0][1]-l<0.45)?CHK[i+1].w[0][1]:l+0.3});
function caps(t){const c=CHK.filter(c=>t>=c.w[0][1]-0.05&&t<c.end).pop();if(!c)return '';const k=c.w.filter(w=>t>=w[1]-0.03).length-1;
 let o='',lat=[];const fl=()=>{if(lat.length){o+=`<span dir="ltr" style="unicode-bidi:isolate">${lat.join(' ')}</span> `;lat=[]}};
 c.w.forEach((w,j)=>{const sp=`<span class="${j===k?'on':''}">${w[0]}</span>`;if(/[A-Za-z]/.test(w[0]))lat.push(sp);else{fl();o+=sp+' '}});fl();
 return `<div class="${c.sp}">${o}</div>`}
function frame(t){document.getElementById('s').innerHTML=scene(t);const c=document.getElementById('cap');c.innerHTML=caps(t);c.style.top='1545px'}

const W=1080,H=1920;
const ease=x=>{x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)};
const back=(x,s=1.9)=>{x=Math.min(Math.max(x,0),1)-1;return x*x*((s+1)*x+s)+1};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const mix=(a,b,k)=>a+(b-a)*k;
const E=TL.E,L=TL.L,IDS=TL.IDS,SEG=TL.SEG,FPS=TL.FPS;
const NV='#0E1A33',NV2='#1C2C52',GD='#E8B84A',GD2='#F6D77F',RED='#E05A4F',GRN='#4FB06D',INK='#13203D';
const LAT="'DejaVu Sans',sans-serif",AR="'Noto Kufi Arabic','Noto Color Emoji',sans-serif",EM="'Noto Color Emoji'";
const FR='file:///home/user/castle/promo7/fr/';
function pop(t,t0,d=0.4){return t<t0?0:back((t-t0)/d)}
function at(x,y,s,inner,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${inner}</g>`}
function txt(s,x,y,size,fill,font=AR,extra=''){return `<text x="${x}" y="${y}" font-family="${font}" font-weight="800" font-size="${size}" text-anchor="middle" direction="${font===LAT?'ltr':'rtl'}" fill="${fill}" ${extra}>${s}</text>`}
function stroke(s,x,y,size,fill,font=AR,sc=INK){return txt(s,x,y,size,fill,font,`stroke="${sc}" stroke-width="${size*0.14}" paint-order="stroke" stroke-linejoin="round"`)}
function emo(e,x,y,size){return `<text x="${x}" y="${y}" font-family="${EM}" font-size="${size}" text-anchor="middle">${e}</text>`}
function chip(label,x,y,p,fill,col='#fff',w=460,h=100,size=46){return p<=0?'':at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${INK}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col))}
const mouth=(sp,t)=>{const a=TL.mouth[sp];const f=t*FPS;const i=Math.floor(f);return i<0||i>=a.length-1?0:mix(a[i],a[i+1],f-i)};
function lineAt(t){let c=null;for(const i of IDS){if(t>=L[i].st-0.05&&t<L[i].st+L[i].d+0.1)c=i}return c}

function bgN(){let s=`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NV}"/><stop offset="1" stop-color="${NV2}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>`;
 for(let i=0;i<40;i++){const x=(i*233)%W,y=(i*389)%1800;s+=`<circle cx="${x}" cy="${y}" r="${2+i%3}" fill="${GD2}" opacity="0.4"/>`}return s}
function segAt(t){return SEG.find(s=>t>=s.t0&&t<s.t1)}
function img(sg,t,full){const f=Math.max(1,Math.min(sg.cnt,1+Math.floor((t-sg.t0)*30)));const z=1+0.05*clamp((t-sg.t0)/4);
 const src=`${FR}s${sg.n}/${String(f).padStart(5,'0')}.jpg`;
 if(full)return `<image href="${src}" x="${540-540*z}" y="${960-960*z}" width="${1080*z}" height="${1920*z}" preserveAspectRatio="xMidYMid slice"/>`;
 return `<image href="${src}" x="${-280*z}" y="${-620*z}" width="${560*z}" height="${1240*z}" preserveAspectRatio="xMidYMid slice"/>`}
function rect(inner){const w=560,h=1240;return at(540,170+h/2,1,`<defs><clipPath id="rc"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="44"/></clipPath></defs><rect x="${-w/2-14}" y="${-h/2-14}" width="${w+28}" height="${h+28}" rx="56" fill="${GD}" stroke="${INK}" stroke-width="6"/><g clip-path="url(#rc)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="#000"/>${inner}</g>`)}
function gplay(){return `<rect x="-300" y="-70" width="600" height="140" rx="30" fill="#000" stroke="${GD}" stroke-width="5"/><path d="M-250,-40 L-250,40 L-180,0Z" fill="${GRN}"/><path d="M-250,-40 L-180,0 L-205,14Z" fill="#4FA3E0"/>`+txt('GET IT ON',40,-12,28,'#ddd',LAT)+txt('Google Play',40,40,54,'#fff',LAT)}
const C=[['c1','❓ أسئلة معلومات','#4FA3E0'],['c2','🎯 ألعاب تركيز','#B36BE0'],['c3','🔤 تركيب كلمات',GRN],['c4','🏆 منافسة أونلاين',RED]];
const ENDC=(()=>{const w=L.M4.words;const k=w.findIndex(x=>x[0].includes('أنا'));return L.M4.st+(k>0?w[k][1]:w[0][2])-0.05})();
function scene(t){const sg=segAt(t);let s='';
 if(t>=E.later&&t<L.A3.st-0.15){const a=E.later,b=L.A3.st-0.15;s+=bgN()+at(540,820,pop(t,a+0.05,0.5),emo('⏰',0,60,240))+at(540,1090,pop(t,a+0.25,0.45),stroke('بعد ساعة…',0,0,120,GD2));return s}
 if(!sg)return bgN();
 if(sg.kind==='full'){s+=img(sg,t,true);
  // soft shade at the bottom so captions read well
  s+=`<defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></linearGradient></defs><rect y="1250" width="${W}" height="670" fill="url(#sh)"/>`}
 else{s+=bgN()+at(540,85,1,stroke('🏰 أبطال القلعة',0,22,62,GD2))+rect(img(sg,t,false));
  if(t<E.clip1)C.forEach(([e,lab,col],j)=>{const nx=j+1<C.length?E[C[j+1][0]]:E.clip1;if(t>=E[e]-0.1&&t<nx)s+=chip(lab,540,1500,pop(t,E[e]-0.1,0.4),col,'#fff',520,104,48)});
  else{s+=chip('❓ سؤال من اللعبة',540,1500,pop(t,E.clip1+0.05,0.4),'#4FA3E0','#fff',480,104,48)}}
 if(t>=ENDC){const k=ease((t-ENDC)/0.4);s+=`<rect width="${W}" height="${H}" fill="${NV}" opacity="${0.88*k}"/>`;
  s+=at(540,600,pop(t,ENDC+0.1,0.5),`<image href="file:///home/user/castle/promo7/assets/logo.png" x="-210" y="-210" width="420" height="420"/>`)+at(540,1000,pop(t,ENDC+0.35,0.45),stroke('حمّل أبطال القلعة الآن',0,0,76,GD2))+at(540,1190,pop(t,ENDC+0.6,0.45)*(1+0.03*Math.sin(t*6)),gplay())}
 return s}
const CHK=[];IDS.forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach(w=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,—]$/.test(w[0])){CHK.push({w:cur,sp:ln.sp});cur=[]}});if(cur.length)CHK.push({w:cur,sp:ln.sp})});
CHK.forEach((c,i)=>{const l=c.w[c.w.length-1][2];c.end=(i+1<CHK.length&&CHK[i+1].w[0][1]-l<0.45)?CHK[i+1].w[0][1]:l+0.3});
function caps(t){const c=CHK.filter(c=>t>=c.w[0][1]-0.05&&t<c.end).pop();if(!c)return '';const k=c.w.filter(w=>t>=w[1]-0.03).length-1;
 let o='',lat=[];const fl=()=>{if(lat.length){o+=`<span dir="ltr" style="unicode-bidi:isolate">${lat.join(' ')}</span> `;lat=[]}};
 c.w.forEach((w,j)=>{const sp=`<span class="${j===k?'on':''}">${w[0]}</span>`;if(/[A-Za-z]/.test(w[0]))lat.push(sp);else{fl();o+=sp+' '}});fl();
 return `<div class="${c.sp}">${o}</div>`}
function frame(t){document.getElementById('s').innerHTML=scene(t);const c=document.getElementById('cap');c.innerHTML=caps(t);
 const sg=segAt(t);c.style.top=(sg&&sg.kind==='game'?1610:1560)+'px';c.style.display=(t>=E.later&&t<L.A3.st-0.15)||t>=E.gp-0.1?'none':'block'}

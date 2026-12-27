const W=1080,H=1920;
const ease=x=>{x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)};
const back=(x,s=1.9)=>{x=Math.min(Math.max(x,0),1)-1;return x*x*((s+1)*x+s)+1};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const pp=(x,p)=>{const k=((x%(2*p))+2*p)%(2*p);return k<p?k:2*p-k};
const E=TL.E,SC=TL.SC,L=TL.L,TR=TL.track;
const OL='#55613F',MU='#EFA92B',CR='#FEF8E8',SG='#DAD8AF',PK='#F08A8A';
const LAT="'DejaVu Sans',sans-serif",AR="'Noto Kufi Arabic','Noto Color Emoji',sans-serif",EM="'Noto Color Emoji'";
function pop(t,t0,d=0.4){return t<t0?0:back((t-t0)/d)}
function at(x,y,s,inner,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${inner}</g>`}
function mouthAt(t){return TL.mouth[Math.floor(t*TL.FPS)]||0}
function txt(s,x,y,size,fill,font=AR,extra=''){return `<text x="${x}" y="${y}" font-family="${font}" font-weight="800" font-size="${size}" text-anchor="middle" direction="${font===LAT?'ltr':'rtl'}" fill="${fill}" ${extra}>${s}</text>`}
function stroke(s,x,y,size,fill,font=AR){return txt(s,x,y,size,fill,font,`stroke="${OL}" stroke-width="${size*0.12}" paint-order="stroke" stroke-linejoin="round"`)}
function emo(e,x,y,size){return `<text x="${x}" y="${y}" font-family="${EM}" font-size="${size}" text-anchor="middle">${e}</text>`}
function card(w,h,inner,fill='#fff',sw=8,col=OL){return `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${Math.min(60,h/3)}" fill="${fill}" stroke="${col}" stroke-width="${sw}"/>`+inner}
function logo(x,y,r,t){return `<g transform="translate(${x},${y}) rotate(${Math.sin(t*1.5)*2})"><circle r="${r+10}" fill="${CR}" stroke="${OL}" stroke-width="6"/><clipPath id="lc${Math.round(r)}"><circle r="${r*0.985}"/></clipPath><image href="file:///home/user/letters/brand/easy_peasy_logo.jpg" x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" clip-path="url(#lc${Math.round(r)})"/></g>`}
let FACE=null;
function aseel(clip,ct,x,y,sc,t){FACE=[x,y-1240*sc+430*sc,sc];const c=TR[clip];const f=Math.max(0,Math.min(c.n-1,Math.round(ct*24)));
 const m=mouthAt(t);const talk=m>0.06;
 let o=`<image href="file:///home/user/letters/aseel/k/${clip}${talk?'_nm':''}/${String(f).padStart(4,'0')}.png" x="0" y="0" width="720" height="1280"/>`;
 if(talk){const [mx,my0]=c.mouth[f];const my=my0+8;const h=4+24*m,w=22+9*m;
  o+=`<path d="M${mx-w},${my-3} Q${mx},${my+h*1.9} ${mx+w},${my-3} Q${mx},${my+2} ${mx-w},${my-3}Z" fill="#7A2B2B" stroke="#5A1E1E" stroke-width="2.5" stroke-linejoin="round"/>`
   +`<path d="M${mx-w*0.55},${my+h*0.75} Q${mx},${my+h*1.55} ${mx+w*0.55},${my+h*0.75} Q${mx},${my+h*0.45} ${mx-w*0.55},${my+h*0.75}Z" fill="#E8767A"/>`
   +`<path d="M${mx-w*0.8},${my-1} Q${mx},${my+5} ${mx+w*0.8},${my-1}" stroke="#fff" stroke-width="${3+2*m}" fill="none" stroke-linecap="round"/>`}
 return `<g transform="translate(${x-388*sc},${y-1240*sc}) scale(${sc})">${o}</g>`}
const TALK=t=>0.3+pp(t*0.8,1.15);  // explain clip talking segment
let SP=[];{let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<18;i++)SP.push([r()*W,r()*1450,r()*6,10+r()*14])}
function star(x,y,r,c=MU){let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;p+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+','+(y+rr*Math.sin(a)).toFixed(1)}return `<path d="${p}Z" fill="${c}" stroke-linejoin="round"/>`}
function bg(t){let s=`<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${CR}"/><stop offset="1" stop-color="#F6F0D6"/></linearGradient><clipPath id="lc"><circle r="1" transform="scale(0)"/></clipPath><filter id="fz" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5"/></filter></defs><rect width="${W}" height="${H}" fill="url(#bg)"/>`;
 s+=`<circle cx="540" cy="760" r="620" fill="none" stroke="${SG}" stroke-width="5" stroke-dasharray="18 16" opacity="0.6"/>`;
 SP.forEach(([x,y,ph,r])=>{s+=`<g opacity="${0.35+0.3*Math.sin(t*2+ph)}">${star(x,y,r)}</g>`});
 s+=`<rect x="0" y="${H-440}" width="${W}" height="440" fill="#E9E6C4"/><rect x="0" y="${H-440}" width="${W}" height="12" fill="${SG}"/>`;
 return s}
function minilogo(t){return logo(540,115,68,t)}
// ---------- scenes
const RED='#D9534F',GRN='#6BAF5B',BL='#1877F2',GR='#BDB9A2';
function pill(label,x,y,p,fill,col='#fff',w=560,h=110,size=54,font=AR){return at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col,font))}
function tile(l,x,y,p,fill,col='#fff',s=170){return at(x,y,p,`<rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" rx="${s*0.22}" fill="${fill}" stroke="${OL}" stroke-width="7"/>`+txt(l,0,s*0.3,s*0.72,col,LAT))}
// word with first letter K silent (grey + red strike) when on>0
function kword(w,x,y,size,on,kc=OL){const k=w[0],r=w.slice(1);const ks=on>0?`<tspan fill="${GR}" style="text-decoration:line-through;text-decoration-color:${RED};text-decoration-thickness:${Math.round(size*0.1)}px">${k}</tspan>`:`<tspan fill="${kc}">${k}</tspan>`;
 return `<text x="${x}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" direction="ltr">${ks}<tspan fill="${OL}">${r}</tspan></text>`}
function sent(html,x,y,size,col=OL){return `<text x="${x}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" direction="ltr" fill="${col}">${html}</text>`}
const G=(s,c)=>`<tspan fill="${c}">${s}</tspan>`;
function scard(html,x,y,p,w=980,size=46,bc=OL,h=130){return p<=0?'':at(x,y,p,card(w,h,sent(html,0,size*0.36,size),'#fff',8,bc))}
function head(inner,p,bc,n,t0,t){let o='';if(p<1){const q=pop(t,t0,0.4)*(p>0?1-ease(p):1);if(q>0)o+=at(540,330,q,`<circle r="85" fill="${bc}" stroke="${OL}" stroke-width="7"/>`+txt(String(n),0,40,110,'#fff',LAT))}return o+(p<=0?'':at(540,330,p,card(520,190,inner,'#fff',10,bc)))}
// it's / its drawn letter by letter so the apostrophe position is known
function word(apo,x,y,size,col=OL,ring=0,t=0){const wd={i:0.30,t:0.40,a:0.46,s:0.58};const parts=apo?['i','t','a','s']:['i','t','s'];const tot=parts.reduce((a,c)=>a+wd[c],0)*size;let cx=x-tot/2,o='',ax=0;
 parts.forEach(c=>{const w=wd[c]*size;const ch=c==='a'?"'":c;const cc=c==='a'?(ring>0?RED:col):col;o+=`<text x="${cx+w/2}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" fill="${cc}">${ch}</text>`;if(c==='a')ax=cx+w/2;cx+=w});
 if(apo&&ring>0){const r=size*0.25;const p=ease(ring);o+=`<circle cx="${ax}" cy="${y-size*0.6}" r="${r*(1+0.06*Math.sin(t*8))}" fill="none" stroke="${RED}" stroke-width="${size*0.07}" stroke-dasharray="${2*Math.PI*r*p} 999" transform="rotate(-90 ${ax} ${y-size*0.6})"/>`}
 return o}
function xmark(x,y,p){return p<=0?'':at(x,y,p,`<circle r="62" fill="${RED}" stroke="${OL}" stroke-width="7"/>`+txt('✗',0,30,86,'#fff',LAT))}
function okmark(x,y,p){return p<=0?'':at(x,y,p,emo('✅',0,30,100))}
function dogPic(t){const w=Math.sin(t*10)*6;return `<g transform="rotate(${w} 0 140)">${emo('🐕',0,60,230)}</g>`+[0,1,2].map(k=>`<path d="M${125+k*14},${-10-k*20} q14,${-8} 22,0" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round" opacity="${0.5+0.5*Math.sin(t*14+k)}"/>`).join('')}
function catPic(t){const b=Math.abs(Math.sin(t*6))*10;return `<ellipse cx="60" cy="95" rx="110" ry="28" fill="#E05A4F" stroke="${OL}" stroke-width="6"/><ellipse cx="60" cy="80" rx="90" ry="16" fill="#C8955A"/>`+`<g transform="translate(-40,${b})">${emo('🐈',0,60,200)}</g>`}
// ---- scenes
let _cv;function MW(str,size){if(!_cv)_cv=document.createElement('canvas').getContext('2d');_cv.font=`800 ${size}px ${LAT}`;return _cv.measureText(str).width}

const BOWL=(fill)=>`<ellipse cx="0" cy="40" rx="150" ry="40" fill="#8D6E63" stroke="${OL}" stroke-width="7"/><path d="M-150,40 C-140,140 140,140 150,40Z" fill="#A1887F" stroke="${OL}" stroke-width="7"/>`;
function mound(col,dots){let o=`<path d="M-125,40 C-100,-40 100,-40 125,40Z" fill="${col}" stroke="${OL}" stroke-width="5"/>`;if(dots)for(let i=0;i<26;i++){const x=-95+(i*53)%190,y=25-((i*37)%55);o+=dots(x,y,i)}return o}
function spicePic(k){const B=BOWL();
 if(k==='pepper')return B+mound('#3E3A36',(x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="#1E1B18" stroke="#555" stroke-width="2"/>`);
 if(k==='cumin')return B+mound('#A07845',(x,y,i)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="4.5" fill="#6D4C2A" transform="rotate(${i*40} ${x} ${y})"/>`);
 if(k==='turmeric')return B+mound('#F2B705',(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#D99A00"/>`);
 if(k==='cinnamon'){let o='';[[-60,-10],[0,-25],[60,-5]].forEach(([x,y],i)=>{o+=`<g transform="translate(${x},${y}) rotate(${-25+i*20})"><rect x="-26" y="-120" width="52" height="240" rx="24" fill="#9C5A2C" stroke="${OL}" stroke-width="6"/><path d="M-10,-115 C10,-60 -10,0 10,115" fill="none" stroke="#6B3A18" stroke-width="5"/></g>`});return o}
 if(k==='ginger')return `<path d="M-150,30 C-160,-30 -90,-50 -60,-20 C-50,-80 0,-90 20,-40 C40,-90 110,-80 100,-20 C150,-30 170,40 120,60 C80,90 -100,90 -150,30Z" fill="#E3B873" stroke="${OL}" stroke-width="7"/><path d="M-100,20 q20,-10 40,0 M10,10 q20,-12 40,0 M70,30 q15,-8 30,0" fill="none" stroke="#B8894A" stroke-width="5" stroke-linecap="round"/>`;
 if(k==='cardamom'){let o='';[[-80,10],[0,-20],[80,15],[-30,60],[50,70]].forEach(([x,y],i)=>{o+=`<g transform="translate(${x},${y}) rotate(${i*35-30})"><ellipse rx="34" ry="58" fill="#8DB45A" stroke="${OL}" stroke-width="6"/><path d="M0,-55 L0,55" stroke="#6E9440" stroke-width="4"/><path d="M0,-58 l0,-14" stroke="${OL}" stroke-width="6" stroke-linecap="round"/></g>`});return o}
 if(k==='cloves'){let o='';[[-90,20],[-20,-30],[60,10],[0,60],[100,-40]].forEach(([x,y],i)=>{o+=`<g transform="translate(${x},${y}) rotate(${i*50-40})"><rect x="-7" y="-10" width="14" height="90" rx="6" fill="#5D3A1E" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-22" r="22" fill="#6D4428" stroke="${OL}" stroke-width="4"/><path d="M-14,-34 L0,-50 L14,-34" fill="#7A4E2E" stroke="${OL}" stroke-width="4"/></g>`});return o}}
const WD=[['🧂','Salt','ملح'],['pepper','Black pepper','فلفل أسود'],['cumin','Cumin','كمّون'],['cinnamon','Cinnamon','قرفة'],['turmeric','Turmeric','كركم'],['ginger','Ginger','زنجبيل'],['cardamom','Cardamom','هيل'],['cloves','Cloves','قرنفل']];
function pic(e){return e.length<4?emo(e,0,110,330):at(0,['pepper','cumin','turmeric'].includes(e)?-10:10,['pepper','cumin','turmeric'].includes(e)?1.85:1.45,spicePic(e))}
function sh(t){let s=minilogo(t);const a=pop(t,E.hk+0.1,0.5);if(a>0)s+=at(540,640,a*(1+0.04*Math.sin(t*5)),emo('🧂',0,110,330));
 const b=pop(t,E.hk+0.6,0.45);if(b>0)s+=pill('Spices',540,320,b,MU,OL,480,110,56,LAT);
 const c=pop(t,E.q-0.05,0.4);if(c>0)s+=pill('⚡ كلمة بثانية!',540,1040,c*(1+0.05*Math.sin(t*8)),RED,'#fff',520,120,58);return s}
function s0(t){let s='';s+=at(540,420,pop(t,SC[1]+0.1,0.6),logo(0,0,240,t));s+=aseel('wave',Math.min(0.6+t-SC[1],5.5),540,1500,0.6,t);return s}
function s1(t){let s=minilogo(t);s+=pill('Spices',540,190,pop(t,SC[2]+0.1,0.4),MU,OL,460,95,46,LAT);
 let k=0;for(let i=1;i<=8;i++)if(t>=E['w'+i]-0.12)k=i;
 for(let i=0;i<8;i++){const on=i<k;s+=`<circle cx="${540-7*35+i*70}" cy="300" r="${i===k-1?17:12}" fill="${on?MU:'#E3DDC4'}" stroke="${OL}" stroke-width="4"/>`}
 for(let i=Math.max(1,k-1);i<=k;i++){const t0=E['w'+i]-0.12;const t1=i<8?E['w'+(i+1)]-0.12:SC[3];const [em,en_,ar]=WD[i-1];
  const inK=ease((t-t0)/0.28),out=ease((t-t1)/0.28);const x=540+760*(1-inK)-760*out;if(out>=1)continue;
  const bump=1+0.06*Math.exp(-Math.max(0,t-t0)*5);
  let c=card(820,820,`<g transform="translate(0,-110)">${pic(em)}</g>`+txt(en_,0,240,Math.min(130,1000/en_.length),OL,LAT),'#fff',10,MU);
  s+=at(x,780,bump,c);const m=pop(t,E['m'+i]-0.05,0.35);if(m>0&&out<0.5)s+=pill(ar,x,1270,m,GRN,'#fff',360,110,62)}
 return s}
function s2(t){let s=minilogo(t);const p=pop(t,E.c1,0.45);if(p>0)s+=pill('⚡ سؤال سريع!',540,260,p*(1+0.04*Math.sin(t*6)),RED,'#fff',460,115,56);
 const q=pop(t,E.cq-0.05,0.45);if(q>0)s+=at(540,650,q,card(560,520,at(0,-20,1.1,spicePic('turmeric'))+txt('= ❓',0,210,80,OL,LAT),'#fff',10,MU));
 for(let i=0;i<3;i++){const t0=E.cd+i;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1110,back(r/0.35)*(1.1-0.2*r),`<circle r="100" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-i),0,50,140,'#fff',LAT))}}
 if(t>=E.cd+3)s+=at(540,1110,pop(t,E.cd+3,0.4),emo('💬',0,45,140));return s}
function s3(t){let s='';const lt=t-SC[4];s+=at(540,380,pop(t,SC[4]+0.1,0.6),logo(0,0,220,t));
 s+=pill('👍 Follow',540,700,pop(t,E.e1+0.1,0.45)*(1+0.04*Math.sin(t*6)),BL,'#fff',420,130,64,LAT);
 const b=pop(t,E.bye,0.45);if(b>0)s+=at(540,900,b,stroke('Bye! 👋',0,30,110,MU,LAT));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('wave',1.0+lt,540,1500,0.56,t);return s}
const SCN=[sh,s0,s1,s2,s3];
const PUNCH=['E1'].map(i=>L[i].st-0.1);
function zoomEnv(t){let e=0;PUNCH.forEach(p=>{const d=t-p;if(d<0||d>1.6)return;const v=d<0.3?ease(d/0.3):d<0.9?1:1-ease((d-0.9)/0.7);e=Math.max(e,v)});return e}
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0].replace(/^Hmm…?,?$/,'____'),ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
CH.forEach((c,i)=>{c.end=(i+1<CH.length&&CH[i+1][0][1]-c[c.length-1][2]<0.5)?CH[i+1][0][1]:c[c.length-1][2]+0.3});
function caps(t){const c=CH.find(c=>t>=c[0][1]-0.05&&t<c.end);if(!c)return '';const k=c.filter(w=>t>=w[1]-0.03).length-1;
 if(c.every(w=>/[A-Za-z]/.test(w[0])))return `<div style="direction:ltr">`+c.map((w,j)=>`<span class="${j===k?'on':''}">${w[0]}</span>`).join(' ')+'</div>';
 let o='',lat=[];const fl=()=>{if(lat.length){o+=`<span dir="ltr" style="unicode-bidi:isolate">${lat.join(' ')}</span> `;lat=[]}};
 c.forEach((w,j)=>{const sp=`<span class="${j===k?'on':''}">${w[0]}</span>`;if(/[A-Za-z]/.test(w[0]))lat.push(sp);else{fl();o+=sp+' '}});fl();return o}
function frame(t){FACE=null;let s0=bg(t);let s='';const k=SC.filter(a=>t>=a).length-1;
 if(k>0&&t-SC[k]<0.3){const q=ease((t-SC[k])/0.3);s+=`<g opacity="${1-q}" transform="translate(540,900) scale(${1-0.3*q}) translate(-540,-900)">${SCN[k-1](t)}</g><g opacity="${q}">${SCN[k](t)}</g>`}
 else s+=SCN[k](t);
 let tf='';if(FACE){const e=zoomEnv(t);const lt=t-SC[k];const br=1+0.035*Math.min(lt/4,1);const Z=br*(1+e*(1.55/FACE[2]-1)*0.85);
  const fx=FACE[0],fy=FACE[1];const tx=fx+(540-fx)*e,ty=fy+(760-fy)*e;tf=`translate(${tx},${ty}) scale(${Z}) translate(${-fx},${-fy})`}
 document.getElementById('s').innerHTML=s0+`<g transform="${tf}">${s}</g>`;document.getElementById('cap').innerHTML=caps(t)}

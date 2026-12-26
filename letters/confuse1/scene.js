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
// ---- drawings
function boxPic(){return `<path d="M-110,-40 L110,-40 L110,110 L-110,110Z" fill="#C8955A" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-110,-40 L-140,-90 L80,-90 L110,-40" fill="#D9A86C" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-20,-40 L-20,30" stroke="#A8743E" stroke-width="10"/><rect x="-60" y="40" width="80" height="34" rx="4" fill="#E9D6B4" stroke="#A8743E" stroke-width="4"/>`}
function catPic(t=0,walk=0){const b=walk?Math.abs(Math.sin(t*10))*8:0;const tw=Math.sin(t*3)*12;return `<g transform="translate(0,${-b})"><path d="M50,60 C110,60 120,-20 ${95+tw},-40" fill="none" stroke="${OL}" stroke-width="26" stroke-linecap="round"/><path d="M50,60 C110,60 120,-20 ${95+tw},-40" fill="none" stroke="#F0A04B" stroke-width="14" stroke-linecap="round"/><ellipse cx="0" cy="40" rx="70" ry="75" fill="#F0A04B" stroke="${OL}" stroke-width="8"/><ellipse cx="0" cy="55" rx="38" ry="50" fill="#FBD9A8"/><path d="M-55,-70 L-60,-140 L-15,-105Z M55,-70 L60,-140 L15,-105Z" fill="#F0A04B" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><circle cx="0" cy="-70" r="62" fill="#F0A04B" stroke="${OL}" stroke-width="8"/><circle cx="-22" cy="-78" r="9" fill="${OL}"/><circle cx="22" cy="-78" r="9" fill="${OL}"/><path d="M-6,-58 L6,-58 L0,-50Z" fill="#E36B6B"/><path d="M0,-50 q-10,12 -20,4 M0,-50 q10,12 20,4" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M-30,-55 h-40 M-30,-45 h-38 M30,-55 h40 M30,-45 h38" stroke="${OL}" stroke-width="3"/><path d="M-30,105 h24 M6,105 h24" stroke="${OL}" stroke-width="10" stroke-linecap="round"/></g>`}
function bubble(label,x,y,p,fill,font=AR,w=300){return at(x,y,p,`<path d="M${-w/2},-60 h${w} a30,30 0 0 1 30,30 v60 a30,30 0 0 1 -30,30 h${-w+60} l-40,40 l5,-40 h-25 a30,30 0 0 1 -30,-30 v-60 a30,30 0 0 1 30,-30Z" transform="translate(-15,0)" fill="${fill}" stroke="${OL}" stroke-width="7"/>`+txt(label,0,22,64,'#fff',font))}
// word "beside" + optional glowing s
function bw(s,x,y,size,glow=0,col=OL){return `<text x="${x}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" direction="ltr"><tspan fill="${col}">beside</tspan>${s?`<tspan fill="${glow>0?MU:col}" ${glow>0?`stroke="${OL}" stroke-width="${Math.round(size*0.04)}" paint-order="stroke"`:''}>s</tspan>`:''}</text>`}
function sent(html,x,y,size,col=OL){return `<text x="${x}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" direction="ltr" fill="${col}">${html}</text>`}
// ---- scenes
function sh(t){let s=minilogo(t);
 if(t<E.h2-0.2){const p=pop(t,0.4,0.5),q=pop(t,0.8,0.5);const g=t>=E.one-0.1?1:0;
  if(p>0)s+=at(540,520,p,card(560,190,bw(0,0,30,100),'#fff',8));
  const z=pop(t,E.chg-0.05,0.45);if(z>0)s+=at(540,720,z*(1+0.06*Math.sin(t*9)),emo('⚡',0,45,130));
  if(q>0)s+=at(540,920,q,card(560,190,bw(1,0,30,100,g),'#fff',g?11:8,g?MU:OL));
  if(g)s+=at(745,830,pop(t,E.one-0.1,0.4),`<circle r="44" fill="${MU}" stroke="${OL}" stroke-width="6"/>`+txt('+1',0,18,48,'#fff',LAT));
  return s}
 const p=pop(t,E.h2,0.5);s+=at(380,640,p,`<g transform="scale(0.9)">${boxPic()}</g>`);s+=at(690,640,p,`<g transform="scale(0.85)">${catPic(t)}</g>`);
 const w=pop(t,E.h2+0.6,0.45);if(w>0)s+=at(540,960,w,card(900,130,sent(`The cat is <tspan fill="${RED}">besides</tspan> the box.`,0,20,56),'#fff',8));
 const x=pop(t,E.bad-0.05,0.45);if(x>0){s+=at(540,1150,x,`<circle r="80" fill="${RED}" stroke="${OL}" stroke-width="7"/>`+txt('✗',0,38,110,'#fff',LAT));s+=`<line x1="370" y1="960" x2="610" y2="960" stroke="${RED}" stroke-width="10" opacity="${x}"/>`}
 return s}
function s0(t){let s='';s+=at(540,400,pop(t,SC[1]+0.1,0.6),logo(0,0,230,t));
 const p=pop(t,E.ser,0.45);if(p>0)s+=pill('🔀 لا تلخبط بينهم!',540,780,p*(1+0.03*Math.sin(t*5)),OL,'#fff',600,130,58);
 s+=aseel('wave',Math.min(0.6+t-SC[1],5.5),540,1500,0.58,t);return s}
function s1(t){let s=minilogo(t);const p=pop(t,E.b1-0.1,0.45);if(p>0)s+=at(540,330,p,card(460,170,bw(0,0,30,100),'#fff',9,GRN));
 const n=pop(t,E.b1n-0.05,0.4);if(n>0&&t<E.b1m-0.1)s+=pill('بدون s',540,500,n,GR,OL,300,95,46);
 const m=pop(t,E.b1m-0.05,0.4);if(m>0)s+=pill('📍 بجانب',540,500,m,GRN,'#fff',360,105,54);
 if(t>=E.b2-0.4){const a=pop(t,E.b2-0.4,0.4);const k=ease((t-E.b2)/1.2);const cx=1150-(1150-720)*k;
  s+=at(380,820,a,`<g transform="scale(0.85)">${boxPic()}</g>`);s+=at(cx,820,1,`<g transform="scale(0.8)">${catPic(t,k<1)}</g>`);
  if(k>=1){s+=at(540,620,pop(t,E.b2+1.2,0.4),`<path d="M-60,0 h120 M-60,0 l18,-14 M-60,0 l18,14 M60,0 l-18,-14 M60,0 l-18,14" stroke="${GRN}" stroke-width="8" fill="none" stroke-linecap="round"/>`);s+=at(870,640,pop(t,E.b2+1.2,0.4),emo('✅',0,30,90))}
  const w=pop(t,E.b2,0.45);if(w>0)s+=at(540,1120,w,card(880,130,sent(`The cat is <tspan fill="${GRN}">beside</tspan> the box.`,0,20,56),'#fff',8))}
 return s}
function s2(t){let s=minilogo(t);const p=pop(t,E.s1-0.1,0.45);if(p>0)s+=at(540,330,p,card(460,170,bw(1,0,30,100,1),'#fff',9,BL));
 const n=pop(t,E.s1n-0.05,0.4);if(n>0&&t<E.s1m-0.1)s+=pill('مع s',540,500,n,MU,OL,280,95,46);
 const m=pop(t,E.s1m-0.05,0.4);if(m>0)s+=pill('➕ بالإضافة لـ',540,500,m,BL,'#fff',420,105,52);
 const o=pop(t,E.s1o-0.05,0.4);if(o>0)s+=pill('أو: غير هيك',540,630,o,OL,'#fff',360,95,46);
 if(t>=E.s2-0.2){const a=pop(t,E.s2-0.2,0.45),b=pop(t,E.s2e-0.1,0.45);
  s+=bubble('العربي',260,880,a,GRN,AR,260);if(b>0){s+=at(540,880,b,emo('➕',0,30,90));s+=bubble('English',830,880,b,BL,LAT,280)}
  const w=pop(t,E.s2,0.45);if(w>0)s+=at(540,1120,w,card(980,130,sent(`<tspan fill="${BL}">Besides</tspan> Arabic, I speak English.`,0,18,48),'#fff',8))}
 return s}
function s3(t){let s=minilogo(t);const h=pop(t,E.t1,0.45);if(h>0)s+=pill('💡 حيلة!',540,270,h,MU,OL,320,105,52);
 if(t<E.tp-0.3){const p=pop(t,E.t1+0.2,0.45);const g=t>=E.ts-0.1;const mo=ease((t-E.tx)/0.4);
  if(p>0){s+=at(540,560,p,card(620,200,mo>0?`<g opacity="${1-mo}">${bw(1,0,36,120,g)}</g><g opacity="${mo}">${bw(0,-40,36,120)}<g transform="translate(225,-2) scale(${0.6+0.4*mo})">${emo('➕',0,30,100)}</g></g>`:bw(1,0,36,120,g),'#fff',g?11:8,g?MU:OL))}
  const z=pop(t,E.tx,0.45);if(z>0)s+=pill('s زيادة = شي زيادة',540,820,z,BL,'#fff',560,110,52);return s}
 const rows=[[E.tp,'📍 مكان','beside',GRN],[E.ta,'➕ زيادة','besides',BL]];
 rows.forEach(([tt,a,b,c],i)=>{const q=pop(t,tt-0.1,0.45);if(q<=0)return;const y=520+i*250;
  s+=at(540,y,q,`<rect x="-440" y="-90" width="880" height="180" rx="40" fill="#fff" stroke="${c}" stroke-width="9"/>`+txt(a,230,20,60,c)+`<path d="M-20,0 h-60 m0,0 l22,-18 m-22,18 l22,18" stroke="${OL}" stroke-width="8" fill="none" stroke-linecap="round"/>`+bw(b.length>6,-280,26,70,b.length>6?1:0))});
 return s}
function s4(t){let s=minilogo(t);const p=pop(t,E.c1,0.45);if(p>0)s+=pill('⚡ تحدّي!',540,250,p*(1+0.04*Math.sin(t*6)),RED,'#fff',380,115,56);
 const o=pop(t,E.cb-0.1,0.45);if(o>0){s+=at(300,420,o,`<rect x="-170" y="-55" width="340" height="110" rx="55" fill="#fff" stroke="${GRN}" stroke-width="8"/>`+bw(0,0,22,64));s+=at(780,420,pop(t,E.cb+0.4,0.45),`<rect x="-170" y="-55" width="340" height="110" rx="55" fill="#fff" stroke="${BL}" stroke-width="8"/>`+bw(1,0,22,64))}
 const Q=[[E.q1,`I sit <tspan fill="${MU}">_____</tspan> my friend`,'in class.'],[E.q2,`<tspan fill="${MU}">_____</tspan> football,`,'I play tennis.']];
 Q.forEach(([tt,a,b],i)=>{const q=pop(t,tt-0.1,0.45);if(q<=0)return;const on=t>=tt-0.1&&t<(i?E.cd:E.q2-0.1);const y=640+i*230;
  s+=at(540,y,q*(on?1.03:1),card(900,190,sent(a,40,-8,56)+sent(b,40,58,56),'#fff',on?11:8,on?MU:OL)+`<circle cx="-390" cy="0" r="46" fill="${on?MU:OL}" stroke="${OL}" stroke-width="5"/>`+txt(String(i+1),-390,20,56,'#fff',LAT))});
 for(let i=0;i<3;i++){const t0=E.cd+i;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1120,back(r/0.35)*(1.1-0.2*r),`<circle r="100" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-i),0,50,140,'#fff',LAT))}}
 if(t>=E.cd+3)s+=at(540,1120,pop(t,E.cd+3,0.4)*(1+0.05*Math.sin(t*6)),emo('🤔',0,45,140));
 const cm=pop(t,E.cm-0.05,0.45);if(cm>0)s+=pill('💬 1 شو؟ 2 شو؟',540,1320,cm,BL,'#fff',560,110,50);return s}
function s5(t){let s=minilogo(t);const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 Follow',300,420,f*(1+0.04*Math.sin(t*6)),BL,'#fff',420,130,64,LAT);
 const h=pop(t,E.shr-0.05,0.45);if(h>0)s+=pill('↗️ شاركوا الفيديو',780,420,h,GRN,'#fff',440,130,48);
 s+=aseel('explain',TALK(t-SC[6]),540,1500,0.6,t);return s}
function s6(t){let s='';const lt=t-SC[7];s+=at(540,420,pop(t,SC[7]+0.1,0.6),logo(0,0,240,t));
 const b=pop(t,E.bye+0.1,0.45);if(b>0)s+=at(540,770,b,stroke('Bye! 👋',0,30,110,MU,LAT));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('wave',1.0+lt,540,1500,0.56,t);return s}
const SCN=[sh,s0,s1,s2,s3,s4,s5,s6];
const PUNCH=['E1'].map(i=>L[i].st-0.1);
function zoomEnv(t){let e=0;PUNCH.forEach(p=>{const d=t-p;if(d<0||d>1.6)return;const v=d<0.3?ease(d/0.3):d<0.9?1:1-ease((d-0.9)/0.7);e=Math.max(e,v)});return e}
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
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

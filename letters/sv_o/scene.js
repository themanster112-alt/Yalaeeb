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
const RED='#D9534F',GRN='#6BAF5B',BL='#1877F2',GR='#9AA3AD',SKIN='#F2C29B';
function pill(label,x,y,p,fill,col='#fff',w=560,h=110,size=54,font=AR){return at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col,font))}
function ih(x,y,p,size=60,fill=GRN){return at(x,y,p,`<rect x="${-size*1.3}" y="${-size*0.8}" width="${size*2.6}" height="${size*1.6}" rx="${size*0.8}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt('/ɒ/',0,size*0.36,size,'#fff',LAT))}
function hl(w,x,y,size,col=OL,on=true){let done=!on;return `<text x="${x}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" direction="ltr">`+[...w].map(c=>{const r=!done&&/[oO]/.test(c);if(r)done=true;return `<tspan fill="${r?RED:col}">${c}</tspan>`}).join('')+'</text>'}
function tile(l,x,y,p,fill,col='#fff',s=150){return at(x,y,p,`<rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" rx="${s*0.22}" fill="${fill}" stroke="${OL}" stroke-width="7"/>`+txt(l,0,s*0.3,s*0.72,col,LAT))}

const YEL='#FFD84D';
function lightAt(t){let n=0;TL.FL.forEach(a=>{if(t>=a)n++});return n%2===1}
function lastFlip(t){let l=-9;TL.FL.forEach(a=>{if(t>=a)l=a});return l}
function bulb(on,t){const g=on?1:0;let o='';
 if(on)for(let i=0;i<12;i++){const a=i*30*Math.PI/180+t*0.5;o+=`<line x1="${Math.cos(a)*150}" y1="${-40+Math.sin(a)*150}" x2="${Math.cos(a)*210}" y2="${-40+Math.sin(a)*210}" stroke="${MU}" stroke-width="12" stroke-linecap="round"/>`}
 if(on)o+=`<circle cx="0" cy="-40" r="170" fill="${YEL}" opacity="0.35"/>`;
 return o+`<path d="M-70,30 C-120,-20 -110,-150 0,-150 C110,-150 120,-20 70,30 L60,70 L-60,70Z" fill="${on?YEL:'#E6E3D0'}" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>`+
 `<path d="M-25,60 L-25,0 Q0,-30 25,0 L25,60" fill="none" stroke="${on?'#E08A1E':'#B9B59B'}" stroke-width="6"/>`+
 `<rect x="-55" y="70" width="110" height="26" rx="8" fill="#9AA3AD" stroke="${OL}" stroke-width="6"/><rect x="-48" y="96" width="96" height="24" rx="8" fill="#9AA3AD" stroke="${OL}" stroke-width="6"/><path d="M-25,120 L25,120 L10,140 L-10,140Z" fill="${OL}"/>`}
function switchPic(on,t,hand=true){const lf=lastFlip(t);const k=clamp((t-lf)/0.12);const ty=on?-35:35;
 let o=`<rect x="-110" y="-160" width="220" height="320" rx="34" fill="#fff" stroke="${OL}" stroke-width="9"/><circle cx="0" cy="-125" r="9" fill="#D5D1B8"/><circle cx="0" cy="125" r="9" fill="#D5D1B8"/>`+
  `<rect x="-55" y="-95" width="110" height="190" rx="20" fill="#EEEAD3" stroke="${OL}" stroke-width="6"/>`+
  `<rect x="-42" y="${ty-45}" width="84" height="90" rx="16" fill="${on?GRN:'#C9C5AE'}" stroke="${OL}" stroke-width="6"/>`+txt(on?'ON':'OFF',0,ty+14,on?36:30,'#fff',LAT);
 if(hand){const hy=ty+(on?-10:10)+(1-k)*(on?50:-50);o+=`<g transform="translate(70,${hy+20})"><path d="M10,0 L150,40" stroke="${OL}" stroke-width="58" stroke-linecap="round"/><path d="M10,0 L150,40" stroke="${SKIN}" stroke-width="44" stroke-linecap="round"/><path d="M-20,-8 L60,10" stroke="${OL}" stroke-width="34" stroke-linecap="round"/><path d="M-20,-8 L60,10" stroke="${SKIN}" stroke-width="22" stroke-linecap="round"/></g>`}
 return o}
function octopusPic(t=0){let o='';for(let i=0;i<6;i++){const x=-110+i*44,w=Math.sin(t*4+i)*12;o+=`<path d="M${x},30 Q${x-20+w},90 ${x+w},140 Q${x+15},150 ${x+20},130 Q${x+10+w},80 ${x+30},30" fill="#B07AC9" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>`}
 return o+`<ellipse cx="0" cy="-30" rx="125" ry="115" fill="#C08BD9" stroke="${OL}" stroke-width="8"/><circle cx="-42" cy="-30" r="22" fill="#fff" stroke="${OL}" stroke-width="5"/><circle cx="42" cy="-30" r="22" fill="#fff" stroke="${OL}" stroke-width="5"/><circle cx="-38" cy="-26" r="10" fill="${OL}"/><circle cx="46" cy="-26" r="10" fill="${OL}"/><path d="M-20,20 q20,16 40,0" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><circle cx="-80" cy="10" r="14" fill="#F48FA8" opacity="0.6"/><circle cx="80" cy="10" r="14" fill="#F48FA8" opacity="0.6"/>`}
function hotPic(t=0){const f=Math.sin(t*9)*6;return `<path d="M0,140 C-110,140 -130,40 -80,-20 C-70,20 -40,30 -40,0 C-40,-60 10,-90 0,-150 C70,-100 110,-30 100,40 C95,100 60,140 0,140Z" fill="#F26B3A" stroke="${OL}" stroke-width="8" stroke-linejoin="round" transform="skewX(${f*0.3})"/>`+
 `<path d="M0,135 C-55,135 -65,80 -35,40 C-25,65 0,60 0,30 C30,50 55,80 45,110 C40,128 20,135 0,135Z" fill="${YEL}" stroke="${OL}" stroke-width="5"/>`}
function dogPic(t=0){const w=Math.sin(t*10)*10;return `<path d="M120,40 Q170,${-10+w} 175,${-40+w}" fill="none" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M120,40 Q170,${-10+w} 175,${-40+w}" fill="none" stroke="#C98F55" stroke-width="8" stroke-linecap="round"/>`+
 `<ellipse cx="40" cy="60" rx="110" ry="70" fill="#C98F55" stroke="${OL}" stroke-width="8"/><rect x="-30" y="100" width="30" height="50" rx="10" fill="#C98F55" stroke="${OL}" stroke-width="6"/><rect x="80" y="100" width="30" height="50" rx="10" fill="#C98F55" stroke="${OL}" stroke-width="6"/>`+
 `<circle cx="-60" cy="-30" r="85" fill="#D9A066" stroke="${OL}" stroke-width="8"/><path d="M-130,-70 Q-170,0 -120,30 Q-110,-30 -110,-60Z M10,-70 Q50,0 0,30 Q-10,-30 -10,-60Z" fill="#8A5A2B" stroke="${OL}" stroke-width="6"/><circle cx="-85" cy="-45" r="10" fill="${OL}"/><circle cx="-35" cy="-45" r="10" fill="${OL}"/><ellipse cx="-60" cy="-10" rx="18" ry="13" fill="${OL}"/><path d="M-60,0 L-60,15 M-75,20 q15,12 30,0" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`}
function boxPic(){return `<path d="M-130,-40 L0,-100 L130,-40 L0,20Z" fill="#E0B07A" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-130,-40 L0,20 L0,150 L-130,90Z" fill="#C98F55" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M130,-40 L0,20 L0,150 L130,90Z" fill="#B07A45" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-65,-70 L65,-10" stroke="#F3E2B8" stroke-width="18"/><path d="M-60,40 L-60,80" stroke="${OL}" stroke-width="5"/>`}
function potPic(t=0){let o='';for(let i=-1;i<=1;i++){const y=-60-((t*40+i*20)%60);o+=`<path d="M${i*45},${y} q15,-20 0,-40 q-15,-20 0,-40" fill="none" stroke="#B9B59B" stroke-width="7" stroke-linecap="round" opacity="0.8"/>`}
 return o+`<rect x="-150" y="-50" width="300" height="34" rx="14" fill="#7E8A99" stroke="${OL}" stroke-width="7"/><circle cx="0" cy="-60" r="16" fill="#5E6A79" stroke="${OL}" stroke-width="6"/><path d="M-130,-16 L-115,120 Q0,150 115,120 L130,-16Z" fill="#9AA3AD" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-130,10 Q-180,10 -175,40 M130,10 Q180,10 175,40" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/>`}
function catPic(t=0){return `<path d="M-95,-60 L-110,-150 L-40,-95Z M95,-60 L110,-150 L40,-95Z" fill="#F7A440" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><circle cx="0" cy="0" r="120" fill="#F7B860" stroke="${OL}" stroke-width="8"/><ellipse cx="-42" cy="-15" rx="14" ry="20" fill="${OL}"/><ellipse cx="42" cy="-15" rx="14" ry="20" fill="${OL}"/><path d="M-12,25 L12,25 L0,38Z" fill="#F48FA8" stroke="${OL}" stroke-width="4"/><path d="M0,38 q-15,18 -30,8 M0,38 q15,18 30,8" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`+[-1,1].map(s=>`<path d="M${s*40},30 L${s*140},15 M${s*40},40 L${s*140},45" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`).join('')}
function foxPic(t=0){return `<path d="M-100,-50 L-120,-160 L-35,-100Z M100,-50 L120,-160 L35,-100Z" fill="#E8742C" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><path d="M-100,-50 L-108,-125 L-60,-90Z M100,-50 L108,-125 L60,-90Z" fill="#fff"/><path d="M-140,-40 Q-120,-110 0,-110 Q120,-110 140,-40 Q120,60 0,130 Q-120,60 -140,-40Z" fill="#F08A3A" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-140,-40 Q-70,10 0,130 Q70,10 140,-40 Q90,50 0,60 Q-90,50 -140,-40Z" fill="#fff" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="-50" cy="-30" rx="12" ry="17" fill="${OL}"/><ellipse cx="50" cy="-30" rx="12" ry="17" fill="${OL}"/><ellipse cx="0" cy="115" rx="20" ry="14" fill="${OL}"/>`}
function onPic(t=0){return `<g transform="translate(-75,0) scale(0.62)">${bulb(true,t)}</g><g transform="translate(95,0) scale(0.6)">${switchPic(true,99,false)}</g>`}
function fishPic(t=0){const w=Math.sin(t*5)*8;return `<path d="M95,0 L150,${-45+w} L150,${45+w}Z" fill="#F08A3A" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="115" ry="70" fill="#F7A440" stroke="${OL}" stroke-width="7"/><path d="M-10,-68 Q20,-110 60,-60" fill="#F08A3A" stroke="${OL}" stroke-width="6"/><path d="M20,-50 Q45,0 20,50" fill="none" stroke="#D9762A" stroke-width="6"/><circle cx="-60" cy="-15" r="16" fill="#fff" stroke="${OL}" stroke-width="5"/><circle cx="-56" cy="-15" r="8" fill="${OL}"/><path d="M-110,15 q12,8 22,0" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`}

const PIC={on:onPic,octopus:octopusPic,hot:hotPic,dog:dogPic,box:boxPic,pot:potPic,cat:catPic,fox:foxPic,fish:fishPic};
function wcard(w,p,x,y,s=1,brd=OL,sw=8,t=0,hi=true){const W0=w[0].toUpperCase()+w.slice(1);return at(x,y,p*s,card(440,360,`<g transform="translate(0,-50) scale(0.82)">${PIC[w](t)}</g>`+hl(W0,0,140,Math.min(88,640/w.length),OL,hi),'#fff',sw,brd))}
function lamp(t,x,y,sc){const on=lightAt(t);return at(x,y,sc,`<g transform="translate(-150,0)">${bulb(on,t)}</g><g transform="translate(170,0)">${switchPic(on,t)}</g>`)}
// ---- scenes
function sh(t){let s=minilogo(t);
 s+=lamp(t,540,640,1.15);
 const o=pop(t,E.hk+0.1,0.45);if(o>0){s+=at(540,1120,o,card(300,300,txt('O',0,85,240,OL,LAT),'#fff',9));}
 const n=pop(t,E.nm-0.1,0.45);if(n>0&&t<E.q1){s+=at(840,1040,n,card(240,130,txt('/oʊ/',0,22,64,OL,LAT),'#EEEAD3',6));s+=at(840,1040,pop(t,E.nm+0.4,0.35),`<line x1="-110" y1="-55" x2="110" y2="55" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>`)}
 const d=pop(t,E.snd-0.05,0.45);if(d>0)s+=at(840,1040,d*(1+0.06*Math.sin(t*5)),card(240,130,txt('/ɒ/',0,24,72,'#fff',LAT),GRN,6));
 const q=pop(t,E.hk,0.45);if(q>0&&t<E.q1)s+=pill('🤔 مش زي اسمه؟',540,290,q,RED,'#fff',500,110,52);
 const z=pop(t,E.q1,0.45);if(z>0)s+=pill('✨ صوت جديد!',540,290,z,MU,OL,460,110,54);
 return s}
function s0(t){let s='';const p=pop(t,E.logo0,0.6);s+=at(540,450,p,logo(0,0,270,t));s+=aseel('wave',Math.min(0.6+t-SC[1],5.5),540,1500,0.62,t);return s}
function s1(t){let s=minilogo(t);const p=pop(t,E.ep-0.1,0.45);if(p>0)s+=pill('4️⃣ الحلقة الرابعة',540,290,p,MU,OL,520,110,52);
 const lt=t-SC[2];let d='M140,760';for(let i=1;i<5;i++)d+=` Q${140+(i-0.5)*200},${i%2?620:900} ${140+i*200},760`;
 s+=`<path d="${d}" fill="none" stroke="${SG}" stroke-width="14" stroke-dasharray="4 26" stroke-linecap="round" opacity="${Math.min(1,lt*2)}"/>`;
 ['a','e','i','o','u'].forEach((l,i)=>{const q=pop(t,SC[2]+0.3+i*0.3,0.4);if(q<=0)return;const on=i===3&&t>=E.oO-0.1;s+=tile(l,140+i*200,760,q*(on?1.12+0.05*Math.sin(t*6):0.9),i<3?GRN:on?MU:'#fff',i<3||on?'#fff':i===3?OL:'#B9B59B',150);
  if(i<3)s+=at(140+i*200,660,q,emo('✅',0,0,70))});
 const st=pop(t,E.oO-0.1,0.4);if(st>0)s+=at(740,590,st,emo('📍',0,0,90));
 const v=pop(t,E.svs-0.1,0.5);if(v>0)s+=at(540,1080,v,stroke('Short Vowel',0,0,110,MU,LAT)+stroke('Sounds',0,130,110,MU,LAT));return s}
function s3(t){let s=minilogo(t);const lt=t-SC[3];const p=pop(t,E.how+0.1,0.45);if(p>0&&t<E.tr)s+=pill('💡 مفتاح الضو',540,280,p,MU,OL,460,110,54);
 const a=pop(t,E.sw-0.3,0.5);if(a>0)s+=lamp(t,540,700,a*1.05);
 for(let k=0;k<8;k++){const t0=E['m'+k],r=t-t0;if(r<-0.05||r>1.2)continue;const q=Math.max(0,r)/1.2;s+=`<g opacity="${q<0.7?1:(1-q)/0.3}">`+ih(k%2?860:220,1130-q*40,pop(t,t0-0.05,0.3),62)+'</g>'}
 const tr=pop(t,E.tr,0.4);if(tr>0&&t<E.good-0.1)s+=pill('🙌 جرّبوا معي!',540,410,tr,GRN,'#fff',480,110,52);
 const g=pop(t,E.good,0.4);if(g>0)s+=at(540,410,g,stroke('ممتاز! 👏',0,0,90,MU));
 s+=aseel('explain',TALK(lt),540,1500,0.5,t);return s}
const WS=[['on',290,520],['octopus',790,520],['hot',290,905],['dog',790,905],['box',290,1290],['pot',790,1290]];
function s4(t){let s=minilogo(t);const h=pop(t,E.see+0.2,0.45);if(h>0)s+=pill('👀 كلمات فيها /ɒ/',540,250,h,MU,OL,560,110,50);
 WS.forEach(([w,x,y],i)=>{const t0=E['w'+i]-0.15;const q=pop(t,t0,0.45);if(q<=0)return;const on=t>=t0&&(i==5?t<E.ch-0.3:t<E['w'+(i+1)]-0.15);
  s+=wcard(w,q,x,y,on?1.02:0.88,on?MU:OL,on?12:8,t)});return s}
const CHW=[['cat',250],['fox',540],['fish',830]];
function s6(t){let s=minilogo(t);const p=pop(t,E.ch,0.45);if(p>0)s+=pill('⚡ تحدّي سريع!',540,270,p*(1+0.04*Math.sin(t*6)),RED,'#fff',480,120,58);
 const q=pop(t,E.ch+2.2,0.45);if(q>0)s+=at(540,450,q,txt('أي وحدة فيها',90,20,54,OL)+`<g transform="translate(-230,0)">${ih(0,0,1,52)}</g>`+txt('؟',-350,22,60,OL));
 CHW.forEach(([w,x],i)=>{const c=pop(t,E['c'+i]-0.05,0.45);if(c<=0)return;const on=t>=E['c'+i]-0.05&&t<E['c'+i]+0.9;
  s+=at(x,760,c*(on?1.08:1),card(270,300,`<g transform="translate(0,-30) scale(0.55)">${PIC[w](t)}</g>`+txt(w[0].toUpperCase()+w.slice(1),0,115,56,OL,LAT),'#fff',on?12:8,on?MU:OL))});
 for(let k=0;k<3;k++){const t0=E.cd+k;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1120,back(r/0.35)*(1.2-0.2*r),`<circle r="120" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-k),0,60,170,'#fff',LAT))}}
 if(t>=E.cd+3){const z=pop(t,E.cd+3,0.4);s+=at(540,1120,z*(1+0.05*Math.sin(t*6)),emo('🤔',0,50,170))}
 const cm=pop(t,E.cm-0.05,0.45);if(cm>0)s+=pill('💬 اكتبولي بالتعليقات',540,1380,cm,BL,'#fff',700,110,50);return s}
function s7(t){let s=minilogo(t);const d=pop(t,E.done,0.45);if(d>0)s+=at(540,330,d,`<g transform="translate(-170,0)">${ih(0,0,1,56)}</g>`+txt('✅ تعلّمناه!',90,22,58,GRN));
 const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 Follow',300,560,f*(1+0.04*Math.sin(t*6)),BL,'#fff',420,130,64,LAT);
 const h=pop(t,E.shr-0.05,0.45);if(h>0)s+=pill('↗️ شاركوا الفيديو',780,560,h,GRN,'#fff',440,130,48);
 s+=aseel('explain',TALK(t-SC[6]),540,1500,0.6,t);return s}
function s8(t){let s='';const lt=t-SC[7];s+=at(540,420,pop(t,SC[7]+0.1,0.6),logo(0,0,240,t));
 const b=pop(t,E.bye+0.1,0.45);if(b>0)s+=at(540,770,b,stroke('Bye! 👋',0,30,110,MU,LAT));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('wave',1.0+lt,540,1500,0.56,t);return s}
const SCN=[sh,s0,s1,s3,s4,s6,s7,s8];
const PUNCH=['V4B','V12'].map(i=>L[i].st-0.1);
function zoomEnv(t){let e=0;PUNCH.forEach(p=>{const d=t-p;if(d<0||d>1.6)return;const v=d<0.3?ease(d/0.3):d<0.9?1:1-ease((d-0.9)/0.7);e=Math.max(e,v)});return e}
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
CH.forEach((c,i)=>{c.end=(i+1<CH.length&&CH[i+1][0][1]-c[c.length-1][2]<0.5)?CH[i+1][0][1]:c[c.length-1][2]+0.3});
function caps(t){const c=CH.find(c=>t>=c[0][1]-0.05&&t<c.end);if(!c)return '';const k=c.filter(w=>t>=w[1]-0.03).length-1;
 const sp=c.map((w,j)=>`<span class="${j===k?'on':''}"${/[A-Za-zɒ]/.test(w[0])?' dir="ltr"':''}>${w[0]}</span>`).join(' ');return c.every(w=>/[A-Za-zɒ]/.test(w[0]))?`<div style="direction:ltr">${sp}</div>`:sp}
function frame(t){FACE=null;let s0=bg(t);let s='';const k=SC.filter(a=>t>=a).length-1;
 if(k>0&&t-SC[k]<0.3){const q=ease((t-SC[k])/0.3);s+=`<g opacity="${1-q}" transform="translate(540,900) scale(${1-0.3*q}) translate(-540,-900)">${SCN[k-1](t)}</g><g opacity="${q}">${SCN[k](t)}</g>`}
 else s+=SCN[k](t);
 let tf='';if(FACE){const e=zoomEnv(t);const lt=t-SC[k];const br=1+0.035*Math.min(lt/4,1);const Z=br*(1+e*(1.55/FACE[2]-1)*0.85);
  const fx=FACE[0],fy=FACE[1];const tx=fx+(540-fx)*e,ty=fy+(760-fy)*e;tf=`translate(${tx},${ty}) scale(${Z}) translate(${-fx},${-fy})`}
 document.getElementById('s').innerHTML=s0+`<g transform="${tf}">${s}</g>`;document.getElementById('cap').innerHTML=caps(t)}

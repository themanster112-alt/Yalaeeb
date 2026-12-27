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
function ih(x,y,p,size=60,fill=GRN){return at(x,y,p,`<rect x="${-size*1.3}" y="${-size*0.8}" width="${size*2.6}" height="${size*1.6}" rx="${size*0.8}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt('/ɪ/',0,size*0.36,size,'#fff',LAT))}
function hl(w,x,y,size,col=OL,on=true){let done=!on;return `<text x="${x}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" direction="ltr">`+[...w].map(c=>{const r=!done&&/[iI]/.test(c);if(r)done=true;return `<tspan fill="${r?RED:col}">${c}</tspan>`}).join('')+'</text>'}
function tile(l,x,y,p,fill,col='#fff',s=150){return at(x,y,p,`<rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" rx="${s*0.22}" fill="${fill}" stroke="${OL}" stroke-width="7"/>`+txt(l,0,s*0.3,s*0.72,col,LAT))}
// ---- drawn pictures (about 300 wide, centered)
function fishPic(t=0){const w=Math.sin(t*5)*8;return `<path d="M95,0 L150,${-45+w} L150,${45+w}Z" fill="#F08A3A" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="115" ry="70" fill="#F7A440" stroke="${OL}" stroke-width="7"/><path d="M-10,-68 Q20,-110 60,-60" fill="#F08A3A" stroke="${OL}" stroke-width="6"/><path d="M20,-50 Q45,0 20,50" fill="none" stroke="#D9762A" stroke-width="6"/><circle cx="-60" cy="-15" r="16" fill="#fff" stroke="${OL}" stroke-width="5"/><circle cx="-56" cy="-15" r="8" fill="${OL}"/><path d="M-110,15 q12,8 22,0" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`}
function insectPic(){let o='';[-1,1].forEach(s=>{[-40,0,40].forEach(y=>{o+=`<path d="M${s*60},${y} L${s*120},${y-20} L${s*140},${y+20}" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`})});
 return o+`<path d="M-20,-95 Q-40,-140 -70,-140 M20,-95 Q40,-140 70,-140" fill="none" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-80" r="38" fill="${OL}"/><ellipse cx="0" cy="20" rx="85" ry="100" fill="${RED}" stroke="${OL}" stroke-width="7"/><line x1="0" y1="-78" x2="0" y2="118" stroke="${OL}" stroke-width="7"/>`+[[-40,-10],[45,-15],[-45,60],[40,65],[-20,100],[25,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="${OL}"/>`).join('')+`<circle cx="-14" cy="-90" r="7" fill="#fff"/><circle cx="14" cy="-90" r="7" fill="#fff"/>`}
function iglooPic(){let o=`<path d="M-150,90 L-150,40 A150,150 0 0 1 150,40 L150,90Z" fill="#EAF4FB" stroke="${OL}" stroke-width="7"/>`;
 [[-150,40,150,40],[-140,-20,140,-20],[-110,-70,110,-70]].forEach(([a,b,c,d])=>o+=`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#A9C7DA" stroke-width="5"/>`);
 [-100,-30,40,110].forEach(x=>o+=`<line x1="${x}" y1="40" x2="${x}" y2="90" stroke="#A9C7DA" stroke-width="5"/>`);[-70,0,70].forEach(x=>o+=`<line x1="${x}" y1="-20" x2="${x}" y2="40" stroke="#A9C7DA" stroke-width="5"/>`);
 return o+`<path d="M-50,90 L-50,30 A50,50 0 0 1 50,30 L50,90Z" fill="#3E5A6E" stroke="${OL}" stroke-width="6"/><path d="M-200,95 L200,95" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>`}
function inkPic(){return `<path d="M-120,95 C-160,80 -150,40 -110,50 C-80,20 -30,40 -40,70 C-10,60 10,90 -20,100Z" fill="#2E4FA8" opacity="0.9"/><circle cx="-150" cy="40" r="10" fill="#2E4FA8"/><circle cx="-70" cy="15" r="7" fill="#2E4FA8"/>`+
 `<rect x="-20" y="-40" width="140" height="140" rx="22" fill="#CFE3F2" stroke="${OL}" stroke-width="7"/><rect x="-10" y="20" width="120" height="70" rx="14" fill="#2E4FA8"/><rect x="15" y="-85" width="70" height="50" rx="8" fill="${OL}"/><ellipse cx="10" cy="0" rx="10" ry="22" fill="#fff" opacity="0.6"/>`+
 `<g transform="translate(-60,-60) rotate(-35)"><rect x="-10" y="-80" width="20" height="120" fill="#8A5A2B" stroke="${OL}" stroke-width="5"/><path d="M-10,40 L10,40 L0,75Z" fill="#C8CDD3" stroke="${OL}" stroke-width="5"/></g>`}
function pigPic(){return `<path d="M-100,-80 L-120,-140 L-60,-110Z M100,-80 L120,-140 L60,-110Z" fill="#F4A7B9" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><circle cx="0" cy="0" r="125" fill="#F8BBCB" stroke="${OL}" stroke-width="8"/><ellipse cx="0" cy="35" rx="60" ry="42" fill="#F4A7B9" stroke="${OL}" stroke-width="7"/><ellipse cx="-20" cy="35" rx="10" ry="15" fill="${OL}"/><ellipse cx="20" cy="35" rx="10" ry="15" fill="${OL}"/><circle cx="-48" cy="-40" r="13" fill="${OL}"/><circle cx="48" cy="-40" r="13" fill="${OL}"/><circle cx="-90" cy="20" r="16" fill="#F48FA8" opacity="0.6"/><circle cx="90" cy="20" r="16" fill="#F48FA8" opacity="0.6"/>`}
function sitPic(){return `<rect x="-90" y="-150" width="30" height="150" rx="8" fill="#B07A45" stroke="${OL}" stroke-width="6"/><rect x="-100" y="-10" width="200" height="34" rx="10" fill="#C98F55" stroke="${OL}" stroke-width="6"/><path d="M-80,24 L-80,130 M80,24 L80,130" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M-80,24 L-80,130 M80,24 L80,130" stroke="#B07A45" stroke-width="6" stroke-linecap="round"/>`+
 `<circle cx="0" cy="-130" r="42" fill="${SKIN}" stroke="${OL}" stroke-width="6"/><path d="M-30,-90 L-30,-15 L60,-15 L60,60" fill="none" stroke="#4F86C6" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-14" cy="-135" r="5" fill="${OL}"/><circle cx="14" cy="-135" r="5" fill="${OL}"/><path d="M-12,-115 q12,10 24,0" fill="none" stroke="${OL}" stroke-width="4"/>`}
function bikePic(){return `<circle cx="-100" cy="50" r="70" fill="none" stroke="${OL}" stroke-width="10"/><circle cx="100" cy="50" r="70" fill="none" stroke="${OL}" stroke-width="10"/><circle cx="-100" cy="50" r="8" fill="${OL}"/><circle cx="100" cy="50" r="8" fill="${OL}"/><path d="M-100,50 L-30,-40 L70,-40 L100,50 M-30,-40 L0,50 L70,-40 M0,50 L-100,50" fill="none" stroke="${RED}" stroke-width="10" stroke-linejoin="round"/><path d="M-50,-60 L-10,-60" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M70,-40 L60,-90 L95,-95" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`}
const PIC={fish:fishPic,insect:insectPic,igloo:iglooPic,ink:inkPic,pig:pigPic,sit:sitPic,bike:bikePic};
function wcard(w,p,x,y,s=1,brd=OL,sw=8,t=0,hi=true){const W0=w[0].toUpperCase()+w.slice(1);return at(x,y,p*s,card(440,360,`<g transform="translate(0,-50) scale(0.82)">${PIC[w](t)}</g>`+hl(W0,0,140,Math.min(88,640/w.length),OL,hi),'#fff',sw,brd))}
// ---- the mouse (action)
function wig(t){let a=0;[E.m0,E.m1,E.m2].forEach(m=>{const d=t-m;if(d>-0.1&&d<0.7)a=Math.max(a,1-Math.abs(d-0.15)/0.6)});if(t>E.nose&&t<E.m0-0.4)a=Math.max(a,0.45);return Math.max(0,a)}
function mouse(t,p){const a=wig(t);const w=Math.sin(t*34)*a*16;let o='';
 o+=`<circle cx="-150" cy="-150" r="95" fill="#B8C0CA" stroke="${OL}" stroke-width="8"/><circle cx="-150" cy="-150" r="58" fill="#F4A7B9"/><circle cx="150" cy="-150" r="95" fill="#B8C0CA" stroke="${OL}" stroke-width="8"/><circle cx="150" cy="-150" r="58" fill="#F4A7B9"/>`;
 o+=`<ellipse cx="0" cy="20" rx="190" ry="170" fill="#C9D0D8" stroke="${OL}" stroke-width="8"/>`;
 o+=`<ellipse cx="-70" cy="-20" rx="24" ry="30" fill="${OL}"/><ellipse cx="70" cy="-20" rx="24" ry="30" fill="${OL}"/><circle cx="-62" cy="-30" r="9" fill="#fff"/><circle cx="78" cy="-30" r="9" fill="#fff"/>`;
 o+=`<path d="M-30,120 q30,${25+a*10} 60,0" fill="#7A1F1F" stroke="${OL}" stroke-width="6"/>`;
 // whiskers
 [-1,1].forEach(s=>[-24,0,24].forEach((dy,i)=>{o+=`<path d="M${s*40},${70+dy*0.3} Q${s*150},${60+dy+w*(i-1)} ${s*250},${50+dy*2.2+w*(1.5-i)}" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`}));
 o+=`<ellipse cx="0" cy="68" rx="30" ry="22" fill="#F48FA8" stroke="${OL}" stroke-width="6"/>`;
 // fingers at the end of the nose
 const fp=pop(t,E.nose-0.1,0.45);if(fp>0)[-1,1].forEach(s=>{const hx=s*100,hy=150;let g=`<path d="M${s*215},320 Q${s*185},230 ${hx},${hy}" fill="none" stroke="${OL}" stroke-width="58" stroke-linecap="round"/><path d="M${s*215},320 Q${s*185},230 ${hx},${hy}" fill="none" stroke="#F7C948" stroke-width="44" stroke-linecap="round"/>`;
  [0,1,2].forEach(k=>{const ex=s*42,ey=58+k*16+w*(k-1)*0.5;g+=`<path d="M${hx},${hy-10+k*8} L${ex},${ey}" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M${hx},${hy-10+k*8} L${ex},${ey}" stroke="${SKIN}" stroke-width="12" stroke-linecap="round"/>`});
  g+=`<circle cx="${hx}" cy="${hy}" r="36" fill="${SKIN}" stroke="${OL}" stroke-width="6"/>`;o+=`<g opacity="${Math.min(1,fp)}" transform="translate(0,${(1-Math.min(1,fp))*120})">${g}</g>`});
 return at(540,700,p,o)}
// ---- scenes
function sh(t){let s=minilogo(t);const p=pop(t,E.hk,0.45);if(p>0&&t<E.q-0.1)s+=pill('❓ شو الصوت؟',540,300,p,RED,'#fff',520,110,56);
 const f=pop(t,E.fish0-0.1,0.5);if(f>0)s+=wcard('fish',f,540,720,1.3,MU,10,t);
 const q=pop(t,E.iname-0.1,0.45);if(q>0){s+=at(540,1150,q,card(300,300,txt('I',0,85,240,OL,LAT),'#fff',9));if(t<E.no-0.05)s+=at(720,1030,q,emo('❓',0,40,110))}
 const n=pop(t,E.no,0.35);if(n>0){const sk=Math.max(0,1-(t-E.no)/0.4)*Math.sin(t*60)*10;s+=at(540+sk,1150,n,`<circle r="150" fill="none" stroke="${RED}" stroke-width="18"/><line x1="-105" y1="-105" x2="105" y2="105" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>`);s+=at(540,300,n,txt('لااا! ❌',0,30,90,RED))}
 return s}
function s0(t){let s='';const p=pop(t,E.logo0,0.6);s+=at(540,450,p,logo(0,0,270,t));s+=aseel('wave',Math.min(0.6+t-SC[1],5.5),540,1500,0.62,t);return s}
function s1(t){let s=minilogo(t);const p=pop(t,SC[2]+0.3,0.45);if(p>0)s+=pill('3️⃣ الحلقة التالتة',540,290,p,MU,OL,520,110,52);
 const lt=t-SC[2];let d='M140,760';for(let i=1;i<5;i++)d+=` Q${140+(i-0.5)*200},${i%2?620:900} ${140+i*200},760`;
 s+=`<path d="${d}" fill="none" stroke="${SG}" stroke-width="14" stroke-dasharray="4 26" stroke-linecap="round" opacity="${Math.min(1,lt*2)}"/>`;
 ['a','e','i','o','u'].forEach((l,i)=>{const q=pop(t,SC[2]+0.6+i*0.3,0.4);if(q<=0)return;const on=i===2&&t>=E.iI-0.1;s+=tile(l,140+i*200,760,q*(on?1.12+0.05*Math.sin(t*6):0.9),i<2?GRN:on?MU:'#fff',i<2||on?'#fff':i===2?OL:'#B9B59B',150);
  if(i<2)s+=at(140+i*200,660,q,emo('✅',0,0,70))});
 const st=pop(t,E.iI-0.1,0.4);if(st>0)s+=at(540,590,st,emo('📍',0,0,90));
 const v=pop(t,E.svs-0.1,0.5);if(v>0)s+=at(540,1080,v,stroke('Short Vowel',0,0,110,MU,LAT)+stroke('Sounds',0,130,110,MU,LAT));return s}
function s2(t){let s=minilogo(t);const a=pop(t,SC[3]+0.3,0.5);if(a>0)s+=at(540,460,a*(1+0.04*Math.sin(t*3)),`<rect x="-260" y="-190" width="520" height="380" rx="60" fill="#fff" stroke="${OL}" stroke-width="10"/>`+txt('I i',0,95,250,RED,LAT));
 const n=pop(t,E.nm-0.05,0.45);if(n>0)s+=at(290,830,n,card(420,230,txt('اسم الحرف',0,-45,46,OL)+txt('I',0,45,90,MU,LAT)+txt('/aɪ/',0,95,44,OL,LAT),'#EEEAD3'));
 const d=pop(t,E.snd-0.05,0.45);if(d>0)s+=at(790,830,d*(1+0.08*Math.exp(-(t-E.snd)*3)),card(420,230,txt('صوت الحرف',0,-45,46,'#fff')+txt('/ɪ/',0,70,100,'#fff',LAT),GRN));
 const g=pop(t,E.fw-0.05,0.45);if(g>0)s+=wcard('fish',g,540,1210,0.95,MU,12,t);return s}
function s3(t){let s=minilogo(t);const lt=t-SC[4];const p=pop(t,E.mv+0.2,0.45);if(p>0)s+=pill('🐭 حركة الفأر',540,280,p,MU,OL,460,110,54);
 const a=pop(t,E.mouse-0.1,0.5);if(a>0)s+=mouse(t,a*0.95);
 [E.m0,E.m1,E.m2].forEach((t0,i)=>{const r=t-t0;if(r<-0.05||r>1.4)return;const q=Math.max(0,r)/1.4;s+=`<g opacity="${q<0.75?1:(1-q)*4}">`+ih(300+i*240,430-q*40,pop(t,t0-0.05,0.3),70)+'</g>'});
 const g=pop(t,E.good,0.4);if(g>0&&t<E.good+1.6)s+=at(540,1080,g,stroke('ممتاز! 👏',0,0,90,MU));
 s+=aseel('explain',TALK(lt),540,1500,0.5,t);return s}
const WS=[['insect',290,520],['igloo',790,520],['ink',290,905],['fish',790,905],['pig',540,1285]];
function s4(t){let s=minilogo(t);const h=pop(t,E.see+0.2,0.45);if(h>0)s+=pill('👀 كلمات فيها /ɪ/',540,250,h,MU,OL,560,110,50);
 WS.forEach(([w,x,y],i)=>{const t0=E['w'+i]-0.15;const q=pop(t,t0,0.45);if(q<=0)return;const on=t>=t0&&(i==4||t<E['w'+(i+1)]-0.15);
  s+=wcard(w,q,x,y,on?1.02:0.92,on?MU:OL,on?12:8,t)});return s}
function s5(t){let s=minilogo(t);const h=pop(t,E.nt+0.1,0.45);if(h>0)s+=pill('🔎 لاحظوا',540,250,h,MU,OL,360,105,52);
 const b=pop(t,E.beg-0.1,0.45);if(b>0){s+=pill('ببداية الكلمة',540,420,b,GRN,'#fff',420,100,48);[['insect',290],['ink',790]].forEach(([w,x])=>s+=wcard(w,b,x,640,0.85,GRN,9,t))}
 const m=pop(t,E.mid-0.1,0.45);if(m>0){s+=pill('بنص الكلمة',540,920,m,BL,'#fff',380,100,48);[['fish',290],['pig',790]].forEach(([w,x])=>s+=wcard(w,m,x,1140,0.85,BL,9,t))}
 return s}
const CHW=[['sit',250],['fish',540],['bike',830]];
function s6(t){let s=minilogo(t);const p=pop(t,E.ch,0.45);if(p>0)s+=pill('⚡ تحدّي سريع!',540,270,p*(1+0.04*Math.sin(t*6)),RED,'#fff',480,120,58);
 const q=pop(t,E.ch+1.6,0.45);if(q>0)s+=at(540,450,q,txt('أي وحدة ما فيها',90,20,54,OL)+`<g transform="translate(-250,0)">${ih(0,0,1,52)}</g>`+txt('؟',-370,22,60,OL));
 CHW.forEach(([w,x],i)=>{const c=pop(t,E['c'+i]-0.05,0.45);if(c<=0)return;const on=t>=E['c'+i]-0.05&&t<E['c'+i]+0.9;
  s+=at(x,760,c*(on?1.08:1),card(270,300,`<g transform="translate(0,-30) scale(0.55)">${PIC[w](t)}</g>`+txt(w[0].toUpperCase()+w.slice(1),0,115,56,OL,LAT),'#fff',on?12:8,on?MU:OL))});
 for(let k=0;k<3;k++){const t0=E.cd+k;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1120,back(r/0.35)*(1.2-0.2*r),`<circle r="120" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-k),0,60,170,'#fff',LAT))}}
 if(t>=E.cd+3){const z=pop(t,E.cd+3,0.4);s+=at(540,1120,z*(1+0.05*Math.sin(t*6)),emo('🤔',0,50,170))}
 const cm=pop(t,E.cm-0.05,0.45);if(cm>0)s+=pill('💬 شاركونا بالتعليقات',540,1380,cm,BL,'#fff',700,110,50);return s}
function s7(t){let s=minilogo(t);const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 Follow',300,420,f*(1+0.04*Math.sin(t*6)),BL,'#fff',420,130,64,LAT);
 const h=pop(t,E.shr-0.05,0.45);if(h>0)s+=pill('↗️ شاركوا الفيديو',780,420,h,GRN,'#fff',440,130,48);
 s+=aseel('explain',TALK(t-SC[8]),540,1500,0.6,t);return s}
function s8(t){let s='';const lt=t-SC[9];s+=at(540,420,pop(t,SC[9]+0.1,0.6),logo(0,0,240,t));
 const b=pop(t,E.bye+0.1,0.45);if(b>0)s+=at(540,770,b,stroke('Bye! 👋',0,30,110,MU,LAT));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('wave',1.0+lt,540,1500,0.56,t);return s}
const SCN=[sh,s0,s1,s2,s3,s4,s5,s6,s7,s8];
const PUNCH=['V05','V13'].map(i=>L[i].st-0.1);
function zoomEnv(t){let e=0;PUNCH.forEach(p=>{const d=t-p;if(d<0||d>1.6)return;const v=d<0.3?ease(d/0.3):d<0.9?1:1-ease((d-0.9)/0.7);e=Math.max(e,v)});return e}
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0].replace(/^Ih!?$/,'/ɪ/'),ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
CH.forEach((c,i)=>{c.end=(i+1<CH.length&&CH[i+1][0][1]-c[c.length-1][2]<0.5)?CH[i+1][0][1]:c[c.length-1][2]+0.3});
function caps(t){const c=CH.find(c=>t>=c[0][1]-0.05&&t<c.end);if(!c)return '';const k=c.filter(w=>t>=w[1]-0.03).length-1;
 const sp=c.map((w,j)=>`<span class="${j===k?'on':''}"${/[A-Za-zɪ]/.test(w[0])?' dir="ltr"':''}>${w[0]}</span>`).join(' ');return c.every(w=>/[A-Za-zɪ]/.test(w[0]))?`<div style="direction:ltr">${sp}</div>`:sp}
function frame(t){FACE=null;let s0=bg(t);let s='';const k=SC.filter(a=>t>=a).length-1;
 if(k>0&&t-SC[k]<0.3){const q=ease((t-SC[k])/0.3);s+=`<g opacity="${1-q}" transform="translate(540,900) scale(${1-0.3*q}) translate(-540,-900)">${SCN[k-1](t)}</g><g opacity="${q}">${SCN[k](t)}</g>`}
 else s+=SCN[k](t);
 let tf='';if(FACE){const e=zoomEnv(t);const lt=t-SC[k];const br=1+0.035*Math.min(lt/4,1);const Z=br*(1+e*(1.55/FACE[2]-1)*0.85);
  const fx=FACE[0],fy=FACE[1];const tx=fx+(540-fx)*e,ty=fy+(760-fy)*e;tf=`translate(${tx},${ty}) scale(${Z}) translate(${-fx},${-fy})`}
 document.getElementById('s').innerHTML=s0+`<g transform="${tf}">${s}</g>`;document.getElementById('cap').innerHTML=caps(t)}

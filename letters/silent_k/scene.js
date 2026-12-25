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
// ---- drawings (~360 wide, centered)
function knifePic(){return `<g transform="rotate(-30)"><path d="M-170,-6 L60,-30 L60,22 L-150,22 Q-178,10 -170,-6Z" fill="#D8DDE3" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-150,10 L50,8" stroke="#fff" stroke-width="6" opacity="0.8"/><rect x="56" y="-36" width="150" height="64" rx="24" fill="#8A5A2B" stroke="${OL}" stroke-width="8"/><circle cx="105" cy="-4" r="8" fill="#E9D6B4"/><circle cx="160" cy="-4" r="8" fill="#E9D6B4"/></g>`}
function kneePic(){return `<path d="M-150,-120 L10,-20 L-60,150" fill="none" stroke="${OL}" stroke-width="96" stroke-linecap="round" stroke-linejoin="round"/><path d="M-150,-120 L10,-20 L-60,150" fill="none" stroke="#E9B98F" stroke-width="80" stroke-linecap="round" stroke-linejoin="round"/><path d="M-200,-150 L-40,-55" stroke="#3B6EA8" stroke-width="100" stroke-linecap="round"/><path d="M-200,-150 L-40,-55" stroke="#4F86C6" stroke-width="84" stroke-linecap="round"/><circle cx="10" cy="-20" r="52" fill="none" stroke="${RED}" stroke-width="9" stroke-dasharray="14 10"/><path d="M-60,150 L60,150" stroke="${OL}" stroke-width="40" stroke-linecap="round"/><path d="M-60,150 L56,150" stroke="#fff" stroke-width="26" stroke-linecap="round"/>`}
function knowPic(){return `<g>${[0,1,2,3,4,5,6].map(i=>{const a=-Math.PI+i*Math.PI/6;return `<line x1="${Math.cos(a)*120}" y1="${-30+Math.sin(a)*120}" x2="${Math.cos(a)*165}" y2="${-30+Math.sin(a)*165}" stroke="${MU}" stroke-width="12" stroke-linecap="round"/>`}).join('')}<path d="M0,-130 C70,-130 100,-80 100,-35 C100,10 60,30 50,70 L-50,70 C-60,30 -100,10 -100,-35 C-100,-80 -70,-130 0,-130Z" fill="#FFE27A" stroke="${OL}" stroke-width="8"/><path d="M-30,40 L-10,-10 L10,40 M-10,-10 L10,-10" fill="none" stroke="${MU}" stroke-width="6"/><rect x="-52" y="70" width="104" height="30" rx="8" fill="#9AA3AD" stroke="${OL}" stroke-width="6"/><rect x="-44" y="100" width="88" height="28" rx="8" fill="#9AA3AD" stroke="${OL}" stroke-width="6"/><path d="M-20,128 L20,128 L10,150 L-10,150Z" fill="${OL}"/><ellipse cx="-45" cy="-70" rx="16" ry="30" fill="#fff" opacity="0.6"/></g>`}
function knockPic(t=0){const k=Math.abs(Math.sin(t*9));return `<rect x="-120" y="-170" width="220" height="330" rx="12" fill="#A86B3C" stroke="${OL}" stroke-width="8"/><rect x="-95" y="-140" width="170" height="120" rx="8" fill="none" stroke="#7E4E28" stroke-width="7"/><rect x="-95" y="0" width="170" height="130" rx="8" fill="none" stroke="#7E4E28" stroke-width="7"/><circle cx="70" cy="10" r="12" fill="${MU}" stroke="${OL}" stroke-width="4"/>`+
 `<g transform="translate(${150-k*12},-40)"><rect x="-38" y="-46" width="84" height="92" rx="30" fill="#E9B98F" stroke="${OL}" stroke-width="7"/><path d="M-30,-20 h50 M-30,5 h50 M-30,28 h46" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><rect x="40" y="-30" width="60" height="62" fill="#4F86C6" stroke="${OL}" stroke-width="6"/></g>`+
 `<path d="M110,-120 q20,-14 0,-30 M128,-132 q30,-20 0,-50" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round" opacity="${0.3+0.7*k}"/>`}
function knitPic(){return `<line x1="-150" y1="-140" x2="60" y2="110" stroke="#8A5A2B" stroke-width="16" stroke-linecap="round"/><circle cx="-150" cy="-140" r="16" fill="${MU}" stroke="${OL}" stroke-width="5"/><line x1="150" y1="-140" x2="-60" y2="110" stroke="#8A5A2B" stroke-width="16" stroke-linecap="round"/><circle cx="150" cy="-140" r="16" fill="${MU}" stroke="${OL}" stroke-width="5"/>`+
 `<circle cx="0" cy="40" r="110" fill="${PK}" stroke="${OL}" stroke-width="8"/>`+[-70,-35,0,35,70].map(x=>`<path d="M${x},-60 Q${x+60},40 ${x},140" fill="none" stroke="#D86C6C" stroke-width="7"/>`).join('')+`<path d="M90,110 Q160,150 140,190" fill="none" stroke="${PK}" stroke-width="10" stroke-linecap="round"/>`}
function knightPic(){return `<path d="M0,-170 C30,-200 80,-200 90,-160 C60,-175 30,-165 10,-140Z" fill="${RED}" stroke="${OL}" stroke-width="6"/><path d="M-110,140 L-110,-40 C-110,-120 -60,-150 0,-150 C60,-150 110,-120 110,-40 L110,140Z" fill="#B9C2CC" stroke="${OL}" stroke-width="8"/><rect x="-80" y="-40" width="160" height="26" rx="8" fill="${OL}"/><path d="M0,-14 L0,120" stroke="#8F9AA6" stroke-width="10"/>`+[-50,-25,25,50].map(x=>`<circle cx="${x}" cy="40" r="7" fill="${OL}"/>`).join('')+`<path d="M-110,140 L110,140" stroke="${OL}" stroke-width="10"/><ellipse cx="-55" cy="-100" rx="16" ry="34" fill="#fff" opacity="0.5"/>`}
function knotPic(){return `<path d="M-170,40 C-90,40 -60,-110 10,-110 C90,-110 90,20 20,40 C-50,60 -40,140 40,140 C110,140 120,40 170,40" fill="none" stroke="${OL}" stroke-width="56" stroke-linecap="round"/><path d="M-170,40 C-90,40 -60,-110 10,-110 C90,-110 90,20 20,40 C-50,60 -40,140 40,140 C110,140 120,40 170,40" fill="none" stroke="#D9A85B" stroke-width="40" stroke-linecap="round"/><path d="M-170,40 C-90,40 -60,-110 10,-110 C90,-110 90,20 20,40 C-50,60 -40,140 40,140 C110,140 120,40 170,40" fill="none" stroke="#B9863F" stroke-width="6" stroke-dasharray="12 16"/>`}
const WD=[['Knife',knifePic],['Knee',kneePic],['Know',knowPic],['Knock',knockPic],['Knit',knitPic],['Knight',knightPic]];
function wcard(k,x,y,s,on,t,big=true){const [w,f]=WD[k];return at(x,y,s,card(440,380,`<g transform="translate(0,-55) scale(0.78)">${f(t)}</g>`+kword(w,0,140,86,on),'#fff',big?10:8,big?MU:OL))}
// ---- scenes
function sh(t){let s=minilogo(t);const p=pop(t,0.6,0.5);
 if(p>0)s+=at(540,560,p,card(560,470,`<g transform="translate(0,-50) scale(0.95)">${knifePic()}</g>`+kword('Knife',0,165,110,t>=E.ok?ease((t-E.ok-0.4)/0.4):0,t>=E.k-0.05?GRN:OL),'#fff',10,t>=E.k-0.05?GRN:OL));
 const q=pop(t,E.q-0.05,0.4);if(q>0&&t<E.k-0.1)s+=at(540,1000+Math.sin(t*4)*8,q,emo('❓',0,50,170));
 if(t>=E.k-0.05){const g=pop(t,E.k-0.05,0.4);s+=at(300,380,g,`<circle r="70" fill="${GRN}" stroke="${OL}" stroke-width="6"/>`+txt('K',0,30,90,'#fff',LAT));
  const ok=pop(t,E.ok,0.45);if(ok>0&&t<E.why-0.2){s+=pill('✅ جوابكم صح!',540,1000,ok,GRN,'#fff',520,120,56);['👏','🎉','👏'].forEach((e,i)=>{s+=at(260+i*280,1180+Math.abs(Math.sin(t*8+i))*-20,pop(t,E.ok+0.2+i*0.12,0.4),emo(e,0,40,110))})}}
 const w=pop(t,E.why-0.05,0.45);if(w>0)s+=pill('🤔 ليش ما بنلفظه؟',540,1000,w,MU,OL,580,120,54);
 const m=pop(t,E.more-0.05,0.45);if(m>0)s+=pill('🔎 وكلمات تانية؟',540,1180,m,OL,'#fff',520,110,50);return s}
function s0(t){let s='';s+=at(540,400,pop(t,SC[1]+0.1,0.6),logo(0,0,230,t));
 const p=pop(t,E.ser,0.45);if(p>0)s+=pill('🤫 Silent K',540,780,p*(1+0.03*Math.sin(t*5)),OL,'#fff',480,130,66,LAT);
 s+=aseel('wave',Math.min(0.6+t-SC[1],5.5),540,1500,0.58,t);return s}
function s1(t){let s=minilogo(t);const h=pop(t,SC[2]+0.25,0.45);if(h>0)s+=pill('🤫 Silent K',540,280,h,OL,'#fff',460,120,62,LAT);
 const sil=ease((t-E.rs)/0.4);
 const k=pop(t,E.rk-0.05,0.4);if(k>0){s+=tile('K',400,600,k*(1-0.12*sil),sil>0?'#EEEAD3':'#fff',sil>0?GR:OL,220);if(sil>0)s+=at(400,440,pop(t,E.rs,0.4),emo('🤫',0,40,120))}
 const n=pop(t,E.rn-0.05,0.4);if(n>0)s+=tile('N',680,600,n*(1+(t>E.r3-0.05&&t<E.r3+1.2?0.08*Math.sin(t*10):0)),'#fff',GRN,220);
 const a=pop(t,E.rw-0.05,0.4);if(a>0)s+=pill('✍️ بنكتبه ✅',540,880,a,GRN,'#fff',460,110,50);
 const b=pop(t,E.rp-0.05,0.4);if(b>0)s+=pill('🗣️ ما بنلفظه ❌',540,1030,b,RED,'#fff',500,110,50);
 const r=pop(t,E.r3-0.05,0.45);if(r>0)s+=at(680,780,r,`<path d="M0,-30 L-36,20 L36,20Z" fill="${GRN}" stroke="${OL}" stroke-width="5" transform="translate(0,-40)"/>`+txt('من هون نبلّش',0,40,44,OL));
 return s}
function s2(t){let s=minilogo(t);const h=pop(t,E.ex,0.45);if(h>0)s+=pill('👇 أمثلة',540,270,h,MU,OL,360,105,52);
 const cur=E.x.filter(x=>t>=x-0.1).length-1;
 if(cur>=0){const p=pop(t,E.x[cur]-0.1,0.45);s+=wcard(cur,540,610,p*1.15,ease((t-E.x[cur]-0.9)/0.4),t)}
 for(let k=0;k<cur;k++){const q=pop(t,E.x[k+1]-0.1,0.4);const x=200+(k%3)*340,y=1030+Math.floor(k/3)*170;s+=at(x,y,q,`<rect x="-150" y="-62" width="300" height="124" rx="40" fill="#fff" stroke="${OL}" stroke-width="6"/>`+kword(WD[k][0],0,22,62,1))}
 return s}
function s3(t){let s=minilogo(t);const h=pop(t,E.s1,0.45);if(h>0)s+=pill('👀 لاحظوا',540,250,h,MU,OL,380,105,52);
 WD.forEach((w,k)=>{const q=pop(t,E.s1+0.2+k*0.08,0.4);if(q<=0)return;const on=ease((t-E.s1k-k*0.35)/0.3);const x=290+(k%2)*500,y=520+Math.floor(k/2)*330;
  const flash=t>=E.s1k+k*0.35-0.2&&t<E.s1k+k*0.35+0.3;s+=at(x,y,q*0.72*(flash?1.08:1),card(440,380,`<g transform="translate(0,-55) scale(0.78)">${w[1](t)}</g>`+kword(w[0],0,140,86,on),'#fff',flash?12:8,flash?RED:OL))});return s}
function s4(t){let s=minilogo(t);const p=pop(t,E.c1,0.45);if(p>0)s+=pill('⚡ اختبار سريع!',540,270,p*(1+0.04*Math.sin(t*6)),RED,'#fff',500,120,58);
 const k=pop(t,E.cq-0.1,0.5);if(k>0)s+=at(540,640,k,card(620,470,`<g transform="translate(0,-55) scale(0.9)">${knotPic()}</g>`+txt('Knot',0,170,120,OL,LAT),'#fff',10));
 const q=pop(t,E.cq+0.3,0.45);if(q>0)s+=at(540,1000,q,txt('كيف بنلفظها؟ 🤔',0,20,64,OL));
 for(let i=0;i<3;i++){const t0=E.cd+i;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1220,back(r/0.35)*(1.2-0.2*r),`<circle r="115" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-i),0,58,160,'#fff',LAT))}}
 const cm=pop(t,E.cm-0.05,0.45);if(cm>0)s+=pill('💬 اكتبولي بالتعليقات',540,1420,cm,BL,'#fff',680,110,50);
 if(t>=E.cd+3)s+=at(540,1220,pop(t,E.cd+3,0.4)*(1+0.05*Math.sin(t*6)),emo('🤔',0,50,160));return s}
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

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
function scard(html,x,y,p,w=980,size=46,bc=OL){return p<=0?'':at(x,y,p,card(w,130,sent(html,0,size*0.36,size),'#fff',8,bc))}
function head(html,p,bc,n,t0,t){let o='';if(p<=0||p<1){const q=pop(t,t0,0.4)*(p>0?1-ease(p):1);if(q>0)o+=at(540,330,q,`<circle r="85" fill="${bc}" stroke="${OL}" stroke-width="7"/>`+txt(String(n),0,40,110,'#fff',LAT))}return o+(p<=0?'':at(540,330,p,card(860,170,sent(html,0,28,78),'#fff',10,bc)))}
function xmark(x,y,p){return p<=0?'':at(x,y,p,`<circle r="70" fill="${RED}" stroke="${OL}" stroke-width="7"/>`+txt('✗',0,34,96,'#fff',LAT))}
// ---- scenes
function sh(t){let s=minilogo(t);const p=pop(t,E.wr-0.1,0.45);
 if(p>0)s+=at(540,620,p,card(960,170,sent(`I'm finished my homework.`,0,20,52,RED),'#fff',9,RED));
 const x=pop(t,L.P1.st+L.P1.d-0.1,0.4);if(x>0){s+=xmark(540,840,x);s+=`<line x1="110" y1="620" x2="${110+860*ease((t-L.P1.st-L.P1.d+0.1)/0.3)}" y2="620" stroke="${RED}" stroke-width="9" opacity="0.8"/>`}
 const w=pop(t,E.why,0.45);if(w>0){s+=at(540,1100+Math.sin(t*4)*8,w,emo('🤔',0,50,170));s+=pill('ليش؟',540,1300,pop(t,E.why+0.3,0.4),MU,OL,260,100,54)}
 return s}
function s0(t){let s='';const lo=t<E.i0-0.3?1:1-ease((t-E.i0+0.3)/0.4);if(lo>0)s+=`<g opacity="${lo}">`+at(540,400,pop(t,SC[1]+0.1,0.6),logo(0,0,230,t))+(pop(t,E.ser,0.45)>0?pill('🔀 لا تلخبط بينهم!',540,780,pop(t,E.ser,0.45),OL,'#fff',600,130,58):'')+'</g>';
 [[E.ia,'I finished',GRN],[E.ib,"I'm finished",BL],[E.ic,"I'd like to finish",MU]].forEach(([tt,l,c],i)=>{const q=pop(t,tt-0.05,0.45);if(q>0)s+=at(540,260+i*190,q,`<rect x="-330" y="-70" width="660" height="140" rx="70" fill="#fff" stroke="${c}" stroke-width="9"/>`+sent(l,0,22,62))});
 s+=aseel('wave',Math.min(0.6+t-SC[1],5.5),540,1500,0.58,t);return s}
function s1(t){let s=minilogo(t);const g=t>=E.a3e-0.1;
 s+=head(`I finish${g?G('ed',MU):'ed'}`,pop(t,E.a1-0.1,0.45),GRN,1,SC[2]+0.2,t);
 const m=pop(t,E.a1m-0.05,0.4);if(m>0)s+=pill('⏰ خلّصت بالماضي',540,510,m,GRN,'#fff',480,105,50);
 const e=pop(t,E.a1m+0.3,0.45);if(e>0)s+=at(540,740,e,emo('📓',-70,60,170)+emo('✅',90,20,100));
 s+=scard(`I ${G('finished',GRN)} my homework yesterday.`,540,1000,pop(t,E.a2-0.05,0.45),980,44,GRN);
 const d=pop(t,E.a3e-0.05,0.45);if(d>0)s+=at(540,1180,d*(1+0.05*Math.sin(t*7)),`<circle r="80" fill="${MU}" stroke="${OL}" stroke-width="7"/>`+txt('-ed',0,26,68,'#fff',LAT));
 return s}
function s2(t){let s=minilogo(t);s+=head(`I'm finished`,pop(t,E.b1-0.1,0.45),BL,2,SC[3]+0.2,t);
 const m=pop(t,E.b1m-0.05,0.4);if(m>0)s+=pill('✅ خلصت، جاهز',540,510,m,BL,'#fff',460,105,50);
 const h=pop(t,E.b1s-0.05,0.4);if(h>0)s+=pill('🕐 حالتي هلّق',540,640,h,OL,'#fff',380,95,46);
 const e=pop(t,E.b1m+0.3,0.45);if(e>0&&t<E.b2-0.1)s+=at(540,880,e,emo('😌',0,60,190));
 if(t>=E.b2-0.1&&t<E.b3-0.1)s+=scard(`${G("I'm finished.",BL)} Can I go?`,540,880,pop(t,E.b2-0.05,0.45),760,50,BL);
 if(t>=E.b3-0.1){s+=scard(`I'm finished ${t>=E.b3w-0.1?G('with',MU):'with'} my homework.`,540,880,pop(t,E.b3-0.05,0.45),980,46,BL);
  const w=pop(t,E.b3w-0.05,0.45);if(w>0)s+=pill('➕ with',540,1060,w,MU,OL,280,95,48,LAT)}
 return s}
function s3(t){let s=minilogo(t);const g=t>=E.c3t-0.1;s+=head(`I'd like ${g?G('to',MU):'to'} finish`,pop(t,E.c1-0.1,0.45),MU,3,SC[4]+0.2,t);
 const m=pop(t,E.c1m-0.05,0.4);if(m>0)s+=pill('🙏 بحب أخلّص (بأدب)',540,510,m,MU,OL,520,105,48);
 const e=pop(t,E.c1m+0.3,0.45);if(e>0)s+=at(540,740,e,emo('☕',0,60,170));
 s+=scard(`I'd like ${G('to',MU)} finish my coffee first.`,540,1000,pop(t,E.c2-0.05,0.45),980,46,MU);
 const d=pop(t,E.c3t-0.05,0.45);if(d>0)s+=at(540,1180,d*(1+0.04*Math.sin(t*7)),card(620,120,sent(`I'd like + ${G('to',MU)} + verb`,0,18,50),'#fff',8,MU));
 return s}
function s4(t){let s=minilogo(t);const h=pop(t,SC[5]+0.2,0.45);if(h>0)s+=pill('📌 باختصار',540,270,h,OL,'#fff',360,105,52);
 [[E.t2,'⏰ بالماضي','I finished',GRN],[E.t3,'✅ حالتي هلّق',"I'm finished",BL],[E.t4,'🙏 بدّي بأدب',"I'd like to finish",MU]].forEach(([tt,a,b,c],i)=>{const q=pop(t,tt-0.1,0.45);if(q<=0)return;
  s+=at(540,480+i*220,q,`<rect x="-470" y="-85" width="940" height="170" rx="40" fill="#fff" stroke="${c}" stroke-width="9"/>`+txt(a,260,18,50,c)+sent(b,-180,20,56))});
 return s}
function s5(t){let s=minilogo(t);const p=pop(t,E.c4,0.45);if(p>0)s+=pill('⚡ تحدّي! أي جملة صح؟',540,250,p*(1+0.03*Math.sin(t*6)),RED,'#fff',620,115,52);
 const Q=[[E.q1,"I'm finished my lunch","I finished my lunch"],[E.q2,"I'd like to finish","I'd like finish"]];
 Q.forEach(([tt,a,b],i)=>{const q=pop(t,tt-0.1,0.45);if(q<=0)return;const on=t>=tt-0.1&&t<(i?E.cd:E.q2-0.1);const y=520+i*330;
  s+=at(540,y,q*(on?1.03:1),`<rect x="-480" y="-140" width="960" height="280" rx="40" fill="#fff" stroke="${on?MU:OL}" stroke-width="${on?11:8}"/>`+`<circle cx="-410" cy="0" r="46" fill="${on?MU:OL}"/>`+txt(String(i+1),-410,20,56,'#fff',LAT)+sent('A) '+a,40,-40,48)+sent('B) '+b,40,75,48))});
 for(let i=0;i<3;i++){const t0=E.cd+i;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1150,back(r/0.35)*(1.1-0.2*r),`<circle r="100" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-i),0,50,140,'#fff',LAT))}}
 if(t>=E.cd+3)s+=at(540,1150,pop(t,E.cd+3,0.4)*(1+0.05*Math.sin(t*6)),emo('🤔',0,45,140));
 const cm=pop(t,E.cm-0.05,0.45);if(cm>0)s+=pill('💬 1 شو؟ 2 شو؟',540,1330,cm,BL,'#fff',560,110,50);return s}
function s6(t){let s=minilogo(t);const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 Follow',300,420,f*(1+0.04*Math.sin(t*6)),BL,'#fff',420,130,64,LAT);
 const h=pop(t,E.shr-0.05,0.45);if(h>0)s+=pill('↗️ شاركوا الفيديو',780,420,h,GRN,'#fff',440,130,48);
 s+=aseel('explain',TALK(t-SC[7]),540,1500,0.6,t);return s}
function s7(t){let s='';const lt=t-SC[8];s+=at(540,420,pop(t,SC[8]+0.1,0.6),logo(0,0,240,t));
 const b=pop(t,E.bye+0.1,0.45);if(b>0)s+=at(540,770,b,stroke('Bye! 👋',0,30,110,MU,LAT));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('wave',1.0+lt,540,1500,0.56,t);return s}
const SCN=[sh,s0,s1,s2,s3,s4,s5,s6,s7];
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

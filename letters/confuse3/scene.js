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
function sh(t){let s=minilogo(t);const p=pop(t,0.4,0.45);
 if(p>0)s+=at(540,640,p,card(980,170,sent(`The dog is wagging ${G("it's",RED)} tail.`,0,20,54),'#fff',9,RED));
 const x=pop(t,L.P1.st+L.P1.d-0.6,0.4);if(x>0){const m=MW("it's",54),pre=MW('The dog is wagging ',54),all=MW("The dog is wagging it's tail.",54);const x0=540-all/2+pre,cx=x0+m/2;
  s+=xmark(cx,480,x);s+=`<line x1="${x0-8}" y1="641" x2="${x0-8+(m+16)*ease((t-L.P1.st-L.P1.d+0.6)/0.3)}" y2="641" stroke="${RED}" stroke-width="9" stroke-linecap="round"/>`}
 const w=pop(t,E.why,0.45);if(w>0){s+=at(540,1050+Math.sin(t*4)*8,w,emo('🤔',0,50,170));s+=pill('ليش؟',540,1250,pop(t,E.why+0.3,0.4),MU,OL,260,100,54)}
 return s}
function s0(t){let s='';const lo=t<E.i0-0.3?1:1-ease((t-E.i0+0.3)/0.4);if(lo>0)s+=`<g opacity="${lo}">`+at(540,400,pop(t,SC[1]+0.1,0.6),logo(0,0,230,t))+(pop(t,E.ser,0.45)>0?pill('🔀 لا تلخبط بينهم!',540,780,pop(t,E.ser,0.45),OL,'#fff',600,130,58):'')+'</g>';
 const a=pop(t,E.ia-0.05,0.45),b=pop(t,E.ib-0.05,0.45);
 if(a>0)s+=at(290,330,a,card(380,200,word(1,0,40,120),'#fff',9,GRN));if(b>0)s+=at(790,330,b,card(380,200,word(0,0,40,120),'#fff',9,BL));
 if(a>0&&b>0)s+=at(540,330,b,txt('🆚',0,25,70,OL));
 const sm=pop(t,E.same-0.05,0.4);if(sm>0)s+=pill('👂 نفس اللفظ',540,560,sm,MU,OL,380,100,48);
 const df=pop(t,E.diff-0.05,0.4);if(df>0)s+=pill('✍️ كتابة مختلفة',540,690,df,OL,'#fff',420,100,48);
 s+=aseel('wave',Math.min(0.6+t-SC[1],5.5),540,1500,0.58,t);return s}
function s1(t){let s=minilogo(t);const ring=t>=E.apo-0.1?(t-E.apo+0.1)/0.5:0;s+=head(word(1,0,50,140,OL,ring,t),pop(t,E.a1-0.1,0.45),GRN,1,SC[2]+0.2,t);
 const ap=pop(t,E.apo-0.05,0.4);if(ap>0)s+=pill('apostrophe',540,500,ap,RED,'#fff',380,95,48,LAT);
 const is=pop(t,E.ais-0.1,0.45);if(is>0&&t<E.a3h-0.1)s+=scard(`${G("it's",GRN)} = it is`,540,640,is,520,60,GRN);
 if(t>=E.a2-0.1&&t<E.a3-0.1){s+=at(540,820,pop(t,E.a2-0.05,0.45),emo('☔',0,50,150));s+=scard(`${G("It's",GRN)} raining.`,540,1000,pop(t,E.a2-0.05,0.45),620,54,GRN);s+=scard(`It is raining.`,540,1150,pop(t,E.a2b,0.45),620,54,OL)}
 if(t>=E.a3-0.1){const h=pop(t,E.a3h-0.1,0.45);if(h>0)s+=scard(`${G("it's",GRN)} = it has`,540,640,h,520,60,MU);s+=scard(`${G("It's",GRN)} been a long day.`,540,860,pop(t,E.a3s-0.05,0.45),820,52,MU)}
 return s}
function s2(t){let s=minilogo(t);s+=head(word(0,0,50,140),pop(t,E.b1-0.1,0.45),BL,2,SC[3]+0.2,t);
 const na=pop(t,E.b1a-0.05,0.4);if(na>0)s+=pill('🚫 apostrophe',540,500,na,OL,'#fff',420,95,46,LAT);
 const m=pop(t,E.b1m-0.05,0.4);if(m>0&&t<E.b2-0.1)s+=pill('إله / إلها 🐾',540,640,m,BL,'#fff',380,100,50);
 if(t>=E.b2-0.1&&t<E.b3-0.1){s+=at(540,820,pop(t,E.b2-0.05,0.45),dogPic(t));s+=scard(`The dog is wagging ${G('its',BL)} tail.`,540,1060,pop(t,E.b2-0.05,0.45),980,46,BL);s+=pill('الكلب بيهزّ ذيله',540,1220,pop(t,E.b2m,0.45),MU,OL,440,95,46)}
 if(t>=E.b3-0.1){s+=at(540,820,pop(t,E.b3-0.05,0.45),catPic(t));s+=scard(`The cat is eating ${G('its',BL)} food.`,540,1060,pop(t,E.b3-0.05,0.45),940,48,BL);s+=pill('القطة بتاكل أكلها',540,1220,pop(t,E.b3m,0.45),MU,OL,440,95,46)}
 return s}
function s3(t){let s=minilogo(t);const h=pop(t,E.t1,0.45);if(h>0)s+=pill('💡 الحيلة',540,270,h,MU,OL,320,105,52);
 if(t<E.t2-0.1){const a=pop(t,E.tis-0.1,0.45);if(a>0)s+=scard('it is ؟',540,450,a,400,64,OL);
  const k=pop(t,E.tok-0.1,0.45);if(k>0)s+=at(540,650,k,card(760,150,txt('✅ زبطت',190,18,50,GRN)+word(1,-150,30,90,OL,1,t),'#fff',9,GRN));
  const n=pop(t,E.tno-0.1,0.45);if(n>0)s+=at(540,850,n,card(760,150,txt('❌ ما زبطت',180,18,50,RED)+word(0,-150,30,90),'#fff',9,BL));return s}
 const p=pop(t,E.t2-0.05,0.45);s+=scard(`The dog is wagging ${G('it is',RED)} tail?`,540,560,p,1000,44,RED);
 const x=pop(t,E.t2x-0.1,0.4);if(x>0)s+=xmark(540,720,x);
 const ok=pop(t,E.t2s-0.1,0.45);if(ok>0){s+=scard(`The dog is wagging ${G('its',BL)} tail.`,540,920,ok,980,46,BL);s+=okmark(540,1090,ok)}
 return s}
function s4(t){let s=minilogo(t);const p=pop(t,E.c1,0.45);if(p>0)s+=pill('⚡ تحدّي!',540,250,p*(1+0.04*Math.sin(t*6)),RED,'#fff',380,115,56);
 const o=pop(t,E.c1+1.2,0.45);if(o>0){s+=at(300,420,o,card(300,120,word(1,0,30,80),'#fff',8,GRN));s+=at(780,420,pop(t,E.c1+1.6,0.45),card(300,120,word(0,0,30,80),'#fff',8,BL))}
 const Q=[[E.q1,`<tspan fill="${MU}">_____</tspan> cold today.`],[E.q2,`The cat drank <tspan fill="${MU}">_____</tspan> milk.`]];
 Q.forEach(([tt,a],i)=>{const q=pop(t,tt-0.1,0.45);if(q<=0)return;const on=t>=tt-0.1&&t<(i?E.cd:E.q2-0.1);const y=640+i*210;
  s+=at(540,y,q*(on?1.03:1),card(940,160,sent(a,40,18,54),'#fff',on?11:8,on?MU:OL)+`<circle cx="-400" cy="0" r="46" fill="${on?MU:OL}" stroke="${OL}" stroke-width="5"/>`+txt(String(i+1),-400,20,56,'#fff',LAT))});
 for(let i=0;i<3;i++){const t0=E.cd+i;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1110,back(r/0.35)*(1.1-0.2*r),`<circle r="100" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-i),0,50,140,'#fff',LAT))}}
 if(t>=E.cd+3)s+=at(540,1110,pop(t,E.cd+3,0.4)*(1+0.05*Math.sin(t*6)),emo('🤔',0,45,140));
 const cm=pop(t,E.cm-0.05,0.45);if(cm>0)s+=pill('💬 1 شو؟ 2 شو؟',540,1310,cm,BL,'#fff',560,110,50);return s}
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

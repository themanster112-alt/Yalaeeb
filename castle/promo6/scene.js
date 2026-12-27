const W=1080,H=1920;
const ease=x=>{x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)};
const back=(x,s=1.9)=>{x=Math.min(Math.max(x,0),1)-1;return x*x*((s+1)*x+s)+1};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const mix=(a,b,k)=>a+(b-a)*k;
const E=TL.E,L=TL.L,IDS=TL.IDS,SEG=TL.SEG,FPS=TL.FPS;
const NV='#0E1A33',NV2='#1C2C52',GD='#E8B84A',GD2='#F6D77F',RED='#E05A4F',GRN='#4FB06D',INK='#13203D';
const LAT="'DejaVu Sans',sans-serif",AR="'Noto Kufi Arabic','Noto Color Emoji',sans-serif",EM="'Noto Color Emoji'";
const FR='file:///home/user/castle/promo6/fr/';
function pop(t,t0,d=0.4){return t<t0?0:back((t-t0)/d)}
function at(x,y,s,inner,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${inner}</g>`}
function txt(s,x,y,size,fill,font=AR,extra=''){return `<text x="${x}" y="${y}" font-family="${font}" font-weight="800" font-size="${size}" text-anchor="middle" direction="${font===LAT?'ltr':'rtl'}" fill="${fill}" ${extra}>${s}</text>`}
function stroke(s,x,y,size,fill,font=AR,sc=INK){return txt(s,x,y,size,fill,font,`stroke="${sc}" stroke-width="${size*0.14}" paint-order="stroke" stroke-linejoin="round"`)}
function emo(e,x,y,size){return `<text x="${x}" y="${y}" font-family="${EM}" font-size="${size}" text-anchor="middle">${e}</text>`}
function chip(label,x,y,p,fill,col='#fff',w=460,h=100,size=46){return p<=0?'':at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${INK}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col))}
const mouth=(sp,t)=>{const a=TL.mouth[sp];const f=t*FPS;const i=Math.floor(f);return i<0||i>=a.length-1?0:mix(a[i],a[i+1],f-i)};
function lineAt(t){let c=null;for(const i of IDS){if(t>=L[i].st-0.05&&t<L[i].st+L[i].d+0.1)c=i}return c}
// ---------------- characters
const CH={M:{shirt:'#8E5BB5',shirt2:'#6E4392',skin:'#EBC29E',hair:'#4A2E20',hijab:'#E86A8E',x:290},A:{shirt:'#2F9E8F',shirt2:'#23786C',skin:'#E9B98F',hair:'#2B1D14',x:290},B:{shirt:'#E67E3A',shirt2:'#B95E25',skin:'#C98C62',hair:'#1A120C',beard:true,x:790}};
function arm(sg,a1,a2,c){const sx=sg*165,sy=-400,r=Math.PI/180;const ex=sx+sg*Math.sin(a1*r)*185,ey=sy+Math.cos(a1*r)*185;const hx=ex+sg*Math.sin((a1+a2)*r)*165,hy=ey+Math.cos((a1+a2)*r)*165;
 return `<path d="M${sx},${sy} L${ex},${ey} L${hx},${hy}" fill="none" stroke="${INK}" stroke-width="70" stroke-linecap="round" stroke-linejoin="round"/><path d="M${sx},${sy} L${ex},${ey} L${hx},${hy}" fill="none" stroke="${c.shirt}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="34" fill="${c.skin}" stroke="${INK}" stroke-width="6"/>`}
function armTo(sg,hx,hy,c){const sx=sg*165,sy=-400,a=185,b=165;let dx=hx-sx,dy=hy-sy;let d=Math.hypot(dx,dy);const md=(a+b)*0.97;if(d>md){dx*=md/d;dy*=md/d;d=md}
 const ang=Math.atan2(dy,dx);const k=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1));const c1=[sx+a*Math.cos(ang+k),sy+a*Math.sin(ang+k)],c2=[sx+a*Math.cos(ang-k),sy+a*Math.sin(ang-k)];const pick=dy<60?(c1[1]>c2[1]?c1:c2):(sg*c1[0]>sg*c2[0]?c1:c2);const ex=pick[0],ey=pick[1];const tx=sx+dx,ty=sy+dy;
 return `<path d="M${sx},${sy} L${ex},${ey} L${tx},${ty}" fill="none" stroke="${INK}" stroke-width="70" stroke-linecap="round" stroke-linejoin="round"/><path d="M${sx},${sy} L${ex},${ey} L${tx},${ty}" fill="none" stroke="${c.shirt}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${tx}" cy="${ty}" r="36" fill="${c.skin}" stroke="${INK}" stroke-width="6"/>`}
function phoneBack(){return `<rect x="-95" y="-165" width="190" height="330" rx="30" fill="#2E3440" stroke="${INK}" stroke-width="7"/><rect x="-70" y="-140" width="80" height="90" rx="20" fill="#1C2028" stroke="#4C566A" stroke-width="4"/><circle cx="-48" cy="-118" r="14" fill="#0B0D12" stroke="#5E6A80" stroke-width="4"/><circle cx="-48" cy="-74" r="14" fill="#0B0D12" stroke="#5E6A80" stroke-width="4"/><circle cx="-12" cy="-96" r="6" fill="#F6D77F"/><path d="M-60,40 L60,40" stroke="#3B4252" stroke-width="6" stroke-linecap="round"/>`}
const POSE={idle:t=>[[8+2*Math.sin(t*1.3),6],[8+2*Math.sin(t*1.3+1),6]],
 talk:t=>[[8,6],[40+12*Math.sin(t*5),-85+15*Math.sin(t*4)]],
 point:t=>[[8,6],[150+4*Math.sin(t*3),-10]],
 shrug:t=>[[62,-95+6*Math.sin(t*6)],[62,-95+6*Math.sin(t*6+1)]],
 laugh:t=>[[22,118],[22,118]],
 wag:t=>[[8,6],[150,18*Math.sin(t*16)]],
 stun:t=>[[28,150],[28,150]],
 akimbo:t=>[[42,-118],[42,-118]],
 hold:t=>[[40,-95],[40,-95]],
 shh:t=>[[8,6],[25,-150]],
 cheer:t=>[[150+8*Math.sin(t*8),-15],[150+8*Math.sin(t*8+1),-15]]};
function guy(id,x,y,s,o,t){const c=CH[id];let [L1,R1]=POSE[o.pose||'idle'](t);if(o.flip)[L1,R1]=[R1,L1];
 const bob=(o.pose==='laugh'?Math.abs(Math.sin(t*14))*-14:Math.sin(t*2.1+(id=='A'?0:1))*4)+(o.m||0)*-4;
 let g=`<ellipse cx="0" cy="10" rx="270" ry="30" fill="#000" opacity="0.25"/>`;
 const HT=o.hands;if(!HT)g+=o.handL?armTo(-1,o.handL[0],o.handL[1],c):arm(-1,L1[0],L1[1],c);
 g+=`<path d="M-230,0 C-235,-260 -205,-420 -150,-440 L150,-440 C205,-420 235,-260 230,0Z" fill="${c.shirt}" stroke="${INK}" stroke-width="8"/>`;
 g+=`<path d="M-60,-440 L0,-370 L60,-440" fill="${c.shirt2}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
 g+=`<rect x="-42" y="-480" width="84" height="70" fill="${c.skin}" stroke="${INK}" stroke-width="6"/>`;
 if(o.phone)g+=`<g transform="translate(${o.phone[0]},${o.phone[1]}) rotate(${o.phone[2]||0}) scale(${o.phone[3]||1})">${phoneBack()}</g>`;
 if(HT){g+=armTo(-1,HT[0][0],HT[0][1],c);g+=armTo(1,HT[1][0],HT[1][1],c)}else g+=o.handR?armTo(1,o.handR[0],o.handR[1],c):arm(1,R1[0],R1[1],c);
 const lk=o.look||0,lu=o.lookUp||0,hr=(o.pose==='laugh'?-6:0)+lk*3;
 let h=c.hijab?`<path d="M-200,-560 C-215,-760 -110,-835 0,-835 C110,-835 215,-760 200,-560 C205,-470 160,-420 120,-410 L-120,-410 C-160,-420 -205,-470 -200,-560Z" fill="${c.hijab}" stroke="${INK}" stroke-width="8"/>`:`<circle cx="-150" cy="-600" r="34" fill="${c.skin}" stroke="${INK}" stroke-width="6"/><circle cx="150" cy="-600" r="34" fill="${c.skin}" stroke="${INK}" stroke-width="6"/>`;
 if(c.hijab)h+=`<path d="M-140,-700 C-120,-790 120,-790 140,-700" fill="none" stroke="#C94F73" stroke-width="10" stroke-linecap="round"/>`;
 h+=`<ellipse cx="0" cy="-610" rx="152" ry="165" fill="${c.skin}" stroke="${INK}" stroke-width="8"/>`;
 if(c.beard)h+=`<path d="M-150,-610 C-150,-470 -80,-445 0,-445 C80,-445 150,-470 150,-610 C130,-540 90,-520 0,-520 C-90,-520 -130,-540 -150,-610Z" fill="${c.hair}" opacity="0.85"/>`;
 if(c.hijab)h+='';else h+=id=='A'?`<path d="M-158,-640 C-170,-760 -60,-800 10,-790 C110,-790 175,-730 158,-640 C140,-700 90,-715 40,-712 C10,-745 -60,-735 -80,-705 C-120,-705 -145,-680 -158,-640Z" fill="${c.hair}" stroke="${INK}" stroke-width="6"/>`
   :`<path d="M-160,-630 C-185,-700 -150,-790 -60,-795 C-20,-830 60,-820 90,-790 C170,-780 190,-700 160,-630 C150,-690 120,-705 80,-700 C40,-725 -40,-725 -80,-700 C-120,-705 -150,-690 -160,-630Z" fill="${c.hair}" stroke="${INK}" stroke-width="6"/>`;
 const bl=o.blink?0.12:1,sh=o.pose==='laugh';
 [-1,1].forEach(sg=>{const ex=sg*58;
  if(sh)h+=`<path d="M${ex-26},-605 Q${ex},-640 ${ex+26},-605" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  else h+=`<ellipse cx="${ex}" cy="-610" rx="30" ry="${36*bl*(1+0.12*(o.brow||0))}" fill="#fff" stroke="${INK}" stroke-width="5"/>`+(bl>0.5?`<circle cx="${ex+lk*11}" cy="${-608-lu*12}" r="15" fill="${INK}"/><circle cx="${ex+lk*11+5}" cy="${-614-lu*12}" r="5" fill="#fff"/>`:'');
  const br=o.brow||0;h+=`<path d="M${ex-30},${-668-br*16+(sg*(br<0?br*-10:0))} L${ex+30},${-668-br*16-(sg*(br<0?br*-10:0))}" stroke="${c.hair}" stroke-width="13" stroke-linecap="round"/>`});
 h+=`<path d="M-8,-575 Q0,-555 12,-570" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
 const m=clamp(o.m||0);
 if(sh)h+=`<path d="M-62,-525 Q0,-430 62,-525Z" fill="#7A1F1F" stroke="${INK}" stroke-width="6"/><path d="M-30,-480 Q0,-462 30,-480 Q0,-470 -30,-480Z" fill="#E86A6A"/>`;
 else if(m>0.08)h+=`<ellipse cx="0" cy="-515" rx="${40+m*8}" ry="${8+m*34}" fill="#7A1F1F" stroke="${INK}" stroke-width="6"/><ellipse cx="0" cy="${-505+m*14}" rx="${22+m*6}" ry="${4+m*10}" fill="#E86A6A"/>`;
 else h+=o.sad?`<path d="M-38,-505 Q0,-530 38,-505" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`:`<path d="M-42,-522 Q0,-488 42,-522" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
 g+=`<g transform="rotate(${hr} 0 -470)">${h}</g>`;
 return `<g transform="translate(${x},${y+bob}) scale(${s})">${g}</g>`}
// ---------------- layout
function lay(t){return ease((t-E.clip0)/0.5)*(1-ease((t-E.clip1)/0.45))}
function bg(t){let s=`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NV}"/><stop offset="1" stop-color="${NV2}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>`;
 for(let i=0;i<40;i++){const x=(i*233)%W,y=(i*389)%1300,a=0.25+0.35*(0.5+0.5*Math.sin(t*2+i));s+=`<circle cx="${x}" cy="${y}" r="${2+i%3}" fill="${GD2}" opacity="${a}"/>`}
 // living room: window + lamp + sofa
 s+=`<rect x="90" y="250" width="260" height="300" rx="16" fill="#1F3A6B" stroke="${GD}" stroke-width="8"/><line x1="220" y1="250" x2="220" y2="550" stroke="${GD}" stroke-width="6"/><line x1="90" y1="400" x2="350" y2="400" stroke="${GD}" stroke-width="6"/><circle cx="300" cy="300" r="22" fill="${GD2}"/>`;
 s+=`<path d="M860,560 L940,560 L920,470 L880,470Z" fill="${GD2}" stroke="${INK}" stroke-width="5"/><line x1="900" y1="560" x2="900" y2="780" stroke="${INK}" stroke-width="10"/>`;
 s+=`<rect x="20" y="1200" width="1040" height="320" rx="60" fill="#7B4A2E" stroke="${INK}" stroke-width="8"/><rect x="0" y="1360" width="1080" height="200" rx="40" fill="#8F5A39" stroke="${INK}" stroke-width="8"/>`;return s}
function rect(t,inner,p){const w=560,h=1240,y0=170;return at(540,y0+h/2,p,`<defs><clipPath id="rc"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="44"/></clipPath></defs><rect x="${-w/2-14}" y="${-h/2-14}" width="${w+28}" height="${h+28}" rx="56" fill="${GD}" stroke="${INK}" stroke-width="6"/><g clip-path="url(#rc)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="#000"/>${inner}</g>`)}
function clipImg(t){const sg=SEG.find(s=>t>=s.t0&&t<s.t1)||(t>=SEG[SEG.length-1].t1?SEG[SEG.length-1]:SEG[0]);const f=Math.max(1,Math.min(sg.cnt,1+Math.floor((t-sg.t0)*30)));
 const z=1+0.04*clamp((t-sg.t0)/3);return `<image href="${FR}s${sg.n}/${String(f).padStart(5,'0')}.jpg" x="${-280*z}" y="${-620*z}" width="${560*z}" height="${1240*z}" preserveAspectRatio="xMidYMid slice"/>`}
function gplay(){return `<rect x="-300" y="-70" width="600" height="140" rx="30" fill="#000" stroke="${GD}" stroke-width="5"/><path d="M-250,-40 L-250,40 L-180,0Z" fill="${GRN}"/><path d="M-250,-40 L-180,0 L-205,14Z" fill="#4FA3E0"/>`+txt('GET IT ON',40,-12,28,'#ddd',LAT)+txt('Google Play',40,40,54,'#fff',LAT)}
function phoneG(){return `<rect x="-55" y="-95" width="110" height="190" rx="18" fill="#222" stroke="${INK}" stroke-width="6"/><rect x="-45" y="-80" width="90" height="155" rx="8" fill="#4FA3E0"/>`+emo('🏰',0,15,60)}
function clipLayer(t){const k=lay(t);if(k<=0)return '';let s='';
 const hd=pop(t,E.clip0+0.2,0.45);if(hd>0)s+=at(540,85,hd,stroke('🏰 أبطال القلعة',0,22,62,GD2));
 s+=rect(t,clipImg(t),k);
 const C=[['c1','❓ أسئلة معلومات','#4FA3E0'],['c2','🎯 ألعاب تركيز','#B36BE0'],['c3','🔤 تركيب كلمات',GRN],['c4','🏆 منافسة أونلاين',RED]];
 C.forEach(([e,lab,col],j)=>{const nx=j+1<C.length?E[C[j+1][0]]:E.clip1;if(t>=E[e]-0.1&&t<nx)s+=chip(lab,540,1500,pop(t,E[e]-0.1,0.4),col,'#fff',520,104,48)});
 return `<g opacity="${k}">${s}</g>`}
function topL(t){let s='';
 if(t<E.clip0){const p=pop(t,E.hour-0.05,0.45);if(p>0&&t<L.A1.st)s+=at(540,520,p,emo('⏰',0,60,200)+at(0,170,1,stroke('ساعة!',0,0,90,GD2)));
  const q=pop(t,E.leave-0.05,0.4);if(q>0&&t<L.A1.st)s+=chip('📵 اتركه!',540,880,q,RED,'#fff',360,110,54);
  const l=pop(t,E.learn-0.05,0.45);if(l>0&&t<L.M2.st)s+=at(540,600,l,emo('📚',-80,40,170)+emo('😇',110,20,110));
  const m=pop(t,L.M2.st,0.45);if(m>0)s+=at(540,600,m,emo('🤨',0,60,200))+chip('❓ ورجيني!',540,880,pop(t,E.show-0.05,0.4),GD,INK,360,110,54)}
 if(t>=E.clip1&&t<E.grab+0.4){const p=pop(t,E.clip1+0.05,0.45);const q=ease((t-E.grab)/0.4);const sc=0.82*p*(1-0.85*q);
  s+=`<g opacity="${1-q}">`+at(mix(540,290,q),mix(480,1735,q),sc,`<rect x="-366" y="-422" width="732" height="844" rx="40" fill="${GD}" stroke="${INK}" stroke-width="8"/><image href="file:///home/user/castle/promo6/assets/q_crop.jpg" x="-350" y="-406" width="700" height="812"/>`)+'</g>';
  const b=pop(t,E.know-0.05,0.4);if(b>0&&t<E.grab)s+=chip('💡 أنا بعرف الجواب!',540,935,b,GRN,'#fff',560,105,50)}
 if(t>=E.a3-0.1&&t<E.gp-0.1){const r=t-E.a3;s+=at(540,520,pop(t,E.a3-0.05,0.45),emo('⏰',0,60,180)+`<line x1="0" y1="0" x2="${55*Math.sin(r*8)}" y2="${-55*Math.cos(r*8)}" stroke="#000" stroke-width="0"/>`);
  const z=pop(t,E.m4+0.6,0.4);if(z>0)s+=at(540,860,z,emo('😂',0,40,140))}
 if(t>=E.gp-0.1){const g=pop(t,E.gp,0.5);s+=at(540,520,g,`<image href="file:///home/user/castle/promo5/assets/logo.png" x="-200" y="-200" width="400" height="400"/>`)+at(540,890,pop(t,E.gp+0.25,0.45),stroke('حمّل أبطال القلعة الآن',0,0,74,GD2))+at(540,1070,pop(t,E.gp+0.5,0.45)*(1+0.03*Math.sin(t*6)),gplay())}
 return s}
function later(t){const a=E.later,b=E.a3-0.15;if(t<a||t>b)return '';const k=Math.min(ease((t-a)/0.3),1-ease((t-b+0.3)/0.3));
 return `<g opacity="${k}"><rect width="${W}" height="${H}" fill="${INK}"/>`+at(540,820,pop(t,a+0.1,0.5),emo('⏰',0,60,220))+at(540,1080,pop(t,a+0.3,0.45),stroke('بعد ساعة…',0,0,110,GD2))+'</g>'}
const HOLD=[[-68,-230],[68,-230]],PH=[0,-240,0,0.68];
function chars(t){const k=lay(t);const g0=E.grab,g1=E.grab+0.35;
 const oM={m:mouth('M',t),look:1,blink:(t%3.6)<0.12,pose:'idle',handR:[250+6*Math.sin(t*9),-470],brow:-0.6},oA={m:mouth('A',t),look:-1,lookUp:-0.8,blink:((t+1.3)%3.9)<0.12,hands:HOLD,phone:PH};
 if(t>=L.A1.st-0.1){oA.lookUp=0;oA.brow=0.3}
 if(t>=L.M2.st-0.1){oM.brow=0.7;oM.handR=[250+25*Math.sin(t*5),-330+20*Math.sin(t*4)]}
 if(t>=E.clip1){delete oM.handR;oM.pose='idle';oM.look=0.4;oM.lookUp=0.8;oM.brow=0.9;oA.lookUp=0.6;oA.look=-0.3}
 if(t>=g0){delete oA.hands;delete oA.phone;oA.pose='idle';oA.lookUp=0;oA.look=-1;oA.brow=0.5}
 if(t>=g1){delete oM.handR;oM.hands=HOLD;oM.phone=PH;oM.look=0;oM.lookUp=-0.8;oM.brow=0.3}
 if(t>=E.a3-0.2){oA.pose='idle';oA.handL=[-250-6*Math.sin(t*9),-470];oA.brow=-0.6;oA.look=-1}
 if(t>=E.m4-0.05&&t<E.gp-0.1){oM.look=1;oM.lookUp=0;oM.brow=-0.3}
 if(t>=E.gp-0.1){delete oA.handL;oA.pose='cheer';oA.brow=0.4;oA.lookUp=0;oM.lookUp=0;oM.look=0.5}
 if(k>=1)return '';let s=guy('M',290,1985,1,oM,t)+guy('A',790,1985,1,oA,t);
 if(t>=g0&&t<g1){const q=ease((t-g0)/0.35);s+=at(mix(790,290,q),1735-Math.sin(q*Math.PI)*170,1,`<g transform="rotate(${-25*Math.sin(q*Math.PI)}) scale(0.68)">${phoneBack()}</g>`)}
 if(t>=E.m4-0.05&&t<E.gp-0.1)s+=at(500,1260,pop(t,E.m4-0.05,0.4),emo('🤫',0,0,110));
 return `<g opacity="${1-k}" transform="translate(0,${k*300})">${s}</g>`}
const CHK=[];IDS.forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach(w=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,—]$/.test(w[0])){CHK.push({w:cur,sp:ln.sp});cur=[]}});if(cur.length)CHK.push({w:cur,sp:ln.sp})});
CHK.forEach((c,i)=>{const l=c.w[c.w.length-1][2];c.end=(i+1<CHK.length&&CHK[i+1].w[0][1]-l<0.45)?CHK[i+1].w[0][1]:l+0.3});
function caps(t){const c=CHK.filter(c=>t>=c.w[0][1]-0.05&&t<c.end).pop();if(!c)return '';const k=c.w.filter(w=>t>=w[1]-0.03).length-1;
 let o='',lat=[];const fl=()=>{if(lat.length){o+=`<span dir="ltr" style="unicode-bidi:isolate">${lat.join(' ')}</span> `;lat=[]}};
 c.w.forEach((w,j)=>{const sp=`<span class="${j===k?'on':''}">${w[0]}</span>`;if(/[A-Za-z]/.test(w[0]))lat.push(sp);else{fl();o+=sp+' '}});fl();
 return `<div class="${c.sp}">${o}</div>`}
function frame(t){const k=lay(t);let s=bg(t)+topL(t)+clipLayer(t)+chars(t)+later(t);
 document.getElementById('s').innerHTML=s;const c=document.getElementById('cap');c.innerHTML=caps(t);c.style.top=(mix(1010,1610,k))+'px';c.style.display=(t>=E.later&&t<E.a3-0.15)||t>=E.gp-0.1?'none':'block'}

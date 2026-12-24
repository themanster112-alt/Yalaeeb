const W=1080,H=1920;
const ease=x=>{x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)};
const back=(x,s=1.9)=>{x=Math.min(Math.max(x,0),1)-1;return x*x*((s+1)*x+s)+1};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const mix=(a,b,k)=>a+(b-a)*k;
const E=TL.E,L=TL.L,IDS=TL.IDS,SEG=TL.SEG,FPS=TL.FPS;
const NV='#0E1A33',NV2='#1C2C52',GD='#E8B84A',GD2='#F6D77F',RED='#E05A4F',GRN='#4FB06D',INK='#13203D';
const LAT="'DejaVu Sans',sans-serif",AR="'Noto Kufi Arabic','Noto Color Emoji',sans-serif",EM="'Noto Color Emoji'";
const FR='file:///home/user/castle/promo4/fr/';
function pop(t,t0,d=0.4){return t<t0?0:back((t-t0)/d)}
function at(x,y,s,inner,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${inner}</g>`}
function txt(s,x,y,size,fill,font=AR,extra=''){return `<text x="${x}" y="${y}" font-family="${font}" font-weight="800" font-size="${size}" text-anchor="middle" direction="${font===LAT?'ltr':'rtl'}" fill="${fill}" ${extra}>${s}</text>`}
function stroke(s,x,y,size,fill,font=AR,sc=INK){return txt(s,x,y,size,fill,font,`stroke="${sc}" stroke-width="${size*0.14}" paint-order="stroke" stroke-linejoin="round"`)}
function emo(e,x,y,size){return `<text x="${x}" y="${y}" font-family="${EM}" font-size="${size}" text-anchor="middle">${e}</text>`}
function chip(label,x,y,p,fill,col='#fff',w=460,h=100,size=46){return p<=0?'':at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${INK}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col))}
const mouth=(sp,t)=>{const a=TL.mouth[sp];const f=t*FPS;const i=Math.floor(f);return i<0||i>=a.length-1?0:mix(a[i],a[i+1],f-i)};
function lineAt(t){let c=null;for(const i of IDS){if(t>=L[i].st-0.05&&t<L[i].st+L[i].d+0.1)c=i}return c}
// ---------------- characters
const CH={A:{shirt:'#2F9E8F',shirt2:'#23786C',skin:'#E9B98F',hair:'#2B1D14',x:290},B:{shirt:'#E67E3A',shirt2:'#B95E25',skin:'#C98C62',hair:'#1A120C',beard:true,x:790}};
function arm(sg,a1,a2,c){const sx=sg*165,sy=-400,r=Math.PI/180;const ex=sx+sg*Math.sin(a1*r)*185,ey=sy+Math.cos(a1*r)*185;const hx=ex+sg*Math.sin((a1+a2)*r)*165,hy=ey+Math.cos((a1+a2)*r)*165;
 return `<path d="M${sx},${sy} L${ex},${ey} L${hx},${hy}" fill="none" stroke="${INK}" stroke-width="70" stroke-linecap="round" stroke-linejoin="round"/><path d="M${sx},${sy} L${ex},${ey} L${hx},${hy}" fill="none" stroke="${c.shirt}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="34" fill="${c.skin}" stroke="${INK}" stroke-width="6"/>`}
const POSE={idle:t=>[[8+2*Math.sin(t*1.3),6],[8+2*Math.sin(t*1.3+1),6]],
 talk:t=>[[8,6],[40+12*Math.sin(t*5),-85+15*Math.sin(t*4)]],
 point:t=>[[8,6],[150+4*Math.sin(t*3),-10]],
 shrug:t=>[[62,-95+6*Math.sin(t*6)],[62,-95+6*Math.sin(t*6+1)]],
 laugh:t=>[[22,118],[22,118]],
 wag:t=>[[8,6],[150,18*Math.sin(t*16)]],
 stun:t=>[[28,150],[28,150]],
 cheer:t=>[[150+8*Math.sin(t*8),-15],[150+8*Math.sin(t*8+1),-15]]};
function guy(id,x,y,s,o,t){const c=CH[id];const [L1,R1]=POSE[o.pose||'idle'](t);
 const bob=(o.pose==='laugh'?Math.abs(Math.sin(t*14))*-14:Math.sin(t*2.1+(id=='A'?0:1))*4)+(o.m||0)*-4;
 let g=`<ellipse cx="0" cy="10" rx="270" ry="30" fill="#000" opacity="0.25"/>`;
 g+=arm(-1,L1[0],L1[1],c);
 g+=`<path d="M-230,0 C-235,-260 -205,-420 -150,-440 L150,-440 C205,-420 235,-260 230,0Z" fill="${c.shirt}" stroke="${INK}" stroke-width="8"/>`;
 g+=`<path d="M-60,-440 L0,-370 L60,-440" fill="${c.shirt2}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
 g+=`<rect x="-42" y="-480" width="84" height="70" fill="${c.skin}" stroke="${INK}" stroke-width="6"/>`;
 g+=arm(1,R1[0],R1[1],c);
 const lk=o.look||0,lu=o.lookUp||0,hr=(o.pose==='laugh'?-6:0)+lk*3;
 let h=`<circle cx="-150" cy="-600" r="34" fill="${c.skin}" stroke="${INK}" stroke-width="6"/><circle cx="150" cy="-600" r="34" fill="${c.skin}" stroke="${INK}" stroke-width="6"/>`;
 h+=`<ellipse cx="0" cy="-610" rx="152" ry="165" fill="${c.skin}" stroke="${INK}" stroke-width="8"/>`;
 if(c.beard)h+=`<path d="M-150,-610 C-150,-470 -80,-445 0,-445 C80,-445 150,-470 150,-610 C130,-540 90,-520 0,-520 C-90,-520 -130,-540 -150,-610Z" fill="${c.hair}" opacity="0.85"/>`;
 h+=id=='A'?`<path d="M-158,-640 C-170,-760 -60,-800 10,-790 C110,-790 175,-730 158,-640 C140,-700 90,-715 40,-712 C10,-745 -60,-735 -80,-705 C-120,-705 -145,-680 -158,-640Z" fill="${c.hair}" stroke="${INK}" stroke-width="6"/>`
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
const CLIP0=L.A2.st-0.25,CLIP1=L.A7.st-0.2;
function lay(t){return ease((t-CLIP0)/0.5)}
function bg(t){let s=`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NV}"/><stop offset="1" stop-color="${NV2}"/></linearGradient><radialGradient id="gl" cx="0.5" cy="0.35" r="0.6"><stop offset="0" stop-color="${GD}" stop-opacity="0.18"/><stop offset="1" stop-color="${GD}" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/><rect width="${W}" height="${H}" fill="url(#gl)"/>`;
 for(let i=0;i<40;i++){const x=(i*233)%W,y=(i*389)%1300,a=0.25+0.35*(0.5+0.5*Math.sin(t*2+i));s+=`<circle cx="${x}" cy="${y}" r="${2+i%3}" fill="${GD2}" opacity="${a}"/>`}
 s+=`<path d="M0,1500 L0,1380 L90,1380 L90,1330 L130,1330 L130,1380 L230,1380 L230,1260 L260,1230 L290,1260 L290,1380 L420,1380 L420,1300 L470,1300 L470,1250 L540,1180 L610,1250 L610,1300 L660,1300 L660,1380 L790,1380 L790,1260 L820,1230 L850,1260 L850,1380 L950,1380 L950,1330 L990,1330 L990,1380 L1080,1380 L1080,1500Z" fill="#0A1328" opacity="0.7"/>`;return s}
function rect(t,inner,p){const w=560,h=1240,y0=170;return at(540,y0+h/2,p,`<defs><clipPath id="rc"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="44"/></clipPath></defs><rect x="${-w/2-14}" y="${-h/2-14}" width="${w+28}" height="${h+28}" rx="56" fill="${GD}" stroke="${INK}" stroke-width="6"/><g clip-path="url(#rc)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="#000"/>${inner}</g>`)}
function clipImg(t){const sg=SEG.find(s=>t>=s.t0&&t<s.t1)||(t>=SEG[SEG.length-1].t1&&t<E.tv0?SEG[SEG.length-1]:null);if(!sg)return '';const f=Math.max(1,Math.min(sg.cnt,1+Math.floor((t-sg.t0)*30)));
 const z=1+0.04*clamp((t-sg.t0)/3);return `<image href="${FR}s${sg.n}/${String(f).padStart(5,'0')}.jpg" x="${-280*z}" y="${-620*z}" width="${560*z}" height="${1240*z}" preserveAspectRatio="xMidYMid slice"/>`}
function tvScene(t){const p=pop(t,E.tv0-0.1,0.5);if(p<=0)return '';const lt=t-E.tv0;let s='';
 const COL=['#E05A4F','#4FA3E0','#4FB06D','#E8B84A','#B36BE0','#F08A3A'];const FACES=['😂','🤩','😆','😎','🥳','😄'];
 let tv=`<rect x="-460" y="-290" width="920" height="560" rx="30" fill="#222" stroke="${INK}" stroke-width="8"/><defs><clipPath id="tvc"><rect x="-430" y="-262" width="860" height="500" rx="14"/></clipPath></defs><g clip-path="url(#tvc)"><rect x="-430" y="-262" width="860" height="500" fill="url(#g)"/>`;
 tv+=`<path d="M-430,238 L-430,150 L-340,150 L-340,110 L-300,110 L-300,150 L-190,150 L-190,60 L-160,30 L-130,60 L-130,150 L-40,150 L-40,80 L0,20 L40,80 L40,150 L130,150 L130,60 L160,30 L190,60 L190,150 L300,150 L300,110 L340,110 L340,150 L430,150 L430,238Z" fill="#0A1328"/>`;
 tv+=txt('🏆 البطولة',0,-200,50,GD2);
 COL.forEach((c,i)=>{const hgt=[0.8,0.95,0.6,0.7,0.85,0.5][i]*clamp((lt-0.3-i*0.08)/2.2)*260+8;const x=-325+i*130;tv+=`<rect x="${x-40}" y="${120-hgt}" width="80" height="${hgt}" rx="12" fill="${c}" stroke="${INK}" stroke-width="5"/>`+txt(String(Math.round(hgt*1.4)),x,108-hgt,32,'#fff',LAT)});
 for(let i=0;i<24;i++){const x=-420+(i*97)%840,y=-260+((lt*170+i*63)%500);tv+=`<rect x="${x}" y="${y}" width="12" height="20" fill="${COL[i%6]}" transform="rotate(${lt*160+i*30} ${x} ${y})"/>`}
 tv+='</g>'+`<rect x="-60" y="270" width="120" height="40" fill="#222" stroke="${INK}" stroke-width="6"/><rect x="-190" y="306" width="380" height="26" rx="12" fill="#222" stroke="${INK}" stroke-width="6"/>`;
 s+=at(540,520,p,tv);
 const c=pop(t,E.tv0+0.2,0.45);if(c>0)s+=chip('📺 على التلفزيون',540,200,c,'#4FA3E0','#fff',440,96,44);
 COL.forEach((col,i)=>{const q=pop(t,E.six-0.1+i*0.1,0.4);if(q<=0)return;const x=140+i*160,y=1010+(t>E.fun?Math.abs(Math.sin(t*9+i))*-16:0);
  s+=at(x,y,q,`<circle r="68" fill="${col}" stroke="${INK}" stroke-width="7"/>`+emo(t>E.fun?FACES[i]:'🙂',0,30,84)+`<circle cx="46" cy="-50" r="22" fill="${INK}"/>`+txt(String(i+1),46,-40,28,'#fff',LAT))});
 const n=pop(t,E.six,0.45);if(n>0)s+=chip('👥 لغاية 6 لاعبين',540,1180,n,GD,INK,520,104,48);
 const f=pop(t,E.fun-0.05,0.45);if(f>0)s+=chip('😂 منافسة ومتعة وضحك!',540,1330,f*(1+0.03*Math.sin(t*6)),RED,'#fff',660,104,46);
 return s}
function pair(t,t0,a,al,b,bl){const p=pop(t,t0,0.45);if(p<=0)return '';let s='';
 s+=at(770,520,p,`<circle r="150" fill="#ffffff14" stroke="${GD}" stroke-width="6"/>`+emo(a,0,55,150)+txt(al,0,240,52,'#fff'));
 s+=at(310,520,pop(t,t0+0.35,0.45),`<circle r="150" fill="#ffffff14" stroke="${GD}" stroke-width="6"/>`+emo(b,0,55,150)+txt(bl,0,240,52,'#fff'));
 s+=at(540,520,pop(t,t0+0.15,0.35),txt('+',0,30,110,GD,LAT));
 const x=pop(t,t0+L[IDS.find(i=>Math.abs(L[i].st-t0)<0.01)]?.d*0.75||t0+2,0.3);
 return s}
function xstamp(t,t0){const p=pop(t,t0,0.3);if(p<=0)return '';const sk=Math.max(0,1-(t-t0)/0.4)*Math.sin(t*60)*12;return at(540+sk,520,p*1.1,`<g transform="rotate(-10)"><rect x="-300" y="-110" width="600" height="220" rx="40" fill="${RED}" opacity="0.93" stroke="${INK}" stroke-width="10"/>`+txt('❌ ما في!',0,36,100,'#fff')+'</g>')}
function topL(t){let s='';const li=lineAt(t);
 // A1
 const a=pop(t,L.A1.st+0.9,0.45);if(a>0&&t<L.B1.st+0.1)s+=at(540,420,a*(t>L.B1.st?1-ease((t-L.B1.st-0.2)/0.3)*0.0:1),emo('🎮',0,60,200)+stroke('لعبة عائلية؟',0,250,80,GD2)+emo('👨‍👩‍👧‍👦',0,390,110));
 const hh=pop(t,L.B1.st+0.05,0.4);if(hh>0&&t<L.B2.st-0.2){s+=at(540,600,hh*(1+0.08*Math.sin(t*16)),stroke('😂 ههههه',0,0,110,'#fff'))}
 const x1=pop(t,L.B1.st+1.6,0.35);if(x1>0&&t<L.B2.st-0.2)s+=at(540,300+0*x1,0,'');
 // B2-B4 pairs
 [['B2','👦','صغار','🧔','كبار'],['B3','🧍','لحالك','👥','مع صحابك'],['B4','📵','بدون إنترنت','🌐','أونلاين']].forEach(([i,a1,l1,b1,l2])=>{if(t>=L[i].st-0.1&&t<L[i].st+L[i].d+0.3){s+=pair(t,L[i].st,a1,l1,b1,l2);s+=xstamp(t,L[i].st+L[i].d-0.6)}});
 if(t>=L.B5.st-0.1&&t<CLIP0+0.3){const p=pop(t,L.B5.st,0.45);s+=at(540,420,p,emo('⏰',0,40,170)+stroke('اصحى يا حبيبي!',0,220,90,GD2));const q=pop(t,L.B5.st+1.6,0.45);if(q>0)s+=at(540,780,q,`<rect x="-440" y="-80" width="880" height="160" rx="40" fill="${RED}" stroke="${INK}" stroke-width="8"/>`+txt('ما في إشي اسمه لعبة عائلية!',0,22,56,'#fff'))}
 // end
 if(t>=L.A7.st-0.1){
  const g=pop(t,L.A7.st,0.5);if(g>0){s+=at(540,620,g*1.3,castleIcon())+at(540,1000,pop(t,L.A7.st+0.25,0.45),stroke('حمّل أبطال القلعة الآن',0,0,78,GD2))+at(540,1190,pop(t,L.A7.st+0.5,0.45)*(1+0.03*Math.sin(t*6)),gplay())}}
 return s}
function castleIcon(){return `<rect x="-150" y="-150" width="300" height="300" rx="66" fill="${NV2}" stroke="${GD}" stroke-width="10"/><path d="M-100,90 L-100,-30 L-70,-30 L-70,-60 L-45,-60 L-45,-30 L-20,-30 L-20,-90 L0,-115 L20,-90 L20,-30 L45,-30 L45,-60 L70,-60 L70,-30 L100,-30 L100,90Z" fill="${GD}" stroke="${INK}" stroke-width="6"/><path d="M-26,90 L-26,30 Q0,0 26,30 L26,90Z" fill="${INK}"/>`}
function gplay(){return `<rect x="-300" y="-70" width="600" height="140" rx="30" fill="#000" stroke="${GD}" stroke-width="5"/><path d="M-250,-40 L-250,40 L-180,0Z" fill="${GRN}"/><path d="M-250,-40 L-180,0 L-205,14Z" fill="#4FA3E0"/>`+txt('GET IT ON',40,-12,28,'#ddd',LAT)+txt('Google Play',40,40,54,'#fff',LAT)}
function clipLayer(t){const k=lay(t)*(1-ease((t-L.A7.st+0.15)/0.35));if(k<=0)return '';let s='';
 const hd=pop(t,CLIP0+0.2,0.45);if(hd>0)s+=at(540,85,hd,stroke('🏰 أبطال القلعة',0,22,62,GD2));
 if(t<E.tv0-0.1){s+=rect(t,clipImg(t),k);
  s+=chip('✅ لحالك',540,1500,pop(t,E.solo-0.05,0.4)*(t<L.A4.st-0.2?1:0),GRN);
  if(t>=L.A4.st-0.2&&t<L.A5.st-0.2){s+=chip('👦 صغار ✅',750,1500,pop(t,E.kid-0.05,0.4),GRN,'#fff',380);s+=chip('🧔 كبار ✅',330,1500,pop(t,E.adl-0.05,0.4),GRN,'#fff',380)}
  if(t>=L.A5.st-0.2){s+=chip('📵 بدون إنترنت ✅',540,1500,pop(t,E.off-0.05,0.4)*(t<E.sw5-0.35?1:0),GRN,'#fff',540);s+=chip('🌐 أونلاين ✅',540,1500,pop(t,E.sw5-0.05,0.4),GRN,'#fff',460)}}
 else s+=tvScene(t);
 return `<g opacity="${k}">${s}</g>`}
function chars(t){const k=lay(t);const s=1-0.4*k;const li=lineAt(t);const sp=li?L[li].sp:null;
 const oA={m:mouth('A',t),look:1,blink:(t%3.4)<0.12,pose:'idle'},oB={m:mouth('B',t),look:-1,blink:((t+1.3)%3.9)<0.12,pose:'idle'};
 if(sp==='A')oA.pose=k>0.5?'point':'talk';if(sp==='B')oB.pose='talk';
 if(li==='A1'){oA.pose='talk';oA.brow=0.6}
 if(li==='B1'&&t<L.B1.st+1.5){oB.pose='laugh';oB.m=0}
 if(['B1','B2','B3','B4','B5'].includes(li)||(t>L.B1.st&&t<CLIP0)){oA.brow=-0.6;oA.sad=true;if(['B2','B3','B4'].includes(li))oB.pose='wag';if(li==='B5')oB.pose='shrug'}
 if(k>0.5){oA.lookUp=1;oB.lookUp=0.6;oB.brow=t>L.A4.st?0.7:0.3;oA.look=0.4;oB.look=-0.6}
 if(li==='A6'){oB.brow=1;oB.m=Math.max(oB.m,0.35)}
 
 if(t>=L.A7.st-0.1){oA.pose='cheer';oB.pose='cheer';oA.brow=0.5;oB.brow=0.5}
 if(k>=1)return '';return `<g opacity="${1-k}" transform="translate(0,${k*300})">`+guy('A',290,1985,1,oA,t)+guy('B',790,1985,1,oB,t)+'</g>'}
// captions
const CHK=[];IDS.forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach(w=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,—]$/.test(w[0])){CHK.push({w:cur,sp:ln.sp});cur=[]}});if(cur.length)CHK.push({w:cur,sp:ln.sp})});
CHK.forEach((c,i)=>{const l=c.w[c.w.length-1][2];c.end=(i+1<CHK.length&&CHK[i+1].w[0][1]-l<0.45)?CHK[i+1].w[0][1]:l+0.3});
function caps(t){const c=CHK.filter(c=>t>=c.w[0][1]-0.05&&t<c.end).pop();if(!c)return '';const k=c.w.filter(w=>t>=w[1]-0.03).length-1;
 let o='',lat=[];const fl=()=>{if(lat.length){o+=`<span dir="ltr" style="unicode-bidi:isolate">${lat.join(' ')}</span> `;lat=[]}};
 c.w.forEach((w,j)=>{const sp=`<span class="${j===k?'on':''}">${w[0]}</span>`;if(/[A-Za-z]/.test(w[0]))lat.push(sp);else{fl();o+=sp+' '}});fl();
 return `<div class="${c.sp}">${o}</div>`}
function frame(t){const k=lay(t);let s=bg(t)+topL(t)+clipLayer(t)+chars(t);
 document.getElementById('s').innerHTML=s;const c=document.getElementById('cap');c.innerHTML=caps(t);c.style.top=(mix(1010,1610,k))+'px'}

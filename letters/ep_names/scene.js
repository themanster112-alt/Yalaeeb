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
function aseel(clip,ct,x,y,sc,t){const c=TR[clip];const f=Math.max(0,Math.min(c.n-1,Math.round(ct*24)));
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
const RED='#D9534F',GRN='#6BAF5B';
function pill(label,x,y,p,fill,col='#fff',w=560,h=110,size=54){return at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col))}
function s0(t){let s='';const p=pop(t,E.logo0,0.6);s+=at(540,450,p,logo(0,0,270,t));s+=aseel('wave',Math.min(0.6+t,5.5),540,1500,0.62,t);return s}
function s1(t){let s=minilogo(t);const w=pop(t,E.warn-0.05,0.45);if(w>0)s+=pill('⚠️ خطأ شائع!',540,320,w*(1+0.04*Math.sin(t*7)),RED,'#fff',520,120,60);
 const h=pop(t,E.hard-0.05,0.45);if(h>0)s+=at(300,620,h,card(400,300,emo('📖',0,-50,90)+txt('c a t',0,50,60,OL,LAT)+emo('❓',120,-70,70)));
 const a=pop(t,E.abc-0.05,0.45);if(a>0)s+=at(780,620,a,card(400,300,txt('ABC',0,-20,100,MU,LAT)+txt('حافظ الحروف ✅',0,90,44,OL)));
 s+=aseel('explain',TALK(t-SC[1]),540,1500,0.5,t);return s}
function s2(t){let s=minilogo(t);
 const n=pop(t,E.nm-0.05,0.45);if(n>0)s+=at(300,440,n,card(420,340,txt('أسماء الحروف',0,-90,50,OL)+txt('إيه · بي · سي',0,10,52,MU)+emo('✅',0,110,70)));
 const d=pop(t,E.snd-0.05,0.45);if(d>0)s+=at(780,440,d,card(420,340,txt('أصوات الحروف',0,-90,50,OL)+txt('؟ ؟ ؟',0,10,60,'#999')+emo('❌',0,110,70)));
 s+=aseel('explain',TALK(t-SC[2]),540,1500,0.6,t);return s}
function s3(t){let s=minilogo(t);const p=pop(t,E.q-0.05,0.45);if(p>0)s+=at(540,360,p,card(860,200,txt('اسم الحرف',220,22,58,OL)+emo('🆚',0,24,80)+txt('صوته',-230,22,58,GRN)));
 const q=pop(t,E.q2-0.05,0.45);if(q>0)s+=pill('🤔 لازم يعرف الأصوات حتى يقرأ؟',540,580,q,MU,OL,860,110,46);
 s+=aseel('explain',TALK(t-SC[3]),540,1500,0.62,t);return s}
function s4(t){let s=minilogo(t);const p=pop(t,E.disc,0.5);s+=at(540,420,p,stroke('خلينا نكتشف!',0,30,110,MU)+emo('🔍',330+Math.sin(t*4)*15,-60,120));
 s+=aseel('explain',2.6+Math.min(t-SC[4],2.4)*0.8,540,1500,0.72,t);return s}
const ROWS=[['A','إيه','/æ/','أَ','🍎','Apple'],['B','بي','/b/','بْ','⚽','Ball'],['C','سي','/k/','كْ','🐱','Cat']];
function s5(t){let s=minilogo(t);const cur=[E.r1,E.r2,E.r3].filter(a=>t>=a-0.1).length-1;
 s+=txt('الحرف',150,252,38,OL)+txt('الاسم',410,252,38,OL)+txt('الصوت',660,252,38,GRN)+txt('مثال',900,252,38,OL);
 ROWS.forEach(([L1,nm,ipa,ar,e,w],i)=>{const k=i+1,y=440+i*330;const p=pop(t,E['r'+k]-0.1,0.45);if(p<=0)return;const on=i===cur;
  let r=`<rect x="-500" y="-145" width="1000" height="290" rx="50" fill="#fff" stroke="${on?MU:OL}" stroke-width="${on?14:7}"/>`;
  r+=`<circle cx="-390" cy="0" r="105" fill="${MU}" stroke="${OL}" stroke-width="6"/>`+txt(L1,-390,52,150,'#fff',LAT);
  const a=pop(t,E['n'+k]-0.05,0.35);if(a>0)r+=at(-130,0,a,`<rect x="-110" y="-60" width="220" height="120" rx="60" fill="#EEEAD3" stroke="${OL}" stroke-width="5"/>`+txt(nm,0,22,62,OL));
  const b=pop(t,E['s'+k]-0.05,0.35);if(b>0)r+=at(120,0,b*(1+0.08*Math.max(0,Math.sin((t-E['s'+k])*9))*Math.exp(-(t-E['s'+k]))),`<rect x="-115" y="-70" width="230" height="140" rx="60" fill="${GRN}" stroke="${OL}" stroke-width="5"/>`+txt(ipa,0,-8,50,'#fff',LAT)+txt(ar,0,55,52,'#fff'));
  const c=pop(t,E['w'+k]-0.05,0.35);if(c>0)r+=at(360,0,c,emo(e,0,-5,110)+txt(w,0,100,46,OL,LAT));
  s+=at(540,y,p*(on?1.03:1),r)});return s}
function s6(t){let s=minilogo(t);const p=pop(t,E.d1-0.05,0.45);
 if(p>0){s+=at(290,450,p,`<circle r="200" fill="#EEEAD3" stroke="${OL}" stroke-width="8"/>`+txt('اسم الحرف',0,-70,46,OL)+txt('B',0,40,110,MU,LAT)+txt('بي',0,130,64,OL));
  s+=at(790,450,p,`<circle r="200" fill="${GRN}" stroke="${OL}" stroke-width="8"/>`+txt('صوت الحرف',0,-70,46,'#fff')+txt('B',0,40,110,'#fff',LAT)+txt('بْ',0,130,64,'#fff'));
  s+=at(540,450,pop(t,E.d1+0.4,0.4),stroke('≠',0,40,150,RED,LAT))}
 s+=aseel('explain',TALK(t-SC[6]),540,1500,0.55,t);return s}
function s7(t){let s=minilogo(t);const a=pop(t,E.b1-0.05,0.45);const g=t<E.b2?1:1-ease((t-E.b2)/0.8);
 [['c','كْ'],['a','أَ'],['t','تْ']].forEach(([l,ar],i)=>{if(a<=0)return;const x=540+(i-1)*(150+110*g);s+=at(x,420,a,`<rect x="-85" y="-95" width="170" height="190" rx="36" fill="#fff" stroke="${OL}" stroke-width="7"/>`+txt(l,0,40,120,i===1?RED:OL,LAT));
  s+=at(x,575,a*(0.55+0.45*g),`<rect x="-62" y="-40" width="124" height="80" rx="40" fill="${GRN}"/>`+txt(ar,0,18,48,'#fff'))});
 const w=pop(t,E.b3-0.05,0.5);if(w>0)s+=at(540,700,w,card(460,170,txt('cat',-60,40,100,OL,LAT)+emo('🐱',130,38,100)));
 s+=aseel('explain',TALK(t-SC[7]),540,1500,0.5,t);return s}
function s8(t){let s=minilogo(t);const p=pop(t,E.qq-0.05,0.45);if(p>0)s+=at(540,390,p,card(900,260,emo('❓',-370,-30,80)+txt('هل طفلكم بميز',30,-30,58,OL)+txt('اسم الحرف عن صوته؟',0,70,58,GRN)));
 const c=pop(t,E.cm-0.05,0.45);if(c>0)s+=pill('💬 احكولنا بالتعليقات',540,640,c,'#1877F2','#fff',700,120,54);
 s+=aseel('explain',TALK(t-SC[8]),540,1500,0.6,t);return s}
function s9(t){let s=minilogo(t);const a=pop(t,E.st1-0.05,0.45);if(a>0)s+=pill('👣 خطوة بخطوة',540,300,a,MU,OL,520,110,54);
 const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 تابعوني',540,480,f*(1+0.04*Math.sin(t*6)),'#1877F2','#fff',560,150,74);
 const b=pop(t,E.brk-0.05,0.45);if(b>0)s+=pill('💪 نكسر الخوف من الإنجليزي',540,670,b,GRN,'#fff',820,110,48);
 s+=aseel('wave',1.0+(t-SC[9]),540,1500,0.56,t);return s}
function s10(t){let s='';const lt=t-SC[10];const p=pop(t,SC[10]+0.1,0.6);s+=at(540,470,p,logo(0,0,290,t));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;const c=[MU,OL,PK,'#8FB573'][i%4];s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${c}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('explain',6.0+pp(lt,1.95),540,1500,0.6,t);return s}
const SCN=[s0,s1,s2,s3,s4,s5,s6,s7,s8,s9,s10];
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
CH.forEach((c,i)=>{c.end=(i+1<CH.length&&CH[i+1][0][1]-c[c.length-1][2]<0.5)?CH[i+1][0][1]:c[c.length-1][2]+0.3});
function caps(t){const c=CH.find(c=>t>=c[0][1]-0.05&&t<c.end);if(!c)return '';const k=c.filter(w=>t>=w[1]-0.03).length-1;
 const sp=c.map((w,j)=>`<span class="${j===k?'on':''}"${/[A-Za-z]/.test(w[0])?' dir="ltr"':''}>${w[0]}</span>`).join(' ');return c.every(w=>/[A-Za-z]/.test(w[0]))?`<div style="direction:ltr">${sp}</div>`:sp}
function frame(t){let s=bg(t);const k=SC.filter(a=>t>=a).length-1;
 if(k>0&&t-SC[k]<0.3){const q=ease((t-SC[k])/0.3);s+=`<g opacity="${1-q}" transform="translate(540,900) scale(${1-0.3*q}) translate(-540,-900)">${SCN[k-1](t)}</g><g opacity="${q}">${SCN[k](t)}</g>`}
 else s+=SCN[k](t);
 document.getElementById('s').innerHTML=s;document.getElementById('cap').innerHTML=caps(t)}

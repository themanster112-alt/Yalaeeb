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
const RED='#D9534F',GRN='#6BAF5B';
function pill(label,x,y,p,fill,col='#fff',w=560,h=110,size=54){return at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col))}
function s0(t){let s='';const p=pop(t,E.logo0,0.6);s+=at(540,450,p,logo(0,0,270,t));s+=aseel('wave',Math.min(0.6+t,5.5),540,1500,0.62,t);return s}
function s1(t){let s=minilogo(t);const n=pop(t,E.nm-0.05,0.4),d=pop(t,E.snd-0.05,0.4);
 if(n>0)s+=at(290,430,n,`<circle r="170" fill="#EEEAD3" stroke="${OL}" stroke-width="8"/>`+txt('اسم',0,-60,46,OL)+txt('B',0,30,90,MU,LAT)+txt('بي',0,110,56,OL));
 if(d>0)s+=at(790,430,d,`<circle r="170" fill="${GRN}" stroke="${OL}" stroke-width="8"/>`+txt('صوت',0,-60,46,'#fff')+txt('B',0,30,90,'#fff',LAT)+txt('بْ',0,110,56,'#fff'));
 s+=aseel('explain',TALK(t-SC[1]),540,1500,0.62,t);return s}
function s2(t){let s=minilogo(t);const p=pop(t,E.book-0.1,0.45);if(p>0)s+=at(540,420,p,emo('📖',0,30,170)+stroke('نقرأ لحالنا!',0,190,80,MU));
 s+=aseel('explain',2.6+Math.min(t-SC[2],2.4)*0.8,540,1500,0.6,t);return s}
function s3(t){let s=minilogo(t);const c=pop(t,E.ch-0.05,0.45);if(c>0)s+=pill('🎯 تحدي!',540,300,c*(1+0.04*Math.sin(t*7)),RED,'#fff',420,120,64);
 const g=pop(t,E.gu-0.05,0.45);if(g>0)s+=at(540,540,g,card(860,170,txt('🗣️ أنا بقول الأصوات',0,-12,46,OL)+txt('🤔 وإنتو خمّنوا الكلمة!',0,52,46,GRN)));
 s+=aseel('explain',TALK(t-SC[3]),540,1500,0.6,t);return s}
const WORDS=[[['c','كْ'],['a','أَ'],['t','تْ'],'cat','🐱','قطة'],[['b','بْ'],['e','إِ'],['d','دْ'],'bed','🛏️','تخت'],[['s','سْ'],['u','أَ'],['n','نْ'],'sun','☀️','شمس']];
function wscene(w){return function(t){let s=minilogo(t);const [a,b,c,word,e,mean]=WORDS[w];
 const h=pop(t,E['h'+w]-0.05,0.4);if(h>0)s+=pill(`الكلمة ${['الأولى','التانية','التالتة'][w]} · ${w+1}/3`,540,250,h,MU,OL,560,100,46);
 const ans=t>=E['ans'+w]-0.05,g=ans?1-ease((t-E['ans'+w]+0.05)/0.45):1;
 [a,b,c].forEach(([l,ar],i)=>{const p=pop(t,E[`p${w}${i}`]-0.05,0.35);if(p<=0)return;const x=540+(i-1)*(115+125*g);
  const hot=!ans&&t>=E[`p${w}${i}`]-0.05&&t<E[`p${w}${i}`]+0.55;
  s+=at(x,470,p*(hot?1.12:1)*(0.62+0.38*g),`<rect x="-95" y="-110" width="190" height="220" rx="40" fill="#fff" stroke="${hot?MU:OL}" stroke-width="${hot?12:7}"/>`+txt(l,0,45,140,i===1?RED:OL,LAT));
  if(g>0.02)s+=at(x,650,p*g,`<rect x="-66" y="-44" width="132" height="88" rx="44" fill="${GRN}"/>`+txt(ar,0,20,52,'#fff'))});
 const cd=E['cd'+w];if(t>=cd&&t<E['ans'+w]-0.05){const k=Math.floor((t-cd)/0.8);if(k<3){const q=((t-cd)%0.8)/0.8;s+=at(540,800,back(q*3),`<circle r="110" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-k),0,50,140,'#fff',LAT))+stroke('شو صارت؟',540,980,64,OL)}}
 if(ans){const p=pop(t,E['ans'+w]+0.25,0.5);if(p>0)s+=at(540,760,p,card(560,200,txt(word,-80,45,120,OL,LAT)+emo(e,150,45,120)));
  const m=pop(t,E['mean'+w]-0.05,0.4);if(m>0)s+=pill(mean,540,930,m,GRN,'#fff',300,100,56)}
 s+=aseel('explain',TALK(t-SC[4+w]),860,1500,0.42,t);return s}}
function s7(t){let s=minilogo(t);const lt=t-SC[7];for(let i=0;i<28;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 const p=pop(t,E.bravo,0.5);s+=at(540,330,p,stroke('برافو!',0,40,150,MU));
 const q=pop(t,E.bravo+2.2,0.5);if(q>0)s+=at(540,560,q,card(760,150,txt('c + a + t = cat',-40,22,62,OL,LAT)+emo('🐱',290,24,70)));
 s+=aseel('explain',6.0+pp(lt,1.95),540,1500,0.6,t);return s}
function s8(t){let s=minilogo(t);const c=pop(t,E.cm-0.1,0.45);if(c>0){s+=pill('💬 كم كلمة عرفتوا لحالكم؟',540,330,c,'#1877F2','#fff',820,120,52);
 ['1️⃣','2️⃣','3️⃣'].forEach((e,i)=>{const q=pop(t,E.cm+0.4+i*0.25,0.4);if(q>0)s+=at(330+i*210,540+Math.sin(t*4+i)*8,q,emo(e,0,40,120))})}
 s+=aseel('explain',TALK(t-SC[8]),540,1500,0.6,t);return s}
function s9(t){let s=minilogo(t);const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 تابعوني',540,360,f*(1+0.04*Math.sin(t*6)),'#1877F2','#fff',560,150,74);
 const b=pop(t,E.fol+1.0,0.45);if(b>0)s+=pill('📚 كلمات أكتر قريباً',540,560,b,GRN,'#fff',640,110,50);
 s+=aseel('wave',1.0+(t-SC[9]),540,1500,0.6,t);return s}
function s10(t){let s='';const lt=t-SC[10];const p=pop(t,SC[10]+0.1,0.6);s+=at(540,470,p,logo(0,0,290,t));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('explain',6.0+pp(lt,1.95),540,1500,0.6,t);return s}
const SCN=[s0,s1,s2,s3,wscene(0),wscene(1),wscene(2),s7,s8,s9,s10];
const PUNCH=['G02','G03','G04','G11','G12','G13'].map(i=>L[i].st-0.1);
function zoomEnv(t){let e=0;PUNCH.forEach(p=>{const d=t-p;if(d<0||d>1.6)return;const v=d<0.3?ease(d/0.3):d<0.9?1:1-ease((d-0.9)/0.7);e=Math.max(e,v)});return e}
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
CH.forEach((c,i)=>{c.end=(i+1<CH.length&&CH[i+1][0][1]-c[c.length-1][2]<0.5)?CH[i+1][0][1]:c[c.length-1][2]+0.3});
function caps(t){const c=CH.find(c=>t>=c[0][1]-0.05&&t<c.end);if(!c)return '';const k=c.filter(w=>t>=w[1]-0.03).length-1;
 const sp=c.map((w,j)=>`<span class="${j===k?'on':''}"${/[A-Za-z]/.test(w[0])?' dir="ltr"':''}>${w[0]}</span>`).join(' ');return c.every(w=>/[A-Za-z]/.test(w[0]))?`<div style="direction:ltr">${sp}</div>`:sp}
function frame(t){FACE=null;let s0=bg(t);let s='';const k=SC.filter(a=>t>=a).length-1;
 if(k>0&&t-SC[k]<0.3){const q=ease((t-SC[k])/0.3);s+=`<g opacity="${1-q}" transform="translate(540,900) scale(${1-0.3*q}) translate(-540,-900)">${SCN[k-1](t)}</g><g opacity="${q}">${SCN[k](t)}</g>`}
 else s+=SCN[k](t);
 let tf='';if(FACE){const e=zoomEnv(t);const lt=t-SC[k];const br=1+0.035*Math.min(lt/4,1);const Z=br*(1+e*(1.55/FACE[2]-1)*0.85);
  const fx=FACE[0],fy=FACE[1];const tx=fx+(540-fx)*e,ty=fy+(760-fy)*e;tf=`translate(${tx},${ty}) scale(${Z}) translate(${-fx},${-fy})`}
 document.getElementById('s').innerHTML=s0+`<g transform="${tf}">${s}</g>`;document.getElementById('cap').innerHTML=caps(t)}

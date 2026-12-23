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
const RED='#D9534F',GRN='#6BAF5B',BL='#1877F2';
function pill(label,x,y,p,fill,col='#fff',w=560,h=110,size=54,font=AR){return at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col,font))}
function ae(x,y,p,size=60,fill=GRN){return at(x,y,p,`<rect x="${-size*1.3}" y="${-size*0.8}" width="${size*2.6}" height="${size*1.6}" rx="${size*0.8}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt('/æ/',0,size*0.36,size,'#fff',LAT))}
function hl(w,x,y,size,col=OL){return `<text x="${x}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" direction="ltr">`+[...w].map(c=>`<tspan fill="${c==='a'?RED:col}">${c}</tspan>`).join('')+'</text>'}
function tile(l,x,y,p,fill,col='#fff',s=150){return at(x,y,p,`<rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" rx="${s*0.22}" fill="${fill}" stroke="${OL}" stroke-width="7"/>`+txt(l,0,s*0.3,s*0.72,col,LAT))}
function s0(t){let s='';const p=pop(t,E.logo0,0.6);s+=at(540,450,p,logo(0,0,270,t));s+=aseel('wave',Math.min(0.6+t,5.5),540,1500,0.62,t);return s}
function s1(t){let s=minilogo(t);const w=pop(t,SC[1]+0.3,0.45);if(w>0)s+=pill('⚠️ صعوبة بتواجه كتير أطفال',540,290,w,RED,'#fff',760,110,46);
 const v=pop(t,E.vow-0.1,0.5);if(v>0){s+=at(540,520,v,stroke('Vowels',0,40,130,MU,LAT));
  ['a','e','i','o','u'].forEach((l,i)=>{s+=tile(l,140+i*200,750,pop(t,E.vow+0.15+i*0.15,0.4),'#fff',OL,160)});
  const r=pop(t,E.vow+1.2,0.4);if(r>0)s+=at(540,900,r,txt('حروف العلة',0,20,58,GRN))}
 const q=pop(t,E.read-0.1,0.45);if(q>0)s+=at(540,1150,q,card(820,190,emo('📖',-300,30,100)+txt('قراءة صحيحة',0,18,58,OL)+emo('✅',300,30,80)));return s}
function s2(t){let s=minilogo(t);const p=pop(t,SC[2]+0.3,0.45);if(p>0)s+=pill('🗺️ رحلة جديدة',540,290,p,MU,OL,460,110,54);
 const lt=t-SC[2];let d='M140,760';for(let i=1;i<5;i++)d+=` Q${140+(i-0.5)*200},${i%2?620:900} ${140+i*200},760`;
 s+=`<path d="${d}" fill="none" stroke="${SG}" stroke-width="14" stroke-dasharray="4 26" stroke-linecap="round" opacity="${Math.min(1,lt*2)}"/>`;
 ['a','e','i','o','u'].forEach((l,i)=>{const q=pop(t,SC[2]+0.6+i*0.3,0.4);if(q<=0)return;const on=i===0;s+=tile(l,140+i*200,760,q*(on?1.1+0.05*Math.sin(t*6):0.9),on?MU:'#fff',on?'#fff':'#B9B59B',150)});
 const st=pop(t,SC[2]+2.4,0.4);if(st>0)s+=at(140,600,st,emo('📍',0,0,90));
 const v=pop(t,E.svs-0.1,0.5);if(v>0){s+=at(540,1080,v,stroke('Short Vowel',0,0,110,MU,LAT)+stroke('Sounds',0,130,110,MU,LAT))}return s}
function s3(t){let s=minilogo(t);const f0=pop(t,SC[3]+0.3,0.45);if(f0>0)s+=pill('1️⃣ أول صوت',540,250,f0,MU,OL,420,100,50);const a=pop(t,E.aA-0.1,0.5);if(a>0)s+=at(540,500,a*(1+0.04*Math.sin(t*3)),`<rect x="-260" y="-200" width="520" height="400" rx="60" fill="#fff" stroke="${OL}" stroke-width="10"/>`+txt('A a',0,95,260,RED,LAT));
 const n=pop(t,E.nm-0.05,0.45);if(n>0)s+=at(290,880,n,card(420,220,txt('اسم الحرف',0,-40,46,OL)+txt('A',0,70,100,MU,LAT),'#EEEAD3'));
 const d=pop(t,E.snd-0.05,0.45);if(d>0){const known=t>=E.l0-0.05;s+=at(790,880,d,card(420,220,txt('صوت الحرف',0,-40,46,'#fff')+(known?txt('/æ/',0,70,96,'#fff',LAT):txt('?',0,70,100,'#fff',LAT)),GRN))}
 const e=pop(t,SC[3]+0.1+(L.V06.st-SC[3]),0.45);if(t>=L.V06.st-0.1)s+=at(540,1150,e,emo('👂',0,30,100));
 [E.l0,E.l1,E.l2].forEach((t0,i)=>{const p=pop(t,t0-0.05,0.35);if(p<=0)return;const x=250+i*290;s+=ae(x,1300,p*(1+0.12*Math.exp(-(t-t0)*4)),58);
  const r=(t-t0);if(r<0.8)s+=`<circle cx="${x}" cy="1300" r="${90+r*160}" fill="none" stroke="${MU}" stroke-width="8" opacity="${1-r/0.8}"/>`});return s}
function antSvg(t,walk){const b=Math.sin(t*14)*walk;let l='';for(let k=0;k<3;k++){const ph=Math.sin(t*14+k*2)*8*walk;l+=`<path d="M${-14+k*16},8 l${-8+ph},26" stroke="#5A2A12" stroke-width="5" stroke-linecap="round"/><path d="M${-14+k*16},8 l${8-ph},24" stroke="#5A2A12" stroke-width="5" stroke-linecap="round"/>`}
 return `<g transform="translate(0,${-Math.abs(b)*3})">${l}<ellipse cx="34" cy="0" rx="30" ry="22" fill="#9C4A22" stroke="#5A2A12" stroke-width="4"/><circle cx="0" cy="2" r="14" fill="#9C4A22" stroke="#5A2A12" stroke-width="4"/><circle cx="-30" cy="-6" r="22" fill="#9C4A22" stroke="#5A2A12" stroke-width="4"/>`+
 `<circle cx="-38" cy="-12" r="7" fill="#fff"/><circle cx="-40" cy="-12" r="3.5" fill="#222"/><path d="M-40,4 q6,6 12,0" stroke="#5A2A12" stroke-width="3" fill="none"/><path d="M-36,-26 q-10,-24 -24,-26 M-24,-26 q2,-26 -8,-34" stroke="#5A2A12" stroke-width="4" fill="none" stroke-linecap="round"/></g>`}
function walkHand(t,walk){const SK='#F6C9A8',LN='#7A4E33',SH='#E8AE8A';const bob=Math.abs(Math.sin(t*12))*6*walk;let o='';
 [0,1].forEach(k=>{const ang=Math.sin(t*12+k*Math.PI)*22*walk;const x=k?14:-18;o+=`<g transform="translate(${x},-62) rotate(${ang})"><rect x="-14" y="0" width="28" height="66" rx="14" fill="${k?SK:SH}" stroke="${LN}" stroke-width="5"/><ellipse cx="0" cy="56" rx="8" ry="5" fill="#FBE3D3"/></g>`});
 o+=`<g transform="translate(0,${-bob})"><path d="M-62,-80 C-70,-130 -20,-158 30,-150 C78,-142 90,-100 70,-70 C56,-50 -40,-46 -62,-80Z" fill="${SK}" stroke="${LN}" stroke-width="6"/>`+
  `<path d="M58,-78 q22,-4 24,14 q-2,16 -24,12 M48,-60 q20,2 18,18 q-6,12 -24,6" fill="${SK}" stroke="${LN}" stroke-width="5"/>`+
  `<path d="M-56,-104 q-26,6 -22,26 q6,14 28,6" fill="${SK}" stroke="${LN}" stroke-width="5"/>`+
  `<path d="M10,-150 L40,-232 L118,-206 L86,-128Z" fill="${SK}" stroke="${LN}" stroke-width="6" stroke-linejoin="round"/>`+
  `<path d="M34,-224 L46,-258 L132,-228 L120,-196Z" fill="#F5C518" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/></g>`;return o}
function s4(t){let s=minilogo(t);const lt=t-SC[4];const p=pop(t,E.mv+0.2,0.45);if(p>0)s+=pill('🐜 حركة النملة',540,280,p,MU,OL,480,110,54);
 const a=pop(t,E.ant-0.3,0.5);
 if(a>0){const SK='#F6C9A8',SH='#E8AE8A',LN='#7A4E33';let arm='';
  const fing=(yc,xe,h)=>`<path d="M-320,${yc-h/2} L${xe+h/2},${yc-h/2} A${h/2},${h/2} 0 0 0 ${xe+h/2},${yc+h/2} L-320,${yc+h/2}Z" fill="${SK}" stroke="${LN}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="${xe+h/2+4}" cy="${yc-h/2+8}" rx="11" ry="6" fill="#FBE3D3" stroke="${SH}" stroke-width="2"/>`;
  arm+=`<path d="M-200,-44 C-100,-52 120,-70 250,-66 L250,66 C120,62 -100,50 -200,46Z" fill="${SK}" stroke="${LN}" stroke-width="6"/>`;
  arm+=`<path d="M-190,24 C-90,30 120,40 248,44 L248,64 C120,60 -100,48 -190,44Z" fill="${SH}"/>`;
  arm+=fing(30,-452,32)+fing(4,-476,32)+fing(-22,-470,32)+fing(-46,-446,30);
  arm+=`<path d="M-190,-52 C-260,-66 -330,-66 -350,-40 C-366,-10 -356,34 -320,48 C-280,58 -230,54 -190,48Z" fill="${SK}" stroke="${LN}" stroke-width="6"/>`;
  arm+=`<path d="M-215,34 C-265,70 -340,86 -384,76 C-402,70 -398,52 -380,50 C-345,46 -295,36 -255,10" fill="${SK}" stroke="${LN}" stroke-width="5" stroke-linejoin="round"/>`;
  arm+=`<path d="M-336,-36 q-8,8 0,16 M-340,-8 q-8,8 0,16" stroke="${SH}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  arm+=`<path d="M230,-86 C300,-92 380,-90 420,-84 L420,84 C380,90 300,92 230,86 C214,40 214,-40 230,-86Z" fill="#F5C518" stroke="${OL}" stroke-width="7"/>`;
  arm+=`<path d="M232,-86 C218,-40 218,40 232,86" stroke="#E0A800" stroke-width="10" fill="none"/>`+`<path d="M330,-40 l8,16 18,2 -13,12 4,18 -17,-9 -17,9 4,-18 -13,-12 18,-2Z" fill="#fff"/>`;
  const t0=E.ant,t1=L.V08.st+L.V08.d;const q=Math.max(0,Math.min(1,(t-t0)/(t1-t0)));const ax=120-q*360;const walking=t>t0&&q<1?1:0;
  arm+=at(ax,-58,1.3,walkHand(t,walking));
  s+=at(540,675,a*0.78,card(960,560,`<g transform="translate(30,125) scale(0.95)">${arm}</g>`,'#FFFDF5',10))}
 [E.m0,E.m1,E.m2].forEach((t0,i)=>{const r=t-t0;if(r<-0.05||r>1.4)return;const q=Math.max(0,r)/1.4;s+=`<g opacity="${q<0.75?1:(1-q)*4}">`+ae(300+i*240,415-q*40,pop(t,t0-0.05,0.3),70)+'</g>'});
 s+=aseel('explain',TALK(lt),540,1500,0.5,t);return s}
const WS=[['apple',290,520],['ant',790,520],['cat',290,905],['bag',790,905],['hat',540,1285]];
function s5(t){let s=minilogo(t);const h=pop(t,E.wh+0.2,0.45);if(h>0)s+=at(540,250,h,`<rect x="-330" y="-55" width="660" height="110" rx="55" fill="${MU}" stroke="${OL}" stroke-width="6"/>`+txt('كلمات فيها صوت',70,20,50,OL)+txt('/æ/',-230,20,56,'#fff',LAT));
 const nt=t>=E.note-0.05;
 WS.forEach(([w,x,y],i)=>{const t0=E['w'+i];const p=pop(t,t0-0.08,0.45);if(p<=0)return;const on=!nt&&t>=t0-0.08&&(i==4||t<E['w'+(i+1)]-0.08);
  const pul=nt?1+0.06*Math.max(0,Math.sin((t-E.note-i*0.15)*8))*Math.exp(-(t-E.note)*1.2):1;
  s+=at(x,y,p*(on?1.06:1)*pul,card(440,350,`<image href="file:///home/user/letters/sv_a/img/${w}.png" x="-200" y="-160" width="400" height="200"/>`+hl(w,0,125,90),'#fff',on||nt?12:8,nt?GRN:on?MU:OL))});return s}
function s6(t){let s=minilogo(t);const p=pop(t,E.turn,0.45);if(p>0)s+=pill('✍️ دوركم!',540,330,p*(1+0.04*Math.sin(t*6)),RED,'#fff',420,120,62);
 ['?','a','?'].forEach((l,i)=>{const q=pop(t,E.turn+0.8+i*0.2,0.4);if(q>0)s+=tile(l,300+i*240,640,q,i==1?'#fff':SG,i==1?RED:OL,200)});
 const a=pop(t,E.turn+2.4,0.4);if(a>0)s+=ae(540,900,a,64);
 const c=pop(t,E.turn+3.2,0.4);if(c>0)s+=at(540,1150,c,emo('💬',0,40,140));return s}
function s7(t){let s=minilogo(t);const c=pop(t,E.cm-0.05,0.45);if(c>0)s+=pill('💬 اكتبولي بالتعليقات',540,300,c,BL,'#fff',700,110,52);
 const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 Follow',300,500,f*(1+0.04*Math.sin(t*6)),BL,'#fff',420,130,64,LAT);
 const h=pop(t,E.shr-0.05,0.45);if(h>0)s+=pill('↗️ شاركوا الفيديو',780,500,h,GRN,'#fff',440,130,48);
 s+=aseel('explain',TALK(t-SC[7]),540,1500,0.6,t);return s}
function s8(t){let s='';const lt=t-SC[8];s+=at(540,420,pop(t,SC[8]+0.1,0.6),logo(0,0,240,t));
 const b=pop(t,E.bye+0.1,0.45);if(b>0)s+=at(540,770,b,stroke('Bye! 👋',0,30,110,MU,LAT));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('wave',1.0+lt,540,1500,0.56,t);return s}
const SCN=[s0,s1,s2,s3,s4,s5,s6,s7,s8];
const PUNCH=['V07','V13'].map(i=>L[i].st-0.1);
function zoomEnv(t){let e=0;PUNCH.forEach(p=>{const d=t-p;if(d<0||d>1.6)return;const v=d<0.3?ease(d/0.3):d<0.9?1:1-ease((d-0.9)/0.7);e=Math.max(e,v)});return e}
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0].replace(/أَ/g,'/æ/'),ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
CH.forEach((c,i)=>{c.end=(i+1<CH.length&&CH[i+1][0][1]-c[c.length-1][2]<0.5)?CH[i+1][0][1]:c[c.length-1][2]+0.3});
function caps(t){const c=CH.find(c=>t>=c[0][1]-0.05&&t<c.end);if(!c)return '';const k=c.filter(w=>t>=w[1]-0.03).length-1;
 const sp=c.map((w,j)=>`<span class="${j===k?'on':''}"${/[A-Za-zæ]/.test(w[0])?' dir="ltr"':''}>${w[0]}</span>`).join(' ');return c.every(w=>/[A-Za-zæ]/.test(w[0]))?`<div style="direction:ltr">${sp}</div>`:sp}
function frame(t){FACE=null;let s0=bg(t);let s='';const k=SC.filter(a=>t>=a).length-1;
 if(k>0&&t-SC[k]<0.3){const q=ease((t-SC[k])/0.3);s+=`<g opacity="${1-q}" transform="translate(540,900) scale(${1-0.3*q}) translate(-540,-900)">${SCN[k-1](t)}</g><g opacity="${q}">${SCN[k](t)}</g>`}
 else s+=SCN[k](t);
 let tf='';if(FACE){const e=zoomEnv(t);const lt=t-SC[k];const br=1+0.035*Math.min(lt/4,1);const Z=br*(1+e*(1.55/FACE[2]-1)*0.85);
  const fx=FACE[0],fy=FACE[1];const tx=fx+(540-fx)*e,ty=fy+(760-fy)*e;tf=`translate(${tx},${ty}) scale(${Z}) translate(${-fx},${-fy})`}
 document.getElementById('s').innerHTML=s0+`<g transform="${tf}">${s}</g>`;document.getElementById('cap').innerHTML=caps(t)}

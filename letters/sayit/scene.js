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
const P=[["I'm very tired.","I'm exhausted!",'تعبان كتير 😩'],["I don't understand.","I don't get it!",'مش فاهم 🤷'],["I'm very hungry.","I'm starving!",'ميت من الجوع 🍔'],["It's very easy.","It's a piece of cake!",'سهلة كتير 🍰'],["Calm down.","Take it easy!",'روّق 😌'],["Very good!","Awesome!",'رهيب! 🤩'],["I agree.","Same here!",'وأنا كمان 🙋'],["Goodbye.","Catch you later!",'بشوفك بعدين 👋']];
function boy(x,y,s){return at(x,y,s,`<circle r="70" fill="#E9F0FF" stroke="${BL}" stroke-width="7"/>`+emo('👦',0,30,90))}
function girl(x,y,s){return at(x,y,s,`<circle r="70" fill="#EAF6E4" stroke="${GRN}" stroke-width="7"/>`+emo('👩‍🏫',0,30,90))}
function pairCard(lab,phrase,y,p,col,bg,icon,ix){if(p<=0)return '';return at(540,y,p,`<rect x="-470" y="-120" width="940" height="240" rx="44" fill="${bg}" stroke="${col}" stroke-width="10"/>`+`<rect x="-200" y="-150" width="400" height="66" rx="33" fill="${col}" stroke="${OL}" stroke-width="5"/>`+txt(lab,0,-105,38,'#fff')+sent(phrase,60,40,phrase.length>18?60:72))+(ix?ix:'')}
// ---- scenes
function sh(t){let s=minilogo(t);const p=pop(t,E.h1,0.45);if(p>0){s+=boy(200,520,p*1.4);s+=at(620,520,p,`<rect x="-360" y="-110" width="720" height="220" rx="50" fill="#fff" stroke="${BL}" stroke-width="8"/><path d="M-360,0 l-50,30 l50,10Z" fill="#fff" stroke="${BL}" stroke-width="8"/>`+sent('Miss, how can I',0,-12,56)+sent('speak like a native?',0,60,56))}
 const h=pop(t,E.h2,0.45);if(h>0){s+=pill('قول بدالها! 😎',540,770,h*(1+0.03*Math.sin(t*5)),OL,'#fff',520,130,62)}
 if(t>=E.h2-0.2)s+=aseel('explain',TALK(t-E.h2+0.2),540,1500,0.55,t);return s}
function s0(t){let s='';s+=at(540,400,pop(t,SC[1]+0.1,0.6),logo(0,0,230,t));
 const p=pop(t,E.ser,0.45);if(p>0)s+=pill('قول بدالها! 😎',540,780,p*(1+0.03*Math.sin(t*5)),OL,'#fff',520,130,62);
 s+=aseel('wave',Math.min(0.6+t-SC[1],5.5),540,1500,0.58,t);return s}
function s1(t){let s=minilogo(t);const k=E.k.filter(x=>t>=x-0.15).length-1;if(k<0)return s;const [a,b,m]=P[k];
 s+=at(540,250,1,`<rect x="-90" y="-40" width="180" height="80" rx="40" fill="${OL}"/>`+txt(`${k+1}/8`,0,16,46,'#fff',LAT));
 s+=pairCard('❌ بدل ما تحكي',a,520,pop(t,E.k[k]-0.15,0.45),RED,'#FFF1F0',boy(-0,0,0),'');
 s+=boy(150,450,pop(t,E.k[k]-0.05,0.4)*0.75);
 const q=pop(t,E.a[k]-0.1,0.45);if(q>0){s+=pairCard('✅ احكي',b,880,q*(1+0.02*Math.sin(t*6)),GRN,'#F1FAEE','');s+=girl(150,810,q*0.75);
  s+=`<line x1="${110}" y1="537" x2="${970}" y2="537" stroke="${RED}" stroke-width="8" opacity="${0.8*ease((t-E.a[k])/0.3)}"/>`}
 const mm=pop(t,E.a[k]+0.5,0.45);if(mm>0)s+=pill(m,540,1150,mm,MU,OL,460,110,54);
 return s}
function s2(t){let s=minilogo(t);const p=pop(t,E.c1,0.45);if(p>0)s+=pill('⚡ دوركم!',540,260,p*(1+0.04*Math.sin(t*6)),RED,'#fff',360,115,56);
 s+=pairCard('❌ بدل ما تحكي',"I'm very sad.",520,pop(t,E.sad-0.1,0.45),RED,'#FFF1F0','');
 const q=pop(t,E.sad+0.6,0.45);if(q>0)s+=pairCard('✅ احكي','? ? ?',880,q*(1+0.04*Math.sin(t*5)),GRN,'#F1FAEE','');
 for(let i=0;i<3;i++){const t0=E.cd+i;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1180,back(r/0.35)*(1.1-0.2*r),`<circle r="100" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-i),0,50,140,'#fff',LAT))}}
 if(t>=E.cd+3)s+=at(540,1180,pop(t,E.cd+3,0.4)*(1+0.05*Math.sin(t*6)),emo('🤔',0,45,140));
 const cm=pop(t,E.cm-0.05,0.45);if(cm>0)s+=pill('💬 اكتبولي بالتعليقات',540,1360,cm,BL,'#fff',640,110,50);return s}
function s3(t){let s=minilogo(t);const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 Follow',300,420,f*(1+0.04*Math.sin(t*6)),BL,'#fff',420,130,64,LAT);
 const h=pop(t,E.shr-0.05,0.45);if(h>0)s+=pill('↗️ شاركوا الفيديو',780,420,h,GRN,'#fff',440,130,48);
 s+=aseel('explain',TALK(t-SC[4]),540,1500,0.6,t);return s}
function s4(t){let s='';const lt=t-SC[5];s+=at(540,420,pop(t,SC[5]+0.1,0.6),logo(0,0,240,t));
 const b=pop(t,E.bye+0.1,0.45);if(b>0)s+=at(540,770,b,stroke('Bye! 👋',0,30,110,MU,LAT));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('wave',1.0+lt,540,1500,0.56,t);return s}
const SCN=[sh,s0,s1,s2,s3,s4];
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

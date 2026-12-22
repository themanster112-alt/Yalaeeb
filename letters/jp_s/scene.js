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
const RED='#D9534F',GRN='#6BAF5B',SN='#7DBB4F';
const SNP="M60,-80 C20,-118 -78,-104 -62,-42 C-48,6 62,-4 70,48 C80,112 -22,124 -72,80";
function pill(label,x,y,p,fill,col='#fff',w=560,h=110,size=54){return at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col))}
function wtxt(w,x,y,size){return `<text x="${x}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" direction="ltr"><tspan fill="${RED}">${w[0]}</tspan><tspan fill="${OL}">${w.slice(1)}</tspan></text>`}
function snake(t,sc=1){const wig=Math.sin(t*5)*4;return `<g transform="scale(${sc}) rotate(${wig})"><path d="${SNP}" fill="none" stroke="${OL}" stroke-width="56" stroke-linecap="round"/><path d="${SNP}" fill="none" stroke="${SN}" stroke-width="44" stroke-linecap="round"/><path d="${SNP}" fill="none" stroke="#A8D67E" stroke-width="10" stroke-dasharray="14 22" stroke-linecap="round"/>`+
 `<g transform="translate(66,-84)"><ellipse rx="40" ry="32" fill="${SN}" stroke="${OL}" stroke-width="6"/><circle cx="-10" cy="-10" r="8" fill="#fff"/><circle cx="14" cy="-10" r="8" fill="#fff"/><circle cx="-9" cy="-9" r="4" fill="#222"/><circle cx="15" cy="-9" r="4" fill="#222"/>`+
 `<path d="M38,6 l${18+Math.max(0,Math.sin(t*9))*12},0 m0,0 l8,-7 m-8,7 l8,7" stroke="${RED}" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>`}
function bubbles(t,t0,x,y){let s='';for(let i=0;i<3;i++){const lt=t-t0-i*0.45;if(lt<0||lt>1.3)continue;const q=lt/1.3;s+=`<g opacity="${q<0.8?1:(1-q)*5}">`+stroke('سسس',x+(i-1)*150,y-q*180,70,MU)+'</g>'}return s}
function s0(t){let s='';const p=pop(t,E.logo0,0.6);s+=at(540,450,p,logo(0,0,270,t));s+=aseel('wave',Math.min(0.6+t,5.5),540,1500,0.62,t);return s}
function s1(t){let s=minilogo(t);const a=pop(t,SC[1]+0.4,0.45);if(a>0)s+=pill('سلسلة الفونكس · الحلقة 1',540,290,a,MU,OL,640,100,46);
 const p=pop(t,E.s-0.08,0.5);if(p>0)s+=at(540,560,p*(1+0.06*Math.sin((t-E.s)*8)*Math.exp(-(t-E.s))),`<circle r="190" fill="#fff" stroke="${OL}" stroke-width="10"/>`+txt('s',0,85,300,RED,LAT));
 s+=aseel('explain',TALK(t-SC[1]),540,1500,0.6,t);return s}
function s2(t){let s=minilogo(t);const p=pop(t,SC[2]+0.2,0.6);if(p>0)s+=at(540,520,p,snake(t,2.2));
 if(t>E.snake-0.05)s+=bubbles(t,E.snake,400,1000);
 s+=aseel('explain',TALK(t-SC[2]),860,1500,0.42,t);return s}
function s3(t){let s=minilogo(t);const p=pop(t,E.act-0.1,0.45);
 if(p>0){let d='M120,0';for(let x=120;x<=960;x+=20)d+=` L${x},${Math.sin((x/840)*Math.PI*4-t*4)*55}`;s+=at(0,470,p,`<path d="${d}" fill="none" stroke="${SN}" stroke-width="16" stroke-linecap="round" stroke-dasharray="2 30"/>`);
  const hx=120+((t-E.act)*260)%840;s+=emo('🤚',hx,470+Math.sin((hx/840)*Math.PI*4-t*4)*55+40,120);s+=pill('🐍 حركة الأفعى',540,280,p,SN,'#fff',520,100,50)}
 if(t>E.sss-0.05)s+=bubbles(t,E.sss,540,700);
 s+=aseel('explain',2.6+Math.min(t-SC[3],2.4)*0.8,540,1500,0.58,t);return s}
const WD=[['sun','☀️','شمس'],['sock','🧦','جراب'],['seven','7️⃣','سبعة'],['snake','🐍','أفعى']];
function s4(t){let s=minilogo(t);const h=pop(t,SC[4]+0.2,0.45);if(h>0)s+=pill('كلمات بتبلّش بصوت س',540,250,h,MU,OL,620,100,48);
 WD.forEach(([w,e,m],i)=>{const p=pop(t,E['w'+i]-0.08,0.45);if(p<=0)return;const x=i%2?780:300,y=520+Math.floor(i/2)*400,on=t>=E['w'+i]-0.08&&(i==3||t<E['w'+(i+1)]-0.08);
  s+=at(x,y,p*(on?1.06:1),card(420,350,emo(e,0,-30,130)+wtxt(w,0,80,72)+txt(m,0,145,40,GRN),'#fff',on?12:8,on?MU:OL))});return s}
function s5(t){let s=minilogo(t);const h=pop(t,SC[5]+0.2,0.45);if(h>0)s+=pill('✏️ نكتب حرف s',540,250,h,MU,OL,480,100,50);
 const q=Math.max(0,Math.min(1,(t-E.tr)/Math.max(0.5,E.trE-E.tr)));
 const g=`<rect x="-300" y="-250" width="600" height="500" rx="40" fill="#fff" stroke="${OL}" stroke-width="8"/><g transform="scale(1.5)"><line x1="-180" y1="-110" x2="180" y2="-110" stroke="#9EC5E8" stroke-width="4" stroke-dasharray="14 12"/><line x1="-180" y1="110" x2="180" y2="110" stroke="${RED}" stroke-width="4"/>`+
  `<path d="${SNP}" fill="none" stroke="#E4E1CC" stroke-width="40" stroke-linecap="round"/><path d="${SNP}" fill="none" stroke="#B5B19A" stroke-width="4" stroke-dasharray="6 12"/>`+
  `<path d="${SNP}" pathLength="1" fill="none" stroke="${RED}" stroke-width="34" stroke-linecap="round" stroke-dasharray="1 2" stroke-dashoffset="${1-q}"/>`+
  `<circle cx="60" cy="-80" r="14" fill="${GRN}" stroke="#fff" stroke-width="4"/></g>`;
 if(h>0)s+=at(540,620,h,g);
 if(t>E.tr&&q<1){const pt=document.createElementNS('http://www.w3.org/2000/svg','path');pt.setAttribute('d',SNP);const L0=pt.getTotalLength();const P=pt.getPointAtLength(L0*q);s+=emo('✏️',540+P.x*1.5+30,620+P.y*1.5-10,90)}
 if(q>=1)s+=at(780,420,pop(t,E.trE,0.4),emo('✅',0,0,90));
 s+=aseel('explain',TALK(t-SC[5]),880,1500,0.4,t);return s}
function s6(t){let s=minilogo(t);const c=pop(t,E.ch-0.05,0.45);if(c>0)s+=pill('🎯 تحدي!',540,260,c*(1+0.04*Math.sin(t*7)),RED,'#fff',420,110,60);
 const ans=t>=E.ans-0.05;
 [['sun','☀️',300,E.o1],['ball','⚽',780,E.o2]].forEach(([w,e,x,t0],i)=>{const p=pop(t,t0-0.08,0.45);if(p<=0)return;let sc=p,op=1;if(ans){const q=ease(Math.min(1,(t-E.ans)/0.5));if(i==0){sc=1+0.2*q}else op=1-0.65*q}
  s+=`<g opacity="${op}">`+at(x,560,sc,card(380,360,emo(e,0,-20,140)+txt(w,0,120,70,OL,LAT),'#fff',ans&&i==0?12:8,ans&&i==0?GRN:OL))+'</g>'});
 if(t>=E.cd&&!ans){const k=Math.floor((t-E.cd)/0.8);if(k<3){const q=((t-E.cd)%0.8)/0.8;s+=at(540,880,back(q*3),`<circle r="100" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-k),0,46,130,'#fff',LAT))}}
 if(ans){s+=at(300,330+320,pop(t,E.ans+0.1,0.4),emo('✅',150,-150,100));s+=at(540,900,pop(t,E.ans+0.2,0.4),stroke('صح! sun',0,30,80,GRN))}
 s+=aseel('explain',TALK(t-SC[6]),540,1500,0.45,t);return s}
function s7(t){let s=minilogo(t);const lt=t-SC[7];for(let i=0;i<28;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=at(540,300,pop(t,E.bravo,0.5),stroke('برافو!',0,40,140,MU));
 const r=pop(t,E.rem-0.1,0.45);if(r>0)s+=at(330,600,r,card(360,300,txt('s',0,40,170,RED,LAT)+txt('سسس',0,120,56,GRN)));
 const m=pop(t,E.mv-0.1,0.45);if(m>0)s+=at(750,600,m,card(360,300,`<g transform="translate(0,-15)">${snake(t,0.9)}</g>`+txt('أفعى',0,130,46,OL)));
 s+=aseel('explain',6.0+pp(lt,1.95),540,1500,0.55,t);return s}
function s8(t){let s=minilogo(t);const c=pop(t,E.cm-0.1,0.45);if(c>0)s+=pill('💬 اكتبولي كلمة بتبلّش بصوت س',540,300,c,'#1877F2','#fff',860,110,44);
 const n=pop(t,E.nx-0.1,0.5);if(n>0)s+=at(540,580,n,card(620,260,txt('الحلقة الجاية',0,-60,46,OL)+txt('a',-90,70,140,RED,LAT)+emo('🐜',90,60,110)));
 s+=aseel('wave',1.0+(t-SC[8]),540,1500,0.58,t);return s}
function s9(t){let s='';const lt=t-SC[9];const p=pop(t,SC[9]+0.1,0.6);s+=at(540,470,p,logo(0,0,290,t));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('explain',6.0+pp(lt,1.95),540,1500,0.6,t);return s}
const SCN=[s0,s1,s2,s3,s4,s5,s6,s7,s8,s9];
const PUNCH=['H02','H04','H09','H10'].map(i=>L[i].st-0.1);
function zoomEnv(t){let e=0;PUNCH.forEach(p=>{const d=t-p;if(d<0||d>1.6)return;const v=d<0.3?ease(d/0.3):d<0.9?1:1-ease((d-0.9)/0.7);e=Math.max(e,v)});return e}
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0].replace(/سْ/g,'س'),ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
CH.forEach((c,i)=>{c.end=(i+1<CH.length&&CH[i+1][0][1]-c[c.length-1][2]<0.5)?CH[i+1][0][1]:c[c.length-1][2]+0.3});
function caps(t){const c=CH.find(c=>t>=c[0][1]-0.05&&t<c.end);if(!c)return '';const k=c.filter(w=>t>=w[1]-0.03).length-1;
 const sp=c.map((w,j)=>`<span class="${j===k?'on':''}"${/[A-Za-z]/.test(w[0])?' dir="ltr"':''}>${w[0]}</span>`).join(' ');return c.every(w=>/[A-Za-z]/.test(w[0]))?`<div style="direction:ltr">${sp}</div>`:sp}
function frame(t){FACE=null;let s0=bg(t);let s='';const k=SC.filter(a=>t>=a).length-1;
 if(k>0&&t-SC[k]<0.3){const q=ease((t-SC[k])/0.3);s+=`<g opacity="${1-q}" transform="translate(540,900) scale(${1-0.3*q}) translate(-540,-900)">${SCN[k-1](t)}</g><g opacity="${q}">${SCN[k](t)}</g>`}
 else s+=SCN[k](t);
 let tf='';if(FACE){const e=zoomEnv(t);const lt=t-SC[k];const br=1+0.035*Math.min(lt/4,1);const Z=br*(1+e*(1.55/FACE[2]-1)*0.85);
  const fx=FACE[0],fy=FACE[1];const tx=fx+(540-fx)*e,ty=fy+(760-fy)*e;tf=`translate(${tx},${ty}) scale(${Z}) translate(${-fx},${-fy})`}
 document.getElementById('s').innerHTML=s0+`<g transform="${tf}">${s}</g>`;document.getElementById('cap').innerHTML=caps(t)}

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
const RED='#D9534F',GRN='#6BAF5B',BL='#1877F2',GR='#B9B59B';
function pill(label,x,y,p,fill,col='#fff',w=560,h=110,size=54,font=AR){return at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col,font))}
// ---- drawings (centered, ~360 wide)
function calPic(){return `<rect x="-150" y="-130" width="300" height="270" rx="26" fill="#fff" stroke="${OL}" stroke-width="8"/><path d="M-150,-104 a26,26 0 0 1 26,-26 h248 a26,26 0 0 1 26,26 v46 h-300z" fill="${RED}" stroke="${OL}" stroke-width="8"/>`+
 [-90,-30,30,90].map(x=>`<rect x="${x-9}" y="-158" width="18" height="50" rx="9" fill="${OL}"/>`).join('')+txt('WED',0,-72,46,'#fff',LAT)+
 [0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${-118+c*62}" y="${-30+r*54}" width="46" height="38" rx="8" fill="${r==1&&c==2?MU:'#EEEAD3'}"/>`).join('')).join('')}
function islandPic(){return `<circle cx="110" cy="-110" r="38" fill="${MU}"/><ellipse cx="0" cy="105" rx="190" ry="40" fill="#5BB5D9" stroke="${OL}" stroke-width="6"/><path d="M-120,100 Q0,20 120,100Z" fill="#F2D38A" stroke="${OL}" stroke-width="6"/>`+
 `<path d="M10,70 Q22,-10 0,-90" fill="none" stroke="#8A5A2B" stroke-width="20" stroke-linecap="round"/>`+
 [[-110,-60],[-70,-130],[30,-140],[100,-70],[-20,-150]].map(([x,y])=>`<path d="M0,-90 Q${x/2},${y-30} ${x},${y+20} Q${x/2},${y+10} 0,-90Z" fill="#6BAF5B" stroke="${OL}" stroke-width="5"/>`).join('')+`<circle cx="-8" cy="-84" r="10" fill="#8A5A2B"/><circle cx="12" cy="-80" r="10" fill="#8A5A2B"/>`+
 `<path d="M-170,135 q20,-12 40,0 t40,0 M90,135 q20,-12 40,0 t40,0" fill="none" stroke="#fff" stroke-width="5"/>`}
function fishPic(){return `<path d="M-150,0 C-100,-90 80,-95 130,0 C80,95 -100,90 -150,0Z" fill="#F28C6B" stroke="${OL}" stroke-width="8"/><path d="M125,0 L190,-62 L175,0 L190,62Z" fill="#E36F4E" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>`+
 `<path d="M-20,-62 Q10,-110 60,-58" fill="#E36F4E" stroke="${OL}" stroke-width="6"/><path d="M-60,30 Q-20,50 30,36" fill="none" stroke="#fff" stroke-width="6" opacity="0.7"/>`+
 [-40,0,40,80].map(x=>`<path d="M${x},-40 q14,40 0,80" fill="none" stroke="#D9674A" stroke-width="5"/>`).join('')+`<circle cx="-100" cy="-14" r="16" fill="#fff" stroke="${OL}" stroke-width="5"/><circle cx="-96" cy="-14" r="7" fill="${OL}"/><path d="M-140,18 q12,6 22,0" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`}
function knifePic(){return `<g transform="rotate(-30)"><path d="M-170,-6 L60,-30 L60,22 L-150,22 Q-178,10 -170,-6Z" fill="#D8DDE3" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-150,10 L50,8" stroke="#fff" stroke-width="6" opacity="0.8"/>`+
 `<rect x="56" y="-36" width="150" height="64" rx="24" fill="#8A5A2B" stroke="${OL}" stroke-width="8"/><circle cx="105" cy="-4" r="8" fill="#E9D6B4"/><circle cx="160" cy="-4" r="8" fill="#E9D6B4"/></g>`}
// word with one silent letter (index si) faded + crossed
function silent(w,si,x,y,size,on){const cw=size*0.56;let o=`<text x="${x}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" direction="ltr">`+[...w].map((c,k)=>(k===si&&on>0?`<tspan fill="#BDB9A2" style="text-decoration:line-through;text-decoration-color:${RED};text-decoration-thickness:${Math.round(size*0.09)}px">${c}</tspan>`:`<tspan fill="${OL}">${c}</tspan>`)).join('')+'</text>';return o}
const WD=[{p:'A',w:'Wednesday',si:2,ar:'يوم الأربعا',pic:calPic,syl:['Wed','nes','day'],n:'1️⃣ أول كلمة'},
          {p:'B',w:'Island',si:1,ar:'جزيرة',pic:islandPic,syl:['Is','land'],n:'2️⃣ تاني كلمة'},
          {p:'C',w:'Salmon',si:2,ar:'سمك السلمون',pic:fishPic,syl:['Sal','mon'],n:'3️⃣ تالت كلمة'}];
function sh(t){let s=minilogo(t);const p=pop(t,E.hk,0.35);const sk=Math.max(0,1-(t-E.hk)/0.6)*Math.sin(t*60)*14;
 if(p>0)s+=at(540+sk,560,p*1.0,`<g transform="rotate(-6)"><rect x="-420" y="-130" width="840" height="260" rx="50" fill="${RED}" stroke="${OL}" stroke-width="12"/>`+txt('🚫 لا تحكيها هيك!',0,34,92,'#fff')+'</g>');
 ['🤔','😬','🙊'].forEach((e,i)=>{const q=pop(t,E.hk+1.2+i*0.35,0.4);if(q>0)s+=at(250+i*290,1000+Math.sin(t*3+i)*12,q,emo(e,0,40,150))});
 const z=pop(t,E.hk+2.4,0.45);if(z>0)s+=pill('يمكن إنت كمان! 👀',540,1290,z,MU,OL,600,120,58);return s}
function s0(t){let s='';s+=at(540,400,pop(t,SC[2]+0.1,0.6),logo(0,0,230,t));
 const p=pop(t,E.ser-0.05,0.45);if(p>0)s+=at(540,780,p*(1+0.03*Math.sin(t*5)),`<rect x="-380" y="-75" width="760" height="150" rx="75" fill="${RED}" stroke="${OL}" stroke-width="8"/>`+txt('🚫 لا تحكيها هيك!',0,26,72,'#fff'));
 s+=aseel('wave',Math.min(0.6+t-SC[2],5.5),540,1500,0.58,t);return s}
function wordScene(t,k){const d=WD[k],P=d.p;let s=minilogo(t);
 const h=pop(t,E[P+'0']+0.05,0.4);if(h>0)s+=pill(d.n,540,270,h,MU,OL,440,105,50);
 const pc=pop(t,E[P+'0']+0.3,0.5);if(pc>0){const sm=t>=E[P+'x']-0.1?0.78:1;s+=at(540,560-(sm<1?50:0),pc*sm,card(520,420,`<g transform="translate(0,-25)">${d.pic()}</g>`+'','#fff',10)+txt(d.ar,0,180,48,OL))}
 // wrong
 const wx=pop(t,E[P+'x']-0.1,0.4);if(wx>0){const sk=Math.max(0,1-(t-E[P+'x'])/0.5)*Math.sin(t*55)*10;const n=d.syl.length;
  let o=`<rect x="-440" y="-95" width="880" height="190" rx="50" fill="#FBE3E2" stroke="${RED}" stroke-width="9"/>`+emo('❌',-370,28,80);
  d.syl.forEach((sy,i)=>{const q=pop(t,E[P+'syl'][i]-0.05,0.3);if(q<=0)return;const x=60+(i-(n-1)/2)*240;o+=at(x,0,q,txt(sy,0,32,88,RED,LAT))+(i<n-1&&q>0?txt('·',x+115,32,88,RED,LAT):'')});
  const ok=t>=E[P+'w']-0.1;s+=at(540+sk,960,wx,`<g opacity="${ok?0.45:1}">${o}</g>`+(ok?`<line x1="-420" y1="0" x2="420" y2="0" stroke="${RED}" stroke-width="12" stroke-linecap="round" opacity="${ease((t-E[P+'w'])/0.25)}"/>`:''))}
 // correct
 const c=pop(t,E[P+'w']-0.08,0.45);if(c>0){const on=ease((t-E[P+'sl'])/0.35);
  s+=at(540,1200,c*(1+0.06*Math.exp(-Math.max(0,t-E[P+'w'])*3)),`<rect x="-440" y="-100" width="880" height="200" rx="50" fill="#E5F2DF" stroke="${GRN}" stroke-width="9"/>`+emo('✅',-370,30,80)+silent(d.w,d.si,40,36,104,on))}
 const sl=pop(t,E[P+'sl']-0.05,0.45);if(sl>0)s+=pill(`🤫 حرف ${d.w[d.si].toUpperCase()} ما بينلفظ`,540,1390,sl,OL,'#fff',620,110,52);
 return s}
function s1(t){return wordScene(t,0)}function s2(t){return wordScene(t,1)}function s3(t){return wordScene(t,2)}
function s4(t){let s=minilogo(t);const h=pop(t,E.r0+0.05,0.45);if(h>0)s+=pill('🔁 يلا نعيدهم مع بعض',540,270,h,MU,OL,620,110,52);
 WD.forEach((d,i)=>{const q=pop(t,E.r0+0.4+i*0.15,0.45);if(q<=0)return;const t0=E.rev[i];const on=t>=t0-0.08&&(i==2||t<E.rev[i+1]-0.08)&&t<E.rev[2]+1.0;
  s+=at(540,560+i*360,q*(on?1.06:0.94),card(900,320,`<g transform="translate(-260,0) scale(0.62)">${d.pic()}</g>`+silent(d.w,d.si,140,30,86,1),'#fff',on?12:8,on?MU:OL))});return s}
function s5(t){let s=minilogo(t);const p=pop(t,SC[7]+0.25,0.45);if(p>0)s+=pill('⚡ تحدّي سريع!',540,270,p*(1+0.04*Math.sin(t*6)),RED,'#fff',480,120,58);
 const k=pop(t,SC[7]+0.7,0.5);if(k>0)s+=at(540,640,k,card(720,470,`<g transform="translate(0,-60) scale(0.85)">${knifePic()}</g>`+txt('Knife',0,170,120,OL,LAT),'#fff',10));
 const q=pop(t,E.chq+0.2,0.45);if(q>0)s+=at(540,1000,q,txt('أي حرف ما بينلفظ؟ 🤫',0,20,62,OL));
 for(let i=0;i<3;i++){const t0=E.cd+i;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1220,back(r/0.35)*(1.2-0.2*r),`<circle r="115" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-i),0,58,160,'#fff',LAT))}}
 if(t>=E.cd+3)s+=at(540,1220,pop(t,E.cd+3,0.4)*(1+0.05*Math.sin(t*6)),emo('🤔',0,50,160));
 const cm=pop(t,E.cm-0.05,0.45);if(cm>0)s+=pill('💬 اكتبولنا بالتعليقات',540,1420,cm,BL,'#fff',700,110,50);return s}
function s6(t){let s=minilogo(t);const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 Follow',540,400,f*(1+0.04*Math.sin(t*6)),BL,'#fff',460,140,70,LAT);
 const g=pop(t,E.fol+0.8,0.45);if(g>0)s+=at(540,600,g,stroke('وحكي إنجليزي صح ✅',0,0,74,MU));
 s+=aseel('explain',TALK(t-SC[8]),540,1500,0.6,t);return s}
function s7(t){let s='';const lt=t-SC[9];s+=at(540,420,pop(t,SC[9]+0.1,0.6),logo(0,0,240,t));
 const b=pop(t,E.bye+0.1,0.45);if(b>0)s+=at(540,770,b,stroke('Bye! 👋',0,30,110,MU,LAT));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('wave',1.0+lt,540,1500,0.56,t);return s}
function cold(t){let s=minilogo(t);const c=pop(t,0.5,0.5);
 if(c>0)s+=at(540,560,c,card(560,460,`<g transform="translate(0,-40)">${calPic()}</g>`+txt('Wednesday',0,190,80,OL,LAT),'#fff',10));
 const n=3;const wx=pop(t,E.p0-0.1,0.4);if(wx>0){let o=`<rect x="-440" y="-95" width="880" height="190" rx="50" fill="#FBE3E2" stroke="${RED}" stroke-width="9"/>`+emo('🗣️',-370,28,72);
  ['Wed','nes','day'].forEach((sy,i)=>{const q=pop(t,E.psyl[i]-0.05,0.3);if(q<=0)return;const x=60+(i-1)*240;o+=at(x,0,q,txt(sy,0,32,88,RED,LAT))+(i<2?txt('·',x+120,32,88,RED,LAT):'')});
  s+=at(540,960,wx,o)}
 const b=pop(t,E.bad-0.03,0.3);if(b>0){const sk=Math.max(0,1-(t-E.bad)/0.5)*Math.sin(t*60)*16;s+=at(540+sk,1230,b*1.15,`<g transform="rotate(-8)"><rect x="-260" y="-95" width="520" height="190" rx="40" fill="${RED}" stroke="${OL}" stroke-width="10"/>`+txt('❌ غلط!',0,34,100,'#fff')+'</g>')}
 return s}
const SCN=[cold,sh,s0,s1,s2,s3,s4,s5,s6,s7];
const PUNCH=['E1'].map(i=>L[i].st-0.1);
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

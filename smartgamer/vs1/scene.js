const W=1080,H=1920;
const ease=x=>{x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)};
const back=(x,s=1.9)=>{x=Math.min(Math.max(x,0),1)-1;return x*x*((s+1)*x+s)+1};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const mix=(a,b,k)=>a+(b-a)*k;
const E=TL.E,L=TL.L,IDS=TL.IDS,FPS=TL.FPS;
const NV='#0E1A33',NV2='#1C2C52',GD='#E8B84A',GD2='#F6D77F',RED='#E05A4F',GRN='#4FB06D',INK='#13203D';
const LAT="'DejaVu Sans',sans-serif",AR="'Noto Kufi Arabic','Noto Color Emoji',sans-serif",EM="'Noto Color Emoji'";
const FR='file:///home/user/castle/promo8/fr/';
function pop(t,t0,d=0.4){return t<t0?0:back((t-t0)/d)}
function at(x,y,s,inner,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${inner}</g>`}
function txt(s,x,y,size,fill,font=AR,extra=''){return `<text x="${x}" y="${y}" font-family="${font}" font-weight="800" font-size="${size}" text-anchor="middle" direction="${font===LAT?'ltr':'rtl'}" fill="${fill}" ${extra}>${s}</text>`}
function stroke(s,x,y,size,fill,font=AR,sc=INK){return txt(s,x,y,size,fill,font,`stroke="${sc}" stroke-width="${size*0.14}" paint-order="stroke" stroke-linejoin="round"`)}
function emo(e,x,y,size){return `<text x="${x}" y="${y}" font-family="${EM}" font-size="${size}" text-anchor="middle">${e}</text>`}
function chip(label,x,y,p,fill,col='#fff',w=460,h=100,size=46){return p<=0?'':at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${INK}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col))}
const mouth=(sp,t)=>{const a=TL.mouth[sp];const f=t*FPS;const i=Math.floor(f);return i<0||i>=a.length-1?0:mix(a[i],a[i+1],f-i)};
function lineAt(t){let c=null;for(const i of IDS){if(t>=L[i].st-0.05&&t<L[i].st+L[i].d+0.1)c=i}return c}



const RB='#E8423A',MC='#5DAA3A',BG1='#0B0F1A',BG2='#151B2E';
function bg(t){let s=`<defs><radialGradient id="g" cx="0.5" cy="0.35" r="0.9"><stop offset="0" stop-color="${BG2}"/><stop offset="1" stop-color="${BG1}"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>`;
 for(let i=0;i<30;i++){const x=(i*233)%W,y=(i*389)%1900;s+=`<rect x="${x}" y="${y}" width="6" height="6" fill="#fff" opacity="${0.05+0.05*Math.sin(t*2+i)}"/>`}return s}
// generic drawn icons (not the official logos)
function rbIcon(){return `<g transform="rotate(-14)"><rect x="-95" y="-95" width="190" height="190" rx="26" fill="${RB}" stroke="#fff" stroke-width="8"/><rect x="-30" y="-30" width="60" height="60" rx="6" fill="${BG1}"/></g>`}
function mcIcon(){return `<path d="M0,-110 L100,-55 L0,0 L-100,-55Z" fill="#7BC243" stroke="#2C4A1A" stroke-width="6"/><path d="M-100,-55 L0,0 L0,115 L-100,60Z" fill="#8B5A2B" stroke="#3A230E" stroke-width="6"/><path d="M100,-55 L0,0 L0,115 L100,60Z" fill="#6E4520" stroke="#3A230E" stroke-width="6"/><path d="M-100,-55 L0,0 L0,25 L-100,-30Z" fill="#5DAA3A"/><path d="M100,-55 L0,0 L0,25 L100,-30Z" fill="#4E9230"/>`}
const XA=300,XB=780,BASE=1360,BMAX=470;
function heads(t,k=1,y=470){return at(XA,y,0.85*k,rbIcon())+at(XA,y+175,k,stroke('Roblox',0,0,58,'#fff',LAT))+at(XB,y,0.85*k,mcIcon())+at(XB,y+175,k,stroke('Minecraft',0,0,58,'#fff',LAT))}
function title(t,t0,s){return at(540,250,pop(t,t0,0.45),`<rect x="-380" y="-62" width="760" height="124" rx="62" fill="#1F2740" stroke="#FFD54A" stroke-width="5"/>`+txt(s,0,20,54,'#FFD54A'))}
function bar(t,t0,x,col,frac,label,sub){if(t<t0)return '';const k=ease((t-t0)/0.7),h=Math.max(8,BMAX*frac)*k;
 return `<rect x="${x-90}" y="${BASE-h}" width="180" height="${h}" rx="14" fill="${col}"/><rect x="${x-90}" y="${BASE-h}" width="60" height="${h}" rx="14" fill="#fff" opacity="0.15"/>`+(k>0.3?at(x,BASE-h-70,pop(t,t0+0.25,0.4),stroke(label,0,0,58,'#fff',AR)+(sub?txt(sub,0,52,34,'#B8C0D8'):'')):'')}
function badge(t,t0,x,y,s,col,f=AR){const w=Math.max(300,s.length*30+70);return t<t0?'':at(x,y,pop(t,t0,0.45),`<rect x="${-w/2}" y="-46" width="${w}" height="92" rx="46" fill="${col}" stroke="#fff" stroke-width="5"/>`+txt(s,0,16,44,'#fff',f))}
function src(s){return txt(s,540,1880,28,'#6C7590')}
function baseLine(){return `<rect x="150" y="${BASE}" width="780" height="6" rx="3" fill="#2E3755"/>`}
function scene(t){let s=bg(t);
 if(t<E.r1-0.1){const k=pop(t,0.1,0.5);s+=at(540,330,k,stroke('مين الأقوى؟',0,0,110,'#FFD54A'));
  s+=at(XA-30-60*(1-ease(t/0.6)),760,pop(t,0.6,0.5),rbIcon())+at(XB+30+60*(1-ease(t/0.6)),760,pop(t,1.2,0.5),mcIcon())+at(540,780,pop(t,1.7,0.4)*(1+0.05*Math.sin(t*8)),stroke('VS',0,30,120,'#fff',LAT,RB));
  s+=at(XA,1030,pop(t,0.8,0.4),stroke('Roblox',0,0,64,'#fff',LAT))+at(XB,1030,pop(t,1.4,0.4),stroke('Minecraft',0,0,64,'#fff',LAT));return s}
 if(t<E.b1-0.1){s+=heads(t);
  if(t<E.r2-0.1){s+=title(t,E.r1,'الجولة 1: 📅 العمر');
   if(t>=E.r1q&&t<E.r1n)s+=at(XB,1180,pop(t,E.r1q,0.4),emo('🤔',0,40,110));s+=at(XA,1000,pop(t,E.r1a,0.45),stroke('2006',0,0,130,RB,LAT,'#fff'))+at(XB,1000,pop(t,E.r1b,0.45),stroke('2009',0,0,130,MC,LAT,'#fff'))+badge(t,E.r1c,XA,1180,'👴 أقدم',RB)}
  else if(t<E.r3-0.1){s+=title(t,E.r2,'الجولة 2: 👥 اللاعبين')+baseLine();
   s+=bar(t,E.r2a,XA,RB,132/160,'132 مليون','')+bar(t,E.r2b,XB,MC,155/160,'155 مليون','');
   s+=badge(t,E.r2d,XA,1440,'📆 يومياً',RB)+badge(t,E.r2m,XB,1440,'🗓️ شهرياً',MC);if(t>=E.r2w)s+=at(540,1440,pop(t,E.r2w,0.4)*(1+0.08*Math.sin(t*9)),emo('⚠️',0,30,80));s+=src('Roblox Q1 2026 · Microsoft 10/2025')}
  else if(t<E.r4-0.1){s+=title(t,E.r3,'الجولة 3: 💿 النسخ المباعة')+baseLine();
   s+=bar(t,E.r3b,XB,MC,1,'⁦+350⁩ مليون','')+bar(t,E.r3a,XA,RB,0,'0','')+badge(t,E.r3f,XA-20,1440,'🆓 مجانية',RB)+badge(t,E.r3h,XB-10,1440,'🏆 الأكتر مبيعاً',MC);s+=src('Guinness World Records 04/2025')}
  else{s+=title(t,E.r4,'الجولة 4: 💰 الفلوس')+baseLine();
   s+=bar(t,E.r4b,XB,MC,2.5/5,'2.5 مليار دولار','سعر الشراء 2014')+bar(t,E.r4a,XA,RB,4.9/5,'4.9 مليار دولار','إيرادات 2025');
   s+=badge(t,E.r4a+1.0,540,1450,'×2',RB,LAT);if(t>=E.r4i&&t<E.r4b)s+=at(XA,1100,pop(t,E.r4i,0.4),`<rect x="-170" y="-60" width="340" height="120" rx="24" fill="#1F2740" stroke="${RB}" stroke-width="5"/>`+emo('🛒',0,-2,54)+txt('مشتريات جوا اللعبة',0,44,30,'#fff'));s+=src('Roblox Q4 2025 shareholder letter')}
  return s}
 if(t<E.b2-0.1){s+=at(540,560,pop(t,E.b1,0.5)*1.3,rbIcon())+at(540,300,pop(t,E.b1+0.2,0.45),stroke('🤯 أغرب رقم',0,0,80,'#FFD54A'));
  s+=at(540,960,pop(t,E.b1n,0.5)*(1+0.03*Math.sin(t*6)),stroke('⁦+1.5⁩ مليار دولار',0,0,104,'#7CFF8A',AR,BG1))+at(540,1110,pop(t,E.b1n+0.3,0.4),stroke('🛠️ ربح صنّاع الألعاب على روبلوكس',0,0,46,'#fff'))+at(540,1180,pop(t,E.b1n+0.5,0.4),txt('بسنة 2025 لحالها',0,0,40,'#B8C0D8'));
  s+=src('Roblox Q4 2025 shareholder letter');return s}
 if(t<E.e1-0.1){s+=heads(t)+title(t,E.b2,'🛠️ صنّاع الألعاب')+baseLine();
  s+=bar(t,E.b2,XA,RB,1,'1.5 مليار دولار','بسنة وحدة (2025)')+bar(t,E.b2n,XB,MC,0.35/1.5,'350 مليون دولار','بـ7 سنين (2014 - 2021)');
  s+=badge(t,E.b2s,XB,1440,'⏳ 7 سنين',MC)+badge(t,E.b2s,XA,1440,'⚡ سنة وحدة',RB);s+=src('Roblox Q4 2025 · Microsoft earnings call 2021');return s}
 s+=at(540,520,pop(t,E.e1,0.5)*1.2,rbIcon())+at(540,280,pop(t,E.e1+0.2,0.45),stroke('🛠️ وجهة صنّاع الألعاب',0,0,70,'#FFD54A'));
 if(t>=E.e1q)s+=at(540,830,pop(t,E.e1q,0.45),stroke('حابب تصير واحد منهم؟',0,0,80,'#fff'));
 if(t>=E.e1p)s+=at(540,1000,pop(t,E.e1p,0.45),`<rect x="-330" y="-60" width="660" height="120" rx="60" fill="${GRN}" stroke="#fff" stroke-width="5"/>`+txt('💡 مش لازم تكون مبرمج!',0,18,52,'#fff'));
 if(t>=E.e1f)s+=at(540,1200,pop(t,E.e1f,0.45)*(1+0.04*Math.sin(t*7)),`<rect x="-300" y="-70" width="600" height="140" rx="70" fill="${RB}" stroke="#fff" stroke-width="6"/>`+txt('🔔 تابعني',0,22,62,'#fff'));
 s+=at(540,1880,1,txt('🎮 اللاعب الذكي',0,0,36,'#8A93AE'));return s}

const CHK=[];IDS.forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach(w=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,—]$/.test(w[0])){CHK.push({w:cur,sp:ln.sp});cur=[]}});if(cur.length)CHK.push({w:cur,sp:ln.sp})});
CHK.forEach((c,i)=>{const l=c.w[c.w.length-1][2];c.end=(i+1<CHK.length&&CHK[i+1].w[0][1]-l<0.45)?CHK[i+1].w[0][1]:l+0.3});
function caps(t){const c=CHK.filter(c=>t>=c.w[0][1]-0.05&&t<c.end).pop();if(!c)return '';const k=c.w.filter(w=>t>=w[1]-0.03).length-1;
 let o='',lat=[];const fl=()=>{if(lat.length){o+=`<span dir="ltr" style="unicode-bidi:isolate">${lat.join(' ')}</span> `;lat=[]}};
 c.w.forEach((w,j)=>{const sp=`<span class="${j===k?'on':''}">${w[0]}</span>`;if(/[A-Za-z]/.test(w[0]))lat.push(sp);else{fl();o+=sp+' '}});fl();
 return `<div class="${c.sp}">${o}</div>`}
function frame(t){document.getElementById('s').innerHTML=scene(t);const c=document.getElementById('cap');c.innerHTML=caps(t);c.style.top='1500px'}

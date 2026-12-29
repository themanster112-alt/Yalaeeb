const W=1080,H=1920;
const ease=x=>{x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)};
const back=(x,s=1.9)=>{x=Math.min(Math.max(x,0),1)-1;return x*x*((s+1)*x+s)+1};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const mix=(a,b,k)=>a+(b-a)*k;
const E=TL.E,L=TL.L,IDS=TL.IDS,FPS=TL.FPS,SEG=TL.SEG;
const NV='#0E1A33',NV2='#1C2C52',GD='#E8B84A',GD2='#F6D77F',RED='#E05A4F',GRN='#4FB06D',INK='#13203D';
const LAT="'DejaVu Sans',sans-serif",AR="'Noto Kufi Arabic','Noto Color Emoji',sans-serif",EM="'Noto Color Emoji'";
const FR='file:///home/user/smartgamer/make1/fr/';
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
function badge(t,t0,x,y,s,col,f=AR){const w=Math.max(300,s.length*30+70);return t<t0?'':at(x,y,pop(t,t0,0.45),`<rect x="${-w/2}" y="-46" width="${w}" height="92" rx="46" fill="${col}" stroke="#fff" stroke-width="5"/>`+txt(s,0,16,44,'#fff',f))}
function src(s){return txt(s,540,1880,28,'#6C7590')}
function baseLine(){return `<rect x="150" y="${BASE}" width="780" height="6" rx="3" fill="#2E3755"/>`}

function card(x,y,w,h,inner,stc='#FFD54A'){return at(x,y,1,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="30" fill="#1F2740" stroke="${stc}" stroke-width="5"/>`+inner)}
function xcross(t,t0){if(t<t0)return '';const k=ease((t-t0)/0.3);return `<line x1="-250" y1="-60" x2="${-250+500*k}" y2="${-60+120*k}" stroke="${RB}" stroke-width="16" stroke-linecap="round"/>`}
function clip(t){const sg=SEG.find(s=>t>=s.t0&&t<s.t1)||(t<SEG[0].t0?null:SEG[SEG.length-1]);if(!sg)return '';const f=Math.max(1,Math.min(sg.cnt,1+Math.floor((t-sg.t0)*30)));
 const w=960,h=434;return at(540,800,pop(t,SEG[0].t0,0.45),`<defs><clipPath id="cc"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="28"/></clipPath></defs><rect x="${-w/2-12}" y="${-h/2-12}" width="${w+24}" height="${h+24}" rx="38" fill="#FFD54A"/><g clip-path="url(#cc)"><image href="${FR}s${sg.n}/${String(f).padStart(5,'0')}.jpg" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/></g>`)}
function scene(t){let s=bg(t);
 if(t<E.d1-0.1){const sw=t>=E.h_make;
  s+=at(540,330,pop(t,0.1,0.45),stroke('بدل ما تلعب…',0,0,84,'#fff'));
  s+=at(540,800,(sw?pop(t,E.h_make,0.45):pop(t,0.3,0.5))*1.0,emo(sw?'🛠️':'🎮',0,90,300));
  if(sw)s+=at(540,1150,pop(t,E.h_make+0.15,0.45),stroke('اعمل لعبتك! 🔥',0,0,96,'#FFD54A'));return s}
 if(t<E.n1-0.1){s+=at(540,720,pop(t,E.d1,0.5)*1.3,rbIcon());
  ['🧑','👦','👧','🧒'].forEach((e,j)=>{const a=j*Math.PI/2+0.4+t*0.3;s+=at(540+300*Math.cos(a),720+260*Math.sin(a),pop(t,E.d_fr+j*0.15,0.4),emo(e,0,40,120))});
  s+=at(540,330,pop(t,E.d_fr,0.45),stroke('العب مع صحابك 🎉',0,0,78,'#fff'));
  if(t>=E.d_money)s+=at(540,1180,pop(t,E.d_money,0.45),stroke('💰 مصدر دخل؟',0,0,90,'#7CFF8A',AR,BG1));return s}
 if(t<E.o1-0.1){s+=at(540,330,pop(t,E.n1,0.45),stroke('🛠️ صنّاع الألعاب على روبلوكس',0,0,58,'#FFD54A'));
  s+=at(540,720,pop(t,E.n_num,0.5)*(1+0.03*Math.sin(t*6)),stroke('⁦+1.5⁩ مليار دولار',0,0,104,'#7CFF8A',AR,BG1))+at(540,840,pop(t,E.n_num+0.3,0.4),txt('أرباحهم بسنة 2025',0,0,44,'#B8C0D8'));
  s+=badge(t,E.n_not,540,1020,'⚠️ مش كلهم بيربحوا',RB);if(t>=E.n_door)s+=at(540,1220,pop(t,E.n_door,0.45),stroke('🚪 بس الباب مفتوح',0,0,74,'#fff'));
  s+=src('Roblox Q4 2025 shareholder letter');return s}
 if(t<E.s1-0.1){s+=at(540,330,pop(t,E.o1,0.45),stroke('استنى شوي… ✋',0,0,84,'#fff'));
  s+=at(540,630,pop(t,E.o_code-0.2,0.45),card(0,0,600,180,txt('💻 برمجة',0,28,84,'#fff'))+xcross(t,E.o_code+0.3));
  s+=at(540,870,pop(t,E.o_des-0.2,0.45),card(0,0,600,180,txt('🎨 تصميم',0,28,84,'#fff'))+xcross(t,E.o_des+0.3));
  if(t>=E.o_no)s+=at(540,1120,pop(t,E.o_no,0.4),`<g transform="rotate(-8)"><rect x="-260" y="-80" width="520" height="160" rx="24" fill="none" stroke="#7CFF8A" stroke-width="10"/>`+txt('مش مهم!',0,30,92,'#7CFF8A')+'</g>');return s}
 if(t<E.t1-0.1){s+=at(540,330,pop(t,E.s1,0.45),stroke('شو أهم إشي؟ 🤔',0,0,80,'#fff'));
  if(t>=E.s_idea){const g=0.6+0.4*Math.sin(t*5);s+=`<circle cx="540" cy="780" r="${260+20*g}" fill="#FFD54A" opacity="${0.12+0.08*g}"/>`+at(540,780,pop(t,E.s_idea,0.5),emo('💡',0,110,330))+at(540,1180,pop(t,E.s_idea+0.2,0.45),stroke('الفكرة!',0,0,120,'#FFD54A'))}return s}
 if(t<SEG[0].t0){s+=at(540,280,pop(t,E.t1,0.45),stroke('3 خطوات بس 👇',0,0,80,'#FFD54A'));
  [['t_1','1','💡 فكرة بسيطة','مش لعبة ضخمة'],['t_2','2','🖥️ Roblox Studio','بتنزّله ببلاش'],['t_3','3','🤖 الذكاء الاصطناعي','بيكتب الكود عنك']].forEach(([k,n,a,b],j)=>{
   if(t>=E[k]-0.1)s+=at(540,560+j*270,pop(t,E[k]-0.1,0.45),card(0,0,860,220,`<circle cx="340" cy="0" r="56" fill="${RB}"/>`+txt(n,340,22,64,'#fff',LAT)+txt(a,-50,-14,58,'#fff')+txt(b,-50,58,40,'#B8C0D8')))});return s}
 if(t<E.e1-0.1){s+=at(540,330,pop(t,SEG[0].t0,0.45),stroke('🎮 ماب «يا لعيب»',0,0,80,'#FFD54A'))+clip(t);
  s+=badge(t,E.p_no,540,1150,'✅ بدون ما أكون مبرمج',GRN);return s}
 s+=at(540,330,pop(t,E.e1,0.45),stroke('شو فكرة لعبتك؟',0,0,96,'#FFD54A'))+at(540,640,pop(t,E.e1+0.2,0.5),emo('💡',0,90,240));
 if(t>=E.e_eval)s+=at(540,900,pop(t,E.e_eval,0.45),card(0,0,780,130,txt('👇 اكتبها، وأنا بقيّمها',0,20,58,'#fff')));
 if(t>=E.e_fol)s+=at(540,1120,pop(t,E.e_fol,0.45)*(1+0.04*Math.sin(t*7)),`<rect x="-300" y="-70" width="600" height="140" rx="70" fill="${RB}" stroke="#fff" stroke-width="6"/>`+txt('🔔 تابعني',0,22,62,'#fff'));
 s+=at(540,1880,1,txt('🎮 اللاعب الذكي',0,0,36,'#8A93AE'));return s}
const CHK=[];IDS.forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach(w=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,—]$/.test(w[0])){CHK.push({w:cur,sp:ln.sp});cur=[]}});if(cur.length)CHK.push({w:cur,sp:ln.sp})});
CHK.forEach((c,i)=>{const l=c.w[c.w.length-1][2];c.end=(i+1<CHK.length&&CHK[i+1].w[0][1]-l<0.45)?CHK[i+1].w[0][1]:l+0.3});
function caps(t){const c=CHK.filter(c=>t>=c.w[0][1]-0.05&&t<c.end).pop();if(!c)return '';const k=c.w.filter(w=>t>=w[1]-0.03).length-1;
 let o='',lat=[];const fl=()=>{if(lat.length){o+=`<span dir="ltr" style="unicode-bidi:isolate">${lat.join(' ')}</span> `;lat=[]}};
 c.w.forEach((w,j)=>{const sp=`<span class="${j===k?'on':''}">${w[0]}</span>`;if(/[A-Za-z]/.test(w[0]))lat.push(sp);else{fl();o+=sp+' '}});fl();
 return `<div class="${c.sp}">${o}</div>`}
function frame(t){document.getElementById('s').innerHTML=scene(t);const c=document.getElementById('cap');c.innerHTML=caps(t);c.style.top='1500px'}

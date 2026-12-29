const W=1080,H=1920;
const ease=x=>{x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)};
const back=(x,s=1.9)=>{x=Math.min(Math.max(x,0),1)-1;return x*x*((s+1)*x+s)+1};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const mix=(a,b,k)=>a+(b-a)*k;
const E=TL.E,L=TL.L,IDS=TL.IDS,FPS=TL.FPS,SEG=TL.SEG;
const NV='#0E1A33',NV2='#1C2C52',GD='#E8B84A',GD2='#F6D77F',RED='#E05A4F',GRN='#4FB06D',INK='#13203D';
const LAT="'DejaVu Sans',sans-serif",AR="'Noto Kufi Arabic','Noto Color Emoji',sans-serif",EM="'Noto Color Emoji'";
const FR='file:///home/user/smartgamer/vs2/fr/';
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

const YP=575,YF=1225,MY=900,SW=940,SH=426;
const PC='#F2B705',FC='#FF6A1A',CC='#7FA650';
const SEC=TL.SEC,OFF=TL.OFF,CNT=TL.CNT;
function secAt(t){let i=0;while(i<SEC.length-2&&t>=SEC[i+1])i++;return i}
const LIVE=[1,0,0,1,1,0,0,0,1,1,0,0];
const ICO=['','🎂','⏱️','🎬','📱','💻','📥','💰','🎧','⚡','👑',''];
function fidx(g,t,i,lag){let f=Math.round((OFF[g][i]+(t-SEC[i]))*30);if(lag)f=Math.floor(f/12)*12;f=((f%CNT[g])+CNT[g])%CNT[g];return f+1}
const FEV=[[0,'B'],[E.r1_f,'F'],[E.r1_p,'P'],[E.r1_t,'B'],[E.r2_p,'P'],[E.r2_f,'F'],[E.r2_y,'B'],[SEC[3],'P'],[E.g_f,'F'],[E.g_w,'P'],[SEC[4],'P'],[E.r3_f,'F'],
 [SEC[5],'P'],[E.c_f,'F'],[E.c_f+3.2,'P'],[SEC[6],'B'],[SEC[7],'B'],[E.r4_p,'P'],[E.r4_f,'F'],[SEC[8],'B'],[E.a1_p,'P'],[SEC[9],'F'],[SEC[10],'F'],[E.v_p,'P'],[SEC[11],'B']];
function focusAt(t){let cur='B',t0=0,prev='B';for(const [a,f] of FEV){if(t>=a&&f!==cur){prev=cur;cur=f;t0=a}}return {cur,prev,k:ease((t-t0)/0.3)}}
function lit(g,fo){const v=f=>(f==='B'||f===g)?1:0;return mix(v(fo.prev),v(fo.cur),fo.k)}
function band(t,t0,txtS,col,dir=1,sub=''){if(t<t0)return '';const k=ease((t-t0)/0.35);
 return `<g transform="translate(${dir*(1-k)*500},0)" opacity="${k}"><rect x="${-SW/2}" y="${SH/2-150}" width="${SW}" height="150" fill="url(#bd)"/>`+
 stroke(txtS,0,SH/2-(sub?70:45),sub?62:66,'#fff',AR,'#000')+(sub?txt(sub,0,SH/2-18,34,col):'')+'</g>'}
function gfx(t,g,i,col){return `<rect x="${-SW/2}" y="${-SH/2}" width="${SW}" height="${SH}" fill="${g==='P'?'#2B2306':'#2E1406'}"/>`+
 `<circle cx="${-200+30*Math.sin(t)}" cy="-30" r="260" fill="${col}" opacity="0.10"/>`+(i===10&&g==='P'?'':emo(i===10?'⚡':(ICO[i]||'🎮'),-30+10*Math.sin(t*2),70,230))}
const CR={P:[E.g_w,E.c_o,E.r4_k],F:[E.r3_ok]};
function phone(t,g,cy,col,name,i,inner,lag=false,dy=0,extra=0){const fo=focusAt(t),l=lit(g,fo);
 const cr=(CR[g]||[]).filter(c=>t>=c);const last=cr.length?cr[cr.length-1]:-9;
 const sk=t>=last&&t<last+0.35?(1-(t-last)/0.35)*12*Math.sin(t*90):0;
 const sc=(0.95+0.05*l)*(1+0.03*(1-ease((t-SEC[i])/0.3)))*(1+extra);
 let screen;
 if(g==='C')screen=`<rect x="${-SW/2}" y="${-SH/2}" width="${SW}" height="${SH}" fill="#151A12"/>`+stroke('?',0,70,240,CC,LAT,'#000');
 else if(LIVE[i]){const z=(i===3&&g==='P'&&t>=E.g_snow)?1+0.25*ease((t-E.g_snow)/1.5):1;
  screen=`<image href="${FR}${g}/${String(fidx(g,t,i,lag)).padStart(5,'0')}.jpg" x="${-SW/2*z}" y="${-SH/2*z}" width="${SW*z}" height="${SH*z}" preserveAspectRatio="xMidYMid slice"/>`}
 else screen=gfx(t,g,i,col);
 let o=`<rect x="${-SW/2-34}" y="${-SH/2-26}" width="${SW+68}" height="${SH+52}" rx="56" fill="#0A0A0C" stroke="${col}" stroke-width="${4+6*l}"/>`+
  `<circle cx="${-SW/2-17}" cy="0" r="7" fill="#222"/>`+
  `<defs><clipPath id="sc${g}"><rect x="${-SW/2}" y="${-SH/2}" width="${SW}" height="${SH}" rx="26"/></clipPath></defs><g clip-path="url(#sc${g})">`+screen+inner+
  `<rect x="${-SW/2}" y="${-SH/2}" width="${SW}" height="${SH}" fill="#000" opacity="${0.55*(1-l)}"/></g>`+
  at(SW/2-150,-SH/2+48,1,`<rect x="-140" y="-32" width="280" height="64" rx="32" fill="${col}"/>`+txt(name,0,13,34,'#111',LAT));
 cr.forEach((c,j)=>{o+=at(-SW/2+10+j*78,-SH/2-14,pop(t,c,0.5),emo('👑',0,28,96),-14+j*8)});
 if(l>0.5)o=`<rect x="${-SW/2-44}" y="${-SH/2-36}" width="${SW+88}" height="${SH+72}" rx="64" fill="${col}" opacity="${0.18*l*(0.7+0.3*Math.sin(t*6))}"/>`+o;
 return at(540+sk,cy+dy,sc,o)}
function midChip(t,t0,s,col,w=460){if(t<t0)return '';return at(540,MY,pop(t,t0,0.45),`<rect x="${-w/2}" y="-50" width="${w}" height="100" rx="50" fill="${col}" stroke="#fff" stroke-width="5"/>`+txt(s,0,18,50,'#fff'))}
function vs(t){const p=1+0.06*Math.sin(t*7);return at(540,MY,p,`<circle r="62" fill="url(#vsg)" stroke="#fff" stroke-width="6"/>`+txt('VS',0,20,58,'#fff',LAT))}
const TT=['👑 مين الملك؟','🎂 مين الأكبر؟','⏱️ الماتش','🎬 الجرافيكس','📱 الجوال','💻 الكمبيوتر','📥 التنزيلات','💰 الفلوس','🌍 ليش منتشرين عنا؟','🌍 ليش منتشرين عنا؟','⚖️ الخلاصة','🔥 الريل الجاي؟'];
function bgV(t){let s=`<defs><linearGradient id="bgv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1A05"/><stop offset="0.5" stop-color="#120E14"/><stop offset="1" stop-color="#2E1205"/></linearGradient>
 <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.45" stop-color="#000" stop-opacity="0.8"/><stop offset="1" stop-color="#000" stop-opacity="0.92"/></linearGradient>
 <linearGradient id="vsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PC}"/><stop offset="1" stop-color="${FC}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#bgv)"/>`;
 for(let i=0;i<26;i++){const x=(i*233)%W,y=(1920-((t*60*(1+i%3)+i*157)%1920));s+=`<circle cx="${x}" cy="${y}" r="${3+i%3}" fill="${i%2?PC:FC}" opacity="0.35"/>`}return s}
function scene(t){const i=secAt(t);let s=bgV(t);
 const newT=i&&TT[i]!==TT[i-1];const tk=newT?ease((t-SEC[i])/0.35):1;
 s+=at(540+(i%2?1:-1)*(1-tk)*600,215,1,stroke(TT[i],0,0,74,i===0||i===10?'#FFD54A':'#fff',AR,'#000'));
 let ip='',iF='',lag=false,dyF=0,cod='',exP=0,exF=0;
 if(i===1){iF=band(t,E.r1_f,'🎂 نزلت 2017',FC,-1);ip=band(t,E.r1_p,'🎂 نزلت 2018',PC,1)}
 if(i===2){ip=band(t,E.r2_p,'👥 100 لاعب · ⏱️ لحد 30 د',PC,1);iF=band(t,E.r2_f,'👥 50 لاعب · ⏱️ حوالي 10 د',FC,-1)}
 if(i===3){ip=band(t,E.g_s,'🎬 جرافيكس واقعي',PC,1);iF=band(t,E.g_f,'🎨 ألوان حلوة… بس أبسط',FC,-1)}
 if(i===4){ip=band(t,SEC[4]+0.3,'📱 بدها جوال قوي 💪',PC,1);lag=t>=E.r3_lag&&t<E.r3_f;
  if(t>=E.r3_sl)ip+=at(300,-110,pop(t,E.r3_sl,0.4),`<rect x="-150" y="-45" width="300" height="90" rx="45" fill="#D7263D"/>`+txt('🐌 لاج!',0,16,46,'#fff'));
  iF=band(t,E.r3_f,'📱 بتشتغل على جوال عادي ✅',FC,-1)}
 if(i===5){ip=band(t,E.c_p,'💻 إلها نسخة رسمية',PC,1);iF=band(t,E.c_f,'⚠️ بس عن طريق محاكي',FC,-1)}
 if(i===6){ip=band(t,E.d1_n,'📥 فوق المليار تحميل',PC,1);iF=band(t,E.d1_n+0.15,'📥 فوق المليار تحميل',FC,-1)}
 if(i===7){const v=10*ease((t-E.r4_n)/1.3);ip=band(t,E.r4_p,t<E.r4_n?'💰 ...':'💰 أكتر من '+Math.round(v)+' مليار دولار',PC,1,'لحد 2023');iF=band(t,E.r4_f,'💰 أول مليار بسنتين',FC,-1,'لحد 2019')}
 if(i===8){ip=band(t,E.a1_s,'🎧 سكواد وفويس شات',PC,1)}
 if(i===9){iF=band(t,E.a2_m,'⚡ ماتش سريع بأي وقت',FC,-1)}
 if(i===10){iF=band(t,E.v_f,'⚡ خفيفة وسريعة',FC,-1);exP=0.04*ease((t-E.v_k)/0.5);exF=-0.06*ease((t-E.v_p)/0.5);
  [['v_1','جرافيكس واقعي'],['v_2','أرباح أكبر'],['v_3','نسخة رسمية عالكمبيوتر']].forEach(([k,lb],j)=>{if(t>=E[k])ip+=at(0,-85+j*105,pop(t,E[k],0.4),stroke('✅ '+lb,0,18,56,'#fff',AR,'#000'))})}
 if(i===11&&t>=E.e1_c){dyF=900*ease((t-E.e1_c)/0.45);const k=ease((t-E.e1_c-0.15)/0.45);cod=phone(t,'C',YF+(1-k)*900,CC,'CALL OF DUTY',i,'')}
 s+=phone(t,'P',YP,PC,'PUBG MOBILE',i,ip,lag,0,exP);
 if(dyF<900)s+=phone(t,'F',YF,FC,'FREE FIRE',i,iF,false,dyF,exF);s+=cod;
 let m='';
 if(i===1)m=midChip(t,E.r1_t,'🤝 تعادل','#3B7DD8');
 if(i===2)m=midChip(t,E.r2_y,'🎯 حسب ذوقك','#7A4FD6',480);
 if(i===3)m=midChip(t,E.g_w,'👑 ببجي','#B88A00');
 if(i===4)m=midChip(t,E.r3_ok,'👑 فري فاير',FC);
 if(i===5)m=midChip(t,E.c_o,'👑 ببجي','#B88A00');
 if(i===6)m=midChip(t,E.d1_t,'🤝 تعادل','#3B7DD8');
 if(i===7)m=midChip(t,E.r4_k,'👑 ببجي','#B88A00');
 if(i===10)m=midChip(t,E.v_k,'👑 ببجي الأقوى','#B88A00',560);
 if(i===11)m=t>=E.e1_f?at(540,MY,pop(t,E.e1_f,0.45)*(1+0.04*Math.sin(t*8)),`<rect x="-260" y="-58" width="520" height="116" rx="58" fill="#D7263D" stroke="#fff" stroke-width="6"/>`+txt('🔔 تابعوني',0,20,56,'#fff')):(t>=E.e1_c?at(540,MY,pop(t,E.e1_c,0.4),`<circle r="62" fill="${CC}" stroke="#fff" stroke-width="6"/>`+emo('⚔️',0,22,62)):'');
 s+=m||vs(t);
 if(i===10&&t>=E.v_k&&t<E.v_k+0.9)s+=(()=>{const k=(t-E.v_k)/0.9;let o='';for(let n=0;n<18;n++){const a=n/18*Math.PI*2,r=80+420*ease(k);o+=`<circle cx="${540+r*Math.cos(a)}" cy="${MY+r*Math.sin(a)}" r="${14*(1-k)+2}" fill="#FFD54A" opacity="${1-k}"/>`}return o})();
 if(i===1)s+=txt('المصدر: ويكيبيديا',540,1880,28,'#8A8F9E');
 if(i===5)s+=txt('Tencent (Gameloop) · Garena',540,1880,28,'#8A8F9E',LAT);
 if(i===6)s+=txt('المصدر: Google Play، 12/2026',540,1880,28,'#8A8F9E');
 if(i===7)s+=txt('Sensor Tower (2023) · Sea Ltd (2019)',540,1880,28,'#8A8F9E',LAT);
 if(i===11)s+=txt('🎮 اللاعب الذكي',540,1880,36,'#B0B4C0');
 return s}

const CHK=[];IDS.forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach(w=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,—]$/.test(w[0])){CHK.push({w:cur,sp:ln.sp});cur=[]}});if(cur.length)CHK.push({w:cur,sp:ln.sp})});
CHK.forEach((c,i)=>{const l=c.w[c.w.length-1][2];c.end=(i+1<CHK.length&&CHK[i+1].w[0][1]-l<0.45)?CHK[i+1].w[0][1]:l+0.3});
function caps(t){const c=CHK.filter(c=>t>=c.w[0][1]-0.05&&t<c.end).pop();if(!c)return '';const k=c.w.filter(w=>t>=w[1]-0.03).length-1;
 let o='',lat=[];const fl=()=>{if(lat.length){o+=`<span dir="ltr" style="unicode-bidi:isolate">${lat.join(' ')}</span> `;lat=[]}};
 c.w.forEach((w,j)=>{const sp=`<span class="${j===k?'on':''}">${w[0]}</span>`;if(/[A-Za-z]/.test(w[0]))lat.push(sp);else{fl();o+=sp+' '}});fl();
 return `<div class="${c.sp}">${o}</div>`}
function frame(t){document.getElementById('s').innerHTML=scene(t);const c=document.getElementById('cap');c.innerHTML=caps(t);c.style.top='1545px'}

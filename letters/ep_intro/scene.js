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
 let o=`<image href="file:///home/user/letters/aseel/k/${clip}/${String(f).padStart(4,'0')}.png" x="0" y="0" width="720" height="1280"/>`;
 const m=mouthAt(t);if(m>0.1){const [mx,my0]=c.mouth[f];const my=my0+4;const h=5+24*m,w=24+8*m;
  o+=`<ellipse cx="${mx}" cy="${my}" rx="38" ry="${16+h*0.45}" fill="${c.skin[f]}" filter="url(#fz)"/>`
   +`<path d="M${mx-w},${my-3} Q${mx},${my+h*1.9} ${mx+w},${my-3} Q${mx},${my+2} ${mx-w},${my-3}Z" fill="#7A2B2B" stroke="#5A1E1E" stroke-width="2.5" stroke-linejoin="round"/>`
   +`<path d="M${mx-w*0.55},${my+h*0.75} Q${mx},${my+h*1.55} ${mx+w*0.55},${my+h*0.75} Q${mx},${my+h*0.45} ${mx-w*0.55},${my+h*0.75}Z" fill="#E8767A"/>`
   +`<path d="M${mx-w*0.8},${my-1} Q${mx},${my+5} ${mx+w*0.8},${my-1}" stroke="#fff" stroke-width="${3+2*m}" fill="none" stroke-linecap="round"/>`}
 return `<g transform="translate(${x-388*sc},${y-1240*sc}) scale(${sc})">${o}</g>`}
const TALK=t=>0.3+pp(t*0.8,2.0);  // explain clip talking segment
let SP=[];{let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<18;i++)SP.push([r()*W,r()*1450,r()*6,10+r()*14])}
function star(x,y,r,c=MU){let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;p+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+','+(y+rr*Math.sin(a)).toFixed(1)}return `<path d="${p}Z" fill="${c}" stroke-linejoin="round"/>`}
function bg(t){let s=`<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${CR}"/><stop offset="1" stop-color="#F6F0D6"/></linearGradient><clipPath id="lc"><circle r="1" transform="scale(0)"/></clipPath><filter id="fz" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5"/></filter></defs><rect width="${W}" height="${H}" fill="url(#bg)"/>`;
 s+=`<circle cx="540" cy="760" r="620" fill="none" stroke="${SG}" stroke-width="5" stroke-dasharray="18 16" opacity="0.6"/>`;
 SP.forEach(([x,y,ph,r])=>{s+=`<g opacity="${0.35+0.3*Math.sin(t*2+ph)}">${star(x,y,r)}</g>`});
 s+=`<rect x="0" y="${H-440}" width="${W}" height="440" fill="#E9E6C4"/><rect x="0" y="${H-440}" width="${W}" height="12" fill="${SG}"/>`;
 return s}
function minilogo(t){return logo(540,115,68,t)}
// ---------- scenes
function s0(t){let s='';const p=pop(t,E.logo0,0.6);s+=at(540,450,p,logo(0,0,270,t));
 s+=aseel('wave',Math.min(0.6+t,5.5),540,1500,0.62,t);return s}
function s1(t){let s=minilogo(t);const p=pop(t,E.name-0.1,0.45);
 if(p>0)s+=at(540,360,p,card(900,250,stroke('المعلمة أسيل حسونة',0,10,78,'#fff')));
 const q=pop(t,E.pill-0.05,0.4);if(q>0)s+=at(540,490,q,`<rect x="-230" y="-48" width="460" height="96" rx="48" fill="${MU}" stroke="${OL}" stroke-width="6"/>`+txt('English Teacher',0,18,50,OL,LAT));
 s+=aseel('explain',TALK(t-SC[1]),540,1500,0.78,t);return s}
function chip(e,label,x,y,p,w=320,h=240){return at(x,y,p,card(w,h,emo(e,0,-15,100)+txt(label,0,85,46,OL)+`<circle cx="${w/2-28}" cy="${-h/2+28}" r="24" fill="#6BAF5B"/><path d="M${w/2-40},${-h/2+28} l9,10 l16,-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`))}
function s2(t){let s=minilogo(t);
 [['😊','سهلة',E.c1,190],['🎉','ممتعة',E.c2,540],['👌','بدون تعقيد',E.c3,890]].forEach(([e,l,a,x],i)=>{const p=pop(t,a-0.06,0.4);if(p>0)s+=chip(e,l,x,400+Math.sin(t*3+i)*6,p)});
 s+=aseel('explain',TALK(t-SC[2]),540,1500,0.78,t);return s}
function s3(t){let s='';const lt=t-SC[3];const p=pop(t,SC[3]+0.1,0.5);s+=at(540,500,p,logo(0,0,280,t));
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*0.5,r=340+Math.sin(t*3+i)*20;s+=`<g opacity="${p>0?0.9:0}">${star(540+r*Math.cos(a),500+r*Math.sin(a),18+6*Math.sin(t*4+i))}</g>`}
 s+=aseel('explain',2.6+Math.min(lt,2.6)*0.8,540,1500,0.55,t);return s}
function gcard(e,title,ex,x,y,p,on){return at(x,y,p*(on?1.05:1),card(430,480,emo(e,0,-95,120)+txt(title,0,55,54,OL,title.match(/[A-Za-z]/)?LAT:AR)+ex,'#fff',on?14:8,on?MU:OL))}
function s4(t){let s=minilogo(t);const fo=clamp(1-(t-(E.k1-0.3))/0.35);if(fo>0)s+=`<g opacity="${fo}">`+stroke('شو رح نتعلّم؟',540,430,90,MU)+aseel('explain',2.7+pp((t-SC[4])*0.6,2.4),540,1500,0.7,t)+`</g>`;const pos=[[300,520],[780,520],[300,1060],[780,1060]];const ts=[E.k1,E.k2,E.k3,E.k4];const cur=ts.filter(a=>t>=a-0.05).length-1;
 const C=[['🔤','Phonics',txt('A says /a/',0,150,48,MU,LAT)],['📖','قراءة',txt('c · a · t → cat',0,150,46,MU,LAT)],['🍎','مفردات',txt('apple',0,150,52,MU,LAT)],['✏️','أخطاء شائعة',txt('❌ I am agree',0,135,36,'#C0392B',LAT)+txt('✅ I agree',0,185,40,'#3C8D3C',LAT)]];
 C.forEach(([e,ti,ex],i)=>{const p=pop(t,ts[i]-0.06,0.45);if(p>0)s+=gcard(e,ti,ex,pos[i][0],pos[i][1]+Math.sin(t*2+i)*4,p,i===cur)});return s}
function s5(t){let s=minilogo(t);
 [['🎮','ألعاب',E.g1,190],['🏆','تحديات',E.g2,540],['🚀','مهارات',E.g3,890]].forEach(([e,l,a,x],i)=>{const p=pop(t,a-0.06,0.4);if(p>0)s+=chip(e,l,x,420+Math.sin(t*3+i)*6,p)});
 s+=aseel('explain',2.8+pp((t-SC[5])*0.6,2.4),540,1500,0.7,t);return s}
function s6(t){let s=minilogo(t);
 const x=pop(t,E.x-0.05,0.4);if(x>0){s+=at(540,300,x,card(520,110,txt('يحفظ وبس',40,20,52,'#8A8A8A')+emo('❌',-190,22,60),'#fff',6,'#B9B9B9'));if(t>E.s1-0.1)s+=`<line x1="${540-230}" y1="295" x2="${540+230}" y2="305" stroke="#C0392B" stroke-width="10" stroke-linecap="round" opacity="${clamp((t-E.s1+0.1)/0.2)}"/>`}
 [['💡','يفهم',E.s1,860],['📖','يقرأ',E.s2,540],['💬','يستخدم',E.s3,220]].forEach(([e,l,a,xx],i)=>{const p=pop(t,a-0.06,0.4);if(p>0){s+=chip(e,l,xx,530,p,290,220);if(i<2&&t>a+0.2)s+=txt('←',xx-160,545,60,MU,LAT)}});
 s+=aseel('explain',TALK(t-SC[6]),540,1500,0.6,t);return s}
function s7(t){let s=minilogo(t);
 [['🎒','طالب من الصفر',E.p1,300],['👪','أم أو أب',E.p2,780]].forEach(([e,l,a,x],i)=>{const p=pop(t,a-0.06,0.45);if(p>0)s+=at(x,430+Math.sin(t*3+i)*5,p,card(430,330,emo(e,0,-30,120)+txt(l,0,110,50,OL)))});
 const o=pop(t,E.ok-0.05,0.45);if(o>0)s+=at(540,720,o,`<rect x="-390" y="-62" width="780" height="124" rx="62" fill="#6BAF5B" stroke="${OL}" stroke-width="6"/>`+txt('✅ إنتو بالمكان المناسب!',0,20,54,'#fff'));
 s+=aseel('explain',TALK(t-SC[7]),540,1500,0.55,t);return s}
function s8(t){let s=minilogo(t);
 const p=pop(t,E.f1-0.05,0.45);if(p>0){const b=1+0.05*Math.sin(t*6);s+=at(540,360,p*b,`<rect x="-300" y="-80" width="600" height="160" rx="80" fill="#1877F2" stroke="${OL}" stroke-width="6"/>`+txt('👍 تابعوني',0,30,78,'#fff'))}
 const q=pop(t,E.f2-0.05,0.45);if(q>0)s+=at(540,580,q,card(700,130,txt('💬 احكولي شو الصعوبات؟',0,22,52,OL)));
 s+=aseel('wave',1.0+(t-SC[8]),540,1500,0.62,t);return s}
function s9(t){let s='';const lt=t-SC[9];const p=pop(t,SC[9]+0.1,0.6);s+=at(540,470,p,logo(0,0,290,t));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;const c=[MU,OL,PK,'#8FB573'][i%4];s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${c}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('explain',6.0+pp(lt,1.95),540,1500,0.6,t);return s}
const SCN=[s0,s1,s2,s3,s4,s5,s6,s7,s8,s9];
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
CH.forEach((c,i)=>{c.end=(i+1<CH.length&&CH[i+1][0][1]-c[c.length-1][2]<0.5)?CH[i+1][0][1]:c[c.length-1][2]+0.3});
function caps(t){const c=CH.find(c=>t>=c[0][1]-0.05&&t<c.end);if(!c)return '';const k=c.filter(w=>t>=w[1]-0.03).length-1;
 const sp=c.map((w,j)=>`<span class="${j===k?'on':''}"${/[A-Za-z]/.test(w[0])?' dir="ltr"':''}>${w[0]}</span>`).join(' ');return c.every(w=>/[A-Za-z]/.test(w[0]))?`<div style="direction:ltr">${sp}</div>`:sp}
function frame(t){let s=bg(t);const k=SC.filter(a=>t>=a).length-1;
 if(k>0&&t-SC[k]<0.3){const q=ease((t-SC[k])/0.3);s+=`<g opacity="${1-q}" transform="translate(540,900) scale(${1-0.3*q}) translate(-540,-900)">${SCN[k-1](t)}</g><g opacity="${q}">${SCN[k](t)}</g>`}
 else s+=SCN[k](t);
 document.getElementById('s').innerHTML=s;document.getElementById('cap').innerHTML=caps(t)}

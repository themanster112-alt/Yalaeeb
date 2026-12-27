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
const G=(s,c)=>`<tspan fill="${c}">${s}</tspan>`;
function scard(html,x,y,p,w=980,size=46,bc=OL,h=130){return p<=0?'':at(x,y,p,card(w,h,sent(html,0,size*0.36,size),'#fff',8,bc))}
function head(inner,p,bc,n,t0,t){let o='';if(p<1){const q=pop(t,t0,0.4)*(p>0?1-ease(p):1);if(q>0)o+=at(540,330,q,`<circle r="85" fill="${bc}" stroke="${OL}" stroke-width="7"/>`+txt(String(n),0,40,110,'#fff',LAT))}return o+(p<=0?'':at(540,330,p,card(520,190,inner,'#fff',10,bc)))}
// it's / its drawn letter by letter so the apostrophe position is known
function word(apo,x,y,size,col=OL,ring=0,t=0){const wd={i:0.30,t:0.40,a:0.46,s:0.58};const parts=apo?['i','t','a','s']:['i','t','s'];const tot=parts.reduce((a,c)=>a+wd[c],0)*size;let cx=x-tot/2,o='',ax=0;
 parts.forEach(c=>{const w=wd[c]*size;const ch=c==='a'?"'":c;const cc=c==='a'?(ring>0?RED:col):col;o+=`<text x="${cx+w/2}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" fill="${cc}">${ch}</text>`;if(c==='a')ax=cx+w/2;cx+=w});
 if(apo&&ring>0){const r=size*0.25;const p=ease(ring);o+=`<circle cx="${ax}" cy="${y-size*0.6}" r="${r*(1+0.06*Math.sin(t*8))}" fill="none" stroke="${RED}" stroke-width="${size*0.07}" stroke-dasharray="${2*Math.PI*r*p} 999" transform="rotate(-90 ${ax} ${y-size*0.6})"/>`}
 return o}
function xmark(x,y,p){return p<=0?'':at(x,y,p,`<circle r="62" fill="${RED}" stroke="${OL}" stroke-width="7"/>`+txt('✗',0,30,86,'#fff',LAT))}
function okmark(x,y,p){return p<=0?'':at(x,y,p,emo('✅',0,30,100))}
function dogPic(t){const w=Math.sin(t*10)*6;return `<g transform="rotate(${w} 0 140)">${emo('🐕',0,60,230)}</g>`+[0,1,2].map(k=>`<path d="M${125+k*14},${-10-k*20} q14,${-8} 22,0" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round" opacity="${0.5+0.5*Math.sin(t*14+k)}"/>`).join('')}
function catPic(t){const b=Math.abs(Math.sin(t*6))*10;return `<ellipse cx="60" cy="95" rx="110" ry="28" fill="#E05A4F" stroke="${OL}" stroke-width="6"/><ellipse cx="60" cy="80" rx="90" ry="16" fill="#C8955A"/>`+`<g transform="translate(-40,${b})">${emo('🐈',0,60,200)}</g>`}
// ---- scenes
let _cv;function MW(str,size){if(!_cv)_cv=document.createElement('canvas').getContext('2d');_cv.font=`800 ${size}px ${LAT}`;return _cv.measureText(str).width}
const INK=OL,M2=t=>TL.mouth2[Math.floor(t*TL.FPS)]||0;
// ---- a drawn person (bust). o: skin, hair, style, shirt, eye
function person(o,x,y,s,t,talk,extra=''){const m=talk?M2(t):0;const bob=Math.sin(t*2.2+x)*3-m*3;const sk=o.skin,hr=o.hair;let g='';
 g+=`<path d="M-150,170 C-150,60 -100,20 0,20 C100,20 150,60 150,170Z" fill="${o.shirt}" stroke="${INK}" stroke-width="6"/>`;
 g+=`<rect x="-28" y="-30" width="56" height="60" fill="${sk}" stroke="${INK}" stroke-width="5"/>`;
 if(o.style==='long')g+=`<path d="M-100,-150 C-120,-40 -110,40 -70,60 L70,60 C110,40 120,-40 100,-150Z" fill="${hr}" stroke="${INK}" stroke-width="5"/>`;
 g+=`<ellipse cx="0" cy="-110" rx="92" ry="102" fill="${sk}" stroke="${INK}" stroke-width="6"/>`;
 if(o.style==='long')g+=`<path d="M-98,-120 C-100,-210 -40,-225 0,-222 C60,-225 105,-195 98,-120 C70,-170 20,-178 -10,-165 C-40,-180 -80,-160 -98,-120Z" fill="${hr}" stroke="${INK}" stroke-width="5"/>`;
 else if(o.style==='bun')g+=`<circle cx="0" cy="-222" r="38" fill="${hr}" stroke="${INK}" stroke-width="5"/><path d="M-96,-110 C-104,-200 -40,-222 0,-220 C60,-222 104,-190 96,-110 C80,-160 30,-172 0,-170 C-40,-172 -84,-160 -96,-110Z" fill="${hr}" stroke="${INK}" stroke-width="5"/>`;
 else if(o.style==='kid')g+=`<path d="M-95,-120 C-100,-205 -30,-222 10,-218 C70,-215 102,-180 94,-120 C80,-150 50,-160 30,-150 L20,-175 L0,-150 C-30,-160 -70,-150 -95,-120Z" fill="${hr}" stroke="${INK}" stroke-width="5"/>`;
 else g+=`<path d="M-94,-125 C-96,-200 -40,-218 0,-216 C55,-218 98,-195 94,-125 C80,-165 40,-175 0,-172 C-40,-175 -80,-165 -94,-125Z" fill="${hr}" stroke="${INK}" stroke-width="5"/>`;
 const ey=o.wide?1.25:1;[-1,1].forEach(sg=>{const ex=sg*36;g+=`<ellipse cx="${ex}" cy="-115" rx="${15*ey}" ry="${19*ey}" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="${ex+(o.look||0)*5}" cy="-113" r="9" fill="${INK}"/><path d="M${ex-18},${-148-(o.brow||0)*8} L${ex+18},${-148-(o.brow||0)*8+(o.sad?sg*6:0)}" stroke="${hr}" stroke-width="8" stroke-linecap="round"/>`});
 g+=`<circle cx="-58" cy="-78" r="12" fill="#F28B82" opacity="0.45"/><circle cx="58" cy="-78" r="12" fill="#F28B82" opacity="0.45"/>`;
 g+=m>0.08?`<ellipse cx="0" cy="-55" rx="${22+m*5}" ry="${5+m*18}" fill="#7A1F1F" stroke="${INK}" stroke-width="4"/>`:o.sad?`<path d="M-20,-50 Q0,-62 20,-50" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`:`<path d="M-24,-60 Q0,-40 24,-60" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
 return `<g transform="translate(${x},${y+bob}) scale(${s})">${g}${extra}</g>`}
const P={girl:{skin:'#F2C29B',hair:'#6B3E26',style:'long',shirt:'#F48FB1'},friend:{skin:'#C68B59',hair:'#2B1B12',style:'bun',shirt:'#80CBC4'},
 man:{skin:'#E0AC7E',hair:'#3B2A1E',style:'short',shirt:'#90A4AE'},boy:{skin:'#F2C29B',hair:'#A0522D',style:'kid',shirt:'#FFB74D'},
 woman:{skin:'#F5D0B0',hair:'#C9A06A',style:'bun',shirt:'#9575CD'},kid2:{skin:'#C68B59',hair:'#2B1B12',style:'long',shirt:'#FFD54F'}};
// ---- cinema screen
function screen(inner,p,t,sub,subOn){if(p<=0)return '';let o=`<rect x="-490" y="-330" width="980" height="660" rx="30" fill="#1E1E1E" stroke="${INK}" stroke-width="8"/>`;
 for(let i=0;i<14;i++){o+=`<rect x="${-460+i*68}" y="-318" width="34" height="18" rx="4" fill="#FEF8E8" opacity="0.85"/><rect x="${-460+i*68}" y="300" width="34" height="18" rx="4" fill="#FEF8E8" opacity="0.85"/>`}
 o+=`<defs><clipPath id="vp"><rect x="-450" y="-285" width="900" height="570" rx="14"/></clipPath></defs><g clip-path="url(#vp)">${inner}</g>`;
 if(subOn){const w=Math.max(380,MW(sub,40)+60);o+=`<rect x="${-w/2}" y="196" width="${w}" height="66" rx="10" fill="#000" opacity="0.85"/>`+`<text x="0" y="242" font-family="${LAT}" font-weight="800" font-size="40" text-anchor="middle" fill="#FFE14D">${sub}</text>`}
 return at(540,600,p,o)}
function clapper(t,t0,n){const lt=t-t0;if(lt<0||lt>1.3)return '';const snap=lt<0.45?-35*(1-ease(lt/0.45)):0;const sc=lt<0.2?back(lt/0.2):lt>1.0?1-ease((lt-1.0)/0.3):1;
 return at(540,600,sc,`<g transform="translate(-170,-60) rotate(${snap} 0 0)"><rect x="0" y="-50" width="340" height="50" fill="#fff" stroke="${INK}" stroke-width="6"/>${[0,1,2,3].map(i=>`<path d="M${20+i*80},-50 L${60+i*80},-50 L${40+i*80},0 L${i*80},0Z" fill="${INK}"/>`).join('')}</g><rect x="-170" y="-60" width="340" height="220" rx="12" fill="#2B2B2B" stroke="${INK}" stroke-width="6"/>`+txt(`Scene ${n}`,0,70,70,'#fff',LAT))}
// ---- scene backgrounds
function bgS1(t){return `<rect x="-450" y="-285" width="900" height="570" fill="#FCE4EC"/><rect x="-450" y="150" width="900" height="140" fill="#F8BBD0"/>`+`<rect x="250" y="-220" width="140" height="170" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M270,-80 L320,-150 L370,-80Z" fill="#81C784"/>`+
 person(P.girl,-150,90,1,t,true)+person({...P.friend,look:-1,brow:1},170,100,0.95,t,false,`<path d="M-120,-120 C-160,-130 -170,-60 -130,-50" fill="none" stroke="${INK}" stroke-width="6"/>`)+txt('🤫',-20,-150,60,INK)}
function bgS2(t){const r=(t*120)%60;let o=`<rect x="-450" y="-285" width="900" height="570" fill="#E3EEF5"/><rect x="-450" y="140" width="900" height="150" fill="#8D6E63" stroke="${INK}" stroke-width="5"/>`;
 o+=person({...P.man,sad:true,brow:-0.5},0,110,1,t,true,`<g transform="translate(95,-40) rotate(-15)"><rect x="-30" y="-30" width="60" height="60" rx="8" fill="#fff" stroke="${INK}" stroke-width="4"/></g>`);
 o+=`<g transform="translate(0,-215)"><ellipse cx="-50" cy="0" rx="70" ry="40" fill="#90A4AE" stroke="${INK}" stroke-width="5"/><ellipse cx="40" cy="-10" rx="80" ry="48" fill="#90A4AE" stroke="${INK}" stroke-width="5"/>`+[-70,-20,30,80].map((x,i)=>`<path d="M${x},${45+(r+i*15)%60} l-6,18" stroke="#4FC3F7" stroke-width="6" stroke-linecap="round"/>`).join('')+'</g>';
 return o+txt('🤧',-260,-60,80,INK)+txt('☕',300,120,70,INK)}
function bgS3(t){let o=`<rect x="-450" y="-285" width="900" height="570" fill="#FFF3E0"/><rect x="-60" y="-250" width="470" height="380" rx="14" fill="#B3E5FC" stroke="${INK}" stroke-width="7"/><rect x="40" y="40" width="260" height="40" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
 o+=txt('👟',170,25,150,INK)+`<g transform="translate(330,-150) rotate(${8*Math.sin(t*3)})"><rect x="-80" y="-36" width="160" height="72" rx="10" fill="${RED}" stroke="${INK}" stroke-width="5"/><text x="0" y="16" font-family="${LAT}" font-weight="800" font-size="46" text-anchor="middle" fill="#fff">$999</text></g>`;
 return o+person({...P.boy,wide:true,brow:1,look:1},-250,120,1,t,true)}
function bgS4(t){let o=`<rect x="-450" y="-285" width="900" height="570" fill="#4A148C"/><path d="M-450,-285 L-250,-285 C-260,-100 -300,100 -450,290Z M450,-285 L250,-285 C260,-100 300,100 450,290Z" fill="#C62828" stroke="${INK}" stroke-width="6"/><rect x="-450" y="200" width="900" height="90" fill="#8D6E63"/>`;
 o+=`<ellipse cx="0" cy="-200" rx="260" ry="40" fill="#FFF59D" opacity="0.25"/>`;
 return o+person({...P.kid2,brow:0.5},120,140,0.85,t,false)+person(P.woman,-120,110,1,t,true)+txt('⭐',300,-180,70,INK)}
const SB=[bgS1,bgS2,bgS3,bgS4];
const ID=[['Come on, spill the beans!','Spill the beans','Tell me the secret','احكيلي السر 🤫'],["Sorry, I'm feeling under the weather today.",'Under the weather',"I'm sick",'تعبان شوي 🤒'],
 ['Wow! These shoes cost an arm and a leg!','Cost an arm and a leg','Very expensive','غالي كتير 💸'],["It's your big day. Break a leg!",'Break a leg','Good luck!','بالتوفيق 🍀']];
function chip(lab,col,text,y,p){if(p<=0)return '';return at(540,y,p,`<rect x="-470" y="-62" width="940" height="124" rx="24" fill="#fff" stroke="${col}" stroke-width="8"/><rect x="-450" y="-38" width="210" height="76" rx="18" fill="${col}"/>`+txt(lab,-345,14,40,'#fff',LAT)+sent(text,115,16,Math.min(54,1150/text.length)))}
function idiom(n){return t=>{let s=minilogo(t);const t0=SC[n+1];const [sub,idm,bas,ar]=ID[n-1];
 const sp=pop(t,t0+0.2,0.4);if(sp>0)s+=pill(`🎬 Scene ${n}`,540,190,sp,INK,'#fff',330,90,46,LAT);
 const v=t>=E['s'+n]-0.35?ease((t-E['s'+n]+0.35)/0.35):0;
 s+=screen(`<g opacity="${v}">${SB[n-1](t)}</g>`+(v<1?`<rect x="-450" y="-285" width="900" height="570" fill="#111" opacity="${1-v}"/>`:''),pop(t,t0+0.05,0.45),t,sub,t>=E['s'+n]);
 s+=clapper(t,t0+0.15,n);
 s+=chip('IDIOM',BL,idm,1040,pop(t,E['a'+n]-0.05,0.45));
 s+=chip('BASIC',RED,bas,1200,pop(t,E['b'+n]+0.25,0.45));
 const r=pop(t,E['r'+n]+0.2,0.45);if(r>0)s+=pill(ar,540,1355,r,MU,INK,440,100,50);
 if(n===4&&t>=E.r4+1.6){const k=pop(t,E.r4+1.6,0.4);s+=at(880,1355,k,txt('🦵❌😂',0,30,70,INK))}
 return s}}
function sh(t){let s=minilogo(t);const p=pop(t,0.3,0.5);s+=screen(`<rect x="-450" y="-285" width="900" height="570" fill="#2B2B2B"/>`+txt('🍿',-230,60,170,INK)+txt('❓',230,60,170,INK),p,t,'',false);
 s+=clapper(t,0.5,'?').replace('Scene ?','');const q=pop(t,1.2,0.45);if(q>0)s+=pill('🎬 شو يعني؟',540,1080,q*(1+0.04*Math.sin(t*6)),RED,'#fff',420,115,56);return s}
function s0(t){let s='';s+=at(540,400,pop(t,SC[1]+0.1,0.6),logo(0,0,230,t));const p=pop(t,E.ser+0.2,0.45);if(p>0)s+=pill('🎬 احكيها متل الأفلام!',540,780,p,INK,'#fff',640,130,54);
 s+=aseel('wave',Math.min(0.6+t-SC[1],5.5),540,1500,0.58,t);return s}
function sC(t){let s=minilogo(t);const p=pop(t,E.c1,0.45);if(p>0)s+=pill('⚡ تحدّي!',540,250,p*(1+0.04*Math.sin(t*6)),RED,'#fff',380,115,56);
 const q=pop(t,E.c1+1.0,0.45);if(q>0)s+=at(540,470,q,card(900,170,txt('📝 صاحبك عنده امتحان بكرا',0,18,54,INK),'#fff',9,MU));
 ID.forEach(([a,idm],i)=>{const c=pop(t,E.c1+2.4+i*0.25,0.4);if(c<=0)return;s+=at(i%2?790:290,690+Math.floor(i/2)*150,c,card(440,120,sent(idm,0,14,Math.min(42,640/idm.length)),'#fff',7,BL))});
 for(let i=0;i<3;i++){const t0=E.cd+i;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1120,back(r/0.35)*(1.1-0.2*r),`<circle r="100" fill="${MU}" stroke="${INK}" stroke-width="8"/>`+txt(String(3-i),0,50,140,'#fff',LAT))}}
 if(t>=E.cd+3)s+=at(540,1120,pop(t,E.cd+3,0.4)*(1+0.05*Math.sin(t*6)),emo('🤔',0,45,140));
 const cm=pop(t,E.cm-0.05,0.45);if(cm>0)s+=pill('💬 اكتبولنا بالتعليقات',540,1320,cm,BL,'#fff',640,110,50);return s}
function s5(t){let s=minilogo(t);const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 Follow',300,420,f*(1+0.04*Math.sin(t*6)),BL,'#fff',420,130,64,LAT);
 const h=pop(t,E.shr-0.05,0.45);if(h>0)s+=pill('↗️ شاركوا الفيديو',780,420,h,GRN,'#fff',440,130,48);
 s+=aseel('explain',TALK(t-SC[7]),540,1500,0.6,t);return s}
function s6(t){let s='';const lt=t-SC[8];s+=at(540,420,pop(t,SC[8]+0.1,0.6),logo(0,0,240,t));
 const b=pop(t,E.bye+0.1,0.45);if(b>0)s+=at(540,770,b,stroke('Bye! 👋',0,30,110,MU,LAT));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('wave',1.0+lt,540,1500,0.56,t);return s}
const SCN=[sh,s0,idiom(1),idiom(2),idiom(3),idiom(4),sC,s5,s6];
const PUNCH=['E1'].map(i=>L[i].st-0.1);
function zoomEnv(t){let e=0;PUNCH.forEach(p=>{const d=t-p;if(d<0||d>1.6)return;const v=d<0.3?ease(d/0.3):d<0.9?1:1-ease((d-0.9)/0.7);e=Math.max(e,v)});return e}
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0].replace(/^Hmm…?,?$/,'____'),ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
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

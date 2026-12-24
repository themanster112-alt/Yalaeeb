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
const IMG='file:///home/user/letters/sv_e/img/';
function pill(label,x,y,p,fill,col='#fff',w=560,h=110,size=54,font=AR){return at(x,y,p,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt(label,0,size*0.36,size,col,font))}
function eh(x,y,p,size=60,fill=GRN,lab='/ɛ/'){return at(x,y,p,`<rect x="${-size*1.3}" y="${-size*0.8}" width="${size*2.6}" height="${size*1.6}" rx="${size*0.8}" fill="${fill}" stroke="${OL}" stroke-width="6"/>`+txt(lab,0,size*0.36,size,'#fff',LAT))}
// word with the first e (the /ɛ/ one) in red
function hl(w,x,y,size,col=OL){let done=false;return `<text x="${x}" y="${y}" font-family="${LAT}" font-weight="800" font-size="${size}" text-anchor="middle" direction="ltr">`+[...w].map(c=>{const r=!done&&/[eE]/.test(c);if(r)done=true;return `<tspan fill="${r?RED:col}">${c}</tspan>`}).join('')+'</text>'}
function tile(l,x,y,p,fill,col='#fff',s=150){return at(x,y,p,`<rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" rx="${s*0.22}" fill="${fill}" stroke="${OL}" stroke-width="7"/>`+txt(l,0,s*0.3,s*0.72,col,LAT))}
// ---- drawn pictures
function redPic(){return `<path d="M0,-88 C30,-90 34,-58 60,-62 C92,-66 96,-30 78,-10 C98,6 104,40 72,50 C60,82 22,70 6,86 C-18,100 -40,70 -64,72 C-96,74 -100,40 -82,22 C-104,4 -96,-34 -66,-36 C-62,-70 -30,-86 0,-88Z" fill="${RED}" stroke="#9E2B28" stroke-width="5"/><circle cx="100" cy="-60" r="12" fill="${RED}"/><circle cx="-110" cy="58" r="9" fill="${RED}"/><circle cx="96" cy="74" r="7" fill="${RED}"/><ellipse cx="-24" cy="-30" rx="22" ry="12" fill="#fff" opacity="0.35"/>`}
function panPic(){return `<rect x="70" y="-14" width="150" height="28" rx="14" fill="#5B3A22" stroke="#2E1D10" stroke-width="5"/><ellipse cx="-40" cy="6" rx="118" ry="72" fill="#3B3F45" stroke="#1E2126" stroke-width="6"/><ellipse cx="-40" cy="0" rx="96" ry="54" fill="#5A6069"/><ellipse cx="-70" cy="-16" rx="34" ry="12" fill="#fff" opacity="0.25"/>`}
function picOf(w){if(w==='red')return redPic();if(w==='pan')return panPic();return `<image href="${IMG}${w}.png" x="-200" y="-160" width="400" height="200"/>`}
function wcard(w,p,x,y,s=1,brd=OL,sw=8,word=true){const pic=(w==='red'||w==='pan')?`<g transform="translate(0,-60) scale(0.95)">${picOf(w)}</g>`:picOf(w);return at(x,y,p*s,card(440,350,pic+(word?hl(w,0,125,Math.min(90,700/w.length)):''),'#fff',sw,brd))}
// ---- the egg
function eggPath(){return 'M0,-150 C80,-150 122,-30 122,40 C122,122 70,162 0,162 C-70,162 -122,122 -122,40 C-122,-30 -80,-150 0,-150Z'}
const ZP=[[-122,20],[-80,-6],[-44,22],[-8,-8],[28,20],[64,-8],[100,18],[122,0]];const ZLINE='M'+ZP.map(p=>p.join(',')).join(' L');const ZREV=ZP.slice().reverse().map(p=>'L'+p.join(',')).join(' ');
function eggBody(){let o=`<path d="${eggPath()}" fill="#FFFFFF" stroke="${OL}" stroke-width="7"/>`;[[-40,-70],[30,-40],[-55,40],[50,70],[5,110],[-20,-10]].forEach(([x,y],i)=>{o+=`<ellipse cx="${x}" cy="${y}" rx="${8+i%3*3}" ry="${6+i%2*3}" fill="#E9D6B4"/>`});return o+`<ellipse cx="-45" cy="-60" rx="20" ry="34" fill="#fff" opacity="0.7"/>`}
let EGID=0;
function egg(t,tc,x,y,s,inner,id){ // tc = crack time; inner = what pops out
 const lt=t-tc;let o='';
 if(lt<0){const sh=lt>-1.0?Math.sin(t*38)*10*ease((lt+1.0)/0.4):Math.sin(t*2+id)*2;const bob=lt>-1.0?Math.abs(Math.sin(t*19))*-8:0;
  o=`<g transform="translate(0,${bob}) rotate(${sh})">${eggBody()}${lt>-0.35?`<path d="${ZLINE}" fill="none" stroke="${OL}" stroke-width="5" opacity="${ease((lt+0.35)/0.2)}"/>`:''}</g>`;
  return at(x,y,s,o)}
 const cid='eg'+id;
 o+=`<defs><clipPath id="${cid}t"><path d="M-200,-220 L200,-220 L200,0 ${ZREV} L-200,20Z"/></clipPath><clipPath id="${cid}b"><path d="M-200,400 L200,400 L200,0 ${ZREV} L-200,20Z"/></clipPath></defs>`;
 const k=ease(lt/0.4);const op=1-ease((lt-0.12)/0.35);
 if(op>0){o+=`<g opacity="${op}" transform="translate(${-150*k},${-170*k}) rotate(${-40*k})"><g clip-path="url(#${cid}t)">${eggBody()}</g></g>`;
  o+=`<g opacity="${op}" transform="translate(${130*k},${160*k}) rotate(${30*k})"><g clip-path="url(#${cid}b)">${eggBody()}</g></g>`}
 const ip=pop(t,tc+0.05,0.5);if(ip>0)o+=at(0,0,ip,inner);
 return at(x,y,s,o)}
// ---- scenes
function sh(t){let s=minilogo(t);const p=pop(t,E.hk,0.45);if(p>0)s+=pill('❓ شو الصوت؟',540,300,p,RED,'#fff',520,110,56);
 const tc=E.egg0+0.35;s+=egg(t,tc,540,780,1.9*pop(t,E.hk+0.2,0.5),tile('e',0,0,1,'#fff',RED,200),1);
 const q=pop(t,E.today+0.2,0.45);if(q>0)s+=eh(540,1240,q*(1+0.05*Math.sin(t*6)),80);return s}
function s0(t){let s='';const p=pop(t,E.logo0,0.6);s+=at(540,450,p,logo(0,0,270,t));s+=aseel('wave',Math.min(0.6+t-SC[1],5.5),540,1500,0.62,t);return s}
function s1(t){let s=minilogo(t);const p=pop(t,SC[2]+0.3,0.45);if(p>0)s+=pill('2️⃣ الحلقة التانية',540,290,p,MU,OL,520,110,52);
 const lt=t-SC[2];let d='M140,760';for(let i=1;i<5;i++)d+=` Q${140+(i-0.5)*200},${i%2?620:900} ${140+i*200},760`;
 s+=`<path d="${d}" fill="none" stroke="${SG}" stroke-width="14" stroke-dasharray="4 26" stroke-linecap="round" opacity="${Math.min(1,lt*2)}"/>`;
 ['a','e','i','o','u'].forEach((l,i)=>{const q=pop(t,SC[2]+0.6+i*0.3,0.4);if(q<=0)return;const on=i===1&&t>=E.eE-0.1;s+=tile(l,140+i*200,760,q*(on?1.12+0.05*Math.sin(t*6):0.9),i===0?GRN:on?MU:'#fff',i===0||on?'#fff':i===1?OL:'#B9B59B',150);
  if(i===0)s+=at(140,660,q,emo('✅',0,0,70))});
 const st=pop(t,E.eE-0.1,0.4);if(st>0)s+=at(340,590,st,emo('📍',0,0,90));
 const v=pop(t,E.svs-0.1,0.5);if(v>0)s+=at(540,1080,v,stroke('Short Vowel',0,0,110,MU,LAT)+stroke('Sounds',0,130,110,MU,LAT));return s}
function s2(t){let s=minilogo(t);const a=pop(t,SC[3]+0.3,0.5);if(a>0)s+=at(540,460,a*(1+0.04*Math.sin(t*3)),`<rect x="-260" y="-190" width="520" height="380" rx="60" fill="#fff" stroke="${OL}" stroke-width="10"/>`+txt('E e',0,95,250,RED,LAT));
 const n=pop(t,E.nm-0.05,0.45);if(n>0)s+=at(290,830,n,card(420,230,txt('اسم الحرف',0,-45,46,OL)+txt('E',0,45,90,MU,LAT)+txt('/iː/',0,95,44,OL,LAT),'#EEEAD3'));
 const d=pop(t,E.snd-0.05,0.45);if(d>0)s+=at(790,830,d*(1+0.08*Math.exp(-(t-E.snd)*3)),card(420,230,txt('صوت الحرف',0,-45,46,'#fff')+txt('/ɛ/',0,70,100,'#fff',LAT),GRN));
 const g=pop(t,E.eg-0.05,0.45);if(g>0)s+=wcard('egg',g,540,1210,0.95,MU,12);return s}
const CRK=53; // frame where the egg in the Flow clip cracks open
function actFrame(t){const ms=[E.m0,E.m1,E.m2];for(const m of ms){if(t>=m-1.45&&t<m+0.85)return Math.round(CRK+(t-m)*24)}
 if(t<E.m0-1.45)return 1+Math.round(pp(Math.max(0,t-E.egg)*24,18));return 72}
function s3(t){let s=minilogo(t);const lt=t-SC[4];const p=pop(t,E.mv+0.2,0.45);if(p>0)s+=pill('🥚 حركة البيضة',540,280,p,MU,OL,480,110,54);
 const a=pop(t,E.egg-0.3,0.5);
 if(a>0){const f=Math.max(1,Math.min(96,actFrame(t)));s+=at(540,675,a*0.78,card(960,560,`<image href="${IMG}act/${String(f).padStart(4,'0')}.jpg" x="-450" y="-253" width="900" height="506"/>`,'#FEF8E8',10))}
 [E.m0,E.m1,E.m2].forEach((t0,i)=>{const r=t-t0;if(r<-0.05||r>1.4)return;const q=Math.max(0,r)/1.4;s+=`<g opacity="${q<0.75?1:(1-q)*4}">`+eh(300+i*240,415-q*40,pop(t,t0-0.05,0.3),70)+'</g>'});
 const g=pop(t,E.good,0.4);if(g>0&&t<E.good+1.6)s+=at(540,1080,g,stroke('ممتاز! 👏',0,0,90,MU));
 s+=aseel('explain',TALK(lt),540,1500,0.5,t);return s}
const WS=[['egg',290,520],['elephant',790,520],['pen',290,905],['bed',790,905],['red',540,1285]];
function s4(t){let s=minilogo(t);const h=pop(t,E.hid+0.2,0.45);if(h>0)s+=pill('🥚 شو مخبّى جوّا البيض؟',540,250,h,MU,OL,700,110,50);
 WS.forEach(([w,x,y],i)=>{const q=pop(t,E.hid+0.6+i*0.15,0.45);if(q<=0)return;const tc=E['w'+i]-0.55;const on=t>=tc&&(i==4||t<E['w'+(i+1)]-1.6);
  s+=egg(t,tc,x,y,q*0.95,wcard(w,1,0,0,1,on?MU:OL,on?12:8),10+i)});return s}
function s5(t){let s=minilogo(t);const p=pop(t,E.cmp+0.2,0.45);if(p>0)s+=pill('🔁 صوت واحد بيغيّر الكلمة!',540,280,p,RED,'#fff',720,110,48);
 const sw=ease((t-(E.pan+0.45))/0.6);// a -> e swap
 const c=pop(t,E.cmp+0.5,0.5);if(c>0){s+=at(540,620,c,card(560,400,`<g opacity="${1-sw}">${(()=>`<g transform="translate(0,-10)">${panPic()}</g>`)()}</g><g opacity="${sw}"><image href="${IMG}pen.png" x="-240" y="-170" width="480" height="300"/></g>`,'#fff',10,sw>0.5?MU:OL))}
 const ty=pop(t,E.cmp+0.9,0.45);if(ty>0){s+=tile('p',300,1020,ty,'#fff',OL,190);s+=tile('n',780,1020,ty,'#fff',OL,190);
  const hiA=t>=E.pan-0.05&&sw<=0;if(sw<1)s+=`<g transform="translate(0,${-260*sw}) rotate(${-30*sw} 540 1020)" opacity="${1-sw}">${tile('a',540,1020,1*(hiA?1.1:1),hiA?'#FFF3D6':'#fff',OL,190)}</g>`;
  if(sw>0)s+=`<g transform="translate(0,${-260*(1-sw)})" opacity="${sw}">${tile('e',540,1020,1+0.1*Math.exp(-Math.max(0,t-E.pen)*3),'#fff',RED,190)}</g>`}
 const lb=pop(t,E.pan-0.05,0.4);if(lb>0)s+=at(540,1250,lb,`<g opacity="${1-sw}">${txt('pan',0,30,80,OL,LAT)}</g>`+(sw>0?`<g opacity="${sw}">${hl('pen',0,30,80)}</g>`:''));
 return s}
function s6(t){let s=minilogo(t);const h=pop(t,E.rd+0.1,0.45);if(h>0)s+=at(540,250,h,`<rect x="-330" y="-55" width="660" height="110" rx="55" fill="${MU}" stroke="${OL}" stroke-width="6"/>`+txt('📖 يلا نقرأ مع بعض',60,20,48,OL)+txt('/ɛ/',-240,20,56,'#fff',LAT));
 WS.forEach(([w,x,y],i)=>{const q=pop(t,E.rd+0.3+i*0.1,0.4);if(q<=0)return;const t0=E['r'+i];const on=t>=t0-0.08&&(i==4||t<E['r'+(i+1)]-0.08)&&t<E.r4+1.2;
  s+=wcard(w,q,x,y,(on?1.08:0.95),on?MU:OL,on?12:8)});return s}
const CHW=[['pen',250],['cat',540],['bed',830]];
function s7(t){let s=minilogo(t);const p=pop(t,E.ch,0.45);if(p>0)s+=pill('⚡ تحدّي سريع!',540,270,p*(1+0.04*Math.sin(t*6)),RED,'#fff',480,120,58);
 const q=pop(t,E.ch+1.6,0.45);if(q>0)s+=at(540,450,q,txt('أي وحدة ما فيها',90,20,54,OL)+`<g transform="translate(-250,0)">${eh(0,0,1,52)}</g>`+txt('؟',-370,22,60,OL));
 CHW.forEach(([w,x],i)=>{const c=pop(t,E['c'+i]-0.05,0.45);if(c<=0)return;const on=t>=E['c'+i]-0.05&&t<E['c'+i]+0.9;
  s+=at(x,760,c*(on?1.08:1),card(270,270,(()=>w==='cat'?`<image href="${IMG}cat.png" x="-120" y="-100" width="240" height="200"/>`:`<image href="${IMG}${w}.png" x="-120" y="-100" width="240" height="200"/>`)(),'#fff',on?12:8,on?MU:OL))});
 for(let k=0;k<3;k++){const t0=E.cd+k;if(t>=t0&&t<t0+1){const r=t-t0;s+=at(540,1120,back(r/0.35)*(1.2-0.2*r),`<circle r="120" fill="${MU}" stroke="${OL}" stroke-width="8"/>`+txt(String(3-k),0,60,170,'#fff',LAT))}}
 if(t>=E.cd+3){const z=pop(t,E.cd+3,0.4);s+=at(540,1120,z*(1+0.05*Math.sin(t*6)),emo('🤔',0,50,170))}
 const cm=pop(t,E.cm-0.05,0.45);if(cm>0)s+=pill('💬 اكتبولنا بالتعليقات',540,1380,cm,BL,'#fff',700,110,50);return s}
function s8(t){let s=minilogo(t);const f=pop(t,E.fol-0.05,0.45);if(f>0)s+=pill('👍 Follow',300,420,f*(1+0.04*Math.sin(t*6)),BL,'#fff',420,130,64,LAT);
 const h=pop(t,E.shr-0.05,0.45);if(h>0)s+=pill('↗️ شاركوا الفيديو',780,420,h,GRN,'#fff',440,130,48);
 s+=aseel('explain',TALK(t-SC[9]),540,1500,0.6,t);return s}
function s9(t){let s='';const lt=t-SC[10];s+=at(540,420,pop(t,SC[10]+0.1,0.6),logo(0,0,240,t));
 const b=pop(t,E.bye+0.1,0.45);if(b>0)s+=at(540,770,b,stroke('Bye! 👋',0,30,110,MU,LAT));
 for(let i=0;i<30;i++){const x=(i*137)%W,sp=180+(i*53)%160,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;s+=`<rect x="${x}" y="${y}" width="20" height="30" rx="6" fill="${[MU,OL,PK,'#8FB573'][i%4]}" transform="rotate(${lt*200+i*40} ${x+10} ${y+15})"/>`}
 s+=aseel('wave',1.0+lt,540,1500,0.56,t);return s}
const SCN=[sh,s0,s1,s2,s3,s4,s5,s6,s7,s8,s9];
const PUNCH=['V05','V16'].map(i=>L[i].st-0.1);
function zoomEnv(t){let e=0;PUNCH.forEach(p=>{const d=t-p;if(d<0||d>1.6)return;const v=d<0.3?ease(d/0.3):d<0.9?1:1-ease((d-0.9)/0.7);e=Math.max(e,v)});return e}
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0].replace(/Eh/g,'/ɛ/'),ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:,]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
CH.forEach((c,i)=>{c.end=(i+1<CH.length&&CH[i+1][0][1]-c[c.length-1][2]<0.5)?CH[i+1][0][1]:c[c.length-1][2]+0.3});
function caps(t){const c=CH.find(c=>t>=c[0][1]-0.05&&t<c.end);if(!c)return '';const k=c.filter(w=>t>=w[1]-0.03).length-1;
 const sp=c.map((w,j)=>`<span class="${j===k?'on':''}"${/[A-Za-zɛ]/.test(w[0])?' dir="ltr"':''}>${w[0]}</span>`).join(' ');return c.every(w=>/[A-Za-zɛ]/.test(w[0]))?`<div style="direction:ltr">${sp}</div>`:sp}
function frame(t){FACE=null;let s0=bg(t);let s='';const k=SC.filter(a=>t>=a).length-1;
 if(k>0&&t-SC[k]<0.3){const q=ease((t-SC[k])/0.3);s+=`<g opacity="${1-q}" transform="translate(540,900) scale(${1-0.3*q}) translate(-540,-900)">${SCN[k-1](t)}</g><g opacity="${q}">${SCN[k](t)}</g>`}
 else s+=SCN[k](t);
 let tf='';if(FACE){const e=zoomEnv(t);const lt=t-SC[k];const br=1+0.035*Math.min(lt/4,1);const Z=br*(1+e*(1.55/FACE[2]-1)*0.85);
  const fx=FACE[0],fy=FACE[1];const tx=fx+(540-fx)*e,ty=fy+(760-fy)*e;tf=`translate(${tx},${ty}) scale(${Z}) translate(${-fx},${-fy})`}
 document.getElementById('s').innerHTML=s0+`<g transform="${tf}">${s}</g>`;document.getElementById('cap').innerHTML=caps(t)}

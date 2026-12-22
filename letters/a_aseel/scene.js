// browser-side: frame(t) -> sets svg + caption html. needs TL (timeline), draw/ant (zaid.js)
const W=1080,H=1920;
const ease=x=>{x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)};
const back=(x,s=1.9)=>{x=Math.min(Math.max(x,0),1)-1;return x*x*((s+1)*x+s)+1};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const E=TL.E,SC=TL.SC,L=TL.L;
const LAT="'DejaVu Sans',sans-serif",AR="'Noto Kufi Arabic',sans-serif",NAS="'Noto Naskh Arabic',serif";
function pop(t,t0,d=0.4){return t<t0?0:back((t-t0)/d)}
function stroke(txt,x,y,size,fill,font,extra=''){return `<text x="${x}" y="${y}" font-family="${font}" font-weight="900" font-size="${size}" text-anchor="middle" direction="${font===AR?'rtl':'ltr'}" fill="${fill}" stroke="#14213D" stroke-width="${size*0.12}" paint-order="stroke" stroke-linejoin="round" ${extra}>${txt}</text>`}
function at(x,y,s,inner,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${inner}</g>`}
function zaid(p,x,y,s){return at(x,y,s,draw(p).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,''))}
const TR=TL.track;
function aseel(clip,ct,x,y,sc,t){const c=TR[clip];const f=Math.max(0,Math.min(c.n-1,Math.round(ct*24)));
 let o=`<image href="file:///home/user/letters/aseel/k/${clip}/${String(f).padStart(4,'0')}.png" x="0" y="0" width="720" height="1280"/>`;
 const m=mouthAt(t);if(m>0.1){const [mx,my0]=c.mouth[f];const my=my0+4;const h=5+24*m,w=24+8*m;
  o+=`<ellipse cx="${mx}" cy="${my}" rx="38" ry="${16+h*0.45}" fill="${c.skin[f]}" filter="url(#fz)"/>`
   +`<path d="M${mx-w},${my-3} Q${mx},${my+h*1.9} ${mx+w},${my-3} Q${mx},${my+2} ${mx-w},${my-3}Z" fill="#7A2B2B" stroke="#5A1E1E" stroke-width="2.5" stroke-linejoin="round"/>`
   +`<path d="M${mx-w*0.55},${my+h*0.75} Q${mx},${my+h*1.55} ${mx+w*0.55},${my+h*0.75} Q${mx},${my+h*0.45} ${mx-w*0.55},${my+h*0.75}Z" fill="#E8767A"/>`
   +`<path d="M${mx-w*0.8},${my-1} Q${mx},${my+5} ${mx+w*0.8},${my-1}" stroke="#fff" stroke-width="${3+2*m}" fill="none" stroke-linecap="round"/>`}
 return `<g transform="translate(${x-388*sc},${y-1240*sc}) scale(${sc})">${o}</g>`}
const pp=(x,p)=>{const k=x%(2*p);return k<p?k:2*p-k};
function blink(t){const k=t%3.3;return k<0.14?Math.sin(k/0.14*Math.PI):0}
function mouthAt(t){const f=Math.floor(t*TL.FPS);return TL.mouth[f]||0}
// ---- pictures
const P={
 apple:`<path d="M0,-70 C-60,-110 -130,-60 -120,20 C-110,100 -50,140 0,115 C50,140 110,100 120,20 C130,-60 60,-110 0,-70Z" fill="#E8382E" stroke="#2A1A10" stroke-width="8"/><path d="M-70,-30 Q-80,10 -60,40" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity=".6"/><path d="M0,-70 Q5,-110 20,-130" stroke="#6B3A1E" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M15,-110 Q70,-150 95,-100 Q50,-80 15,-110Z" fill="#3DB26B" stroke="#2A1A10" stroke-width="6"/>`,
 cat:`<path d="M-110,-40 L-100,-140 L-40,-85 Q0,-95 40,-85 L100,-140 L110,-40 Q125,60 60,95 Q0,120 -60,95 Q-125,60 -110,-40Z" fill="#F4A340" stroke="#2A1A10" stroke-width="8" stroke-linejoin="round"/><path d="M-92,-110 L-85,-70 L-60,-88Z M92,-110 L85,-70 L60,-88Z" fill="#F7C6B5"/><ellipse cx="-42" cy="-5" rx="17" ry="24" fill="#2A1A10"/><ellipse cx="42" cy="-5" rx="17" ry="24" fill="#2A1A10"/><circle cx="-36" cy="-14" r="6" fill="#fff"/><circle cx="48" cy="-14" r="6" fill="#fff"/><path d="M-12,30 L12,30 L0,44Z" fill="#E86F7E"/><path d="M0,44 Q-15,62 -30,52 M0,44 Q15,62 30,52" stroke="#2A1A10" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-60,40 L-140,30 M-60,52 L-135,62 M60,40 L140,30 M60,52 L135,62" stroke="#2A1A10" stroke-width="4" stroke-linecap="round"/>`,
 hat:`<ellipse cx="0" cy="70" rx="150" ry="34" fill="#14213D" stroke="#2A1A10" stroke-width="8"/><path d="M-85,70 L-80,-90 Q0,-110 80,-90 L85,70Z" fill="#22345E" stroke="#2A1A10" stroke-width="8" stroke-linejoin="round"/><rect x="-83" y="20" width="166" height="34" fill="#E8382E" stroke="#2A1A10" stroke-width="6"/><ellipse cx="0" cy="-92" rx="80" ry="16" fill="#2E4374" stroke="#2A1A10" stroke-width="6"/>`,
 ant:'' };
P.ant=ant(0,0,0,0,7.5);
// word with highlighted a
function word(w,x,y,size,hl){const out=[...w].map(c=>c.toLowerCase()==='a'&&hl?`<tspan fill="#E8382E">${c}</tspan>`:`<tspan>${c}</tspan>`).join('');
 return `<text x="${x}" y="${y}" font-family="${LAT}" font-weight="900" font-size="${size}" text-anchor="middle" fill="#14213D" direction="ltr">${out}</text>`}
// ---- background
let SP=[];{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<22;i++)SP.push([r()*W,r()*H,r()*30+15,r()*60+50,r()*6,r()<0.5?'a':'A'])}
function bg(t){let s=`<defs><filter id="fz" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5"/></filter><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDF1FF"/><stop offset="1" stop-color="#FFF3D6"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#bg)"/>`;
 SP.forEach(([x,y,sp,sz,ph,c])=>{const yy=((y-sp*t)%H+H)%H;s+=`<text x="${x}" y="${yy}" font-family="${LAT}" font-weight="900" font-size="${sz}" fill="#14213D" opacity="0.07" transform="rotate(${Math.sin(t+ph)*15} ${x} ${yy})">${c}</text>`});
 s+=`<rect x="0" y="${H-440}" width="${W}" height="440" fill="#BFE6A8"/><rect x="0" y="${H-440}" width="${W}" height="14" fill="#9AD27E"/>`;
 // brand pill
 s+=`<g transform="translate(540,105)"><rect x="-170" y="-40" width="340" height="80" rx="40" fill="#14213D"/><text x="0" y="16" font-family="${AR}" font-weight="800" font-size="40" text-anchor="middle" fill="#FEC93B">اللاعب الذكي</text></g>`;
 return s}
function bubble(x,y,s,inner,w=300,h=230){return at(x,y,s,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="60" fill="#fff" stroke="#14213D" stroke-width="10"/><path d="M-30,${h/2-6} L0,${h/2+50} L30,${h/2-6}Z" fill="#fff" stroke="#14213D" stroke-width="10" stroke-linejoin="round"/><rect x="-36" y="${h/2-14}" width="72" height="14" fill="#fff"/>${inner}`)}
// ---- scenes; each returns svg; q = leaving progress
function s1(t){const lt=t;let s='';
 s+=aseel('wave',Math.min(0.6+t,5),540,1500,0.9,t);
 const p=pop(t,E.A1-0.05,0.45);if(p>0){s+=at(860,470,p*0.62,`<rect x="-260" y="-170" width="520" height="300" rx="70" fill="#FEC93B" stroke="#14213D" stroke-width="12"/>`+stroke('A a',0,75,230,'#fff',LAT),Math.sin(t*3)*3)}
 else{const q=pop(t,0.3,0.5);s+=at(840,470,q*0.8,stroke('يلا نتعلّم!',0,30,110,'#FEC93B',AR))}
 return s}
function s2(t){const lt=t-SC[1];let s='';
 const p=pop(t,SC[1]+0.05,0.45);
 s+=at(540,480,p,`<rect x="-440" y="-260" width="880" height="520" rx="70" fill="#fff" stroke="#14213D" stroke-width="12"/>`
   +stroke('A a',-240,75,180,'#FEC93B',LAT)+`<text x="40" y="40" font-family="${LAT}" font-weight="900" font-size="120" text-anchor="middle" fill="#14213D">=</text>`);
 const f=pop(t,E.fat-0.05,0.4);
 if(f>0){const b=1+0.12*Math.max(0,Math.sin((t-E.fat)*8))*Math.exp(-(t-E.fat)*1.5);
  s+=at(760,520,f*b,`<text x="0" y="0" font-family="${NAS}" font-weight="700" font-size="300" text-anchor="middle" fill="#E8382E" stroke="#14213D" stroke-width="10" paint-order="stroke">أَ</text>`)}
 const l=pop(t,E.fatL-0.05,0.4);if(l>0)s+=at(760,660,l,`<rect x="-120" y="-50" width="240" height="90" rx="45" fill="#14213D"/><text x="0" y="22" font-family="${AR}" font-weight="800" font-size="52" text-anchor="middle" fill="#FEC93B">فتحة</text>`);
 s+=aseel('explain',2.4+(t-SC[1])*0.7,540,1500,0.62,t);
 return s}
function s3(t){const lt=t-SC[2];let s='';
 const p=pop(t,SC[2]+0.02,0.45);
 for(let i=0;i<6;i++){const x=((lt*70+i*170)%1300)-110;s+=ant(x,1488,0,t*18+i,2.2)}
 s+=aseel('ants',Math.min(0.3+lt*0.62,6.2),540,1500,0.98*(0.7+0.3*p),t);
 [[E.a1,215,520,-8],[E.a2,865,500,8],[E.a3,215,830,0]].forEach(([a,x,y,r])=>{const q=pop(t,a-0.04,0.3);if(q>0){const f=clamp(1-(t-a-1.6)/0.3);
   s+=`<g opacity="${f}">`+bubble(x,y,q,`<text x="0" y="40" font-family="${NAS}" font-weight="700" font-size="150" text-anchor="middle" fill="#E8382E">أَ!</text>`,260,210)+`</g>`}});
 return s}
const CARDS=[['Ant','نملة','ant'],['apple','تفاحة','apple'],['cat','قطة','cat'],['hat','قبعة','hat']];
function s4(t){let s='';const pos=[[300,560],[780,560],[300,1110],[780,1110]];
 const cur=[E.w0,E.w1,E.w2,E.w3].filter(a=>t>=a-0.05).length-1;
 CARDS.forEach(([w,m,pic],i)=>{const a=E['w'+i];const p=pop(t,a-0.06,0.45);if(p<=0)return;const [x,y]=pos[i];const on=i===cur;
  const g=on?1.06+0.02*Math.sin(t*6):1;
  let c=`<rect x="-215" y="-250" width="430" height="500" rx="50" fill="#fff" stroke="${on?'#FEC93B':'#14213D'}" stroke-width="${on?18:10}"/>`;
  c+=at(0,-80,pic==='ant'?1:0.95,P[pic]);
  c+=word(w.toLowerCase(),0,135,120,true);
  const mp=pop(t,E['m'+i]-0.05,0.35);if(mp>0)c+=at(0,205,mp,`<text x="0" y="0" font-family="${AR}" font-weight="800" font-size="54" text-anchor="middle" fill="#3DB26B">${m}</text>`);
  s+=at(x,y,p*g,c,(i%2?3:-3)*(1-p)+(on?Math.sin(t*4)*1.5:0))});
 return s}
function s5(t){let s='';const lt=t-SC[4];
 // confetti
 for(let i=0;i<40;i++){const x=(i*137)%W,sp=200+(i*53)%200,y=((lt*sp)+(i*97)%400)-200;if(y>H-440)continue;const c=['#FEC93B','#E8382E','#3DB26B','#4AA3F0'][i%4];
  s+=`<rect x="${x}" y="${y}" width="22" height="34" rx="6" fill="${c}" transform="rotate(${lt*200+i*40} ${x+11} ${y+17})"/>`}
 const p=pop(t,E.brav-0.05,0.5);s+=at(540,420,p,stroke('برافو!',0,40,190,'#FEC93B',AR),Math.sin(t*4)*4);
 const q=pop(t,E.A6-0.05,0.45);if(q>0)s+=at(860,700,q,`<circle r="120" fill="#3DB26B" stroke="#14213D" stroke-width="10"/>`+stroke('A a',0,30,90,'#fff',LAT)+`<circle cx="85" cy="-85" r="42" fill="#FEC93B" stroke="#14213D" stroke-width="8"/><path d="M65,-85 L80,-68 L105,-100" stroke="#14213D" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
 s+=aseel('explain',6.0+pp(lt,1.95),540,1500,0.82,t);
 return s}
function s6(t){let s='';const lt=t-SC[5];
 const p=pop(t,SC[5]+0.05,0.45);
 s+=at(540,410,p,`<rect x="-400" y="-230" width="800" height="400" rx="70" fill="#fff" stroke="#14213D" stroke-width="12"/>`
  +stroke('?',0,70,260,'#FEC93B',LAT)+stroke('B',-250,40,150,'#4AA3F0',LAT,`transform="rotate(${Math.sin(t*3)*10} -250 0)"`)+stroke('C',250,40,150,'#E8382E',LAT,`transform="rotate(${Math.sin(t*3+1)*10} 250 0)"`));
 const c=pop(t,E.cmt-0.05,0.45);if(c>0)s+=at(540,700,c,`<rect x="-370" y="-70" width="740" height="140" rx="70" fill="#14213D"/><path d="M-320,-28 h70 a18,18 0 0 1 18,18 v34 a18,18 0 0 1 -18,18 h-40 l-22,20 v-20 h-8 a18,18 0 0 1 -18,-18 v-34 a18,18 0 0 1 18,-18z" fill="#FEC93B"/><text x="50" y="20" font-family="${AR}" font-weight="800" font-size="54" text-anchor="middle" direction="rtl" fill="#fff">اكتبوا بالتعليقات</text>`);
 s+=aseel('wave',1.0+lt,540,1500,0.55,t);
 return s}
const SCN=[s1,s2,s3,s4,s5,s6];
// ---- captions: chunks of <=3 words
const CH=[];Object.keys(L).forEach(id=>{const ln=L[id];let cur=[];ln.words.forEach((w,k)=>{cur.push([w[0],ln.st+w[1],ln.st+w[2]]);if(cur.length===3||/[؟!،…?.:]$/.test(w[0])){CH.push(cur);cur=[]}});if(cur.length)CH.push(cur)});
CH.forEach((c,i)=>{c.end=(i+1<CH.length&&CH[i+1][0][1]-c[c.length-1][2]<0.5)?CH[i+1][0][1]:c[c.length-1][2]+0.3});
function caps(t){const c=CH.find(c=>t>=c[0][1]-0.05&&t<c.end);if(!c)return '';
 const k=c.filter(w=>t>=w[1]-0.03).length-1;
 return c.map((w,j)=>`<span class="${j===k?"on":""}"${/[A-Za-z]/.test(w[0])?" dir=\"ltr\"":""}>${w[0]}</span>`).join(" ")}
function frame(t){let s=bg(t);
 const k=SC.filter(a=>t>=a).length-1;
 // leaving scene
 if(k>0&&t-SC[k]<0.3){const q=ease((t-SC[k])/0.3);s+=`<g opacity="${1-q}" transform="translate(540,900) scale(${1-0.3*q}) translate(-540,-900)">${SCN[k-1](t)}</g>`;
  s+=`<g opacity="${q}">${SCN[k](t)}</g>`}
 else s+=SCN[k](t);
 document.getElementById('s').innerHTML=s;document.getElementById('cap').innerHTML=caps(t);}

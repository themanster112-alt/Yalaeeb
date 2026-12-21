// Zaid: original flat-cartoon kid, drawn as SVG with movable parts.
// draw(p) -> SVG string. p: {t: hand position along arm 0..1, wig: finger phase, blink:0..1, mouth:0..1, ants:[{u,phase}] , look:-1..1}
const C={skin:'#E2A878',skinS:'#C88B5C',hair:'#3A2316',shirt:'#FEC93B',shirtS:'#E5AE22',navy:'#14213D',navyL:'#22345E',line:'#2A1A10',shoe:'#FFFFFF',green:'#3DB26B',blush:'#F2867A',ant:'#7A2E1A'};
const LW=7;
function ik(S,T,L1,L2,bend){const dx=T[0]-S[0],dy=T[1]-S[1];let d=Math.hypot(dx,dy);d=Math.min(d,L1+L2-0.01);
 const a=Math.atan2(dy,dx);const cosA=(L1*L1+d*d-L2*L2)/(2*L1*d);const A=Math.acos(Math.max(-1,Math.min(1,cosA)));
 const ang=a+bend*A;return [S[0]+L1*Math.cos(ang),S[1]+L1*Math.sin(ang)];}
function seg(pts,w,col){const d='M'+pts.map(p=>p.join(',')).join(' L');
 return `<path d="${d}" fill="none" stroke="${C.line}" stroke-width="${w+LW*2}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;}
function sleeve(S,E){const m=lerp(S,E,0.5);return seg([S,m],70,C.shirt)+`<circle cx="${S[0]}" cy="${S[1]}" r="33" fill="${C.shirt}"/>`;}
function lerp(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];}
function hand(x,y,ang,wig,open){ // mitten hand with 4 fingers; ang in degrees, fingers point along ang
 let f='';for(let i=0;i<4;i++){const off=(i-1.5)*13;const wl=open?Math.sin(wig+i*1.3)*9:0;
  f+=`<rect x="14" y="${off-6}" width="${30+wl}" height="13" rx="6.5" fill="${C.skin}" stroke="${C.line}" stroke-width="5"/>`;}
 return `<g transform="translate(${x},${y}) rotate(${ang})">${f}<ellipse cx="6" cy="0" rx="28" ry="30" fill="${C.skin}" stroke="${C.line}" stroke-width="${LW}"/><ellipse cx="10" cy="-26" rx="12" ry="9" transform="rotate(-30 10 -26)" fill="${C.skin}" stroke="${C.line}" stroke-width="5"/></g>`;}
function ant(x,y,ang,ph,s=1){let legs='';for(let i=0;i<3;i++){const lx=-8+i*8,sw=Math.sin(ph+i*2)*4;
  legs+=`<path d="M${lx},0 L${lx-4+sw},-11 M${lx},0 L${lx-4-sw},11" stroke="${C.line}" stroke-width="2.6" stroke-linecap="round"/>`;}
 return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})">${legs}<path d="M16,-3 Q24,-12 28,-10 M16,3 Q24,12 28,10" stroke="${C.line}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="-13" cy="0" r="8" fill="${C.ant}" stroke="${C.line}" stroke-width="2.5"/><circle cx="0" cy="0" r="5.5" fill="${C.ant}" stroke="${C.line}" stroke-width="2.5"/><circle cx="12" cy="0" r="6.5" fill="${C.ant}" stroke="${C.line}" stroke-width="2.5"/><circle cx="14" cy="-2" r="1.8" fill="#fff"/></g>`;}
function draw(p={}){
 const t=p.t??0.15,wig=p.wig??0,blink=p.blink??0,mouth=p.mouth??0,look=p.look??0.3, pose=p.pose??'ant';
 let s='';
 // ground shadow
 s+=`<ellipse cx="400" cy="1030" rx="190" ry="26" fill="rgba(20,33,61,0.18)"/>`;
 // backpack (behind)
 s+=`<rect x="270" y="470" width="260" height="230" rx="50" fill="${C.green}" stroke="${C.line}" stroke-width="${LW}"/>`;
 // legs
 s+=seg([[355,860],[350,985]],62,C.navy)+seg([[445,860],[452,985]],62,C.navy);
 // shoes
 s+=`<path d="M300,975 Q300,945 340,945 L372,945 Q392,950 392,975 L392,1000 L300,1000 Z" fill="${C.shoe}" stroke="${C.line}" stroke-width="${LW}" stroke-linejoin="round"/><rect x="298" y="990" width="96" height="16" rx="8" fill="${C.navy}" stroke="${C.line}" stroke-width="5"/>`;
 s+=`<path d="M410,975 Q410,948 432,945 L462,945 Q502,945 502,975 L502,1000 L410,1000 Z" fill="${C.shoe}" stroke="${C.line}" stroke-width="${LW}" stroke-linejoin="round"/><rect x="408" y="990" width="96" height="16" rx="8" fill="${C.navy}" stroke="${C.line}" stroke-width="5"/>`;
 // shorts/pants top
 s+=`<path d="M300,790 L500,790 L506,880 L410,884 L400,850 L390,884 L294,880 Z" fill="${C.navy}" stroke="${C.line}" stroke-width="${LW}" stroke-linejoin="round"/>`;
 // torso (shirt)
 s+=`<path d="M318,470 Q400,448 482,470 Q520,480 524,520 L512,800 Q400,815 288,800 L276,520 Q280,480 318,470 Z" fill="${C.shirt}" stroke="${C.line}" stroke-width="${LW}" stroke-linejoin="round"/>`;
 s+=`<path d="M300,760 Q400,775 500,760" stroke="${C.shirtS}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 // collar
 s+=`<path d="M360,462 Q400,500 440,462" fill="none" stroke="${C.navy}" stroke-width="14" stroke-linecap="round"/>`;
 // backpack straps
 s+=`<path d="M318,474 Q300,560 306,640" stroke="${C.green}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M482,474 Q500,560 494,640" stroke="${C.green}" stroke-width="22" fill="none" stroke-linecap="round"/>`;
 // star badge on shirt
 s+=`<path d="M400,600 l11,22 24,3 -18,17 5,24 -22,-12 -22,12 5,-24 -18,-17 24,-3 z" fill="#fff" stroke="${C.line}" stroke-width="4" stroke-linejoin="round" opacity=".95"/>`;
 // ---- arms
 const LS=[492,505], RS=[308,505]; // Zaid's left (viewer right), right (viewer left)
 let LE,LWr,LH,RE,RWr,RH,handAng,armAng;
 if(pose==='ant'){
  LE=[575,650]; LWr=[395,672]; // left forearm held across the chest
  armAng=Math.atan2(LWr[1]-LE[1],LWr[0]-LE[0])*180/Math.PI;
  // point along arm path wrist->elbow->shoulder by t
  const path=[LWr,LE,LS];const l1=Math.hypot(LE[0]-LWr[0],LE[1]-LWr[1]),l2=Math.hypot(LS[0]-LE[0],LS[1]-LE[1]);
  const at=(u)=>{const d=u*(l1+l2);return d<l1?lerp(LWr,LE,d/l1):lerp(LE,LS,(d-l1)/l2);};
  const tgt=at(t); const T=[tgt[0],tgt[1]-26]; // fingertips rest on top of the arm
  const dir=Math.atan2(T[1]-RS[1],T[0]-RS[0]);RWr=[T[0]-42*Math.cos(dir),T[1]-42*Math.sin(dir)];
  RE=ik(RS,RWr,168,172,1);
  handAng=Math.atan2(RWr[1]-RE[1],RWr[0]-RE[0])*180/Math.PI;
  // draw left arm (behind the right one)
  s+=seg([LS,LE,LWr],58,C.skin);
  s+=sleeve(LS,LE);
  s+=hand(LWr[0]-6,LWr[1],armAng,0,false);
  // ants on arm
  (p.ants||[]).forEach(a=>{const q=at(a.u);const q2=at(Math.min(1,a.u+0.02));const ang=Math.atan2(q2[1]-q[1],q2[0]-q[0])*180/Math.PI;s+=ant(q[0],q[1]-34,ang,a.phase,a.s||1);});
  s+=seg([RS,RE,RWr],58,C.skin);
  s+=sleeve(RS,RE);
  s+=hand(RWr[0],RWr[1],handAng-25,wig,true);
 } else { // wave / idle pose: arms down, right arm up waving
  const up=pose==='wave';
  LE=[560,640];LWr=[575,760];
  s+=seg([LS,LE,LWr],58,C.skin)+sleeve(LS,LE)+hand(LWr[0],LWr[1]+10,90,0,false);
  if(up){const w=Math.sin(wig)*14;RE=[200,420];RWr=[175+w,280];s+=seg([RS,RE,RWr],58,C.skin)+sleeve(RS,RE)+hand(RWr[0],RWr[1]-10,-90+w*0.6,wig,true);}
  else{RE=[240,640];RWr=[225,760];s+=seg([RS,RE,RWr],58,C.skin)+sleeve(RS,RE)+hand(RWr[0],RWr[1]+10,90,0,false);}
 }
 // ---- neck & head
 s+=`<rect x="372" y="400" width="56" height="70" rx="20" fill="${C.skinS}" stroke="${C.line}" stroke-width="${LW}"/>`;
 // ears
 s+=`<ellipse cx="248" cy="285" rx="30" ry="38" fill="${C.skin}" stroke="${C.line}" stroke-width="${LW}"/><ellipse cx="552" cy="285" rx="30" ry="38" fill="${C.skin}" stroke="${C.line}" stroke-width="${LW}"/>`;
 s+=`<path d="M244,272 Q258,285 246,300" stroke="${C.skinS}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M556,272 Q542,285 554,300" stroke="${C.skinS}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 // head
 s+=`<path d="M400,120 C520,120 560,200 556,290 C552,380 490,432 400,432 C310,432 248,380 244,290 C240,200 280,120 400,120 Z" fill="${C.skin}" stroke="${C.line}" stroke-width="${LW}"/>`;
 // hair (curly top)
 s+=`<path d="M250,262 C232,170 300,96 400,98 C500,96 572,170 550,262 C540,228 522,205 500,196 C488,214 462,222 440,206 C420,226 388,226 372,206 C352,224 322,222 306,200 C282,212 262,234 250,262 Z" fill="${C.hair}" stroke="${C.line}" stroke-width="${LW}" stroke-linejoin="round"/>`;
 s+=`<circle cx="318" cy="124" r="26" fill="${C.hair}" stroke="${C.line}" stroke-width="${LW}"/><circle cx="380" cy="98" r="30" fill="${C.hair}" stroke="${C.line}" stroke-width="${LW}"/><circle cx="446" cy="104" r="28" fill="${C.hair}" stroke="${C.line}" stroke-width="${LW}"/><circle cx="500" cy="136" r="24" fill="${C.hair}" stroke="${C.line}" stroke-width="${LW}"/>`;
 s+=`<path d="M300,150 C330,110 470,104 505,150 L500,180 L300,180 Z" fill="${C.hair}"/>`;
 // eyebrows
 const by=p.brow??0;
 s+=`<path d="M318,${236-by} Q345,${220-by} 372,${232-by}" stroke="${C.hair}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M428,${232-by} Q455,${220-by} 482,${236-by}" stroke="${C.hair}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 // eyes
 const ey=290,ry=44*(1-blink)+3;
 [[345],[455]].forEach(([ex])=>{
  s+=`<ellipse cx="${ex}" cy="${ey}" rx="36" ry="${ry}" fill="#fff" stroke="${C.line}" stroke-width="5"/>`;
  if(blink<0.7){s+=`<clipPath id="c${ex}"><ellipse cx="${ex}" cy="${ey}" rx="36" ry="${ry}"/></clipPath><g clip-path="url(#c${ex})"><circle cx="${ex+look*12}" cy="${ey+6}" r="25" fill="#4A2A18"/><circle cx="${ex+look*12}" cy="${ey+6}" r="13" fill="#1A0E08"/><circle cx="${ex+look*12+9}" cy="${ey-4}" r="8" fill="#fff"/><circle cx="${ex+look*12-8}" cy="${ey+15}" r="3.5" fill="#fff"/></g>`;}
 });
 // blush & nose
 s+=`<ellipse cx="305" cy="350" rx="26" ry="15" fill="${C.blush}" opacity=".55"/><ellipse cx="495" cy="350" rx="26" ry="15" fill="${C.blush}" opacity=".55"/>`;
 s+=`<path d="M392,330 Q400,346 412,336" stroke="${C.skinS}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 // mouth
 if(mouth<0.08){s+=`<path d="M360,372 Q400,404 440,372" stroke="${C.line}" stroke-width="8" fill="none" stroke-linecap="round"/>`;}
 else{const h=14+mouth*36;s+=`<path d="M356,368 Q400,${368+h*2.1} 444,368 Q400,${376} 356,368 Z" fill="#7A2420" stroke="${C.line}" stroke-width="7" stroke-linejoin="round"/><path d="M372,${370+h*0.9} Q400,${368+h*1.9} 428,${370+h*0.9} Q400,${364+h*1.3} 372,${370+h*0.9} Z" fill="#F07A7A"/><path d="M366,371 Q400,382 434,371" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`;}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1060" width="800" height="1060">${s}</svg>`;
}
module.exports={draw,ant,C};

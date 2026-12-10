# Saudi episode timeline. Raw = /home/user/saudi/src/raw.mp4
SRC='/home/user/saudi/src/raw.mp4'
INTRO=12.3          # full-screen gamer cam before gameplay (base = frozen first frame)
CUT_END=550.5       # stop before Aswan stadium
CUTS=[(4.5,12.0),(16.0,44.0),(52.0,58.0)]   # repeated look-around + phone notification (29-33s)
ENDFREEZE=10.5       # full cam outro
FINDS=[66.0,91.0,109.75,125.75,149.5,162.5,218.5,224.0,232.75,252.5,266.75,295.0,307.75,334.5,372.25,384.5,393.75,434.5,452.75,465.0,494.0,519.0]
NAMES=['المذيع 🎙️','أبو كورة ⚽','أبو دلّة ☕','الصقر 🦅','المتعوّر 🩹','الشيخ 🧔','راعي الجِمال 🐪','ابن الصحراء 🏜️','أبو خيمة ⛺',
       'الهادي 😌','المذيع 🎙️','أبو الدلّة ⭐☕','الراكب 🏇','فوق البرج 🏙️','النجم ⭐','المصاب 🤕','الكوّار ⚽','الصقر الحر 🦅','أبو شاشة 📺','الرعد ⚡','الشيخ 🧔','الصغنون 🐣']
# windows kept at real speed (or given speed)
KEEP=[(t-2.5,t+3.0,1.0) for t in FINDS]+[(232.75,240.5,1.0),(270.5,300.0,1.0),(318.0,343.0,1.15),(423.5,432.0,1.2),(473.5,481.0,1.2),(518.0,525.0,1.0),(525.0,CUT_END,1.0),(12.0,16.0,1.0)]
FAST=1.75
def _build():
    pts=sorted(set([0.0,CUT_END]+[max(0,a) for a,b,s in KEEP]+[min(CUT_END,b) for a,b,s in KEEP]+[x for c in CUTS for x in c]))
    segs=[]
    for a,b in zip(pts,pts[1:]):
        m=(a+b)/2
        if any(x<=m<y for x,y in CUTS): continue
        sp=min([s for x,y,s in KEEP if x<=m<y] or [FAST])
        if segs and segs[-1][2]==sp and segs[-1][1]==a: segs[-1]=(segs[-1][0],b,sp)
        else: segs.append((a,b,sp))
    return segs
SEGS=_build()
def out_t(s):
    t=INTRO
    for a,b,sp in SEGS:
        if s<a: return t
        if s<=b: return t+(s-a)/sp
        t+=(b-a)/sp
    return t
def game_end(): return out_t(CUT_END)
def total(): return game_end()+ENDFREEZE
if __name__=='__main__':
    for s in SEGS: print(s)
    print('game end',round(game_end(),1),'total',round(total(),1))

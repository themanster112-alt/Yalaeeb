# Egypt episode timeline. Raw = /home/user/egypt/src/raw.mp4 (2688x1216, ~60fps VFR)
SRC='/home/user/egypt/src/raw.mp4'
INTRO=13.5          # split intro: login page (left) + gamer cam (right)
CUT_END=411.5       # stop before the end of the recording
CUTS=[(318.0,338.0),(362.0,378.0)]   # long empty searches in Cairo
ENDFREEZE=6.5       # end: frozen last frame + cam box (not full screen)
FINDS=[7.72,23.07,33.45,43.65,55.77,59.3,
       69.95,79.33,91.26,98.35,105.97,124.66,138.6,
       154.52,171.72,182.97,190.15,201.65,215.82,224.6,246.69,258.4,300.37,356.31,392.13]
NAMES=['الخفي 👻','أبو هدف ⚽','السهم 🏹','حارس المعبد 🏛️','أبو نخلة 🌴','ريّس الفلوكة ⛵',
       'أبو دوش 🚿','الصغنن 🐣','أبو شاشة 📺','البحّار ⚓','حارس الفنار 🗼','الاحتياطي 🪑','النوّار ✨',
       'الخجول 🙈','الصاعقة ⚡','نجم الشاشة 🎬','أبو الهول 🦁','أبو فول 🫘','الباشا 🎩','الكوارجي ⚽','المصاب 🤕','أبو الباص 🚌','⭐ شبح الفرعون 👻','المعلّق 🎙️','الطاير 🪽']
STADIUMS=[(0.0,'ملعب أسوان 🇪🇬',6),(64.0,'ملعب الإسكندرية 🌊',7),(144.0,'ملعب القاهرة الكبير 🏟️',12)]
KEEP=[(t-2.5,t+3.0,1.0) for t in FINDS]+[(0.0,3.0,1.0),(35.5,50.0,1.0),(60.0,65.0,1.2),(93.0,107.0,1.15),(140.0,146.5,1.2),(146.5,153.0,1.0),
      (183.0,197.5,1.0),(262.0,303.5,1.1),(393.5,CUT_END,1.0)]
FAST=1.7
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

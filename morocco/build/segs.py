# Morocco episode timeline. Part 1 = src/raw.mp4 (2688x1216, 60fps). Part 2 = src/raw2.mp4 (1592x720),
# addressed as raw time P0 + t.
SRC = '/home/user/morocco/src/raw.mp4'
SRC2 = '/home/user/morocco/src/raw2.mp4'
P0 = 556.0                      # part 2 starts here on the raw time axis
INTRO = 19.3                    # intro: game home page (left) + gamer cam (right)
CUT_END = P0 + 70.0             # stop after the dream-team lineup in part 2
CUTS = [(553.0, P0)]            # end of part 1 after the Qatar offer
ENDFREEZE = 16.5                 # end: frozen last frame + cam box
# (raw time, seconds held): sign of the zellige puzzle, "did you know" card of the Moroccan doors
# silent searches removed with a short dissolve instead of a hard cut: (raw from, raw to)
XCUTS = [(197.0, 203.5), (241.0, 247.0), (255.0, 268.5), (299.5, 318.0), (344.5, 351.0), (404.5, 419.5), (447.0, 457.5), (498.0, 514.5)]
XD = 0.6
FREEZES = [(325.0, 7.5), (481.3, 3.0), (531.0, 4.0), (539.0, 11.0), (P0 + 35.0, 2.5)]
FINDS = [35.8, 45.0, 55.6, 69.6, 77.8, 112.6, 122.4, 163.2,
         192.4, 207.2, 226.4, 250.8, 272.6, 295.6, 338.6, 354.4, 484.2, 533.2]
NAMES = ['الخفي 👻', 'الاحتياطي 🪑', 'السهم 🏹', 'فوق الصومعة 🕌', 'صاحب الرياض 🏡', 'أبو قهوة ☕', 'بيّاع السوق 🛍️', 'أبو هدف ⚽',
         'النوّار ✨', 'أبو شاشة 📺', 'المعلّق 🎙️', 'الكوّار ⚽', 'الأسد الأطلسي 🦁', 'فوق البرج 🗼', '⭐ معلّم الزليج 🟩',
         'الراكب 🚲', 'المصاب 🤕', 'زكريا البوّاب 🚪']
STADIUMS = [(0.0, 'ملعب مراكش 🇲🇦', 8), (169.0, 'ملعب الدار البيضاء 🏟️', 10)]
KEEP = [(t - 2.5, t + 3.0, 1.0) for t in FINDS] + [
    (0.0, 35.0, 1.15),            # stadium list, store: legend kit + hamster
    (80.0, 110.0, 1.0),           # gift talk + riad fact
    (144.0, 170.0, 1.15),         # store: speed + jump, player on the roof, move to Casablanca
    (180.0, 192.0, 1.15),
    (209.0, 222.0, 1.2), (229.0, 246.0, 1.2),
    (318.0, 341.0, 1.0),          # zellige puzzle
    (366.0, 380.0, 1.3), (433.0, 446.0, 1.3),
    (458.0, 474.0, 1.15), (478.0, 495.0, 1.0),
    (518.0, 553.0, 1.0),          # radar warm, door, info card, saved Morocco, Qatar offer
    (P0, CUT_END, 1.0)]
FAST = 1.7


def _build():
    cuts = CUTS + XCUTS
    pts = sorted(set([0.0, CUT_END] + [max(0, a) for a, b, s in KEEP] + [min(CUT_END, b) for a, b, s in KEEP]
                     + [x for c in cuts for x in c] + [t for t, d in FREEZES]))
    segs = []
    for a, b in zip(pts, pts[1:]):
        m = (a + b) / 2
        if any(x <= m < y for x, y in cuts):
            continue
        sp = min([s for x, y, s in KEEP if x <= m < y] or [FAST])
        if segs and segs[-1][2] == sp and segs[-1][1] == a and a not in [t for t, d in FREEZES]:
            segs[-1] = (segs[-1][0], b, sp)
        else:
            segs.append((a, b, sp))
    out = []
    for a, b, sp in segs:            # freezes: (t, t, 0, hold); dissolves: (a, b, -1, XD) placed before b
        for t, d in FREEZES:
            if t == a:
                out.append((t, t, 0, d))
        for x, y in XCUTS:
            if y == a:
                out.append((x, y, -1, XD))
        out.append((a, b, sp, 0))
    return out


SEGS = _build()


def out_t(s):
    t = INTRO
    for a, b, sp, hold in SEGS:
        if sp == 0:
            if s > a:
                t += hold
            continue
        if sp == -1:
            if s >= b:
                t += hold
            elif s > a:
                return t
            continue
        if s < a:
            return t
        if s <= b:
            return t + (s - a) / sp
        t += (b - a) / sp
    return t


def game_end(): return out_t(CUT_END)
def total(): return game_end() + ENDFREEZE


if __name__ == '__main__':
    for s in SEGS:
        print(s)
    print('game end', round(game_end(), 1), 'total', round(total(), 1))

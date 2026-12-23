# Oman episode timeline. src/raw.mp4 (2688x1216, 60fps). Intro = cleaned drone flyover (drone_clean.mkv).
import subprocess
SRC = '/home/user/oman/src/raw.mp4'
DRONE = '/home/user/oman/build/drone_clean.mkv'
INTRO = 21.3
CUT_END = 446.0
CUTS = [(352.5, 366.5), (380.5, 431.0)]          # most of the pack opening
ENDFREEZE = 16.5
FREEZES = [(113.0, 5.0)]                          # "did you know" card: Oman forts
FINDS = [22.8, 38.8, 57.4, 86.4, 108.0, 133.1, 146.0, 177.8, 210.8, 234.4, 277.4, 327.8]
NAMES = ['المعلّق 🧗', 'نجم الشاشة 📺', 'المبلول 💦', 'العطّار الخفي 👻', 'حارس الحصن 🏰', 'فوق البرج 🗼',
         'الشيخ 🛋️', 'المصاب 🤕', 'الاحتياطي 🪑', 'الصقر 🦅', 'النوخذة ⛵', 'الخفي الهارب 🏃']
STADIUMS = [(0.0, 'ملعب مسقط الكبير 🇴🇲', 12)]


def _lines():
    out = []
    for ln in open('/home/user/oman/build/lines.tsv', encoding='utf8'):
        i, a, _ = ln.rstrip('\n').split('\t')
        if a[0] in 'ie': continue
        d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'/home/user/oman/build/vo/{i}.wav']))
        out.append((float(a), d))
    return out


KEEP = [(max(0, a - 1.0), a + d + 0.6, 1.0) for a, d in _lines()] + [(t - 2.5, t + 3.0, 1.0) for t in FINDS] + [
    (0.0, 16.0, 1.0), (76.0, 90.0, 1.0), (312.0, 352.5, 1.0), (366.5, 380.5, 1.0), (431.0, CUT_END, 1.0)]
FAST = 1.7


def _xcuts():
    iv = sorted((a, b) for a, b, s in KEEP)
    m = []
    for a, b in iv:
        if m and a <= m[-1][1]: m[-1] = (m[-1][0], max(m[-1][1], b))
        else: m.append((a, b))
    xs = []
    for (a0, b0), (a1, b1) in zip(m, m[1:]):
        if a1 - b0 > 12.0 and not any(x < a1 and b0 < y for x, y in CUTS):
            xs.append((round(b0 + 3.0, 2), round(a1 - 3.0, 2)))
    return xs


XCUTS = _xcuts()
XD = 0.6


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
    for a, b, sp in segs:
        for t, d in FREEZES:
            if t == a:
                out.append((t, t, 0, d))
        for x, y in XCUTS:
            if y == a:
                out.append((x, y, -1, XD))
        for x, y in CUTS:                     # hard cuts in the pack opening get a dissolve too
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
    print('XCUTS', XCUTS)
    for s in SEGS:
        print(s)
    print('game end', round(game_end(), 1), 'total', round(total(), 1))

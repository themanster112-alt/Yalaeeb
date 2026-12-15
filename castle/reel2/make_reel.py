# Castle Heroes promo reel v2 (9:16): game panel (right) + small knight box (left column, moves per stage)
# + word-by-word captions + music. usage: python3 make_reel.py base | caps | render
import json, subprocess, sys, os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, '/home/user/avatar')
D = '/home/user/castle/reel2'; SRC = '/home/user/castle/promo/src/rec1.mp4'; FPS = 30
# ---- edit list: (a, b, speed, hold) in rec1 seconds
SEGS = [(0.0, 6.6, 1.0, 0), (54.0, 56.0, 1.0, 0), (66.0, 71.6, 2.5, 0), (71.6, 73.6, 1.0, 0.2),
        (92.0, 97.6, 2.5, 0), (97.6, 98.6, 1.0, 0), (98.6, 100.0, 1.0, 2.6), (112.0, 113.6, 1.0, 0),
        (134.0, 141.0, 1.0, 0), (141.0, 142.7, 1.0, 0), (158.0, 160.4, 1.0, 0), (161.0, 170.0, 1.7, 0),
        (170.0, 171.0, 1.0, 0), (171.0, 172.8, 1.0, 1.2), (172.8, 176.0, 1.0, 2.2),
        (186.0, 190.6, 1.1, 0), (190.6, 193.6, 1.0, 1.4), (194.4, 195.4, 1.0, 6.4)]
# ---- lines at rec1 anchors
LINES = [('I1', 0.2), ('S1', 54.1), ('T1', 66.1), ('T2', 72.0), ('G1', 92.1), ('G2', 97.7), ('G3', 99.6),
         ('S2', 112.1), ('O1', 134.1), ('O2', 137.8), ('O3', 141.6), ('S3', 158.1), ('P1', 161.1), ('P2', 170.1),
         ('P3', 171.9), ('P4', 173.4), ('P5', 186.1), ('P6', 190.8), ('E1', 194.5)]
SHOCK = [(98.75, 0.85), (171.0, 0.9)]          # quick upset pose before the sad lines (mouth still, no speech)
DINGS = [(72.0, 'ok'), (99.0, 'bad'), (141.0, 'ok'), (171.0, 'bad'), (173.0, 'ok'), (191.0, 'ok')]
# knight box y (top) per stage, from rec1 time
BOXY = [(0, 760), (54, 980), (112, 1180), (158, 250), (194, 760)]

def ot(s):
    t = 0
    for a, b, sp, h in SEGS:
        if s <= b: return t + max(0, s - a) / sp
        t += (b - a) / sp + h
    return t
END = sum((b - a) / sp + h for a, b, sp, h in SEGS); T = round(END, 3); N = int(T * FPS)
def dur(i): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{D}/vo/{i}.wav'], capture_output=True, text=True).stdout)
PL = []
for i, a in LINES:
    st = ot(a); d = dur(i)
    if PL and st < PL[-1][1] + PL[-1][2] + 0.08: print('PUSH', i, round(PL[-1][1] + PL[-1][2] + 0.08 - st, 2)); st = PL[-1][1] + PL[-1][2] + 0.08
    PL.append((i, st, d))
if PL[-1][1] + PL[-1][2] > T - 0.3: print('END LATE', round(PL[-1][1] + PL[-1][2] - T, 2))

# ---------------- base: blurred bg + game panel
PX, PY, PW = 290, 50, 780
def base():
    os.makedirs(f'{D}/seg', exist_ok=True); lst = []
    for k, (a, b, sp, h) in enumerate(SEGS):
        d = b - a; du = round(d / sp + h, 3); post = f',tpad=stop_mode=clone:stop_duration={h}' if h else ''
        fc = (f"[0:v]split[a][b];[a]crop=1216:2160:0:264,scale=1080:1920,boxblur=30:3,eq=brightness=-0.25:saturation=1.1[bg];"
              f"[b]crop=1216:2578:0:110,scale={PW}:-2,setsar=1[fg];[bg][fg]overlay={PX}:{PY},setpts=(PTS-STARTPTS)/{sp},fps={FPS}{post}[v]")
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', str(a), '-t', str(d), '-i', SRC, '-filter_complex', fc, '-map', '[v]', '-t', str(du),
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', f'{D}/seg/s{k:02d}.mkv'], check=True)
        lst.append(f"file 'seg/s{k:02d}.mkv'")
    open(f'{D}/list.txt', 'w').write('\n'.join(lst) + '\n')
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{D}/list.txt', '-c', 'copy', f'{D}/base.mkv'], check=True)
    print('base', T)

# ---------------- captions: chunks of <=3 words, current word gold
def chunks():
    out = []
    for i, st, d in PL:
        W = json.load(open(f'{D}/vo/{i}.words.json')); cur = []
        for w in W:
            cur.append(w)
            if len(cur) == 3 or w[0][-1] in '؟!،…?.': out.append((i, cur)); cur = []
        if cur: out.append((i, cur))
    return out
def caps():
    os.makedirs(f'{D}/cap', exist_ok=True); items = []
    for n, (i, ws) in enumerate(chunks()):
        for k in range(len(ws)):
            html = ' '.join(f'<span class="{"on" if j == k else ""}">{w[0]}</span>' for j, w in enumerate(ws))
            items.append({'id': f'c{n:03d}_{k}', 'html': html})
    json.dump(items, open(f'{D}/cap/items.json', 'w'), ensure_ascii=False)
    subprocess.run(['node', f'{D}/caps.js', f'{D}/cap'], check=True); print('caps', len(items))

# ---------------- knight
KD = '/home/user/castle/flow/k'; KM = json.load(open(f'{KD}/meta.json')); KFPS = 24
HEADS = json.load(open(f'{KD}/heads.json')); HS = 1.10; HX = 277.0; HY = 251.0
KC = (87, 71, 467, 471)     # head + shoulders crop of the normalised 554x986 frame
BW = 250; BH = 250
FC = {}
def kframe(c, k):
    k = max(0, min(KM[c] - 1, k)); key = (c, k)
    if key not in FC:
        if len(FC) > 500: FC.clear()
        im = Image.open(f'{KD}/{c}/{k:04d}.png').convert('RGBA'); h = HEADS[c]
        f = min(HS / h['s'], 1.25); A = 1 / f
        im = im.transform(im.size, Image.AFFINE, (A, 0, h['cx'] - A * HX, 0, A, h['cy'] - A * HY), Image.BICUBIC)
        FC[key] = im.crop(KC).resize((BW, BH), Image.LANCZOS)
    return FC[key]
def pp(c, x): L = KM[c]; k = int(x * KFPS) % (2 * L - 2); return k if k < L else 2 * L - 2 - k
def mix(a, b, w): return Image.blend(a, b, w)
TALK = [(st - 0.08, st + d + 0.08, n) for n, (i, st, d) in enumerate(PL)]
SHK = [(ot(a), ot(a) + d) for a, d in SHOCK]
def ease(x): x = min(max(x, 0), 1); return x * x * (3 - 2 * x)
def knight(t):
    for a, b in SHK:
        if a <= t < b: return kframe('shock', 60 + int((t - a) * KFPS))
    lf = kframe('listen', pp('listen', t))
    for a, b, n in TALK:
        if a - 0.2 <= t <= b + 0.2:
            c = 'sword' if PL[n][0] == 'E1' else 'talk'
            tf = kframe(c, pp(c, t - a + n * 2.3)) if c == 'talk' else kframe('sword', int((t - a) * KFPS))
            w = ease(min((t - (a - 0.2)) / 0.2, ((b + 0.2) - t) / 0.2, 1))
            return tf if w >= 1 else mix(lf, tf, w)
    return lf
TH = Image.open('/home/user/castle/hero/throne_bg.png').convert('RGBA')
s = BH * 1.6 / TH.height; TH = TH.resize((round(TH.width * s), round(TH.height * s)), Image.LANCZOS)
TH = TH.crop(((TH.width - BW) // 2, 40, (TH.width - BW) // 2 + BW, 40 + BH))
MASK = Image.new('L', (BW, BH), 0); ImageDraw.Draw(MASK).rounded_rectangle([0, 0, BW - 1, BH - 1], 26, fill=255)
def boxy(t):
    pts = [(ot(a), y) for a, y in BOXY]
    y = pts[0][1]
    for k, (ta, ya) in enumerate(pts):
        if t >= ta: y0 = pts[k - 1][1] if k else ya; y = y0 + (ya - y0) * ease((t - ta) / 0.5)
    return int(y)

# ---------------- render
def render():
    CH = chunks(); cues = []
    words = []
    for n, (i, ws) in enumerate(CH):
        st = [p for p in PL if p[0] == i][0][1]
        for k, w in enumerate(ws):
            a = st + w[1]; b = st + (ws[k + 1][1] if k + 1 < len(ws) else w[2] + 0.25)
            words.append((a, b, f'{D}/cap/c{n:03d}_{k}.png'))
    for k in range(len(words) - 1):   # keep the chunk up until the next word starts (no flicker inside a line)
        a, b, p = words[k]
        if words[k + 1][0] - b < 0.35: words[k] = (a, words[k + 1][0], p)
    CAP = {}
    frame0 = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); dr = ImageDraw.Draw(frame0)
    dr.rounded_rectangle([PX - 6, PY - 6, PX + PW + 5, PY + 1654 + 5], 22, outline=(255, 210, 63, 255), width=6)
    GP = Image.open(f'{D}/gp.png').convert('RGBA')
    vo_in = sum([['-i', f'{D}/vo/{i}.wav'] for i, _, _ in PL], [])
    nv = len(PL); fc = []; xs = []
    for j, (i, st, d) in enumerate(PL):
        ms = int(st * 1000); fc.append(f'[{j + 2}:a]volume=1.5,adelay={ms}|{ms}[x{j}]'); xs.append(f'[x{j}]')
    fc.append(f"{''.join(xs)}amix=inputs={nv}:normalize=0,apad,atrim=0:{T},asplit[voice][sc]")
    ds = []
    for j, (a, kind) in enumerate(DINGS):
        ms = int(ot(a) * 1000)
        e = "0.35*sin(2*PI*1320*t)*exp(-7*t)+0.25*sin(2*PI*1980*t)*exp(-9*t)" if kind == 'ok' else "0.30*sin(2*PI*180*t)*exp(-4*t)+0.2*sin(2*PI*120*t)*exp(-4*t)"
        fc.append(f"aevalsrc='{e}':s=48000:d=0.7,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]"); ds.append(f'[d{j}]')
    fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
    fc.append(f"[{nv + 2}:a]volume=0.20,aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{T}[g];[g][sc]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=500[gd];"
              f"[gd][voice][dg]amix=inputs=3:normalize=0,afade=t=out:st={T - 1.0}:d=1.0,alimiter=limit=0.95[ao]")
    fc.append("[0:v][1:v]overlay=0:0:format=auto[vout]")
    ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/base.mkv', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '1080x1920', '-r', str(FPS), '-i', '-',
                           *vo_in, '-i', '/home/user/castle/ep/music/m1.mp3', '-filter_complex', ';'.join(fc), '-map', '[vout]', '-map', '[ao]', '-t', str(T),
                           '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', str(FPS), '-c:a', 'aac', '-b:a', '192k',
                           '-movflags', '+faststart', '/home/user/castle/abtal_alqalaa_reel2.mp4'], stdin=subprocess.PIPE)
    GPT = ot(194.4) + 0.6
    for f in range(N):
        t = f / FPS; out = frame0.copy()
        # knight box
        y = boxy(t); x = 20
        sh = Image.new('L', (BW + 50, BH + 50), 0); ImageDraw.Draw(sh).rounded_rectangle([25, 25, 25 + BW, 25 + BH], 26, fill=160); sh = sh.filter(ImageFilter.GaussianBlur(12))
        out.paste(Image.new('RGBA', sh.size, (0, 0, 0, 255)), (x - 25 + 4, y - 25 + 8), sh)
        ImageDraw.Draw(out).rounded_rectangle([x - 7, y - 7, x + BW + 6, y + BH + 6], 32, fill=(255, 210, 63, 255))
        kb = TH.copy(); kb.alpha_composite(knight(t)); out.paste(kb, (x, y), MASK)
        # caption
        for a, b, p in words:
            if a <= t < b:
                if p not in CAP: CAP = {p: Image.open(p).convert('RGBA')}
                out.alpha_composite(CAP[p]); break
        # Google Play card at the end
        if t >= GPT:
            k = ease((t - GPT) / 0.35); g = GP.copy()
            if k < 1: g.putalpha(g.getchannel('A').point(lambda v: int(v * k)))
            out.alpha_composite(g, (0, int(40 * (1 - k))))
        ff.stdin.write(out.tobytes())
    ff.stdin.close(); ff.wait(); print('done', T)

if __name__ == '__main__':
    print('total', T, 'lines end', round(PL[-1][1] + PL[-1][2], 2))
    for a in sys.argv[1:]: {'base': base, 'caps': caps, 'render': render}[a]()

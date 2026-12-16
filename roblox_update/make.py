# Ya La'eeb update short: pets, runners, Friday event (gamer voice). modes: prep | render
import json, os, sys, math, subprocess, random, re
from PIL import Image, ImageDraw, ImageFilter
D = '/home/user/roblox_update'; FPS = 30; W, H = 1080, 1920
LINES = [l.split('\t')[0] for l in open(f'{D}/lines.tsv', encoding='utf8')]
def dur(i): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{D}/vo/{i}.wav'], capture_output=True, text=True).stdout)
WD = {i: json.load(open(f'{D}/vo/{i}.words.json')) for i in LINES}
PL = []; t = 4.75
for i in LINES: d = dur(i); PL.append((i, t, d)); t += d + 0.14 + 0
T = round(PL[-1][1] + PL[-1][2] + 2.0, 2); N = int(T * FPS)
ST = {i: s for i, s, d in PL}
def wt(i, k): return ST[i] + WD[i][k][1]
# card events: (time, card, anim)
VB = [(0.45 + k * 1.0, 40, y) for k, y in enumerate([150, 370, 590, 860])]
EV = [(0.05, 'chat', 'pop'), (ST['R2'] - 0.08, 'pet', 'flip'), (wt('R2', 3) - 0.1, 'shop', 'tilt'),
      (ST['R3'] - 0.08, 'runner', 'slide'), (wt('R3', 4) - 0.1, 'chase', 'flip'),
      (ST['E4'] - 0.08, 'event', 'pop'), (ST['E5'] - 0.08, 'end', 'flip')]
RINGS = {}
CHIPS = [('done', ST['R1'] - 0.05, 540, 760)]
C = json.load(open(f'{D}/cards.json'))
BOXW, BOXH, CY = 900, 1100, 800
def fit(w, h): s = min(BOXW / w, BOXH / h); return int(w * s) // 2 * 2, int(h * s) // 2 * 2, s
def life(k): return (EV[k + 1][0] if k + 1 < len(EV) else T) - EV[k][0] + 0.5
def prep():
    os.makedirs(f'{D}/cf', exist_ok=True); os.makedirs(f'{D}/gfx', exist_ok=True); os.makedirs(f'{D}/cap', exist_ok=True)
    # heroes art for graphic cards
    for k, (t0, n, a) in enumerate(EV):
        if n not in C: continue
        c = C[n]; x, y, w, h = c['crop']; ow, oh, s = fit(w, h)
        os.makedirs(f'{D}/cf/{n}', exist_ok=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['t']), '-i', c['src'], *(['-frames:v', '1'] if c.get('still') else ['-t', str(life(k))]),
                        '-vf', f"{c.get('pre', '')}fps={FPS},crop={w}:{h}:{x}:{y},scale={ow}:{oh}:flags=lanczos", f'{D}/cf/{n}/%04d.jpg', '-q:v', '2'], check=True)
        print(n, ow, oh, flush=True)
    items = []
    for n, (i, ws) in enumerate(chunks()):
        for k in range(len(ws)):
            html = ' '.join(f'<span class="{"on" if j == k else ""}">{re.sub("[\u064B-\u0652]", "", w[0])}</span>' for j, w in enumerate(ws))
            items.append({'id': f'c{n:03d}_{k}', 'html': html})
    json.dump(items, open(f'{D}/cap/items.json', 'w'), ensure_ascii=False)
    subprocess.run(['node', f'{D}/gfx.js', D], check=True); print('caps', len(items))
def chunks():
    out = []
    for i, st, d in PL:
        cur = []
        for w in WD[i]:
            cur.append(w)
            if len(cur) == 3 or w[0][-1] in '؟!،…?.': out.append((i, cur)); cur = []
        if cur: out.append((i, cur))
    return out
def ease(x): x = min(max(x, 0), 1); return x * x * (3 - 2 * x)
def backout(x, s=1.7): x = min(max(x, 0), 1) - 1; return x * x * ((s + 1) * x + s) + 1
def bg_base():
    im = Image.new('RGB', (W, H)); px = im.load()
    g = Image.radial_gradient('L').resize((W * 2, H * 2)).crop((W // 2, H // 2 - 200, W // 2 + W, H // 2 - 200 + H))
    a = Image.new('RGB', (W, H), (40, 26, 92)); b = Image.new('RGB', (W, H), (8, 5, 20))
    im = Image.composite(b, a, g)
    pat = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(pat)
    for yy in range(-60, H + 60, 120):
        for xx in range(-60, W + 60, 120):
            o = 60 if (yy // 120) % 2 else 0; cx, cy = xx + o, yy
            d.polygon([(cx, cy - 22), (cx + 22, cy), (cx, cy + 22), (cx - 22, cy)], outline=(255, 210, 63, 28), width=3)
    im = im.convert('RGBA'); im.alpha_composite(pat); return im
def rr_mask(w, h, r):
    m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, w - 1, h - 1], r, fill=255); return m
CACHE = {}
def card_img(n, lt):
    if n in C:
        fr = sorted(os.listdir(f'{D}/cf/{n}')); k = min(int(lt * FPS), len(fr) - 1)
        im = Image.open(f'{D}/cf/{n}/{fr[k]}').convert('RGBA')
        if C[n].get('rec') and (TIME * 2) % 2 < 1.4: im.alpha_composite(RECI, (24, 24))
        if n in RINGS:
            x, y, w, h = C[n]['crop']; s = im.width / w; r = C[n]['ring']; rt = TIME - RINGS[n]
            if rt > 0:
                p = backout(rt / 0.35); pulse = 6 * math.sin(rt * 7)
                e = (1 - p) * 60 + pulse
                ov = Image.new('RGBA', im.size, (0, 0, 0, 0)); dd = ImageDraw.Draw(ov)
                box = [r[0] * s - 14 - e, r[1] * s - 14 - e, r[2] * s + 14 + e, r[3] * s + 14 + e]
                dd.rounded_rectangle(box, 30, outline=(255, 210, 63, int(255 * min(1, rt / 0.15))), width=12)
                im.alpha_composite(ov)
    else:
        if n not in CACHE: CACHE[n] = Image.open(f'{D}/gfx/{n}.png').convert('RGBA')
        im = CACHE[n].copy()
        if n == 'chat':
            for k, (t0, bx, by) in enumerate(VB):
                lt2 = TIME - t0
                if lt2 <= 0: continue
                key = ('v', k)
                if key not in CACHE: CACHE[key] = (Image.open(f'{D}/gfx/v{k + 1}.png').convert('RGBA'), Image.open(f'{D}/gfx/v{k + 1}_p.png').convert('RGBA'))
                b0, b1 = CACHE[key]; s = 0.55 + 0.45 * backout(lt2 / 0.3, 2.0)
                pf = (lt2 - 0.25) / 0.85
                b = b0.copy()
                if 0 < pf < 1:
                    w = int(b.width * pf); b.alpha_composite(b1.crop((0, 0, w, b.height)), (0, 0))
                if s < 0.999: b = b.resize((max(2, int(b.width * s)), max(2, int(b.height * s))), Image.BILINEAR)
                im.alpha_composite(b, (int(bx + 410 - b.width / 2), int(by + b0.height / 2 - b.height / 2)))
    key = ('m', im.size)
    if key not in CACHE:
        w, h = im.size; m = rr_mask(w, h, 40)
        bd = Image.new('RGBA', (w + 20, h + 20), (0, 0, 0, 0)); ImageDraw.Draw(bd).rounded_rectangle([0, 0, w + 19, h + 19], 48, fill=(255, 210, 63, 255))
        sh = Image.new('RGBA', (w + 100, h + 100), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle([40, 55, w + 60, h + 75], 50, fill=(0, 0, 0, 170)); sh = sh.filter(ImageFilter.GaussianBlur(18))
        CACHE[key] = (m, bd, sh)
    m, bd, sh = CACHE[key]
    out = sh.copy(); out.alpha_composite(bd, (40, 40)); c = im.copy(); c.putalpha(m); out.alpha_composite(c, (50, 50)); return out
def place(frame, img, sx, sy, rot, dx, dy, alpha):
    if sx <= 0.01 or sy <= 0.01 or alpha <= 0.01: return
    w, h = img.size; im = img.resize((max(2, int(w * sx)), max(2, int(h * sy))), Image.BILINEAR)
    if abs(rot) > 0.05: im = im.rotate(rot, Image.BICUBIC, expand=True)
    if alpha < 1: a = im.getchannel('A').point(lambda v: int(v * alpha)); im.putalpha(a)
    frame.alpha_composite(im, (int(W / 2 - im.width / 2 + dx), int(CY - im.height / 2 + dy)))
ROTS = [-2, 2, -1.5, 1.5, 0, -2.5, 2.5]
def render():
    global TIME
    words = []
    for n, (i, ws) in enumerate(chunks()):
        for k, w in enumerate(ws):
            a = ST[i] + w[1]; b = ST[i] + (ws[k + 1][1] if k + 1 < len(ws) else w[2] + 0.25)
            words.append((a, b, f'{D}/cap/c{n:03d}_{k}.png'))
    for k in range(len(words) - 1):
        a, b, p = words[k]
        if words[k + 1][0] - b < 0.4: words[k] = (a, words[k + 1][0], p)
    global RECI; RECI = Image.open(f'{D}/gfx/rec.png').convert('RGBA'); BG = bg_base(); HDR = Image.open(f'{D}/gfx/header.png').convert('RGBA')
    random.seed(3); SP = [(random.uniform(0, W), random.uniform(0, H), random.uniform(20, 60), random.uniform(2, 5), random.uniform(0, 6)) for _ in range(45)]
    CHI = {n: Image.open(f'{D}/gfx/{n}.png').convert('RGBA') for n, _, _, _ in CHIPS}
    # audio graph
    vo_in = sum([['-i', f'{D}/vo/{i}.wav'] for i, _, _ in PL], []); nv = len(PL); fc = []; xs = []
    for j, (i, st, d) in enumerate(PL):
        ms = int(st * 1000); fc.append(f'[{j + 1}:a]volume=1.6,adelay={ms}|{ms}[x{j}]'); xs.append(f'[x{j}]')
    fc.append(f"{''.join(xs)}amix=inputs={nv}:normalize=0,apad,atrim=0:{T},asplit[voice][sc]")
    sfx = [(t0, 'wh') for t0, n, a in EV] + [(t0, 'pop') for n, t0, x, y in CHIPS] + [(t0, 'pop') for t0 in RINGS.values()] + [(EV[5][0] + 0.3, 'ding'), (ST['R1'], 'ding')] + [(t0, 'msg') for t0, _, _ in VB]
    ds = []
    for j, (a, kind) in enumerate(sfx):
        ms = max(0, int((a - (0.12 if kind == 'wh' else 0)) * 1000))
        if kind == 'wh': src = "anoisesrc=color=pink:d=0.42:a=0.9,bandpass=f=1400:w=1800,afade=t=in:d=0.26:curve=exp,afade=t=out:st=0.26:d=0.16,volume=0.55"
        elif kind == 'pop': src = "aevalsrc='0.5*sin(2*PI*(500+1800*t)*t)*exp(-22*t)':s=48000:d=0.25"
        elif kind == 'msg': src = "aevalsrc='0.35*sin(2*PI*880*t)*exp(-14*t)*lt(t,0.09)+0.35*sin(2*PI*1320*(t-0.09))*exp(-12*(t-0.09))*gte(t,0.09)':s=48000:d=0.45"
        else: src = "aevalsrc='0.35*sin(2*PI*1320*t)*exp(-6*t)+0.25*sin(2*PI*1980*t)*exp(-8*t)':s=48000:d=0.9"
        fc.append(f"{src},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[d{j}]"); ds.append(f'[d{j}]')
    fc.append(f"{''.join(ds)}amix=inputs={len(ds)}:normalize=0,apad,atrim=0:{T}[dg]")
    fc.append(f"[{nv + 1}:a]volume=0.22,aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{T}[g];[g][sc]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=400[gd];"
              f"[gd][voice][dg]amix=inputs=3:normalize=0,afade=t=in:d=0.3,afade=t=out:st={T - 1.0}:d=1.0,alimiter=limit=0.95[ao]")
    ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           *vo_in, '-i', '/home/user/morocco/build/music/m1.mp3', '-filter_complex', ';'.join(fc), '-map', '0:v', '-map', '[ao]', '-t', str(T),
                           '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
                           '-movflags', '+faststart', '/home/user/roblox_update/ya_laeeb_pets_runners_event_short.mp4'], stdin=subprocess.PIPE)
    CAPI = {}
    for f in range(N):
        t = f / FPS; TIME = t; fr = BG.copy(); d = ImageDraw.Draw(fr)
        for x, y, sp, r, ph in SP:
            yy = (y - sp * t) % H; a = int(60 + 50 * math.sin(t * 2 + ph)); d.ellipse([x - r, yy - r, x + r, yy + r], fill=(255, 210, 63, a))
        fr.alpha_composite(HDR, (0, 40))
        # cards: current and the one leaving
        cur = max([k for k in range(len(EV)) if EV[k][0] <= t] or [0])
        for k in ([cur - 1] if cur > 0 else []) + [cur]:
            t0, n, an = EV[k]; lt = t - t0
            if lt < 0: continue
            rot0 = ROTS[k % len(ROTS)]; drift = 1 + 0.035 * min(lt / 3, 1); sway = 0.7 * math.sin(lt * 1.6)
            sx = sy = drift; rot = rot0 + sway; dx = dy = 0; al = 1.0
            p = lt / 0.42
            if p < 1:
                if an == 'pop': s = 0.25 + 0.75 * backout(p, 2.2); sx = sy = s * drift; al = min(1, p * 4)
                elif an == 'flip': sx = drift * abs(math.cos((1 - ease(p)) * math.pi / 2)); rot = rot0 * ease(p)
                elif an == 'tilt': rot = 28 * (1 - ease(p)) + rot0; dx = 900 * (1 - backout(p, 1.2))
                elif an == 'slide': dy = 1300 * (1 - backout(p, 1.3))
            if k < cur:   # leaving
                q = ease((t - EV[cur][0]) / 0.3)
                if q >= 1: continue
                sx *= 1 - 0.35 * q; sy *= 1 - 0.35 * q; dx -= 700 * q * (1 if k % 2 else -1); rot += 20 * q * (1 if k % 2 else -1); al *= 1 - q
            place(fr, card_img(n, lt), sx, sy, rot, dx, dy + (8 * math.sin(lt * 2.1)), al)
        for n, t0, cx, cy in CHIPS:
            lt = t - t0
            if lt > 0 and t < EV[1][0]:
                s = backout(lt / 0.35, 2.5); im = CHI[n]
                if s > 0.02:
                    im2 = im.resize((max(2, int(im.width * s)), max(2, int(im.height * s))), Image.BILINEAR)
                    fr.alpha_composite(im2, (int(cx - im2.width / 2), int(cy - im2.height / 2)))
        for a, b, p in words:
            if a <= t < b:
                if p not in CAPI: CAPI = {p: Image.open(p).convert('RGBA')}
                ci = CAPI[p]; pp = min(1, (t - a) / 0.12); s = 0.9 + 0.1 * backout(pp)
                if s != 1: ci = ci.resize((int(W * s), int(260 * s)), Image.BILINEAR)
                fr.alpha_composite(ci, (int(W / 2 - ci.width / 2), int(1560 - ci.height / 2)))
                break
        ff.stdin.write(fr.tobytes())
        if f % 150 == 0: print('f', f, '/', N, flush=True)
    ff.stdin.close(); ff.wait(); print('done', T)
TIME = 0
if __name__ == '__main__':
    print('T', T, [(i, round(s, 2)) for i, s, d in PL])
    {'prep': prep, 'render': render}[sys.argv[1]]()

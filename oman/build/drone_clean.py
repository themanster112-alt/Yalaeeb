# Drone flyover of Muscat stadium: crop out Roblox/camera UI, find the grey touch dots and inpaint them.
# out: drone_clean.mkv (1920x1080, 60fps, no audio)
import cv2, numpy as np, subprocess
SRC = '/home/user/oman/src/drone.mp4'
X0, Y0, W, H = 400, 82, 2016, 1134          # inside the UI (buttons top-left, camera controls right)
cap = cv2.VideoCapture(SRC)
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', '1920x1080', '-r', '60', '-i', '-',
                       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', 'drone_clean.mkv'], stdin=subprocess.PIPE)
hist = [[], [], []]; n = 0; hits = 0
yy, xx = np.mgrid[-40:41, -40:41]; dist = np.hypot(yy, xx)
while True:
    ok, f = cap.read()
    if not ok: break
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV)
    c = cv2.HoughCircles(cv2.GaussianBlur(g, (5, 5), 1), cv2.HOUGH_GRADIENT, 1, 40, param1=60, param2=20, minRadius=18, maxRadius=32)
    found = []
    for x, y, r in (c[0] if c is not None else []):
        x, y, r = int(x), int(y), int(r)
        if not (45 <= x < f.shape[1] - 45 and 45 <= y < f.shape[0] - 45): continue
        pg = g[y - 40:y + 41, x - 40:x + 41].astype(float); ps = hsv[y - 40:y + 41, x - 40:x + 41, 1].astype(float)
        inn = dist < r * 0.7; ring = (dist > r + 4) & (dist < r + 12)
        # dot: flat light grey, low saturation, a bit different from its surroundings
        if pg[inn].std() < 16 and 130 < pg[inn].mean() < 235 and ps[inn].mean() < 45 and abs(pg[inn].mean() - pg[ring].mean()) > 4:
            found.append((x, y, r))
    # keep dots seen near the same spot in the last frames too (touches persist), plus carry them 2 frames
    m = np.zeros(g.shape, np.uint8)
    for x, y, r in found + sum(hist, []):
        cv2.circle(m, (x, y), r + 7, 255, -1)
    if found: hits += 1
    hist = hist[1:] + [found]
    f = cv2.inpaint(f, m, 5, cv2.INPAINT_TELEA) if m.any() else f
    out = cv2.resize(f[Y0:Y0 + H, X0:X0 + W], (1920, 1080), interpolation=cv2.INTER_AREA)
    ff.stdin.write(out.tobytes()); n += 1
ff.stdin.close(); ff.wait(); print('frames', n, 'with dots', hits)

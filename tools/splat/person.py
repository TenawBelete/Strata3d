#!/usr/bin/env python3
"""Cut a person out of a trained capture and fit them to their real height.
Usage: python3 tools/splat/person.py .splat/me trained.ply out.ply out.json HEIGHT_M

The photos were taken walking in rings around someone standing still, the first photo from the front.
  up      = the axis of the rings (sign from the phones' own 'up')
  centre  = the point every photo looks at
  floor   = the densest flat layer around the feet; top of head = highest solid point above the feet
  scale   = HEIGHT_M / (head - floor)
Keeps everything within 0.6 m of the body and above the floor, then only the one connected body
(drops background, floor and floaters). The splat file itself is not moved: out.json holds the matrix
that takes it to 'feet at the origin, y up, facing +z, metres'."""
import sys, os, json, math, datetime
from collections import deque
import numpy as np
from PIL import Image

D, SRC, DST, JS, HM = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], float(sys.argv[5])
LABEL = sys.argv[6] if len(sys.argv) > 6 else ''


def qrot(q):
    w, x, y, z = q
    return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)],
                     [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])


def unit(v):
    return v/np.linalg.norm(v)


# ---- cameras -------------------------------------------------------------------------------------------
cams = {}
L = [l for l in open(os.path.join(D, 'txt/images.txt')) if not l.startswith('#')]
for i in range(0, len(L), 2):
    p = L[i].split()
    if len(p) < 10:
        continue
    R = qrot([float(v) for v in p[1:5]]); t = np.array([float(v) for v in p[5:8]])
    cams[p[9]] = dict(C=-R.T@t, R=R)
names = sorted(cams)
if len(names) < 20:
    sys.exit('only %d photos placed' % len(names))
C = np.array([cams[n]['C'] for n in names])
view = np.array([cams[n]['R'].T@[0, 0, 1.0] for n in names])


def orient(n):
    try:
        return Image.open(os.path.join(D, 'images', n)).getexif().get(274, 1)
    except Exception:
        return 1


# 'up' in each photo's pixels: plain (-y), or turned by the photo's EXIF orientation
up_plain = np.array([cams[n]['R'].T@[0, -1.0, 0] for n in names])
turn = {6: [-1.0, 0, 0], 8: [1.0, 0, 0], 3: [0, 1.0, 0]}
up_exif = np.array([cams[n]['R'].T@np.array(turn.get(orient(n), [0, -1.0, 0])) for n in names])
_, S, Vt = np.linalg.svd(C - C.mean(0))
axis = Vt[2]
cand = [unit(up_plain.mean(0)), unit(up_exif.mean(0))]
best = max(cand, key=lambda c: abs(c@axis))
U = axis*np.sign(best@axis) if S[2] < 0.6*S[1] else best
print('up from the photo rings (agreement %.2f, ring flatness %.2f)' % (abs(best@axis), S[2]/S[1]))
# a consistent reconstruction has (nearly) every photo upright; a folded one has two groups pointing opposite ways
ups = up_exif if best is cand[1] else up_plain
e = np.linalg.svd(ups, full_matrices=False)[2][0]
flip = min(float(np.mean(ups@e > 0.5)), float(np.mean(ups@e < -0.5)))
if flip > 0.15:
    sys.exit('the photo positions are inconsistent (%.0f%% of photos upside down relative to the rest): the 3D reconstruction folded. '
             'Take the photos with more background in view, or rerun with stronger matching.' % (100*flip))

# the point all photos look at
A = np.zeros((3, 3)); b = np.zeros(3)
for c, d in zip(C, view):
    P_ = np.eye(3) - np.outer(d, d); A += P_; b += P_@c
P = np.linalg.solve(A, b)


def split(X, origin):
    v = X - origin; h = v@U; hor = v - np.outer(h, U); return h, hor


hc, horc = split(C, P)
rcam = float(np.median(np.linalg.norm(horc, axis=1)))
print('%d photos, ring radius %.3f (model units)' % (len(names), rcam))

# ---- splats --------------------------------------------------------------------------------------------
f = open(SRC, 'rb'); hdr = b''
while not hdr.endswith(b'end_header\n'):
    hdr += f.readline()
lines = hdr.decode().splitlines(); n = int([l for l in lines if l.startswith('element vertex')][0].split()[-1])
props = [l.split()[-1] for l in lines if l.startswith('property')]
data = np.frombuffer(f.read(), dtype=np.dtype([(p, '<f4') for p in props]), count=n)
X = np.stack([data['x'], data['y'], data['z']], 1).astype(np.float64)
op = 1/(1+np.exp(-data['opacity'].astype(np.float64)))
size = np.exp(np.max(np.stack([data['scale_%d' % i] for i in range(3)], 1), 1).astype(np.float64))
h, hor = split(X, P); rho = np.linalg.norm(hor, axis=1)
solid = op > 0.5

# floor: the densest level in a ring around the feet, below the look-at point
ring = solid & (rho > 0.25*rcam) & (rho < 0.6*rcam) & (h < 0)
if ring.sum() >= 200:
    bw = 0.005*rcam; lo = np.percentile(h[ring], 1)
    hist, edges = np.histogram(h[ring], bins=np.arange(lo, 0, bw))
    hist = np.convolve(hist, [1, 2, 3, 2, 1], 'same')
    floor = float(edges[np.argmax(hist)] + bw/2)
else:                         # plain studio floor with nothing on it: the soles of the feet are the floor
    near = solid & (rho < 0.3*rcam)
    floor = float(np.percentile(h[near], 0.3))
    print('no textured ground around the person (%d points); using the soles of the feet' % ring.sum())

# top of the head: highest solid point near the axis
body = solid & (rho < 0.3*rcam) & (h > floor + 0.02*rcam)
if body.sum() < 500:
    sys.exit('could not find a person in the middle of the photos (%d points)' % body.sum())
top = float(np.percentile(h[body], 99.7))
hu = top - floor; s = HM/hu
print('person: %.3f units tall, photographer %.2f m away on average' % (hu, rcam*s))
if not 0.6 < rcam*s < 5:
    print('WARNING: the photos were taken %.1f m away on average (expected about 1.5–2.5 m); check the result' % (rcam*s))

# centre on the torso, then keep the body
torso = body & ((h - floor)*s > 0.25) & ((h - floor)*s < 0.6)   # legs: the hands never reach this low
off = np.zeros(3)
if torso.sum() > 50:                                   # middle between the legs
    E1 = unit(np.cross(U, [1.0, 0, 0] if abs(U[0]) < 0.9 else [0, 1.0, 0])); E2 = np.cross(U, E1)
    for E in (E1, E2):
        a = hor[torso]@E; off += E*(np.percentile(a, 10) + np.percentile(a, 90))/2
O = P + floor*U + off
h, hor = split(X, O); hm = h*s; rm = np.linalg.norm(hor, axis=1)*s
keep = (rm < 0.6) & (hm > 0.012) & (hm < HM + 0.10) & (size*s < 0.15) & (op > 0.02)
print('inside the body volume: %d of %d' % (keep.sum(), n))

# one connected body: 2 cm cells of fairly solid splats, keep the largest connected group (and its neighbours)
cell = 0.02/s
K = np.floor(X/cell).astype(np.int64)
key = lambda k: (k[:, 0]*73856093) ^ (k[:, 1]*19349663) ^ (k[:, 2]*83492791)
occ = keep & (op > 0.15)
cells = {}
for i in np.nonzero(occ)[0]:
    cells.setdefault(tuple(K[i]), 0)
seen = {}; groups = []
nb = [(a, b_, c) for a in (-1, 0, 1) for b_ in (-1, 0, 1) for c in (-1, 0, 1) if (a, b_, c) != (0, 0, 0)]
for start in cells:
    if start in seen:
        continue
    g = len(groups); seen[start] = g; q = deque([start]); cnt = 0
    while q:
        k = q.popleft(); cnt += 1
        for d in nb:
            m = (k[0]+d[0], k[1]+d[1], k[2]+d[2])
            if m in cells and m not in seen:
                seen[m] = g; q.append(m)
    groups.append(cnt)
main = int(np.argmax(groups))
big = {g for g, c in enumerate(groups) if c >= max(40, 0.02*groups[main])}   # body parts; tiny groups = floaters
good = {k for k, g in seen.items() if g in big}
near = set()
for k in good:
    for d in nb + [(0, 0, 0)]:
        near.add((k[0]+d[0], k[1]+d[1], k[2]+d[2]))
inbody = np.array([tuple(k) in near for k in K[keep]])
idx = np.nonzero(keep)[0][inbody]
print('body: %d splats (%d pieces kept of %d)' % (len(idx), len(big), len(groups)))

out = data[idx]
open(DST, 'wb').write(hdr.decode().replace('element vertex %d' % n, 'element vertex %d' % len(idx)).encode() + out.tobytes())

# facing: towards the first photo (taken from the front)
c0 = C[0] - O; F = unit(c0 - (c0@U)*U); Rt = np.stack([np.cross(U, F), U, F])   # rows: right, up, forward
M = np.eye(4); M[:3, :3] = s*Rt; M[:3, 3] = -s*Rt@O
meta = dict(height=HM, kind='splat', file='me.spz', matrix=M.T.reshape(-1).round(9).tolist(),
            splats=int(len(idx)), photos=len(names), made=datetime.date.today().isoformat())
if LABEL:
    meta['label'] = LABEL
json.dump(meta, open(JS, 'w'), indent=1)
hb = (X[idx]@U - O@U)*s
print('done: %d splats, %.2f m tall (feet %.2f, head %.2f)' % (len(idx), HM, hb.min(), np.percentile(hb, 99.7)))

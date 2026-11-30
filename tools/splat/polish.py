#!/usr/bin/env python3
"""Finishing pass on a cleaned splat: remove floating noise, calm the ground, and give the colours a light polish.

Usage: python3 tools/splat/polish.py in.ply geo.json out.ply [--no-ground] [--no-colour]

- Noise: gaussians with almost no neighbours within half a metre are floaters (sky, reflections,
  mistakes between photos); removed.
- Ground: gaussians lying on the ground under the walk (pavement, asphalt, grass) are averaged with their
  neighbours over 30 cm, and their shimmer when you move (view-dependent colour) is halved. The ground
  reads as one clean surface instead of speckle.
- Colour: a light S-curve and +6% saturation, the way a photographer finishes a photo.
Numpy only."""
import json
import sys

import numpy as np

src, geof, dst = sys.argv[1:4]
opts = set(sys.argv[4:])
geo = json.load(open(geof)); M = np.array(geo['M']).reshape(4, 4).T
f = open(src, 'rb'); hdr = b''
while not hdr.endswith(b'end_header\n'):
    hdr += f.readline()
lines = hdr.decode().splitlines(); n = int([l for l in lines if l.startswith('element vertex')][0].split()[-1])
props = [l.split()[-1] for l in lines if l.startswith('property')]
d = np.frombuffer(f.read(), dtype=np.dtype([(p, '<f4') for p in props]), count=n).copy()
E = (M[:3, :3]@np.stack([d['x'], d['y'], d['z']]).astype(np.float64)).T + M[:3, 3]   # east, north, up metres

def cells(P, size):
    k = np.floor(P/size).astype(np.int64) + (1 << 20)
    return (k[:, 0] << 42) | (k[:, 1] << 21) | k[:, 2]

# ---- 1. floaters: fewer than 4 neighbours in the surrounding 27 cells of 25 cm --------------------------------
size = 0.25
key = cells(E, size); uniq, inv, cnt = np.unique(key, return_inverse=True, return_counts=True)
near = np.zeros(n, np.int64)
for dx in (-1, 0, 1):
    for dy in (-1, 0, 1):
        for dz in (-1, 0, 1):
            k = key + (dx << 42) + (dy << 21) + dz
            i = np.searchsorted(uniq, k); i = np.clip(i, 0, len(uniq) - 1)
            near += np.where(uniq[i] == k, cnt[i], 0)
lonely = near < 4
# only near the walk: far away (distant trees, buildings) points are big and sparse on purpose
cams_xy = np.array([c[:2] for c in geo['cams_enu_ground']]); cen = cams_xy.mean(0)
r90 = np.percentile(np.linalg.norm(cams_xy - cen, axis=1), 90)
lonely &= np.linalg.norm(E[:, :2] - cen, axis=1) < r90 + 25
print('floaters removed: %d (%.1f%%)' % (lonely.sum(), 100*lonely.mean()))

# ---- 2. ground: within 35 cm below / 15 cm above the ground under the nearest photo --------------------------
C0 = 0.28209479177387814
dc = np.stack([d['f_dc_0'], d['f_dc_1'], d['f_dc_2']], 1).astype(np.float64)
op = 1/(1 + np.exp(-d['opacity'].astype(np.float64)))
if '--no-ground' not in opts:
    cams = np.array([[c[0], c[1], c[3]] for c in geo['cams_enu_ground'] if c[3] is not None])
    g = np.empty(n)
    for a in range(0, n, 200000):                         # ground height under each gaussian: nearest camera's
        dist = ((E[a:a + 200000, None, :2] - cams[None, :, :2])**2).sum(2)
        g[a:a + 200000] = cams[dist.argmin(1), 2]
    ground = (E[:, 2] - g > -0.35) & (E[:, 2] - g < 0.15) & ~lonely
    gk = cells(np.column_stack([E[:, :2], np.zeros(n)]), 0.30)
    gu, ginv = np.unique(gk[ground], return_inverse=True)
    w = op[ground]
    mean = np.stack([np.bincount(ginv, w*dc[ground, c])/np.maximum(np.bincount(ginv, w), 1e-9) for c in range(3)], 1)
    dc[ground] = 0.5*dc[ground] + 0.5*mean[ginv]
    rest = [p for p in props if p.startswith('f_rest_')]
    for p in rest:
        d[p][ground] *= 0.5
    print('ground gaussians calmed: %d (%.1f%%)' % (ground.sum(), 100*ground.mean()))

# ---- 3. colour: gentle S-curve and +6% saturation -------------------------------------------------------------
if '--no-colour' not in opts:
    rgb = np.clip(0.5 + C0*dc, 0, 1)
    rgb = 0.5 + (rgb - 0.5)*1.05                          # a touch more contrast
    luma = rgb@[0.2126, 0.7152, 0.0722]
    rgb = luma[:, None] + (rgb - luma[:, None])*1.06      # a touch more colour
    dc = (np.clip(rgb, 0, 1) - 0.5)/C0
for c in range(3):
    d['f_dc_%d' % c] = dc[:, c]

out = d[~lonely]
open(dst, 'wb').write(hdr.decode().replace('element vertex %d' % n, 'element vertex %d' % len(out)).encode() + out.tobytes())
print('kept %d of %d' % (len(out), n))

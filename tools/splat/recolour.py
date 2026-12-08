#!/usr/bin/env python3
"""Eutopia4D: give sky-tinted splats the colour of their nearest good neighbours, instead of deleting them.

Usage: python3 tools/splat/recolour.py in.ply geo.json ground_grid.f32 out.ply [RADIUS_M=1.0]

Photos taken on foot see the sky behind branches and at a low angle over the ground; training mixes that
sky into the splats there, which show as blue-white fog, a dark-blue smudge in the trees, or pale flakes on
the ground. Deleting them thins the trees. Here each such splat keeps its place, size and opacity but takes
the opacity-weighted base colour of the good splats around it (within about RADIUS_M, on a voxel grid,
its own cell counting double), and loses its view-dependent colour (the part that turns blue at new angles).
Sky-tinted: blue clearly above red and at least green (any brightness) more than 1.5 m above the surveyed
ground; pale and bluish at ground level. Neutral greys (pavement, concrete) and greens are left alone.
Numpy only."""
import json
import sys

import numpy as np

src, geof, groundf, dst = sys.argv[1:5]
R = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
C0 = 0.28209479177387814

geo = json.load(open(geof)); M = np.array(geo['M']).reshape(4, 4).T
fh = open(src, 'rb'); hdr = b''
while not hdr.endswith(b'end_header\n'):
    hdr += fh.readline()
lines = hdr.decode().splitlines(); n = int([l for l in lines if l.startswith('element vertex')][0].split()[-1])
props = [l.split()[-1] for l in lines if l.startswith('property')]
d = np.frombuffer(fh.read(), dtype=np.dtype([(p, '<f4') for p in props]), count=n).copy()
E = (M[:3, :3] @ np.stack([d['x'], d['y'], d['z']]).astype(np.float64)).T + M[:3, 3]

g = np.fromfile(groundf, '<f4'); gnx, gny = int(g[0]), int(g[1]); gx0, gy0, gc = map(float, g[2:5])
G = g[5:5 + gnx * gny].astype(np.float64)
ix = np.floor((E[:, 0] - gx0) / gc).astype(np.int64); iy = np.floor((E[:, 1] - gy0) / gc).astype(np.int64)
ok = (ix >= 0) & (ix < gnx) & (iy >= 0) & (iy < gny)
ground = np.full(n, np.nan); ground[ok] = G[iy[ok] * gnx + ix[ok]]
dz = E[:, 2] - ground

dc = np.stack([d['f_dc_0'], d['f_dc_1'], d['f_dc_2']], 1).astype(np.float64)
rgb = np.clip(0.5 + C0 * dc, 0, 1); r, gg, b = rgb.T; bright = rgb.mean(1)
op = 1 / (1 + np.exp(-d['opacity'].astype(np.float64)))

high = np.isfinite(dz) & (dz > 1.5)
low = np.isfinite(dz) & (dz <= 1.5)
sky_high = high & (b > r + 0.03) & (b > gg)
sky_low = low & (b > r + 0.03) & (b >= gg - 0.01) & (bright > 0.45)
bad = sky_high | sky_low

good = ~bad & (op > 0.3)
# neighbour colours on a voxel grid (numpy only): opacity-weighted mean base colour of the good splats in
# each VOX-metre cell, then for every sky-tinted splat the mean over its 3x3x3 block of cells
VOX = R / 2
key = np.floor(E / VOX).astype(np.int64)
key -= key.min(0)
dims = key.max(0) + 3
def lin(k):
    return (k[:, 0] * dims[1] + k[:, 1]) * dims[2] + k[:, 2]
gk = lin(key[good] + 1)
uk, inv = np.unique(gk, return_inverse=True)
wsum_c = np.bincount(inv, weights=op[good])
csum = np.stack([np.bincount(inv, weights=op[good] * dc[good, c]) for c in range(3)], 1)
bk = key[bad] + 1
acc = np.zeros((bad.sum(), 3)); wacc = np.zeros(bad.sum())
for dx in (-1, 0, 1):
    for dy in (-1, 0, 1):
        for dzv in (-1, 0, 1):
            q = lin(bk + np.array([dx, dy, dzv]))
            pos = np.searchsorted(uk, q); pos = np.minimum(pos, len(uk) - 1); hit = uk[pos] == q
            wt = 1.0 if (dx, dy, dzv) == (0, 0, 0) else 0.5
            acc[hit] += wt * csum[pos[hit]]; wacc[hit] += wt * wsum_c[pos[hit]]
has = wacc > 0
newdc = acc / np.maximum(wacc, 1e-9)[:, None]

bi = np.flatnonzero(bad)[has]
dc[bi] = newdc[has]
d['f_dc_0'], d['f_dc_1'], d['f_dc_2'] = dc.T.astype(np.float32)
rest = [p for p in props if p.startswith('f_rest_')]
for p in rest:
    col = d[p]; col[bi] = 0; d[p] = col

with open(dst, 'wb') as o:
    o.write(hdr); o.write(d.tobytes())
print(f'sky-tinted splats: {bad.sum()} ({bad.mean():.1%}) · in the trees {sky_high.sum()}, on the ground {sky_low.sum()}')
print(f'recoloured from neighbours within {R:g} m: {has.sum()} · left as they were (no good neighbour): {(~has).sum()}')

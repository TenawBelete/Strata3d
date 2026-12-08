#!/usr/bin/env python3
"""Eutopia4D: split a street-level splat into the part the photos really cover and the rest.

Usage: python3 tools/splat/coverage_split.py in.ply geo.json ground_grid.f32 OUT_PREFIX [MAX_ANISO=6] [MIN_GROUND=8]

Photos taken on foot pin down a band a few metres either side of the walked path. Further out the model
holds only loose splats over empty space, so from the air the ground there reads as a pale hole (the sky
shows through where the map was cut away for the capture). This pass:
- maps ground coverage on a 1 m grid: a cell is covered when the opacity of splats within 1 m of the
  surveyed ground adds up to MIN_GROUND; small gaps are closed and enclosed holes filled;
- writes OUT_PREFIX.core.ply (splats over covered cells), OUT_PREFIX.outer.ply (the rest: far trees and
  background, useful on foot only) and OUT_PREFIX.mask.json (the coverage grid, for the viewer to cut the
  map only where the capture really replaces it);
- shortens needles (long axis at most MAX_ANISO x the middle axis), which show as spikes from new angles.
Frame: x, y east and north in metres from the capture origin, as geosplat.js's enu(). Numpy only."""
import base64
import json
import sys

import numpy as np

src, geof, groundf, prefix = sys.argv[1:5]
A = float(sys.argv[5]) if len(sys.argv) > 5 else 6.0
T = float(sys.argv[6]) if len(sys.argv) > 6 else 8.0

geo = json.load(open(geof)); M = np.array(geo['M']).reshape(4, 4).T
fh = open(src, 'rb'); hdr = b''
while not hdr.endswith(b'end_header\n'):
    hdr += fh.readline()
lines = hdr.decode().splitlines(); n = int([l for l in lines if l.startswith('element vertex')][0].split()[-1])
props = [l.split()[-1] for l in lines if l.startswith('property')]
d = np.frombuffer(fh.read(), dtype=np.dtype([(p, '<f4') for p in props]), count=n).copy()
E = (M[:3, :3] @ np.stack([d['x'], d['y'], d['z']]).astype(np.float64)).T + M[:3, 3]
op = 1 / (1 + np.exp(-d['opacity'].astype(np.float64)))

g = np.fromfile(groundf, '<f4'); gnx, gny = int(g[0]), int(g[1]); gx0, gy0, gc = map(float, g[2:5])
G = g[5:5 + gnx * gny].astype(np.float64)
ix = np.floor((E[:, 0] - gx0) / gc).astype(np.int64); iy = np.floor((E[:, 1] - gy0) / gc).astype(np.int64)
ok = (ix >= 0) & (ix < gnx) & (iy >= 0) & (iy < gny)
ground = np.full(n, np.nan); ground[ok] = G[iy[ok] * gnx + ix[ok]]
dz = E[:, 2] - ground

# coverage grid over the model's extent, 1 m
cell = 1.0
x0, y0 = np.floor(E[:, 0].min()) - 2, np.floor(E[:, 1].min()) - 2
nx = int(np.ceil(E[:, 0].max() - x0)) + 3; ny = int(np.ceil(E[:, 1].max() - y0)) + 3
cx = np.floor((E[:, 0] - x0) / cell).astype(np.int64); cy = np.floor((E[:, 1] - y0) / cell).astype(np.int64)
on_ground = np.isfinite(dz) & (np.abs(dz) < 1.0)
w = np.bincount(cy[on_ground] * nx + cx[on_ground], weights=op[on_ground], minlength=nx * ny).reshape(ny, nx)
cov = w >= T


def shift_or(m, r):
    out = m.copy()
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            if dx * dx + dy * dy <= r * r:
                out |= np.roll(np.roll(m, dy, 0), dx, 1)
    return out


def shift_and(m, r):
    out = m.copy()
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            if dx * dx + dy * dy <= r * r:
                out &= np.roll(np.roll(m, dy, 0), dx, 1)
    return out


raw = cov.sum()
cov = shift_and(shift_or(cov, 2), 2)                # close gaps up to ~3 m, edge where it was
# fill enclosed holes: flood the outside from the border
outside = np.zeros_like(cov); outside[0, :] = outside[-1, :] = outside[:, 0] = outside[:, -1] = True
outside &= ~cov
while True:
    grown = outside | (np.roll(outside, 1, 0) | np.roll(outside, -1, 0) | np.roll(outside, 1, 1) | np.roll(outside, -1, 1))
    grown &= ~cov
    if (grown == outside).all():
        break
    outside = grown
cov = ~outside

core = cov[np.clip(cy, 0, ny - 1), np.clip(cx, 0, nx - 1)]

s = np.stack([d['scale_0'], d['scale_1'], d['scale_2']], 1)
cap = np.sort(s, 1)[:, 1] + np.log(A)
needle = s.max(1) > cap
s = np.minimum(s, cap[:, None]); d['scale_0'], d['scale_1'], d['scale_2'] = s[:, 0], s[:, 1], s[:, 2]


def write(path, part):
    with open(path, 'wb') as o:
        o.write(hdr.replace(b'element vertex %d' % n, b'element vertex %d' % len(part)))
        o.write(part.tobytes())


write(prefix + '.core.ply', d[core]); write(prefix + '.outer.ply', d[~core])
bits = np.packbits(cov.astype(np.uint8).ravel())
json.dump({'frame': 'enu', 'x0': x0, 'y0': y0, 'cell': cell, 'nx': nx, 'ny': ny,
           'bits': base64.b64encode(bits.tobytes()).decode()}, open(prefix + '.mask.json', 'w'))
print(f'coverage: {raw} m² seen on the ground, {cov.sum()} m² after closing and filling ({nx}x{ny} grid)')
print(f'core: {core.sum()} splats ({op[core].sum() / op.sum():.1%} of opacity) · outer: {(~core).sum()}')
print(f'needles shortened: {needle.sum()} ({needle.mean():.1%}), max aniso {A:g}')

#!/usr/bin/env python3
"""Eutopia4D: clean a street-level splat for viewing from above, using the national LiDAR survey.

Usage: python3 tools/splat/skyground.py in.ply geo.json top_grid.f32 ground_grid.f32 images.bin out.ply

Photos taken on foot see the sky through the trees, and training paints that sky into the canopy as pale
blue-white splats. From the street they look right; from above they lie on the trees like fog. The ground
is pinned only near the walked path; further away it drifts upwards and seems to float.
Four passes, all in the local metric frame E (east, north, up) given by geo.json:
- outside the survey: splats beyond the LiDAR grid (large, faint, seen only at the photos' horizon) are removed;
- free space: splats more than 1 m above the surveyed top surface (trees, roofs) are removed;
- sky in the canopy: splats more than 2 m above the surveyed ground whose base colour is sky-like
  (bright and bluish, or near-white inside tall trees, or clearly blue at any brightness: branches seen
  against the sky) are removed, as are the few canopy splats larger than 30 cm (spikes from new angles);
- ground: splats within -0.5..+1.0 m of the surveyed ground, in open cells (no tree or roof above) and
  more than 3 m from any photo position, are pressed onto the ground (height offset x 0.25).
top_grid.f32: [nx, ny, x0, y0, cell, A(9), t(3)] then nx*ny top heights (1e9 = no data), as freespace_stats.py.
ground_grid.f32: [nx, ny, x0, y0, cell] then nx*ny ground heights in E (NaN = no data).
Numpy only."""
import json
import struct
import sys

import numpy as np

src, geof, topf, groundf, imagesf, dst = sys.argv[1:7]
C0 = 0.28209479177387814

geo = json.load(open(geof)); M = np.array(geo['M']).reshape(4, 4).T
fh = open(src, 'rb'); hdr = b''
while not hdr.endswith(b'end_header\n'):
    hdr += fh.readline()
lines = hdr.decode().splitlines(); n = int([l for l in lines if l.startswith('element vertex')][0].split()[-1])
props = [l.split()[-1] for l in lines if l.startswith('property')]
d = np.frombuffer(fh.read(), dtype=np.dtype([(p, '<f4') for p in props]), count=n).copy()
X = np.stack([d['x'], d['y'], d['z']]).astype(np.float64)
E = (M[:3, :3] @ X).T + M[:3, 3]


def lookup(path, P, has_frame):
    f = np.fromfile(path, '<f4'); nx, ny = int(f[0]), int(f[1]); x0, y0, cell = map(float, f[2:5])
    h = f[17 if has_frame else 5:][:nx * ny].astype(np.float64)
    ix = np.floor((P[:, 0] - x0) / cell).astype(np.int64); iy = np.floor((P[:, 1] - y0) / cell).astype(np.int64)
    ok = (ix >= 0) & (ix < nx) & (iy >= 0) & (iy < ny)
    out = np.full(len(P), np.nan); out[ok] = h[iy[ok] * nx + ix[ok]]
    out[out > 1e8] = np.nan
    return out


top = lookup(topf, E, True); ground = lookup(groundf, E, False)
dz = E[:, 2] - ground; canopy = top - ground

# photo positions (COLMAP images.bin) in E
f = open(imagesf, 'rb'); cams = []
for _ in range(struct.unpack('<Q', f.read(8))[0]):
    b = f.read(64); w, x, y, z = struct.unpack('<4d', b[4:36]); tv = np.array(struct.unpack('<3d', b[36:60]))
    while f.read(1) != b'\0':
        pass
    f.read(24 * struct.unpack('<Q', f.read(8))[0])
    R = np.array([[1-2*(y*y+z*z), 2*(x*y-w*z), 2*(x*z+w*y)], [2*(x*y+w*z), 1-2*(x*x+z*z), 2*(y*z-w*x)],
                  [2*(x*z-w*y), 2*(y*z+w*x), 1-2*(x*x+y*y)]])
    cams.append(M[:3, :3] @ (-R.T @ tv) + M[:3, 3])
cams = np.array(cams)[:, :2]
dcam = np.full(n, np.inf)
for i in range(0, n, 200000):
    p = E[i:i + 200000, :2]
    dcam[i:i + 200000] = np.sqrt(((p[:, None, :] - cams[None, :, :]) ** 2).sum(-1).min(1))

rgb = np.clip(0.5 + C0 * np.stack([d['f_dc_0'], d['f_dc_1'], d['f_dc_2']], 1), 0, 1)
r, g, b = rgb.T; bright = rgb.mean(1)
outside = ~np.isfinite(top)
free = np.isfinite(top) & (E[:, 2] > top + 1.0)
bluish = (bright > 0.5) & (b > r + 0.04) & (b >= g - 0.01)
white = (rgb.min(1) > 0.78) & (canopy > 4.0)
darkblue = (b > r + 0.06) & (b > g + 0.03)          # branches against the sky, any brightness
s3 = np.exp(np.stack([d['scale_0'], d['scale_1'], d['scale_2']], 1)).max(1)
sky = ~free & np.isfinite(dz) & (dz > 2.0) & (bluish | white)
big = np.zeros(n, bool)
# far ground: seen only at a grazing angle from the path, it takes the sky's colour (pale blue 'snow');
# removed so the map's ground shows there instead
farground = np.zeros(n, bool)   # tried 2026-12-07: pale far ground is within 6 m of the path, so this caught little
keep = ~(outside | free | sky | big | farground)

open_cell = np.isfinite(canopy) & (canopy < 0.5)
press = keep & open_cell & np.isfinite(dz) & (dz > -0.5) & (dz < 1.0) & (dcam > 3.0)
newz = E[:, 2].copy(); newz[press] = ground[press] + 0.25 * dz[press]
# move back into the training frame along E's up axis
Minv = np.linalg.inv(M[:3, :3]); shift = np.zeros((n, 3)); shift[:, 2] = newz - E[:, 2]
Xn = X + (Minv @ shift.T)
d['x'], d['y'], d['z'] = Xn.astype(np.float32)

out = d[keep]
with open(dst, 'wb') as o:
    o.write(hdr.replace(b'element vertex %d' % n, b'element vertex %d' % len(out)))
    o.write(out.tobytes())
print(f'outside the survey removed: {outside.sum()} ({outside.mean():.1%})')
print(f'free space removed: {free.sum()} ({free.mean():.1%})')
print(f'sky in the canopy removed: {sky.sum()} ({sky.mean():.1%})  bluish {int((sky & bluish).sum())}, white {int((sky & white).sum())}')
print(f'ground pressed onto the survey: {press.sum()} ({press.mean():.1%})')
print(f'kept {len(out)} of {n}')

#!/usr/bin/env python3
"""Eutopia4D: camera poses for new views around the walked path (for generative clean-up and retraining).

Usage: python3 tools/splat/novel_poses.py images.bin cameras.bin geo.json out/poses.json [N_SIDE=130] [N_FAR=50]

All poses are in the COLMAP frame of the training photos (world-to-camera R, t; OpenCV axes), with the photos'
own pinhole camera scaled to 1024 px wide. Kinds:
- side: next to a training photo, 0.8-2.5 m to the left or right, 0.3 m lower to 1 m higher, turned up to 30
  degrees and tilted -15..+5 degrees: what you see when you step off the exact path;
- far: 3-5 m to the side and 1-3 m up, looking back at the path 10-25 degrees down;
- check: four training photos rendered exactly, to verify the render matches the photos.
Each new view names its reference photo (the training photo it was made from). Seeded, numpy only."""
import json
import struct
import sys

import numpy as np

imgf, camf, geof, outf = sys.argv[1:5]
N_SIDE = int(sys.argv[5]) if len(sys.argv) > 5 else 130
N_FAR = int(sys.argv[6]) if len(sys.argv) > 6 else 50
rng = np.random.default_rng(20261207)

f = open(camf, 'rb'); assert struct.unpack('<Q', f.read(8))[0] == 1, 'one camera expected'
cid, model, W0, H0 = struct.unpack('<iiQQ', f.read(24)); assert model == 1, 'PINHOLE expected'
fx0, fy0, cx0, cy0 = struct.unpack('<4d', f.read(32))
W = 1024; H = int(round(H0 * W / W0 / 8)) * 8; sc = W / W0
K = dict(fx=fx0 * sc, fy=fy0 * H / H0, cx=cx0 * sc, cy=cy0 * H / H0)

def qrot(w, x, y, z):
    return np.array([[1-2*(y*y+z*z), 2*(x*y-w*z), 2*(x*z+w*y)], [2*(x*y+w*z), 1-2*(x*x+z*z), 2*(y*z-w*x)],
                     [2*(x*z-w*y), 2*(y*z+w*x), 1-2*(x*x+y*y)]])

f = open(imgf, 'rb'); imgs = []
for _ in range(struct.unpack('<Q', f.read(8))[0]):
    b = f.read(64); iid = struct.unpack('<i', b[:4])[0]; q = struct.unpack('<4d', b[4:36]); t = np.array(struct.unpack('<3d', b[36:60]))
    name = b''
    while (c := f.read(1)) != b'\0':
        name += c
    f.read(24 * struct.unpack('<Q', f.read(8))[0])
    R = qrot(*q); imgs.append(dict(name=name.decode(), R=R, t=t, C=-R.T @ t))
imgs.sort(key=lambda d: d['name'])                       # Brush's order; every 8th (index % 8 == 0) is held out
train = [d for i, d in enumerate(imgs) if i % 8 != 0]

geo = json.load(open(geof)); A = np.array(geo['M']).reshape(4, 4).T[:3, :3]
assert np.linalg.det(A) > 0
s = np.cbrt(np.linalg.det(A))                            # metres per COLMAP unit
up = np.linalg.solve(A, np.array([0, 0, 1.0])); up /= np.linalg.norm(up)
m = 1.0 / s                                              # one metre in COLMAP units

def pose(C, z):
    z = z / np.linalg.norm(z); x = np.cross(z, up); x /= np.linalg.norm(x); y = np.cross(z, x)
    R = np.stack([x, y, z]); return R, -R @ C

def rot(v, axis, ang):
    axis = axis / np.linalg.norm(axis)
    return v * np.cos(ang) + np.cross(axis, v) * np.sin(ang) + axis * (axis @ v) * (1 - np.cos(ang))

views = []
for k, d in enumerate(rng.choice(train, size=N_SIDE + N_FAR, replace=False)):
    fwd = d['R'][2]; h = fwd - (fwd @ up) * up; h /= np.linalg.norm(h); side = np.cross(h, up)
    sign = rng.choice([-1, 1])
    if k < N_SIDE:
        kind = 'side'
        C = d['C'] + side * sign * rng.uniform(0.8, 2.5) * m + up * rng.uniform(-0.3, 1.0) * m
        z = rot(h, up, np.radians(rng.uniform(-30, 30)))
        z = np.cos(np.radians(p := rng.uniform(-15, 5))) * z + np.sin(np.radians(p)) * up
    else:
        kind = 'far'
        off = rng.uniform(3, 5); C = d['C'] + side * sign * off * m + up * rng.uniform(1, 3) * m
        look = d['C'] + h * rng.uniform(2, 6) * m - C; look -= (look @ up) * up; look /= np.linalg.norm(look)
        z = np.cos(np.radians(p := -rng.uniform(10, 25))) * look + np.sin(np.radians(p)) * up
    R, t = pose(C, z)
    views.append(dict(name='zz_novel_%04d' % k, kind=kind, ref=d['name'], R=R.tolist(), t=t.tolist(), **K))
for j, d in enumerate(train[::len(train) // 4][:4]):
    views.append(dict(name='check_%d' % j, kind='check', ref=d['name'], R=d['R'].tolist(), t=d['t'].tolist(), **K))
json.dump(dict(width=W, height=H, metre=m, views=views), open(outf, 'w'))
print(f'{len(views)} views ({N_SIDE} side, {N_FAR} far, 4 check) at {W}x{H}, fx {K["fx"]:.1f}; 1 m = {m:.4f} COLMAP units')

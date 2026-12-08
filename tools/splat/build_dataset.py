#!/usr/bin/env python3
"""Eutopia4D: training set = the 741 photos + the cleaned new views (COLMAP format for Brush).

Usage: python3 build_dataset.py SRC_UNDISTORTED poses.json fixed_images/ masks/ OUT_UNDISTORTED
- images/: hard links to the photos and the cleaned views (names zz_novel_* sort after every photo, so
  Brush's every-8th held-out split keeps exactly the same 93 photos as before);
- masks/: one mask per new view (the trainer learns only where the original splat covered the pixel);
- sparse/0: the photos' cameras.bin/images.bin/points3D.bin plus a second pinhole camera and one image entry
  (pose, no 2D points) per new view."""
import json
import os
import shutil
import struct
import sys

import numpy as np

src, posef, fimg, fmask, out = sys.argv[1:6]
P = json.load(open(posef))
sp_src = os.path.join(src, 'sparse', '0') if os.path.isdir(os.path.join(src, 'sparse', '0')) else os.path.join(src, 'sparse')
for d in ('images', 'masks', 'sparse/0'):
    os.makedirs(os.path.join(out, d), exist_ok=True)

for n in os.listdir(os.path.join(src, 'images')):
    dst = os.path.join(out, 'images', n)
    if not os.path.exists(dst):
        os.link(os.path.realpath(os.path.join(src, 'images', n)), dst)
novel = [v for v in P['views'] if v['kind'] != 'check' and os.path.exists(os.path.join(fimg, v['name'] + '.jpg'))]
for v in novel:
    for a, b in ((os.path.join(fimg, v['name'] + '.jpg'), os.path.join(out, 'images', v['name'] + '.jpg')),
                 (os.path.join(fmask, v['name'] + '.png'), os.path.join(out, 'masks', v['name'] + '.png'))):
        if not os.path.exists(b):
            os.link(a, b)

# cameras.bin: copy + camera 2
c = open(os.path.join(sp_src, 'cameras.bin'), 'rb').read(); nc = struct.unpack('<Q', c[:8])[0]
v0 = novel[0]
cam2 = struct.pack('<iiQQ4d', 2, 1, P['width'], P['height'], v0['fx'], v0['fy'], v0['cx'], v0['cy'])
open(os.path.join(out, 'sparse/0/cameras.bin'), 'wb').write(struct.pack('<Q', nc + 1) + c[8:] + cam2)


def r2q(R):
    R = np.asarray(R); tr = np.trace(R)
    if tr > 0:
        s = np.sqrt(tr + 1) * 2; w = s / 4; x = (R[2, 1] - R[1, 2]) / s; y = (R[0, 2] - R[2, 0]) / s; z = (R[1, 0] - R[0, 1]) / s
    elif R[0, 0] > R[1, 1] and R[0, 0] > R[2, 2]:
        s = np.sqrt(1 + R[0, 0] - R[1, 1] - R[2, 2]) * 2; w = (R[2, 1] - R[1, 2]) / s; x = s / 4; y = (R[0, 1] + R[1, 0]) / s; z = (R[0, 2] + R[2, 0]) / s
    elif R[1, 1] > R[2, 2]:
        s = np.sqrt(1 + R[1, 1] - R[0, 0] - R[2, 2]) * 2; w = (R[0, 2] - R[2, 0]) / s; x = (R[0, 1] + R[1, 0]) / s; y = s / 4; z = (R[1, 2] + R[2, 1]) / s
    else:
        s = np.sqrt(1 + R[2, 2] - R[0, 0] - R[1, 1]) * 2; w = (R[1, 0] - R[0, 1]) / s; x = (R[0, 2] + R[2, 0]) / s; y = (R[1, 2] + R[2, 1]) / s; z = s / 4
    q = np.array([w, x, y, z]); return q / np.linalg.norm(q)


im = open(os.path.join(sp_src, 'images.bin'), 'rb').read(); ni = struct.unpack('<Q', im[:8])[0]
# highest image id in use
f = memoryview(im); pos = 8; maxid = 0
for _ in range(ni):
    iid = struct.unpack_from('<i', f, pos)[0]; maxid = max(maxid, iid); pos += 64
    while f[pos] != 0:
        pos += 1
    pos += 1; npts = struct.unpack_from('<Q', f, pos)[0]; pos += 8 + 24 * npts
extra = b''
for k, v in enumerate(novel):
    q = r2q(v['R']); t = v['t']
    extra += struct.pack('<i4d3di', maxid + 1 + k, *q, *t, 2) + v['name'].encode() + b'.jpg\0' + struct.pack('<Q', 0)
open(os.path.join(out, 'sparse/0/images.bin'), 'wb').write(struct.pack('<Q', ni + len(novel)) + im[8:] + extra)
shutil.copyfile(os.path.join(sp_src, 'points3D.bin'), os.path.join(out, 'sparse/0/points3D.bin'))
# self-check: re-read the new images
R0 = np.asarray(novel[0]['R']); q = r2q(R0); w, x, y, z = q
Rb = np.array([[1-2*(y*y+z*z), 2*(x*y-w*z), 2*(x*z+w*y)], [2*(x*y+w*z), 1-2*(x*x+z*z), 2*(y*z-w*x)], [2*(x*z-w*y), 2*(y*z+w*x), 1-2*(x*x+y*y)]])
assert np.abs(Rb - R0).max() < 1e-6
print(f'dataset: {ni} photos + {len(novel)} cleaned views ({sum(1 for _ in os.listdir(os.path.join(out, "masks")))} masks) -> {out}')

#!/usr/bin/env python3
"""Even out brightness and colour between photos before training.

Usage: python3 tools/splat/exposure.py WORKDIR OUTDIR

Phones change exposure, white balance and HDR tone from photo to photo. The training cannot tell a
brighter photo from a brighter wall, so it smears the difference into streaks and haze. COLMAP knows
which pixels in different photos show the same 3D point; this solves one gain per colour channel per
photo so that every point looks the same in every photo that sees it, then applies it.

Reads WORKDIR/undistorted/{images,sparse} and WORKDIR/txt/images.txt (same undistorted coordinates).
Writes OUTDIR/undistorted/{images,sparse}, ready for Brush."""
import os
import shutil
import sys

import numpy as np
from PIL import Image

work, out = sys.argv[1:3]
src_img = os.path.join(work, 'undistorted', 'images')

# ---- observations: (image, 3D point, x, y) --------------------------------------------------------
names, obs = [], []
lines = [l for l in open(os.path.join(work, 'txt', 'images.txt')) if not l.startswith('#')]
for i in range(0, len(lines) - 1, 2):
    head = lines[i].split()
    if len(head) < 10:
        continue
    k = len(names); names.append(head[9])
    v = np.array(lines[i + 1].split(), dtype=np.float64).reshape(-1, 3)
    v = v[v[:, 2] >= 0]
    obs.append(np.column_stack([np.full(len(v), k), v[:, 2], v[:, 0], v[:, 1]]))
obs = np.concatenate(obs)

# ---- sample each observation's colour (small 3x3 average, in linear light) ----------------------------
cols = np.zeros((len(obs), 3))
for k, n in enumerate(names):
    a = np.asarray(Image.open(os.path.join(src_img, n)).convert('RGB'), np.float64)/255.0
    lin = np.where(a <= 0.04045, a/12.92, ((a + 0.055)/1.055)**2.4)
    sel = obs[:, 0] == k
    x = np.clip(obs[sel, 2].round().astype(int), 1, a.shape[1] - 2); y = np.clip(obs[sel, 3].round().astype(int), 1, a.shape[0] - 2)
    acc = sum(lin[y + dy, x + dx] for dy in (-1, 0, 1) for dx in (-1, 0, 1))/9
    cols[sel] = acc
ok = (cols.min(1) > 0.01) & (cols.max(1) < 0.95)           # ignore black and clipped pixels
obs, cols = obs[ok], np.log(cols[ok])
img = obs[:, 0].astype(int)
_, pt = np.unique(obs[:, 1], return_inverse=True)
seen = np.bincount(pt)
use = seen[pt] >= 3                                         # points seen in at least three photos
img, pt, cols = img[use], pt[use], cols[use]

# ---- per-photo log gain per channel: alternate point colours and photo gains (robust medians) -----------
g = np.zeros((len(names), 3))
for _ in range(25):
    m = np.zeros((pt.max() + 1, 3))
    for c in range(3):
        m[:, c] = np.bincount(pt, cols[:, c] + g[img, c])/np.maximum(np.bincount(pt), 1)
    r = m[pt] - cols                                        # what each photo should add to match
    for k in range(len(names)):
        s = img == k
        if s.sum() > 30:
            g[k] = np.median(r[s], 0)
    g -= np.median(g, 0)                                    # keep the overall look
g = np.clip(g, np.log(0.35), np.log(2.8))
spread = np.ptp(g.mean(1))/np.log(2)
print('%d photos, %d shared observations; brightness corrections span %.1f stops (median %.2f)'
      % (len(names), len(img), spread, np.median(np.abs(g.mean(1)))/np.log(2)))

# ---- write the corrected photos and copy the camera model -----------------------------------------------
dst_img = os.path.join(out, 'undistorted', 'images'); os.makedirs(dst_img, exist_ok=True)
shutil.copytree(os.path.join(work, 'undistorted', 'sparse'), os.path.join(out, 'undistorted', 'sparse'), dirs_exist_ok=True)
for k, n in enumerate(names):
    im = Image.open(os.path.join(src_img, n)); ex = im.info.get('exif', b'')
    a = np.asarray(im.convert('RGB'), np.float64)/255.0
    lin = np.where(a <= 0.04045, a/12.92, ((a + 0.055)/1.055)**2.4)*np.exp(g[k])
    lin = np.clip(lin, 0, 1)
    srgb = np.where(lin <= 0.0031308, lin*12.92, 1.055*lin**(1/2.4) - 0.055)
    Image.fromarray((srgb*255 + 0.5).astype(np.uint8)).save(os.path.join(dst_img, n), quality=95, exif=ex)
for f in os.listdir(src_img):                                # photos COLMAP did not place: copy as they are
    if f not in names and not os.path.exists(os.path.join(dst_img, f)):
        shutil.copyfile(os.path.join(src_img, f), os.path.join(dst_img, f))
np.savetxt(os.path.join(out, 'exposure_gains.txt'), np.column_stack([np.arange(len(names)), g/np.log(2)]),
           fmt='%.3f', header='photo index, R G B correction in stops (order as in images.txt): ' + ' '.join(names[:3]) + ' ...')
print('wrote', dst_img)

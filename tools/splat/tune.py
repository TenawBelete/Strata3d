#!/usr/bin/env python3
"""Clean-up pass on a cropped splat (no retraining).
Usage: python3 tools/splat/tune.py in.ply out.ply [MAX_ANISO=4] [MIN_OPACITY=0.03] [MAX_SPLATS]
- needles: a gaussian much longer than it is wide shows as a streak when seen from a new angle;
  its long axis is clamped to MAX_ANISO x its middle axis (it keeps its colour and position)
- dust: gaussians below MIN_OPACITY add speckle and cost time; removed
- MAX_SPLATS (optional): keep only the most visible ones (opacity x size) for a lighter, faster build"""
import sys, numpy as np
src, dst = sys.argv[1:3]; A = float(sys.argv[3]) if len(sys.argv) > 3 else 4.0; mo = float(sys.argv[4]) if len(sys.argv) > 4 else 0.03
max_n = int(sys.argv[5]) if len(sys.argv) > 5 else 0
f = open(src, 'rb'); hdr = b''
while not hdr.endswith(b'end_header\n'): hdr += f.readline()
lines = hdr.decode().splitlines(); n = int([l for l in lines if l.startswith('element vertex')][0].split()[-1])
props = [l.split()[-1] for l in lines if l.startswith('property')]
d = np.frombuffer(f.read(), dtype=np.dtype([(p, '<f4') for p in props]), count=n).copy()
s = np.stack([d['scale_0'], d['scale_1'], d['scale_2']], 1)
srt = np.sort(s, 1); mid = srt[:, 1]; cap = mid + np.log(A)
needle = s.max(1) > cap
s = np.minimum(s, cap[:, None]); d['scale_0'], d['scale_1'], d['scale_2'] = s[:, 0], s[:, 1], s[:, 2]
op = 1/(1+np.exp(-d['opacity'].astype(np.float64))); keep = op >= mo
if max_n and keep.sum() > max_n:                    # most visible first: opacity x volume
    score = np.where(keep, op*np.exp(s.sum(1).astype(np.float64)), -1.0)
    keep = np.zeros(len(d), bool); keep[np.argpartition(-score, max_n)[:max_n]] = True
out = d[keep]
open(dst, 'wb').write(hdr.decode().replace('element vertex %d' % n, 'element vertex %d' % keep.sum()).encode() + out.tobytes())
print('needles clamped: %d (%.1f%%) · dust removed: %d · kept %d' % (needle.sum(), 100*needle.mean(), (~keep).sum(), keep.sum()))

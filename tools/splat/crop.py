#!/usr/bin/env python3
"""Crop a splat to the space the capture covered, using its geo.json (COLMAP -> local ENU metres).
Usage: python3 tools/splat/crop.py in.ply geo.json out.ply RADIUS_M ZMIN_M ZMAX_M [FOG_SIZE_M FOG_MAX_OPACITY]
Keeps gaussians within RADIUS of the camera centroid (horizontally) and between ZMIN and ZMAX metres
relative to the median ground under the cameras. Removes the sky dome and far floaters; nothing else."""
import sys, json, numpy as np
src, geof, dst = sys.argv[1:4]; R, z0, z1 = map(float, sys.argv[4:7])
fog = tuple(map(float, sys.argv[7:9])) if len(sys.argv) > 8 else None
geo = json.load(open(geof)); M = np.array(geo['M']).reshape(4, 4).T
f = open(src, 'rb'); hdr = b''
while not hdr.endswith(b'end_header\n'): hdr += f.readline()
lines = hdr.decode().splitlines(); n = int([l for l in lines if l.startswith('element vertex')][0].split()[-1])
props = [l.split()[-1] for l in lines if l.startswith('property')]
data = np.frombuffer(f.read(), dtype=np.dtype([(p, '<f4') for p in props]), count=n)
xyz = np.stack([data['x'], data['y'], data['z']], 1).astype(np.float64)
E = (M[:3, :3]@xyz.T).T + M[:3, 3]
cams = np.array([c[:2] for c in geo['cams_enu_ground']]); cen = cams.mean(0)
g = np.median([c[3] for c in geo['cams_enu_ground'] if c[3] is not None])
keep = (np.linalg.norm(E[:, :2] - cen, axis=1) < R) & (E[:, 2] > g + z0) & (E[:, 2] < g + z1)
if fog:   # large and faint = the sky painted as fog between the cameras and the subject
    size = np.exp(np.max(np.stack([data['scale_0'], data['scale_1'], data['scale_2']], 1), 1))*geo['scale']
    op = 1/(1+np.exp(-data['opacity'].astype(np.float64)))
    isfog = (size > fog[0]) & (op < fog[1]); print('fog removed: %d gaussians' % (keep & isfog).sum()); keep &= ~isfog
out = data[keep]
hdr2 = hdr.decode().replace('element vertex %d' % n, 'element vertex %d' % keep.sum())
open(dst, 'wb').write(hdr2.encode() + out.tobytes())
print('kept %d of %d gaussians (%.1f%%), radius %.0f m, %.0f..%.0f m about ground' % (keep.sum(), n, 100*keep.mean(), R, z0, z1))

"""Shrink a Brush/INRIA Gaussian-splat PLY for the browser.

Keeps splats that are visible (opacity >= --min-opacity) and near the filmed path (within --radius-factor times the
spread of the camera positions), and cuts view-dependent colour to SH degree 1. Writes a standard INRIA-layout PLY.
Usage: python3 tools/splat/prune.py .splat/caleido/out/export_20000.ply .splat/caleido/undistorted/sparse out.ply
"""
import argparse, struct, sys
import numpy as np

def read_header(path):
    with open(path, 'rb') as f:
        names, n, size = [], 0, 0
        while True:
            line = f.readline(); size += len(line); s = line.decode('ascii', 'replace').strip()
            if s.startswith('element vertex'): n = int(s.split()[2])
            elif s.startswith('property'):
                t, name = s.split()[1:3]
                if t != 'float': sys.exit('only float properties are supported, got ' + s)
                names.append(name)
            elif s == 'end_header': return names, n, size

def camera_centres(sparse):
    """Camera centres from COLMAP images.bin (C = -R^T t)."""
    out = []
    with open(sparse + '/images.bin', 'rb') as f:
        n = struct.unpack('<Q', f.read(8))[0]
        for _ in range(n):
            iid, qw, qx, qy, qz, tx, ty, tz, cid = struct.unpack('<idddddddi', f.read(64))
            while f.read(1) != b'\x00': pass
            npts = struct.unpack('<Q', f.read(8))[0]; f.seek(24*npts, 1)
            R = np.array([[1-2*(qy*qy+qz*qz), 2*(qx*qy-qz*qw), 2*(qx*qz+qy*qw)],
                          [2*(qx*qy+qz*qw), 1-2*(qx*qx+qz*qz), 2*(qy*qz-qx*qw)],
                          [2*(qx*qz-qy*qw), 2*(qy*qz+qx*qw), 1-2*(qx*qx+qy*qy)]])
            out.append(-R.T @ np.array([tx, ty, tz]))
    return np.array(out)

ap = argparse.ArgumentParser()
ap.add_argument('ply'); ap.add_argument('sparse'); ap.add_argument('out')
ap.add_argument('--min-opacity', type=float, default=0.03)
ap.add_argument('--radius-factor', type=float, default=1.5)
a = ap.parse_args()

names, n, hsize = read_header(a.ply)
v = np.memmap(a.ply, dtype=np.dtype([(k, '<f4') for k in names]), mode='r', offset=hsize, shape=(n,))
xyz = np.stack([np.asarray(v['x']), np.asarray(v['y']), np.asarray(v['z'])], 1)
op = 1/(1+np.exp(-np.asarray(v['opacity'])))
C = camera_centres(a.sparse); c0 = C.mean(0); spread = np.percentile(np.linalg.norm(C - c0, axis=1), 95)
# Brush 0.3 exports in the COLMAP frame (checked: splats sit 0.08 units from the COLMAP points, 0.8 if axes are flipped).
d = np.linalg.norm(xyz - c0, axis=1)
keep = (op >= a.min_opacity) & (d <= a.radius_factor*spread + 5)
print(f'splats {n:,}  cameras {len(C)}  path spread {spread:.1f} units  kept {keep.sum():,} ({100*keep.mean():.0f}%)')
idx = np.nonzero(keep)[0]
rest = [k for k in names if k.startswith('f_rest_')]; per = len(rest)//3   # channel-major: R block, G block, B block
cols = ['x', 'y', 'z', 'f_dc_0', 'f_dc_1', 'f_dc_2'] + [f'f_rest_{ch*per+i}' for ch in range(3) for i in range(3)] + \
       ['opacity', 'scale_0', 'scale_1', 'scale_2', 'rot_0', 'rot_1', 'rot_2', 'rot_3']
outn = ['x', 'y', 'z', 'f_dc_0', 'f_dc_1', 'f_dc_2'] + [f'f_rest_{i}' for i in range(9)] + \
       ['opacity', 'scale_0', 'scale_1', 'scale_2', 'rot_0', 'rot_1', 'rot_2', 'rot_3']
with open(a.out, 'wb') as f:
    f.write(('ply\nformat binary_little_endian 1.0\ncomment pruned by tools/splat/prune.py, SH degree 1\nelement vertex %d\n' % len(idx)).encode())
    for k in outn: f.write(f'property float {k}\n'.encode())
    f.write(b'end_header\n')
    for s in range(0, len(idx), 500000):
        j = idx[s:s+500000]
        f.write(np.stack([np.asarray(v[c][j], dtype='<f4') for c in cols], 1).astype('<f4').tobytes())
print('wrote', a.out)

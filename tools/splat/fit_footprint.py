#!/usr/bin/env python3
"""Place a COLMAP model with no GPS by fitting its facade points to an OpenStreetMap building footprint.
Usage: python3 tools/splat/fit_footprint.py .splat/<name> .splat/<name>/osm.json captures/<name>/geo.json
1) vertical from the cameras (hand-held photos are held upright), 2) 2-D similarity of the points' plan view
onto the footprint outline by trimmed ICP from four starting headings, 3) cameras assumed 1.6 m above ground.
Writes the same geo.json the viewer reads for GPS captures; the residual is metres from facade points to the outline."""
import sys, os, json, math
import numpy as np
D, OSM, OUT = sys.argv[1:4]
def qrot(q):
    w, x, y, z = q
    return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
C, UP = [], []
L = [l for l in open(os.path.join(D, 'txt/images.txt')) if not l.startswith('#')]
for i in range(0, len(L), 2):
    p = L[i].split()
    if len(p) < 10: continue
    R = qrot([float(v) for v in p[1:5]]); t = np.array([float(v) for v in p[5:8]])
    C.append(-R.T@t); UP.append(-R.T@np.array([0, 1.0, 0]))
C, UP = np.array(C), np.array(UP)
P = np.array([[float(v) for v in l.split()[1:4]] for l in open(os.path.join(D, 'txt/points3D.txt')) if not l.startswith('#')])
# 1) level the model
u = UP.mean(0); u /= np.linalg.norm(u)
a = np.cross(u, [0, 0, 1.0]); sa = np.linalg.norm(a); ca = u@[0, 0, 1.0]
K = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]])
Rl = np.eye(3) + K + K@K*((1-ca)/(sa**2)) if sa > 1e-9 else np.eye(3)
Cl, Pl = (Rl@C.T).T, (Rl@P.T).T
# keep points between ground and roof-ish, near the cameras' ring
zc = np.median(Cl[:, 2]); span = np.ptp(Cl[:, :2], axis=0).max()
keep = (Pl[:, 2] > zc - 0.3*span) & (Pl[:, 2] < zc + 1.0*span)
Q = Pl[keep][:, :2]
# 2) footprint outline in local ENU metres
g = json.load(open(OSM))['geom']; lat0 = np.mean([v[0] for v in g[:-1]]); lon0 = np.mean([v[1] for v in g[:-1]])
kx, ky = 111320*math.cos(math.radians(lat0)), 110574.0
poly = np.array([[(lo-lon0)*kx, (la-lat0)*ky] for la, lo in g])
segs = np.stack([poly[:-1], poly[1:]], 1)
def nearest(X):
    A, B = segs[:, 0][None], segs[:, 1][None]; AB = B-A; AP = X[:, None]-A
    t = np.clip((AP*AB).sum(-1)/((AB*AB).sum(-1)+1e-12), 0, 1); Pn = A+t[..., None]*AB
    d = np.linalg.norm(X[:, None]-Pn, axis=-1); i = d.argmin(1); return Pn[np.arange(len(X)), i], d[np.arange(len(X)), i]
def sim2(X, Y):
    mx, my = X.mean(0), Y.mean(0); Xc, Yc = X-mx, Y-my
    U, S, Vt = np.linalg.svd(Yc.T@Xc); Dm = np.diag([1, np.sign(np.linalg.det(U@Vt))]); R = U@Dm@Vt
    s = (S*np.diag(Dm)).sum()/(Xc**2).sum(); return s, R, my - s*R@mx
def pca_extent(X):
    Xc = X - X.mean(0); w, v = np.linalg.eigh(np.cov(Xc.T)); v = v[:, ::-1]
    pr = Xc@v; return v, np.percentile(pr, 95, 0) - np.percentile(pr, 5, 0)
vq, eq = pca_extent(Q); vp, ep = pca_extent(poly[:-1])
s0 = float(np.mean(ep/eq)); best = None; cands = []
for flip in (1, -1):
    for k in range(4):
        ang = math.atan2(vp[1, 0], vp[0, 0]) - math.atan2(vq[1, 0], vq[0, 0]) + k*math.pi/2
        R = np.array([[math.cos(ang), -math.sin(ang)], [math.sin(ang), math.cos(ang)]])
        if flip < 0: continue  # a mirrored COLMAP model is not possible after det fix; keep proper rotations only
        s, t = s0, poly[:-1].mean(0) - s0*R@Q.mean(0)
        for it in range(60):
            X = (s*(R@Q.T)).T + t; Y, d = nearest(X)
            m = d <= np.percentile(d, 70)
            s2, R2, t2 = sim2(Q[m], Y[m]); s, R, t = s2, R2, t2
        X = (s*(R@Q.T)).T + t; _, d = nearest(X); score = np.median(np.sort(d)[:int(0.7*len(d))])
        cands.append((score, s, R, t, np.median(d), np.percentile(d, 70)))
        if best is None or score < best[0]: best = (score, s, R, t, np.median(d), np.percentile(d, 70))
import os as _os
def _write(c, path):
    score, s, R, t, dmed, d70 = c
    R3 = np.eye(3); R3[:2, :2] = R; A3 = s*R3@Rl; zground = s*zc - 1.6
    T = np.eye(4); T[:3, :3] = A3; T[:3, 3] = [t[0], t[1], -zground]
    CE = (A3@C.T).T + T[:3, 3]; PE = (A3@P.T).T + T[:3, 3]
    cams = [[float(c_[0]), float(c_[1]), float(c_[2]), float(c_[2]-1.6)] for c_ in CE]
    rng = np.random.default_rng(0)
    o = dict(lat0=float(lat0), lon0=float(lon0), h0_gps=0.0, kind='ground', scale=float(s), M=T.T.flatten().tolist(),
             cameras=len(C), inliers=len(C), resid_h_median=float(dmed), resid_h_p90=float(d70), resid_v_median=0.0,
             up_vs_photos_deg=0.0, heading_deg=round(math.degrees(math.atan2(R[1,0], R[0,0])), 1),
             method='OSM footprint fit (no GPS)', cams_enu_ground=cams,
             samples=PE[rng.choice(len(PE), min(3000, len(PE)), replace=False)].round(3).tolist())
    _os.makedirs(_os.path.dirname(path), exist_ok=True); json.dump(o, open(path, 'w')); return o
cands.sort(key=lambda c: c[0])
for k, c in enumerate(cands):
    if c[0] <= cands[0][0]*1.2: _write(c, OUT.replace('.json', '.%d.json' % k)); print('candidate %d: heading %+.1f deg, trimmed %.3f m -> %s' % (k, math.degrees(math.atan2(c[2][1,0], c[2][0,0])), c[0], OUT.replace('.json', '.%d.json' % k)))
score, s, R, t, dmed, d70 = best
# 3) 3-D transform COLMAP -> ENU (z: cameras at 1.6 m above a ground plane z=0)
R3 = np.eye(3); R3[:2, :2] = R
A3 = s*R3@Rl; zground = s*zc - 1.6
T = np.eye(4); T[:3, :3] = A3; T[:3, 3] = [t[0], t[1], -zground]
CE = (A3@C.T).T + T[:3, 3]; PE = (A3@P.T).T + T[:3, 3]
cams = [[float(c[0]), float(c[1]), float(c[2]), float(c[2]-1.6)] for c in CE]
rng = np.random.default_rng(0)
out = dict(lat0=float(lat0), lon0=float(lon0), h0_gps=0.0, kind='ground', scale=float(s), M=T.T.flatten().tolist(),
           cameras=len(C), inliers=len(C), resid_h_median=float(dmed), resid_h_p90=float(d70),
           resid_v_median=0.0, up_vs_photos_deg=0.0, method='OSM footprint fit (no GPS)', cams_enu_ground=cams,
           samples=PE[rng.choice(len(PE), min(3000, len(PE)), replace=False)].round(3).tolist())
os.makedirs(os.path.dirname(OUT), exist_ok=True); json.dump(out, open(OUT, 'w'))
print(json.dumps({k: v for k, v in out.items() if k not in ('M', 'cams_enu_ground', 'samples')}, indent=1))
print('model size: %.1f x %.1f m (footprint %.1f x %.1f m)' % (*(s*eq), *ep))

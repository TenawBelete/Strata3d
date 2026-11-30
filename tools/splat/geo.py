#!/usr/bin/env python3
"""Georeference a COLMAP model from the photos' own GPS (EXIF).
Usage: python3 tools/splat/geo.py .splat/<name> captures/<name>/geo.json
Robust 7-DoF similarity (scale, rotation, translation) COLMAP -> local ENU metres around the GPS centroid,
RANSAC over cameras, then least squares on inliers. Reports residuals. Also writes, per camera, an estimate
of the ground height under it from the sparse points, so the viewer can snap height to Google's ground."""
import sys, os, json, math, glob
import numpy as np
from PIL import Image
from PIL.ExifTags import TAGS, GPSTAGS

D, OUT = sys.argv[1], sys.argv[2]
A, F = 6378137.0, 1/298.257223563; E2 = F*(2-F)

def ecef(lat, lon, h):
    la, lo = math.radians(lat), math.radians(lon); n = A/math.sqrt(1-E2*math.sin(la)**2)
    return np.array([(n+h)*math.cos(la)*math.cos(lo), (n+h)*math.cos(la)*math.sin(lo), (n*(1-E2)+h)*math.sin(la)])
def enu_basis(lat, lon):
    la, lo = math.radians(lat), math.radians(lon)
    e = np.array([-math.sin(lo), math.cos(lo), 0]); n = np.array([-math.sin(la)*math.cos(lo), -math.sin(la)*math.sin(lo), math.cos(la)])
    u = np.array([math.cos(la)*math.cos(lo), math.cos(la)*math.sin(lo), math.sin(la)]); return np.stack([e, n, u])
def qrot(q):
    w, x, y, z = q
    return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])

# --- COLMAP text model
imgs = {}
L = [l for l in open(os.path.join(D, 'txt/images.txt')) if not l.startswith('#')]
for i in range(0, len(L), 2):
    p = L[i].split()
    if len(p) < 10: continue
    R = qrot([float(v) for v in p[1:5]]); t = np.array([float(v) for v in p[5:8]])
    imgs[p[9]] = dict(C=-R.T@t, view=R.T@np.array([0, 0, 1.0]), up=-R.T@np.array([0, 1.0, 0]))
pts = np.array([[float(v) for v in l.split()[1:4]] for l in open(os.path.join(D, 'txt/points3D.txt')) if not l.startswith('#')])

# --- GPS from the original photos
def gps(path):
    ex = {TAGS.get(k, k): v for k, v in (Image.open(path)._getexif() or {}).items()}
    g = {GPSTAGS.get(k, k): v for k, v in (ex.get('GPSInfo') or {}).items()}
    if 'GPSLatitude' not in g: return None
    d = lambda v, r: (-1 if r in 'SW' else 1)*(float(v[0])+float(v[1])/60+float(v[2])/3600)
    try: la, lo = d(g['GPSLatitude'], g.get('GPSLatitudeRef', 'N')), d(g['GPSLongitude'], g.get('GPSLongitudeRef', 'E'))
    except Exception: return None
    if la != la or lo != lo or (la, lo) == (0.0, 0.0): return None   # phones write NaN when they had no fix
    try: h = float(g['GPSAltitude'])
    except Exception: h = None                                         # phones often leave altitude out
    return la, lo, (h if h is not None and h == h else None)
names = sorted(n for n in imgs if os.path.exists(os.path.join(D, 'images', n)))
G = {n: gps(os.path.join(D, 'images', n)) for n in names}; names = [n for n in names if G[n]]
if len(names) < 4: sys.exit('not enough registered images with GPS: %d' % len(names))
lat0 = float(np.mean([G[n][0] for n in names])); lon0 = float(np.mean([G[n][1] for n in names]))
alts = [G[n][2] for n in names if G[n][2] is not None]
h0 = float(np.median(alts)) if alts else 0.0
# Drones record a good altitude for every photo: fit in 3D. Phones often record none (or a noisy one), so for
# them: level the model with the photos' own 'up' (people hold the phone upright) and fit only east/north.
fit3d = len(alts) >= 0.8*len(names) and np.ptp(alts) > 0
B, O = enu_basis(lat0, lon0), ecef(lat0, lon0, h0)
Y = np.array([B@(ecef(G[n][0], G[n][1], G[n][2] if G[n][2] is not None else h0) - O) for n in names])
X = np.array([imgs[n]['C'] for n in names])

def umeyama(X, Y):
    mx, my = X.mean(0), Y.mean(0); Xc, Yc = X-mx, Y-my
    U, S, Vt = np.linalg.svd(Yc.T@Xc/len(X)); Dm = np.eye(3); Dm[2, 2] = np.sign(np.linalg.det(U@Vt))
    R = U@Dm@Vt; s = np.trace(np.diag(S)@Dm)/(Xc**2).sum()*len(X); return s, R, my - s*R@mx
def level(v):
    """Rotation taking unit vector v to +Z."""
    v = v/np.linalg.norm(v); k = np.cross(v, [0, 0, 1.0]); sn, cs = np.linalg.norm(k), v[2]
    if sn < 1e-9: return np.eye(3) if cs > 0 else np.diag([1, -1, -1.0])
    k = k/sn; Kx = np.array([[0, -k[2], k[1]], [k[2], 0, -k[0]], [-k[1], k[0], 0]])
    return np.eye(3) + sn*Kx + (1 - cs)*(Kx@Kx)
rng = np.random.default_rng(0); best = None
if fit3d:
    for _ in range(2000):
        idx = rng.choice(len(X), 3, replace=False)
        try: s, R, t = umeyama(X[idx], Y[idx])
        except Exception: continue
        r = np.linalg.norm((s*(R@X.T)).T + t - Y, axis=1); inl = r < 6.0
        if best is None or inl.sum() > best.sum(): best = inl
    s, R, t = umeyama(X[best], Y[best])
else:
    Rl = level(np.mean([imgs[n]['up'] for n in names], 0))
    Xl = (Rl@X.T).T; xc = Xl[:, 0] + 1j*Xl[:, 1]; yc = Y[:, 0] + 1j*Y[:, 1]
    for _ in range(2000):                      # 2D similarity y = a x + b (a = scale and heading), RANSAC on pairs
        i, j = rng.choice(len(X), 2, replace=False)
        if abs(xc[i] - xc[j]) < 1e-9: continue
        a = (yc[i] - yc[j])/(xc[i] - xc[j]); b = yc[i] - a*xc[i]
        inl = np.abs(a*xc + b - yc) < 6.0
        if best is None or inl.sum() > best.sum(): best = inl
    mx, my = xc[best].mean(), yc[best].mean()
    a = np.sum(np.conj(xc[best] - mx)*(yc[best] - my))/np.sum(np.abs(xc[best] - mx)**2); b = my - a*mx
    s, th = float(abs(a)), float(np.angle(a))
    R = np.array([[np.cos(th), -np.sin(th), 0], [np.sin(th), np.cos(th), 0], [0, 0, 1.0]])@Rl
    zc = (s*(R@X.T)).T[:, 2]
    t = np.array([b.real, b.imag, -float(np.median(zc))])   # cameras at the GPS altitude; the viewer snaps to the map's ground
res = (s*(R@X.T)).T + t - Y; rh = np.linalg.norm(res[:, :2], axis=1)
hasalt = np.array([G[n][2] is not None for n in names])
rv = np.abs(res[best & hasalt, 2]) if (best & hasalt).any() else np.array([np.nan])

# camera "up" agreement: how far the fitted vertical is from where the photos say up/down is
ups = np.array([R@imgs[n]['up'] for n in names]); views = np.array([R@imgs[n]['view'] for n in names])
aerial = float(np.median(views[:, 2])) < -0.5
tilt = math.degrees(math.acos(np.clip(np.mean(-views if aerial else ups, 0)@[0, 0, 1]/np.linalg.norm(np.mean(-views if aerial else ups, 0)), -1, 1)))

# ground under each camera from the sparse points, in ENU
P = (s*(R@pts.T)).T + t; ground = []
for n in names:
    c = (s*(R@imgs[n]['C'])) + t; near = P[np.linalg.norm(P[:, :2] - c[:2], axis=1) < (12 if aerial else 4)]
    ground.append([float(c[0]), float(c[1]), float(c[2]), float(np.percentile(near[:, 2], 5)) if len(near) > 10 else None])
M = np.eye(4); M[:3, :3] = s*R; M[:3, 3] = t
vfov = None                                       # vertical field of view of the (undistorted) photos, degrees
try:
    cam = [l.split() for l in open(os.path.join(D, 'txt/cameras.txt')) if not l.startswith('#')][0]
    if cam[1] in ('PINHOLE', 'SIMPLE_PINHOLE', 'SIMPLE_RADIAL', 'RADIAL', 'OPENCV'):
        fy = float(cam[5] if cam[1] in ('PINHOLE', 'OPENCV') else cam[4]); vfov = round(math.degrees(2*math.atan(float(cam[3])/2/fy)), 2)
except Exception:
    pass
out = dict(lat0=lat0, lon0=lon0, h0_gps=h0, kind='aerial' if aerial else 'ground', scale=float(s),
           M=M.T.flatten().tolist(),               # column-major for three.js Matrix4.fromArray
           cameras=len(names), inliers=int(best.sum()),
           resid_h_median=float(np.median(rh)), resid_h_p90=float(np.percentile(rh, 90)),
           resid_v_median=None if np.isnan(rv).all() else float(np.median(rv)), up_vs_photos_deg=round(tilt, 2),
           fit='3d' if fit3d else 'level+2d', photos_with_altitude=len(alts),
           cams_enu_ground=ground,
           # where each photo looked (east, north, up unit vector) and its name: the viewer can stand exactly there
           cams_view=[[round(float(v), 4) for v in (R@imgs[n]['view'])/np.linalg.norm(R@imgs[n]['view'])] for n in names],
           cams_up=[[round(float(v), 4) for v in (R@imgs[n]['up'])/np.linalg.norm(R@imgs[n]['up'])] for n in names],
           cams_names=names, vfov=vfov,
           samples=P[rng.choice(len(P), min(3000, len(P)), replace=False)].round(3).tolist())
os.makedirs(os.path.dirname(OUT), exist_ok=True); json.dump(out, open(OUT, 'w'))
print(json.dumps({k: v for k, v in out.items() if k not in ('M', 'cams_enu_ground', 'samples', 'cams_view', 'cams_up', 'cams_names')}, indent=1))

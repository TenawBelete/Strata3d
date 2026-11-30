#!/usr/bin/env python3
"""Last stage of a capture: score it, clean it, compress it, and register it as a new version.

Usage: python3 tools/splat/finish.py WORKDIR NAME TRAIN_PLY SPLAT_TRANSFORM [NOTE]

WORKDIR is the pipeline's work folder (.splat/NAME, with undistorted/ and Brush's out/);
captures/NAME/geo.json must exist. Writes captures/NAME/NAME.vN.spz (N = next free number),
appends it to captures/NAME/versions.json and lists the capture in captures/index.json."""
import datetime
import glob
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
PY = sys.executable


def run(*args):
    print('$', ' '.join(args), flush=True)
    subprocess.run(args, check=True)


def sharpness(workdir):
    """Mean PSNR (dB) of Brush's renders of the photos it never trained on, or None."""
    evals = sorted(glob.glob(os.path.join(workdir, 'out', 'eval_*')), key=lambda p: int(p.rsplit('_', 1)[1]))
    if not evals:
        return None
    step = evals[-1].rsplit('_', 1)[1]
    r = subprocess.run([PY, os.path.join(HERE, 'eval_psnr.py'), workdir, step], capture_output=True, text=True)
    print(r.stdout.strip() or r.stderr.strip())
    try:
        return float(r.stdout.split('PSNR mean')[1].split('dB')[0])
    except (IndexError, ValueError):
        return None


def crop_settings(geo):
    """Crop radius and height band from where the cameras were: on foot vs drone."""
    cams = geo['cams_enu_ground']
    cx = sum(c[0] for c in cams)/len(cams); cy = sum(c[1] for c in cams)/len(cams)
    dist = sorted(((c[0] - cx)**2 + (c[1] - cy)**2)**0.5 for c in cams)
    r90 = dist[int(len(dist)*0.9)]
    if geo.get('kind') == 'aerial':
        return dict(radius=r90*1.15 + 10, zmin=-10, zmax=40, fog=2.5)
    # On foot: a light touch. Tested on the park capture: cropping tight, shortening streaks and dropping faint
    # points thinned walls until the map showed through them; the raw training output looked best. So only
    # the far sky dome and stray points far away go.
    return dict(radius=max(120.0, r90 + 60), zmin=-10, zmax=60, fog=None)


def register(name, cap, geo, spz, note):
    """Append the new build to versions.json and make sure the capture is listed in index.json."""
    vf = os.path.join(cap, 'versions.json')
    versions = json.load(open(vf)) if os.path.exists(vf) else []
    v = int(os.path.basename(spz).rsplit('.v', 1)[1].split('.')[0])
    versions.append({'v': v, 'file': os.path.basename(spz), 'note': note})
    json.dump(versions, open(vf, 'w'), indent=1, ensure_ascii=False)

    ixf = os.path.join(ROOT, 'captures', 'index.json')
    index = json.load(open(ixf)) if os.path.exists(ixf) else {'captures': []}
    if not any(c.get('name') == name for c in index['captures']):
        index['captures'].insert(0, {
            'name': name,
            'title': name.replace('-', ' ').title(),
            'place': 'drone, GPS' if geo.get('kind') == 'aerial' else 'phone photos, GPS',
            'date': datetime.date.today().isoformat(),
            'kind': geo.get('kind', 'ground')})
        json.dump(index, open(ixf, 'w'), indent=1, ensure_ascii=False)


def ply_count(path):
    with open(path, 'rb') as f:
        for line in f:
            if line.startswith(b'element vertex'):
                return int(line.split()[-1])
            if line.startswith(b'end_header'):
                return 0
    return 0


LIGHT = 1200000   # points in the light build: loads and walks smoothly on a laptop


def next_spz(cap, name):
    vf = os.path.join(cap, 'versions.json')
    used = [x['v'] for x in json.load(open(vf))] if os.path.exists(vf) else []
    return os.path.join(cap, '%s.v%d.spz' % (name, max(used + [0]) + 1))


def main():
    workdir, name, ply, splat_transform = sys.argv[1:5]
    label = sys.argv[5] if len(sys.argv) > 5 else 'auto pipeline'
    cap = os.path.join(ROOT, 'captures', name)
    geo = json.load(open(os.path.join(cap, 'geo.json')))

    psnr = sharpness(workdir)

    # crop to the place the photos covered, then shorten streaks and drop faint dust (the 'v3' recipe)
    c = crop_settings(geo)
    crop = os.path.join(workdir, 'out', 'crop.ply'); tune = os.path.join(workdir, 'out', 'tune.ply')
    run(PY, os.path.join(HERE, 'crop.py'), ply, os.path.join(cap, 'geo.json'), crop,
        '%.0f' % c['radius'], str(c['zmin']), str(c['zmax']), *([str(c['fog']), '0.35'] if c['fog'] else []))
    if geo.get('kind') == 'aerial':                  # drones: shorten streaks, drop faint dust (tested best there)
        run(PY, os.path.join(HERE, 'tune.py'), crop, tune, '8', '0.03')
    else:
        os.replace(crop, tune)
    # finishing look: floaters out, calm ground, light colour polish (on foot only; a drone's ground is far away)
    if geo.get('kind') != 'aerial' and os.environ.get('POLISH', '1') != '0':
        polished = os.path.join(workdir, 'out', 'polish.ply')
        run(PY, os.path.join(HERE, 'polish.py'), tune, os.path.join(cap, 'geo.json'), polished)
        os.replace(polished, tune)

    spz = next_spz(cap, name)
    run(splat_transform, '-w', tune, spz)
    full = ply_count(tune)

    fit = ('GPS fit %.1f m' % geo['resid_h_median']) if geo.get('resid_h_median') is not None else geo.get('method', '')
    note = ' · '.join(x for x in [label, 'drone' if geo.get('kind') == 'aerial' else 'on foot', fit,
                                   '%.0f MB' % (os.path.getsize(spz)/1e6),
                                   'held-out sharpness %.1f dB' % psnr if psnr else ''] if x)
    register(name, cap, geo, spz, note)
    print('VERSION %s ready: %s' % (os.path.basename(spz), note))

    # a lighter companion build when the full one is heavy: the most visible points only
    if full > LIGHT*1.25:
        light = os.path.join(workdir, 'out', 'light.ply')
        run(PY, os.path.join(HERE, 'tune.py'), tune, light, '1000', '0', str(LIGHT))   # from the finished build
        lspz = next_spz(cap, name)
        run(splat_transform, '-w', light, lspz)
        lnote = 'Light build of v%s: the %.1fM most visible of %.1fM points · %.0f MB · faster to load and walk' % (
            os.path.basename(spz).rsplit('.v', 1)[1].split('.')[0], LIGHT/1e6, full/1e6, os.path.getsize(lspz)/1e6)
        register(name, cap, geo, lspz, lnote)
        print('VERSION %s ready: %s' % (os.path.basename(lspz), lnote))
        tidy(light)
    tidy(crop, tune)


def tidy(*files):
    """Remove intermediate files; leaving them is harmless (the work folder is not in git)."""
    for f in files:
        try:
            os.remove(f)
        except OSError:
            pass


if __name__ == '__main__':
    main()

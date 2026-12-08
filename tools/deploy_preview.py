#!/usr/bin/env python3
"""Build the private test site: the app (tools/build_site.py) plus web builds of the 3D photo captures.

Usage: python3 tools/deploy_preview.py OUT_DIR SPLAT_TRANSFORM [ION_TOKEN_FILE]

Cloudflare Pages serves files up to 25 MiB, so every capture ships one web build: the version the viewer
opens by default (its light build when there is one), with the top spherical-harmonic band dropped, and,
if that is still too big, adaptively decimated until it fits. Files over the limit are left out and listed.
The Cesium ion token (restricted to the test site's address) is written into site-config.js in the output
only; it never goes into the repository. Search engines are told not to index the site."""
import hashlib, json, os, re, shutil, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIMIT = 24.5*1024*1024


def run(*a):
    r = subprocess.run([str(x) for x in a], capture_output=True, text=True, timeout=1800)
    if r.returncode:
        raise RuntimeError(' '.join(map(str, a[:3])) + ': ' + (r.stderr or r.stdout)[-400:])


def web_build(st, src, dst, tmp):
    """src .spz -> dst .spz under the limit, or None."""
    run(st, '-w', src, '-H', '2', dst)
    if dst.stat().st_size <= LIMIT:
        return 'top colour band dropped'
    r = subprocess.run([st, src, 'null'], capture_output=True, text=True, timeout=300); info = r.stdout + r.stderr
    m = re.search(r'([\d.]+)([KM]?) gaussians', info)
    n = int(float(m.group(1))*{'K': 1e3, 'M': 1e6, '': 1}[m.group(2)]) if m else None
    target = int((n or 1500000)*LIMIT/dst.stat().st_size*0.92)
    ply = tmp/'d.ply'
    try:
        run(st, '-w', src, '--decimate-adaptive', target, ply)
        run(st, '-w', ply, '-H', '2', dst)
    except RuntimeError as e:
        print('   decimation failed:', str(e)[:200]); return None
    return 'simplified to %d points, top colour band dropped' % target if dst.stat().st_size <= LIMIT else None


def main():
    out, st = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
    token = Path(sys.argv[3]).read_text().strip() if len(sys.argv) > 3 else ''
    m = re.search(r'eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+', token)
    if token and not m:
        sys.exit('the saved map token is not a Cesium token (.deploy/ion-token); run the deploy again and paste only the token')
    token = m.group(0) if m else ''
    if out.exists():
        shutil.rmtree(out)
    subprocess.run([sys.executable, str(ROOT/'tools/build_site.py'), str(out)], check=True)
    left = []
    for p in (ROOT/'opengeoworld').rglob('*'):      # roads layer and World view
        if p.is_file() and not p.name.endswith(('.before-any.js', '.v1.js')):
            t = out/p.relative_to(ROOT); t.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(p, t)
    for p in list(out.rglob('*')):
        if p.is_file() and (p.stat().st_size > LIMIT or 'avatar/old' in p.as_posix()):
            left.append('%s (%.0f MiB)' % (p.relative_to(out), p.stat().st_size/1048576)); p.unlink()
    # 3D photo captures
    index = json.loads((ROOT/'captures/index.json').read_text())
    shipped = []
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        for c in index['captures']:
            name = c['name']; cap = ROOT/'captures'/name
            vf = cap/'versions.json'
            if not vf.exists() or not (cap/'geo.json').exists():
                continue
            vs = json.loads(vf.read_text())
            full = [v for v in vs if not str(v.get('note', '')).startswith('Light build')] or vs
            pick = full[-1]
            light = [v for v in vs if str(v.get('note', '')).startswith('Light build of v%d' % pick['v'])]
            if light:
                pick = light[-1]
            # EUTOPIA_PICK="park-pavilion=16[,other=3]" ships that exact version instead of the newest
            want = dict(x.split('=', 1) for x in os.environ.get('EUTOPIA_PICK', '').split(',') if '=' in x)
            if name in want:
                hit = [v for v in vs if str(v.get('v')) == want[name].strip()]
                if not hit:
                    sys.exit('EUTOPIA_PICK: %s has no v%s' % (name, want[name]))
                pick = hit[-1]
            src = cap/pick['file']
            if not src.exists():
                left.append('captures/%s (file missing)' % name); continue
            dst = out/'captures'/name/('%s.web.spz' % name); dst.parent.mkdir(parents=True, exist_ok=True)
            print('== %s: v%d (%.0f MiB)' % (name, pick['v'], src.stat().st_size/1048576))
            how = web_build(st, src, dst, tmp)
            if not how:
                dst.unlink(missing_ok=True); left.append('captures/%s (could not fit 25 MiB)' % name); continue
            v = dict(pick, file=dst.name, note='Web build of v%d: %s · %.0f MB' % (pick['v'], how, dst.stat().st_size/1e6))
            # phones: about 350 thousand points without view-dependent colour, a few MB (picked by geosplat.js)
            mob = dst.parent/('%s.mobile.spz' % name)
            try:
                run(st, '-w', src, '--decimate-adaptive', 350000, tmp/'m.ply'); run(st, '-w', tmp/'m.ply', '-H', '0', mob)
                v['mobile'] = mob.name; print('   phone build: %.1f MB' % (mob.stat().st_size/1e6))
            except RuntimeError as e:
                mob.unlink(missing_ok=True); print('   no phone build:', str(e)[:120])
            # the part beyond the photos' coverage (shown on foot only) and the coverage mask (where the map is cut)
            if pick.get('outer') and (cap/pick['outer']).exists():
                o = dst.parent/('%s.outer.spz' % name); run(st, '-w', cap/pick['outer'], '-H', '2', o)
                v['outer'] = o.name; print('   outer part: %.1f MB' % (o.stat().st_size/1e6))
            if pick.get('mask') and (cap/pick['mask']).exists():
                shutil.copyfile(cap/pick['mask'], dst.parent/('%s.mask.json' % name)); v['mask'] = '%s.mask.json' % name
            # fingerprinted names in splats/: cached forever, and a new training gets a new name, so every
            # visitor sees it on their next visit (the small JSON files are always re-checked)
            for key in ('file', 'mobile', 'outer'):
                if v.get(key):
                    f = dst.parent/v[key]; h = hashlib.sha256(f.read_bytes()).hexdigest()[:12]
                    fp = '%s.v%d.%s%s' % (name, pick['v'], h, {'mobile': '.mobile.spz', 'outer': '.outer.spz'}.get(key, '.spz'))
                    (out/'splats').mkdir(exist_ok=True); shutil.move(f, out/'splats'/fp)
                    v[key] = '../../splats/' + fp
            (dst.parent/'versions.json').write_text(json.dumps([v], indent=1, ensure_ascii=False))
            shutil.copyfile(cap/'geo.json', dst.parent/'geo.json')
            shipped.append(c)
            print('   %s' % v['note'])
    (out/'captures/index.json').write_text(json.dumps(dict(index, captures=shipped), indent=1, ensure_ascii=False))
    shutil.copyfile(ROOT/'captures/geosplat.js', out/'captures/geosplat.js')
    # token and no indexing
    if token:
        (out/'site-config.js').write_text("try{if(!localStorage.getItem('strata8.ion'))localStorage.setItem('strata8.ion',%s)}catch(e){}\n" % json.dumps(token))
        for page in ('strata8.html', 'strata8-xr.html'):
            p = out/page; s = p.read_text()
            p.write_text(s.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<script src="site-config.js"></script>', 1))
    csp = '; '.join([
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob: https://cdn.jsdelivr.net https://esm.sh",
        "worker-src 'self' blob:",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob: https:",
        "media-src 'self' blob:",
        "font-src 'self' data: https:",
        "connect-src 'self' data: blob: https: wss:",
        "object-src 'none'", "base-uri 'self'", "frame-ancestors 'self'", "form-action 'self'"])
    (out/'_headers').write_text(
        '/*\n  X-Robots-Tag: noindex, nofollow\n'
        '  Strict-Transport-Security: max-age=31536000\n'
        '  X-Content-Type-Options: nosniff\n'
        '  Referrer-Policy: strict-origin-when-cross-origin\n'
        '  Permissions-Policy: microphone=(self), camera=(self), geolocation=(self), payment=(), usb=()\n'
        '  Content-Security-Policy-Report-Only: %s\n'
        '/eutopia4d/splats/*\n  Cache-Control: public, max-age=31536000, immutable\n'
        '/eutopia4d/captures/*\n  Cache-Control: no-cache\n' % csp)
    (out/'robots.txt').write_text('User-agent: *\nDisallow: /\n')
    files = [p for p in out.rglob('*') if p.is_file()]
    print('\nsite: %d files, %.0f MiB · captures: %s' % (len(files), sum(p.stat().st_size for p in files)/1048576, ', '.join(c['name'] for c in shipped) or 'none'))
    if left:
        print('left out: ' + '; '.join(left))


if __name__ == '__main__':
    main()

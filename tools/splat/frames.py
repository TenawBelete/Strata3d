#!/usr/bin/env python3
"""Turn a walk-and-film video (+ the phone's GPS track) into the photos the 3D pipeline wants.

Usage: python3 tools/splat/frames.py captures-in/<place>/        (FFMPEG=... to choose ffmpeg)

Reads every .mp4/.mov in the folder and the app's track.json, and writes VID_00001.jpg … next to them:
  · candidates at 6 per second (long side 2048 px, already turned upright)
  · in each third of a second the sharpest one (motion blur loses)
  · only if the view changed enough since the last frame kept (standing still adds nothing) — or 2 s passed
  · nothing far blurrier than the rest (under 40% of the running median sharpness)
  · at most MAX_FRAMES (default 450): if there are more, the spacing is widened evenly
Each frame gets its GPS position (interpolated along the track at the frame's time), the time it was taken,
and the lens's 35 mm-equivalent focal length, so the pipeline places it on the Earth like a photo.
The videos then move to source/ (kept, not used again). Writes .from-video so the pipeline matches in order."""
import json, os, shutil, subprocess, sys, tempfile
from datetime import datetime, timezone
from fractions import Fraction
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
from PIL.TiffImagePlugin import IFDRational

FPS, PER_KEEP, MIN_CHANGE, MAX_GAP, BLUR_CUT = 6, 2, 5.0, 2.0, 0.40
MAX_FRAMES = int(os.environ.get('MAX_FRAMES', 450))
ROOT = Path(__file__).resolve().parents[2]


def ffmpeg():
    for c in (os.environ.get('FFMPEG'), str(ROOT/'.tools'/'ffmpeg'), shutil.which('ffmpeg')):
        if c and Path(c).exists() and os.access(c, os.X_OK):
            try:
                subprocess.run([c, '-version'], capture_output=True, check=True); return c
            except Exception:
                pass
    sys.exit('ffmpeg not found (brew install ffmpeg, or set FFMPEG)')


def extract(ff, video, out):
    scale = "scale='if(gt(iw,ih),min(2048,iw),-2)':'if(gt(iw,ih),-2,min(2048,ih))'"
    subprocess.run([ff, '-nostdin', '-v', 'error', '-i', str(video), '-vf', 'fps=%d,%s' % (FPS, scale),
                    '-q:v', '2', str(out/'c_%06d.jpg')], check=True)
    return sorted(out.glob('c_*.jpg'))


def measure(path):
    im = Image.open(path).convert('L'); im.thumbnail((640, 640))
    sharp = float(np.asarray(im.filter(ImageFilter.FIND_EDGES), np.float32).var())
    tiny = np.asarray(im.resize((64, 36)), np.float32)
    return sharp, tiny


def choose(cands):
    """indices of the frames to keep"""
    m = [measure(c) for c in cands]
    windows = [list(range(i, min(i + PER_KEEP, len(m)))) for i in range(0, len(m), PER_KEEP)]
    best = [max(w, key=lambda k: m[k][0]) for w in windows]
    sharp = np.array([m[k][0] for k in best])
    keep, last, hist = [], None, []
    for j, k in enumerate(best):
        hist.append(sharp[j]); med = float(np.median(hist[-30:]))
        if sharp[j] < BLUR_CUT*med:
            continue
        t = k/FPS
        if last is not None:
            change = float(np.abs(m[k][1] - m[last][1]).mean())
            if change < MIN_CHANGE and t - last/FPS < MAX_GAP:
                continue
        keep.append(k); last = k
    if len(keep) > MAX_FRAMES:                     # too many: spread evenly
        keep = [keep[int(i)] for i in np.linspace(0, len(keep) - 1, MAX_FRAMES)]
    return keep


def track_at(track, t_ms):
    pts = [p for p in track.get('points', []) if p.get('acc', 99) < 30]
    if not pts:
        return None
    ts = [p['t'] for p in pts]
    if t_ms <= ts[0]:
        return pts[0] if ts[0] - t_ms < 5000 else None
    if t_ms >= ts[-1]:
        return pts[-1] if t_ms - ts[-1] < 5000 else None
    i = int(np.searchsorted(ts, t_ms)); a, b = pts[i - 1], pts[i]
    if b['t'] - a['t'] > 15000:                    # a long GPS gap: don't invent a position
        return None
    f = (t_ms - a['t'])/max(1, b['t'] - a['t'])
    out = {k: a[k] + (b[k] - a[k])*f for k in ('lat', 'lon') }
    if a.get('alt') is not None and b.get('alt') is not None:
        out['alt'] = a['alt'] + (b['alt'] - a['alt'])*f
    return out


def dms(v):
    v = abs(v); d = int(v); m = int((v - d)*60); s = (v - d - m/60)*3600
    return (IFDRational(d, 1), IFDRational(m, 1), IFDRational(Fraction(s).limit_denominator(10000)))


def save(src, dst, fix, when, focal35):
    im = Image.open(src); exif = Image.Exif()
    exif[0x0110] = 'Eutopia Capture (video frame)'
    if when:
        exif[0x0132] = when.strftime('%Y:%m:%d %H:%M:%S')
    sub = {}
    if when:
        sub[0x9003] = when.strftime('%Y:%m:%d %H:%M:%S')
    if focal35:
        sub[0xA405] = int(round(focal35))
    if sub:
        exif[0x8769] = sub
    if fix:
        gps = {0: b'\x02\x03\x00\x00', 1: 'N' if fix['lat'] >= 0 else 'S', 2: dms(fix['lat']),
               3: 'E' if fix['lon'] >= 0 else 'W', 4: dms(fix['lon'])}
        if fix.get('alt') is not None:
            gps[5] = b'\x00' if fix['alt'] >= 0 else b'\x01'; gps[6] = IFDRational(Fraction(abs(fix['alt'])).limit_denominator(100))
        exif[0x8825] = gps
    im.save(dst, quality=95, exif=exif.tobytes())


def main():
    folder = Path(sys.argv[1]).resolve()
    videos = sorted([p for p in folder.iterdir() if p.suffix.lower() in ('.mp4', '.mov') and p.is_file()])
    if not videos:
        print('no video in', folder); return
    track = json.loads((folder/'track.json').read_text()) if (folder/'track.json').exists() else {}
    focal35 = track.get('focal35'); start = track.get('start')
    ff = ffmpeg(); n = len(list(folder.glob('VID_*.jpg'))); total = with_gps = 0
    for vi, video in enumerate(videos):
        offset = track.get('offsets', {}).get(video.name, 0)   # ms from track start to this video's first frame
        with tempfile.TemporaryDirectory() as tmp:
            cands = extract(ff, video, Path(tmp))
            keep = choose(cands)
            for k in keep:
                t_ms = k*1000/FPS + offset
                fix = track_at(track, t_ms) if track else None
                when = datetime.fromtimestamp((start + t_ms)/1000, timezone.utc) if start else None
                n += 1; save(cands[k], folder/('VID_%05d.jpg' % n), fix, when, focal35)
                total += 1; with_gps += fix is not None
            print('%s: %.0f s, %d candidates → %d frames kept' % (video.name, len(cands)/FPS, len(cands), len(keep)))
        (folder/'source').mkdir(exist_ok=True); shutil.move(str(video), str(folder/'source'/video.name))
    (folder/'.from-video').write_text('frames picked by tools/splat/frames.py\n')
    print('%d frames from video, %d with GPS%s' % (total, with_gps, '' if track else ' (no track.json: no GPS)'))


if __name__ == '__main__':
    main()

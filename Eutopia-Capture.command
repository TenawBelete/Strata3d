#!/bin/bash
# Eutopia4D — one-click capture pipeline.
#   1. Put a folder of phone photos in  Strata3d/captures-in/<place-name>/   (JPGs, location ON in the camera)
#      — or a walk-and-film video from the Eutopia Capture app (MP4 + track.json): the sharpest frames are picked
#   2. Double-click this file.   (Full guide: docs/capture-guide.md)
# For every folder not done yet: resize → COLMAP (camera poses) → GPS georeference → Brush (training on the GPU)
# → score, crop, clean, compress → a new version in captures/<place-name>/ → opens it on the map.
# Re-running continues where it stopped. Change STEPS for speed vs quality (30000 ≈ 2 h, 7000 ≈ 25 min).
STEPS=${STEPS:-30000}
MAXPX=2048
caffeinate -dims -w $$ &   # keep the Mac awake for the whole run (it was only kept awake while training)
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")" && pwd)"; cd "$ROOT" || exit 1
T="$ROOT/.tools"; BRUSH="$T/brush/brush_app"; VENV="$T/venv"; ST="$T/node/node_modules/.bin/splat-transform"
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
fail(){ echo; echo "!!!! $*"; echo "(nothing else was changed; fix the above and double-click again)"; [ -n "$NONINTERACTIVE" ] || read -n1 -p "press a key to close"; exit 1; }

# ---- one-time setup: Python (numpy, Pillow) and splat-transform, kept inside Strata3d/.tools
if [ ! -x "$VENV/bin/python" ]; then say "setup: Python tools (one time)"
  command -v python3 >/dev/null || brew install python || fail "python3 missing and brew could not install it"
  python3 -m venv "$VENV" && "$VENV/bin/pip" install -q numpy pillow || fail "could not set up Python tools"; fi
if [ ! -x "$ST" ]; then say "setup: splat-transform (one time)"
  command -v npm >/dev/null || brew install node || fail "node missing and brew could not install it"
  mkdir -p "$T/node" && (cd "$T/node" && npm install -s @playcanvas/splat-transform@^3.12) || fail "could not install splat-transform"; fi
command -v colmap >/dev/null || fail "COLMAP not found (brew install colmap)"
[ -x "$BRUSH" ] || fail "Brush not found at $BRUSH"
PY="$VENV/bin/python"

shopt -s nullglob nocaseglob
found=0
for IN in "$ROOT"/captures-in/*/; do
  NAME=$(basename "$IN" | tr 'A-Z ' 'a-z-' | tr -cd 'a-z0-9-'); [ -n "$NAME" ] || continue
  [ -z "$CAPTURE" ] || [ "$NAME" = "$CAPTURE" ] || continue        # the phone app runs one capture at a time
  W="$ROOT/.splat/$NAME"; CAP="$ROOT/captures/$NAME"; mkdir -p "$W" "$CAP"
  [ -f "$W/finished.$STEPS" ] && continue
  found=1; exec > >(tee -a "$W/pipeline.log") 2>&1
  say "$NAME: start ($STEPS training steps)"

  VIDS=("$IN"*.mp4 "$IN"*.mov)
  if [ ${#VIDS[@]} -gt 0 ] && [ ! -f "$W/frames.done" ]; then say "$NAME 0/5: picking the sharpest frames from the video (walk-and-film)"
    "$PY" tools/splat/frames.py "$IN" || fail "could not read the video (is ffmpeg installed? brew install ffmpeg)"
    rm -f "$W/images.done" "$W/colmap.done"; touch "$W/frames.done"; fi

  if [ ! -f "$W/images.done" ]; then say "$NAME 1/5: copying and resizing photos (keeps GPS)"
    rm -rf "$W/images"; mkdir -p "$W/images"
    "$PY" - "$IN" "$W/images" $MAXPX <<'PYX' || fail "could not read the photos"
import sys, os
import numpy as np
from PIL import Image, ImageFilter
src, dst, mx = sys.argv[1], sys.argv[2], int(sys.argv[3])
# optional per-folder settings:  settings.txt  crop_bottom=0.10  (cuts a burned-in watermark/date band)
#                                skip.txt      one file name per line (finger over the lens, people, ...)
cfg = {}
if os.path.exists(os.path.join(src, 'settings.txt')):
    for l in open(os.path.join(src, 'settings.txt')):
        if '=' in l: k, v = l.split('=', 1); cfg[k.strip()] = v.strip()
cb = float(cfg.get('crop_bottom', 0))
skip = set(l.strip() for l in open(os.path.join(src, 'skip.txt'))) if os.path.exists(os.path.join(src, 'skip.txt')) else set()
def realgps(im):
    gi = im.getexif().get_ifd(34853)
    try: lat = sum(float(v)/60**i for i, v in enumerate(gi.get(2))); lon = sum(float(v)/60**i for i, v in enumerate(gi.get(4)))
    except Exception: return False
    return lat == lat and lon == lon and (lat, lon) != (0.0, 0.0)
fs = sorted(f for f in os.listdir(src) if f.lower().endswith(('.jpg', '.jpeg')) and f not in skip)
# sharpness on a small copy; drop clearly blurry shots (under 35% of the median)
sharp = {}
for f in fs:
    t = Image.open(os.path.join(src, f)); t.draft('L', (1024, 1024)); t = t.convert('L'); t.thumbnail((1024, 1024))
    sharp[f] = float(np.asarray(t.filter(ImageFilter.FIND_EDGES), np.float32).var())
med = float(np.median(list(sharp.values()))) if sharp else 0
blurry = [f for f in fs if sharp[f] < 0.35*med]
# HDR shots on many Android phones store latitude/longitude but no altitude; COLMAP then treats the whole
# position as unknown and matches the wrong photos. Give those the median altitude of the others.
alts = []
for f in fs:
    try: alts.append(float(Image.open(os.path.join(src, f)).getexif().get_ifd(34853)[6]))
    except Exception: pass
alt0 = float(np.median(alts)) if alts else 0.0; fixed = 0
from PIL.TiffImagePlugin import IFDRational
n = g = 0; sizes = {}
for f in fs:
    if f in blurry: continue
    im = Image.open(os.path.join(src, f)); ex = im.info.get('exif', b''); o = im.getexif().get(274, 1)
    if realgps(im):
        g += 1
        exo = im.getexif(); gi = exo.get_ifd(34853)
        if 6 not in gi:
            gi[5] = b'\x00'; gi[6] = IFDRational(round(alt0*100), 100); ex = exo.tobytes(); fixed += 1
    if cb > 0:   # cut the band that is at the bottom of the picture as the person saw it
        w, h = im.size
        box = {6: (int(w*cb), 0, w, h), 8: (0, 0, w - int(w*cb), h), 3: (0, int(h*cb), w, h)}.get(o, (0, 0, w, h - int(h*cb)))
        im = im.crop(box)
    s = mx/max(im.size)
    if s < 1: im = im.resize((round(im.size[0]*s), round(im.size[1]*s)), Image.LANCZOS)
    sizes[im.size] = sizes.get(im.size, 0) + 1
    im.convert('RGB').save(os.path.join(dst, f), quality=95, exif=ex); n += 1
print('%d photos used, %d with GPS, %d skipped by skip.txt, %d blurry dropped %s, sizes %s' % (n, g, len(skip), len(blurry), blurry[:8], sizes))
if fixed: print('%d photos had no GPS altitude (HDR shots); gave them the median altitude, %.0f m' % (fixed, alt0))
# brightness consistency: auto exposure and HDR change the look from photo to photo, which blurs the result
evs = []
for f in fs:
    e = Image.open(os.path.join(src, f)).getexif().get_ifd(0x8769)
    try: evs.append(np.log2(float(e.get(33434))*float(e.get(34855))))
    except Exception: pass
hdr = sum('HDR' in f.upper() for f in fs)
if evs and np.ptp(evs) > 1.5: print('NOTE: exposure varies by %.1f stops across the photos. Next time lock exposure (hold on the screen until AE/AF lock).' % np.ptp(evs))
if 0 < hdr < len(fs): print('NOTE: %d of %d photos are HDR. Mixing HDR and normal photos changes the colours; turn HDR off for captures.' % (hdr, len(fs)))
if n < 30: sys.exit('need at least 30 photos (got %d)' % n)
if g < n*0.8: sys.exit('only %d of %d photos have GPS: turn location on in the camera app and take the photos outside' % (g, n))
PYX
    touch "$W/images.done"; fi

  if [ ! -f "$W/colmap.done" ]; then say "$NAME 2/5: finding where each photo was taken (COLMAP)"
    cd "$W"; rm -rf db.db sparse undistorted txt; mkdir -p sparse txt
    N=$(ls images | wc -l)
    colmap feature_extractor --database_path db.db --image_path images --ImageReader.single_camera_per_folder 1 --ImageReader.camera_model SIMPLE_RADIAL || fail "feature extraction failed"
    if [ "$N" -le 350 ]; then colmap exhaustive_matcher --database_path db.db
    elif [ -f "$IN/.from-video" ]; then   # a long walk on video: neighbours in time, then neighbours in space (closes the loop)
      colmap sequential_matcher --database_path db.db --SequentialMatching.overlap 20 && colmap spatial_matcher --database_path db.db --SpatialMatching.max_num_neighbors 30
    else colmap spatial_matcher --database_path db.db --SpatialMatching.max_num_neighbors 50; fi || fail "matching failed"
    colmap mapper --database_path db.db --image_path images --output_path sparse || fail "COLMAP could not build a model"
    BEST=""; BN=0
    for m in sparse/*; do k=$(colmap model_analyzer --path "$m" 2>&1 | grep -i 'Registered images' | grep -o '[0-9]*$'); [ "${k:-0}" -gt "$BN" ] && BN=$k && BEST=$m; done
    echo "largest model: $BEST with $BN of $N photos"
    [ "$BN" -ge $((N*6/10)) ] || fail "only $BN of $N photos could be placed — photos too far apart or too few overlapping (take one every 1–2 steps)"
    colmap image_undistorter --image_path images --input_path "$BEST" --output_path undistorted --output_type COLMAP || fail "undistort failed"
    colmap model_converter --input_path undistorted/sparse --output_path txt --output_type TXT || fail "convert failed"
    cd "$ROOT"; touch "$W/colmap.done"; fi

  if [ ! -f "$W/geo.done" ]; then say "$NAME 3/5: placing it on the Earth from the photos' GPS"
    "$PY" tools/splat/geo.py "$W" "$CAP/geo.json" || fail "GPS placement failed"
    touch "$W/geo.done"; fi

  if [ ! -f "$W/brush.$STEPS.done" ]; then say "$NAME 4/5: training the 3D model on the GPU ($STEPS steps — keep the Mac awake)"
    rm -rf "$W/out"; mkdir -p "$W/out"
    caffeinate -i "$BRUSH" "$W/undistorted" --total-steps $STEPS --max-resolution 1280 --max-splats 3000000 \
      --eval-split-every 8 --eval-every $STEPS --eval-save-to-disk --export-every $STEPS --export-path "$W/out" || fail "Brush training failed"
    touch "$W/brush.$STEPS.done"; fi

  say "$NAME 5/5: scoring, cleaning, compressing"
  PLYF=$(ls "$W"/out/export_*.ply | sort -t_ -k2 -n | tail -1); [ -f "$PLYF" ] || fail "no trained model found"
  "$PY" tools/splat/finish.py "$W" "$NAME" "$PLYF" "$ST" "$STEPS steps" || fail "finishing failed"
  touch "$W/finished.$STEPS"
  say "$NAME: DONE — open http://127.0.0.1:8015/strata8.html?gsplat=$NAME  (press G to walk, B for versions)"
  [ -n "$NONINTERACTIVE" ] || { curl -s -o /dev/null http://127.0.0.1:8015/ && open "http://127.0.0.1:8015/strata8.html?gsplat=$NAME" || echo "(start the Eutopia4D server first, then open the link)"; }
done
[ $found = 1 ] || echo "Nothing to do: put a folder of photos in $ROOT/captures-in/ (one folder per place) and double-click again."
[ -n "$NONINTERACTIVE" ] || read -n1 -p "press a key to close"

#!/bin/bash
# Eutopia4D — turn photos of you into your 3D self (See myself, key P).
#   1. Put the photos (JPGs) in  Strata3d/me-in/      (how to take them: docs/capture-me.md)
#   2. Double-click this file. About 1½ hours; keep the Mac awake and plugged in.  STEPS=7000 for a 30-minute preview.
# Photos → COLMAP (where each photo was taken) → Brush (training) → cut you out, stand you up, scale you to your height
# (data/avatar/me.json) → data/avatar/me.spz. The previous one is kept in data/avatar/old/.
STEPS=${STEPS:-20000}
MAXPX=${MAXPX:-2048}
caffeinate -dims -w $$ &   # keep the Mac awake for the whole run (it was only kept awake while training)
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")" && pwd)"; cd "$ROOT" || exit 1
T="$ROOT/.tools"; BRUSH="$T/brush/brush_app"; PY="$T/venv/bin/python"; ST="$T/node/node_modules/.bin/splat-transform"
IN="${ME_IN:-$ROOT/me-in}"; W="${ME_WORK:-$ROOT/.splat/me}"; AV="$ROOT/data/avatar"
SINGLE=${SINGLE_CAMERA:-1}   # one phone = one camera; a studio rig of many cameras: SINGLE_CAMERA=0
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
fail(){ echo; echo "!!!! $*"; echo "(nothing else was changed; fix the above and double-click again)"; [ -n "$NONINTERACTIVE" ] || read -n1 -p "press a key to close"; exit 1; }
[ -x "$PY" ] && [ -x "$ST" ] || fail "run Eutopia-Capture.command once first (it sets up the tools)"
command -v colmap >/dev/null || fail "COLMAP not found (brew install colmap)"
[ -x "$BRUSH" ] || fail "Brush not found at $BRUSH"
mkdir -p "$IN" "$AV"
shopt -s nullglob nocaseglob; P=("$IN"/*.jpg "$IN"/*.jpeg); shopt -u nocaseglob
[ ${#P[@]} -gt 0 ] || { open "$IN" 2>/dev/null; fail "no photos yet: put them in $IN (guide: docs/capture-me.md)"; }

# new or changed photos → start again
SIG=$(ls -l "$IN" | md5 2>/dev/null || ls -l "$IN" | md5sum)
mkdir -p "$W"; [ "$(cat "$W/photos.sig" 2>/dev/null)" = "$SIG" ] || { rm -rf "$W"; mkdir -p "$W"; echo "$SIG" > "$W/photos.sig"; }
[ -f "$W/finished.$STEPS" ] && { echo "Already done for these photos. Open the map, land, Run, press P."; [ -n "$NONINTERACTIVE" ] || read -n1 -p "press a key to close"; exit 0; }
exec > >(tee -a "$W/pipeline.log") 2>&1
HM=$("$PY" -c "import json;print(json.load(open('$AV/me.json')).get('height',1.75))" 2>/dev/null || echo 1.75)
say "you: ${#P[@]} photos, height $HM m, $STEPS training steps"

if [ ! -f "$W/images.done" ]; then say "1/4: copying and resizing photos"
  rm -rf "$W/images"; mkdir -p "$W/images"
  "$PY" - "$IN" "$W/images" $MAXPX <<'PYX' || fail "could not read the photos"
import sys, os
import numpy as np
from PIL import Image, ImageFilter
src, dst, mx = sys.argv[1], sys.argv[2], int(sys.argv[3])
fs = sorted(f for f in os.listdir(src) if f.lower().endswith(('.jpg', '.jpeg')))
sharp = {}
for f in fs:
    t = Image.open(os.path.join(src, f)); t.draft('L', (1024, 1024)); t = t.convert('L'); t.thumbnail((1024, 1024))
    sharp[f] = float(np.asarray(t.filter(ImageFilter.FIND_EDGES), np.float32).var())
med = float(np.median(list(sharp.values())))
blurry = [f for f in fs if sharp[f] < 0.35*med]
n = 0
for i, f in enumerate(fs):
    if f in blurry: continue
    im = Image.open(os.path.join(src, f)); ex = im.info.get('exif', b'')
    s = mx/max(im.size)
    if s < 1: im = im.resize((round(im.size[0]*s), round(im.size[1]*s)), Image.LANCZOS)
    # keep the order (the first photo is the front) even if the phone named them differently
    im.convert('RGB').save(os.path.join(dst, '%04d_%s' % (i, f)), quality=95, exif=ex); n += 1
print('%d photos used, %d blurry dropped %s' % (n, len(blurry), blurry[:8]))
if fs and fs[0] in blurry: print('NOTE: the first photo (the front) was blurry; the front is taken from the next one')
hdr = sum('HDR' in f.upper() for f in fs)
if 0 < hdr < len(fs): print('NOTE: %d of %d photos are HDR; turn HDR off next time' % (hdr, len(fs)))
if n < 40: sys.exit('need at least 40 sharp photos (got %d)' % n)
PYX
  touch "$W/images.done"; fi

if [ ! -f "$W/colmap.done" ]; then say "2/4: finding where each photo was taken (COLMAP)"
  cd "$W"; rm -rf db.db sparse undistorted txt; mkdir -p sparse txt
  N=$(ls images | wc -l | tr -d ' ')
  colmap feature_extractor --database_path db.db --image_path images --ImageReader.single_camera $SINGLE --ImageReader.camera_model SIMPLE_RADIAL $FEAT_ARGS || fail "feature extraction failed"
  colmap exhaustive_matcher --database_path db.db $MATCH_ARGS || fail "matching failed"
  colmap mapper --database_path db.db --image_path images --output_path sparse || fail "COLMAP could not build a model"
  BEST=""; BN=0
  for m in sparse/*; do k=$(colmap model_analyzer --path "$m" 2>&1 | grep -i 'Registered images' | grep -o '[0-9]*$'); [ "${k:-0}" -gt "$BN" ] && BN=$k && BEST=$m; done
  echo "largest model: $BEST with $BN of $N photos"
  [ "$BN" -ge $((N*7/10)) ] || fail "only $BN of $N photos could be placed — take the photos closer together (one every small step) with the background in view"
  colmap image_undistorter --image_path images --input_path "$BEST" --output_path undistorted --output_type COLMAP || fail "undistort failed"
  colmap model_converter --input_path undistorted/sparse --output_path txt --output_type TXT || fail "convert failed"
  cd "$ROOT"; touch "$W/colmap.done"; fi

if [ ! -f "$W/brush.$STEPS.done" ]; then say "3/4: training your 3D self on the GPU ($STEPS steps — keep the Mac awake)"
  while pgrep -f "brush_app" >/dev/null; do echo "waiting: another training is using the GPU ($(date +%H:%M))"; sleep 120; done
  rm -rf "$W/out"; mkdir -p "$W/out"
  caffeinate -i "$BRUSH" "$W/undistorted" --total-steps $STEPS --max-resolution 1440 --max-splats 2500000 \
    --export-every $STEPS --export-path "$W/out" || fail "Brush training failed"
  touch "$W/brush.$STEPS.done"; fi

say "4/4: cutting you out, standing you up, scaling you to $HM m"
PLYF=$(ls "$W"/out/export_*.ply | sort -t_ -k2 -n | tail -1); [ -f "$PLYF" ] || fail "no trained model found"
"$PY" tools/splat/person.py "$W" "$PLYF" "$W/me.ply" "$W/me.json" "$HM" "$LABEL" || fail "could not find you in the photos"
"$ST" -w "$W/me.ply" "$W/me.spz" || fail "compression failed"
if [ -f "$AV/me.spz" ]; then TS=$(date +%Y%m%d-%H%M); mkdir -p "$AV/old"; mv "$AV/me.spz" "$AV/old/me-$TS.spz"; cp "$AV/me.json" "$AV/old/me-$TS.json"; fi
mv "$W/me.spz" "$AV/me.spz" && cp "$W/me.json" "$AV/me.json"
touch "$W/finished.$STEPS"
say "DONE — open the map, land somewhere, press Run, then P (or More → See myself)"
[ -n "$NONINTERACTIVE" ] || { curl -s -o /dev/null http://127.0.0.1:8015/ && open "http://127.0.0.1:8015/strata8.html?gsplat=park-pavilion" || echo "(start the Eutopia4D server first)"; read -n1 -p "press a key to close"; }

#!/bin/bash
# Eutopia4D — park v22: generative clean-up in 3D (Difix3D-style), on this Mac.
#  1. 184 camera poses: 130 just off the walked path, 50 farther out and higher, 4 checks on real photos
#  2. render them from v16 (open the render page in the browser pane; this script waits for the renders)
#  3. clean each render with NVIDIA Difix (reference-guided, Mac GPU); stops first if the checks don't line up
#  4. training set = 741 photos + the cleaned views (masks: learn only where v16 had content)
#  5. train with the v11 recipe (30,000 steps, up to 1,920 px, 4M splats)
#  6. score on the same 93 held-out photos as v11; if no worse than v11 - 0.1 dB, clean it like v20 and add it
#     as v22 (this Mac only). Nothing is deployed.
# Licence: Difix (NVIDIA License) is for non-commercial research/evaluation use only.
# Log: .splat/park-v22/v22.log
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
T="$ROOT/.tools"; PY="$T/venv/bin/python"; DPY="$T/difix-venv/bin/python"; ST="$T/node/node_modules/.bin/splat-transform"
BRUSH="$T/brush-src/target/release/brush_app"
V11="$ROOT/.splat/park-pavilion"; W="$ROOT/.splat/park-v22"; N="$ROOT/research/novel"; E1="$ROOT/.splat/park-exp1"
CAP="$ROOT/captures/park-pavilion"; GEO="$CAP/geo.json"; SP="$V11/undistorted/sparse"
STEPS=30000; RES=1920; MAXSPLATS=4000000
mkdir -p "$W" "$N/renders"; exec > >(tee -a "$W/v22.log") 2>&1
caffeinate -dims -w $$ &
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
fail(){ echo; echo "!!!! $*"; read -n1 -p "press a key to close"; exit 1; }
[ -x "$DPY" ] || fail "Difix environment missing: run research/difix-test.command first"

say "1/6 camera poses"
[ -f "$N/poses.json" ] || "$PY" tools/splat/novel_poses.py "$SP/images.bin" "$SP/cameras.bin" "$GEO" "$N/poses.json" || fail "poses failed"
TOTAL=$("$PY" -c "import json;print(len(json.load(open('$N/poses.json'))['views']))")

say "2/6 rendering $TOTAL views from v16 — open http://127.0.0.1:8016/research/novel/render.html?splat=/captures/park-pavilion/park-pavilion.v16.spz"
"$PY" tools/splat/render_server.py "$ROOT" "$N/renders" 8016 & SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
last=-1
while true; do
  c=$(ls "$N/renders" 2>/dev/null | grep -c '\.png$'); [ "$c" != "$last" ] && echo "   renders: $c / $TOTAL" && last=$c
  [ "$c" -ge "$TOTAL" ] && break; sleep 10
done
kill $SRV 2>/dev/null

say "3/6 Difix clean-up (about 40 s a view)"
"$DPY" tools/splat/difix_batch.py "$T/Difix3D/src" "$N/poses.json" "$N/renders" "$V11/undistorted/images" \
  "$N/fixed" "$N/masks" "$N/previews" || fail "clean-up stopped (see above)"

say "4/6 training set"
"$PY" tools/splat/build_dataset.py "$V11/undistorted" "$N/poses.json" "$N/fixed" "$N/masks" "$W/undistorted" || fail "dataset failed"

if [ ! -f "$W/brush.done" ]; then say "5/6 training, $STEPS steps at up to $RES px, $MAXSPLATS splats"
  rm -rf "$W/out"; mkdir -p "$W/out"; date +%s > "$W/t0"
  "$BRUSH" "$W/undistorted" --total-steps $STEPS --max-resolution $RES --max-splats $MAXSPLATS \
    --eval-split-every 8 --eval-every $STEPS --eval-save-to-disk --export-every $STEPS --export-path "$W/out" 2> "$W/brush.err" \
    || { tail -20 "$W/brush.err"; fail "training failed"; }
  echo "   trained in $(( ($(date +%s) - $(cat "$W/t0")) / 60 )) min"; touch "$W/brush.done"; fi

say "6/6 scoring on the same 93 held-out photos as v11"
"$PY" - "$V11" "$W" $STEPS <<'PYEOF' > "$W/score.txt"
import glob, os, sys, numpy as np
from PIL import Image
def score(D, step):
    v = []
    for r in sorted(glob.glob(os.path.join(D, 'out', 'eval_' + step, '*.png'))):
        name = os.path.splitext(os.path.basename(r))[0]
        if name.startswith('zz_'):
            continue
        g = glob.glob(os.path.join(D, 'undistorted', 'images', name + '.*'))
        if not g: continue
        a = np.asarray(Image.open(r).convert('RGB'), np.float64)
        b = np.asarray(Image.open(g[0]).convert('RGB').resize((a.shape[1], a.shape[0]), Image.LANCZOS), np.float64)
        v.append(10*np.log10(255**2/((a-b)**2).mean()))
    return np.array(v)
a, b = score(sys.argv[1], sys.argv[3]), score(sys.argv[2], sys.argv[3])
print('%.2f %.2f %d %d' % (a.mean(), b.mean(), len(a), len(b)))
PYEOF
read MA MB NA NB < "$W/score.txt"
echo "   v11: $MA dB on $NA photos · v22: $MB dB on $NB photos"
if ! "$PY" -c "import sys; sys.exit(0 if float('$MB') >= float('$MA') - 0.1 and $NA == $NB else 1)"; then
  say "RESULT: v22 is worse than v11 on the real photos ($MB vs $MA dB). Not added."
  read -n1 -t 600 -p "press a key to close"; exit 0; fi
say "RESULT: v22 $MB dB vs v11 $MA dB on the real photos. Cleaning it like v20 and adding it as v22 (this Mac only)"
FS="$E1/freespace_grid.f32"; GR="$E1/ground_grid.f32"
set -e
"$PY" tools/splat/crop.py "$W/out/export_$STEPS.ply" "$GEO" "$W/crop.ply" 120 -10 60
"$PY" tools/splat/polish.py "$W/crop.ply" "$GEO" "$W/polish.ply"
"$PY" tools/splat/skyground.py "$W/polish.ply" "$GEO" "$FS" "$GR" "$SP/images.bin" "$W/sky.ply"
"$PY" tools/splat/recolour.py "$W/sky.ply" "$GEO" "$GR" "$W/rec.ply" 1.0
"$PY" tools/splat/coverage_split.py "$W/rec.ply" "$GEO" "$GR" "$W/v22" 6 25
"$ST" -w "$W/v22.core.ply" "$CAP/park-pavilion.v22.core.spz"
"$ST" -w "$W/v22.outer.ply" "$CAP/park-pavilion.v22.outer.spz"
"$PY" tools/splat/add_ground.py "$GR" "$W/v22.mask.json" "$CAP/park-pavilion.v22.mask.json"
"$PY" - "$CAP" "$MB" "$MA" <<'PYEOF'
import json, os, sys
cap, mb, ma = sys.argv[1:4]; p = os.path.join(cap, 'versions.json'); v = json.load(open(p)); v = [e for e in v if e['v'] != 22]
size = sum(os.path.getsize(os.path.join(cap, 'park-pavilion.v22.%s.spz' % k)) for k in ('core', 'outer')) / 1e6
v.append({"v": 22, "file": "park-pavilion.v22.core.spz", "outer": "park-pavilion.v22.outer.spz", "mask": "park-pavilion.v22.mask.json",
          "note": "This Mac only, research: 741 photos + 180 views cleaned by NVIDIA Difix (non-commercial licence), v11 recipe · held-out %s dB (v11 %s) · %.0f MB" % (mb, ma, size)})
json.dump(v, open(p, 'w'), indent=1); print('versions:', [e['v'] for e in v][-4:])
PYEOF
rm -f "$W/crop.ply" "$W/polish.ply" "$W/sky.ply"
say "DONE: open http://127.0.0.1:8015/strata8.html?gsplat=park-pavilion&sv=22"
read -n1 -t 600 -p "press a key to close"

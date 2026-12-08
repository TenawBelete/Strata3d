#!/bin/bash
# Eutopia4D — park pavilion v21: one training run, the v11 recipe (30,000 steps, up to 1,920 px, 4M splats,
# 741 photos) started from the aligned PNOA-LiDAR points, WITHOUT free-space carving (experiment 1: +0.15 dB on
# 71 of 93 held-out photos at 7,000 steps; v13 lost because of the carving). Scored against v11 on the same 93
# held-out photos. Only if it beats v11 is it cleaned (v19/v20 steps) and added as v21 for viewing on this Mac;
# otherwise it is left out and v20 stays. Nothing is deployed. Several hours; keep the Mac plugged in.
# Log: .splat/park-v21/v21.log
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
T="$ROOT/.tools"; BRUSH="$T/brush-src/target/release/brush_app"; PY="$T/venv/bin/python"; ST="$T/node/node_modules/.bin/splat-transform"
V11="$ROOT/.splat/park-pavilion"; W="$ROOT/.splat/park-v21"; E1="$ROOT/.splat/park-exp1"; CAP="$ROOT/captures/park-pavilion"; GEO="$CAP/geo.json"
STEPS=30000; RES=1920; MAXSPLATS=4000000
mkdir -p "$W"; exec > >(tee -a "$W/v21.log") 2>&1
caffeinate -dims -w $$ &
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
fail(){ echo; echo "!!!! $*"; read -n1 -p "press a key to close"; exit 1; }
[ -f "$E1/points3D_prior.bin" ] || fail "LiDAR prior missing (.splat/park-exp1/points3D_prior.bin)"
if [ ! -f "$W/brush.done" ]; then say "v21 1/3: training, $STEPS steps at up to $RES px, LiDAR start, no carving"
  rm -rf "$W/undistorted" "$W/out"; mkdir -p "$W/undistorted" "$W/out"
  ln -s "$V11/undistorted/images" "$W/undistorted/images"
  cp -R "$V11/undistorted/sparse" "$W/undistorted/sparse"
  cp "$E1/points3D_prior.bin" "$W/undistorted/sparse/points3D.bin"
  date +%s > "$W/t0"
  "$BRUSH" "$W/undistorted" --total-steps $STEPS --max-resolution $RES --max-splats $MAXSPLATS \
    --eval-split-every 8 --eval-every $STEPS --eval-save-to-disk --export-every $STEPS --export-path "$W/out" 2> "$W/brush.err" \
    || { tail -20 "$W/brush.err"; fail "training failed"; }
  echo "   trained in $(( ($(date +%s) - $(cat "$W/t0")) / 60 )) min"
  touch "$W/brush.done"; fi
say "v21 2/3: scoring against v11 on the same 93 held-out photos"
A=$("$PY" tools/splat/eval_psnr.py "$V11" $STEPS); B=$("$PY" tools/splat/eval_psnr.py "$W" $STEPS)
echo "   v11: $A"; echo "   v21: $B"
MA=$(echo "$A" | sed -E 's/.*PSNR mean ([0-9.]+).*/\1/'); MB=$(echo "$B" | sed -E 's/.*PSNR mean ([0-9.]+).*/\1/')
if ! "$PY" -c "import sys; sys.exit(0 if float('$MB') > float('$MA') else 1)"; then
  say "RESULT: v21 is NOT better than v11 ($MB vs $MA dB). Not added; v20 stays the best version."
  touch "$W/finished"; read -n1 -t 600 -p "press a key to close"; exit 0; fi
say "RESULT: v21 beats v11 ($MB vs $MA dB). 3/3: cleaning as v20 and adding it as v21 (this Mac only)"
FS="$E1/freespace_grid.f32"; GR="$E1/ground_grid.f32"; IMG="$V11/undistorted/sparse/images.bin"
set -e
"$PY" tools/splat/crop.py "$W/out/export_$STEPS.ply" "$GEO" "$W/crop.ply" 120 -10 60
"$PY" tools/splat/polish.py "$W/crop.ply" "$GEO" "$W/polish.ply"
"$PY" tools/splat/skyground.py "$W/polish.ply" "$GEO" "$FS" "$GR" "$IMG" "$W/sky.ply"
"$PY" tools/splat/recolour.py "$W/sky.ply" "$GEO" "$GR" "$W/rec.ply" 1.0
"$PY" tools/splat/coverage_split.py "$W/rec.ply" "$GEO" "$GR" "$W/v21" 6 25
"$ST" -w "$W/v21.core.ply" "$CAP/park-pavilion.v21.core.spz"
"$ST" -w "$W/v21.outer.ply" "$CAP/park-pavilion.v21.outer.spz"
"$PY" tools/splat/add_ground.py "$GR" "$W/v21.mask.json" "$CAP/park-pavilion.v21.mask.json"
"$PY" - "$CAP" "$MB" "$MA" <<'PYEOF'
import json, os, sys
cap, mb, ma = sys.argv[1], sys.argv[2], sys.argv[3]; p = os.path.join(cap, 'versions.json'); v = json.load(open(p)); v = [e for e in v if e['v'] != 21]
size = sum(os.path.getsize(os.path.join(cap, 'park-pavilion.v21.%s.spz' % k)) for k in ('core', 'outer')) / 1e6
v.append({"v": 21, "file": "park-pavilion.v21.core.spz", "outer": "park-pavilion.v21.outer.spz", "mask": "park-pavilion.v21.mask.json",
          "note": "Full size, this Mac only: LiDAR start, 30000 steps at 1920 px · held-out %s dB (v11 %s) · v19 clean-up · %.0f MB" % (mb, ma, size)})
json.dump(v, open(p, 'w'), indent=1); print('versions:', [e['v'] for e in v][-4:])
PYEOF
rm -f "$W/crop.ply" "$W/polish.ply" "$W/sky.ply"
touch "$W/finished"
say "DONE: open http://127.0.0.1:8015/strata8.html?gsplat=park-pavilion&sv=21"
read -n1 -t 600 -p "press a key to close"

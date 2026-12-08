#!/bin/bash
# Eutopia4D — park pavilion v13: the v11 recipe (30,000 steps, up to 1,920 px, 741 photos, same placement)
# plus tonight's two findings: start from the aligned PNOA-LiDAR points, and carve surveyed free space
# (modified Brush, --freespace-grid, margin 0.5 m). Several hours; keep the Mac plugged in, lid open.
# Waits for a running deploy to finish first. Compares against v11 on the same held-out photos, then builds the
# web versions into captures/park-pavilion (newest). Nothing is deployed. Log: .splat/park-v13/v13.log
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
T="$ROOT/.tools"; BRUSH="$T/brush-src/target/release/brush_app"; PY="$T/venv/bin/python"; ST="$T/node/node_modules/.bin/splat-transform"
NAME=park-pavilion; V11="$ROOT/.splat/$NAME"; W="$ROOT/.splat/park-v13"; E1="$ROOT/.splat/park-exp1"
STEPS=30000; RES=1920; MAXSPLATS=4000000
mkdir -p "$W"; exec > >(tee -a "$W/v13.log") 2>&1
caffeinate -dims -w $$ &
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
fail(){ echo; echo "!!!! $*"; read -n1 -p "press a key to close"; exit 1; }
"$BRUSH" --help | grep -q freespace-grid || fail "modified Brush missing: run research/build-brush.command"
[ -f "$E1/points3D_prior.bin" ] && [ -f "$E1/freespace_grid.f32" ] || fail "LiDAR prior or free-space grid missing (.splat/park-exp1)"

say "waiting for any deploy to finish"
quiet=0; while [ $quiet -lt 6 ]; do
  if pgrep -f "deploy_preview.py|wrangler|splat-transform" >/dev/null; then quiet=0; else quiet=$((quiet+1)); fi; sleep 5; done

if [ ! -f "$W/brush.done" ]; then say "v13 1/3: training, $STEPS steps at up to $RES px, LiDAR start + free-space carving"
  rm -rf "$W/undistorted" "$W/out"; mkdir -p "$W/undistorted" "$W/out"
  ln -s "$V11/undistorted/images" "$W/undistorted/images"
  cp -R "$V11/undistorted/sparse" "$W/undistorted/sparse"
  cp "$E1/points3D_prior.bin" "$W/undistorted/sparse/points3D.bin"
  date +%s > "$W/t0"
  "$BRUSH" "$W/undistorted" --total-steps $STEPS --max-resolution $RES --max-splats $MAXSPLATS \
    --freespace-grid "$E1/freespace_grid.f32" --freespace-margin 0.5 \
    --eval-split-every 8 --eval-every $STEPS --eval-save-to-disk --export-every $STEPS --export-path "$W/out" 2> "$W/brush.err" \
    || { tail -20 "$W/brush.err"; fail "training failed"; }
  echo "   trained in $(( ($(date +%s) - $(cat "$W/t0")) / 60 )) min"
  touch "$W/brush.done"; fi

say "v13 2/3: comparing with v11 on the same held-out photos"
echo "   v11: $("$PY" tools/splat/eval_psnr.py "$V11" $STEPS)"
echo "   v13: $("$PY" tools/splat/eval_psnr.py "$W" $STEPS)"
"$PY" tools/splat/freespace_stats.py "$E1/freespace_grid.f32" 0.5 "$V11/out/export_$STEPS.ply" "$W/out/export_$STEPS.ply" | tee "$W/freespace.csv"

say "v13 3/3: cleaning and compressing into captures/$NAME (newest version; not deployed)"
"$PY" tools/splat/finish.py "$W" "$NAME" "$W/out/export_$STEPS.ply" "$ST" \
  "LiDAR start + free-space carving: $STEPS steps at ${RES} px, 741 photos" || fail "finishing failed"
touch "$W/finished"
say "DONE"
read -n1 -p "press a key to close"

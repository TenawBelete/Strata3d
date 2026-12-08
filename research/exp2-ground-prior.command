#!/bin/bash
# Eutopia4D — Experiment 2: does a thinned LiDAR ground prior keep the gain without the slowdown?
# Same settings as experiment 1. New runs: base (2nd run), full LiDAR prior (2nd run), ground prior x2
# (one LiDAR ground point per square metre, 32,526 points). First runs of base and full prior come from park-exp1.
# Waits for any deploy to finish first, so timings are clean; builds Brush from source afterwards.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
BRUSH="$ROOT/.tools/brush/brush_app"; PY="$ROOT/.tools/venv/bin/python"
W="$ROOT/.splat/park-pavilion"; E1="$ROOT/.splat/park-exp1"; E="$ROOT/.splat/park-exp2"; STEPS=7000; EVERY=500
mkdir -p "$E"; exec > >(tee -a "$E/exp2.log") 2>&1
caffeinate -dims -w $$ &
echo "==== waiting for the deploy to finish — $(date +%H:%M:%S)"
quiet=0; while [ $quiet -lt 6 ]; do
  if pgrep -f "deploy_preview.py|wrangler|splat-transform" >/dev/null; then quiet=0; else quiet=$((quiet+1)); fi; sleep 5; done
[ -f "$E/results.csv" ] || echo "variant,run,step,seconds,psnr_mean,psnr_median" > "$E/results.csv"
for V in base:2 full:2 ground:1 ground:2; do
  K=${V%%:*}; R=${V##*:}; D="$E/$K$R"
  [ -f "$D/done" ] && { echo "$K run $R already done"; continue; }
  echo; echo "==== $K run $R: training $STEPS steps — $(date +%H:%M:%S)"
  rm -rf "$D"; mkdir -p "$D/undistorted" "$D/out"
  ln -s "$W/undistorted/images" "$D/undistorted/images"
  cp -R "$W/undistorted/sparse" "$D/undistorted/sparse"
  [ "$K" = full ] && cp "$E1/points3D_prior.bin" "$D/undistorted/sparse/points3D.bin"
  [ "$K" = ground ] && cp "$E1/points3D_ground.bin" "$D/undistorted/sparse/points3D.bin"
  T0=$(date +%s); echo "$T0" > "$D/t0"
  "$BRUSH" "$D/undistorted" --total-steps $STEPS --max-resolution 1280 --max-splats 3000000 \
    --eval-split-every 8 --eval-every $EVERY --eval-save-to-disk --export-every $STEPS --export-path "$D/out" || { echo "!!!! $K $R training failed"; continue; }
  for X in $(ls -d "$D"/out/eval_* | sort -t_ -k2 -n); do
    S=${X##*_}; SEC=$(( $(stat -f %m "$X") - T0 ))
    O=$("$PY" "$ROOT/tools/splat/eval_psnr.py" "$D" "$S"); echo "  step $S  ${SEC}s  $O"
    M=$(echo "$O" | sed -E 's/.*PSNR mean ([0-9.]+) dB, median ([0-9.]+).*/\1,\2/')
    echo "$K,$R,$S,$SEC,$M" >> "$E/results.csv"
  done
  PLY=$(ls "$D"/out/export_*.ply 2>/dev/null | tail -1)
  [ -n "$PLY" ] && echo "  splats: $(head -c 2000 "$PLY" | grep -a 'element vertex' | awk '{print $3}')"
  touch "$D/done"
done
echo; echo "EXPERIMENT 2 DONE — $(date +%H:%M:%S)"
NONINTERACTIVE=1 bash "$ROOT/research/build-brush.command"
read -n1 -p "press a key to close"

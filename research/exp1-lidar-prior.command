#!/bin/bash
# Eutopia4D — Experiment 1 (Posterior Splatting, warm start from a geospatial prior).
# Trains the park twice with identical settings and photos:
#   base  : starting points from the photos only (COLMAP, 183,500 points)
#   prior : the same points plus the national LiDAR scan of the park (PNOA-LiDAR 2024, +293,413 points,
#           aligned to the photo model: 1.0 m east, height matched to 0.5 m)
# Every 500 steps it renders the 93 held-out photos and scores them (PSNR), so we get quality vs steps and vs time.
# About 45-60 minutes in total. Results: .splat/park-exp1/results.csv and exp1.log
# Data credit: Obra derivada de LiDAR-PNOA-cob3 2022-2025 CC-BY 4.0 scne.es
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
BRUSH="$ROOT/.tools/brush/brush_app"; PY="$ROOT/.tools/venv/bin/python"
W="$ROOT/.splat/park-pavilion"; E="$ROOT/.splat/park-exp1"; STEPS=7000; EVERY=500
mkdir -p "$E"; exec > >(tee -a "$E/exp1.log") 2>&1
caffeinate -dims -w $$ &
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
[ -f "$E/points3D_prior.bin" ] || { echo "missing $E/points3D_prior.bin"; read -n1; exit 1; }
[ -f "$E/results.csv" ] || echo "variant,step,seconds,psnr_mean,psnr_median" > "$E/results.csv"

for V in base prior; do
  [ -f "$E/$V/done" ] && { echo "$V already done"; continue; }
  say "$V: preparing"
  rm -rf "$E/$V"; mkdir -p "$E/$V/undistorted" "$E/$V/out"
  ln -s "$W/undistorted/images" "$E/$V/undistorted/images"
  cp -R "$W/undistorted/sparse" "$E/$V/undistorted/sparse"
  [ "$V" = prior ] && cp "$E/points3D_prior.bin" "$E/$V/undistorted/sparse/points3D.bin"
  say "$V: training $STEPS steps (scores every $EVERY)"
  T0=$(date +%s); echo "$T0" > "$E/$V/t0"
  "$BRUSH" "$E/$V/undistorted" --total-steps $STEPS --max-resolution 1280 --max-splats 3000000 \
    --eval-split-every 8 --eval-every $EVERY --eval-save-to-disk --export-every $STEPS --export-path "$E/$V/out" || { echo "!!!! $V training failed"; continue; }
  T1=$(date +%s); say "$V: finished in $(( (T1-T0)/60 )) min — scoring"
  for D in $(ls -d "$E/$V"/out/eval_* | sort -t_ -k2 -n); do
    S=${D##*_}; SEC=$(( $(stat -f %m "$D") - T0 ))
    R=$("$PY" "$ROOT/tools/splat/eval_psnr.py" "$E/$V" "$S")
    M=$(echo "$R" | sed -E 's/.*PSNR mean ([0-9.]+) dB, median ([0-9.]+).*/\1,\2/')
    echo "$V,$S,$SEC,$M" >> "$E/results.csv"; echo "  step $S  ${SEC}s  $R"
  done
  PLY=$(ls "$E/$V"/out/export_*.ply 2>/dev/null | tail -1)
  [ -n "$PLY" ] && echo "  splats: $(head -c 2000 "$PLY" | grep -a 'element vertex' | awk '{print $3}')"
  touch "$E/$V/done"
done
say "EXPERIMENT 1 DONE — results in .splat/park-exp1/results.csv"
cat "$E/results.csv"
read -n1 -t 600 -p "press a key to close"

#!/bin/bash
# Eutopia4D — Experiment 3: carve surveyed free space during training.
# Builds the modified Brush (.tools/brush-src, flag --freespace-grid), then trains, 7,000 steps each, same settings as 1 and 2:
#   carve run 1, carve run 2       photos-only start, splats above the LiDAR top surface + 0.5 m pruned at every refine
#   carvefull run 1, run 2         full LiDAR start + carving
#   base run 3                     photos-only start with the self-built binary (checks it matches the release binary)
# Then measures how much of every model (old and new) sits in surveyed free space.
export PATH="$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
PY="$ROOT/.tools/venv/bin/python"; SRC="$ROOT/.tools/brush-src"; BRUSH="$SRC/target/release/brush_app"
W="$ROOT/.splat/park-pavilion"; E1="$ROOT/.splat/park-exp1"; E2="$ROOT/.splat/park-exp2"; E="$ROOT/.splat/park-exp3"
GRID="$E1/freespace_grid.f32"; STEPS=7000; EVERY=500
mkdir -p "$E"; exec > >(tee -a "$E/exp3.log") 2>&1
caffeinate -dims -w $$ &
echo "==== building modified Brush — $(date +%H:%M:%S)"
(cd "$SRC" && git diff > "$E/brush-freespace.patch" && SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk MACOSX_DEPLOYMENT_TARGET=14.0 cargo build --release 2>&1 | grep -E "^(error|warning: unused)|Finished|-->" )
"$BRUSH" --help | grep -q freespace-grid || { echo "!!!! build failed or flag missing"; read -n1 -p "press a key to close"; exit 1; }
echo "   built with --freespace-grid"
[ -f "$E/results.csv" ] || echo "variant,run,step,seconds,psnr_mean,psnr_median" > "$E/results.csv"
for V in carve:1 carve:2 carvefull:1 carvefull:2 base:3; do
  K=${V%%:*}; R=${V##*:}; D="$E/$K$R"
  [ -f "$D/done" ] && { echo "$K run $R already done"; continue; }
  echo; echo "==== $K run $R: training $STEPS steps — $(date +%H:%M:%S)"
  rm -rf "$D"; mkdir -p "$D/undistorted" "$D/out"
  ln -s "$W/undistorted/images" "$D/undistorted/images"
  cp -R "$W/undistorted/sparse" "$D/undistorted/sparse"
  [ "$K" = carvefull ] && cp "$E1/points3D_prior.bin" "$D/undistorted/sparse/points3D.bin"
  EXTRA=""; [ "$K" != base ] && EXTRA="--freespace-grid $GRID --freespace-margin 0.5"
  T0=$(date +%s); echo "$T0" > "$D/t0"
  "$BRUSH" "$D/undistorted" --total-steps $STEPS --max-resolution 1280 --max-splats 3000000 $EXTRA \
    --eval-split-every 8 --eval-every $EVERY --eval-save-to-disk --export-every $STEPS --export-path "$D/out" 2> "$D/brush.err" \
    || { echo "!!!! $K $R training failed"; tail -5 "$D/brush.err"; continue; }
  grep "free space" "$D/brush.err" | awk 'NR==1 || /step (1000|3000|5000|7000)$/' | sed 's/^/  /'
  for X in $(ls -d "$D"/out/eval_* | sort -t_ -k2 -n); do
    S=${X##*_}; SEC=$(( $(stat -f %m "$X") - T0 ))
    O=$("$PY" "$ROOT/tools/splat/eval_psnr.py" "$D" "$S"); echo "  step $S  ${SEC}s  $O"
    M=$(echo "$O" | sed -E 's/.*PSNR mean ([0-9.]+) dB, median ([0-9.]+).*/\1,\2/')
    echo "$K,$R,$S,$SEC,$M" >> "$E/results.csv"
  done
  touch "$D/done"
done
echo; echo "==== splats in surveyed free space (0.5 m above the LiDAR top surface)"
"$PY" "$ROOT/tools/splat/freespace_stats.py" "$GRID" 0.5 \
  "$E1"/base/out/export_7000.ply "$E1"/prior/out/export_7000.ply "$E2"/base2/out/export_7000.ply "$E2"/full2/out/export_7000.ply \
  "$E2"/ground1/out/export_7000.ply "$E2"/ground2/out/export_7000.ply \
  "$E"/carve1/out/export_7000.ply "$E"/carve2/out/export_7000.ply "$E"/carvefull1/out/export_7000.ply "$E"/carvefull2/out/export_7000.ply \
  "$E"/base3/out/export_7000.ply 2>&1 | tee "$E/freespace.csv"
echo; echo "EXPERIMENT 3 DONE — $(date +%H:%M:%S)"
read -n1 -p "press a key to close"

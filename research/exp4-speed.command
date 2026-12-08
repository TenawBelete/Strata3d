#!/bin/bash
# Eutopia4D — Experiment 4: faster training without losing quality.
# Waits for any running training (v13) to finish, rebuilds the modified Brush (adds --coarse-to-fine), then trains the
# park from the photos only, 7,000 steps at 1,280 px, same settings as experiments 1-3, two runs each:
#   cap500k   at most 500,000 splats          (the uncapped runs end near 1.49 million)
#   cap1m     at most 1,000,000 splats
#   c2f       coarse-to-fine: quarter resolution for the first 25% of steps, half until 50%, then full
# Reference runs: photos only (park-exp1 base, park-exp2 base2, park-exp3 base3).
export PATH="$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
PY="$ROOT/.tools/venv/bin/python"; SRC="$ROOT/.tools/brush-src"; BRUSH="$SRC/target/release/brush_app"
W="$ROOT/.splat/park-pavilion"; E="$ROOT/.splat/park-exp4"; STEPS=7000; EVERY=500
mkdir -p "$E"; exec > >(tee -a "$E/exp4.log") 2>&1
caffeinate -dims -w $$ &
echo "==== waiting for other training to finish — $(date +%H:%M:%S)"
quiet=0; while [ $quiet -lt 6 ]; do
  if pgrep -f "brush_app|finish.py|splat-transform|deploy_preview.py" >/dev/null; then quiet=0; else quiet=$((quiet+1)); fi; sleep 10; done
echo "==== building modified Brush — $(date +%H:%M:%S)"
(cd "$SRC" && SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk MACOSX_DEPLOYMENT_TARGET=14.0 cargo build --release 2>&1 | grep -E "^error|^warning: unused|Finished|-->" | head -40)
"$BRUSH" --help | grep -q coarse-to-fine || { echo "!!!! build failed or flag missing"; read -n1 -p "press a key to close"; exit 1; }
(cd "$SRC" && git diff > "$ROOT/research/brush-eutopia.patch")
echo "   built with --coarse-to-fine and --freespace-grid"
[ -f "$E/results.csv" ] || echo "variant,run,step,seconds,psnr_mean,psnr_median" > "$E/results.csv"
for V in cap500k:1 cap1m:1 c2f:1 cap500k:2 cap1m:2 c2f:2; do
  K=${V%%:*}; R=${V##*:}; D="$E/$K$R"
  [ -f "$D/done" ] && { echo "$K run $R already done"; continue; }
  case $K in cap500k) X="--max-splats 500000";; cap1m) X="--max-splats 1000000";; c2f) X="--max-splats 3000000 --coarse-to-fine 0.5";; esac
  echo; echo "==== $K run $R ($X) — $(date +%H:%M:%S)"
  rm -rf "$D"; mkdir -p "$D/undistorted" "$D/out"
  ln -s "$W/undistorted/images" "$D/undistorted/images"
  cp -R "$W/undistorted/sparse" "$D/undistorted/sparse"
  T0=$(date +%s); echo "$T0" > "$D/t0"
  "$BRUSH" "$D/undistorted" --total-steps $STEPS --max-resolution 1280 $X \
    --eval-split-every 8 --eval-every $EVERY --eval-save-to-disk --export-every $STEPS --export-path "$D/out" 2> "$D/brush.err" \
    || { echo "!!!! $K $R training failed"; tail -5 "$D/brush.err"; continue; }
  echo "  trained in $(( $(date +%s) - T0 )) s"
  for X2 in $(ls -d "$D"/out/eval_* | sort -t_ -k2 -n); do
    S=${X2##*_}; SEC=$(( $(stat -f %m "$X2") - T0 ))
    O=$("$PY" "$ROOT/tools/splat/eval_psnr.py" "$D" "$S"); echo "  step $S  ${SEC}s  $O"
    M=$(echo "$O" | sed -E 's/.*PSNR mean ([0-9.]+) dB, median ([0-9.]+).*/\1,\2/')
    echo "$K,$R,$S,$SEC,$M" >> "$E/results.csv"
  done
  PLY=$(ls "$D"/out/export_*.ply 2>/dev/null | tail -1)
  [ -n "$PLY" ] && echo "  splats: $(head -c 2000 "$PLY" | grep -a 'element vertex' | awk '{print $3}')"
  touch "$D/done"
done
echo; echo "EXPERIMENT 4 DONE — $(date +%H:%M:%S)"
read -n1 -p "press a key to close"

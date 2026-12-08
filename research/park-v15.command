#!/bin/bash
# Eutopia4D — park pavilion v15, the production build for the website.
# v11's recipe (741 photos, same placement, 30,000 steps, up to 1,920 px) trained directly for the web budget:
# at most 1.2 million splats (the site's file limit) and coarse-to-fine resolution, both measured in experiment 4.
# Photos-only start, no carving (at full scale those cost sharpness). Scored once at the end against v11.
# Builds the web versions into captures/park-pavilion. Nothing is deployed. Log: .splat/park-v15/v15.log
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
T="$ROOT/.tools"; BRUSH="$T/brush-src/target/release/brush_app"; PY="$T/venv/bin/python"; ST="$T/node/node_modules/.bin/splat-transform"
NAME=park-pavilion; V11="$ROOT/.splat/$NAME"; W="$ROOT/.splat/park-v15"
STEPS=30000; RES=1920; MAXSPLATS=1200000
mkdir -p "$W"; exec > >(tee -a "$W/v15.log") 2>&1
caffeinate -dims -w $$ &
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
fail(){ echo; echo "!!!! $*"; read -n1 -p "press a key to close"; exit 1; }
"$BRUSH" --help | grep -q coarse-to-fine || fail "modified Brush missing: run research/exp4-speed.command or research/build-brush.command"

say "waiting for other training to finish"
quiet=0; while [ $quiet -lt 6 ]; do
  if pgrep -f "brush_app|finish.py|splat-transform|deploy_preview.py" >/dev/null; then quiet=0; else quiet=$((quiet+1)); fi; sleep 10; done

if [ ! -f "$W/brush.done" ]; then say "v15 1/3: training, $STEPS steps at up to $RES px, at most $MAXSPLATS splats, coarse-to-fine"
  rm -rf "$W/undistorted" "$W/out"; mkdir -p "$W/undistorted" "$W/out"
  ln -s "$V11/undistorted/images" "$W/undistorted/images"
  cp -R "$V11/undistorted/sparse" "$W/undistorted/sparse"
  date +%s > "$W/t0"
  "$BRUSH" "$W/undistorted" --total-steps $STEPS --max-resolution $RES --max-splats $MAXSPLATS --coarse-to-fine 0.5 \
    --eval-split-every 8 --eval-every $STEPS --eval-save-to-disk --export-every $STEPS --export-path "$W/out" 2> "$W/brush.err" \
    || { tail -20 "$W/brush.err"; fail "training failed"; }
  echo "   trained in $(( ($(date +%s) - $(cat "$W/t0")) / 60 )) min"
  touch "$W/brush.done"; fi

say "v15 2/3: scoring against v11 on the same held-out photos"
echo "   v11: $("$PY" tools/splat/eval_psnr.py "$V11" $STEPS)"
echo "   v15: $("$PY" tools/splat/eval_psnr.py "$W" $STEPS)"
echo "   splats: $(head -c 2000 "$W/out/export_$STEPS.ply" | grep -a 'element vertex' | awk '{print $3}')"

say "v15 3/3: cleaning and compressing into captures/$NAME (not deployed)"
"$PY" tools/splat/finish.py "$W" "$NAME" "$W/out/export_$STEPS.ply" "$ST" \
  "Web build: $STEPS steps at ${RES} px, at most 1.2M splats, coarse-to-fine, 741 photos" || fail "finishing failed"
touch "$W/finished"
say "DONE"
read -n1 -p "press a key to close"

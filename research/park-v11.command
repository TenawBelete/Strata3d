#!/bin/bash
# Eutopia4D — best-quality park pavilion (v11), double-click to run. Takes several hours; keep the Mac plugged in.
#  1. placement: the tested one (focal-length calibration + global mapper, 741 photos)
#  2. training:  30,000 steps at up to 1920 px (the preview was 7,000 steps at 1280 px)
#  3. finishing: scoring, cleaning, compressing -> captures/park-pavilion, newest version
# Re-running continues where it stopped. Log: .splat/park-pavilion/v11.log
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
T="$ROOT/.tools"; BRUSH="$T/brush/brush_app"; PY="$T/venv/bin/python"; ST="$T/node/node_modules/.bin/splat-transform"
NAME=park-pavilion; W="$ROOT/.splat/$NAME"; CAP="$ROOT/captures/$NAME"
STEPS=30000; RES=1920; MAXSPLATS=4000000
exec > >(tee -a "$W/v11.log") 2>&1
caffeinate -dims -w $$ &
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
fail(){ echo; echo "!!!! $*"; read -n1 -p "press a key to close"; exit 1; }
count(){ colmap model_analyzer --path "$1" 2>&1 | grep -i 'Registered images' | grep -o '[0-9]*$'; }
best(){ B=""; BN=0; for m in "$1"/*; do k=$(count "$m"); [ "${k:-0}" -gt "$BN" ] && BN=$k && B=$m; done; echo "$B $BN"; }

[ -f "$W/colmap.done" ] && [ -f "$W/db.db" ] || fail "run the park preview first (Eutopia-Capture-Preview.command)"
N=$(ls "$W/images" | wc -l | tr -d ' ')

# ---- 1. placement ----------------------------------------------------------------------------------
# Tested on Dec 4: the focal-length calibration + global mapper (cand A, sparse_A/0) placed 741 photos, all within
# 10 m of their GPS (median 2.6 m); the plain global mapper placed more but 30% of them tens of metres off.
pkill -f "colmap pose_prior_mapper" 2>/dev/null   # the placement test's leftover option B
if [ ! -f "$W/v11A.done" ]; then say "v11 1/3: using the tested placement (741 photos)"
  cd "$W"; [ -d sparse_A/0 ] || fail "run research/park-placement.command first"
  [ -d undistorted_incremental ] || mv undistorted undistorted_incremental
  [ -d txt_incremental ] || mv txt txt_incremental
  rm -rf undistorted txt; mkdir -p txt
  colmap image_undistorter --image_path images --input_path sparse_A/0 --output_path undistorted --output_type COLMAP || fail "undistort failed"
  colmap model_converter --input_path undistorted/sparse --output_path txt --output_type TXT || fail "convert failed"
  cd "$ROOT"; rm -f "$W/geo-v11.done"; touch "$W/v11A.done"; fi

if [ ! -f "$W/geo-v11.done" ]; then say "v11: placing it on the Earth from the photos' GPS"
  "$PY" tools/splat/geo.py "$W" "$CAP/geo.json" || fail "GPS placement failed"; touch "$W/geo-v11.done"; fi

# ---- 2. training -----------------------------------------------------------------------------------
if [ ! -f "$W/brush.v11.done" ]; then say "v11 2/3: training, $STEPS steps at up to $RES px (several hours, keep the Mac awake)"
  rm -rf "$W/out"; mkdir -p "$W/out"
  caffeinate -i "$BRUSH" "$W/undistorted" --total-steps $STEPS --max-resolution $RES --max-splats $MAXSPLATS \
    --eval-split-every 8 --eval-every $STEPS --eval-save-to-disk --export-every $STEPS --export-path "$W/out" || fail "training failed"
  touch "$W/brush.v11.done"; fi

# ---- 3. finishing ----------------------------------------------------------------------------------
say "v11 3/3: scoring, cleaning, compressing"
PLYF=$(ls "$W"/out/export_*.ply | sort -t_ -k2 -n | tail -1); [ -f "$PLYF" ] || fail "no trained model found"
P=$(grep -c "\.jpg" "$W/txt/images.txt" 2>/dev/null)
"$PY" tools/splat/finish.py "$W" "$NAME" "$PLYF" "$ST" "Best quality: $STEPS steps at ${RES} px, $P photos" || fail "finishing failed"
touch "$W/finished.v11"
say "DONE — open http://127.0.0.1:8015/strata8.html?gsplat=$NAME (start Eutopia-Server.command first)"
read -n1 -p "press a key to close"

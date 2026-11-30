#!/bin/bash
# Step 2 of the splat test: train Gaussian splats with Brush on the Mac's GPU, keeping every 8th frame out of training
# so the result can be checked against real frames it never saw. Run from the Strata3d folder:  bash tools/splat/train.sh caleido
NAME=${1:-caleido}
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
D="$ROOT/.splat/$NAME"; mkdir -p "$D/out"
"$ROOT/.tools/brush/brush_app" "$D/undistorted" --total-steps 30000 --max-splats 4000000 \
  --eval-split-every 8 --eval-every 5000 --eval-save-to-disk --export-every 10000 --export-path "$D/out" --with-viewer 2>&1 | tee "$D/train.log"

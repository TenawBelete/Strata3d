#!/bin/bash
# Eutopia4D — park pavilion: try two better ways of placing the 1,036 photos (placement only, no training).
#  A. estimate the lens focal length from the photo pairs, then COLMAP's global mapper
#  B. COLMAP's step-by-step mapper guided by each photo's GPS (pose_prior_mapper)
# Results go to .splat/park-pavilion/cand_A and cand_B; Claude compares them with the GPS before training v11.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; W="$ROOT/.splat/park-pavilion"; cd "$W" || exit 1
exec > >(tee -a "$W/placement.log") 2>&1
caffeinate -dims -w $$ &
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
count(){ colmap model_analyzer --path "$1" 2>&1 | grep -i 'Registered images' | grep -o '[0-9]*$'; }
export_best(){ B=""; BN=0; for m in "$1"/*; do k=$(count "$m"); [ "${k:-0}" -gt "$BN" ] && BN=$k && B=$m; done
  echo "$1: largest model $B with $BN photos"; [ -n "$B" ] && rm -rf "$2" && mkdir -p "$2" && colmap model_converter --input_path "$B" --output_path "$2" --output_type TXT; }

say "A: focal length from the photo pairs, then the global mapper"
rm -rf sparse_A db_A.db; mkdir -p sparse_A; cp db.db db_A.db
colmap view_graph_calibrator --database_path db_A.db && \
colmap global_mapper --database_path db_A.db --image_path images --output_path sparse_A
export_best sparse_A cand_A

say "B: step-by-step mapper guided by GPS"
colmap pose_prior_mapper -h 2>&1 | grep -iE "prior|robust" | head -20
rm -rf sparse_B; mkdir -p sparse_B
colmap pose_prior_mapper --database_path db_prior.db --image_path images --output_path sparse_B
export_best sparse_B cand_B

say "placement test finished"
touch "$W/placement-test.done"
read -n1 -t 600 -p "press a key to close"

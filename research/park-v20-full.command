#!/bin/bash
# Eutopia4D: v20 = the full-size park model (v11, 3.9M splats, 90 MB class) with v19's clean-up, for viewing on
# this Mac (no size limit, not for the website). No training: crop, polish, sky clean-up, neighbour colours,
# coverage split, then the coverage mask with the surveyed ground for the viewer's ground floor.
# Log: .splat/park-v20/v20.log
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
PY="$ROOT/.tools/venv/bin/python"; ST="$ROOT/.tools/node/node_modules/.bin/splat-transform"
W="$ROOT/.splat/park-v20"; CAP="$ROOT/captures/park-pavilion"; GEO="$CAP/geo.json"
FS="$ROOT/.splat/park-exp1/freespace_grid.f32"; GR="$ROOT/.splat/park-exp1/ground_grid.f32"
IMG="$ROOT/.splat/park-pavilion/undistorted/sparse/images.bin"; IN="$ROOT/.splat/park-pavilion/out/export_30000.ply"
mkdir -p "$W"; exec > >(tee -a "$W/v20.log") 2>&1
caffeinate -dims -w $$ &
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
set -e
say "1/6 crop";        "$PY" tools/splat/crop.py "$IN" "$GEO" "$W/crop.ply" 120 -10 60
say "2/6 polish";      "$PY" tools/splat/polish.py "$W/crop.ply" "$GEO" "$W/polish.ply"
say "3/6 sky";         "$PY" tools/splat/skyground.py "$W/polish.ply" "$GEO" "$FS" "$GR" "$IMG" "$W/sky.ply"
say "4/6 colours";     "$PY" tools/splat/recolour.py "$W/sky.ply" "$GEO" "$GR" "$W/rec.ply" 1.0
say "5/6 coverage";    "$PY" tools/splat/coverage_split.py "$W/rec.ply" "$GEO" "$GR" "$W/v20" 6 25
say "6/6 compress";    "$ST" -w "$W/v20.core.ply" "$CAP/park-pavilion.v20.core.spz"
                       "$ST" -w "$W/v20.outer.ply" "$CAP/park-pavilion.v20.outer.spz"
"$PY" tools/splat/add_ground.py "$GR" "$W/v20.mask.json" "$CAP/park-pavilion.v20.mask.json"
"$PY" - "$CAP" <<'PYEOF'
import json, os, sys
cap = sys.argv[1]; p = os.path.join(cap, 'versions.json'); v = json.load(open(p)); v = [e for e in v if e['v'] != 20]
mb = sum(os.path.getsize(os.path.join(cap, 'park-pavilion.v20.%s.spz' % k)) for k in ('core', 'outer')) / 1e6
v.append({"v": 20, "file": "park-pavilion.v20.core.spz", "outer": "park-pavilion.v20.outer.spz", "mask": "park-pavilion.v20.mask.json",
          "note": "Full size, this Mac only: v11 (3.9M splats) with v19's clean-up · %.0f MB" % mb})
json.dump(v, open(p, 'w'), indent=1); print('versions:', [e['v'] for e in v][-4:])
PYEOF
rm -f "$W/crop.ply" "$W/polish.ply" "$W/sky.ply"
say "DONE: open http://127.0.0.1:8015/strata8.html?gsplat=park-pavilion&sv=20"
read -n1 -t 600 -p "press a key to close"

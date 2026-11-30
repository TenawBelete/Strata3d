#!/bin/bash
# Step 1 of the splat test: camera positions (COLMAP) for the frames in .splat/<name>/images, and the Brush trainer.
# Run from the Strata3d folder:  bash tools/splat/prepare.sh caleido
# Everything is written under .splat/<name> (git-ignored). A log goes to .splat/<name>/prepare.log.
set -e
NAME=${1:-caleido}
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
D="$ROOT/.splat/$NAME"
LOG="$D/prepare.log"
exec > >(tee "$LOG") 2>&1 || true
echo "== $(date)  $D"
command -v brew >/dev/null || { echo "Homebrew is missing: install it from https://brew.sh and run this again"; exit 1; }
command -v colmap >/dev/null || brew install colmap
colmap -h | head -3
# Brush 0.3.0 (Apache-2.0), Apple-silicon build
B="$ROOT/.tools/brush"
if [ ! -x "$B/brush_app" ] && [ ! -x "$B/brush" ]; then
  mkdir -p "$B"; cd "$B"
  curl -L -o brush.tar.xz https://github.com/ArthurBrussee/brush/releases/download/v0.3.0/brush-app-aarch64-apple-darwin.tar.xz
  curl -L -o brush.sha https://github.com/ArthurBrussee/brush/releases/download/v0.3.0/brush-app-aarch64-apple-darwin.tar.xz.sha256
  echo "expected: $(cat brush.sha)"; echo "got:      $(shasum -a 256 brush.tar.xz)"
  tar xf brush.tar.xz --strip-components=1 || tar xf brush.tar.xz
  xattr -dr com.apple.quarantine "$B" 2>/dev/null || true
fi
ls -la "$B"
BR=$(ls "$B"/brush* 2>/dev/null | grep -v tar | grep -v sha | head -1)
echo "brush binary: $BR"; "$BR" --help > "$D/brush-help.txt" 2>&1 || true
cd "$D"
rm -rf db.db sparse undistorted; mkdir -p sparse  # starts clean each time
# The footage is a wide-angle (fisheye-like) walking camera, one lens for the whole take. COLMAP needs a starting focal
# length for fisheye lenses (it refines it): about 100 degrees across 1920 px gives f = 960/tan... ~1100 px (equidistant).
colmap feature_extractor --database_path db.db --image_path images \
  --ImageReader.camera_model OPENCV_FISHEYE --ImageReader.single_camera 1 \
  --ImageReader.camera_params "1100,1100,960,540,0,0,0,0"
colmap sequential_matcher --database_path db.db --SequentialMatching.overlap 12 || colmap sequential_matcher --database_path db.db
colmap mapper --database_path db.db --image_path images --output_path sparse
ls sparse
BEST=$(for m in sparse/*; do echo "$(colmap model_analyzer --path $m 2>&1 | grep -i 'Registered images' | grep -o '[0-9]*$') $m"; done | sort -rn | head -1 | cut -d' ' -f2)
[ -d "$BEST" ] || BEST=sparse/0
echo "largest model: $BEST"; colmap model_analyzer --path "$BEST"
colmap image_undistorter --image_path images --input_path "$BEST" --output_path undistorted --output_type COLMAP
echo "== done $(date)"

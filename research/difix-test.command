#!/bin/bash
# Eutopia4D — image test of generative clean-up (NVIDIA Difix, CVPR 2025) on renders of park v16.
# Licence: NVIDIA License, non-commercial (research or evaluation) use only; this is an evaluation.
# Sets up its own Python 3.12 environment in .tools/difix-venv (uv), clones the Difix3D code to .tools/Difix3D,
# downloads the model nvidia/difix from Hugging Face (a few GB, once), runs it on the Mac GPU (MPS) on every
# image in research/difix-test/in, and writes before|after pictures to research/difix-test/out.
# Log: research/difix-test/difix.log
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
T="$ROOT/.tools"; D="$ROOT/research/difix-test"; mkdir -p "$D/out"
exec > >(tee -a "$D/difix.log") 2>&1
caffeinate -dims -w $$ &
say(){ echo; echo "==== $* — $(date +%H:%M:%S)"; }
fail(){ echo; echo "!!!! $*"; read -n1 -p "press a key to close"; exit 1; }
say "1/4 Python 3.12 environment"
if ! command -v uv >/dev/null; then "$T/venv/bin/python" -m pip install -q uv || fail "could not install uv"; UV="$T/venv/bin/uv"; else UV=uv; fi
[ -x "$T/difix-venv/bin/python" ] || "$UV" venv --python 3.12 "$T/difix-venv" || fail "could not make the Python 3.12 environment"
"$UV" pip install --python "$T/difix-venv/bin/python" -q torch torchvision "diffusers==0.25.1" "transformers==4.38.0" \
  "huggingface-hub==0.25.1" "peft==0.9.0" accelerate einops pillow safetensors || fail "package install failed"
say "2/4 Difix code"
[ -d "$T/Difix3D/.git" ] || git clone --depth 1 https://github.com/nv-tlabs/Difix3D.git "$T/Difix3D" || fail "git clone failed"
say "3/4 model download + 4/4 clean-up on the Mac GPU"
"$T/difix-venv/bin/python" - "$T/Difix3D/src" "$D/in" "$D/out" <<'PYEOF' || fail "Difix run failed (see above)"
import glob, os, sys, time
sys.path.insert(0, sys.argv[1])
import torch
from PIL import Image
from pipeline_difix import DifixPipeline
dev = 'mps' if torch.backends.mps.is_available() else 'cpu'
print('device:', dev, '· torch', torch.__version__)
pipe = DifixPipeline.from_pretrained('nvidia/difix', trust_remote_code=True).to(dev)
pipe.set_progress_bar_config(disable=True)
for f in sorted(glob.glob(os.path.join(sys.argv[2], '*.jpg')) + sorted(glob.glob(os.path.join(sys.argv[2], '*.png')))):
    src = Image.open(f).convert('RGB').resize((1024, 576), Image.LANCZOS)
    t = time.time()
    out = pipe('remove degradation', image=src, num_inference_steps=1, timesteps=[199], guidance_scale=0.0).images[0]
    out = out.resize(src.size, Image.LANCZOS)
    both = Image.new('RGB', (2048, 576)); both.paste(src, (0, 0)); both.paste(out, (1024, 0))
    name = os.path.splitext(os.path.basename(f))[0]
    out.save(os.path.join(sys.argv[3], name + '.difix.png')); both.save(os.path.join(sys.argv[3], name + '.before-after.jpg'), quality=92)
    print('%s: %.1f s' % (name, time.time() - t))
PYEOF
say "DONE: pictures in research/difix-test/out"
read -n1 -t 600 -p "press a key to close"

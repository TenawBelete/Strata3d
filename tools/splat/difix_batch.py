#!/usr/bin/env python3
"""Eutopia4D: clean up rendered new views with NVIDIA Difix (reference-guided), for retraining.

Usage: python difix_batch.py DIFIX_SRC poses.json renders/ photos/ out_images/ out_masks/ previews/
- check_* renders are compared with their photos (PSNR): if the render does not line up with the photo,
  the camera conversion is wrong and the run stops before any clean-up.
- every zz_novel_* render (RGBA: alpha = splat coverage) is composited on mid grey, cleaned by
  nvidia/difix_ref with its reference photo, and saved as a JPEG; its mask (white where the splat covered
  the pixel, alpha > 0.5, eroded 2 px) tells the trainer to learn only there.
Licence: NVIDIA License, non-commercial (research or evaluation) use only."""
import gc
import glob
import json
import os
import sys
import time

import numpy as np
from PIL import Image, ImageFilter

src, posef, rdir, pdir, oimg, omask, oprev = sys.argv[1:8]
for d in (oimg, omask, oprev):
    os.makedirs(d, exist_ok=True)
P = json.load(open(posef)); W, H = P['width'], P['height']


def psnr(a, b):
    mse = ((a.astype(np.float64) - b.astype(np.float64)) ** 2).mean()
    return 10 * np.log10(255 ** 2 / mse)


# 1. check that renders line up with the photos
vals = []
for v in P['views']:
    if v['kind'] != 'check':
        continue
    ra = np.asarray(Image.open(os.path.join(rdir, v['name'] + '.png')).convert('RGBA')).astype(np.float32) / 255
    r = (np.clip(ra[..., :3] * ra[..., 3:] + 0.5 * (1 - ra[..., 3:]), 0, 1) * 255).astype(np.uint8)   # over mid grey
    p = np.asarray(Image.open(os.path.join(pdir, v['ref'])).convert('RGB').resize((W, H), Image.LANCZOS))
    shifted = psnr(r, np.roll(p, 40, axis=1))
    vals.append((psnr(r, p), shifted)); print(f'check {v["ref"]}: PSNR {vals[-1][0]:.2f} dB (same photo shifted 40 px: {shifted:.2f})')
if not vals or np.mean([a for a, _ in vals]) < 13 or np.mean([a - b for a, b in vals]) < 1.0:   # measured 2026-12-07: v16 15.0 dB, +1.5 over shifted
    sys.exit('renders do not line up with the photos: stopping before the clean-up')

# 2. clean-up
sys.path.insert(0, src)
import torch
from pipeline_difix import DifixPipeline

dev = 'mps' if torch.backends.mps.is_available() else 'cpu'
pipe = DifixPipeline.from_pretrained('nvidia/difix_ref', trust_remote_code=True).to(dev)
pipe.set_progress_bar_config(disable=True)
novel = [v for v in P['views'] if v['kind'] != 'check']
t0 = time.time()
for k, v in enumerate(novel):
    out = os.path.join(oimg, v['name'] + '.jpg')
    if os.path.exists(out):
        continue
    rgba = np.asarray(Image.open(os.path.join(rdir, v['name'] + '.png')).convert('RGBA')).astype(np.float32) / 255
    a = rgba[..., 3:4]
    comp = Image.fromarray((np.clip(rgba[..., :3] * a + 0.5 * (1 - a), 0, 1) * 255).astype(np.uint8))
    # Difix works at 640x432 (2.5x fewer pixels than the render, nearer its 512 px training size): about
    # 3 min a view at full size on this Mac; the result is scaled back to the render size for training
    PW, PH = 640, int(round(H * 640 / W / 8)) * 8
    ref = Image.open(os.path.join(pdir, v['ref'])).convert('RGB').resize((PW, PH), Image.LANCZOS)
    with torch.inference_mode():                     # no autograd graph kept between views
        fixed = pipe('remove degradation', image=comp.resize((PW, PH), Image.LANCZOS), ref_image=ref,
                     num_inference_steps=1, timesteps=[199], guidance_scale=0.0).images[0].resize((W, H), Image.LANCZOS)
    gc.collect()
    if dev == 'mps':
        torch.mps.empty_cache()                      # GPU memory piled up view after view (8 s -> 3 min)
    fixed.save(out, quality=95)
    mask = Image.fromarray(((a[..., 0] > 0.5) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(5))
    mask.save(os.path.join(omask, v['name'] + '.png'))
    if k % 15 == 0:
        both = Image.new('RGB', (2 * W, H)); both.paste(comp, (0, 0)); both.paste(fixed, (W, 0))
        both.save(os.path.join(oprev, v['name'] + '.jpg'), quality=88)
    el = time.time() - t0
    print(f'{k + 1}/{len(novel)} {v["name"]} ({v["kind"]}) · {el / 60:.1f} min so far', flush=True)
print('clean-up done')

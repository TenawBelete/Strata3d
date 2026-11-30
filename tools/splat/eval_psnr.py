#!/usr/bin/env python3
"""PSNR/SSIM-lite of Brush's held-out renders against the real photos it never trained on.
Usage: python3 tools/splat/eval_psnr.py .splat/<name> <step>"""
import sys, os, glob, numpy as np
from PIL import Image
D, step = sys.argv[1], sys.argv[2]
rows = []
for r in sorted(glob.glob(os.path.join(D, 'out', 'eval_' + step, '*.png'))):
    name = os.path.splitext(os.path.basename(r))[0]
    g = [p for p in glob.glob(os.path.join(D, 'undistorted', 'images', name + '.*'))]
    if not g: continue
    a = np.asarray(Image.open(r).convert('RGB'), np.float64)
    b = np.asarray(Image.open(g[0]).convert('RGB').resize((a.shape[1], a.shape[0]), Image.LANCZOS), np.float64)
    mse = ((a-b)**2).mean(); rows.append((name, 10*np.log10(255**2/mse)))
p = np.array([v for _, v in rows])
print('%d held-out photos at step %s: PSNR mean %.2f dB, median %.2f, min %.2f, max %.2f' % (len(p), step, p.mean(), np.median(p), p.min(), p.max()))

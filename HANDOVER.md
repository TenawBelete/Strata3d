# Eutopia4D handover (8 December 2026)

Everything another engineer or AI agent needs to pick up this project. Read this first.

## 1. What the project is

- Eutopia4D: a walkable 3D Earth in the browser (`strata8.html`, three.js + Google Photorealistic 3D Tiles via Cesium ion), with
  photo captures shown as Gaussian splats placed on the map (`geosplat.js`, Spark 2.4 renderer).
- Test capture: `captures/park-pavilion` (a park pavilion in Madrid, 741 phone photos on foot, GPS-tagged).
- Live private site: butenai.com/eutopia4d behind Cloudflare Access (Cloudflare Pages). It still shows **v12** of the park.

## 2. State right now

- Branch `main`, last commit `c1babf6`. **37 changed or new files are not committed** (site fixes, `research/`, `tools/splat/*`,
  `live/`, viewer changes). Nothing from 5 to 8 December is in git yet.
- `captures/park-pavilion/versions.json` lists v1 to v22 (v18 removed). The newest full build is **v22**.
- **Before any deploy, fix the default version.** `tools/deploy_preview.py` ships the newest full build, which is now v22.
  v22 contains views made with NVIDIA Difix, whose licence allows research or evaluation only, not a commercial site.
  For the website use **v17** (or v19): move v20 and v22 out of `versions.json`, or make v17/v19 the last full entry.

| Version | What it is | Where |
| --- | --- | --- |
| v12 | Light build of v11 (1.2M splats) | Live site |
| v15 | 30k steps, 1920 px, 1.2M cap, coarse-to-fine; held-out 18.50 dB | Local |
| v16 | v15 + sky/free-space clean-up (`skyground.py`) | Local |
| v17 | v16 split by photo coverage + coverage mask (viewer cuts the map only where photos cover) | Local, fits the website |
| v19 | v17 + sky-tinted splats recoloured from neighbours (`recolour.py`) | Local, fits the website |
| v20 | v11 full size (3.6M splats, 78 MB) with v19's clean-up | Local only, sharpest on foot |
| v22 | v11 recipe + 180 Difix-cleaned off-path views; held-out 18.63 dB vs v11 18.67; looks the same as v20 | Local only, licence-restricted |

## 3. How to run things (macOS)

- Local server: double-click `Eutopia-Server.command` → http://127.0.0.1:8015/strata8.html?gsplat=park-pavilion&sv=<version>
  (only `captures/`, `data/`, `vendor/`, `opengeoworld/` and the app files are served).
- Deploy to the private site: `Eutopia-Deploy-Preview.command` (builds web versions under Cloudflare's 25 MiB per-file limit,
  fingerprints files, ships `outer` and `mask` files too).
- Experiments and builds: one `.command` script per run in `research/` (see `research/README.md`); each writes a log to
  `.splat/<run>/`. They are launched by double-clicking in Finder.
- Trainer: Brush 0.3 built from source in `.tools/brush-src` with our patch `research/brush-eutopia.patch`
  (adds `--freespace-grid`, `--freespace-margin`, `--coarse-to-fine`). Build with `research/build-brush.command`;
  it needs `SDKROOT=MacOSX26.5.sdk` because the MacOSX27 SDK is too new for the linker.
- Python: `.tools/venv` (Python 3.15, numpy only). Difix: `.tools/difix-venv` (Python 3.12, torch, diffusers 0.25.1) + `.tools/Difix3D`.
- Data: `.splat/park-pavilion/undistorted` (COLMAP model + images); `.splat/park-exp1/` holds the PNOA-LiDAR prior
  (`points3D_prior.bin`), the free-space grid (`freespace_grid.f32`) and the ground grid (`ground_grid.f32`).
  LiDAR credit: "Obra derivada de LiDAR-PNOA-cob3 2022-2025 CC-BY 4.0 scne.es".

## 4. Measured results (keep; don't redo)

- Held-out PSNR on 93 photos (every 8th): v11 18.67 dB at 30k steps, 1920 px, 4M splats. Published methods reach about
  22 to 25 dB on similar outdoor vegetation scenes, so the pipeline itself is the bottleneck.
- Per-image colour correction adds only about 0.85 dB → exposure/white balance is **not** the main problem.
- LiDAR points as starting geometry: +0.15 dB (CI 0.09 to 0.22), better on 71/93 views, repeated twice. Ground-only LiDAR: no gain.
- Free-space carving: removes about 99% of splats in survey-empty space; free with photos-only start, costs 0.08 dB with LiDAR start,
  −0.21 dB at full scale (v13).
- Speed: a 1M splat cap beat 3M by 0.19 dB at 7k steps; coarse-to-fine is 14% faster at equal quality.
- 88% of splats lie within 6 m of a photo position; ground beyond 8 m drifts 0.4 m above the LiDAR ground.
- Generative clean-up (Difix, reference-guided) makes single images look far better, but training those views back into 3D
  (180 views + 741 photos, from scratch) gave no visible change (v22).

## 5. What did not work (avoid repeating)

- Cutting Google's map only on the coverage mask while walking (v18): Google's own pergola roof and trees cross the scene.
- Deleting dark-blue canopy splats: thins the trees.
- Switching off view-dependent colour to remove haze: no effect.
- Removing far, pale ground splats: they are within 6 m of the path, so almost nothing qualified.
- Training once more from scratch with extra synthetic views (v22).

## 6. Most promising next steps

1. **Diagnose the 18.7 dB ceiling first:** PSNR on training views (if also low → poses, blur or lens mix), blur score per photo,
   COLMAP reprojection error and track length, EXIF check for mixed iPhone lenses. Re-run SfM with COLMAP's incremental mapper
   as a cross-check of the global mapper.
2. A trainer with pose optimisation and appearance modelling (gsplat on an NVIDIA GPU, or Postshot on the Mac); both may cost money.
3. Difix3D-style progressive fine-tuning starting from v20 (not training from scratch).
4. Viewer: colour-match the capture to the PNOA orthophoto so paths don't look cold from above.

## 7. Working rules from the owner (Tenaw)

- Ask before committing, pushing or deploying. Commits: author Tenaw only, no AI co-author or AI lines.
- He pastes tokens and keys himself. No paid services and nothing illegal.
- Don't touch his browser tabs. Tell him before visiting government sites; be gentle with IGN/CNIG servers (rate limits).
- Short, plain answers. Say plainly when something doesn't meet the bar. Don't promise that the next run will fix it.

## 8. Gotchas

- The Mac sleeps if the lid closes, which pauses long runs: keep it plugged in and awake.
- Anything else using the GPU (Chrome tabs with the 3D viewer, other apps) slows training a lot.
- The viewer loads `*.mask.json` with no-cache; other JSON can be cached by the browser: reload hard after changes.
- `geosplat.js` backups of every earlier viewer change are in `_archive/backups/`.
- Project notes with all experiment details: `research/README.md` and the claude.ai project notes
  (`exp1-lidar-prior-results-2026-12-05.md`, `viewing-fixes-v16-v18-2026-12-06.md`).

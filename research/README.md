# Research: survey data as a prior for Gaussian splatting

Experiments on the park-pavilion capture (741 phone photos, Madrid), testing whether the national airborne
LiDAR survey (PNOA-LiDAR, third coverage, IGN, CC-BY 4.0) can make splat training faster, cleaner and more
accurate. Each script is double-clickable on the Mac and works from the repository root. Work files go to
`.splat/` and tools to `.tools/`, both ignored by git.

| Script | What it does |
| --- | --- |
| `park-placement.command` | Global structure-from-motion with focal calibration, then GPS placement of the park model |
| `park-v11.command` | Best-quality park model (30,000 steps, 1,920 px); the web builds v11 and v12 come from it |
| `exp1-lidar-prior.command` | Experiment 1: photos-only start vs photos + 293,413 aligned LiDAR points |
| `exp2-ground-prior.command` | Experiment 2: repeats of both, plus a thinned ground-only prior (one point per m²) |
| `build-brush.command` | Builds Brush 0.3.0 from source into `.tools/brush-src` (falls back to an older macOS SDK if needed) |
| `brush-freespace.patch` | Our first change to Brush: `--freespace-grid` prunes splats that sit in surveyed empty air |
| `brush-eutopia.patch` | All our Brush changes so far (free-space carving and `--coarse-to-fine`), written by experiment 4 |
| `exp3-freespace.command` | Experiment 3: free-space carving during training, plus a run of the self-built Brush as a check |
| `park-v13.command` | Full-quality park (v11 recipe) with the LiDAR start and free-space carving, compared with v11 |
| `exp4-speed.command` | Experiment 4: faster training (splat budget of 0.5 and 1 million; coarse-to-fine resolution) |

Shared tools: `tools/splat/eval_psnr.py` (held-out sharpness) and `tools/splat/freespace_stats.py`
(share of a model in surveyed free space).

## Results so far (7,000 steps, 1,280 px, 93 held-out photos, two runs per start)

| Start | Run 1 | Run 2 | Gain per photo vs photos only | Better on | Splats |
| --- | --- | --- | --- | --- | --- |
| Photos only | 18.22 dB | 18.13 dB | | | 1.49 M |
| Ground LiDAR, thinned | 18.16 dB | 18.21 dB | +0.01 dB (−0.05 to +0.06) | 52 of 93 | 1.56 M |
| Full LiDAR | 18.34 dB | 18.32 dB | +0.15 dB (0.09 to 0.22) | 71 of 93 | 2.05 M |

The photo model, placed from phone GPS alone, sat about 1 m from the survey (median point distance 0.46 m
after alignment). Intervals are bootstrap 95% intervals over held-out photos.

## Reproducing

1. Download the PNOA-LiDAR tile `PNOA_2024_MAD_441-4470_H30_NPC02.LAZ` from the IGN download centre.
2. Run `park-placement.command`, then the experiments in order. The aligned prior clouds and the free-space
   grid are built from the LiDAR tile and `captures/park-pavilion/geo.json`.
3. To apply the Brush change by hand: `git -C .tools/brush-src apply ../../research/brush-freespace.patch`.

Derived models carry the attribution: "Obra derivada de LiDAR-PNOA-cob3 2022-2025 CC-BY 4.0 scne.es".

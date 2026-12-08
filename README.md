# Strata3d

Strata explores real places in a browser. Earth provides the globe, flight and geospatial layers. The photographic Plaza Mayor courtyard opens without an account. A separate reconstruction pipeline converts a video take into textured geometry and camera poses for free exploration.

The original Strata source code and documentation are available under the [MIT License](LICENSE). Third-party software keeps its upstream terms. Scene assets and datasets in `data/` and `captures/` require their own permissions. See [public release readiness](docs/public-release.md) for notices and the remaining asset review.

## Project at a glance

| Component | Purpose |
| --- | --- |
| Earth | Explore geospatial layers and transition from globe flight to ground navigation. |
| Plaza Mayor | Walk through a photographic courtyard and evaluate façade, pavement, and lighting quality at eye level. |
| Capture pipeline | Convert video into a textured mesh and registered camera poses, then inspect the reconstruction from new viewpoints. |
| 3D photo captures | Turn 150–250 phone photos into a Gaussian splat placed on the map from their GPS, and walk into it. See the [capture guide](docs/capture-guide.md). |
| Eutopia Capture app | Android app that takes the photos hands-free with locked exposure and GPS, sends them to the Mac over Wi-Fi, and the capture appears on the map. See [phone app](docs/phone-app.md). |
| See myself | Your own 3D self on the map at your real height (key P): a friend photographs you standing still, `Eutopia-Me.command` does the rest. See [capture yourself](docs/capture-me.md). |

The browser application and capture builder are separate. Existing captures can be viewed in a modern WebGL browser. Producing new captures requires the RealityKit toolchain described below.

## Developer quickstart

With Python 3 available, serve the project over HTTP from the repository root:

```sh
python3 -m http.server --bind 127.0.0.1 8001
```

Open the server origin and select **Photographic courtyard** or **Explore captures**. Earth flight and live weather use external services. The photographed courtyard can be explored without an account.

### Keyboard and mouse controls

Click inside the 3D view before using the keyboard. If you just used a search field or a weather control, click the scene again.

| View | Move | Look | Other controls |
| --- | --- | --- | --- |
| Earth · Fly low | W/A/S/D; Q rises, E descends | Drag; Left/Right turn, Up/Down tilt | Hold Shift to move faster; Esc exits low flight |
| Earth · Run | W/A/S/D | Drag or use Left/Right to turn | Hold Shift to sprint; Space jumps; use **Take off** to return to flight |
| Photographic courtyard | W/A/S/D | Drag or use Left/Right to turn | Hold Shift to move faster in the square; Space jumps in courtyard Run mode |
| Explore captures | W/A/S/D; Q descends, E rises | Drag or use Left/Right to turn | **Return to camera start** restores the opening camera |
| 3D photo capture | G walks where the photos were taken, then W/A/S/D | Drag | H capture on/off, T map on/off, V overview, B next version |

## Reconstruct a new take

The capture builder requires macOS 14 or later on hardware that supports RealityKit Object Capture, Xcode Command Line Tools, Python 3.11+, and FFmpeg. Set `FFMPEG` to select a specific executable or `SDKROOT` to select a compatible SDK.

For browser upload, run `python3 tools/capture/serve.py` and open the printed address. Expand **Build from video**, choose a MOV, MP4, M4V or WebM file, enter the credit, and select **Upload and reconstruct**. The Mac processes one take at a time at two frames per second. Keep the job URL to resume viewing progress after refreshing. Select **Walk through this capture** when ready. Use **Next camera** and **Show source frame** to inspect the result. Uploaded footage is discarded after processing. Logs and job status are stored under `.capture-jobs/`, reconstructed packages under `captures/take-*/`. These local outputs are ignored by Git. The upload service binds to loopback. Public static deployments continue to serve reviewed captures. Earth alignment uses the separate landmark registration step below.

Start with one shopfront, arch or paving section. Film one continuous pass at native resolution. Walk sideways as well as forwards, return along a different path, and keep the same stonework in consecutive frames. Include both sides of columns, corners and recesses. Capture the façade and ground from several distances under consistent light. Moving crowds, edits, zoom changes and rotation from one fixed spot reduce usable coverage. Reserve a few separately captured viewpoints for checking the result.

```sh
python3 tools/capture/build.py "/path/to/your-take.mov" arcade-v1 \
  --fps 2 --detail medium --source "Creator, location, date, and footage rights"
```

Open `capture.html?scene=arcade-v1` on the same server. Drag to turn, use WASD to translate and Q/E to change height. Return to camera start restores the estimated opening camera. Coordinates and movement speed are relative to the reconstruction. To fit survey scale, align the capture to building and terrain landmarks, and verify it against independent checkpoints, follow [Place a video reconstruction on Earth](docs/mapped-captures.md). Collision surfaces require a separate review.

The builder extracts sequential full-resolution JPEGs, asks RealityKit for camera poses and a textured OBJ, validates the material and texture references, and writes the finished package to `captures/arcade-v1/`. It records each input SHA-256, sampling rate, frame count, detail level and toolchain versions in scene.json. A failed build leaves no selectable partial scene. Use a new scene identifier to compare revisions. The source clip is not copied. Reconstruction can vary with hardware and framework version.

Use preview detail to diagnose coverage and medium for browser review. Full increases texture and memory requirements. The builder checks for a colour texture and rejects runs with fewer than 75% of input camera poses registered. That threshold is a screening heuristic. Inspect the actual mesh from the opening camera, while strafing, facing the opposite direction, and near ground level. Compare these views against the held-out photographs. Record holes, floating objects, blurry sections and scale error before promoting a capture.

## Build and deploy

```sh
python3 tools/build_site.py _site
python3 -m http.server 8010 --bind 127.0.0.1 --directory _site
```

The output directory must be new. The builder stages the app pages, runtime modules, vendor libraries and site data. Reviewed reconstructions are opt-in through `captures/release.json`, a JSON array of scene identifiers. Include each selected scene's assets in the repository. Raw footage, developer tooling and local browser storage are outside the static artifact. Keep capture credits with each release and verify redistribution rights for its imagery and dependencies.

Use a private GitHub repository with `main` as the default branch. The workflow builds and runs the courtyard browser smoke test on pull requests and pushes to main. Deployment requires enabling **Settings → Pages → GitHub Actions** and manually running **Validate and deploy Strata** from main. Only the deployment job receives Pages write and OIDC permissions. Review site visibility and account eligibility before publishing. GitHub Pages may expose a site publicly even when its source repository is private.

For a visual smoke test, serve the site and set `CHROME_BIN` to your Chrome executable:

```sh
"$CHROME_BIN" --remote-debugging-port=9296 --user-data-dir="$(mktemp -d)" about:blank &
STRATA_URL=http://127.0.0.1:8001/ node tools/check-courtyard.mjs
```

Requires Node 22 or newer. Captures are written to output/courtyard-conditions/. The automated test covers opening, time, rain and turning. Review the images before a presentation.

The private test site at butenai.com/eutopia4d is built and uploaded by `Eutopia-Deploy-Preview.command`. It checks that Cloudflare Access guards the paths before it uploads anything, fingerprints the splat files, and keeps the map token in `.deploy/`, which git ignores.

### Comparing a new capture with the source

The builder saves the first, middle and last registered source frames and their corresponding camera poses. In **Explore captures**, use **Next camera** and **Show source frame** to compare the texture and geometry with the original take. These are training views; an independent held-out walk is a stronger quality test. The viewer uses an approximate field of view, so this comparison is qualitative.

For an arcade with depth and hidden sides, supply overlapping takes together. For example, add `--also arcade-left.mov --also arcade-return.mov` to the build command. Every take must show common static features. The builder hashes each file, records its frame range, switches reconstruction to unordered matching, and checks pose registration per take. Each take contributes reference images for the viewer.

## Research

The `research/` folder holds the experiments on using national airborne LiDAR as a prior for Gaussian splatting: placement of the park capture, its best-quality build, and controlled training comparisons with repeated runs. See [research/README.md](research/README.md) for the scripts, the results so far and how to reproduce them.

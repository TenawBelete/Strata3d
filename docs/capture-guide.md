# Phone photos to a walkable 3D capture

> Easiest: use the **Eutopia Capture** phone app — it takes the photos for you with locked exposure and
> sends them to the Mac. See [phone-app.md](phone-app.md). This guide is the manual route.

Take photos of a place with your phone, double-click one file, and about two hours later the place
stands on the map as a 3D capture (a Gaussian splat) that you can walk into.

## 1. Set up the phone (once)

- Location on, and **Save location** on in the camera app. The camera app also needs location
  permission (Settings → Apps → Camera → Permissions → Location → *Allow while using the app*, precise on).
- Normal **Photo** mode at **1x**. No night mode, no portrait mode, no wide angle, no 50 MP mode.
- Watermark / date stamp **off**. If you forget, the pipeline can cut it away (see `settings.txt` below).
- **HDR off**, and **lock the exposure** before you start (hold a finger on the screen until *AE/AF lock*).
  Changing brightness from photo to photo is the main cause of blur and streaks in the result.

Check one photo before a full capture: in Google Photos, swipe up on it. A **street-level map** means
the GPS is in the file. *Add a location*, or only a city name, means it is not.

## 2. Take the photos

Pick one side of a building, or something small you can walk all the way around. Outside, in daylight;
soft cloudy light is best.

```
   ███████████████████████████   the building

   ← ← ← ← ← ← ← ← ← ←           walk 2: 5 steps away, phone turned a little left
   → → → → → → → → → →           walk 3: 5 steps away, phone turned a little right

   → → → → → → → → → →           walk 1: 10 steps away, phone straight at it
```

- Walk **along** the building, not toward it. **Step, stop, click**: one photo per step.
- About every 5th photo, tilt down so the ground ahead fills most of the frame (keep the bottom of
  the wall in view). This is what makes the ground under your feet look right.
- Curve around corners with a few extra photos. 150–250 photos in total, about 15 minutes.
- Avoid the sun in the frame, big glass, moving cars and crowds; keep fingers off the lens.

## 3. Run the pipeline

1. Copy the photos to the Mac **without WhatsApp** (it removes the GPS): USB cable with OpenMTP, or
   Google Photos → Drive → download.
2. Put them in `captures-in/<place-name>/` (one folder per place, photos directly inside).
3. Double-click **`Eutopia-Capture-Preview.command`** first: a 30-minute preview to check the photos work.
   If it looks right, double-click **`Eutopia-Capture.command`** for full quality (about 2 hours).
   Keep the Mac awake and the Terminal window open.

It checks the photos (count, GPS, blur), finds where each photo was taken (COLMAP), places the result
on the Earth from the GPS, trains the 3D capture on the GPU (Brush, 30,000 steps ≈ 2 hours on an
M1 Pro), cleans and compresses it, registers it as a new version, and opens it on the map.
Double-clicking again continues where it stopped.

Optional files next to the photos:

| File | Example | What it does |
| --- | --- | --- |
| `settings.txt` | `crop_bottom=0.10` | cuts a burned-in watermark/date strip off the bottom of every photo |
| `skip.txt` | one file name per line | leaves those photos out (finger on the lens, a person in front) |

It stops with a plain message when: fewer than 30 usable photos, fewer than 80% with GPS, or fewer
than 60% of the photos could be placed (photos too far apart — take one every 1–2 steps).

## 4. Look at it

Open **Captures** in the top bar of `strata8.html`, or `strata8.html?gsplat=<place-name>`.
The card on the right shows the version, the number of points, how well it fits the GPS and the
map's ground, and the controls:

| Key | |
| --- | --- |
| G | walk at eye height where the photos were taken (again: the next spot) |
| W A S D, drag | move, look · Esc leaves the walk |
| H | capture on / off (compare with Google's 3D map) |
| C | cut Google's mesh inside the capture on / off |
| T | Google's map on / off |
| V | overview |
| B | next version (or pick one in the card) |

## What to expect

Near where you stood, walls, benches, paving and planting look photographic. Thin bare branches look
hazy, things you never walked near stay soft, and walking more than 5–10 m away from your path smears.
At the edge of the capture Google's own model takes over again.

## Files

| Where | What |
| --- | --- |
| `Eutopia-Capture.command` | the one-click pipeline |
| `Eutopia-Server.command` | starts or restarts the local server (`tools/capture/serve.py`) |
| `tools/splat/` | pipeline steps: `geo.py` (GPS placement), `fit_footprint.py` (placement from an OpenStreetMap outline when there is no GPS), `eval_psnr.py`, `crop.py`, `tune.py`, `finish.py` |
| `geosplat.js` | puts a capture on the map: placement, height match, map cut, walking, versions, the card |
| `strata8-menu.js` | the top-bar menus |
| `captures/index.json` | the list shown in **Captures** |
| `captures/<name>/` | `geo.json`, `versions.json`, `<name>.vN.spz` |
| `captures-in/` | photos waiting to be processed (not in git) |
| `.splat/<name>/` | the pipeline's work folder and `pipeline.log` (not in git) |
| `_archive/` | old backups and test pages (not in git, safe to delete) |

# Eutopia Capture — the phone app

Record a place by walking past it; the phone sends it to the Mac, and about half an hour (preview) or two
hours (full quality) later it stands on the Eutopia4D map.

## Install (once)

1. On the Mac, double-click **`Eutopia-Server.command`**. Its window shows the **Mac address** and the
   **pairing code** (also in `.splat/inbox.log`). If macOS asks whether Python may accept incoming
   connections, choose **Allow** — that is how the phone reaches the Mac.
2. Copy **`mobile/EutopiaCapture.apk`** to the phone (USB with OpenMTP, or Google Drive) and open it.
   Android asks to allow installing from that app once.
3. Open **Eutopia Capture**, allow camera and location, tap **☰**, type the Mac address and pairing code,
   **Connect**. Phone and Mac must be on the same Wi-Fi.

## Capture

- Type a place name in **☰ → Next capture**.
- Point at the place, wait a second, press the **green button**. Exposure and white balance lock now, so
  every photo has the same colours (the main cause of haze and streaks in earlier captures).
- Walk slowly sideways along the building. The app takes a photo each time you are steady — no tapping.
  The counter, GPS accuracy and hints show at the edges. When it says *point down at the ground*, do so
  for one photo.
- Press the **red button** to stop. 150–250 photos is right for one building side.

## Send

**☰ → Captures on this phone → Preview (30 min)** or **Full quality (≈2 h)**. The app uploads the
photos, starts the pipeline on the Mac and follows it: *Checking the photos → Finding where each photo was
taken → Placing it on the map → Training → Cleaning → On the map ✓*. Open **Captures** in the Eutopia4D
top bar on the Mac to see it.

## How it works

| Part | File |
| --- | --- |
| Phone app (Kotlin, CameraX) | `mobile/android/` — `Capturer.kt` (hands-free shutter, locks, GPS into each photo), `MacLink.kt` (upload), `MainActivity.kt` (screen) |
| Build it | `mobile/build-app.command` (Java 17 + Android SDK, installed by `mobile/setup-android-tools.command`) |
| Mac inbox | `tools/inbox/inbox_server.py`, port 8016, started by `Eutopia-Server.command`. Pairing code in `.inbox-code` (delete it to make a new one). Accepts only JPEG photos into `captures-in/`; one pipeline at a time. |
| Pipeline | `Eutopia-Capture.command` (run headless by the inbox with `NONINTERACTIVE=1 CAPTURE=<name> STEPS=…`) |
| Finishing look | `tools/splat/polish.py`: floaters removed, ground calmed, light colour polish |

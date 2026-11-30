#!/bin/bash
# Build the Eutopia Capture Android app (APK) into mobile/EutopiaCapture.apk.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
M="$(cd "$(dirname "$0")" && pwd)"; cd "$M/android" || exit 1
export JAVA_HOME="$(brew --prefix openjdk@17)/libexec/openjdk.jdk/Contents/Home"
exec > >(tee "$M/build-app.log") 2>&1
echo "== build start $(date +%H:%M:%S)"; rm -f "$M/build-app.done" "$M/build-app.failed"
[ -x ./gradlew ] || gradle wrapper --gradle-version 8.9 --distribution-type bin || { echo "!!!! wrapper failed"; touch "$M/build-app.failed"; exit 1; }
./gradlew --no-daemon assembleRelease || { echo "!!!! build failed"; touch "$M/build-app.failed"; exit 1; }
cp app/build/outputs/apk/release/app-release.apk "$M/EutopiaCapture.apk"
echo "== built $(date +%H:%M:%S): $M/EutopiaCapture.apk"; touch "$M/build-app.done"

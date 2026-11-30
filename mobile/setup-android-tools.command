#!/bin/bash
# One-time: Java 17, Gradle and the Android SDK for building the Eutopia Capture app (about 2–3 GB).
# The Android SDK license was accepted by the owner of this Mac for this install.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
LOG="$(cd "$(dirname "$0")" && pwd)/setup-android-tools.log"
exec > >(tee "$LOG") 2>&1
echo "== start $(date +%H:%M:%S)"
brew install openjdk@17 gradle || { echo "!!!! brew install failed"; exit 1; }
brew install --cask android-commandlinetools || { echo "!!!! android-commandlinetools failed"; exit 1; }
export JAVA_HOME="$(brew --prefix openjdk@17)/libexec/openjdk.jdk/Contents/Home"
SDK="$HOME/Library/Android/sdk"; mkdir -p "$SDK"
SM="$(brew --prefix)/share/android-commandlinetools/cmdline-tools/latest/bin/sdkmanager"
[ -x "$SM" ] || SM="$(command -v sdkmanager)"
yes | "$SM" --sdk_root="$SDK" --licenses >/dev/null
"$SM" --sdk_root="$SDK" "platform-tools" "platforms;android-34" "build-tools;34.0.0" || { echo "!!!! sdkmanager failed"; exit 1; }
echo "sdk.dir=$SDK" > "$(cd "$(dirname "$0")" && pwd)/android/local.properties"
echo "JAVA_HOME=$JAVA_HOME"; java -version 2>&1 | head -1; gradle --version | head -3
echo "== done $(date +%H:%M:%S)"; touch "$(cd "$(dirname "$0")" && pwd)/setup-android-tools.done"

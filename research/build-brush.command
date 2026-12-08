#!/bin/bash
# Eutopia4D — build Brush 0.3.0 from source (the same version as .tools/brush/brush_app), so we can change its training.
# Installs the Rust toolchain from rustup.rs if it is missing, clones github.com/ArthurBrussee/brush into .tools/brush-src.
# If the newest macOS SDK is too new for the installed linker ("tapi error: malformed file"), it retries with Xcode
# (if installed) and then with each older SDK found in the Command Line Tools.
export PATH="$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT" || exit 1
SRC="$ROOT/.tools/brush-src"; LOG="$ROOT/.tools/brush-build.log"
exec > >(tee -a "$LOG") 2>&1
pause(){ [ -n "$NONINTERACTIVE" ] || read -n1 -p "press a key to close"; }
echo; echo "==== Brush build — $(date +%H:%M:%S)"
if ! command -v cargo >/dev/null; then
  echo "== installing Rust (rustup.rs)"
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --profile minimal || { echo "!!!! Rust install failed"; pause; exit 1; }
  . "$HOME/.cargo/env"
fi
rustc --version
if [ ! -d "$SRC/.git" ]; then
  git clone https://github.com/ArthurBrussee/brush.git "$SRC" || { echo "!!!! clone failed"; pause; exit 1; }
fi
cd "$SRC" && git fetch --tags -q && git checkout -q v0.3.0 && echo "source: $(git describe --tags) $(git rev-parse --short HEAD)"
echo "== toolchain: $(xcode-select -p 2>&1) · default SDK $(xcrun --show-sdk-version 2>&1) · $(ld -v 2>&1 | head -1)"
echo "== SDKs in Command Line Tools: $(ls /Library/Developer/CommandLineTools/SDKs 2>/dev/null | tr '\n' ' ')"
caffeinate -dims -w $$ &
try(){ echo "== compiling with $1 — $(date +%H:%M:%S)"; cargo build --release; }
ok=0
try "default SDK" && ok=1
if [ $ok = 0 ] && [ -d /Applications/Xcode.app ]; then
  DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer try "Xcode.app" && ok=1
fi
if [ $ok = 0 ]; then
  for S in $(ls -d /Library/Developer/CommandLineTools/SDKs/MacOSX[0-9]*.sdk 2>/dev/null | sort -V -r); do
    [ "$(readlink -f "$S")" = "$(readlink -f "$(xcrun --show-sdk-path)")" ] && continue
    SDKROOT="$S" MACOSX_DEPLOYMENT_TARGET=14.0 try "$(basename "$S")" && { ok=1; break; }
  done
fi
if [ $ok = 0 ]; then
  echo "!!!! build failed. The linker in the Command Line Tools is older than the macOS SDK."
  echo "     Fix: System Settings → General → Software Update → install 'Command Line Tools for Xcode', then run this again."
  pause; exit 1
fi
BIN=$(find target/release -maxdepth 1 -type f -perm -u+x -name 'brush*' | head -1)
echo "built: $BIN"
"$BIN" --help | head -40
echo "BUILD DONE — $(date +%H:%M:%S)"; touch "$ROOT/.tools/brush-build.done"
pause

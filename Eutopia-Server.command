#!/bin/bash
# Eutopia4D — start (or restart) the local server and the phone app's inbox, and open the map.
# Double-click. If it is already running it is restarted (so new files are picked up) and no new tab opens.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")" && pwd)"; cd "$ROOT" || exit 1
PORT=${PORT:-8015}
if pgrep -f "tools/capture/serve.py" >/dev/null; then
  echo "Restarting the server (reload your open Eutopia4D tabs)…"
  pkill -f "tools/capture/serve.py"; sleep 1
else
  ( sleep 1.5; open "http://127.0.0.1:$PORT/strata8.html" ) &   # first start: open the map
fi
# the phone app's inbox (Wi-Fi uploads with a pairing code)
pkill -f "tools/inbox/inbox_server.py" 2>/dev/null; sleep 0.3
python3 tools/inbox/inbox_server.py > .splat/inbox.log 2>&1 &
sleep 0.8; sed -n 1,2p .splat/inbox.log
echo "Eutopia4D on http://127.0.0.1:$PORT/strata8.html  (close this window to stop it)"
exec python3 tools/capture/serve.py --port "$PORT"

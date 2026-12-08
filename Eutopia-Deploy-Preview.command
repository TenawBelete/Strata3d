#!/bin/bash
# Eutopia4D — private test site at https://butenai.com/eutopia4d (Cloudflare Workers static assets).
# Visitors sign in with their email and a one-time code (Cloudflare Access); their email is recorded in
# Zero Trust → Users. This script uploads nothing unless Access already guards the paths.
# It also runs the live room (live/worker.js): signed-in people see each other, chat, and talk.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")" && pwd)"; cd "$ROOT" || exit 1
ZONE=${ZONE:-butenai.com}; D="$ROOT/.deploy"; mkdir -p "$D"; chmod 700 "$D"
W(){ npx --yes wrangler@4 "$@"; }
pause(){ [ -n "$NONINTERACTIVE" ] || read -n1 -p "press a key to close"; }
command -v node >/dev/null || { echo "!!!! Node.js missing (brew install node)"; pause; exit 1; }
W whoami 2>/dev/null | grep -qi "email" || { echo "== Sign in to Cloudflare in the browser window that opens"; W login || { pause; exit 1; }; }

guarded(){ local ok=1; for u in "https://$ZONE/eutopia4d/" "https://www.$ZONE/eutopia4d/" "https://$ZONE/opengeoworld/" "https://www.$ZONE/opengeoworld/"; do
  c=$(curl -s -o /dev/null -w "%{http_code} %{redirect_url}" "$u")
  case "$c" in 302*cloudflareaccess*|401*|403*) echo "   protected: $u";; *) echo "   NOT protected: $u ($c)"; ok=0;; esac; done; return $((1-ok)); }
echo "== checking the email login guards the site"
guarded || { echo; echo "!!!! Set up Cloudflare Access first (Zero Trust → Access → Applications → Self-hosted):"
  echo "     destinations $ZONE/eutopia4d, www.$ZONE/eutopia4d, $ZONE/opengeoworld, www.$ZONE/opengeoworld"
  echo "     policy Allow · Include Everyone · login method One-time PIN. Nothing was uploaded."; pause; exit 1; }

JWT='^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$'
if ! grep -Eq "$JWT" "$D/ion-token" 2>/dev/null; then
  echo "Paste the Cesium ion token restricted to https://$ZONE and https://www.$ZONE (it is not shown), then Enter:"
  read -rs TOK
  TOK=$(printf '%s' "$TOK" | grep -Eo 'eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+' | head -1)   # ignore anything pasted around it
  [ -n "$TOK" ] || { echo "!!!! that was not a Cesium token (it starts with eyJ…); nothing was uploaded"; pause; exit 1; }
  umask 077; printf '%s' "$TOK" > "$D/ion-token"; unset TOK
fi
echo "== building"
rm -rf "$D/build" "$D/dist"
"$ROOT/.tools/venv/bin/python" -u tools/deploy_preview.py "$D/build" "$ROOT/.tools/node/node_modules/.bin/splat-transform" "$D/ion-token" || { echo "!!!! build failed"; pause; exit 1; }
mkdir -p "$D/dist" && mv "$D/build" "$D/dist/eutopia4d" && cp -R "$D/dist/eutopia4d/opengeoworld" "$D/dist/opengeoworld"   # World view uses /opengeoworld/ paths
mv "$D/dist/eutopia4d/_headers" "$D/dist/_headers"; rm -f "$D/dist/eutopia4d/robots.txt"
cp "$ROOT/live/worker.js" "$D/worker.js"                       # the live room (people, chat, voice set-up)
cat > "$D/wrangler.toml" <<TOML
name = "eutopia4d"
main = "worker.js"
compatibility_date = "2026-11-01"
workers_dev = false
preview_urls = false
routes = [
  { pattern = "$ZONE/eutopia4d*", zone_name = "$ZONE" },
  { pattern = "www.$ZONE/eutopia4d*", zone_name = "$ZONE" },
  { pattern = "$ZONE/opengeoworld*", zone_name = "$ZONE" },
  { pattern = "www.$ZONE/opengeoworld*", zone_name = "$ZONE" },
]
[assets]
directory = "./dist"
binding = "ASSETS"
run_worker_first = ["/eutopia4d/room*"]
html_handling = "auto-trailing-slash"
not_found_handling = "none"
[[durable_objects.bindings]]
name = "ROOM"
class_name = "Room"
[[migrations]]
tag = "v1"
new_sqlite_classes = ["Room"]
[vars]
TEAM = "https://${TEAM:-butenai}.cloudflareaccess.com"
TOML
echo "== uploading"
(cd "$D" && W deploy --config wrangler.toml) || { echo "!!!! upload failed"; pause; exit 1; }
echo "== checking again"; guarded && echo && echo "DONE: https://$ZONE/eutopia4d/  (testers: email → code → in; emails listed in Zero Trust → Users)"
pause

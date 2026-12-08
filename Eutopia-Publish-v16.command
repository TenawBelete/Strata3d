#!/bin/bash
# Publish park-pavilion v16: commit and push the work to GitHub (branch release/v16), then deploy the site with v16.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
ROOT="$(cd "$(dirname "$0")" && pwd)"; cd "$ROOT" || exit 1
pause(){ read -n1 -p "press a key to close"; }
echo "== GitHub"
git switch -c release/v16 2>/dev/null || git switch release/v16 || { echo "!!!! could not switch branch"; pause; exit 1; }
git add -A
git commit -q -m "Publish park-pavilion v16 on the web

Deploy can pin a version (EUTOPIA_PICK). Adds the LiDAR clean-up tools
(skyground, recolour, coverage_split, add_ground), the viewer's coverage
mask and ground floor, the research scripts and the handover notes." || echo "   nothing new to commit"
git push -u origin release/v16 || { echo "!!!! push failed"; pause; exit 1; }
if command -v gh >/dev/null; then
  gh pr view release/v16 >/dev/null 2>&1 || gh pr create --base main --head release/v16 --title "Publish park-pavilion v16 on the web" --body "Ships v16 to butenai.com/eutopia4d. Adds the clean-up tools, viewer changes, research scripts and HANDOVER.md." || true
  gh pr view release/v16 --json url -q .url 2>/dev/null
fi
echo; echo "== Web (v16)"
EUTOPIA_PICK="park-pavilion=16" NONINTERACTIVE=1 bash "$ROOT/Eutopia-Deploy-Preview.command"
echo; echo "== finished"; pause

#!/bin/bash
# First look at a runner image: does Safari draw a page, what do its settings look like, does the app build, does the
# extension load. Every part goes on when the one before it failed.
cd "$(dirname "$0")/.."
source run/lib.sh
step() { STEP="$OUT/$1"; mkdir -p "$STEP"; export STEP; say "== $1"; }

say "== prepare"; bash run/prepare.sh 2>&1 | tee "$OUT/prepare.txt"; push_out prepare
[ -f "$TOOLS/ready" ] || { say "not ready, stopping"; exit 1; }
"$AX" setmode 1440 900 | tee -a "$OUT/screen.txt"

step 01-draw
open -a Safari "$(hotel lower)"; sleep 12
"$AX" front Safari; shot 1-first-page; "$AX" windows > "$STEP/windows.txt"; tree Safari 1-tree
"$AX" bounds Safari "" 40 40 1240 800; sleep 1; shot 2-larger
push_out draw

step 02-settings
settings; shot 1-general; tree Safari 1-general
"$AX" press Safari AXButton "=Advanced"; sleep 1.5; tree Safari 2-advanced; shot 2-advanced
"$AX" press Safari AXCheckBox "web developers"; sleep 1.5
"$AX" press Safari AXButton "=Developer"; sleep 1.5; tree Safari 3-developer; shot 3-developer
"$AX" press Safari AXButton "=Extensions"; sleep 1.5; tree Safari 4-extensions-empty; shot 4-extensions-empty
push_out settings

step 03-app
for i in $(seq 1 90); do [ -f "$TOOLS/build.exit" ] && break; sleep 2; done
say "build exit: $(cat "$TOOLS/build.exit" 2>/dev/null)"; tail -5 "$OUT/build.txt"
BUILT="$TOOLS/dd/Build/Products/Release/Underbook.app"
if [ -d "$BUILT" ]; then
  cp -R "$BUILT" /Applications/
  { codesign -dv "$APP" 2>&1 | grep -E "Identifier|Signature|TeamIdentifier"; codesign -d --entitlements - "$APP/Contents/PlugIns/"*.appex 2>&1 | tail -20; } | tee "$STEP/signature.txt"
  open "$APP"; sleep 6
  "$AX" front Underbook; shot 1-first-start; shotwin 1-window Underbook; tree Underbook 1-window --web
  pluginkit -mAvvv -p com.apple.Safari.web-extension > "$STEP/pluginkit.txt" 2>&1
  "$AX" press Underbook AXButton "Quit and Open Safari"; sleep 6; shot 2-after-button; tree Safari 2-safari
  pgrep -x Underbook >/dev/null && say "app still open" || say "app has quit"
fi
push_out app

step 04-add
settings Developer; "$AX" press Safari AXButton "Add Temporary Extension"; sleep 2.5; shot 1-panel; tree Safari 1-panel
"$AX" key g cmd shift; sleep 1.5; "$AX" type "$APP"; sleep 1.5; shot 2-path; "$AX" key return; sleep 1.5; shot 3-chosen; "$AX" key return; sleep 5
shot 4-added; tree Safari 4-added; "$AX" windows > "$STEP/windows.txt"
push_out add

step 05-extension
settings Extensions; sleep 1; shot 1-list; tree Safari 1-list
"$AX" press Safari AXButton "Always Allow on Every Website"; sleep 2; shot 2-question; tree Safari 2-question
push_out extension

step 06-card
"$AX" key w cmd; sleep 1
open -a Safari "$(hotel lower)"; sleep 10; "$AX" front Safari; shot 1-lower; tree Safari 1-lower
cp "$OUT/requests.jsonl" "$STEP/requests.jsonl" 2>/dev/null
push_out card
say "done"

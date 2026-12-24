# when does the welcome page open again? count its tabs, then open the app once more, and look again
count() { "$AX" tree Safari > "$STEP/$1.txt" 2>&1; echo "$1: tabs named 'Underbook is installed': $(grep -c 'AXTabButton title="Underbook is installed"' "$STEP/$1.txt")"; }
count 1-before; pluginkit -m -v -i co.underbook.safari.Extension 2>&1 | head -3
"$AX" menu Safari Safari "Settings"; sleep 2; "$AX" press Safari AXButton "=Extensions"; sleep 2; shot 2-list; "$AX" tree Safari > "$STEP/2-list.txt" 2>&1; grep checkbox "$STEP/2-list.txt" | cut -c1-200
"$AX" key w cmd; sleep 1
open /Applications/Underbook.app; sleep 8; count 3-after-opening-the-app
osascript -e 'tell application id "co.underbook.safari" to quit' 2>&1 | head -1; sleep 4; count 4-after-quitting-the-app
grep -c '"ev":"ping"' "$STUB_LOG"; grep '"ev":"\(ping\|onb_shown\)"' "$STUB_LOG" | cut -c1-160

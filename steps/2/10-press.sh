# does a press on the card's button arrive, and what does the toolbar button do
open -a Safari "$(hotel lower)"; sleep 7
"$AX" find Safari "" "Open on Super.com" --web 2>&1 | head -5 | cut -c1-300
"$AX" tree Safari --web > "$STEP/0-before.txt" 2>&1; grep -n "Super.com" "$STEP/0-before.txt" | head -8 | cut -c1-300
"$AX" move 1406 490; sleep 1; shot 1-pointer-on-button
"$AX" click 1406 490; sleep 5; shot 2-after-press
"$AX" tree Safari > "$STEP/2-after.txt" 2>&1; grep -n "WEB_BROWSER_ADDRESS\|AXTabButton" "$STEP/2-after.txt" | cut -c1-330
tail -6 "$STUB_LOG" | cut -c1-600

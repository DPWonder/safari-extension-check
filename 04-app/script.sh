# first start of the app, its window, its button
open /Applications/Underbook.app; sleep 6
shot 1-first-start; shotwin 1-window Underbook; "$AX" tree Underbook --web > "$STEP/1-window.txt" 2>&1
grep -E "AXWindow|AXStaticText|AXButton title|AXScrollBar" "$STEP/1-window.txt" | cut -c1-420
"$AX" press Underbook AXButton "Quit and Open Safari"; sleep 7
shot 2-after-button; pgrep -x Underbook >/dev/null && echo "app still open" || echo "app has quit"
"$AX" tree Safari --web > "$STEP/2-after-button.txt" 2>&1; grep -E "checkbox|AXSheet|AXDialog|AXWindow|Always Allow" "$STEP/2-after-button.txt" | cut -c1-260 | head

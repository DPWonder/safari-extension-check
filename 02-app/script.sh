"$AX" press Safari AXButton/AXCloseButton "x" >/dev/null 2>&1; sleep 1; "$AX" press Safari AXButton/AXCloseButton "x" >/dev/null 2>&1; sleep 1
open -a Safari "$(hotel lower)"; sleep 5; "$AX" windows | grep Safari
# first start of the store version's app, its window, its button
open /Applications/Underbook.app; sleep 5
shot 1-first-start; shotwin 1-window Underbook; "$AX" tree Underbook --web > "$STEP/1-window.txt" 2>&1
grep -E "AXWindow|AXStaticText|AXButton|AXHeading|AXLink|AXScrollBar" "$STEP/1-window.txt" | cut -c1-420
"$AX" press Underbook AXButton "Quit and Open Safari"; sleep 6
shot 2-after-button; pgrep -x Underbook >/dev/null && echo "app still open" || echo "app has quit"
"$AX" tree Safari > "$STEP/2-after-button.txt" 2>&1; grep -E "checkbox|Underbook|AXSheet|AXDialog|AXWindow" "$STEP/2-after-button.txt" | cut -c1-260 | head

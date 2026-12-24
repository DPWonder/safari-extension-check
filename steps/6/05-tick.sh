# the box is ticked, nothing more: how long until the welcome page is there, and is it the front tab once the settings window is closed
"$AX" tickwatch Safari AXCheckBox "co.underbook.safari.Extension" "Underbook is installed"; "$AX" move 960 1075; sleep 1
shot 1-ticked; "$AX" tree Safari --web > "$STEP/1-ticked.txt" 2>&1; grep -E "AXSheet|AXDialog|checkbox|AXWindow" "$STEP/1-ticked.txt" | cut -c1-260
"$AX" front Safari; W=$("$AX" windows | grep Safari | awk -F'\t' '$4=="layer 0"' | head -1 | cut -f3); echo "front window before closing: $W"
[ "$W" = '"Extensions"' ] && "$AX" key w cmd; sleep 2; echo "after closing the settings window:"; "$AX" windows | grep Safari | cut -c1-150
shot 2-welcome-before-allowing; "$AX" tree Safari --web > "$STEP/2-welcome.txt" 2>&1; grep -E "AXHeading|AXTabButton" "$STEP/2-welcome.txt" | head -8 | cut -c1-200

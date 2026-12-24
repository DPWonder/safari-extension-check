# the box is ticked, nothing more: what Safari asks, what opens
"$AX" clickon Safari AXCheckBox "co.underbook.safari.Extension"; sleep 4
shot 1-ticked; "$AX" tree Safari --web > "$STEP/1-ticked.txt" 2>&1
grep -E "AXSheet|AXDialog|checkbox|AXWindow" "$STEP/1-ticked.txt" | cut -c1-260
"$AX" clickon Safari AXStaticText "Underbook: Hotel Price Checker"; sleep 2; "$AX" move 1200 300; sleep 1
shot 2-details; "$AX" tree Safari --web > "$STEP/2-details.txt" 2>&1
grep -A30 'Extension Permissions' "$STEP/2-details.txt" | grep -E "value=|title=" | cut -c1-300 | head -20
"$AX" windows | grep Safari

# the box is ticked: how long until the page after installing is there (here the stand-in's own page)
"$AX" tickwatch Safari AXCheckBox "co.underbook.safari.Extension" "Welcome" | cut -c1-200; "$AX" move 5 540; sleep 1; shot 1-ticked; "$AX" tree Safari > "$STEP/1-ticked.txt" 2>&1; grep -E "checkbox|AXSheet|Always Allow" "$STEP/1-ticked.txt" | cut -c1-240
"$AX" front Safari; W=$("$AX" windows | grep Safari | awk -F'\t' '$4=="layer 0"' | head -1 | cut -f3); echo "front window: $W"; [ "$W" = '"Extensions"' ] && "$AX" key w cmd; sleep 2; "$AX" windows | grep Safari | cut -c1-150
"$AX" press Safari AXRadioButton "Hotel Marigold Quay" | cut -c1-150; sleep 5; echo "questions to the price server so far: $(grep -c '"/compare"' "$STUB_LOG")"
"$AX" clickon Safari AXButton "Underbook: check this hotel" | cut -c1-260; sleep 3; shot 2-toolbar-press; "$AX" tree Safari --web > "$STEP/2-toolbar.txt" 2>&1; grep -E "AXPopover|Allow" "$STEP/2-toolbar.txt" | head -8 | cut -c1-240; "$AX" key escape

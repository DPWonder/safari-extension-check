# a hotel page with only the box ticked, and the toolbar button there
"$AX" press Safari AXRadioButton "Hotel Marigold Quay"; sleep 5; "$AX" move 960 1075; sleep 1; shot 1-hotel-box-only
echo "questions to the price server so far: $(grep -c '"/compare"' "$STUB_LOG")"
"$AX" clickon Safari AXButton "Underbook: check this hotel"; sleep 3; shot 2-toolbar-press
"$AX" tree Safari --web > "$STEP/2-toolbar.txt" 2>&1; grep -E "AXPopover|AXSheet|AXDialog|Allow" "$STEP/2-toolbar.txt" | head -12 | cut -c1-300
"$AX" key escape; sleep 1; "$AX" press Safari AXButton "=Cancel" 2>&1 | head -1; sleep 1; shot 3-after-leaving

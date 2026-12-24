# the card in a window as small as on a MacBook Air, its menu, and the toolbar button once allowed
"$AX" press Safari AXRadioButton "Hotel Marigold Quay"; sleep 1; "$AX" bounds Safari "Hotel Marigold Quay" 60 40 1180 700; sleep 2; "$AX" move 960 1075; sleep 1; shot 1-small-window
"$AX" tree Safari --web > "$STEP/1-small.txt" 2>&1; grep -E "AXButton|AXLink|AXPopUpButton" "$STEP/1-small.txt" | grep -v -E "AXTabButton|Reserve" | tail -14 | cut -c1-200
"$AX" bounds Safari "Hotel Marigold Quay" 298 25 1324 970; sleep 1
"$AX" clickon Safari AXButton "Underbook: check this hotel"; sleep 4; "$AX" move 960 1075; sleep 1; shot 2-toolbar-press-allowed; "$AX" tree Safari --web > "$STEP/2-toolbar.txt" 2>&1; grep answered "$STUB_LOG" | tail -3

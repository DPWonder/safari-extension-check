# the box is ticked, nothing more: how long until the welcome page is there, and is it the front tab once the settings window is closed
"$AX" tickwatch Safari AXCheckBox "co.underbook.safari.Extension" "Underbook is installed"; "$AX" move 960 1075; sleep 1
shot 1-ticked; "$AX" tree Safari --web > "$STEP/1-ticked.txt" 2>&1; grep -E "AXSheet|AXDialog|checkbox|AXWindow" "$STEP/1-ticked.txt" | cut -c1-260
"$AX" front Safari; "$AX" key w cmd; sleep 2; echo "after closing the settings window:"; "$AX" windows | grep Safari
shot 2-welcome-before-allowing; "$AX" tree Safari --web > "$STEP/2-welcome.txt" 2>&1; grep -E "AXHeading|AXTabButton" "$STEP/2-welcome.txt" | head -8 | cut -c1-200
"$AX" press Safari AXRadioButton "Hotel Marigold Quay"; sleep 5; shot 3-hotel-box-only
echo "questions to the price server so far: $(grep -c '"/compare"' "$STUB_LOG")"

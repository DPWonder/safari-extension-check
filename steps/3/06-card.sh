# the settings window away, then the card of the store version, its button, and the welcome page after allowing
"$AX" front Safari; "$AX" key w cmd; sleep 2; "$AX" held; "$AX" windows | grep Safari
"$AX" move 1000 975; sleep 1; shot 1-card
"$AX" press Safari AXRadioButton "Underbook is installed"; sleep 2; shot 2-welcome-after-allowing
"$AX" tree Safari --web > "$STEP/2-welcome.txt" 2>&1; grep -E "AXHeading|own-" "$STEP/2-welcome.txt" | head -8 | cut -c1-200
"$AX" press Safari AXRadioButton "Hotel Marigold Quay"; sleep 2
"$AX" clickon Safari AXLink "Open on Super.com"; sleep 5; shot 3-after-press
grep '"/go"' "$STUB_LOG" | cut -c1-260; "$AX" tree Safari > "$STEP/3-after.txt" 2>&1; grep AXTabButton "$STEP/3-after.txt" | cut -c1-140

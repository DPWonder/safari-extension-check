# the welcome page after allowing, first as it stands, then after coming back to it
"$AX" press Safari AXRadioButton "Underbook is installed"; sleep 1; shot 1-welcome-after-allowing; sleep 5; shot 2-welcome-some-seconds-later
"$AX" tree Safari --web > "$STEP/2-welcome.txt" 2>&1; grep -E "AXHeading|AXTabButton|AXTextField desc=\"smart" "$STEP/2-welcome.txt" | head -10 | cut -c1-260

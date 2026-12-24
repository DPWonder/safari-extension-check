# the extension's own settings page, opened from Safari's settings, and the toolbar button once allowed
"$AX" front Safari; "$AX" menu Safari Safari "Settings"; sleep 2; "$AX" press Safari AXButton "=Extensions"; sleep 1
"$AX" clickon Safari AXStaticText "Underbook: Hotel Price Checker"; sleep 1; "$AX" press Safari AXButton "=Settings"; sleep 4; shot 1-own-settings
"$AX" tree Safari --web > "$STEP/1-own-settings.txt" 2>&1; grep AXTabButton "$STEP/1-own-settings.txt" | cut -c1-150

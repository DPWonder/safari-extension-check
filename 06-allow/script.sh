# the second step, Safari's question, and the hotel tab that was already open
"$AX" menu Safari Safari "Settings"; sleep 2; "$AX" press Safari AXButton "=Extensions"; sleep 1
"$AX" clickon Safari AXStaticText "Underbook: Hotel Price Checker"; sleep 1; "$AX" move 960 1075; sleep 1; shot 1-details
"$AX" press Safari AXButton "=Always Allow on Every Website…"; sleep 2; shot 2-question; "$AX" tree Safari > "$STEP/2-question.txt" 2>&1; grep -A8 AXSheet "$STEP/2-question.txt" | cut -c1-300
"$AX" press Safari AXButton "=Always Allow on Every Website"; echo "allowed at $(date -u +%H:%M:%S)"; sleep 3; shot 3-allowed; "$AX" tree Safari > "$STEP/3-allowed.txt" 2>&1; grep -E "Allow|access|browsing history|Permissions" "$STEP/3-allowed.txt" | head -8 | cut -c1-300
"$AX" front Safari; "$AX" key w cmd; sleep 5; "$AX" move 960 1075; sleep 1; shot 4-card; "$AX" tree Safari --web > "$STEP/4-card.txt" 2>&1; grep -E "Super.com|Expedia.com" "$STEP/4-card.txt" | cut -c1-250 | head
grep answered "$STUB_LOG"

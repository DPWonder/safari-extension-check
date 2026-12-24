"$AX" tree Safari --web > "$STEP/0-web.txt" 2>&1
grep -n -A60 'Extension Permissions' "$STEP/0-web.txt" | cut -c1-600 | head -60
"$AX" clickon Safari AXButton "Always Allow on Every Website"; sleep 2
shot 1-question; "$AX" tree Safari --web > "$STEP/1-question.txt" 2>&1
grep -n -E "AXSheet|AXDialog|AXAlert|Always Allow|AXButton title=\"(Cancel|Allow|OK)" "$STEP/1-question.txt" | cut -c1-500

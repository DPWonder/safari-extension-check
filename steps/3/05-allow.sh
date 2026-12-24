# the second step: always allow, Safari's question, and then the tabs that were already open
"$AX" key escape; sleep 1
"$AX" menu Safari Safari "Settings"; sleep 2; "$AX" press Safari AXButton "=Extensions"; sleep 1
"$AX" press Safari AXButton "=Always Allow on Every Website…"; sleep 2; shot 1-question
"$AX" press Safari AXButton "=Always Allow on Every Website"; sleep 3; shot 2-allowed
"$AX" press Safari AXButton/AXCloseButton ""; sleep 4; "$AX" move 1000 975; sleep 1
"$AX" windows | grep Safari
shot 3-open-hotel-tab-after-allowing; "$AX" tree Safari --web > "$STEP/3-tab.txt" 2>&1; grep -E "Super.com|Expedia.com|lower on|AXTabButton" "$STEP/3-tab.txt" | cut -c1-250 | head -20
tail -9 "$STUB_LOG" | cut -c1-420

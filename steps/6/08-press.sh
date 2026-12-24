# the card's first button, then the other two cards
"$AX" press Safari AXRadioButton "Hotel Marigold Quay"; sleep 2; "$AX" clickon Safari AXLink "Open on Super.com"; sleep 5; shot 1-after-press
grep '"/go"' "$STUB_LOG" | cut -c1-260; "$AX" tree Safari > "$STEP/1-after.txt" 2>&1; grep AXTabButton "$STEP/1-after.txt" | cut -c1-150
open -a Safari "$(hotel match)"; sleep 9; "$AX" move 960 1075; sleep 1; shot 2-match; "$AX" tree Safari --web > "$STEP/2-match.txt" 2>&1
open -a Safari "$(hotel none)"; sleep 9; "$AX" move 960 1075; sleep 1; shot 3-none; "$AX" tree Safari --web > "$STEP/3-none.txt" 2>&1
grep answered "$STUB_LOG"

# the card's button, then the other two cards, as text
"$AX" clickon Safari AXLink "Open on Super.com" | cut -c1-160; sleep 4; grep '"/go"' "$STUB_LOG" | cut -c1-240; "$AX" windows | grep Safari | cut -c1-150
for k in match none; do open -a Safari "$(hotel $k)"; sleep 9; "$AX" tree Safari --web > "$STEP/$k.txt" 2>&1; echo "== $k"; sed -n '/value="Underbook"/,$p' "$STEP/$k.txt" | grep -E "AXStaticText|AXLink" | head -22 | cut -c1-220; done
grep answered "$STUB_LOG"

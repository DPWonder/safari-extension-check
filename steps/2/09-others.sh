# the other two answers: a matched room, and no lower price
"$AX" press Underbook AXButton/AXCloseButton "x" >/dev/null 2>&1; pkill_id=$(pgrep -x Underbook); [ -n "$pkill_id" ] && kill $pkill_id
open -a Safari "$(hotel match)"; sleep 7; shot 1-match; "$AX" tree Safari --web > "$STEP/1-match.txt" 2>&1
open -a Safari "$(hotel none)"; sleep 8; shot 2-none; "$AX" tree Safari --web > "$STEP/2-none.txt" 2>&1
"$AX" windows | grep Safari
tail -14 "$STUB_LOG" | cut -c1-330

# yes to Safari's question on this throwaway machine, then the hotel page in a normal window
"$AX" press Safari AXButton "=Always Allow on Every Website"; sleep 2
shot 1-allowed; "$AX" tree Safari --web > "$STEP/1-allowed.txt" 2>&1
grep -n -A30 'Extension Permissions' "$STEP/1-allowed.txt" | cut -c1-400 | head -32
"$AX" press Safari AXButton/AXCloseButton "x" >/dev/null 2>&1
"$AX" windows
open -a Safari "$(hotel lower)"; sleep 8
"$AX" front Safari
shot 2-hotel; "$AX" tree Safari --web > "$STEP/2-hotel.txt" 2>&1
tail -8 "$STUB_LOG"

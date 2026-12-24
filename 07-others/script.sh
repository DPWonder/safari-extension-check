# the store version's other two cards, each on a fresh page
open -a Safari "$(hotel match)"; sleep 8; "$AX" move 1000 975; sleep 1; shot 1-match; "$AX" tree Safari --web > "$STEP/1-match.txt" 2>&1
open -a Safari "$(hotel none)"; sleep 8; "$AX" move 1000 975; sleep 1; shot 2-none; "$AX" tree Safari --web > "$STEP/2-none.txt" 2>&1
open -a Safari "$(hotel lower)"; sleep 7; "$AX" move 1000 975; sleep 1; shot 3-lower-again; "$AX" tree Safari --web > "$STEP/3-lower.txt" 2>&1
grep answered "$STUB_LOG"

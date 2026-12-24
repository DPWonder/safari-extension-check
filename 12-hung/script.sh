# where does the hung Safari stand, and does a fresh one work?
P=$(pgrep -x Safari | head -1); echo "Safari $P"; ps -o pid,etime,state,command -p "$P" | cut -c1-200
[ -n "$P" ] && { sample "$P" 1 -mayDie > "$STEP/sample.txt" 2>&1; sed -n '/Thread_.*Main/,/Thread_/p' "$STEP/sample.txt" | cut -c1-200 | head -45; }
for p in $(pgrep -x safaridriver) $P; do kill -9 "$p"; done; sleep 2
open -a Safari "$(hotel lower)"; sleep 9; shot 1-fresh; "$AX" windows | grep -i safari | cut -c1-160
ls ~/Library/Logs/com.apple.WebDriver/ 2>/dev/null | tail -3; defaults read com.apple.Safari 2>/dev/null | grep -i -E "automation|develop" | head

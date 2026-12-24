# the icon service of this user's session does not start. Ask why, load it anew, and see whether Safari goes on
t() { "$@" > "$STEP/t.txt" 2>&1 & local p=$!; for i in $(seq 1 16); do kill -0 $p 2>/dev/null || break; sleep 0.5; done; kill -0 $p 2>/dev/null && { kill $p; echo "gave up on: $*" | cut -c1-120; }; head -${N:-6} "$STEP/t.txt" | cut -c1-200; }
S="gui/$(id -u)/com.apple.iconservices.iconservicesagent"; for p in $(pgrep -x launchctl); do kill "$p"; done; csrutil status
launchctl print "$S" 2>&1 | grep -E "^[[:space:]]*(state|pid|program|runs|last exit|last terminat|spawn|job state|active count|pended|exponential|immediate|path)" | cut -c1-160
log show --last 6m --style compact --predicate 'process == "launchd" AND eventMessage CONTAINS "iconservicesagent"' 2>/dev/null | tail -8 | cut -c1-240
PL=$(launchctl print "$S" 2>/dev/null | awk -F' = ' '/^[[:space:]]*path = /{print $2; exit}'); echo "file $PL"
t sudo launchctl bootout "$S"; sleep 1; t sudo launchctl bootstrap "gui/$(id -u)" "$PL"; sleep 3
launchctl print "$S" 2>&1 | grep -E "^[[:space:]]*(state|pid|runs|last exit)" | cut -c1-160; ps -axo pid,user,etime,command | grep iconservicesagent | grep -v grep | cut -c1-120
"$AX" windows | grep Safari | cut -c1-150; shot 1-now

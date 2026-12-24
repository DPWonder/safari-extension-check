# why does Safari's test driver not get its Safari on this system?
ps -axo pid,etime,command | grep -i -E "safari|webinspector" | grep -v -E "grep|WebKit" | cut -c1-190
osascript -e 'tell application "Safari" to quit' 2>&1 | head -1; sleep 3; echo "safari left: $(pgrep -x Safari | tr '\n' ' ')"
for p in $(pgrep -x safaridriver); do kill "$p"; done; for p in $(pgrep -x Safari); do kill "$p"; done; sleep 2
nohup safaridriver -p 4477 --diagnose </dev/null >"$OUT/driver2.txt" 2>&1 &
sleep 2; ( python3 "$ROOT/run/wd.py" start > "$STEP/start.txt" 2>&1 & ) ; sleep 14; shot 1-while-starting; "$AX" windows | cut -c1-160 | head -12
ps -axo pid,etime,command | grep -i -E "Safari|webinspector" | grep -v -E "grep|WebKit" | cut -c1-190
sleep 25; cat "$STEP/start.txt"; ls ~/Library/Logs/com.apple.WebDriver/ 2>/dev/null | tail -3; tail -c 2500 "$(ls -t ~/Library/Logs/com.apple.WebDriver/* 2>/dev/null | head -1)" 2>/dev/null | cut -c1-400
log show --last 1m --style compact --predicate '(process == "Safari" OR process == "safaridriver" OR process == "webinspectord") AND (eventMessage CONTAINS[c] "automation" OR eventMessage CONTAINS[c] "RWI" OR eventMessage CONTAINS[c] "webdriver")' 2>/dev/null | cut -c1-260 | tail -25

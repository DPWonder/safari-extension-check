# Safari started by hand in the mode its test driver uses: does it work here, and does it list our copy?
osascript -e 'with timeout of 10 seconds' -e 'tell application "Safari" to quit' -e 'end timeout' 2>&1 | head -1; sleep 3
open -a Safari --args --automation; sleep 6; ps -axo pid,etime,command | grep "MacOS/Safari" | grep -v grep | cut -c1-190
open -a Safari "$(hotel lower)"; sleep 5; "$AX" windows | grep -i safari | cut -c1-160
"$AX" menu Safari Safari "Settings"; sleep 3; "$AX" press Safari AXButton "=Extensions"; sleep 3; shot 1-extensions; "$AX" tree Safari > "$STEP/1-extensions.txt" 2>&1; grep -E "checkbox|AXSheet|AXWindow|AXStaticText" "$STEP/1-extensions.txt" | head -14 | cut -c1-220

# once more, with a Safari that has been started before
"$AX" press Safari AXButton/AXCloseButton "x" >/dev/null 2>&1
osascript -e 'tell application "Safari" to quit' 2>&1 | head -2; sleep 3
for i in 1 2; do python3 "$ROOT/run/wd.py" start && break; sleep 3; done
python3 "$ROOT/run/wd.py" size 1320 940; sleep 1
"$AX" menu Safari Safari "Settings"; sleep 2; "$AX" press Safari AXButton "Stop Session"; sleep 2
ps -axo pid,command | grep -i "Safari.app/Contents/MacOS" | grep -v grep
"$AX" windows | grep Safari
shot 1-after-stop

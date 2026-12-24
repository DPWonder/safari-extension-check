# does Safari still list the unsigned copy after a normal quit and a normal start
"$AX" press Safari AXButton/AXCloseButton "x" >/dev/null 2>&1
osascript -e 'tell application "Safari" to quit' 2>&1 | head -2; sleep 3
ps -axo pid,command | grep -i "Safari.app/Contents/MacOS" | grep -v grep || echo "Safari has quit"
open -a Safari "$(hotel lower)"; sleep 8
ps -axo pid,command | grep -i "Safari.app/Contents/MacOS" | grep -v grep
shot 1-reopened
"$AX" menu Safari Safari "Settings"; sleep 2; "$AX" press Safari AXButton "=Extensions"; sleep 2; shot 2-list
"$AX" tree Safari > "$STEP/2-list.txt" 2>&1; grep -n "checkbox\|Underbook\|WebExtension" "$STEP/2-list.txt" | head -12 | cut -c1-260

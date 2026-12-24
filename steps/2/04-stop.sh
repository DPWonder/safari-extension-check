ps -axo pid,command | grep -i "Safari.app/Contents/MacOS" | grep -v grep
"$AX" press Safari AXButton "Stop Session"; sleep 3
shot 1-stopped
ps -axo pid,command | grep -i "Safari.app/Contents/MacOS" | grep -v grep
"$AX" menu Safari Safari "Settings"; sleep 2
shot 2-settings
"$AX" press Safari AXButton "=Extensions"; sleep 2
shot 3-extensions
tree Safari 3-extensions

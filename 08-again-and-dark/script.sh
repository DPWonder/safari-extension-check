# the app opened a second time, now that the extension is on; then the same in the dark look of the Mac
open /Applications/Underbook.app; sleep 5; shotwin 1-window-extension-on Underbook; "$AX" tree Underbook --web | grep -E "AXStaticText|AXButton title" | cut -c1-260
osascript -e 'tell application id "co.underbook.safari" to quit' 2>&1 | head -1; sleep 1
osascript -e 'tell application "System Events" to tell appearance preferences to set dark mode to true' 2>&1 | head -2; sleep 3
open /Applications/Underbook.app; sleep 5; shotwin 2-window-dark Underbook
osascript -e 'tell application id "co.underbook.safari" to quit' 2>&1 | head -1; sleep 1
"$AX" front Safari; open -a Safari "$(hotel match)"; sleep 8; "$AX" move 1000 975; sleep 1; shot 3-card-dark
osascript -e 'tell application "System Events" to tell appearance preferences to set dark mode to false' 2>&1 | head -2

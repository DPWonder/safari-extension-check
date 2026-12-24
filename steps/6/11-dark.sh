# the Mac's dark look: the app's window and the card
osascript -e 'tell application "System Events" to tell appearance preferences to set dark mode to true' 2>&1 | head -2; sleep 3
open /Applications/Underbook.app; sleep 5; shotwin 1-window-dark Underbook; "$AX" press Underbook AXButton "Quit and Open Safari"; sleep 5; pgrep -x Underbook >/dev/null && echo "app still open" || echo "app has quit"
shot 2-settings-dark
osascript -e 'tell application "System Events" to tell appearance preferences to set dark mode to false' 2>&1 | head -2

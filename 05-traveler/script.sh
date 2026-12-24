# the traveler's way: the app in Applications, its window, its button, the box, the two access buttons
cat "$TOOLS/build.exit"; cp -R "$TOOLS/dd/Build/Products/Release/Underbook.app" /Applications/
"$AX" press Safari AXButton/AXCloseButton "x" >/dev/null 2>&1
open /Applications/Underbook.app; sleep 5
shot 1-app; tree Underbook 1-app --web
"$AX" press Underbook AXButton "Quit and Open Safari"; sleep 5
shot 2-after-button; pgrep -x Underbook >/dev/null && echo "app still open" || echo "app has quit"
"$AX" clickon Safari AXCheckBox "co.underbook.safari.Extension"; sleep 3
shot 3-ticked; tree Safari 3-ticked

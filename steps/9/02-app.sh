# a larger screen, the app in Applications, Safari in the mode that lists unsigned copies, a hotel page, then the app's first start
[ -f "$TOOLS/build.exit" ] || { echo "no build yet, nothing moved"; exit 0; }
"$AX" setmode 1920 1080; sleep 2
B="$TOOLS/dd/Build/Products/Release/Underbook.app"
codesign -dv "$B" 2>&1 | grep -E "Signature|TeamIdentifier|Identifier="; echo "version $(defaults read "$B/Contents/Info" CFBundleShortVersionString) ($(defaults read "$B/Contents/Info" CFBundleVersion)), macOS $(sw_vers -productVersion), Safari $(defaults read /Applications/Safari.app/Contents/Info CFBundleShortVersionString)"
pluginkit -r "$B/Contents/PlugIns/Underbook Extension.appex" 2>&1 | head -1
mv "$B" /Applications/ && ls -d /Applications/Underbook.app
open -a Safari --args --automation; sleep 7; open -a Safari "$(hotel lower)"; sleep 6; "$AX" windows | grep Safari | cut -c1-150
open /Applications/Underbook.app; sleep 7; "$AX" move 5 540; shot 1-first-start; shotwin 1-window Underbook; "$AX" tree Underbook --web > "$STEP/1-window.txt" 2>&1; grep -E "AXWindow|AXStaticText|AXButton title|AXScrollBar" "$STEP/1-window.txt" | cut -c1-300
"$AX" press Underbook AXButton "Quit and Open Safari"; sleep 7; pgrep -x Underbook >/dev/null && echo "app still open" || echo "app has quit"
shot 2-after-button; "$AX" tree Safari > "$STEP/2-after-button.txt" 2>&1; grep -E "^AXWindow|checkbox|AXSheet|Always Allow" "$STEP/2-after-button.txt" | cut -c1-240

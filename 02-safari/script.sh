# the app goes to Applications; then a Safari that lists unsigned copies. On macOS 26 its test driver finds no Safari, so it is started by hand in the same mode
[ -f "$TOOLS/build.exit" ] || { echo "no build yet, nothing moved"; exit 0; }
B="$TOOLS/dd/Build/Products/Release/Underbook.app"
codesign -dv "$B" 2>&1 | grep -E "Signature|TeamIdentifier|Identifier="; echo "version $(defaults read "$B/Contents/Info" CFBundleShortVersionString) ($(defaults read "$B/Contents/Info" CFBundleVersion)), $(sw_vers -productVersion)"
pluginkit -r "$B/Contents/PlugIns/Underbook Extension.appex" 2>&1 | head -1
mv "$B" /Applications/ && ls -d /Applications/Underbook.app
open -a Safari --args --automation; sleep 8; "$AX" windows | grep Safari | cut -c1-150
open -a Safari "$(hotel lower)"; sleep 6; shot 1-hotel-page; "$AX" windows | grep Safari | cut -c1-150

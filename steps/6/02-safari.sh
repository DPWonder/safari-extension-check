# the app goes to Applications; then a Safari that lists unsigned copies: on macOS 15 started once by its own test driver, on macOS 26, where that driver
# finds no Safari, started by hand in the same mode
for i in $(seq 1 45); do [ -f "$TOOLS/build.exit" ] && break; sleep 1; done
B="$TOOLS/dd/Build/Products/Release/Underbook.app"
codesign -dv "$B" 2>&1 | grep -E "Signature|TeamIdentifier|Identifier="; echo "version $(defaults read "$B/Contents/Info" CFBundleShortVersionString) ($(defaults read "$B/Contents/Info" CFBundleVersion)), $(sw_vers -productVersion)"
pluginkit -r "$B/Contents/PlugIns/Underbook Extension.appex" 2>&1 | head -1
mv "$B" /Applications/ && ls -d /Applications/Underbook.app
case "$(sw_vers -productVersion)" in
15*)
  open -a Safari; sleep 6; osascript -e 'tell application "Safari" to quit' 2>&1 | head -1; sleep 3
  nohup safaridriver -p 4477 </dev/null >"$OUT/driver.txt" 2>&1 &
  sleep 2; for i in 1 2; do python3 "$ROOT/run/wd.py" start && break; sleep 2; done ;;
*)
  open -a Safari --args --automation; sleep 8; "$AX" windows | grep Safari | cut -c1-150 ;;
esac

# a Safari that lists unsigned copies: started once by its own test driver, whose session is then stopped. No copy is loaded by the driver.
cat "$TOOLS/build.exit" 2>/dev/null || { for i in $(seq 1 90); do [ -f "$TOOLS/build.exit" ] && break; sleep 1; done; cat "$TOOLS/build.exit"; }
B="$TOOLS/dd/Build/Products/Release/Underbook.app"
codesign -dv "$B" 2>&1 | grep -E "Signature|TeamIdentifier|Identifier="; defaults read "$B/Contents/Info" CFBundleShortVersionString; defaults read "$B/Contents/Info" CFBundleVersion
pluginkit -r "$B/Contents/PlugIns/Underbook Extension.appex" 2>&1 | head -1
mv "$B" /Applications/ && ls -d /Applications/Underbook.app
nohup safaridriver -p 4477 </dev/null >"$OUT/driver.txt" 2>&1 &
sleep 2; python3 "$ROOT/run/wd.py" start; python3 "$ROOT/run/wd.py" size 1320 940; sleep 1
"$AX" menu Safari Safari "Settings"; sleep 2; "$AX" press Safari AXButton "Stop Session"; sleep 2
"$AX" press Safari AXButton/AXCloseButton "x" >/dev/null 2>&1
open -a Safari "$(hotel lower)"; sleep 5
"$AX" windows | grep Safari; "$AX" held
shot 1-hotel-page-without-underbook

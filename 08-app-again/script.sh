# 4. the app started a second time
count 0-before; echo "registered $(pluginkit -m -v -i co.underbook.safari.Extension 2>&1 | grep -oE '20[0-9-]+ [0-9:]+' | tr '\n' ' ')"
echo "$(date -u +%H:%M:%S) starting the app"; open /Applications/Underbook.app; sleep 12; count 1-app-open; shot 1-app-open; echo "registered $(pluginkit -m -v -i co.underbook.safari.Extension 2>&1 | grep -oE '20[0-9-]+ [0-9:]+' | tr '\n' ' ')"
osascript -e 'with timeout of 10 seconds' -e 'tell application id "co.underbook.safari" to quit' -e 'end timeout' 2>&1 | head -1; sleep 3; open -a Safari "$(hotel match)"; sleep 9; count 2-after-a-new-hotel-page
grep -E '"path":"/welcome"|"ev":"(ping|onb_shown)"' "$STUB_LOG" | cut -c1-150

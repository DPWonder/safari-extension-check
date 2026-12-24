# the app opened again with the extension on. Our real site is cut off first: it has been opened once in this run, and once is enough
IPS=$( (dig +short underbook.co A; dig +short underbook.co AAAA) | grep -E '^[0-9a-f.:]+$' | tr '\n' ' '); echo "addresses found: $(echo $IPS | wc -w | tr -d ' ')"
printf 'block return out quick proto { tcp udp } from any to { %s }\n' "$(echo $IPS | tr ' ' ',')" | sudo pfctl -e -f - 2>&1 | grep -v -i -E "altq|flushing|could result|present in|see /etc|^$"
curl -s -m 5 -o /dev/null -w 'our site answers with %{http_code}\n' https://underbook.co/robots.txt
n() { "$AX" tree Safari > "$STEP/$1.txt" 2>&1; echo "$1: welcome tabs $(grep -c 'AXTabButton title="Underbook is installed"' "$STEP/$1.txt"), all tabs $(grep -c 'AXTabButton' "$STEP/$1.txt"), pings $(grep -c '"ev":"ping"' "$STUB_LOG"), registered $(pluginkit -m -v -i co.underbook.safari.Extension 2>&1 | grep -oE '20[0-9-]+ [0-9:]+' | tr '\n' ' ')"; }
n 1-before; ls -d ~/Library/Containers/com.apple.Safari/Data/Library/WebKit/WebExtensions/* ~/Library/Containers/com.apple.Safari/Data/Library/Safari/WebExtensions/* 2>&1 | cut -c1-200 | head
open /Applications/Underbook.app; sleep 9; shotwin 2-window Underbook; "$AX" tree Underbook --web | grep -E "AXStaticText|AXButton title" | cut -c1-260
n 3-after-second-start; shot 4-screen
osascript -e 'with timeout of 10 seconds' -e 'tell application id "co.underbook.safari" to quit' -e 'end timeout' 2>&1 | head -1; sleep 3
open /Applications/Underbook.app; sleep 9; n 5-after-third-start; shot 6-screen
osascript -e 'with timeout of 10 seconds' -e 'tell application id "co.underbook.safari" to quit' -e 'end timeout' 2>&1 | head -1; sleep 2; n 7-end

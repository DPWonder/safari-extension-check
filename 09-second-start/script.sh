# the app opened again with the extension on: what its window says, and whether Safari starts the extension as new
n() { "$AX" tree Safari > "$STEP/$1.txt" 2>&1; echo "$1: welcome tabs $(grep -c 'AXTabButton title="Underbook is installed"' "$STEP/$1.txt"), pings $(grep -c '"ev":"ping"' "$STUB_LOG"), registered $(pluginkit -m -v -i co.underbook.safari.Extension 2>&1 | grep -oE '20[0-9-]+ [0-9:]+' | tr '\n' ' ')"; }
n 1-before; open /Applications/Underbook.app; sleep 9; shotwin 2-window Underbook; "$AX" tree Underbook --web | grep -E "AXStaticText|AXButton title" | cut -c1-260
n 3-after-second-start; shot 4-screen
osascript -e 'tell application id "co.underbook.safari" to quit' 2>&1 | head -1; sleep 3
open /Applications/Underbook.app; sleep 9; n 5-after-third-start; shot 6-screen
osascript -e 'tell application id "co.underbook.safari" to quit' 2>&1 | head -1; sleep 2; n 7-end

# 1. the app started once, the extension switched on and allowed on every website
count 0-start; open /Applications/Underbook.app; sleep 5; "$AX" press Underbook AXButton "Quit and Open Safari" | cut -c1-120; sleep 5; pgrep -x Underbook >/dev/null && echo "app still open" || echo "app has quit"
echo "$(date -u +%H:%M:%S) ticking"; "$AX" clickon Safari AXCheckBox "co.underbook.safari.Extension" | cut -c1-140; sleep 6; count 1-ticked
"$AX" clickon Safari AXStaticText "Underbook: Hotel Price Checker" | cut -c1-120; sleep 1; "$AX" press Safari AXButton "=Always Allow on Every Website…" | cut -c1-120; sleep 2
echo "$(date -u +%H:%M:%S) allowing"; "$AX" press Safari AXButton "=Always Allow on Every Website" | cut -c1-120; sleep 10; count 2-allowed; shot 2-allowed
"$AX" windows | grep Safari | cut -c1-120; memory 20

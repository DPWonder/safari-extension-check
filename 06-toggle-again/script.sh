# 2 once more, to see whether it repeats
"$AX" menu Safari Safari "Settings" | cut -c1-60; sleep 2; "$AX" press Safari AXButton "=Extensions" | cut -c1-80; sleep 1
count 0-before; echo "$(date -u +%H:%M:%S) unticking"; "$AX" clickon Safari AXCheckBox "co.underbook.safari.Extension" | cut -c1-140; sleep 5; count 1-off
echo "$(date -u +%H:%M:%S) ticking"; "$AX" clickon Safari AXCheckBox "co.underbook.safari.Extension" | cut -c1-140; sleep 12; count 2-on-again
"$AX" front Safari >/dev/null; "$AX" key w cmd; sleep 1; open -a Safari "$(hotel none)"; sleep 10; count 3-after-a-new-hotel-page
grep -E '"path":"/welcome"|"ev":"(ping|onb_shown)"' "$STUB_LOG" | cut -c1-150

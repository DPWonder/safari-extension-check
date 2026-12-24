# 2. the app is not touched. The box is unticked, 5 seconds, ticked again
pgrep -x Underbook >/dev/null && echo "app is open" || echo "app is not open"; "$AX" windows | grep Safari | head -2 | cut -c1-120
count 0-before; echo "$(date -u +%H:%M:%S) unticking"; "$AX" clickon Safari AXCheckBox "co.underbook.safari.Extension" | cut -c1-140; sleep 5; count 1-off; shot 1-off; memory 6
echo "$(date -u +%H:%M:%S) ticking"; "$AX" clickon Safari AXCheckBox "co.underbook.safari.Extension" | cut -c1-140; sleep 12; count 2-on-again; shot 2-on-again
"$AX" front Safari >/dev/null; "$AX" key w cmd; sleep 1; open -a Safari "$(hotel match)"; sleep 10; count 3-after-a-new-hotel-page; shot 3-hotel; memory 6

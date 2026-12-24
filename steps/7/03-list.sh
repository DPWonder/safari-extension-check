# does Safari list our copy?
pluginkit -m -v -i co.underbook.safari.Extension 2>&1 | cut -c1-200
"$AX" menu Safari Safari "Settings"; sleep 3; "$AX" press Safari AXButton "=Extensions"; sleep 3; shot 1-extensions; "$AX" tree Safari > "$STEP/1-extensions.txt" 2>&1; grep -E "AXWindow|checkbox|AXSheet|AXButton title|AXStaticText" "$STEP/1-extensions.txt" | head -30 | cut -c1-220

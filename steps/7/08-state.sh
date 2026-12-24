S="gui/$(id -u)/com.apple.iconservices.iconservicesagent"
launchctl print "$S" 2>&1 | grep -E "^[[:space:]]*(state|pid|runs|last exit|last terminat)" | head -5 | cut -c1-160; ps -axo pid,user,etime,command | grep -E "iconservicesagent|xpcproxy" | grep -v grep | cut -c1-120
log show --last 4m --style compact --predicate '(process == "launchd" OR process == "xpcproxy" OR process == "iconservicesagent" OR process == "kernel") AND eventMessage CONTAINS[c] "iconservices"' 2>/dev/null | tail -16 | cut -c1-260
"$AX" windows | grep Safari | cut -c1-150; "$AX" tree Safari > "$STEP/tree.txt" 2>&1; grep -E "^AXWindow|windows$" "$STEP/tree.txt" | cut -c1-150; shot 1-now

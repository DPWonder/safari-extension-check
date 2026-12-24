# Safari waits for this Mac's icon service, which does not answer on this image. Restart that service, then try the settings again
ps -axo pid,user,etime,command | grep -i iconservices | grep -v grep | cut -c1-150
launchctl kickstart -k "gui/$(id -u)/com.apple.iconservices.iconservicesagent" 2>&1 | head -2
sudo launchctl kickstart -k system/com.apple.iconservices.iconservicesd 2>&1 | head -2
sleep 4; ps -axo pid,user,etime,command | grep -i iconservices | grep -v grep | cut -c1-150
"$AX" windows | grep Safari | cut -c1-150; shot 1-after-restart; "$AX" tree Safari > "$STEP/1-tree.txt" 2>&1; grep -E "^AXWindow|AXButton title=\"(General|Extensions|Advanced)" "$STEP/1-tree.txt" | cut -c1-200

# only the box is ticked, as the app's window says: what the welcome page shows, and what a hotel page shows
"$AX" press Safari AXButton/AXCloseButton "x" >/dev/null 2>&1; sleep 1
"$AX" windows | grep Safari
shot 1-welcome; "$AX" tree Safari --web > "$STEP/1-welcome.txt" 2>&1
open -a Safari "$(hotel lower)"; sleep 8; "$AX" move 1000 960; sleep 1
shot 2-hotel-box-only; "$AX" tree Safari > "$STEP/2-hotel.txt" 2>&1; grep "WebExtension" "$STEP/2-hotel.txt" | head -2 | cut -c1-300
"$AX" clickon Safari AXButton "Underbook: check this hotel"; sleep 3
shot 3-toolbar-press; "$AX" tree Safari --web > "$STEP/3-toolbar.txt" 2>&1; grep -E "AXPopover|AXSheet|AXDialog|AXMenuItem title=\"(Always|Allow)|Allow" "$STEP/3-toolbar.txt" | head -12 | cut -c1-300
tail -4 "$STUB_LOG" | cut -c1-300

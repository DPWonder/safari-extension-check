[ -f "$RUNNER_TEMP/wd-session" ] || python3 "$ROOT/run/wd.py" start
"$AX" menu Safari Safari "Settings"; sleep 2; "$AX" press Safari AXButton "Stop Session"; sleep 2; shot 1-stopped
"$AX" front Safari; "$AX" key w cmd; sleep 1; "$AX" key w cmd; sleep 1; "$AX" windows | grep Safari
open -a Safari "$(hotel lower)"; sleep 6; shot 2-hotel-page; "$AX" windows | grep Safari

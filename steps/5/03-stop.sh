# the test driver's window goes behind the place where normal windows open; then its session is stopped, as a person would do it
case "$(sw_vers -productVersion)" in 15*)
  [ -f "$RUNNER_TEMP/wd-session" ] || python3 "$ROOT/run/wd.py" start
  curl -s -m 10 -X POST "http://127.0.0.1:4477/session/$(cat "$RUNNER_TEMP/wd-session")/window/rect" -H 'Content-Type: application/json' -d '{"x":520,"y":140,"width":760,"height":520}'; echo
  "$AX" menu Safari Safari "Settings"; sleep 2; "$AX" press Safari AXButton "Stop Session"; sleep 2; shot 1-stopped; "$AX" windows | grep Safari | cut -c1-150
  "$AX" front Safari; "$AX" key w cmd; sleep 1 ;;
esac
open -a Safari "$(hotel lower)"; sleep 6; shot 2-hotel-page; "$AX" windows | grep Safari | cut -c1-150; "$AX" tree Safari | head -12 | cut -c1-200

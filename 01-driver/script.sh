# Safari's own test driver: start it, load the extension folder, open the hotel page
R="$ROOT/versions/$SET/ios-safari/Underbook/Shared (Extension)/Resources"
nohup safaridriver -p 4477 --diagnose </dev/null >"$OUT/driver.txt" 2>&1 &
sleep 2
python3 "$ROOT/run/wd.py" start
python3 "$ROOT/run/wd.py" size 1320 940
python3 "$ROOT/run/wd.py" ext "$R"
sleep 3
shot 1-loaded
python3 "$ROOT/run/wd.py" tabs
python3 "$ROOT/run/wd.py" go "$(hotel lower)"
sleep 6
shot 2-hotel
python3 "$ROOT/run/wd.py" js 'const b=document.getElementById("underbook-banner"); return b ? b.innerText.slice(0,900) : "no card";'
tail -5 "$STUB_LOG"

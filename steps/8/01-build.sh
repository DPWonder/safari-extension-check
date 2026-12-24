# the app is built in the background; wait for it
for i in $(seq 1 110); do [ -f "$TOOLS/build.exit" ] && break; sleep 1; done; echo "build ended with $(cat "$TOOLS/build.exit" 2>/dev/null || echo 'nothing yet')"

#!/bin/bash
# Gets the test machine ready: keeps the extension away from any real server, starts the stand-in server, builds the
# screen helper, and starts the app's build in the background (signed "to run locally", no identity).
set -uo pipefail
source "$(dirname "$0")/lib.sh"
{
  sw_vers; echo "Safari $(defaults read /Applications/Safari.app/Contents/Info CFBundleShortVersionString)"; xcodebuild -version | head -2
  uname -m; sysctl -n hw.ncpu hw.memsize
} | tee "$OUT/machine.txt"

# names that must lead nowhere on this machine
NAMES="underbook-backend.underbook.workers.dev firestore.googleapis.com"
[ "${WELCOME:-0}" = "1" ] || NAMES="$NAMES underbook.co www.underbook.co"
for n in $NAMES; do printf '127.0.0.1 %s\n::1 %s\n' "$n" "$n" | sudo tee -a /etc/hosts >/dev/null; done
sudo dscacheutil -flushcache; P=$(pgrep -x mDNSResponder); [ -n "$P" ] && sudo kill -HUP $P; sleep 1
python3 - $NAMES <<'PY' | tee "$OUT/blocked.txt"
import socket, sys
for n in sys.argv[1:]:
    print(n, sorted({r[4][0] for r in socket.getaddrinfo(n, 443, proto=socket.IPPROTO_TCP)}))
PY
if grep -v -E "\['127\.0\.0\.1'(, '::1')?\]$|\['::1'\]$" "$OUT/blocked.txt"; then echo "a name still leads outside, stopping"; exit 1; fi

# Safari does not stop at that list: a name's own DNS record can carry its addresses, and Safari uses them. So the real addresses are shut off as well,
# asked for past the list above, and tried without sending anything
IPS=$(for n in $NAMES; do dig +short "$n" A @1.1.1.1; dig +short "$n" AAAA @1.1.1.1; dig +short "$n" A @8.8.8.8; dig +short "$n" AAAA @8.8.8.8; done | grep -E '^[0-9a-f.:]+$' | sort -u)
[ "$(echo "$IPS" | wc -l)" -ge 2 ] || { echo "no addresses to shut off, stopping"; exit 1; }
printf 'block return out quick proto { tcp udp } from any to { %s }\n' "$(echo $IPS | tr ' ' ',')" | sudo pfctl -e -f - 2>&1 | grep -E "enabled|rror"
for ip in $(echo "$IPS" | grep -v :); do if nc -z -G 4 "$ip" 443 2>/dev/null; then echo "$ip can still be reached, stopping"; exit 1; fi; done; echo "shut off: $(echo "$IPS" | wc -l | tr -d ' ') addresses" | tee -a "$OUT/blocked.txt"

nohup node "$ROOT/stub/server.mjs" </dev/null > "$OUT/stub.txt" 2>&1 &
sleep 1; curl -s -m 5 "$BASE/ready"; echo

V="$ROOT/versions/$SET"
R="$V/ios-safari/Underbook/Shared (Extension)/Resources"
VER=$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' "$R/manifest.json")
[ "${WELCOME:-0}" = "1" ] || sed -i '' "s#https://underbook.co/welcome#$BASE/welcome#" "$R/src/background.js"
grep -o "https\{0,1\}://[a-z0-9.:]*/welcome[^']*" "$R/src/background.js"
# the project's sandbox settings need Xcode 26 or newer; the older images keep one beside their default
MAJOR=$(xcodebuild -version | awk 'NR==1{print int($2)}')
if [ "$MAJOR" -lt 26 ]; then X=$(ls -d /Applications/Xcode_26*.app 2>/dev/null | sort -V | tail -1); [ -n "$X" ] && export DEVELOPER_DIR="$X/Contents/Developer"; fi
xcodebuild -version | head -1 | sed 's/^/app is built with /' | tee -a "$OUT/machine.txt"
( cd "$V/ios-safari/Underbook" && xcodebuild -project Underbook.xcodeproj -scheme "Underbook (macOS)" -configuration Release -destination "platform=macOS" \
    -derivedDataPath "$TOOLS/dd" MARKETING_VERSION="$VER" CODE_SIGN_IDENTITY=- CODE_SIGN_STYLE=Manual DEVELOPMENT_TEAM= PROVISIONING_PROFILE_SPECIFIER= ONLY_ACTIVE_ARCH=YES ARCHS="$(uname -m)" build > "$OUT/build.txt" 2>&1
  echo $? > "$TOOLS/build.exit" ) </dev/null >/dev/null 2>&1 &

xcrun swiftc -O "$ROOT/run/ax.swift" -o "$AX" 2>"$OUT/ax-build.txt"; ls -la "$AX"
say "helper may press buttons: $("$AX" trusted)"
"$AX" modes | tee "$OUT/screen.txt"
touch "$TOOLS/ready"

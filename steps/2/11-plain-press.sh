# is my own click a Command-click? read the held keys, then press again with no key held
cat > "$TOOLS/st.swift" <<'S'
import CoreGraphics
print("held keys, whole session:", CGEventSource.flagsState(.combinedSessionState).rawValue, "hardware:", CGEventSource.flagsState(.hidSystemState).rawValue, "command bit:", CGEventFlags.maskCommand.rawValue)
S
swift "$TOOLS/st.swift"
sed -e 's|CGEvent(mouseEventSource: nil, mouseType: t, mouseCursorPosition: p, mouseButton: b)?.post(tap: .cghidEventTap)|let e = CGEvent(mouseEventSource: nil, mouseType: t, mouseCursorPosition: p, mouseButton: b); e?.flags = []; if t == .leftMouseDown \|\| t == .leftMouseUp { e?.setIntegerValueField(.mouseEventClickState, value: 1) }; e?.post(tap: .cghidEventTap)|' "$ROOT/run/ax.swift" > "$TOOLS/ax2.swift"
grep -c "e?.flags = \[\]; if t" "$TOOLS/ax2.swift"
swiftc -O -o "$TOOLS/ax2" "$TOOLS/ax2.swift" && echo compiled
"$TOOLS/ax2" click 1406 480; sleep 5; shot 1-plain-press
"$AX" tree Safari > "$STEP/1-after.txt" 2>&1; grep "AXTabButton" "$STEP/1-after.txt" | head -5 | cut -c1-200
grep '"/go"' "$STUB_LOG" | cut -c1-200

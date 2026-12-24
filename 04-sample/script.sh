# Safari stops answering once its settings are asked for: where does it stand?
P=$(pgrep -x Safari | head -1); echo "$(date +%H:%M:%S) Safari $P"; sample "$P" 1 -mayDie > "$STEP/sample.txt" 2>&1; sed -n '/Call graph/,/Thread_.*[^m]$/p' "$STEP/sample.txt" | cut -c1-170 | sed -n '1,75p'
shot 1-now; "$AX" windows | grep Safari | cut -c1-150

#!/bin/bash
# One machine, many small steps: every few seconds this looks at the branch "steps" of this repository for scripts it has
# not run yet (steps/<run number>/NN-name.sh), runs them one by one, and sends what they print and draw to the run's branch.
cd "$(dirname "$0")/.."
source run/lib.sh
END=$(( $(date +%s) + ${LOOP_MINUTES:-17} * 60 ))
say "== prepare"; bash run/prepare.sh 2>&1 | tee "$OUT/prepare.txt"; push_out prepare
[ -f "$TOOLS/ready" ] || { say "not ready, stopping"; exit 1; }
while [ "$(date +%s)" -lt "$END" ]; do
  git fetch -q --depth=1 origin steps 2>/dev/null && rm -rf "$RUNNER_TEMP/steps" && mkdir -p "$RUNNER_TEMP/steps" && git archive FETCH_HEAD "steps/$GITHUB_RUN_NUMBER" 2>/dev/null | tar -x -C "$RUNNER_TEMP/steps" 2>/dev/null
  for f in "$RUNNER_TEMP/steps/steps/$GITHUB_RUN_NUMBER"/*.sh; do
    [ -f "$f" ] || continue
    n=$(basename "$f" .sh); [ -d "$OUT/$n" ] && continue
    [ "$n" = "99-end" ] && { say "asked to stop"; push_out end; exit 0; }
    STEP="$OUT/$n"; mkdir -p "$STEP"; export STEP OUT TOOLS ROOT SET
    say "== $n"
    ( source run/lib.sh; source "$f" ) > "$STEP/log.txt" 2>&1 & pid=$!
    for i in $(seq 1 240); do kill -0 $pid 2>/dev/null || break; sleep 0.5; done
    if kill -0 $pid 2>/dev/null; then kill $pid; echo "stopped after 2 minutes" >> "$STEP/log.txt"; fi
    echo done > "$STEP/done"; cp "$f" "$STEP/script.sh"
    push_out "$n"
  done
  sleep 3
done
say "time is up"

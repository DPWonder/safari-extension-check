# Shared by every step on the test machine. OUT is the folder whose content goes to this run's own branch.
ROOT="${ROOT:-$GITHUB_WORKSPACE}"
OUT="${OUT:-$RUNNER_TEMP/out}"
TOOLS="${TOOLS:-$RUNNER_TEMP/tools}"
STEP="${STEP:-$OUT}"
AX="$TOOLS/ax"
SET="${SET:-main}"
APP="/Applications/Underbook.app"
BASE="http://127.0.0.1:47391"
STAY="checkin=2027-01-29&checkout=2027-01-31&group_adults=2&no_rooms=1"
export STUB_LOG="$OUT/requests.jsonl"
mkdir -p "$OUT" "$TOOLS" "$STEP"

say() { printf '%s  %s\n' "$(date +%H:%M:%S)" "$*"; }
# a picture of the whole screen; the first try can fail while a window opens
shot() { local i; for i in 1 2 3; do screencapture -x "$STEP/$1.png" 2>>"$STEP/shot.err" && return 0; sleep 1; done; say "no picture $1"; }
# a picture of one window: shotwin NAME APP [TITLE]
shotwin() { local id; id=$("$AX" winid "$2" "${3:-}") || { say "no window of $2 ${3:-}"; return 1; }; screencapture -x -o -l"$id" "$STEP/$1.png" || say "no picture $1"; }
tree() { "$AX" tree "$1" ${3:-} > "$STEP/$2.txt" 2>&1; say "tree $2: $(wc -l < "$STEP/$2.txt" | tr -d ' ') lines"; }
hotel() { echo "$BASE/hotel/$1?$STAY"; }
settings() { "$AX" front Safari; "$AX" key comma cmd; sleep 2; [ -n "${1:-}" ] && { "$AX" press Safari AXButton "=$1"; sleep 1.5; }; return 0; }

# this run's results go to a branch of their own: push_out MESSAGE
push_out() {
  ( cd "$ROOT" || exit 1
    export GIT_INDEX_FILE="$RUNNER_TEMP/out.index" GIT_AUTHOR_NAME="github-actions[bot]" GIT_AUTHOR_EMAIL="41898282+github-actions[bot]@users.noreply.github.com"
    export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME" GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"
    git --work-tree="$OUT" add -A . 2>/dev/null
    t=$(git write-tree) && c=$(git commit-tree "$t" -m "${1:-results}") && git push -q -f origin "$c:refs/heads/$OUT_BRANCH" )
}

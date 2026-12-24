#!/bin/bash
# The extension's files and the app's pages are already in this repository; the project's two script steps only copy.
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
case "${1:-}" in
  --stage-only) test -s "$HERE/ios-safari/Underbook/Shared (Extension)/Resources/manifest.json" ;;
  --app-pages) [ -d "$HERE/app-pages" ] && cp -R "$HERE/app-pages/." "$TARGET_BUILD_DIR/$UNLOCALIZED_RESOURCES_FOLDER_PATH/" ;;
esac

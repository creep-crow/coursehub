#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export PYTHONUTF8=1
if command -v python3 >/dev/null 2>&1; then
  exec python3 tools/harness_server.py "$@"
elif command -v python >/dev/null 2>&1; then
  exec python tools/harness_server.py "$@"
else
  echo "Python 3.10 or newer is required." >&2
  exit 1
fi

#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/../app"

if [[ ! -f dist/client/index.html ]]; then
  echo "Build the website with bash .devcontainer/build-preview.sh from the repository root." >&2
  exit 1
fi

if curl --silent --fail http://127.0.0.1:4173/ >/dev/null; then
  exit 0
fi

nohup python3 -m http.server 4173 --bind 0.0.0.0 --directory dist/client \
  </dev/null >/tmp/mdb-private-preview.log 2>&1 &

for attempt in {1..20}; do
  if curl --silent --fail http://127.0.0.1:4173/ >/dev/null; then
    echo "Open the private forwarded port 4173 to view the website."
    exit 0
  fi
  sleep 1
done

cat /tmp/mdb-private-preview.log >&2
exit 1

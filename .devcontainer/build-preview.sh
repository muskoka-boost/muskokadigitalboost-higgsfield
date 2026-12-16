#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/../app"
export PAGES_BASE=/
export PAGES_ORIGIN=http://localhost:4173
export VITE_GITHUB_PAGES=1

bun install --frozen-lockfile
bun run build
node scripts/render-pages.mjs

#!/usr/bin/env bash
# Update the public site on the server: pull code, install, build, restart.
#   bash deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."

echo "==> Pulling latest code ($(git rev-parse --abbrev-ref HEAD))"
git pull --ff-only

echo "==> Installing dependencies"
npm ci --no-audit --no-fund

echo "==> Building"
npm run build

echo "==> Restarting with PM2"
pm2 startOrReload ecosystem.config.cjs --update-env
pm2 save

echo "==> Done. Site is running:"
pm2 status kuberanow-blog

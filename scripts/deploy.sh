#!/usr/bin/env bash
# Публикува сайта: локален билд, push към GitHub и обновяване на NAS-а.
#   ./scripts/deploy.sh
set -euo pipefail

NAS_HOST="87.227.209.13"
NAS_PORT="2345"
NAS_USER="nuraltatov"
NAS_KEY="$HOME/.ssh/id_nas"
SITE_URL="https://modanet.bg"
REMOTE_UPDATE="sh /volume1/web/modanet.bg/site/scripts/update.sh"

cd "$(dirname "$0")/.."

echo "== Проверка на git"
branch="$(git rev-parse --abbrev-ref HEAD)"
if [[ "$branch" != "main" ]]; then
  echo "Грешка: текущият клон е '$branch', а трябва да е 'main'." >&2
  exit 1
fi
if [[ -n "$(git status --porcelain)" ]]; then
  echo "Грешка: има некомитнати промени:" >&2
  git status --short >&2
  exit 1
fi

echo "== Билд"
npm run build

echo "== Push към GitHub"
git push origin main

echo "== Обновяване на NAS-а ($NAS_USER@$NAS_HOST:$NAS_PORT)"
ssh -p "$NAS_PORT" -i "$NAS_KEY" -o IdentitiesOnly=yes \
  "$NAS_USER@$NAS_HOST" "bash -ic '$REMOTE_UPDATE'"

echo "== Проверка на $SITE_URL"
code="$(curl -s -o /dev/null -w '%{http_code}' "$SITE_URL" || true)"
echo "HTTP код: ${code:-няма отговор}"

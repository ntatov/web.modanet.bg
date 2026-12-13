#!/bin/sh
# Обновява сайта на NAS-а: код от GitHub, снимки, билд и рестарт на PM2.
# Пуска се като потребителя, под когото върви PM2 (nuraltatov):
#   sh /volume1/web/modanet.bg/site/scripts/update.sh
# Цялото тяло е във функция, защото tar презаписва и този файл по време на работа.

main() {
  set -e
  cd "$(dirname "$0")/.."
  echo "== Код от GitHub"
  # стари файлове от предишни версии (напр. src/app/page.tsx) не бива да остават
  rm -rf src data messages content
  curl -fsSL -o /tmp/modanet.tar.gz \
    https://codeload.github.com/ntatov/web.modanet.bg/tar.gz/refs/heads/main
  tar -xzf /tmp/modanet.tar.gz -C . --strip-components=1
  echo "== Пакети"
  npm ci
  echo "== Билд"
  npm run build
  echo "== Рестарт"
  pm2 restart modanet
  echo "Готово."
}

main "$@"
exit $?

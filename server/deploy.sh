#!/bin/bash
# Автодеплой: cron на сервере раз в несколько минут смотрит ветку main и, если есть
# новый коммит, собирает сайт и выкладывает его. Ключи и пароли не нужны: репозиторий открытый.
# На сервере лежит копия этого файла: ~/site-deploy/deploy.sh. Журнал: ~/site-deploy/deploy.log
set -euo pipefail
BASE="$HOME/site-deploy"; REPO="$BASE/repo"
SITE="${SITE_DIR:-$HOME/www/agasiarakelyan.com}"
exec 9>"$BASE/lock"; flock -n 9 || exit 0
cd "$REPO"
git fetch -q origin main
NEW=$(git rev-parse origin/main)
[ "$NEW" = "$(cat "$BASE/deployed" 2>/dev/null || true)" ] && exit 0
# сломанный коммит не пробуем заново каждые пять минут
[ "$NEW" = "$(cat "$BASE/failed" 2>/dev/null || true)" ] && exit 0
fail() { echo "$NEW" > "$BASE/failed"; echo "$(date '+%F %T') ОШИБКА ${NEW:0:7}: $1, сайт не тронут"; exit 1; }
git reset -q --hard "$NEW"
rm -rf dist
node tools/build.mjs --server || fail "сборка не прошла"
for f in index.html index.php 404.html sitemap.xml blog/index.html lessons/index.html companies/index.html css/style.css js/main.js; do [ -s "dist/$f" ] || fail "нет файла $f"; done
php -l dist/index.php >/dev/null || fail "ошибка в index.php"
[ -d "$SITE" ] || fail "нет папки сайта"
# payme и wp-content (старые файлы и сертификаты) живут только на сервере, их не удаляем
rsync -rlt --checksum --chmod=D755,F644 --delay-updates --delete-after --exclude=/payme --exclude=/wp-content --exclude=/.well-known dist/ "$SITE/"
echo "$NEW" > "$BASE/deployed"; rm -f "$BASE/failed"
echo "$(date '+%F %T') выложено ${NEW:0:7}"
# сообщаем поисковикам о новых страницах; если не вышло, выкладка всё равно удалась
node tools/indexnow.mjs "$BASE/indexnow.json" || true
# сам скрипт тоже обновляется из репозитория, новая версия сработает со следующего запуска
cmp -s server/deploy.sh "$BASE/deploy.sh" || { install -m 700 server/deploy.sh "$BASE/deploy.sh.new" && mv "$BASE/deploy.sh.new" "$BASE/deploy.sh"; }

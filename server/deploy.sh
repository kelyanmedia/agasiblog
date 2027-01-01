#!/bin/bash
# Автодеплой. Сайт пересобирается в трёх случаях: новый коммит в ветке main, правка из админки,
# новый день (чтобы вышли статьи, запланированные на эту дату). Репозиторий открытый, ключи не нужны.
# На сервере лежит копия этого файла: ~/site-deploy/deploy.sh. Журнал: ~/site-deploy/deploy.log
# cron запускает скрипт раз в пять минут, админка запускает его сразу с ключом --now.
set -euo pipefail
BASE="$HOME/site-deploy"; REPO="$BASE/repo"; DATA="$HOME/site-data"
SITE="${SITE_DIR:-$HOME/www/agasiarakelyan.com}"
exec 9>"$BASE/lock"
if [ "${1:-}" = "--now" ]; then flock -w 180 9 || exit 0; else flock -n 9 || exit 0; fi
cd "$REPO"
git fetch -q origin main || echo "$(date '+%F %T') GitHub не ответил, собираем из того, что есть"
NEW=$(git rev-parse origin/main)
EDIT=$(stat -c %Y "$DATA/publish" 2>/dev/null || echo 0)
KEY="$NEW $EDIT $(TZ=Asia/Tashkent date +%F)"
[ "$KEY" = "$(cat "$BASE/deployed" 2>/dev/null || true)" ] && exit 0
# сломанную версию не пробуем заново каждые пять минут
[ "$KEY" = "$(cat "$BASE/failed" 2>/dev/null || true)" ] && exit 0
status() { printf '{"state":"%s","commit":"%s","data":%s,"at":%s,"msg":"%s"}\n' "$1" "${NEW:0:7}" "$EDIT" "$(date +%s)" "${2:-}" > "$BASE/status.json.new" && mv "$BASE/status.json.new" "$BASE/status.json"; }
fail() { echo "$KEY" > "$BASE/failed"; status error "$1"; echo "$(date '+%F %T') ОШИБКА ${NEW:0:7}: $1, сайт не тронут"; exit 1; }
status building
git reset -q --hard "$NEW"
rm -rf dist
SITE_DATA="$DATA" node tools/build.mjs --server || fail "сборка не прошла"
for f in index.html index.php 404.html sitemap.xml blog/index.html lessons/index.html companies/index.html css/style.css js/main.js e.php admin/index.php admin/api.php admin/lib.php; do [ -s "dist/$f" ] || fail "нет файла $f"; done
for f in index.php e.php admin/index.php admin/api.php admin/lib.php; do php -l "dist/$f" >/dev/null || fail "ошибка в $f"; done
[ -d "$SITE" ] || fail "нет папки сайта"
# payme и wp-content (старые файлы и сертификаты) живут только на сервере, их не удаляем.
# uploads копируем отдельно и без удаления: картинку могли загрузить, пока шла сборка
rsync -rlt --checksum --chmod=D755,F644 --delay-updates --delete-after --exclude=/payme --exclude=/wp-content --exclude=/.well-known --exclude=/uploads dist/ "$SITE/" || fail "не удалось скопировать файлы"
[ -d "$DATA/uploads" ] && rsync -rlt --chmod=D755,F644 "$DATA/uploads/" "$SITE/uploads/"
echo "$KEY" > "$BASE/deployed"; rm -f "$BASE/failed"
status ok
echo "$(date '+%F %T') выложено ${NEW:0:7}"
# сообщаем поисковикам о новых страницах; если не вышло, выкладка всё равно удалась
node tools/indexnow.mjs "$BASE/indexnow.json" || true
# сам скрипт тоже обновляется из репозитория, новая версия сработает со следующего запуска
cmp -s server/deploy.sh "$BASE/deploy.sh" || { install -m 700 server/deploy.sh "$BASE/deploy.sh.new" && mv "$BASE/deploy.sh.new" "$BASE/deploy.sh"; }

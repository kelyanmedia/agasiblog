<?php
// Ответы для админки. Всё, кроме входа, требует открытой сессии, а изменения ещё и ключа страницы (X-CSRF).
declare(strict_types=1);
require __DIR__ . '/lib.php';
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

function out($v, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function bad(string $text, int $code = 400): void { out(['error' => $text], $code); }

start_session();
$a = (string)($_GET['a'] ?? '');
$post = ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST';
$in = [];
if ($post && strpos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') === 0) $in = json_decode((string)file_get_contents('php://input'), true) ?: [];

if ($a === 'login' && $post) {
    // чужой сайт не сможет отправить такой запрос: нужен JSON и свой же адрес
    $host = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
    if (!$in || ($host && $host !== explode(':', $_SERVER['HTTP_HOST'] ?? '')[0])) bad('Неверный запрос');
    $err = try_login((string)($in['login'] ?? ''), (string)($in['password'] ?? ''));
    $err ? bad($err, 401) : out(['ok' => true]);
}
if (!authed()) bad('Нужно войти', 401);
if ($post && !hash_equals($_SESSION['csrf'] ?? '-', (string)($_SERVER['HTTP_X_CSRF'] ?? ''))) bad('Страница устарела, обновите её', 403);
// продлеваем, пока человек работает
$_SESSION['till'] = time() + SESSION_SEC;
$cats = read_json(__DIR__ . '/config.json', ['cats' => []])['cats'];

try {
    if (!$post) {
        // дальше сессия только читается: не держим её закрытой, пока считается статистика
        session_write_close();
        $slug = (string)($_GET['slug'] ?? '');
        switch ($a) {
            case 'articles': out(['items' => all_articles()]);
            case 'article': $x = load_article($slug); $x ? out($x) : bad('Статья не найдена', 404);
            case 'cover':
                $f = data_dir('covers') . "/$slug/cover" . (isset($_GET['big']) ? '' : '-s') . '.jpg';
                if (!slug_ok($slug) || !is_file($f)) bad('Нет обложки', 404);
                header('Content-Type: image/jpeg'); header('Cache-Control: private, max-age=86400'); readfile($f); exit;
            case 'stats':
                $ok = fn($d) => is_string($d) && preg_match('/^20\d\d-\d\d-\d\d$/', $d) && strtotime($d);
                $from = $_GET['from'] ?? ''; $to = $_GET['to'] ?? '';
                if (!$ok($from) || !$ok($to) || $from > $to) bad('Проверьте даты');
                $len = (new DateTime($from))->diff(new DateTime($to))->days + 1;
                if ($len > 800) bad('Период длиннее двух лет');
                $res = collect($from, $to);
                $pt = (new DateTime($from))->modify('-1 day')->format('Y-m-d'); $pf = (new DateTime($from))->modify("-$len day")->format('Y-m-d');
                $first = first_day();
                $res['prev'] = $first && $first <= $pt ? array_intersect_key(collect($pf, $pt), ['total' => 1, 'days' => 1]) : null;
                $res['first'] = $first;
                $set = read_json(data_dir() . '/settings.json', []);
                $m = collect(date('Y-m-01'), date('Y-m-d'));
                $res['month'] = ['visits' => $m['total']['visits'], 'goal' => (int)($set['goal'] ?? 15000), 'day' => (int)date('j'), 'of' => (int)date('t')];
                $res['months'] = months();
                $seen = [];
                foreach (read_events(date('Y-m-d'), date('Y-m-d')) as $e) if (($e['t'] ?? 0) > time() - 300) $seen[$e['v']] = 1;
                $res['online'] = count($seen);
                out($res);
            case 'views':
                $v = [];
                foreach (read_events(date('Y-m-d', time() - 29 * 86400), date('Y-m-d')) as $e) if (($e['k'] ?? '') === 'v') $v[$e['p']] = ($v[$e['p']] ?? 0) + 1;
                out($v ?: new stdClass);
            case 'media': out(['items' => media_list()]);
            case 'status': out(publish_status());
            case 'log': out(['items' => read_log()]);
            case 'settings': $acc = account(); out(['login' => $acc['login'], 'changed' => $acc['changed'] ?? null, 'goal' => (int)(read_json(data_dir() . '/settings.json', [])['goal'] ?? 15000)]);
        }
        bad('Нет такого раздела', 404);
    }

    $slug = (string)($in['slug'] ?? $_POST['slug'] ?? '');
    switch ($a) {
        case 'logout': $_SESSION = []; session_destroy(); out(['ok' => true]);
        case 'preview':
            session_write_close();
            out(json_decode(node(repo_dir() . '/tools/preview.mjs', json_encode(['body' => (string)($in['body'] ?? ''), 'slug' => $slug], JSON_UNESCAPED_UNICODE)), true) ?: []);
        case 'save':
            session_write_close();
            $cover = null;
            if (!empty($in['cover'])) { $cover = base64_decode((string)preg_replace('#^data:image/\w+;base64,#', '', (string)$in['cover']), true); if ($cover === false) bad('Не удалось прочитать обложку'); }
            $x = save_article($in, $cats);
            if ($cover !== null) { save_cover($slug, $cover); $x = load_article($slug); }
            log_action(!empty($in['draft']) ? 'Сохранён черновик' : 'Опубликована статья', $x['title']);
            // черновик сайт не меняет, если только статья не была на сайте раньше
            if ($x['state'] !== 'draft' || !empty($in['wasLive'])) publish();
            out($x);
        case 'hide':
            session_write_close();
            $known = array_column(all_articles(), 'title', 'slug');
            if (!isset($known[$slug])) bad('Статья не найдена', 404);
            $list = array_values(array_diff(hidden_list(), [$slug]));
            if (!empty($in['on'])) $list[] = $slug;
            write_json(data_dir() . '/hidden.json', $list);
            log_action(!empty($in['on']) ? 'Убрана с сайта' : 'Возвращена на сайт', $known[$slug]);
            publish(); out(['ok' => true]);
        case 'delete':
            session_write_close();
            $x = load_article($slug);
            if (!$x) bad('Статья не найдена', 404);
            if ($x['builtin']) bad('Эту статью можно только убрать с сайта');
            rename(article_paths($slug)[0], data_dir('trash') . "/$slug-" . date('Ymd-His') . '.md');
            log_action('Удалена статья', $x['title']);
            if ($x['state'] === 'live') publish();
            out(['ok' => true]);
        case 'upload':
            session_write_close();
            $f = $_FILES['file'] ?? null;
            if (!$f || $f['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'])) bad('Файл не загрузился. Попробуйте картинку до 15 МБ');
            $m = save_upload((string)file_get_contents($f['tmp_name']), (string)$f['name']);
            log_action('Загружена картинка', $m['name']);
            out($m);
        case 'media-delete':
            session_write_close();
            $u = (string)($in['url'] ?? '');
            if (!preg_match('#^/uploads/(\d{4}-\d\d)/([a-z0-9-]+\.webp)$#', $u, $mm)) bad('Неверный файл');
            if ($used = media_used($u)) bad('Картинка стоит в статье: ' . implode(', ', $used));
            $f = data_dir("uploads/$mm[1]") . "/$mm[2]";
            if (!is_file($f)) bad('Файл не найден', 404);
            rename($f, data_dir('trash') . '/' . date('Ymd-His') . "-$mm[2]");
            @unlink(site_dir() . $u);
            log_action('Удалена картинка', $mm[2]);
            out(['ok' => true]);
        case 'publish': log_action('Сайт пересобран вручную'); publish(); out(['ok' => true]);
        case 'goal':
            $g = (int)($in['goal'] ?? 0);
            if ($g < 1 || $g > 100000000) bad('Введите число визитов');
            write_json(data_dir() . '/settings.json', ['goal' => $g]); out(['ok' => true]);
        case 'password':
            $acc = account(); $new = (string)($in['new'] ?? ''); $login = line((string)($in['login'] ?? $acc['login']), 60);
            if (!password_verify((string)($in['old'] ?? ''), $acc['hash'])) { usleep(400000); bad('Текущий пароль неверный'); }
            if ($new !== '' && mb_strlen($new) < 10) bad('Новый пароль: минимум 10 знаков');
            if (strlen($new) > 72) bad('Новый пароль слишком длинный');
            if (mb_strlen($login) < 3) bad('Логин: минимум 3 знака');
            set_password($login, $new !== '' ? $new : (string)$in['old']);
            $_SESSION['ver'] = account()['ver'];
            log_action('Изменены данные для входа'); out(['ok' => true]);
        case 'logout-all':
            $acc = account(); $acc['ver'] = ($acc['ver'] ?? 1) + 1; write_json(data_dir() . '/admin.json', $acc);
            $_SESSION['ver'] = $acc['ver']; log_action('Закрыты все другие сеансы'); out(['ok' => true]);
    }
    bad('Нет такого действия', 404);
} catch (InvalidArgumentException $e) {
    bad($e->getMessage());
} catch (Throwable $e) {
    error_log('admin: ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    bad($e instanceof RuntimeException ? $e->getMessage() : 'Ошибка на сервере. Попробуйте ещё раз', 500);
}

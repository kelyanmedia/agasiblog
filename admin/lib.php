<?php
// Общая часть админки: вход, хранение, статьи, статистика.
// Репозиторий открытый, поэтому здесь нет ни пароля, ни ключей. Всё закрытое лежит на сервере
// в папке site-data рядом с www, снаружи она недоступна.
declare(strict_types=1);
date_default_timezone_set('Asia/Tashkent');
mb_internal_encoding('UTF-8');

const MAX_TRIES = 5;          // попыток входа с одного адреса
const LOCK_SEC = 900;         // на сколько закрываем вход после них
const SESSION_SEC = 7 * 86400;

/* ---------- папки ---------- */
function data_dir(string $sub = ''): string {
    static $root = null;
    if ($root === null) {
        $root = getenv('SITE_DATA') ?: dirname(__DIR__, 3) . '/site-data';
        if (!is_dir($root)) mkdir($root, 0700, true);
    }
    if ($sub === '') return $root;
    $dir = "$root/$sub";
    if (!is_dir($dir)) mkdir($dir, 0700, true);
    return $dir;
}
function repo_dir(): string { return getenv('SITE_REPO') ?: dirname(__DIR__, 3) . '/site-deploy/repo'; }
function site_dir(): string { return dirname(__DIR__); }
function deploy_dir(): string { return getenv('SITE_DEPLOY') ?: dirname(__DIR__, 3) . '/site-deploy'; }

/* ---------- файлы ---------- */
function read_json(string $file, $default = []) {
    $s = @file_get_contents($file);
    $v = $s === false ? null : json_decode($s, true);
    return $v === null ? $default : $v;
}
function write_file(string $file, string $s, int $mode = 0600): void {
    $tmp = $file . '.' . bin2hex(random_bytes(4)) . '.tmp';
    if (file_put_contents($tmp, $s) === false) throw new RuntimeException('Не удалось записать файл');
    chmod($tmp, $mode);
    rename($tmp, $file);
}
function write_json(string $file, $v): void { write_file($file, json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT)); }
function log_action(string $action, string $what = ''): void {
    $line = json_encode(['t' => time(), 'a' => $action, 'w' => mb_substr($what, 0, 200), 'ip' => mask_ip($_SERVER['REMOTE_ADDR'] ?? '')], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    file_put_contents(data_dir() . '/log.jsonl', $line . "\n", FILE_APPEND | LOCK_EX);
}
function read_log(int $n = 60): array {
    $lines = @file(data_dir() . '/log.jsonl', FILE_IGNORE_NEW_LINES) ?: [];
    return array_map(fn($l) => json_decode($l, true), array_reverse(array_slice($lines, -$n)));
}
function mask_ip(string $ip): string {
    return strpos($ip, ':') !== false ? implode(':', array_slice(explode(':', $ip), 0, 3)) . ':…' : preg_replace('/\.\d+$/', '.…', $ip);
}

/* ---------- вход ---------- */
function is_https(): bool { return ($_SERVER['HTTPS'] ?? '') === 'on' || ($_SERVER['REQUEST_SCHEME'] ?? '') === 'https' || (string)($_SERVER['SERVER_PORT'] ?? '') === '443'; }
function start_session(): void {
    session_save_path(data_dir('sessions'));
    ini_set('session.gc_maxlifetime', (string)SESSION_SEC);
    ini_set('session.use_strict_mode', '1');
    // свою папку сеансов чистим сами, системная уборка её не видит
    ini_set('session.gc_probability', '1');
    ini_set('session.gc_divisor', '100');
    session_name('kabinet');
    session_set_cookie_params(['lifetime' => SESSION_SEC, 'path' => '/admin/', 'secure' => is_https(), 'httponly' => true, 'samesite' => 'Strict']);
    session_start();
}
function account(): array { return read_json(data_dir() . '/admin.json', []); }
function authed(): bool {
    $a = account();
    return $a && ($_SESSION['ver'] ?? null) === ($a['ver'] ?? 1) && ($_SESSION['till'] ?? 0) > time();
}
// возвращает '' при успехе или текст ошибки
function try_login(string $login, string $pass): string {
    $file = data_dir() . '/tries.json';
    $ip = hash('sha256', 'kabinet' . ($_SERVER['REMOTE_ADDR'] ?? ''));
    $fh = fopen($file, 'c+');
    flock($fh, LOCK_EX);
    $tries = json_decode(stream_get_contents($fh) ?: '[]', true) ?: [];
    $now = time();
    $tries = array_filter($tries, fn($t) => $t['till'] > $now);
    $save = function () use ($fh, &$tries) { ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($tries)); fflush($fh); flock($fh, LOCK_UN); fclose($fh); @chmod(data_dir() . '/tries.json', 0600); };
    if (($tries[$ip]['n'] ?? 0) >= MAX_TRIES) { $left = (int)ceil(($tries[$ip]['till'] - $now) / 60); $save(); return "Слишком много попыток. Попробуйте через $left мин."; }
    // попытку засчитываем до проверки пароля, чтобы параллельные запросы не обошли ограничение
    $tries[$ip] = ['n' => ($tries[$ip]['n'] ?? 0) + 1, 'till' => $now + LOCK_SEC];
    $save();
    $a = account();
    // хеш сверяем всегда: по времени ответа нельзя понять, верен ли логин
    $ok = password_verify($pass, $a['hash'] ?? '$2y$12$zzzzzzzzzzzzzzzzzzzzzuUuUuUuUuUuUuUuUuUuUuUuUuUuUuUuU');
    if (!$a || !$ok || !hash_equals(mb_strtolower($a['login']), mb_strtolower(trim($login)))) {
        usleep(400000);
        log_action('Неудачный вход');
        return 'Неверный логин или пароль';
    }
    $fh2 = fopen($file, 'c+'); flock($fh2, LOCK_EX);
    $t2 = json_decode(stream_get_contents($fh2) ?: '[]', true) ?: []; unset($t2[$ip]);
    ftruncate($fh2, 0); rewind($fh2); fwrite($fh2, json_encode($t2)); flock($fh2, LOCK_UN); fclose($fh2);
    session_regenerate_id(true);
    $_SESSION = ['ver' => $a['ver'] ?? 1, 'till' => time() + SESSION_SEC, 'csrf' => bin2hex(random_bytes(24))];
    log_action('Вход в админку');
    return '';
}
function set_password(string $login, string $pass): void {
    $a = account();
    write_json(data_dir() . '/admin.json', ['login' => $login, 'hash' => password_hash($pass, PASSWORD_BCRYPT, ['cost' => 12]), 'ver' => ($a['ver'] ?? 0) + 1, 'changed' => date('c')]);
}

/* ---------- статьи ---------- */
const FIELDS = ['title', 'seotitle', 'description', 'lead', 'cat', 'tag', 'date', 'updated', 'covertext', 'coveralt', 'coversrc', 'related', 'order', 'status'];
function slug_ok(string $s): bool { return (bool)preg_match('/^[a-z0-9][a-z0-9-]{1,79}$/', $s); }
function parse_article(string $src): ?array {
    if (!preg_match('/^---\n(.*?)\n---\n(.*)$/s', str_replace("\r\n", "\n", $src), $m)) return null;
    $a = [];
    foreach (explode("\n", $m[1]) as $line) { $i = strpos($line, ':'); if ($i) $a[trim(substr($line, 0, $i))] = trim(substr($line, $i + 1)); }
    $a['body'] = trim($m[2]);
    return $a;
}
function text_len(string $md): int {
    $s = preg_replace(['/^:::.*$/m', '/\]\([^)]*\)/', '/[#*`|\[\]_>]/', '/\s+/u'], ['', '', '', ' '], $md);
    return mb_strlen((string)$s);
}
function hidden_list(): array { return read_json(data_dir() . '/hidden.json', []); }
function article_paths(string $slug): array { return [data_dir('articles') . "/$slug.md", repo_dir() . "/content/articles/$slug.md"]; }
function load_article(string $slug): ?array {
    if (!slug_ok($slug)) return null;
    [$own, $base] = article_paths($slug);
    $file = is_file($own) ? $own : (is_file($base) ? $base : null);
    if (!$file) return null;
    $a = parse_article((string)file_get_contents($file));
    if (!$a) return null;
    $a['slug'] = $slug;
    return decorate($a, is_file($own), is_file($base));
}
function decorate(array $a, bool $own, bool $base): array {
    $slug = $a['slug'];
    $state = in_array($slug, hidden_list(), true) ? 'hidden' : (($a['status'] ?? '') === 'draft' ? 'draft' : (($a['date'] ?? '') > date('Y-m-d') ? 'planned' : 'live'));
    $c = data_dir('covers') . "/$slug/cover-s.jpg";
    $cover = is_file($c) ? "/admin/api.php?a=cover&slug=$slug&t=" . filemtime($c) : (is_file(repo_dir() . "/assets/img/blog/$slug/cover-s.jpg") ? "/assets/img/blog/$slug/cover-s.jpg" : '');
    return $a + ['state' => $state, 'kind' => 'article', 'url' => "/blog/$slug/", 'cover' => $cover, 'edited' => $own, 'builtin' => $base, 'chars' => text_len($a['body'])];
}
function all_articles(): array {
    $slugs = [];
    foreach ([data_dir('articles'), repo_dir() . '/content/articles'] as $dir) foreach (glob("$dir/*.md") ?: [] as $f) $slugs[basename($f, '.md')] = true;
    $out = [];
    foreach (array_keys($slugs) as $s) { $a = load_article((string)$s); if ($a) { unset($a['body']); $out[] = $a; } }
    $hidden = hidden_list();
    foreach (read_json(repo_dir() . '/content/notes.json', []) as $n) {
        $out[] = ['slug' => $n['slug'], 'title' => $n['title'], 'cat' => $n['cat'] ?? '', 'tag' => $n['tag'] ?? '', 'date' => $n['date'] ?? '', 'kind' => 'note', 'url' => "/{$n['slug']}/", 'cover' => '', 'state' => in_array($n['slug'], $hidden, true) ? 'hidden' : 'live', 'builtin' => true, 'edited' => false, 'chars' => mb_strlen(strip_tags($n['html'] ?? ''))];
    }
    usort($out, fn($x, $y) => strcmp($y['date'] ?? '', $x['date'] ?? '') ?: strcmp($x['title'] ?? '', $y['title'] ?? ''));
    return $out;
}
function line(string $s, int $max): string { return mb_substr(trim((string)preg_replace('/\s+/u', ' ', $s)), 0, $max); }
function save_article(array $in, array $cats): array {
    $slug = (string)($in['slug'] ?? '');
    if (!slug_ok($slug)) throw new InvalidArgumentException('Адрес статьи: только латинские буквы, цифры и дефис');
    $was = load_article($slug);
    if (!empty($in['new']) && $was) throw new InvalidArgumentException('Статья с таким адресом уже есть. Измените адрес');
    if (!empty($in['new'])) foreach (read_json(repo_dir() . '/content/notes.json', []) as $n) if ($n['slug'] === $slug) throw new InvalidArgumentException('Этот адрес занят старой заметкой');
    if (empty($in['new']) && !$was) throw new InvalidArgumentException('Статья не найдена');
    $draft = !empty($in['draft']);
    $a = [
        'title' => line((string)($in['title'] ?? ''), 200), 'seotitle' => line((string)($in['seotitle'] ?? ''), 120), 'description' => line((string)($in['description'] ?? ''), 300),
        'lead' => line((string)($in['lead'] ?? ''), 400), 'cat' => (string)($in['cat'] ?? ''), 'tag' => line((string)($in['tag'] ?? ''), 40), 'date' => (string)($in['date'] ?? ''),
        'updated' => '', 'covertext' => line((string)($in['covertext'] ?? ''), 80), 'coveralt' => $was['coveralt'] ?? '', 'coversrc' => ($in['coversrc'] ?? '') === 'own' ? 'own' : '',
        'related' => $was['related'] ?? '', 'order' => $was['order'] ?? '', 'status' => $draft ? 'draft' : '',
    ];
    $body = trim(str_replace(["\r\n", "\r"], "\n", (string)($in['body'] ?? '')));
    if (strlen($body) > 300000) throw new InvalidArgumentException('Статья слишком длинная');
    if (mb_strlen($a['title']) < 3) throw new InvalidArgumentException('Напишите заголовок');
    if (!in_array($a['cat'], $cats, true)) throw new InvalidArgumentException('Выберите рубрику');
    $d = DateTime::createFromFormat('!Y-m-d', $a['date']);
    if (!$d || $d->format('Y-m-d') !== $a['date']) throw new InvalidArgumentException('Проверьте дату');
    if (!$draft) {
        if (mb_strlen($a['description']) < 40) throw new InvalidArgumentException('Добавьте описание для поиска: хотя бы одно предложение');
        if (mb_strlen($body) < 200) throw new InvalidArgumentException('Текст слишком короткий для публикации');
    }
    if ($a['covertext'] === '') $a['covertext'] = mb_substr($a['title'], 0, 60);
    // дату обновления ставим, только если у опубликованной статьи изменился текст
    if ($was && $was['state'] === 'live' && !$draft) $a['updated'] = $was['body'] !== $body ? date('Y-m-d') : ($was['updated'] ?? '');
    if ($a['updated'] !== '' && $a['updated'] < $a['date']) $a['updated'] = '';
    $head = '';
    foreach (FIELDS as $k) if (($a[$k] ?? '') !== '') $head .= "$k: " . line((string)$a[$k], 400) . "\n";
    write_file(data_dir('articles') . "/$slug.md", "---\n$head---\n\n$body\n");
    return load_article($slug);
}
function save_cover(string $slug, string $bytes): void {
    if (strlen($bytes) > 15 * 1048576) throw new InvalidArgumentException('Картинка больше 15 МБ');
    $im = open_image($bytes);
    $dir = data_dir("covers/$slug");
    foreach ([['cover.jpg', 1200, 675, 84], ['cover-s.jpg', 640, 360, 74]] as [$name, $w, $h, $q]) {
        $out = imagecreatetruecolor($w, $h);
        imagefill($out, 0, 0, imagecolorallocate($out, 20, 21, 22));
        $iw = imagesx($im); $ih = imagesy($im); $k = max($w / $iw, $h / $ih);
        $sw = (int)round($w / $k); $sh = (int)round($h / $k);
        imagecopyresampled($out, $im, 0, 0, intdiv($iw - $sw, 2), intdiv($ih - $sh, 2), $w, $h, $sw, $sh);
        ob_start(); imagejpeg($out, null, $q);
        write_file("$dir/$name", (string)ob_get_clean());
    }
}
// картинку всегда перерисовываем заново: внутри файла не останется ничего лишнего
function open_image(string $bytes) {
    $info = @getimagesizefromstring($bytes);
    if (!$info || !in_array($info[2], [IMAGETYPE_JPEG, IMAGETYPE_PNG, IMAGETYPE_WEBP, IMAGETYPE_GIF], true)) throw new InvalidArgumentException('Подходят JPG, PNG, WebP и GIF');
    if ($info[0] * $info[1] > 50000000) throw new InvalidArgumentException('Картинка слишком большая по размерам');
    ini_set('memory_limit', '512M');
    $im = @imagecreatefromstring($bytes);
    if (!$im) throw new InvalidArgumentException('Не удалось прочитать картинку');
    imagepalettetotruecolor($im);
    if ($info[2] === IMAGETYPE_JPEG && function_exists('exif_read_data')) {
        $ex = @exif_read_data('data://image/jpeg;base64,' . base64_encode($bytes));
        $turn = [3 => 180, 6 => -90, 8 => 90][$ex['Orientation'] ?? 0] ?? 0;
        if ($turn) $im = imagerotate($im, $turn, 0);
    }
    return $im;
}
function translit(string $s): string {
    $m = ['а' => 'a', 'б' => 'b', 'в' => 'v', 'г' => 'g', 'д' => 'd', 'е' => 'e', 'ё' => 'e', 'ж' => 'zh', 'з' => 'z', 'и' => 'i', 'й' => 'y', 'к' => 'k', 'л' => 'l', 'м' => 'm', 'н' => 'n', 'о' => 'o', 'п' => 'p', 'р' => 'r', 'с' => 's', 'т' => 't', 'у' => 'u', 'ф' => 'f', 'х' => 'h', 'ц' => 'c', 'ч' => 'ch', 'ш' => 'sh', 'щ' => 'sch', 'ъ' => '', 'ы' => 'y', 'ь' => '', 'э' => 'e', 'ю' => 'yu', 'я' => 'ya'];
    return trim((string)preg_replace('/[^a-z0-9]+/', '-', strtr(mb_strtolower($s), $m)), '-');
}

/* ---------- файлы ---------- */
function media_list(): array {
    $root = data_dir('uploads'); $out = [];
    foreach (glob("$root/*/*.webp") ?: [] as $f) { $i = @getimagesize($f); $out[] = ['url' => '/uploads/' . basename(dirname($f)) . '/' . basename($f), 'name' => basename($f), 'size' => filesize($f), 'w' => $i[0] ?? 0, 'h' => $i[1] ?? 0, 't' => filemtime($f)]; }
    usort($out, fn($a, $b) => $b['t'] <=> $a['t']);
    return $out;
}
function save_upload(string $bytes, string $name): array {
    if (strlen($bytes) > 15 * 1048576) throw new InvalidArgumentException('Картинка больше 15 МБ');
    $im = open_image($bytes);
    $w = imagesx($im); $h = imagesy($im);
    if ($w > 1600) { $nh = (int)round($h * 1600 / $w); $n = imagecreatetruecolor(1600, $nh); imagealphablending($n, false); imagesavealpha($n, true); imagecopyresampled($n, $im, 0, 0, 0, 0, 1600, $nh, $w, $h); $im = $n; $w = 1600; $h = $nh; }
    imagesavealpha($im, true);
    $month = date('Y-m');
    $base = mb_substr(translit(pathinfo($name, PATHINFO_FILENAME)) ?: 'foto', 0, 50) . '-' . substr(hash('sha256', $bytes), 0, 6) . "-{$w}x{$h}.webp"; // размер в имени нужен сборке, чтобы страница не прыгала
    ob_start(); imagewebp($im, null, 82); $webp = (string)ob_get_clean();
    write_file(data_dir("uploads/$month") . "/$base", $webp, 0644);
    // сразу кладём и на сайт, чтобы картинка была видна в просмотре; при сборке она останется
    $pub = site_dir() . "/uploads/$month";
    if (!is_dir($pub)) mkdir($pub, 0755, true);
    write_file("$pub/$base", $webp, 0644);
    return ['url' => "/uploads/$month/$base", 'name' => $base, 'w' => $w, 'h' => $h, 'size' => strlen($webp), 't' => time()];
}
function media_used(string $url): array {
    $out = [];
    foreach (glob(data_dir('articles') . '/*.md') ?: [] as $f) if (strpos((string)file_get_contents($f), $url) !== false) $out[] = basename($f, '.md');
    return $out;
}

/* ---------- публикация ---------- */
function publish(): void {
    touch(data_dir() . '/publish');
    $sh = deploy_dir() . '/deploy.sh';
    if (!is_file($sh)) return;
    $env = 'HOME=' . escapeshellarg(dirname(data_dir())) . ' PATH=/usr/local/bin:/usr/bin:/bin' . (getenv('SITE_DIR') ? ' SITE_DIR=' . escapeshellarg((string)getenv('SITE_DIR')) : '');
    exec("$env nohup bash " . escapeshellarg($sh) . ' --now >> ' . escapeshellarg(deploy_dir() . '/deploy.log') . ' 2>&1 < /dev/null &');
}
function publish_status(): array {
    $s = read_json(deploy_dir() . '/status.json', ['state' => 'none']);
    $want = @filemtime(data_dir() . '/publish') ?: 0;
    $s['pending'] = $want > ($s['data'] ?? 0);
    $log = @file(deploy_dir() . '/deploy.log', FILE_IGNORE_NEW_LINES) ?: [];
    $s['log'] = array_reverse(array_slice($log, -25));
    return $s;
}
function node(string $script, string $stdin): string {
    $bin = null;
    foreach ([getenv('NODE_BIN') ?: '', '/usr/bin/node', '/usr/local/bin/node', '/opt/homebrew/bin/node'] as $b) if ($b && is_file($b)) { $bin = $b; break; }
    if (!$bin) throw new RuntimeException('На сервере не найден Node.js');
    $p = proc_open([$bin, $script], [['pipe', 'r'], ['pipe', 'w'], ['pipe', 'w']], $pipes, repo_dir());
    fwrite($pipes[0], $stdin); fclose($pipes[0]);
    $out = (string)stream_get_contents($pipes[1]); $err = (string)stream_get_contents($pipes[2]);
    if (proc_close($p) !== 0) throw new RuntimeException('Не удалось показать статью: ' . mb_substr($err, 0, 200));
    return $out;
}

/* ---------- статистика ---------- */
// одна строка файла = одно событие: v просмотр, t время на странице, g действие
function read_events(string $from, string $to): Generator {
    $dir = data_dir('stats');
    for ($d = new DateTime($from), $end = new DateTime($to); $d <= $end; $d->modify('+1 day')) {
        $day = $d->format('Y-m-d'); $fh = @fopen("$dir/$day.jsonl", 'r');
        if (!$fh) continue;
        while (($l = fgets($fh)) !== false) { $e = json_decode($l, true); if (is_array($e)) yield $day => $e; }
        fclose($fh);
    }
}
function source_of(array $e): array {
    $u = strtolower($e['u'] ?? ''); $r = strtolower($e['r'] ?? '');
    $map = ['Google' => '/(^|\.)google\./', 'Яндекс' => '/(^|\.)(yandex\.|ya\.ru$)/', 'Bing' => '/(^|\.)bing\.com/', 'DuckDuckGo' => '/duckduckgo/', 'Mail.ru' => '/(^|\.)mail\.ru/'];
    $ai = ['ChatGPT' => '/chatgpt|openai/', 'Perplexity' => '/perplexity/', 'Claude' => '/claude\.ai/', 'Gemini' => '/gemini\.google/', 'Copilot' => '/copilot/', 'Алиса' => '/alice\.yandex/', 'DeepSeek' => '/deepseek/'];
    $soc = ['Telegram' => '/(^|\.)(t\.me|telegram)|org\.telegram|^tg$/', 'Instagram' => '/instagram|^ig$/', 'YouTube' => '/youtu/', 'Facebook' => '/facebook|^fb$/', 'ВКонтакте' => '/(^|\.)vk\.(com|ru)|^vk$/', 'LinkedIn' => '/linkedin|lnkd/', 'TikTok' => '/tiktok/', 'X' => '/(^|\.)(twitter|x)\.com|^t\.co$/'];
    foreach ([$u, $r] as $s) if ($s !== '') {
        foreach ($ai as $n => $re) if (preg_match($re, $s)) return ['Нейросети', $n];
        foreach ($map as $n => $re) if (preg_match($re, $s)) return ['Поиск', $n];
        foreach ($soc as $n => $re) if (preg_match($re, $s)) return ['Соцсети', $n];
    }
    if ($u !== '') return ['Метки UTM', $u];
    return $r !== '' ? ['Другие сайты', $r] : ['Прямые заходы', 'Прямые заходы'];
}
function collect(string $from, string $to): array {
    $days = []; $visits = []; $people = []; $pages = []; $goals = [];
    for ($d = new DateTime($from), $end = new DateTime($to); $d <= $end; $d->modify('+1 day')) $days[$d->format('Y-m-d')] = ['v' => [], 's' => 0, 'p' => 0];
    foreach (read_events($from, $to) as $day => $e) {
        $s = $e['s'] ?? ''; $k = $e['k'] ?? '';
        if ($s === '') continue;
        if ($k === 'v') {
            if (!isset($visits[$s])) { $visits[$s] = ['n' => 0, 'x' => 0, 'g' => 0, 'src' => source_of($e), 'd' => $e['d'] ?? '', 'b' => $e['b'] ?? '', 'z' => $e['z'] ?? '', 'new' => !empty($e['n']), 'in' => $e['p']]; $days[$day]['s']++; }
            $visits[$s]['n']++; $days[$day]['p']++; $days[$day]['v'][$e['v']] = 1; $people[$e['v']] = 1;
            $pages[$e['p']]['views'] = ($pages[$e['p']]['views'] ?? 0) + 1; $pages[$e['p']]['who'][$e['v']] = 1;
        } elseif ($k === 't' && isset($visits[$s])) { $x = min(1800, (int)($e['x'] ?? 0)); $visits[$s]['x'] += $x; $pages[$e['p']]['x'] = ($pages[$e['p']]['x'] ?? 0) + $x; }
        elseif ($k === 'g') { $goals[$e['g']] = ($goals[$e['g']] ?? 0) + 1; if (isset($visits[$s])) $visits[$s]['g']++; }
    }
    $n = count($visits); $time = 0; $bounce = 0; $new = 0; $groups = []; $src = []; $dev = []; $br = []; $place = []; $entry = [];
    foreach ($visits as $v) {
        $time += $v['x']; if ($v['n'] === 1 && $v['x'] < 15 && !$v['g']) $bounce++; if ($v['new']) $new++;
        [$g, $name] = $v['src']; $groups[$g] = ($groups[$g] ?? 0) + 1; $src["$g|$name"] = ($src["$g|$name"] ?? 0) + 1;
        foreach ([[&$dev, 'd'], [&$br, 'b'], [&$place, 'z'], [&$entry, 'in']] as $pair) { $key = $v[$pair[1]] ?: '—'; $pair[0][$key] = ($pair[0][$key] ?? 0) + 1; }
    }
    $views = array_sum(array_column($days, 'p'));
    $pg = [];
    foreach ($pages as $p => $x) if (!empty($x['views'])) $pg[] = ['p' => $p, 'views' => $x['views'], 'people' => count($x['who']), 'time' => (int)round(($x['x'] ?? 0) / $x['views']), 'entry' => $entry[$p] ?? 0];
    usort($pg, fn($a, $b) => $b['views'] <=> $a['views']);
    foreach ([&$groups, &$src, &$dev, &$br, &$place, &$goals] as &$arr) arsort($arr);
    return [
        'total' => ['people' => count($people), 'visits' => $n, 'views' => $views, 'time' => $n ? (int)round($time / $n) : 0, 'bounce' => $n ? round($bounce / $n * 100, 1) : 0, 'depth' => $n ? round($views / $n, 2) : 0, 'new' => $new],
        'days' => array_map(fn($d, $x) => ['d' => $d, 'people' => count($x['v']), 'visits' => $x['s'], 'views' => $x['p']], array_keys($days), $days),
        'pages' => $pg, 'groups' => $groups, 'sources' => $src, 'devices' => $dev, 'browsers' => $br, 'places' => $place, 'goals' => $goals,
    ];
}
// визиты по месяцам: прошедшие дни считаем один раз и запоминаем
function months(int $n = 6): array {
    $file = data_dir() . '/visits-by-day.json'; $memo = read_json($file, []); $was = count($memo); $out = []; $today = date('Y-m-d');
    for ($i = $n - 1; $i >= 0; $i--) $out[date('Y-m', strtotime(date('Y-m-01') . " -$i month"))] = 0;
    foreach (glob(data_dir('stats') . '/*.jsonl') ?: [] as $f) {
        $day = basename($f, '.jsonl'); $m = substr($day, 0, 7);
        if (!isset($out[$m])) continue;
        if (!isset($memo[$day]) || $day >= $today) { $s = []; foreach (read_events($day, $day) as $e) if (($e['k'] ?? '') === 'v') $s[$e['s']] = 1; $c = count($s); if ($day < $today) $memo[$day] = $c; } else $c = $memo[$day];
        $out[$m] += $c;
    }
    if (count($memo) !== $was) write_json($file, $memo);
    return array_map(fn($m, $v) => ['m' => $m, 'visits' => $v], array_keys($out), $out);
}
function first_day(): ?string { $f = glob(data_dir('stats') . '/*.jsonl') ?: []; return $f ? basename($f[0], '.jsonl') : null; }

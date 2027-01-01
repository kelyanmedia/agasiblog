<?php
// Роутер для agasiarakelyan.com. nginx отдаёт готовые страницы сам, сюда попадают
// только главная и адреса, которых нет на диске: старые адреса WordPress и ошибки 404.
// Список адресов подставляет tools/build.mjs --server.
$MOVED = json_decode(<<<'JSON'
/*MOVED*/
JSON, true);

function go($to, $code = 301) { header('Location: ' . $to, true, $code); exit; }
function page($file, $code = 200) {
    http_response_code($code);
    header('Content-Type: text/html; charset=utf-8');
    readfile(__DIR__ . '/' . $file);
    exit;
}

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
if (!is_string($path)) page('404.html', 404);
$path = trim(rawurldecode($path), '/');

if ($path === '' || $path === 'index.php') {
    // короткие ссылки WordPress вида /?p=387
    $id = $_GET['p'] ?? $_GET['page_id'] ?? null;
    if (is_string($id) && isset($MOVED['ids'][$id])) go($MOVED['ids'][$id]);
    if (isset($_GET['feed'])) go('/rss.xml');
    if ($path === 'index.php') go('/');
    page('index.html');
}
foreach ($MOVED['query'][$path] ?? [] as $key => $to) {
    $v = $_GET[$key] ?? null;
    if (is_string($v) && isset($to[$v])) go($to[$v]);
}
if (isset($MOVED['temp'][$path])) go($MOVED['temp'][$path], 302);
if (isset($MOVED['exact'][$path])) go($MOVED['exact'][$path]);
if (preg_match('#^([a-z0-9-]+)/(feed|amp|embed)$#', $path, $m) && is_file(__DIR__ . "/$m[1]/index.html")) go("/$m[1]/");
foreach ($MOVED['prefix'] as $from => $to) if (strpos($path . '/', $from . '/') === 0) go($to);
page('404.html', 404);

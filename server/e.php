<?php
// Счётчик посещений для админки. Страница присылает сюда короткое сообщение, мы дописываем строку в файл дня.
// IP-адрес не сохраняем. Данные лежат вне папки сайта: site-data/stats/ГГГГ-ММ-ДД.jsonl
declare(strict_types=1);
date_default_timezone_set('Asia/Tashkent');
http_response_code(204);
header('Cache-Control: no-store');
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') exit;
$host = explode(':', $_SERVER['HTTP_HOST'] ?? '')[0];
if (parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST) !== $host) exit;
$ua = (string)($_SERVER['HTTP_USER_AGENT'] ?? '');
if ($ua === '' || preg_match('/bot|crawl|spider|slurp|headless|lighthouse|preview|monitor|curl|wget|python|scrapy|phantom|facebookexternalhit/i', $ua)) exit;
$raw = (string)file_get_contents('php://input', false, null, 0, 1500);
$m = json_decode($raw, true);
if (!is_array($m)) exit;

$str = fn(string $k, string $re, int $max): string => is_string($m[$k] ?? null) && strlen($m[$k]) <= $max && preg_match($re, $m[$k]) ? $m[$k] : '';
$k = $str('k', '/^[vtg]$/', 1); $p = $str('p', '#^/[a-z0-9/_.-]*$#', 200);
$v = $str('v', '/^[a-z0-9]{8,24}$/', 24); $s = $str('s', '/^[a-z0-9]{8,24}$/', 24);
if ($k === '' || $p === '' || $v === '' || $s === '' || strpos($p, '..') !== false) exit;
// считаем только настоящие страницы сайта
if ($p !== '/' && !is_file(__DIR__ . rtrim($p, '/') . '/index.html')) exit;

$e = ['t' => time(), 'k' => $k, 'p' => $p, 'v' => $v, 's' => $s];
if ($k === 'v') {
    $r = strtolower((string)parse_url($str('r', '#^[a-z-]+://#i', 600), PHP_URL_HOST));
    $r = (string)preg_replace('/^(www|m|l|lm)\./', '', $r);
    if ($r !== '' && $r !== $host && preg_match('/^[a-z0-9.-]{3,80}$/', $r)) $e['r'] = $r;
    if ($u = strtolower($str('u', '/^[\w.-]+$/', 40))) $e['u'] = $u;
    if (!empty($m['n'])) $e['n'] = 1;
    if ($z = $str('z', '#^[A-Za-z_/+-]+$#', 40)) $e['z'] = $z;
    $e['d'] = preg_match('/iPad|Tablet|Android(?!.*Mobile)/i', $ua) ? 't' : (preg_match('/Mobi|iPhone|Android/i', $ua) ? 'm' : 'd');
    foreach (['YaBrowser' => 'Яндекс Браузер', 'Edg' => 'Edge', 'OPR|Opera' => 'Opera', 'SamsungBrowser' => 'Samsung', 'Instagram' => 'Instagram', 'Firefox|FxiOS' => 'Firefox', 'Chrome|CriOS' => 'Chrome', 'Safari' => 'Safari'] as $re => $name) if (preg_match("/$re/", $ua)) { $e['b'] = $name; break; }
} elseif ($k === 't') {
    $x = (int)($m['x'] ?? 0);
    if ($x < 1) exit;
    $e['x'] = min($x, 1800);
} else {
    $g = $str('g', '/^[a-z_]+$/', 30);
    if ($g === '') exit;
    $e['g'] = $g;
}
$dir = (getenv('SITE_DATA') ?: dirname(__DIR__, 2) . '/site-data') . '/stats';
if (!is_dir($dir) && !@mkdir($dir, 0700, true)) exit;
$file = "$dir/" . date('Y-m-d') . '.jsonl';
// предохранитель от накрутки: больше 30 МБ в день не пишем
if (@filesize($file) > 30 * 1048576) exit;
file_put_contents($file, json_encode($e, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n", FILE_APPEND | LOCK_EX);

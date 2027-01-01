<?php
// Страница админки. Без входа показывает только форму, данные отдаёт api.php
declare(strict_types=1);
require __DIR__ . '/lib.php';
start_session();
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; frame-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'");
$in = authed();
$cfg = read_json(__DIR__ . '/config.json', ['cats' => [], 'v' => '1', 'site' => '', 'metrika' => '']);
$v = htmlspecialchars((string)$cfg['v']);
?><!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<title><?= $in ? 'Админка' : 'Вход' ?> — Агаси Аракелян</title>
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Onest:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css?v=<?= $v ?>">
<script src="theme.js?v=<?= $v ?>"></script>
</head>
<body<?php if ($in) echo ' data-csrf="' . htmlspecialchars($_SESSION['csrf']) . '" data-login="' . htmlspecialchars(account()['login']) . '" data-cfg="' . htmlspecialchars((string)json_encode($cfg, JSON_UNESCAPED_UNICODE)) . '"'; ?>>
<?php if (!$in): ?>
<main class="login"><form class="card" id="login" method="post" action="./">
  <div class="brand"><div class="logo" aria-hidden="true">А</div><b>Агаси Аракелян</b></div>
  <h1>Вход в админку</h1>
  <p>Аналитика, статьи и картинки сайта.</p>
  <div class="form">
    <div class="field"><label for="l">Логин</label><input class="input" id="l" name="login" autocomplete="username" autocapitalize="none" spellcheck="false" required autofocus></div>
    <div class="field"><label for="p">Пароль</label><div class="pw"><input class="input" id="p" name="password" type="password" autocomplete="current-password" required><button type="button" id="eye" aria-label="Показать пароль"></button></div></div>
    <div class="err" id="err" role="alert"></div>
    <button class="btn primary" id="go">Войти</button>
  </div>
</form></main>
<?php else: ?>
<div class="app">
  <aside class="sidebar" id="sidebar">
    <div class="brand"><div class="logo" aria-hidden="true">А</div><b>Агаси Аракелян</b><button class="round-btn close-nav" id="closeNav" aria-label="Закрыть меню"></button></div>
    <nav class="navcard" aria-label="Разделы">
      <div class="navscroll" id="nav"></div>
      <div class="theme-switch" id="themeSwitch"><button data-t="light"></button><button data-t="dark"></button></div>
    </nav>
  </aside>
  <div class="main">
    <header class="topbar">
      <button class="icon-btn menu-btn" id="openNav" aria-label="Открыть меню"></button>
      <div class="gsearch" id="gsearch"><input id="gq" placeholder="Поиск по статьям и разделам" autocomplete="off" aria-label="Поиск"><div class="kbd"><span>⌘</span><span>K</span></div><div class="gresults" id="gres"></div></div>
      <div class="top-right">
        <a class="icon-btn" id="pubBtn" href="#/publish" aria-label="Публикация"></a>
        <div class="rel"><button class="user" id="userBtn" aria-haspopup="true"><span class="av" style="background:#cdeed4">А</span><div style="text-align:left"><b id="uName"></b><small>Администратор</small></div><span class="chev"></span></button><div class="popover" id="userPop"></div></div>
      </div>
    </header>
    <main class="view" id="view"><div class="loading">Загружаем…</div></main>
  </div>
</div>
<?php endif ?>
<div class="overlay" id="overlay"></div>
<div class="modal" id="modal" aria-modal="true" role="dialog"></div>
<div class="toast" id="toast" role="status"></div>
<script src="app.js?v=<?= $v ?>"></script>
</body>
</html>

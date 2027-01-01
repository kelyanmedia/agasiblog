// тема ставится до отрисовки, чтобы страница не мигала
try { const t = localStorage.getItem('admin_theme'); if (t) document.documentElement.dataset.theme = t; } catch { /* без памяти темы */ }

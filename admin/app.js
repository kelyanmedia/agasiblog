/* Админка agasiarakelyan.com. Без зависимостей. Данные приходят из api.php. */
const ICONS = {
  home: '<path d="m3 9.5 9-7 9 7V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22v-9h6v9"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  sliders: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/>',
  news: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8z"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13H8"/><path d="M16 17H8"/>',
  search: '<circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/>',
  down: '<path d="m6 9 6 6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>', left: '<path d="m15 18-6-6 6-6"/>',
  ur: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
  refresh: '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', check: '<path d="M20 6 9 17l-5-5"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  up: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>', dn: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>', menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
  bars: '<path d="M3 3v18h18"/><path d="M8 17v-6"/><path d="M13 17V7"/><path d="M18 17v-3"/>', trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>', eyeoff: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><path d="m4 20 16-16"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  calendar: '<rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M16 2.5v4"/><path d="M8 2.5v4"/><path d="M3 10h18"/>',
  hand: '<path d="M9 11V5a1.8 1.8 0 0 1 3.6 0v5"/><path d="M12.6 10.5a1.8 1.8 0 0 1 3.6 0V12"/><path d="M16.2 12a1.8 1.8 0 0 1 3.6 0v3a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L3.5 15.400a1.800 1.800 0 0 1 2.900-2.200L9 16"/>',
  rocket: '<path d="M12 15l-3-3c1-4 4-9 11-10-1 7-6 10-8 13Z"/><path d="M9 12H5l2-4h4"/><path d="M12 15v4l4-2v-4"/><path d="M5 16c-1.500 1-2 5-2 5s4-.5 5-2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
};
const I = (n, s = 20, w = 1.7) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = (n) => Math.round(n).toLocaleString('ru-RU');
const dec = (n) => String(Math.round(n * 10) / 10).replace('.', ',');
const plural = (n, a, b, c) => { const x = Math.abs(n) % 100, y = x % 10; return x > 10 && x < 20 ? c : y === 1 ? a : y > 1 && y < 5 ? b : c; };
const MON = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'], MONF = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
// даты считаем строками ГГГГ-ММ-ДД по времени Ташкента
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tashkent' });
const shift = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const fD = (d) => d.split('-').reverse().join('.');
const fS = (d) => `${+d.slice(8)} ${MON[+d.slice(5, 7) - 1]}`;
const fT = (t) => new Date(t * 1000).toLocaleString('ru-RU', { timeZone: 'Asia/Tashkent', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', '');
const fSec = (s) => (s < 60 ? `${s} с` : `${Math.floor(s / 60)} мин ${s % 60 ? (s % 60) + ' с' : ''}`.trim());
const kb = (n) => (n > 1048576 ? dec(n / 1048576) + ' МБ' : Math.round(n / 1024) + ' КБ');
const store = { get: (k, d = null) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* память браузера закрыта */ } }, del: (k) => { try { localStorage.removeItem(k); } catch { /* то же */ } } };

/* ---------- запросы ---------- */
const CSRF = document.body.dataset.csrf || '';
async function api(a, body, query = {}) {
  const opt = { headers: {}, credentials: 'same-origin' };
  if (body !== undefined) {
    opt.method = 'POST'; opt.headers['X-CSRF'] = CSRF;
    if (body instanceof FormData) opt.body = body; else { opt.headers['Content-Type'] = 'application/json'; opt.body = JSON.stringify(body); }
  }
  let r, j;
  try { r = await fetch('api.php?' + new URLSearchParams({ a, ...query }), opt); } catch { throw new Error('Нет связи с сервером. Проверьте интернет'); }
  try { j = await r.json(); } catch { throw new Error(r.status === 413 ? 'Файл слишком большой' : 'Сервер ответил ошибкой ' + r.status); }
  if (r.status === 401 && a !== 'login') { location.reload(); throw new Error('Сеанс закончился, войдите снова'); }
  if (!r.ok) throw new Error(j.error || 'Ошибка ' + r.status);
  return j;
}
let toastT;
function toast(text, bad) { const t = $('#toast'); t.innerHTML = I(bad ? 'alert' : 'check', 18, 2) + `<span>${esc(text)}</span>`; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), bad ? 5500 : 3000); }
const oops = (e) => toast(e.message, true);

/* ---------- вход ---------- */
function loginPage() {
  const eye = $('#eye'), p = $('#p'); eye.innerHTML = I('eye');
  eye.onclick = () => { const on = p.type === 'password'; p.type = on ? 'text' : 'password'; eye.innerHTML = I(on ? 'eyeoff' : 'eye'); eye.setAttribute('aria-label', on ? 'Скрыть пароль' : 'Показать пароль'); };
  $('#login').onsubmit = async (e) => {
    e.preventDefault();
    const go = $('#go'); go.disabled = true; go.textContent = 'Проверяем…'; $('#err').textContent = '';
    try { await api('login', { login: $('#l').value, password: p.value }); location.reload(); }
    catch (x) { $('#err').textContent = x.message; go.disabled = false; go.textContent = 'Войти'; p.select(); }
  };
}

/* ---------- окно с вопросом ---------- */
function modal(html, onReady) {
  const m = $('#modal'), o = $('#overlay'), back = document.activeElement;
  m.innerHTML = html; m.classList.add('open'); o.classList.add('open');
  const close = () => { m.classList.remove('open'); o.classList.remove('open'); removeEventListener('keydown', key); back?.focus?.(); };
  const key = (e) => { if (e.key === 'Escape') close(); };
  addEventListener('keydown', key); o.onclick = close;
  $$('[data-close]', m).forEach((b) => { b.onclick = close; });
  onReady?.(m, close); ($('[data-main]', m) || $('input,button', m))?.focus();
  return close;
}
const ask = (title, text, yes, danger) => new Promise((ok) => modal(`<div class="m-b"><h2>${esc(title)}</h2><p>${esc(text)}</p></div><div class="m-f"><button class="btn" data-close>Отмена</button><button class="btn ${danger ? 'danger' : 'primary'}" data-main>${esc(yes)}</button></div>`, (m, close) => { $('[data-main]', m).onclick = () => { close(); ok(true); }; }));

/* ---------- каркас ---------- */
const CFG = JSON.parse(document.body.dataset.cfg || '{}');
const NAV = [['Главная', [['', 'home', 'Аналитика']]], ['Контент', [['articles', 'news', 'Статьи'], ['media', 'image', 'Картинки']]], ['Сайт', [['publish', 'rocket', 'Публикация'], ['settings', 'sliders', 'Настройки']]],
  ['Сервисы', [['https://metrika.yandex.ru/dashboard?id=' + CFG.metrika, 'trend', 'Яндекс Метрика'], ['https://webmaster.yandex.ru/sites/', 'search', 'Яндекс Вебмастер'], ['https://search.google.com/search-console', 'globe', 'Search Console']]]];
let ROUTE = '', ARTS = null, STATUS = null, leaveGuard = null;
const view = (html) => { $('#view').classList.remove('wait'); $('#view').innerHTML = html; };
const head = (title, sub, actions = '') => `<div class="page-head"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div><div class="actions">${actions}</div></div>`;
const cardHead = (icon, title, sub, right = '') => `<div class="card-h"><span class="ic-circle">${I(icon, 21)}</span><div class="grow"><h3>${title}</h3>${sub ? `<div class="sub">${sub}</div>` : ''}</div>${right ? `<div class="card-tools">${right}</div>` : ''}</div>`;
const empty = (icon, title, text, btn = '') => `<div class="empty"><span class="ic-circle">${I(icon, 26)}</span><b>${title}</b>${text}${btn ? `<div style="margin-top:18px">${btn}</div>` : ''}</div>`;
const arts = async (fresh) => (ARTS && !fresh ? ARTS : (ARTS = (await api('articles')).items));

function shell() {
  if (!store.get('admin_count')) store.set('nostat', 1); // свои заходы на сайт из этого браузера не считаем
  const drafts = (ARTS || []).filter((a) => a.state === 'draft').length;
  $('#nav').innerHTML = NAV.map(([g, items]) => `<div class="navgroup"><div class="navgroup-h">${g}</div><div class="navlist">${items.map(([to, ic, t]) => (to.startsWith('http') ? `<a class="navitem" href="${to}" target="_blank" rel="noopener">${I(ic)}${t}<span class="ext">${I('ur', 16)}</span></a>` : `<a class="navitem${(ROUTE || '') === to ? ' active' : ''}" href="#/${to}"${ROUTE === to ? ' aria-current="page"' : ''}>${I(ic)}${t}${to === 'articles' && drafts ? `<span class="badge" title="Черновики">${drafts}</span>` : ''}</a>`)).join('')}</div></div>`).join('');
}
function chrome() {
  const T = $('#themeSwitch'), dark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const [l, d] = $$('button', T); l.innerHTML = `<span class="sun">${I('sun', 18)}</span>Светлая`; d.innerHTML = I('moon', 18) + 'Тёмная';
  const mark = () => { l.classList.toggle('on', !dark()); d.classList.toggle('on', dark()); };
  T.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; document.documentElement.dataset.theme = b.dataset.t; try { localStorage.setItem('admin_theme', b.dataset.t); } catch { /* тема до закрытия вкладки */ } mark(); };
  mark();
  const nav = (on) => { $('#sidebar').classList.toggle('open', on); $('#overlay').classList.toggle('open', on); if (on) $('#overlay').onclick = () => nav(false); };
  $('#openNav').innerHTML = I('menu', 22); $('#closeNav').innerHTML = I('x', 20); $('#openNav').onclick = () => nav(true); $('#closeNav').onclick = () => nav(false);
  $('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) nav(false); });
  $('#uName').textContent = document.body.dataset.login; $('.chev').innerHTML = I('down', 18);
  const pop = $('#userPop');
  pop.innerHTML = `<a class="pop-item" href="/" target="_blank">${I('globe')}<span>Открыть сайт</span></a><a class="pop-item" href="#/settings">${I('lock')}<span>Сменить пароль</span></a><button class="pop-item" id="out">${I('logout')}<span>Выйти</span></button>`;
  $('#userBtn').onclick = (e) => { e.stopPropagation(); pop.classList.toggle('open'); };
  document.addEventListener('click', (e) => { pop.classList.remove('open'); if (!e.target.closest('#gsearch')) $('#gres').classList.remove('open'); });
  $('#out').onclick = async () => { try { await api('logout', {}); } catch { /* всё равно выходим */ } location.reload(); };
  search();
}
function search() {
  const q = $('#gq'), box = $('#gres'); if (innerWidth < 760) q.placeholder = 'Поиск'; $('#gsearch').insertAdjacentHTML('afterbegin', I('search'));
  let sel = 0, res = [];
  const pages = NAV.flatMap(([, x]) => x).filter(([to]) => !to.startsWith('http')).concat([['new', 'plus', 'Новая статья']]);
  const draw = () => {
    const s = q.value.trim().toLowerCase(); if (!s) return box.classList.remove('open');
    res = [...pages.filter((p) => p[2].toLowerCase().includes(s)).map((p) => ({ h: '#/' + p[0], i: p[1], t: p[2], n: 'Раздел' })), ...(ARTS || []).filter((a) => (a.title + ' ' + a.slug).toLowerCase().includes(s)).slice(0, 8).map((a) => ({ h: a.kind === 'note' ? a.url : '#/article/' + a.slug, i: 'news', t: a.title, n: a.kind === 'note' ? 'Заметка' : a.cat }))];
    sel = Math.min(sel, Math.max(0, res.length - 1));
    box.innerHTML = res.length ? res.map((r, i) => `<a class="gres${i === sel ? ' sel' : ''}" href="${esc(r.h)}"${r.h.startsWith('#') ? '' : ' target="_blank"'}>${I(r.i, 18)}<span>${esc(r.t)}</span><small>${esc(r.n)}</small></a>`).join('') : '<div class="gres-h">Ничего не нашлось</div>';
    box.classList.add('open');
  };
  q.oninput = () => { sel = 0; draw(); }; q.onfocus = draw;
  q.onkeydown = (e) => { if (e.key === 'ArrowDown') { sel = Math.min(res.length - 1, sel + 1); draw(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); } else if (e.key === 'Enter' && res[sel]) $$('.gres', box)[sel].click(); else if (e.key === 'Escape') { box.classList.remove('open'); q.blur(); } };
  box.addEventListener('click', (e) => { if (e.target.closest('a')) { q.value = ''; box.classList.remove('open'); q.blur(); } });
  addEventListener('keydown', (e) => { if ((e.metaKey || e.ctrlKey) && e.code === 'KeyK') { e.preventDefault(); q.focus(); } });
}

/* ---------- публикация: значок в шапке ---------- */
let stT, waiting = false;
const busy = (s) => s && (s.state === 'building' || (s.pending && s.state !== 'none'));
async function status(loop = true) {
  try {
    const s = STATUS = await api('status');
    const b = busy(s);
    $('#pubBtn').innerHTML = I('rocket') + `<span class="dot-ok${b ? ' busy' : s.state === 'error' ? ' err' : ''}"></span>`;
    $('#pubBtn').title = b ? 'Сайт обновляется' : s.state === 'error' ? 'Последнее обновление не прошло' : 'Сайт обновлён';
    if (waiting && !b) { waiting = false; if (s.state === 'error') toast('Сайт не обновился: ' + s.msg, true); else if (s.state === 'ok') toast('Готово, изменения на сайте'); if (ROUTE === 'articles') arts(true).then(() => ROUTE === 'articles' && drawList()); }
    if (ROUTE === 'publish') drawStatus();
  } catch { /* попробуем в следующий раз */ }
  if (loop) { clearTimeout(stT); stT = setTimeout(status, busy(STATUS) ? 3000 : 60000); }
}
const published = () => { waiting = true; setTimeout(status, 1200); };

/* ================= Аналитика ================= */
const PRE = [['today', 'Сегодня', () => [today(), today()]], ['7', '7 дней', () => [shift(today(), -6), today()]], ['30', '30 дней', () => [shift(today(), -29), today()]], ['month', 'Этот месяц', () => [today().slice(0, 8) + '01', today()]], ['90', '90 дней', () => [shift(today(), -89), today()]], ['own', 'Свои даты', null]];
const A = { pre: store.get('a_pre', '30'), from: '', to: '', metric: 'visits', d: null, all: false, bar: null };
const GROUPS = [['Поиск', 'c1'], ['Соцсети', 'c2'], ['Нейросети', 'c3'], ['Другие сайты', 'c4'], ['Метки UTM', 'c5'], ['Прямые заходы', 'c0']];
const GOALS = { telegram: 'Переход в Telegram', app_open: 'Открыли приложение', company_site: 'Перешли на сайт компании', social: 'Перешли в YouTube или Instagram', copy_prompt: 'Скопировали промпт' };
const DEV = { m: 'Телефоны', d: 'Компьютеры', t: 'Планшеты' };
const ZONE = { Tashkent: 'Узбекистан', Samarkand: 'Узбекистан', Moscow: 'Россия, Москва', Yekaterinburg: 'Россия, Урал', Novosibirsk: 'Россия, Сибирь', Krasnoyarsk: 'Россия, Сибирь', Omsk: 'Россия, Сибирь', Samara: 'Россия, Поволжье', Almaty: 'Казахстан', Qyzylorda: 'Казахстан', Aqtau: 'Казахстан', Aqtobe: 'Казахстан', Bishkek: 'Кыргызстан', Dushanbe: 'Таджикистан', Ashgabat: 'Туркменистан', Yerevan: 'Армения', Tbilisi: 'Грузия', Baku: 'Азербайджан', Minsk: 'Беларусь', Kiev: 'Украина', Kyiv: 'Украина', Istanbul: 'Турция', Dubai: 'ОАЭ', Berlin: 'Германия', London: 'Великобритания', Warsaw: 'Польша', New_York: 'США', Los_Angeles: 'США', Chicago: 'США' };
const zone = (z) => { const c = z.split('/').pop(); return ZONE[c] || (z === '—' || !z ? 'Не определено' : c.replace(/_/g, ' ')); };
const PAGES = { '/': 'Главная', '/blog/': 'Блог', '/companies/': 'Мои компании', '/path/': 'Мой путь', '/materials/': 'Полезные материалы', '/app/': 'Приложение', '/contact/': 'Связь', '/lessons/': 'Курс «Карьера в digital»' };
const pageName = (p) => PAGES[p] || (ARTS || []).find((a) => a.url === p)?.title || p;
function delta(cur, prev, lower) {
  if (prev == null) return '';
  if (!prev) return cur ? '<span class="pill up">новое</span>' : '<span class="pill flat">0%</span>';
  const d = (cur - prev) / prev * 100, good = lower ? d < 0 : d > 0;
  return `<span class="pill ${Math.abs(d) < 0.05 ? 'flat' : good ? 'up' : 'down'}">${Math.abs(d) < 0.05 ? '' : I(d > 0 ? 'up' : 'dn', 14, 2.2)}${dec(Math.abs(d))}%</span>`;
}
function pix(series) {
  const n = Math.min(11, series.length), b = Array(n).fill(0); series.forEach((v, i) => { b[Math.min(n - 1, Math.floor(i / series.length * n))] += v; });
  const mx = Math.max(...b, 1);
  return `<div class="pix" aria-hidden="true">${b.map((v, i) => `<div class="col">${Array.from({ length: Math.max(1, Math.round(v / mx * 6)) }, () => `<i style="background:var(--green);opacity:${(0.28 + 0.72 * (n > 1 ? i / (n - 1) : 1)).toFixed(2)}"></i>`).join('')}</div>`).join('')}</div>`;
}
const kpi = (title, icon, val, prev, pill, series) => `<section class="card kpi"><div class="card-h"><span class="ic-circle">${I(icon, 21)}</span><h3 class="grow">${title}</h3></div><div class="kpi-mid"><div class="kpi-val">${val}</div>${pix(series)}</div><div class="kpi-foot">${prev != null ? `<span>Было: <b>${prev}</b></span>${pill}` : '<span>Сравнить пока не с чем</span>'}</div></section>`;

async function analytics(fresh) {
  const pre = PRE.find((p) => p[0] === A.pre) || PRE[2];
  if (pre[2]) [A.from, A.to] = pre[2](); else if (!A.from) [A.from, A.to] = [shift(today(), -29), today()];
  if (A.d) $('#view').classList.add('wait');
  const [d] = await Promise.all([api('stats', undefined, { from: A.from, to: A.to }), arts(fresh)]);
  if (ROUTE !== '') return;
  A.d = d; A.bar = null; drawAnalytics();
}
function drawAnalytics() {
  const d = A.d, t = d.total, p = d.prev?.total, days = d.days.length, none = !d.first;
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0) || 1;
  const gs = GROUPS.map(([n, c]) => [n, c, d.groups[n] || 0]).filter((g) => g[2]), gt = sum(d.groups);
  const rows = (o, name = (x) => x, n = 6) => { const tot = sum(o), L = Object.entries(o).slice(0, n); return L.map(([k, v]) => `<div class="lrow"><span>${esc(name(k))}</span><span class="r"><b>${num(v)}</b><span class="pct">${Math.round(v / tot * 100)}%</span></span></div>`).join(''); };
  const places = Object.entries(d.places).reduce((o, [z, n]) => { const k = zone(z); o[k] = (o[k] || 0) + n; return o; }, {});
  const sorted = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]));
  const list = A.all ? d.pages : d.pages.slice(0, 10), mx = d.pages[0]?.views || 1;
  const mpc = d.month.visits / d.month.goal * 100, pace = d.month.visits / d.month.day * d.month.of;
  view(head('Аналитика сайта', `Посещения agasiarakelyan.com по времени Ташкента. Ваши заходы из этого браузера не считаются.${d.online ? ` Сейчас на сайте: ${d.online}.` : ''}`, `<button class="btn" id="rf">${I('refresh', 18)}Обновить</button><button class="btn" id="csv">${I('download', 18)}Скачать CSV</button>`)
  + `<section class="card pcard"><div class="pbar"><span class="pbar-l">Период</span>${PRE.map(([k, n]) => `<button class="chip${A.pre === k ? ' on' : ''}" data-pre="${k}"${A.pre === k ? ' aria-pressed="true"' : ''}>${k === 'own' ? I('calendar', 17) : ''}${n}</button>`).join('')}</div>
    ${A.pre === 'own' ? `<div class="rng" style="margin-top:12px"><input class="input" type="date" id="d1" value="${A.from}" max="${today()}" aria-label="С"><span class="muted">по</span><input class="input" type="date" id="d2" value="${A.to}" max="${today()}" aria-label="По"><button class="btn primary sm" id="dgo">Показать</button></div>` : ''}
    <div class="pinfo">Период: <b>${fD(A.from)}${days > 1 ? ' по ' + fD(A.to) : ''}</b>, ${days} ${plural(days, 'день', 'дня', 'дней')}.${none ? '' : ` Счётчик работает с ${fD(d.first)}.`}${t.visits ? ` Отказы ${dec(t.bounce)}%, страниц за визит ${String(t.depth).replace('.', ',')}, новых посетителей ${num(t.new)}.` : ''}</div></section>`
  + (none ? `<section class="card">${empty('bars', 'Посещений пока нет', 'Счётчик включён. Первые цифры появятся, как только на сайт зайдут люди. Ваши заходы из этого браузера сюда не попадают.')}</section>` : `
  <div class="grid kpis">${kpi('Посетители', 'users', num(t.people), p && num(p.people), p && delta(t.people, p.people), d.days.map((x) => x.people))}${kpi('Визиты', 'trend', num(t.visits), p && num(p.visits), p && delta(t.visits, p.visits), d.days.map((x) => x.visits))}${kpi('Просмотры', 'eye', num(t.views), p && num(p.views), p && delta(t.views, p.views), d.days.map((x) => x.views))}
  <section class="card kpi"><div class="card-h"><span class="ic-circle">${I('clock', 21)}</span><h3 class="grow">Время на визит</h3></div><div class="kpi-mid"><div class="kpi-val">${t.time < 60 ? t.time + '<small>с</small>' : `${Math.floor(t.time / 60)}<small>мин</small> ${t.time % 60}<small>с</small>`}</div></div><div class="kpi-foot">${p ? `<span>Было: <b>${fSec(p.time)}</b></span>${delta(t.time, p.time)}` : '<span>Сравнить пока не с чем</span>'}</div></section></div>
  <div class="grid row-2">
    <section class="card goal">${cardHead('bars', 'Визиты по месяцам', 'И цель на этот месяц')}<div class="val-row"><div class="big-val">${num(d.month.visits)} <small>из ${num(d.month.goal)}</small></div><span class="pill ${mpc >= d.month.day / d.month.of * 100 ? 'up' : 'flat'}">${dec(mpc)}%</span></div><div class="track" role="img" aria-label="Выполнено ${dec(mpc)}% цели"><i style="width:${Math.min(100, mpc)}%"></i></div><p>${d.month.day < 5 ? 'Месяц только начался, прогноз появится через несколько дней.' : `При таком темпе к концу месяца выйдет около ${num(pace)} ${plural(Math.round(pace), 'визит', 'визита', 'визитов')}.`}</p><div class="chart" id="barChart" style="height:210px;margin-top:10px"></div></section>
    <section class="card">${cardHead('trend', 'Динамика', '', `<div class="seg sm" id="metric">${[['people', 'Посетители'], ['visits', 'Визиты'], ['views', 'Просмотры']].map(([k, n]) => `<button data-m="${k}"${A.metric === k ? ' class="on"' : ''}>${n}</button>`).join('')}</div>`)}<div class="val-row"><div class="legend" style="margin-left:0"><span><i style="background:var(--green)"></i>${fS(A.from)}${days > 1 ? ' – ' + fS(A.to) : ''}</span>${d.prev ? `<span><i style="background:var(--green-prev)"></i>${fS(shift(A.from, -days))}${days > 1 ? ' – ' + fS(shift(A.from, -1)) : ''}</span>` : ''}</div></div><div class="chart" id="lineChart" style="height:320px"></div></section></div>
  <div class="grid row-3">
    <section class="card">${cardHead('globe', 'Откуда приходят', 'Визиты по источникам')}${gs.length ? `<div class="segbar" role="img" aria-label="Доли источников">${gs.map(([, c, v]) => `<i style="width:${v / gt * 100}%;background:var(--${c})"></i>`).join('')}</div>${gs.map(([n, c, v]) => `<div class="lrow"><i class="dotc" style="background:var(--${c})"></i><span>${n}</span><span class="r"><b>${num(v)}</b><span class="pct">${Math.round(v / gt * 100)}%</span></span></div>`).join('')}` : '<p class="muted">За этот период визитов нет.</p>'}</section>
    <section class="card">${cardHead('link', 'Сайты и сервисы', 'Кто приводит людей')}${rows(Object.fromEntries(Object.entries(d.sources).map(([k, v]) => [k.split('|')[1], v])), undefined, 8) || '<p class="muted">Пока пусто.</p>'}</section>
    <section class="card">${cardHead('hand', 'Что нажимают', 'Полезные действия')}${Object.keys(GOALS).map((k) => `<div class="lrow"><span>${GOALS[k]}</span><span class="r"><b>${num(d.goals[k] || 0)}</b></span></div>`).join('')}</section></div>
  <section class="card tcard">${cardHead('file', 'Популярные страницы', 'Что читают за выбранный период')}<div class="tscroll"><table><thead><tr><th>Страница</th><th class="num">Просмотры</th><th class="num">Посетители</th><th class="num">Вошли с неё</th><th class="num">Время</th><th></th></tr></thead><tbody>${list.map((x) => `<tr><td><div class="atitle" style="display:block"><b>${esc(pageName(x.p))}</b><small>${esc(x.p)}</small><span class="pagebar"><i style="width:${Math.max(2, x.views / mx * 100)}%"></i></span></div></td><td class="num">${num(x.views)}</td><td class="num">${num(x.people)}</td><td class="num">${num(x.entry)}</td><td class="num">${fSec(x.time)}</td><td><a class="round-btn" href="${esc(x.p)}" target="_blank" aria-label="Открыть страницу">${I('ur', 18)}</a></td></tr>`).join('') || '<tr><td colspan="6" class="muted">За этот период просмотров нет</td></tr>'}</tbody></table></div>${d.pages.length > 10 ? `<div class="tfoot"><span>Всего страниц: ${d.pages.length}</span><button class="btn sm" id="allp">${A.all ? 'Показать первые 10' : 'Показать все'}</button></div>` : '<div style="height:12px"></div>'}</section>
  <div class="grid row-3"><section class="card">${cardHead('phone', 'Устройства', '')}${rows(d.devices, (k) => DEV[k] || 'Не определено') || '<p class="muted">Пока пусто.</p>'}</section><section class="card">${cardHead('search', 'Браузеры', '')}${rows(d.browsers) || '<p class="muted">Пока пусто.</p>'}</section><section class="card">${cardHead('home', 'География', 'По часовому поясу устройства')}${rows(sorted(places)) || '<p class="muted">Пока пусто.</p>'}</section></div>`));
  $('#rf').onclick = () => analytics(true).then(() => toast('Данные обновлены')).catch(oops);
  $('#csv').onclick = csv;
  $$('[data-pre]').forEach((b) => { b.onclick = () => { A.pre = b.dataset.pre; store.set('a_pre', A.pre); if (A.pre === 'own') drawAnalytics(); else analytics().catch(oops); }; });
  if ($('#dgo')) $('#dgo').onclick = () => { const a = $('#d1').value, b = $('#d2').value; if (!a || !b) return toast('Выберите обе даты', true); [A.from, A.to] = a <= b ? [a, b] : [b, a]; analytics().catch(oops); };
  if ($('#allp')) $('#allp').onclick = () => { A.all = !A.all; const y = scrollY; drawAnalytics(); scrollTo(0, y); };
  if (none) return;
  $('#metric').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; A.metric = b.dataset.m; $$('#metric button').forEach((x) => x.classList.toggle('on', x === b)); drawLine(); };
  drawBars(); drawLine();
}
function nice(max, count = 4) { if (!(max > 0)) max = 1; const raw = Math.max(max / count, 0.25), p = 10 ** Math.floor(Math.log10(raw)), m = raw / p, step = Math.max(1, (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p), n = Math.max(1, Math.ceil(max / step - 1e-9)); return { top: step * n, step, n }; }
const tick = (v) => (v >= 1e6 ? dec(v / 1e6) + ' млн' : v >= 1e4 ? dec(v / 1e3) + ' тыс' : num(v));
const yAxis = (sc, y, pl, W, pr) => Array.from({ length: sc.n + 1 }, (_, i) => { const v = sc.step * i, yy = y(v).toFixed(1); return `<line class="gridline" x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}"/><text class="axis" x="0" y="${+yy + 4}">${tick(v)}</text>`; }).join('');
function smooth(pts, lo, hi) { let d = `M${pts[0].map((v) => v.toFixed(1))}`; const c = (y) => Math.max(lo, Math.min(hi, y)); for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${c(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${c(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`; } return d; }
function drawBars() {
  const host = $('#barChart'); if (!host || !A.d?.months) return;
  const data = A.d.months, n = data.length, W = host.clientWidth, H = host.clientHeight, pl = 46, pr = 4, pt = 42, pb = 28;
  const sc = nice(Math.max(...data.map((d) => d.visits), 1), 3), y = (v) => pt + (1 - v / sc.top) * (H - pt - pb), slot = (W - pl - pr) / n, bw = Math.min(52, slot * 0.68);
  if (A.bar == null) A.bar = n - 1;
  let bars = '', hits = '';
  data.forEach((d, i) => {
    const x = pl + slot * i + (slot - bw) / 2, h = d.visits ? Math.max(4, H - pb - y(d.visits)) : 2, r = Math.min(8, h / 2);
    bars += `<path class="${i === A.bar ? 'bar-a' : 'bar-h'}" d="M${x} ${H - pb}v${-(h - r)}q0 ${-r} ${r} ${-r}h${bw - 2 * r}q${r} 0 ${r} ${r}v${h - r}z"/><text class="axis" x="${x + bw / 2}" y="${H - 6}" text-anchor="middle">${MONF[+d.m.slice(5) - 1].slice(0, 3)}</text>`;
    hits += `<rect data-i="${i}" x="${pl + slot * i}" y="0" width="${slot}" height="${H - pb}" fill="transparent"/>`;
  });
  const a = data[A.bar], ax = pl + slot * A.bar + slot / 2, lbl = num(a.visits), lw = lbl.length * 8.4 + 22, tx = Math.max(pl + lw / 2, Math.min(W - lw / 2, ax)), ty = Math.max(2, y(a.visits) - 40);
  host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(data.map((d) => `${MONF[+d.m.slice(5) - 1]}: ${d.visits}`).join(', '))}"><defs><pattern id="hatchPat" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" style="fill:var(--hatch)"/><line x1="0" y1="0" x2="0" y2="7" style="stroke:var(--hatch-line);stroke-width:3"/></pattern></defs>${yAxis(sc, y, pl, W, pr)}${bars}<g pointer-events="none"><rect x="${tx - lw / 2}" y="${ty}" width="${lw}" height="30" rx="9" style="fill:var(--tooltip)"/><text x="${tx}" y="${ty + 20}" text-anchor="middle" style="fill:var(--tooltip-ink);font-size:14px;font-weight:500">${lbl}</text></g>${hits}</svg>`;
  $$('rect[data-i]', host).forEach((r) => { const go = () => { if (A.bar !== +r.dataset.i) { A.bar = +r.dataset.i; drawBars(); } }; r.onmouseenter = go; r.onclick = go; });
}
function drawLine() {
  const host = $('#lineChart'); if (!host || !A.d) return;
  const C = A.d.days, P = A.d.prev?.days || [], cur = C.map((d) => d[A.metric]), pv = P.map((d) => d[A.metric]), n = cur.length;
  const W = host.clientWidth, H = host.clientHeight, pl = 46, pr = 10, pt = 12, pb = 30, sc = nice(Math.max(...cur, ...pv, 1)), name = { people: 'Посетители', visits: 'Визиты', views: 'Просмотры' }[A.metric];
  const x = (i) => (n < 2 ? pl + (W - pl - pr) / 2 : pl + i * (W - pl - pr) / (n - 1)), y = (v) => pt + (1 - v / sc.top) * (H - pt - pb), L = Math.min(n, Math.max(2, Math.floor((W - pl) / 74)));
  let xl = ''; for (let k = 0; k < L; k++) { const i = L < 2 ? 0 : Math.round(k * (n - 1) / (L - 1)); xl += `<line class="vgrid" x1="${x(i)}" x2="${x(i)}" y1="${pt}" y2="${H - pb}"/><text class="axis" x="${x(i)}" y="${H - 6}" text-anchor="${n === 1 ? 'middle' : k === 0 ? 'start' : k === L - 1 ? 'end' : 'middle'}">${fS(C[i].d)}</text>`; }
  const pc = cur.map((v, i) => [x(i), y(v)]), pp = pv.map((v, i) => [x(i), y(v)]), dc = smooth(pc, pt, H - pb);
  host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${name} по дням, всего за период ${num(cur.reduce((a, b) => a + b, 0))}"><defs><linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--green);stop-opacity:.18"/><stop offset="1" style="stop-color:var(--green);stop-opacity:0"/></linearGradient></defs>${yAxis(sc, y, pl, W, pr)}${xl}${n > 1 ? `<path d="${dc} L${x(n - 1)},${H - pb} L${x(0)},${H - pb} Z" fill="url(#areaG)"/>` : ''}${pp.length > 1 ? `<path class="line-prev" d="${smooth(pp, pt, H - pb)}"/>` : ''}${n > 1 ? `<path class="line-cur" d="${dc}"/>` : `<circle cx="${x(0)}" cy="${y(cur[0])}" r="6" style="fill:var(--green)"/>`}<g class="cg" style="display:none"><line class="cursor-line" y1="${pt}" y2="${H - pb}"/><circle class="c-dot p" r="5" style="stroke:var(--green-prev)"/><circle class="c-dot c" r="5.5" style="stroke:var(--green)"/></g><rect class="hit" x="${pl - 10}" y="0" width="${W - pl + 10}" height="${H}" fill="transparent"/></svg><div class="ctip"></div>`;
  const hit = $('.hit', host), g = $('.cg', host), tip = $('.ctip', host), ln = $('line', g), cd = $('.c', g), pd = $('.p', g);
  const show = (e) => {
    const cx = (e.touches ? e.touches[0].clientX : e.clientX) - host.getBoundingClientRect().left, i = n < 2 ? 0 : Math.max(0, Math.min(n - 1, Math.round((cx - pl) / ((W - pl - pr) / (n - 1)))));
    g.style.display = ''; ln.setAttribute('x1', x(i)); ln.setAttribute('x2', x(i)); cd.setAttribute('cx', x(i)); cd.setAttribute('cy', y(cur[i])); pd.style.display = pv[i] == null ? 'none' : ''; if (pv[i] != null) { pd.setAttribute('cx', x(i)); pd.setAttribute('cy', y(pv[i])); }
    tip.innerHTML = `<div class="ctip-h">${name}</div><div class="ctip-r cur"><span>${fS(C[i].d)}</span><b>${num(cur[i])}</b></div>${pv[i] != null ? `<div class="ctip-r prev"><span>${fS(P[i].d)}</span><span>${num(pv[i])}</span></div>` : ''}`;
    const tw = tip.offsetWidth; let lx = x(i) + 16; if (lx + tw > W) lx = x(i) - tw - 16; tip.style.left = Math.max(0, lx) + 'px'; tip.style.top = Math.max(0, Math.min(y(cur[i]) - 30, H - 120)) + 'px'; tip.classList.add('on');
  };
  hit.onmousemove = show; hit.addEventListener('touchstart', show, { passive: true }); hit.addEventListener('touchmove', show, { passive: true }); hit.onmouseleave = () => { g.style.display = 'none'; tip.classList.remove('on'); };
}
function csv() {
  const d = A.d, q = (s) => { s = String(s); if (/^[=+\-@\t]/.test(s)) s = "'" + s; return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const rows = [['Дата', 'Посетители', 'Визиты', 'Просмотры'], ...d.days.map((x) => [fD(x.d), x.people, x.visits, x.views]), [], ['Страница', 'Адрес', 'Просмотры', 'Посетители', 'Вошли с неё', 'Время, сек'], ...d.pages.map((x) => [pageName(x.p), x.p, x.views, x.people, x.entry, x.time]), [], ['Источник', 'Визиты'], ...Object.entries(d.sources).map(([k, v]) => [k.replace('|', ': '), v])];
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map((r) => r.map(q).join(';')).join('\r\n')], { type: 'text/csv' })); a.download = `posescheniya-${A.from}-${A.to}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ================= Статьи ================= */
const ST = { live: ['На сайте', 'green', 'check'], draft: ['Черновик', 'gray', 'edit'], planned: ['Запланирована', 'amber', 'clock'], hidden: ['Убрана с сайта', 'red', 'eyeoff'] };
const badge = (s) => `<span class="badge-s ${ST[s][1]}">${I(ST[s][2], 15, 2)}${ST[s][0]}</span>`;
const L = { tab: 'all', q: '', cat: '', page: 1, sort: 'date', views: null };
async function articles() {
  const [, v] = await Promise.all([arts(true), api('views')]); L.views = v;
  if (ROUTE !== 'articles') return;
  view(head('Статьи', 'Пишите и правьте статьи. После публикации сайт обновляется сам примерно за полминуты.', `<a class="btn primary" href="#/new">${I('plus', 18)}Новая статья</a>`)
    + `<section class="card tcard"><div class="tabs" id="tabs"></div><div class="toolbar"><div class="search">${I('search', 18)}<input class="input" id="lq" placeholder="Найти статью" value="${esc(L.q)}" aria-label="Найти статью"></div><select class="select" id="lc" aria-label="Рубрика"><option value="">Все рубрики</option>${CFG.cats.map((c) => `<option${L.cat === c ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select><div class="sp"></div><select class="select" id="ls" aria-label="Порядок"><option value="date">Сначала новые</option><option value="views"${L.sort === 'views' ? ' selected' : ''}>Сначала популярные</option></select></div><div id="lt"></div></section>`);
  $('#lq').oninput = (e) => { L.q = e.target.value; L.page = 1; drawList(); }; $('#lc').onchange = (e) => { L.cat = e.target.value; L.page = 1; drawList(); }; $('#ls').onchange = (e) => { L.sort = e.target.value; L.page = 1; drawList(); };
  drawList();
}
function drawList() {
  const T = [['all', 'Все', () => true], ['live', 'На сайте', (a) => a.state === 'live' && a.kind === 'article'], ['draft', 'Черновики', (a) => a.state === 'draft'], ['planned', 'Запланированы', (a) => a.state === 'planned'], ['hidden', 'Убраны', (a) => a.state === 'hidden'], ['note', 'Старые заметки', (a) => a.kind === 'note']];
  $('#tabs').innerHTML = T.map(([k, n, f]) => `<button data-t="${k}"${L.tab === k ? ' class="on"' : ''}>${n}<span class="n">${ARTS.filter(f).length}</span></button>`).join('');
  $('#tabs').onclick = (e) => { const b = e.target.closest('button'); if (b) { L.tab = b.dataset.t; L.page = 1; drawList(); } };
  const s = L.q.trim().toLowerCase(), vw = (a) => L.views[a.url] || 0;
  let R = ARTS.filter(T.find((t) => t[0] === L.tab)[2]).filter((a) => (!L.cat || a.cat === L.cat) && (!s || (a.title + ' ' + a.slug + ' ' + (a.tag || '')).toLowerCase().includes(s)));
  if (L.sort === 'views') R = [...R].sort((a, b) => vw(b) - vw(a));
  const per = 15, pages = Math.max(1, Math.ceil(R.length / per)); L.page = Math.min(L.page, pages);
  $('#lt').innerHTML = R.length ? `<div class="tscroll"><table><thead><tr><th>Статья</th><th>Рубрика</th><th>Дата</th><th class="num">Просмотры, 30 дней</th><th>Состояние</th><th></th></tr></thead><tbody>${R.slice((L.page - 1) * per, L.page * per).map((a) => `<tr class="click" data-s="${esc(a.slug)}"><td><div class="atitle">${a.cover ? `<img class="thumb" src="${esc(a.cover)}" alt="" loading="lazy">` : `<span class="thumb">${I('image', 18)}</span>`}<div style="min-width:0"><b>${esc(a.title)}</b><small>${esc(a.url)}</small></div></div></td><td><span class="tag">${esc(a.cat)}</span></td><td>${a.date ? fD(a.date) : ''}</td><td class="num">${num(vw(a))}</td><td>${badge(a.state)}</td><td><div style="display:flex;gap:6px;justify-content:flex-end">${a.state === 'live' ? `<a class="round-btn" href="${esc(a.url)}" target="_blank" aria-label="Открыть на сайте" title="Открыть на сайте">${I('ur', 18)}</a>` : ''}<button class="round-btn" data-h="${esc(a.slug)}" aria-label="${a.state === 'hidden' ? 'Вернуть на сайт' : 'Убрать с сайта'}" title="${a.state === 'hidden' ? 'Вернуть на сайт' : 'Убрать с сайта'}"${a.state === 'draft' ? ' hidden' : ''}>${I(a.state === 'hidden' ? 'eye' : 'eyeoff', 18)}</button></div></td></tr>`).join('')}</tbody></table></div>
    <div class="tfoot"><span>${R.length} ${plural(R.length, 'страница', 'страницы', 'страниц')}</span>${pages > 1 ? `<div class="pager"><button data-p="${L.page - 1}" aria-label="Назад"${L.page === 1 ? ' disabled' : ''}>${I('left', 16)}</button>${Array.from({ length: pages }, (_, i) => `<button data-p="${i + 1}"${i + 1 === L.page ? ' class="on"' : ''}>${i + 1}</button>`).join('')}<button data-p="${L.page + 1}" aria-label="Вперёд"${L.page === pages ? ' disabled' : ''}>${I('right', 16)}</button></div>` : ''}</div>` : empty('news', 'Ничего не нашлось', L.tab === 'draft' ? 'Черновиков нет.' : 'Измените поиск или рубрику.', `<a class="btn primary" href="#/new">${I('plus', 18)}Новая статья</a>`);
  $('#lt').onclick = (e) => {
    const p = e.target.closest('[data-p]'), h = e.target.closest('[data-h]'), tr = e.target.closest('tr[data-s]');
    if (p) { L.page = +p.dataset.p; drawList(); return; }
    if (h) { const a = ARTS.find((x) => x.slug === h.dataset.h); return toggleHide(a); }
    if (e.target.closest('a') || !tr) return;
    const a = ARTS.find((x) => x.slug === tr.dataset.s);
    if (a.kind === 'note') return modal(`<div class="m-b"><h2>${esc(a.title)}</h2><p>Это заметка со старого сайта. Её можно открыть или убрать с сайта. Текст заметок здесь не меняется.</p></div><div class="m-f"><button class="btn" data-hide>${a.state === 'hidden' ? 'Вернуть на сайт' : 'Убрать с сайта'}</button>${a.state === 'hidden' ? '<button class="btn" data-close>Закрыть</button>' : `<a class="btn primary" data-main href="${esc(a.url)}" target="_blank">Открыть</a>`}</div>`, (m, close) => { $('[data-hide]', m).onclick = () => { close(); toggleHide(a); }; });
    location.hash = '#/article/' + a.slug;
  };
}
async function toggleHide(a) {
  const on = a.state !== 'hidden';
  if (on && !(await ask('Убрать страницу с сайта?', `«${a.title}» исчезнет с сайта и из карты для поиска. Текст останется в админке, вернуть можно в любой момент.`, 'Убрать с сайта', true))) return;
  try { await api('hide', { slug: a.slug, on }); await arts(true); published(); toast(on ? 'Убираем с сайта' : 'Возвращаем на сайт'); if (ROUTE === 'articles') drawList(); else if (ROUTE === 'article') route(); } catch (e) { oops(e); }
}

/* ================= Обложка: тот же рисунок, что у готовых статей ================= */
async function drawCover(cv, slug, cat, text) {
  try { await Promise.all([document.fonts.load('500 96px "Inter Tight"', 'Абв Abc'), document.fonts.load('400 22px "Inter Tight"', 'Абв Abc')]); } catch { /* возьмём запасной шрифт */ }
  cv.width = 1200; cv.height = 675; const c = cv.getContext('2d');
  let s = 2166136261; for (const ch of slug) s = Math.imul(s ^ ch.charCodeAt(0), 16777619);
  const R = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; R(); R();
  const P = { 'Нейросети': ['#141516', '#fff', ['#ff5a1f', '#ecebe7', '#33363b', '#ff5a1f']], 'Маркетинг и реклама': ['#ff5a1f', '#fff', ['#141516', '#ecebe7', '#ff8a5c', '#141516']], 'SEO и GEO': ['#ecebe7', '#141516', ['#ff5a1f', '#141516', '#cfcdc6', '#141516']], 'Работа и карьера': ['#17264a', '#fff', ['#ff5a1f', '#ecebe7', '#2f4a8c', '#8fb0ff']] }[cat] || ['#141516', '#fff', ['#ff5a1f', '#ecebe7', '#33363b', '#ff5a1f']];
  c.fillStyle = P[0]; c.fillRect(0, 0, 1200, 675);
  const T = 135, h = T / 2, pick = () => P[2][Math.floor(R() * 4)];
  for (let y = 0; y < 5; y++) for (let x = 0; x < 4; x++) {
    const col = pick(), k = Math.floor(R() * 9), q = Math.floor(R() * 4); let c2 = pick(); if (c2 === col) c2 = P[0];
    if (k === 0) continue;
    c.save(); c.translate(660 + x * T + h, y * T + h); if ([1, 2, 5, 6, 7].includes(k)) c.rotate(q * Math.PI / 2); c.translate(-h, -h); c.fillStyle = col;
    const path = (d) => c.fill(new Path2D(d)), dot = (X, Y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); };
    if (k <= 2) path(`M0 0h${T}a${T} ${T} 0 0 1 ${-T} ${T}z`); else if (k === 3) dot(h, h, h, col); else if (k === 4) { c.fillRect(0, 0, T, T); dot(h, h, T / 4, c2); }
    else if (k === 5) { path(`M0 ${h}a${h} ${h} 0 0 1 ${T} 0z`); c.fillStyle = c2; path(`M0 ${T}a${h} ${h} 0 0 1 ${T} 0z`); } else if (k === 6) for (let i = 0; i < 4; i++) c.fillRect(0, i * T / 4, T, T / 8);
    else if (k === 7) path(`M0 0L${T} ${T}H0z`); else for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) dot(T / 6 + i * T / 3, T / 6 + j * T / 3, T / 11, col);
    c.restore();
  }
  const F = (w, z) => { c.font = `${w} ${z}px "Inter Tight","Helvetica Neue",Arial,sans-serif`; if ('letterSpacing' in c) c.letterSpacing = w === 500 ? `${-0.045 * z}px` : '0px'; };
  c.fillStyle = P[1]; c.textBaseline = 'alphabetic'; c.globalAlpha = 0.75; F(400, 22); c.fillText(cat || 'Рубрика', 56, 72); c.fillText('agasiarakelyan.com', 56, 620); c.globalAlpha = 1;
  const n = text.length, words = text.split(/\s+/).filter(Boolean); let z = n < 22 ? 96 : n < 34 ? 80 : n < 50 ? 68 : 58, lines;
  for (; ; z -= 3) { F(500, z); lines = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > 564 && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); if (z < 30 || (lines.length * z < 440 && lines.every((l) => c.measureText(l).width <= 564))) break; }
  const lh = z * 0.98; lines.forEach((l, i) => c.fillText(l, 54, 337 - lines.length * lh / 2 + lh * i + z * 0.84));
}

/* ================= Редактор ================= */
const SNIP = {
  h2: ['\n## ', 'Заголовок раздела', '\n'], h3: ['\n### ', 'Подзаголовок', '\n'], b: ['**', 'важное', '**'], i: ['*', 'слово', '*'], a: ['[', 'текст ссылки', '](https://)'],
  ul: ['\n- ', 'первый пункт', '\n- второй пункт\n'], ol: ['\n1. ', 'первый шаг', '\n2. второй шаг\n'], q: ['\n> ', 'цитата', '\n'],
  table: ['\n| ', 'Что сравниваем', ' | Вариант 1 | Вариант 2 |\n| --- | --- | --- |\n| Цена | 100 | 200 |\n| Срок | 1 день | 3 дня |\n'], prompt: ['\n:::prompt ', 'Название промпта', '\nТекст промпта, который читатель скопирует одной кнопкой.\n:::\n'],
  tip: ['\n:::tip ', 'Совет', '\nКороткий полезный совет.\n:::\n'], warn: ['\n:::warn ', 'Осторожно', '\nО чём предупредить читателя.\n:::\n'], check: ['\n:::check ', 'Проверьте себя', '\n- первый пункт\n- второй пункт\n:::\n'],
  steps: ['\n:::steps ', 'Как это работает', '\nПервый шаг | что сделать\nВторой шаг | что сделать\nТретий шаг | что получится\n:::\n'], bars: ['\n:::bars ', 'Сколько стоит | тыс. сум', '\nВариант 1 | 120\nВариант 2 | 80\nВариант 3 | 45\n:::\n'],
  faq: ['\n## Частые вопросы\n\n### ', 'Вопрос читателя?', '\nКороткий ответ.\n\n### Второй вопрос?\nКороткий ответ.\n'],
};
const slugify = (s) => { const m = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' }; return s.toLowerCase().replace(/[а-яё]/g, (c) => m[c]).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, ''); };
async function editor(slug) {
  const isNew = !slug, key = 'draft:' + (slug || 'new');
  const a = isNew ? { title: '', lead: '', body: '', cat: CFG.cats[0], tag: '', date: today(), seotitle: '', description: '', covertext: '', slug: '', state: 'draft', cover: '' } : await api('article', undefined, { slug });
  if (!['article', 'new'].includes(ROUTE)) return;
  const live = a.state === 'live' || a.state === 'planned', hid = a.state === 'hidden';
  let dirty = false, own = a.coversrc === 'own', file = null, ownCover = a.cover && own ? a.cover.replace('a=cover', 'a=cover&big=1') : '', touchedSlug = !isNew, coverDirty = isNew || !a.cover;
  const TB = [['h2', 'Раздел', 'Заголовок раздела'], ['h3', 'Подраздел', 'Подзаголовок'], ['b', '<b>Ж</b>', 'Жирный'], ['i', '<i>К</i>', 'Курсив'], ['a', I('link', 17), 'Ссылка'], 0, ['ul', 'Список', 'Список с точками'], ['ol', '1. 2. 3.', 'Список с номерами'], ['q', '«»', 'Цитата'], ['table', 'Таблица', 'Таблица'], ['img', I('image', 17) + 'Картинка', 'Вставить картинку'], 0, ['prompt', 'Промпт', 'Блок с кнопкой «Скопировать»'], ['tip', 'Совет', 'Блок с советом'], ['warn', 'Внимание', 'Предупреждение'], ['check', 'Чек-лист', 'Список для проверки'], ['steps', 'Шаги', 'Схема по шагам'], ['bars', 'График', 'Сравнение полосками'], ['faq', 'Вопросы', 'Частые вопросы, их видит и поиск']];
  view(`<div class="page-head"><div><a class="crumbs" href="#/articles">${I('left', 16)}Все статьи</a><h1>${isNew ? 'Новая статья' : 'Правка статьи'}</h1></div><div class="actions">${isNew ? '' : badge(a.state)}${a.state === 'live' ? `<a class="btn" href="${esc(a.url)}" target="_blank">${I('ur', 18)}Открыть на сайте</a>` : ''}</div></div>
  <div id="restore"></div>
  <div class="ed"><section class="card"><textarea class="ed-title" id="e-title" rows="1" placeholder="Заголовок статьи" maxlength="200" aria-label="Заголовок">${esc(a.title)}</textarea><textarea class="ed-lead" id="e-lead" rows="1" placeholder="Короткое вступление: о чём статья и зачем её читать" maxlength="400" aria-label="Вступление">${esc(a.lead)}</textarea>
    <div class="ed-bar" id="bar">${TB.map((t) => (t ? `<button type="button" data-s="${t[0]}" title="${t[2]}" aria-label="${t[2]}">${t[1]}</button>` : '<span class="vr"></span>')).join('')}<div class="seg sm" id="mode"><button type="button" class="on" data-m="text">Текст</button><button type="button" data-m="prev">Просмотр</button></div></div>
    <textarea class="ed-text" id="e-body" placeholder="Пишите здесь. Кнопки сверху вставляют заголовки, списки, картинки и готовые блоки." aria-label="Текст статьи" spellcheck="true">${esc(a.body)}</textarea><iframe class="ed-prev" id="prev" sandbox="allow-same-origin" title="Просмотр статьи" hidden></iframe><div class="hint" id="len"></div></section>
  <div class="ed-side">
    <section class="card">${cardHead('rocket', 'Публикация')}<div class="form"><div class="field"><label for="e-date">Дата</label><input class="input" type="date" id="e-date" value="${esc(a.date)}"><div class="hint" id="when"></div></div><div class="stack"><button class="btn primary" id="pub">${I('check', 18)}<span></span></button><button class="btn" id="draft">${live || hid ? 'Убрать в черновики' : 'Сохранить черновик'}</button>${!isNew && a.state !== 'draft' ? `<button class="btn ghost" id="hide">${hid ? 'Вернуть на сайт' : 'Убрать с сайта'}</button>` : ''}${!isNew && !a.builtin ? '<button class="btn danger" id="del">Удалить статью</button>' : ''}</div><div class="err" id="e-err" role="alert"></div></div></section>
    <section class="card">${cardHead('image', 'Обложка')}<div class="form"><canvas class="cov" id="cv" hidden></canvas><img class="cov" id="ci" alt="Обложка" hidden><div class="field"><label for="e-ct">Текст на обложке <span class="cnt" id="ct-n"></span></label><input class="input" id="e-ct" value="${esc(a.covertext)}" maxlength="80" placeholder="Коротко, 2–5 слов"></div><div class="actions"><button class="btn sm" type="button" id="cup">${I('upload', 16)}Своя картинка</button><button class="btn sm" type="button" id="cauto">Нарисовать</button></div></div></section>
    <section class="card">${cardHead('file', 'Рубрика и адрес')}<div class="form"><div class="field"><label for="e-cat">Рубрика</label><select class="select" id="e-cat">${CFG.cats.map((c) => `<option${c === a.cat ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></div><div class="field"><label for="e-tag">Метка</label><input class="input" id="e-tag" value="${esc(a.tag)}" maxlength="40" placeholder="Например: Промпты"></div><div class="field"><label for="e-slug">Адрес страницы</label><div class="slugrow"><span>/blog/</span><input class="input" id="e-slug" value="${esc(a.slug)}"${isNew ? '' : ' disabled'} maxlength="80" spellcheck="false"></div><div class="hint">${isNew ? 'Составляется из заголовка. После сохранения адрес не меняется.' : 'Адрес не меняется, чтобы не потерять место в поиске.'}</div></div></div></section>
    <section class="card">${cardHead('search', 'Как видно в поиске')}<div class="form"><div class="snip"><small id="s-u"></small><b id="s-t"></b><p id="s-d"></p></div><div class="field"><label for="e-seo">Заголовок для поиска <span class="cnt" id="seo-n"></span></label><input class="input" id="e-seo" value="${esc(a.seotitle)}" maxlength="120" placeholder="Если пусто, возьмём заголовок статьи"></div><div class="field"><label for="e-desc">Описание для поиска <span class="cnt" id="desc-n"></span></label><textarea class="input" id="e-desc" maxlength="300" placeholder="Одно-два предложения: что человек узнает">${esc(a.description)}</textarea></div></div></section>
  </div></div><input type="file" id="cf" accept="image/*" hidden>`);
  const f = (id) => $('#e-' + id), grow = (t) => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }, body = f('body');
  const data = () => ({ slug: f('slug').value.trim(), title: f('title').value, lead: f('lead').value, body: body.value, cat: f('cat').value, tag: f('tag').value, date: f('date').value, covertext: f('ct').value, seotitle: f('seo').value, description: f('desc').value });
  const showCover = async () => {
    const auto = !own; $('#cv').hidden = !auto; $('#ci').hidden = auto;
    if (auto && !coverDirty && a.cover) { $('#cv').hidden = true; $('#ci').hidden = false; $('#ci').src = a.cover.includes('api.php') ? a.cover.replace('a=cover', 'a=cover&big=1') : a.cover.replace('cover-s.jpg', 'cover.jpg'); return; }
    if (auto) await drawCover($('#cv'), f('slug').value || 'novaya', f('cat').value, f('ct').value || f('title').value || 'Новая статья'); else $('#ci').src = file || ownCover;
  };
  const refresh = () => {
    const d = data(), cnt = (id, n, max) => { const e = $(id); e.textContent = `${n} из ${max}`; e.classList.toggle('bad', n > max); };
    const st = d.seotitle || d.title || 'Заголовок статьи'; cnt('#seo-n', (d.seotitle || d.title).length, 62); cnt('#desc-n', d.description.length, 160); cnt('#ct-n', d.covertext.length, 50);
    $('#s-u').textContent = 'agasiarakelyan.com › blog › ' + (d.slug || '…'); $('#s-t').textContent = st.length > 65 ? st.slice(0, 62) + '…' : st; $('#s-d').textContent = d.description || 'Здесь будет описание.';
    const late = d.date > today(); $('#when').textContent = late ? `Статья выйдет сама ${fD(d.date)}.` : ''; $('#pub span').textContent = late ? 'Запланировать' : a.state === 'live' ? 'Обновить на сайте' : 'Опубликовать';
    const len = d.body.replace(/\s+/g, ' ').length; $('#len').textContent = len ? `${num(len)} ${plural(len, 'знак', 'знака', 'знаков')}, читать около ${Math.max(1, Math.round(d.body.split(/\s+/).length / 180))} мин` : '';
  };
  let bt, ct;
  const change = (e) => {
    dirty = true; const id = e?.target?.id;
    if (id === 'e-title' && !touchedSlug) f('slug').value = slugify(f('title').value);
    if (id === 'e-slug') { touchedSlug = true; f('slug').value = f('slug').value.toLowerCase().replace(/[^a-z0-9-]/g, ''); }
    if (!own && ['e-ct', 'e-cat', 'e-title', 'e-slug'].includes(id) && (id !== 'e-title' || !f('ct').value || isNew)) { if (id !== 'e-title' || isNew) coverDirty = true; clearTimeout(ct); ct = setTimeout(showCover, 250); }
    if (['e-title', 'e-lead', 'e-body'].includes(id)) { const y = scrollY; grow(e.target); scrollTo(0, y); }
    refresh(); clearTimeout(bt); bt = setTimeout(() => store.set(key, { t: Date.now(), d: data() }), 800);
  };
  $('.ed').addEventListener('input', change);
  [f('title'), f('lead'), body].forEach(grow); f('title').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); f('lead').focus(); } };
  const fillIn = (d) => { Object.entries({ title: 'title', lead: 'lead', body: 'body', cat: 'cat', tag: 'tag', date: 'date', covertext: 'ct', seotitle: 'seo', description: 'desc' }).forEach(([k, id]) => { f(id).value = d[k] ?? ''; }); if (isNew) f('slug').value = d.slug || ''; [f('title'), f('lead'), body].forEach(grow); dirty = true; if (f('ct').value !== (a.covertext || '')) coverDirty = true; refresh(); showCover(); };
  // текст, который не успели сохранить
  const bak = store.get(key);
  if (bak && JSON.stringify(bak.d) !== JSON.stringify(data()) && (bak.d.title || bak.d.body)) {
    $('#restore').innerHTML = `<section class="card pcard"><div class="pbar" style="flex-wrap:wrap"><span class="pbar-l" style="flex:1;white-space:normal">Остался несохранённый текст от ${fT(bak.t / 1000)}.</span><button class="btn primary sm" id="r1">Вернуть его</button><button class="btn sm" id="r2">Удалить</button></div></section>`;
    $('#r1').onclick = () => { fillIn(bak.d); $('#restore').innerHTML = ''; }; $('#r2').onclick = () => { store.del(key); $('#restore').innerHTML = ''; };
  }
  const insert = (pre, mid, post) => {
    body.focus(); const s = body.selectionStart, e = body.selectionEnd, sel = body.value.slice(s, e), txt = sel || mid;
    if (pre.startsWith('\n')) { const before = body.value.slice(0, s); pre = (before === '' || before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n') + pre.slice(1); }
    if (!document.execCommand('insertText', false, pre + txt + post)) body.setRangeText(pre + txt + post, s, e, 'end');
    body.setSelectionRange(s + pre.length, s + pre.length + txt.length); change({ target: body });
  };
  const setMode = async (m) => {
    $$('#mode button').forEach((b) => b.classList.toggle('on', b.dataset.m === m)); const pv = m === 'prev';
    if (pv) {
      try { const d = data(), r = await api('preview', { body: d.body, slug: d.slug });
        $('#prev').srcdoc = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><base href="${location.origin}/" target="_blank"><link rel="stylesheet" href="css/style.css"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap"><style>html,body{background:#ecebe7;cursor:auto}.art__body{padding:30px 0!important;border-radius:0!important}.wrap{padding:0 24px!important}</style></head><body><article class="art"><div class="art__body light"><div class="wrap art__grid art__grid--solo"><div class="txt">${r.html || '<p>Текста пока нет.</p>'}</div></div></div></article></body></html>`;
      } catch (e) { $$('#mode button').forEach((b) => b.classList.toggle('on', b.dataset.m === 'text')); return oops(e); }
    }
    $('#prev').hidden = !pv; body.hidden = pv; if (!pv) grow(body);
  };
  $('#bar').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.m) return setMode(b.dataset.m); if (body.hidden) return setMode('text'); if (b.dataset.s === 'img') return pickImage((m, alt) => insert('\n![', alt || 'Подпись к картинке', `](${m.url})\n`)); insert(...SNIP[b.dataset.s]); };
  // картинку можно бросить прямо в текст
  body.addEventListener('drop', async (e) => { const fl = [...e.dataTransfer.files].filter((x) => x.type.startsWith('image/')); if (!fl.length) return; e.preventDefault(); for (const x of fl) try { const m = await upload(x); insert('\n![', 'Подпись к картинке', `](${m.url})\n`); } catch (er) { oops(er); } });
  body.addEventListener('paste', async (e) => { const x = [...e.clipboardData.files].find((y) => y.type.startsWith('image/')); if (!x) return; e.preventDefault(); try { const m = await upload(x); insert('\n![', 'Подпись к картинке', `](${m.url})\n`); } catch (er) { oops(er); } });
  $('#cup').onclick = () => $('#cf').click();
  $('#cf').onchange = (e) => { const x = e.target.files[0]; if (!x) return; if (x.size > 15 * 1048576) return toast('Картинка больше 15 МБ', true); const r = new FileReader(); r.onload = () => { file = r.result; own = true; dirty = true; showCover(); }; r.readAsDataURL(x); e.target.value = ''; };
  $('#cauto').onclick = () => { own = false; file = null; coverDirty = true; dirty = true; showCover(); };
  const save = async (draft) => {
    const btns = $$('.stack .btn'), err = $('#e-err'); err.textContent = '';
    if (draft && live && !(await ask('Убрать статью с сайта?', 'Статья станет черновиком и исчезнет с сайта. Опубликовать снова можно в любой момент.', 'Убрать в черновики', true))) return;
    if (!draft && hid) { try { await api('hide', { slug: a.slug, on: false }); } catch (e) { return oops(e); } }
    btns.forEach((b) => { b.disabled = true; });
    try {
      const d = data(); let cover; if (!d.covertext) d.covertext = d.title.slice(0, 60);
      if (own) cover = file || undefined; else if (coverDirty) { await drawCover($('#cv'), d.slug || 'novaya', d.cat, d.covertext); cover = $('#cv').toDataURL('image/jpeg', 0.92); }
      const r = await api('save', { ...d, new: isNew, draft, cover, coversrc: own ? 'own' : '', wasLive: live });
      dirty = false; clearTimeout(bt); store.del(key); await arts(true); shell();
      if (!draft || live) published();
      toast(draft ? 'Черновик сохранён' : r.state === 'planned' ? `Выйдет ${fD(r.date)}` : 'Сохранено. Сайт обновится за полминуты');
      leaveGuard = null; if (isNew) location.replace('#/article/' + r.slug); else route();
    } catch (e) { err.textContent = e.message; toast(e.message, true); btns.forEach((b) => { b.disabled = false; }); }
  };
  $('#pub').onclick = () => save(false); $('#draft').onclick = () => save(true);
  if ($('#hide')) $('#hide').onclick = () => toggleHide(a);
  if ($('#del')) $('#del').onclick = async () => { if (!(await ask('Удалить статью?', `«${a.title}» исчезнет из админки и с сайта.`, 'Удалить', true))) return; try { await api('delete', { slug: a.slug }); store.del(key); dirty = false; if (live) published(); toast('Статья удалена'); leaveGuard = null; location.hash = '#/articles'; } catch (e) { oops(e); } };
  leaveGuard = () => dirty;
  refresh(); showCover(); if (isNew) f('title').focus();
}
addEventListener('beforeunload', (e) => { if (leaveGuard?.()) e.preventDefault(); });

/* ================= Картинки ================= */
async function upload(f) { if (f.size > 15 * 1048576) throw new Error(`${f.name}: больше 15 МБ`); const fd = new FormData(); fd.append('file', f); toast('Загружаем ' + f.name); const m = await api('upload', fd); toast('Картинка загружена'); return m; }
async function pickImage(done) {
  let items = []; try { items = (await api('media')).items; } catch (e) { return oops(e); }
  modal(`<div class="m-b"><h2>Вставить картинку</h2><p>Загрузите новую или выберите из уже загруженных.</p><div class="field" style="margin-top:16px"><label for="p-alt">Подпись под картинкой</label><input class="input" id="p-alt" placeholder="Что на ней видно"></div><button class="drop" style="margin-top:14px" id="p-up"><b>Загрузить с компьютера</b>JPG, PNG или WebP до 15 МБ</button>${items.length ? `<div class="pick">${items.slice(0, 60).map((m, i) => `<button data-i="${i}" title="${esc(m.name)}"><img src="${esc(m.url)}" alt="${esc(m.name)}" loading="lazy"></button>`).join('')}</div>` : ''}<input type="file" id="p-f" accept="image/*" hidden></div><div class="m-f"><button class="btn" data-close>Закрыть</button></div>`, (m, close) => {
    const ok = (x) => { const alt = $('#p-alt', m).value.trim().replace(/[[\]]/g, ''); close(); done(x, alt); };
    $('#p-up', m).onclick = () => $('#p-f', m).click(); $('#p-f', m).onchange = async (e) => { try { ok(await upload(e.target.files[0])); } catch (x) { oops(x); } };
    $('.pick', m)?.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) ok(items[+b.dataset.i]); });
  });
}
async function media() {
  const { items } = await api('media'); if (ROUTE !== 'media') return;
  view(head('Картинки', 'Сайт сам уменьшает их и переводит в лёгкий формат WebP.') + `<button class="drop" id="drop"><b>Перетащите картинки сюда или нажмите</b>JPG, PNG, WebP или GIF до 15 МБ</button><input type="file" id="mf" accept="image/*" multiple hidden>${items.length ? `<div class="mgrid">${items.map((m, i) => `<div class="mitem"><img src="${esc(m.url)}" alt="" loading="lazy"><div><b title="${esc(m.name)}">${esc(m.name)}</b><small>${m.w}×${m.h}, ${kb(m.size)}</small><div class="actions"><button class="btn sm" data-c="${i}">${I('link', 15)}Ссылка</button><button class="btn sm" data-d="${i}" aria-label="Удалить">${I('trash', 15)}</button></div></div></div>`).join('')}</div>` : `<section class="card">${empty('image', 'Картинок пока нет', 'Загрузите первую, и её можно будет вставить в статью.')}</section>`}`);
  const go = async (fl) => { for (const f of fl) try { await upload(f); } catch (e) { oops(e); } if (ROUTE === 'media') media().catch(oops); }, drop = $('#drop');
  drop.onclick = () => $('#mf').click(); $('#mf').onchange = (e) => go([...e.target.files]);
  drop.ondragover = (e) => { e.preventDefault(); drop.classList.add('over'); }; drop.ondragleave = () => drop.classList.remove('over'); drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove('over'); go([...e.dataTransfer.files]); };
  $('.mgrid')?.addEventListener('click', async (e) => {
    const c = e.target.closest('[data-c]'), d = e.target.closest('[data-d]');
    if (c) { const t = items[+c.dataset.c].url; try { await navigator.clipboard.writeText(t); toast('Ссылка скопирована'); } catch { toast(t); } }
    if (d) { const m = items[+d.dataset.d]; if (!(await ask('Удалить картинку?', m.name, 'Удалить', true))) return; try { await api('media-delete', { url: m.url }); toast('Картинка удалена'); media().catch(oops); } catch (x) { oops(x); } }
  });
}

/* ================= Публикация ================= */
async function publish() {
  const { items } = await api('log'); await status(false); if (ROUTE !== 'publish') return;
  view(head('Публикация', 'Сайт обновляется сам: после правки в админке, после нового кода и каждую ночь, чтобы вышли запланированные статьи.', `<button class="btn" id="again">${I('refresh', 18)}Обновить сайт сейчас</button>`) + `<section class="card" id="stcard"></section><div class="grid row-tl"><section class="card">${cardHead('clock', 'Что делали в админке')}<ul class="loglist">${items.map((x) => `<li><time>${fT(x.t)}</time><span>${esc(x.a)}${x.w ? `: ${esc(x.w)}` : ''} <span class="muted">${esc(x.ip)}</span></span></li>`).join('') || '<li class="muted">Пока пусто</li>'}</ul></section><section class="card">${cardHead('file', 'Журнал сайта')}<ul class="loglist" id="dlog"></ul></section></div>`);
  $('#again').onclick = async () => { try { await api('publish', {}); toast('Обновляем сайт'); published(); } catch (e) { oops(e); } };
  drawStatus();
}
function drawStatus() {
  const s = STATUS, c = $('#stcard'); if (!s || !c) return; const b = busy(s);
  c.innerHTML = `<div class="card-h" style="margin:0"><span class="ic-circle">${I(b ? 'refresh' : s.state === 'error' ? 'alert' : 'check', 21)}</span><div class="grow"><h3>${b ? 'Сайт обновляется' : s.state === 'error' ? 'Обновление не прошло' : s.state === 'none' ? 'Здесь ещё не было обновлений' : 'Все изменения на сайте'}</h3><div class="sub" style="white-space:normal">${b ? 'Обычно это занимает до минуты.' : s.state === 'error' ? esc(s.msg) + '. Посетители видят прошлую версию.' : s.at ? 'Последнее обновление ' + fT(s.at) : ''}</div></div><div class="card-tools">${b ? '<span class="badge-s amber">Идёт</span>' : s.state === 'error' ? '<span class="badge-s red">Ошибка</span>' : '<span class="badge-s green">Готово</span>'}</div></div>`;
  $('#dlog').innerHTML = s.log.map((l) => `<li><span>${esc(l)}</span></li>`).join('') || '<li class="muted">Пока пусто</li>';
}

/* ================= Настройки ================= */
async function settings() {
  const s = await api('settings'); if (ROUTE !== 'settings') return;
  view(head('Настройки', 'Вход в админку и цель по посещениям.') + `<div class="grid row-2"><section class="card">${cardHead('lock', 'Вход', s.changed ? 'Пароль менялся ' + fD(s.changed.slice(0, 10)) : '')}<form class="form" id="pf"><div class="field"><label for="s-l">Логин</label><input class="input" id="s-l" value="${esc(s.login)}" autocomplete="username" required></div><div class="field"><label for="s-o">Текущий пароль</label><input class="input" id="s-o" type="password" autocomplete="current-password" required></div><div class="two"><div class="field"><label for="s-n">Новый пароль</label><input class="input" id="s-n" type="password" autocomplete="new-password" minlength="10"></div><div class="field"><label for="s-r">Ещё раз</label><input class="input" id="s-r" type="password" autocomplete="new-password"></div></div><div class="hint">Минимум 10 знаков. Если оставить пустым, изменится только логин.</div><div><button class="btn primary">Сохранить</button></div></form></section>
  <div class="grid" style="align-content:start"><section class="card">${cardHead('bars', 'Цель по визитам', 'Показываем её в аналитике')}<form class="form" id="gf"><div class="field"><label for="s-g">Визитов в месяц</label><input class="input" id="s-g" type="number" min="1" max="100000000" value="${s.goal}" required></div><div><button class="btn primary">Сохранить</button></div></form></section>
  <section class="card">${cardHead('users', 'Устройства')}<div class="setrow"><span>Выйти на других устройствах<small>Этот браузер останется в админке</small></span><button class="btn sm" id="oa">Выйти</button></div><div class="setrow"><span>Считать мои заходы на сайт<small>Из этого браузера</small></span><button class="toggle${store.get('nostat') ? '' : ' on'}" id="ns" role="switch" aria-checked="${store.get('nostat') ? 'false' : 'true'}" aria-label="Считать мои заходы"></button></div></section></div></div>`);
  $('#pf').onsubmit = async (e) => { e.preventDefault(); if ($('#s-n').value !== $('#s-r').value) return toast('Новые пароли не совпадают', true); try { await api('password', { login: $('#s-l').value, old: $('#s-o').value, new: $('#s-n').value }); toast('Данные для входа сохранены'); document.body.dataset.login = $('#uName').textContent = $('#s-l').value; settings(); } catch (x) { oops(x); } };
  $('#gf').onsubmit = async (e) => { e.preventDefault(); try { await api('goal', { goal: +$('#s-g').value }); A.d = null; toast('Цель сохранена'); } catch (x) { oops(x); } };
  $('#oa').onclick = async () => { try { await api('logout-all', {}); toast('Остальные устройства вышли'); } catch (x) { oops(x); } };
  $('#ns').onclick = (e) => { const on = !e.currentTarget.classList.contains('on'); e.currentTarget.classList.toggle('on', on); e.currentTarget.setAttribute('aria-checked', on); if (on) { store.del('nostat'); store.set('admin_count', 1); } else { store.set('nostat', 1); store.del('admin_count'); } };
}

/* ================= Переходы ================= */
let lastHash = location.hash;
async function route() {
  const [, r = '', arg] = location.hash.split('/');
  if (leaveGuard?.() && location.hash !== lastHash) {
    const to = location.hash; history.replaceState(null, '', lastHash);
    if (await ask('Уйти без сохранения?', 'В статье есть несохранённые изменения. Копия текста останется в этом браузере.', 'Уйти', true)) { leaveGuard = null; location.hash = to; }
    return;
  }
  leaveGuard = null; lastHash = location.hash; ROUTE = ['articles', 'article', 'new', 'media', 'publish', 'settings'].includes(r) ? r : '';
  const on = ROUTE === 'article' || ROUTE === 'new' ? 'articles' : ROUTE, keep = ROUTE; ROUTE = on; shell(); ROUTE = keep;
  document.title = ({ '': 'Аналитика', articles: 'Статьи', article: 'Правка статьи', new: 'Новая статья', media: 'Картинки', publish: 'Публикация', settings: 'Настройки' })[ROUTE] + ' — админка';
  scrollTo(0, 0); view('<div class="loading">Загружаем…</div>');
  try { A.d = ROUTE === '' ? A.d : null; await ({ '': analytics, articles, article: () => editor(decodeURIComponent(arg || '')), new: () => editor(''), media, publish, settings })[ROUTE](); }
  catch (e) { view(`<section class="card">${empty('alert', 'Не получилось загрузить', esc(e.message), '<button class="btn" id="re">Попробовать ещё раз</button>')}</section>`); $('#re').onclick = route; }
}
let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { if (ROUTE === '' && A.d) { drawBars(); drawLine(); } }, 120); });

if ($('#login')) loginPage();
else { chrome(); addEventListener('hashchange', route); route(); status(); arts().then(() => { const k = ROUTE; ROUTE = k === 'article' || k === 'new' ? 'articles' : k; shell(); ROUTE = k; }).catch(() => {}); }

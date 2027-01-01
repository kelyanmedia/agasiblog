/* ============================================================
   Агаси Аракелян — личный сайт. Фронт без зависимостей.
   Здесь только поведение: тексты, меню, компании, уроки и карточки вписывает в HTML tools/build.mjs (данные — в tools/site.mjs).
   ============================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pad2 = (n) => String(n).padStart(2, '0');
const noHover = matchMedia('(hover: none)').matches;

/* ---------- Шапка, меню, подвал ---------- */
function layout() {
  const rot = $$('.rot span');
  if (rot.length) {
    let r = 0;
    setInterval(() => { r = (r + 1) % rot.length; rot.forEach((s) => { s.style.transform = `translateY(${-r * 100}%)`; }); }, 1700);
    $('.totop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  }
  $('.burger').addEventListener('click', () => document.documentElement.classList.toggle('menu-open'));
  // header switches to dark ink while it sits over a light section
  const header = $('.header');
  const tone = () => {
    const el = document.elementsFromPoint(innerWidth / 2, 36).find((n) => !header.contains(n) && !n.closest('.menu'));
    header.classList.toggle('is-dark', !!(el && el.closest('.light')));
  };
  addEventListener('scroll', tone, { passive: true }); addEventListener('resize', tone); tone();
  // once scrolled the header gets a blurred bar; it hides on the way down and returns on the way up
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 60);
    if (Math.abs(y - last) > 6) {
      header.classList.toggle('is-hidden', y > last && y > 220);
      last = y;
    }
  }, { passive: true });
}

/* ---------- Появление страницы (без прелоадера и шторки между страницами) ---------- */
function start() {
  reveal();
  document.body.classList.add('is-in');
}

/* ---------- Reveal on scroll ---------- */
function split(el) {
  let i = 0;
  const walk = (node) => [...node.childNodes].forEach((ch) => {
    if (ch.nodeType === 3) {
      const frag = document.createDocumentFragment();
      ch.textContent.split(/(\s+)/).forEach((t) => {
        if (!t) return;
        if (/^\s+$/.test(t)) return frag.append(' ');
        const w = document.createElement('span'); w.className = 'w';
        const s = document.createElement('span'); s.style.setProperty('--i', i++); s.textContent = t;
        w.append(s); frag.append(w);
      });
      ch.replaceWith(frag);
    } else if (ch.nodeType === 1 && ch.tagName !== 'BR' && !ch.classList.contains('sr')) walk(ch);
  });
  walk(el);
}
// Положение блоков проверяем сами на scroll/resize: так появление не зависит
// от троттлинга IntersectionObserver во вкладке и срабатывает сразу.
function reveal() {
  const check = () => {
    $$('[data-reveal]:not(.in), [data-split]:not(.in), [data-clip]:not(.in), [data-count]:not(.in)').forEach((el) => {
      const box = el.hasAttribute('data-clip') ? el.parentElement : el;
      const r = box.getBoundingClientRect();
      if (r.top > innerHeight * 0.95 || r.bottom < 0) return;
      el.classList.add('in');
      if (el.dataset.count) count(el);
    });
  };
  addEventListener('scroll', check, { passive: true });
  addEventListener('resize', check);
  check();
  window.revealCheck = check;
}
function count(el) {
  const to = +el.dataset.count, t0 = performance.now(), dur = 1500;
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- Media: video on hover, or an image sequence as a stand-in ---------- */
function media(el) {
  if (el.dataset.ready || !el.dataset.seq) return;
  el.dataset.ready = '1';
  const seq = (el.dataset.seq || '').split(',').filter(Boolean);
  const src = el.dataset.video;
  const STEP = 850;
  el.style.setProperty('--step', STEP + 'ms');
  // первый кадр грузим сразу: в горизонтальном скролле lazy-картинки иногда не догружаются
  const first = $('img', el);
  if (first) first.remove();
  el.innerHTML = seq.map((s, i) => (i === 0 && first ? '' : `<img src="${s}" alt=""${i === 0 ? ' class="on"' : ' loading="lazy"'}>`)).join('')
    + (src ? `<video src="${src}" muted loop playsinline preload="none"></video>` : `<div class="media__bars">${seq.map(() => '<i></i>').join('')}</div>`);
  if (first) el.prepend(first);
  const pos = (el.dataset.pos || '').split(',');
  $$('img', el).forEach((im, i) => { if (pos[i]) im.style.objectPosition = pos[i]; });
  const imgs = $$('img', el), bars = $$('.media__bars i', el), video = $('video', el);
  let idx = 0, timer;
  const show = (n) => {
    idx = n;
    imgs.forEach((im, i) => im.classList.toggle('on', i === n));
    bars.forEach((b, i) => { b.className = i < n ? 'done' : ''; });
    if (bars[n]) { void bars[n].offsetWidth; bars[n].className = 'run'; }
  };
  const play = () => {
    if (el.classList.contains('is-playing')) return;
    el.classList.add('is-playing');
    if (video) return video.play().catch(() => {});
    // следующий кадр показываем, только когда он загрузился: иначе вместо фото видна чёрная рамка
    imgs.forEach((im) => { im.loading = 'eager'; });
    const next = () => { const n = (idx + 1) % seq.length; if (imgs[n].complete && imgs[n].naturalWidth) show(n); };
    next();
    timer = setInterval(next, STEP);
  };
  const stop = () => {
    el.classList.remove('is-playing');
    if (video) { video.pause(); video.currentTime = 0; return; }
    clearInterval(timer); show(0); bars.forEach((b) => { b.className = ''; });
  };
  const host = el.closest('[data-hover]') || el.parentElement;
  if (noHover) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { threshold: 0.7 }).observe(el);
  } else {
    host.addEventListener('mouseenter', play);
    host.addEventListener('mouseleave', stop);
  }
}

// any .reel: arrows, dots and mouse drag for its track
function carousels() {
  $$('.reel').forEach((root) => {
    const track = $('.reel__track', root);
    if (!track || !track.firstElementChild) return;
    const [prev, next] = $$('.reel__arrows button', root);
    const dots = $$('.reel__dots i', root);
    const step = () => track.firstElementChild.offsetWidth + 14;
    if (prev) prev.onclick = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
    if (next) next.onclick = () => track.scrollBy({ left: step(), behavior: 'smooth' });
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 0;
      if (prev) { prev.disabled = p < 0.01; next.disabled = p > 0.99 || max <= 0; }
      const on = Math.round(p * (dots.length - 1));
      dots.forEach((d, i) => d.classList.toggle('on', i === on));
    };
    track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
    let down = false, sx = 0, sl = 0;
    track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = track.scrollLeft; });
    addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 6) track.classList.add('is-drag');
      if (track.classList.contains('is-drag')) track.scrollLeft = sl - dx;
    });
    addEventListener('pointerup', () => { down = false; setTimeout(() => track.classList.remove('is-drag'), 0); });
    track.addEventListener('dragstart', (e) => e.preventDefault());
  });
}

/* ---------- Companies page: pinned horizontal scroll ---------- */
function hscroll() {
  const root = $('.hscroll');
  if (!root) return;
  const track = $('.hscroll__track', root);
  const count = $('.hscroll__count'), bar = $('.hscroll__bar i');
  const n = track.children.length;
  let cur = 0, target = 0;
  root.style.height = n * 100 + 'vh';
  const measure = () => {
    const r = root.getBoundingClientRect();
    target = clamp(-r.top / (r.height - innerHeight));
  };
  const tick = () => {
    cur += (target - cur) * 0.12;
    if (Math.abs(target - cur) < 0.0002) cur = target;
    track.style.transform = `translate3d(${-cur * (n - 1) * 100}vw,0,0)`;
    bar.style.transform = `scaleX(${cur})`;
    count.textContent = `${pad2(Math.round(cur * (n - 1)) + 1)} / ${pad2(n)}`;
    requestAnimationFrame(tick);
  };
  addEventListener('scroll', measure, { passive: true }); addEventListener('resize', measure);
  measure(); tick();
}

/* ---------- Companies cover: frame that opens on hover + custom cursor ---------- */
function cover() {
  const frame = $('.ccover__frame');
  if (!frame || noHover) return;
  frame.addEventListener('mouseenter', () => frame.classList.add('is-hover'));
  frame.addEventListener('mouseleave', () => frame.classList.remove('is-hover'));
}
// any element with data-cursor="текст" swaps the pointer for a round label
function cursor() {
  if (noHover || !$('[data-cursor]')) return;
  let cur = $('.cursor');
  if (!cur) { cur = document.createElement('div'); cur.className = 'cursor'; document.body.append(cur); }
  addEventListener('mousemove', (e) => { cur.style.setProperty('--x', e.clientX + 'px'); cur.style.setProperty('--y', e.clientY + 'px'); });
  document.addEventListener('mouseover', (e) => {
    const t = e.target.closest('[data-cursor]');
    if (t) cur.textContent = t.dataset.cursor;
    cur.style.setProperty('--s', t ? 1 : 0);
  });
}

/* ---------- Статья: оглавление, копирование промптов ---------- */
function article() {
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.closest('.promptbox').querySelector('pre').textContent); b.textContent = 'Скопировано'; }
    catch { b.textContent = 'Выделите текст вручную'; }
    setTimeout(() => { b.textContent = 'Скопировать'; }, 1800);
  }));
  const items = $$('.toc a').map((a) => [a, document.getElementById(a.hash.slice(1))]).filter(([, h]) => h);
  if (!items.length) return;
  const sync = () => { let on = items[0][0]; items.forEach(([a, h]) => { if (h.getBoundingClientRect().top < 160) on = a; }); items.forEach(([a]) => a.classList.toggle('on', a === on)); };
  addEventListener('scroll', sync, { passive: true }); sync();
}

/* ---------- 404: parallax ---------- */
function stage() {
  const el = $('.stage');
  if (!el || noHover) return;
  addEventListener('mousemove', (e) => {
    el.style.setProperty('--mx', (e.clientX / innerWidth - 0.5) * 2);
    el.style.setProperty('--my', (e.clientY / innerHeight - 0.5) * 2);
  });
}

/* ---------- Small interactions ---------- */
function chapters() {
  const list = $$('.chapter'), pics = $$('.duo__pics img');
  if (!list.length) return;
  const sync = () => {
    const mid = innerHeight / 2;
    let i = 0;
    list.forEach((s, k) => { if (s.getBoundingClientRect().top < mid) i = k; });
    pics.forEach((p, k) => { p.classList.toggle('was', k < i); p.classList.toggle('on', k === i); });
  };
  addEventListener('scroll', sync, { passive: true }); sync();
}
function accordion() {
  $$('.acc__q').forEach((q) => q.addEventListener('click', () => {
    const it = q.parentElement, open = it.classList.contains('open');
    $$('.acc__item.open', it.parentElement).forEach((o) => o.classList.remove('open'));
    it.classList.toggle('open', !open);
  }));
}
function magnet() {
  if (noHover) return;
  $$('[data-magnet]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.35}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      el.style.transition = 'transform .1s linear, background .3s';
    });
    el.addEventListener('mouseleave', () => {
      el.style.transition = 'transform .7s cubic-bezier(.16,1,.3,1), background .3s';
      el.style.transform = '';
    });
  });
}
function onScroll() {
  const photo = $('.hero2__photo');
  if (!photo) return;
  const run = () => {
    const y = scrollY;
    if (y < innerHeight * 1.2) photo.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
  };
  addEventListener('scroll', run, { passive: true }); run();
}

/* ---------- Свой счётчик для админки: без имён и IP, только случайный номер в браузере ---------- */
let hit = () => {};
function stat() {
  if (!window.STAT || navigator.webdriver || !navigator.sendBeacon) return;
  const HALF = 30 * 60000, now = Date.now(), id = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => (b % 36).toString(36)).join('');
  let v, s, fresh;
  try {
    if (localStorage.getItem('nostat')) return; // браузер, где открывали админку, не считаем
    v = localStorage.getItem('stat_v'); fresh = !v;
    if (!v) localStorage.setItem('stat_v', v = id());
    const [old, t] = (localStorage.getItem('stat_s') || '').split('.');
    s = old && now - t < HALF ? old : id();
  } catch { return; }
  const keep = () => { try { localStorage.setItem('stat_s', `${s}.${Date.now()}`); } catch { /* место кончилось */ } };
  hit = (o) => { keep(); navigator.sendBeacon(window.STAT, JSON.stringify({ p: location.pathname, v, s, ...o })); };
  hit({ k: 'v', r: document.referrer, u: new URLSearchParams(location.search).get('utm_source') || '', z: Intl.DateTimeFormat().resolvedOptions().timeZone || '', ...(fresh ? { n: 1 } : {}) });
  // время считаем, только пока страница на экране
  let from = document.hidden ? 0 : now;
  const flush = () => { if (!from) return; const x = Math.round((Date.now() - from) / 1000); from = 0; if (x > 0) hit({ k: 't', x }); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); else from = Date.now(); });
  addEventListener('pagehide', flush);
}

/* ---------- Цели: что люди нажимают ---------- */
function goals() {
  const goal = (name) => { hit({ k: 'g', g: name }); if (window.ym && window.YM_ID) ym(window.YM_ID, 'reachGoal', name); };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) { if (e.target.closest('[data-copy]')) goal('copy_prompt'); return; }
    const h = a.href;
    if (/\/\/t\.me\//.test(h)) goal('telegram');
    else if (/marketing-app-tan\.vercel\.app/.test(h)) goal('app_open');
    else if (/kelyanmedia\.com|enter-group\.uz|whiteway\.uz/.test(h)) goal('company_site');
    else if (/youtube\.com|instagram\.com/.test(h)) goal('social');
  });
}

/* ---------- Boot ---------- */
layout();
article();
$$('[data-split]').forEach(split);
hscroll();
carousels();
$$('.media').forEach(media);
cover();
cursor();
stage();
chapters();
accordion();
magnet();
onScroll();
stat();
goals();
start();

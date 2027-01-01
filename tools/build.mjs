// Сборка сайта: node tools/build.mjs  →  папка dist/ (её и выкладываем на сервер)
// Статьи: content/articles/*.md, заметки со старого сайта: content/notes.json. Зависимостей нет.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parseArticle, mdToHtml, esc } from './md.mjs';
import { COMPANIES, COMPANY_SEO, LESSONS, CATS, catUrl, companyUrl, header, footer, socialCards, reelCards, panels, companyMain, lessonCards, courseMain, lessonMain } from './site.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'dist');
const SITE = 'https://agasiarakelyan.com';
const SERVER = process.argv.includes('--server');
// данные админки: статьи, обложки, картинки, скрытые страницы. Есть только на своём сервере
const DATA = process.env.SITE_DATA && fs.existsSync(process.env.SITE_DATA) ? process.env.SITE_DATA : '';
const TODAY = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tashkent' });
// номер меняется только вместе с файлами, поэтому повторная сборка не сбрасывает кэш у читателей
const V = crypto.createHash('sha1').update(['css/style.css', 'js/main.js'].map((f) => fs.readFileSync(path.join(ROOT, f))).join()).digest('hex').slice(0, 8);
const CFG = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/site.json'), 'utf8')); // счётчик и коды подтверждения, все публичные
const AUTHOR = { '@type': 'Person', '@id': SITE + '/#agasi', name: 'Агаси Аракелян', alternateName: ['Agasi Arakelyan', 'Agassi Arakelyan'], url: SITE + '/path/', jobTitle: 'Основатель KelyanMedia', image: SITE + '/assets/img/agasi/hero.webp',
  description: 'Предприниматель из Ташкента, основатель маркетингового агентства KelyanMedia. Развивает Enter Group Media, Enter Group Events и WhiteWay, ведёт блог о нейросетях, маркетинге и карьере.',
  homeLocation: { '@type': 'City', name: 'Ташкент' }, worksFor: { '@type': 'Organization', name: 'KelyanMedia', url: 'https://kelyanmedia.com/' },
  knowsAbout: ['SEO', 'GEO', 'контекстная реклама', 'лидогенерация', 'маркетинг', 'нейросети', 'карьера в digital'],
  sameAs: ['https://t.me/agasiarakelyan', 'https://www.instagram.com/agasimain/', 'https://www.youtube.com/@agasimain'] };
const PAGES = ['index', 'companies', 'path', 'materials', 'app', 'contact', '404'];
const pageUrl = (n) => (n === 'index' ? '/' : n === '404' ? '/404.html' : `/${n}/`);
// старые адреса WordPress, которым нужен новый дом
const MOVED = {
  uroki: '/lessons/', 'effekt-danninga-kryugera': '/privet-mir-6/', 'tag/dengi': '/blog/', 'tag/prodaji': '/blog/', 'tag/nablyudenye': '/blog/',
  'company.html': '/companies/', 'lesson.html': '/lessons/', ...Object.fromEntries(['companies', 'path', 'materials', 'app', 'contact'].map((n) => [`${n}.html`, `/${n}/`])),
};

// только для своего сервера (node tools/build.mjs --server)
const MOVED_PREFIX = { lessons: '/lessons/', category: '/blog/', tag: '/blog/', author: '/path/', 'blog/page': '/blog/', feed: '/rss.xml', 'comments/feed': '/rss.xml' };
Object.assign(MOVED, { 'privet-mir': '/blog/', 'sample-page': '/', 'glavnaya-2': '/', 'sitemap_index.xml': '/sitemap.xml',
  ...Object.fromEntries(['', '-posts-post-1', '-posts-page-1', '-posts-lesson-1', '-taxonomies-category-1', '-taxonomies-post_tag-1', '-users-1'].map((n) => [`wp-sitemap${n}.xml`, '/sitemap.xml'])) });
// экзамен может вернуться на новый сайт, поэтому переезд временный (302)
const MOVED_TEMP = { exam: '/lessons/', 'exam-results': '/lessons/' };
// первые часы новый сайт жил на адресах company.html?c=N и lesson.html?l=N
const MOVED_QUERY = { 'company.html': { c: Object.fromEntries(COMPANIES.map((c, i) => [i + 1, companyUrl(c)])) }, 'lesson.html': { l: Object.fromEntries(LESSONS.map((l, i) => [i, l.url])) } };
// короткие ссылки WordPress /?p=ID
const WP_IDS = { 440: 'lessons/kompetentnost-izmeryaetsya-tolko-rezultatami', 409: 'lessons/urok-1', 474: 'lessons/9-urok-kem-byt-cherez-10-let-professii-kotorye-ne-ischeznut',
  406: 'lessons', 403: 'uroki', 336: 'effekt-danninga-kryugera', 286: 'blog', 122: '', 387: 'problema-v-tom-chto-ty-ne-boishsya-prosrat-zhizn', 383: 'ne-bojsya-govorit-net',
  381: 'kak-zhazhda-menyaet-dohoda-na-cheloveka', 378: 'kak-najti-svoe-prizvanie', 376: 'chuvstvovat-sebya-odinokim-eto-nezrelost-lichnosti', 373: 'fenomen-vozrastnoj-tropnosti-k-informaczii',
  371: 'pro-ego-sostoyanie', 369: 'prostraivaj-svoyu-lichnost-odin-i-otsekaj-chuzhakov', 367: 'u-vas-ogranichennyj-nejroresurs', 365: 'soglasis-s-soboj-i-pobedish-tysyachu-bitv',
  363: 'kogda-ty-vybiraesh-odno-ty-ubiraesh-absolyutno-vse-ostalnoe', 234: 'privet-mir-6', 233: 'privet-mir-5', 232: 'privet-mir-4', 231: 'privet-mir-3', 230: 'privet-mir-2' };

const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => { const p = path.join(OUT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const strip = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const cut = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,.;:—\s]+$/, '') + '…');
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const ruDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(' г.', '');
const num = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');

/* ---------- данные ---------- */
const warnings = [], problems = [];
let hidden = [];
try { hidden = DATA ? JSON.parse(fs.readFileSync(path.join(DATA, 'hidden.json'), 'utf8')) : []; } catch { /* ничего не скрыто */ }
const notes = JSON.parse(read('content/notes.json')).filter((p) => !hidden.includes(p.slug)).map((p) => ({ ...p, url: `/${p.slug}/`, kind: 'note', description: cut(strip(p.html), 155), html: p.html.replace(/src="assets/g, 'src="/assets') }));
const dir = path.join(ROOT, 'content/articles');
const own = DATA && fs.existsSync(path.join(DATA, 'articles')) ? path.join(DATA, 'articles') : '';
const files = new Map(fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => [f, path.join(dir, f)]));
// статья из админки с тем же именем заменяет статью из репозитория
if (own) for (const f of fs.readdirSync(own)) if (f.endsWith('.md')) files.set(f, path.join(own, f));
const covers = [];
const articles = [...files].map(([f, file]) => {
  let a;
  const mine = own && file.startsWith(own);
  try { a = parseArticle(fs.readFileSync(file, 'utf8'), f); } catch (e) { if (!mine) throw e; warnings.push(`${f}: ${e.message}, статья пропущена`); return null; }
  a.slug = mine ? f.replace(/\.md$/, '') : a.slug || f.replace(/\.md$/, '');
  if (a.status === 'draft' || hidden.includes(a.slug) || a.date > TODAY) return null;
  if (mine && (!CATS[a.cat] || !a.title || !a.description || !/^\d{4}-\d\d-\d\d$/.test(a.date || ''))) { warnings.push(`${a.slug}: заполнены не все поля, статья пропущена`); return null; }
  a.mine = mine; a.url = `/blog/${a.slug}/`; a.kind = 'article'; a.views = 0;
  a.cover = `assets/img/blog/${a.slug}/cover.jpg`;
  const big = DATA && path.join(DATA, 'covers', a.slug, 'cover.jpg');
  if (big && fs.existsSync(big)) {
    // имя файла меняется вместе с картинкой, иначе браузеры и соцсети покажут старую обложку
    a.cover = `assets/img/blog/${a.slug}/cover-${crypto.createHash('sha1').update(fs.readFileSync(big)).digest('hex').slice(0, 8)}.jpg`;
    covers.push([big, a.cover], [big.replace('cover.jpg', 'cover-s.jpg'), a.cover.replace('.jpg', '-s.jpg')]);
  } else if (mine && !fs.existsSync(path.join(ROOT, a.cover))) a.cover = '';
  return a;
}).filter(Boolean).sort((x, y) => y.date.localeCompare(x.date) || (+x.order || 99) - (+y.order || 99));
const all = [...articles, ...notes];
const bySlug = Object.fromEntries(all.map((a) => [a.slug, a]));

for (const c of new Set(all.map((a) => a.cat).filter(Boolean))) if (!CATS[c]) throw new Error(`Рубрики «${c}» нет в tools/site.mjs`);

/* ---------- проверки: битые ссылки и картинки не должны уехать на сайт ---------- */
const unlink = (s, re) => s.replace(re, (all, t, slug) => (bySlug[slug] ? all : t));
if (DATA) for (const a of all) {
  // ссылки на скрытые статьи и черновики превращаются в обычный текст
  if (a.body) a.body = unlink(a.body, /(?<!!)\[([^\]]+)\]\(\/blog\/([^/)]+)\/?\)/g);
}
for (const a of articles) {
  if (a.mine) continue;
  for (const k of ['title', 'description', 'cat', 'tag', 'date', 'covertext']) if (!a[k]) problems.push(`${a.slug}: нет поля ${k}`);
  if (!fs.existsSync(path.join(ROOT, a.cover))) problems.push(`${a.slug}: нет обложки`);
  for (const m of a.body.matchAll(/\]\(\/blog\/([^/)]+)\/\)/g)) if (!bySlug[m[1]]) problems.push(`${a.slug}: ссылка на несуществующую статью ${m[1]}`);
}

/* ---------- общая обёртка ---------- */
const EYE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>';
// номер меняется только вместе с картинкой, чтобы браузеры не держали старый значок
const ICON_V = crypto.createHash('sha1').update(read('assets/img/favicon.svg')).digest('hex').slice(0, 6);
const FAVICONS = `<link rel="icon" href="/favicon.ico?v=${ICON_V}" sizes="48x48">
<link rel="icon" href="/assets/img/favicon.svg?v=${ICON_V}" type="image/svg+xml">
<link rel="icon" href="/assets/img/favicon-120.png?v=${ICON_V}" type="image/png" sizes="120x120">
<link rel="apple-touch-icon" href="/assets/img/favicon-180.png?v=${ICON_V}">`;
// счётчик работает только на основном домене, чтобы копия на Vercel и локальный сайт не портили статистику
const METRIKA = CFG.metrika ? `<script>if(location.hostname==='${new URL(SITE).hostname}'){window.YM_ID=${CFG.metrika};(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=${CFG.metrika}','ym');ym(${CFG.metrika},'init',{ssr:true,webvisor:true,clickmap:true,referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true})}</script>` : '';
// свой счётчик для админки работает только там, где есть PHP
const STAT = SERVER ? `<script>window.STAT='/e.php'</script>` : '';
const METRIKA_NS = CFG.metrika ? `<noscript><div><img src="https://mc.yandex.ru/watch/${CFG.metrika}" style="position:absolute;left:-9999px" alt=""></div></noscript>` : '';
const headTags = ({ title, description, url, image, type = 'website', robots = 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1', extra = '' }) => `
<meta name="robots" content="${robots}">
<link rel="canonical" href="${SITE}${url}">
${FAVICONS}
<meta name="theme-color" content="#141516">
<link rel="alternate" type="application/rss+xml" title="Агаси Аракелян — блог" href="/rss.xml">
<meta property="og:type" content="${type}"><meta property="og:locale" content="ru_RU"><meta property="og:site_name" content="Агаси Аракелян">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${SITE}/${image}">
<meta name="twitter:card" content="summary_large_image">
${extra}
${STAT}${METRIKA}`;
const shell = ({ title, description, url, image, type, nav, main, extra = '', robots }) => `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base href="/">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Oswald:wght@700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css?v=${V}">
<noscript><style>[data-reveal],[data-split] .w>span{opacity:1;transform:none}[data-clip]{clip-path:none}</style></noscript>${headTags({ title, description, url, image, type, robots, extra })}
</head>
<body>
${METRIKA_NS}
${header(nav)}
${main}
${footer(nav)}
<script src="js/main.js?v=${V}"></script>
</body>
</html>
`;
const crumbsLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) });
const graph = (...g) => ld({ '@context': 'https://schema.org', '@graph': g });

/* ---------- карточка статьи ---------- */
const card = (p) => `<article class="pcard${p.kind === 'article' && p.cover ? ' pcard--img' : ''}" data-cat="${esc(p.cat || '')}">
  ${p.kind === 'article' && p.cover ? `<div class="pcard__img"><img src="${p.cover.replace('.jpg', '-s.jpg')}" width="640" height="360" alt="${esc(p.coveralt || p.title)}" loading="lazy"></div>` : ''}
  <div class="pcard__top">
    <h3><a href="${p.url}">${esc(p.title)}</a></h3>
    ${p.views ? `<span class="pcard__views">${EYE}${num(p.views)}</span>` : ''}
  </div>
  <div class="pcard__bot">
    <div class="pcard__tags">${p.cat ? `<a class="ptag ptag--cat" href="${catUrl(p.cat)}">${esc(p.cat)}</a>` : ''}${p.tag ? `<span class="ptag">${esc(p.tag)}</span>` : ''}</div>
    <span class="pcard__go" aria-hidden="true">↗</span>
  </div>
</article>`;
const related = (p, n = 6) => {
  const want = (p.related || '').split(',').map((s) => bySlug[s.trim()]).filter(Boolean);
  const pool = all.filter((x) => x !== p && !want.includes(x));
  const same = pool.filter((x) => p.cat && x.cat === p.cat), rest = pool.filter((x) => !same.includes(x));
  return [...want, ...same, ...rest].slice(0, n);
};

// имя в конце заголовка — только если целиком помещается в выдачу
const withName = (t) => (t.length + 17 <= 62 ? `${t} — Агаси Аракелян` : t);
// видео курса, в которых разобрана та же тема
const videosFor = (slug) => LESSONS.filter((l) => l.related.includes(slug));

/* ---------- страница статьи и заметки ---------- */
function postPage(p) {
  const isArticle = p.kind === 'article';
  const { html, toc, faq } = isArticle ? mdToHtml(p.body, p.slug, ROOT) : { html: p.html, toc: [], faq: [] };
  const words = strip(html).split(' ').length;
  const image = p.cover || 'assets/img/og.jpg';
  const g = [
    { '@type': 'BlogPosting', '@id': SITE + p.url + '#post', headline: p.title, description: p.description, image: [`${SITE}/${image}`], datePublished: p.date, dateModified: p.updated || p.date, inLanguage: 'ru', author: AUTHOR, publisher: { '@id': SITE + '/#agasi' }, mainEntityOfPage: SITE + p.url, articleSection: p.cat || undefined, wordCount: words },
    crumbsLd([['Главная', '/'], ['Блог', '/blog/'], ...(p.cat ? [[p.cat, catUrl(p.cat)]] : []), [p.title, p.url]]),
  ];
  if (faq.length) g.push({ '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  const rel = related(p);
  return shell({
    title: withName(p.seotitle || p.title), description: p.description, url: p.url, image, type: 'article', nav: 'blog',
    extra: `<meta property="article:published_time" content="${p.date}">${p.cat ? `<meta property="article:section" content="${esc(p.cat)}">` : ''}\n${graph(...g)}`,
    main: `<main>
<article class="art">
<header class="art__head"><div class="wrap">
  <nav class="crumbs" aria-label="Хлебные крошки"><a href="/">Главная</a><a href="/blog/">Блог</a>${p.cat ? `<a href="${catUrl(p.cat)}">${esc(p.cat)}</a>` : ''}</nav>
  <div class="art__top${p.cover ? '' : ' art__top--solo'}"><div>
  <h1>${esc(p.title)}</h1>
  ${p.lead ? `<p class="art__lead">${esc(p.lead)}</p>` : ''}
  <div class="art__meta"><img src="assets/img/agasi/face.jpg" width="44" height="44" alt=""><span><a href="/path/">Агаси Аракелян</a><small><time datetime="${p.date}">${ruDate(p.date)}</time> · ${Math.max(1, Math.round(words / 180))} мин чтения${p.views ? ` · ${num(p.views)} просмотров` : ''}</small></span></div>
  </div>${p.cover ? `<div class="art__cover"><img src="${p.cover}" ${isArticle ? 'width="1200" height="675" ' : ''}alt="${esc(p.coveralt || p.title)}" fetchpriority="high"></div>` : ''}</div>
</div></header>
<div class="art__body light"><div class="wrap art__grid${toc.length > 2 ? '' : ' art__grid--solo'}">
  ${toc.length > 2 ? `<aside class="toc"><b>В статье</b><ol>${toc.map((t) => `<li><a href="${p.url}#${t.id}">${esc(t.text)}</a></li>`).join('')}</ol></aside>` : ''}
  <div class="txt">
${html}
${videosFor(p.slug).length ? `    <p class="seealso"><strong>Видео по теме:</strong> ${videosFor(p.slug).slice(0, 2).map((l) => `<a href="${l.url}">${esc(l.t)}</a>`).join(', ')}</p>\n` : ''}    <aside class="author"><img src="assets/img/agasi/face.jpg" width="96" height="96" alt="Агаси Аракелян"><div><b>Агаси Аракелян</b><p>Основатель KelyanMedia, развивает Enter Group и WhiteWay. Пишет о маркетинге, ИИ и карьере.</p><p><a href="https://t.me/agasiarakelyan" target="_blank" rel="noopener">Telegram</a> · <a href="https://www.youtube.com/@agasimain" target="_blank" rel="noopener">YouTube</a> · <a href="/path/">Об авторе</a></p></div></aside>
  </div>
</div></div>
</article>
${isArticle && p.cat !== 'SEO и GEO' ? `<section class="appcta"><div class="wrap appcta__in"><div><h2>Учите маркетинг по несколько минут в день</h2><p>Бесплатное приложение: уроки, тесты, грейды от Junior до Senior и генератор резюме.</p></div><a class="btn btn--solid" href="/app/">Посмотреть приложение <span class="arr">↗</span></a></div></section>` : isArticle ? `<section class="appcta"><div class="wrap appcta__in"><div><h2>Нужны заявки из поиска?</h2><p>KelyanMedia занимается SEO, контекстной рекламой и сайтами. Посмотрите направления и кейсы с цифрами.</p></div><a class="btn btn--solid" href="/companies/kelyanmedia/">О компании <span class="arr">↗</span></a></div></section>` : ''}
<section class="reel reel--posts"><div class="wrap reel__head"><div class="reel__title"><h2>Ещё по теме</h2><a href="/blog/">Все статьи →</a></div>
<div class="reel__arrows"><button aria-label="Назад"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M15 5l-7 7 7 7"/></svg></button><button aria-label="Вперёд"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
<div class="reel__track">${rel.map(card).join('')}</div></section>
</main>` });
}

/* ---------- сборка ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
for (const d of ['assets', 'css', 'js']) fs.cpSync(path.join(ROOT, d), path.join(OUT, d), { recursive: true, filter: (s) => !/\.DS_Store$|posts\.js$|\/assets\/img\/(hero|robe|sign|stage)\.webp$/.test(s) });

const catList = [...new Set(all.map((p) => p.cat).filter(Boolean))].map((c) => ({ c, posts: all.filter((p) => p.cat === c) }));
const chips = (on) => `<nav class="bfilter" aria-label="Рубрики"><a href="/blog/"${on ? '' : ' class="on" aria-current="page"'}>Все<sup>${all.length}</sup></a>${catList.map(({ c, posts }) => `<a href="${catUrl(c)}"${on === c ? ' class="on" aria-current="page"' : ''}>${esc(c)}<sup>${posts.length}</sup></a>`).join('')}</nav>`;
const fill = (h) => h.replace(/<div data-posts="(\d+)"><\/div>/g, (_, n) => `<div class="pgrid">${all.slice(0, +n).map(card).join('\n')}</div>`)
  .replace('<!--companies-->', () => reelCards()).replace('<!--panels-->', () => panels()).replace('<!--lessons-->', () => lessonCards()).replace('<!--cats-->', () => chips()).replace(/<!--socials([^>]*)-->/, (_, a) => socialCards(a));
const orgLd = (c) => ({ '@type': 'Organization', '@id': SITE + companyUrl(c) + '#org', name: c.title, url: c.site, description: c.lead, image: `${SITE}/${c.wide}`, areaServed: { '@type': 'Country', name: 'Узбекистан' }, knowsAbout: c.tiles.map(([h]) => h), ...(c.slug === 'kelyanmedia' ? { founder: { '@id': SITE + '/#agasi' }, foundingDate: '2020' } : {}) });
const pageLd = {
  index: () => graph(AUTHOR, { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'Агаси Аракелян', inLanguage: 'ru', publisher: { '@id': SITE + '/#agasi' } }),
  path: () => graph({ '@type': 'ProfilePage', url: SITE + '/path/', inLanguage: 'ru', mainEntity: AUTHOR }, crumbsLd([['Главная', '/'], ['Мой путь', '/path/']])),
  companies: () => graph({ '@type': 'ItemList', name: 'Компании Агаси Аракеляна', itemListElement: COMPANIES.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + companyUrl(c), name: c.title })) }, AUTHOR, crumbsLd([['Главная', '/'], ['Компании', '/companies/']])),
  contact: () => graph({ '@type': 'ContactPage', url: SITE + '/contact/', inLanguage: 'ru', mainEntity: AUTHOR }, crumbsLd([['Главная', '/'], ['Контакты', '/contact/']])),
};
for (const name of PAGES) {
  let h = read(name + '.html');
  const title = h.match(/<title>([^<]*)/)[1], description = (h.match(/name="description" content="([^"]*)/) || [])[1] || '', bare = / data-bare/.test(h);
  const tags = headTags({ title, description, url: pageUrl(name), image: 'assets/img/og.jpg', extra: pageLd[name] ? pageLd[name]() : '', ...(name === '404' ? { robots: 'noindex' } : {}) });
  h = fill(h).replace(/\?v=\d+/g, '?v=' + V).replace(/<script src="js\/posts\.js[^>]*><\/script>\n?/g, '').replace(/<meta name="robots"[^>]*>\n?/g, '')
    .replace(/(<meta name="viewport"[^>]*>)/, '$1\n<base href="/">')
    .replace('</head>', () => (name === '404' ? tags.replace(/\n<link rel="canonical"[^>]*>/, '') : tags) + '\n</head>')
    .replace(/(<body[^>]*>)/, (b) => `${b}\n${METRIKA_NS}\n${header(name)}`)
    .replace('</main>', () => '</main>' + (bare ? '' : '\n' + footer(name)));
  write(name === 'index' || name === '404' ? name + '.html' : `${name}/index.html`, h);
}

if (DATA) {
  for (const [from, to] of covers) if (fs.existsSync(from)) { fs.mkdirSync(path.dirname(path.join(OUT, to)), { recursive: true }); fs.copyFileSync(from, path.join(OUT, to)); }
  if (fs.existsSync(path.join(DATA, 'uploads'))) fs.cpSync(path.join(DATA, 'uploads'), path.join(OUT, 'uploads'), { recursive: true });
}

/* ---------- компании, курс, уроки ---------- */
COMPANIES.forEach((c, i) => {
  const [title, description] = COMPANY_SEO[c.slug], url = companyUrl(c);
  write(url + 'index.html', shell({ title, description, url, image: c.wide, nav: 'companies', main: companyMain(i),
    extra: graph(orgLd(c), { '@type': 'AboutPage', url: SITE + url, name: title, inLanguage: 'ru', about: { '@id': SITE + url + '#org' } }, AUTHOR, crumbsLd([['Главная', '/'], ['Компании', '/companies/'], [c.title, url]])) }));
});
const videoLd = (l) => ({ '@type': 'VideoObject', '@id': SITE + l.url + '#video', name: l.t, description: l.about, thumbnailUrl: [`${SITE}/assets/img/yt/${l.id}.jpg`], uploadDate: l.date, duration: `PT${Math.floor(l.sec / 60)}M${l.sec % 60}S`, embedUrl: `https://www.youtube.com/embed/${l.id}`, url: SITE + l.url, inLanguage: 'ru', author: { '@id': SITE + '/#agasi' } });
LESSONS.forEach((l, k) => {
  const bad = l.related.filter((s) => !bySlug[s]);
  if (bad.length) (DATA ? warnings : problems).push(`${l.slug}: нет статей ${bad.join(', ')}`);
  write(l.url + 'index.html', shell({ title: withName(l.t), description: cut(`${l.about} ${l.points.slice(0, 2).join('. ')}.`, 165), url: l.url, image: `assets/img/yt/${l.id}.jpg`, type: 'video.other', nav: 'materials', main: lessonMain(k, l.related.filter((s) => bySlug[s]).map((s) => card(bySlug[s])).join('\n')),
    extra: graph(videoLd(l), AUTHOR, crumbsLd([['Главная', '/'], ['Курс «Карьера в digital»', '/lessons/'], [l.t, l.url]])) }));
});
write('lessons/index.html', shell({ title: 'Бесплатный курс «Карьера в digital»: 9 видеоуроков', description: 'Бесплатный видеокурс для начинающих: найм, фриланс или бизнес, нужные навыки, резюме и собеседование, рост в компании, работа без выгорания.', url: '/lessons/', image: 'assets/img/og.jpg', nav: 'materials', main: courseMain(),
  extra: graph({ '@type': 'Course', name: 'Карьера в digital', description: 'Вводное видео и девять уроков для тех, кто начинает работать в digital.', url: SITE + '/lessons/', inLanguage: 'ru', isAccessibleForFree: true, provider: { '@id': SITE + '/#agasi' }, offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD', category: 'Free' }, hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `PT${Math.round(LESSONS.reduce((a, l) => a + l.sec, 0) / 60)}M` } },
    { '@type': 'ItemList', itemListElement: LESSONS.map((l, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + l.url, name: l.t })) }, AUTHOR, crumbsLd([['Главная', '/'], ['Курс «Карьера в digital»', '/lessons/']])) }));

/* ---------- рубрики ---------- */
for (const { c, posts } of catList) {
  const [slug, title, description, intro] = CATS[c], url = catUrl(c);
  write(url + 'index.html', shell({ title, description, url, image: 'assets/img/og.jpg', nav: 'blog', robots: posts.length < 3 ? 'noindex,follow' : undefined,
    extra: graph({ '@type': 'CollectionPage', url: SITE + url, name: title, description, inLanguage: 'ru', mainEntity: { '@type': 'ItemList', itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + p.url, name: p.title })) } }, crumbsLd([['Главная', '/'], ['Блог', '/blog/'], [c, url]])),
    main: `<main>
<section class="phero phero--cat light"><div class="wrap">
  <span class="eyebrow">Блог · рубрика</span>
  <h1 style="margin-top:26px">${esc(c)}</h1>
  <div class="phero__meta"><p>${esc(intro)}</p></div>
</div></section>
<section class="sec light" style="padding-top:0"><div class="wrap">
  ${chips(c)}
  <div class="pgrid" id="blog">${posts.map(card).join('\n')}</div>
</div></section>
</main>` }));
}

/* ---------- статьи и блог ---------- */
for (const p of all) write(p.url + 'index.html', postPage(p));

write('blog/index.html', shell({
  title: 'Блог о нейросетях, маркетинге и карьере — Агаси Аракелян', description: 'Статьи о нейросетях для работы, маркетинге, рекламе, SEO и поиске первой работы. Разборы, инструкции и готовые промпты.', url: '/blog/', image: 'assets/img/og.jpg', nav: 'blog',
  extra: ld({ '@context': 'https://schema.org', '@type': 'Blog', name: 'Блог Агаси Аракеляна', url: SITE + '/blog/', inLanguage: 'ru', author: AUTHOR, blogPost: articles.slice(0, 50).map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: SITE + a.url, datePublished: a.date })) }),
  main: `<main>
<section class="phero light"><div class="wrap">
  <span class="eyebrow">Блог</span>
  <h1 style="margin-top:26px">Мой <em>блог</em></h1>
  <div class="phero__meta"><p>Нейросети, маркетинг, реклама и работа для тех, кто начинает. Разборы, инструкции и готовые промпты.</p>
  <a class="btn btn--solid" href="https://t.me/agasiarakelyan" target="_blank" rel="noopener">Новые — в Telegram <span class="arr">↗</span></a></div>
</div></section>
<section class="sec light" style="padding-top:0"><div class="wrap">
  ${chips()}
  <div class="pgrid" id="blog">${all.map(card).join('\n')}</div>
</div></section>
</main>` }));

if (SERVER) {
  fs.cpSync(path.join(ROOT, 'admin'), path.join(OUT, 'admin'), { recursive: true, filter: (s) => !s.endsWith('.DS_Store') });
  write('admin/config.json', JSON.stringify({ site: SITE, metrika: CFG.metrika, cats: Object.keys(CATS), v: crypto.createHash('sha1').update(['app.js', 'style.css'].map((f) => fs.readFileSync(path.join(ROOT, 'admin', f))).join()).digest('hex').slice(0, 8) }));
  write('e.php', read('server/e.php'));
  // на своём сервере старые адреса переезжают настоящим 301, его отдаёт index.php
  const enc = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, encodeURI(v)]));
  const ids = Object.fromEntries(Object.entries(WP_IDS).map(([id, slug]) => [id, MOVED[slug] || (slug ? `/${slug}/` : '/')]));
  const php = read('server/index.php').replace('/*MOVED*/', () => JSON.stringify({ exact: enc(MOVED), prefix: enc(MOVED_PREFIX), temp: MOVED_TEMP, query: MOVED_QUERY, ids: enc(ids) }, null, 1));
  write('index.php', php);
} else for (const [from, to] of Object.entries(MOVED)) if (!from.endsWith('.xml') && !fs.existsSync(path.join(OUT, from, 'index.html'))) {
  const u = encodeURI(to);
  write(from.endsWith('.html') ? from : `${from}/index.html`, `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Страница переехала</title><link rel="canonical" href="${SITE}${u}"><meta http-equiv="refresh" content="0;url=${u}"></head><body><a href="${u}">Страница переехала</a></body></html>`);
}

const img = (p) => (p.kind === 'article' && p.cover ? [p.cover, ...(p.figs || []).map((f) => `assets/img/blog/${p.slug}/${f.id}.jpg`).filter((f) => fs.existsSync(path.join(ROOT, f)))] : []);
const newest = (list) => list.map((p) => p.updated || p.date).sort().at(-1);
// lastmod — только там, где дата настоящая: иначе поисковики перестают ей верить
const urls = [['/'], ['/blog/', newest(all)], ...catList.filter(({ posts }) => posts.length > 2).map(({ c, posts }) => [catUrl(c), newest(posts)]), ['/companies/'], ...COMPANIES.map((c) => [companyUrl(c), null, [c.wide]]), ['/lessons/'], ...LESSONS.map((l) => [l.url, null, [`assets/img/yt/${l.id}.jpg`]]),
  ...['path', 'materials', 'app', 'contact'].map((p) => [`/${p}/`]), ...all.map((p) => [p.url, p.updated || p.date, img(p)])];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.map(([u, d, im = []]) => `<url><loc>${SITE}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}${im.map((x) => `<image:image><image:loc>${SITE}/${x}</image:loc></image:image>`).join('')}</url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nClean-param: utm_source&utm_medium&utm_campaign&utm_content&utm_term&yclid&gclid&fbclid&ysclid\n\nSitemap: ${SITE}/sitemap.xml\n`);
// подтверждение прав в Вебмастере и Search Console, ключ IndexNow. Файлы должны лежать на сайте всегда
if (CFG.yandex) write(`yandex_${CFG.yandex}.html`, `<html>\n    <head>\n        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">\n    </head>\n    <body>Verification: ${CFG.yandex}</body>\n</html>\n`);
if (CFG.google) write(`${CFG.google}.html`, `google-site-verification: ${CFG.google}.html`);
if (CFG.indexnow) write(`${CFG.indexnow}.txt`, CFG.indexnow);
if (fs.existsSync(path.join(ROOT, 'assets/img/favicon.ico'))) fs.copyFileSync(path.join(ROOT, 'assets/img/favicon.ico'), path.join(OUT, 'favicon.ico'));
write('rss.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Агаси Аракелян — блог</title><link>${SITE}/blog/</link><description>Нейросети, маркетинг и карьера</description><language>ru</language>\n${articles.slice(0, 30).map((a) => `<item><title>${esc(a.title)}</title><link>${SITE}${a.url}</link><guid>${SITE}${a.url}</guid><pubDate>${new Date(a.date + 'T06:00:00Z').toUTCString()}</pubDate><description>${esc(a.description)}</description></item>`).join('\n')}\n</channel></rss>\n`);
write('llms.txt', `# Агаси Аракелян\n\n> Предприниматель из Ташкента, основатель KelyanMedia, развивает Enter Group Media, Enter Group Events и WhiteWay. Блог о нейросетях, маркетинге, SEO и карьере.\n\n${[...new Set(articles.map((a) => a.cat))].map((c) => `## ${c}\n\n${articles.filter((a) => a.cat === c).map((a) => `- [${a.title}](${SITE}${a.url}): ${a.description}`).join('\n')}`).join('\n\n')}\n\n## Компании\n\n${COMPANIES.map((c) => `- [${c.title}](${SITE}${companyUrl(c)}): ${COMPANY_SEO[c.slug][1]}`).join('\n')}\n\n## Бесплатный курс «Карьера в digital»\n\n${LESSONS.map((l) => `- [${l.n}. ${l.t}](${SITE}${l.url}): ${l.about}`).join('\n')}\n\n## Об авторе\n\n- [Мой путь](${SITE}/path/): биография Агаси Аракеляна\n- [Контакты](${SITE}/contact/)\n- [Приложение для изучения маркетинга](${SITE}/app/)\n`);

const short = articles.map((a) => [a.slug, a.chars]).filter(([, n]) => n < 12000);
console.log(`Готово: статей ${articles.length}, заметок ${notes.length}, адресов в карте ${urls.length}`);
if (short.length && !SERVER) console.log('Короче 12 000 знаков:', short.map(([s, n]) => `${s} (${n})`).join(', '));
if (warnings.length) console.log('Заметки:\n' + warnings.join('\n'));
if (problems.length) { console.log('ПРОБЛЕМЫ:\n' + problems.join('\n')); process.exitCode = 1; }

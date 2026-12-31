/* ============================================================
   Агаси Аракелян — личный сайт. Фронт без зависимостей.
   Компании лежат в COMPANIES, видео — в VIDEOS, заметки блога — в js/posts.js.
   ============================================================ */

const CO = 'assets/img/co/';
const CS = CO + 'cases/';
const EG = 'https://enter-group.uz/case/';
const WW = 'https://whiteway.uz/portfolio/';

// Компании: главная (карусель), «Мои компании» (горизонтальный скролл) и company.html?c=N.
// cover — портретная обложка (карточки), wide — широкая (страница компании).
// cases: [название, подзаголовок, результат, обложка, ссылка на кейс].
const COMPANIES = [
  {
    slug: 'kelyanmedia', ratio: '4 / 3', tag: 'Performance-агентство', title: 'KelyanMedia', accent: 'лидогенерация',
    site: 'https://kelyanmedia.com/', siteName: 'kelyanmedia.com',
    cover: CO + 'cover-km-p.jpg', wide: CO + 'cover-km-w.jpg',
    desc: 'ТОП-5 в Узбекистане по лидогенерации в поиске',
    lead: 'Маркетинговое диджитал-агентство по лидогенерации в поисковых системах и разработке сайтов. С 2020 года помогаем бизнесу выстраивать онлайн-присутствие и получать заявки из поиска.',
    about: 'Член Ассоциации маркетинга Узбекистана, сертифицированное агентство и партнёр Яндекса. Команда с международными сертификатами Google и результатами в Узбекистане, Европе, Украине и ОАЭ.',
    stats: [['2020', 'год основания'], ['ТОП-5', 'по лидогенерации в поиске'], ['150+', 'компаний-клиентов']],
    tiles: [
      ['SEO', 'Комплекс работ по оптимизации и продвижению сайта: рост органического трафика и конверсий.'],
      ['Контекстная реклама', 'Google Ads и Яндекс Директ. Быстрый запуск, низкий стартовый бюджет, клиенты уже через день.'],
      ['Разработка сайтов', 'Продающие сайты, которые работают как источник заявок, а не просто визитка.'],
    ],
    cases: [
      ['Microloans', 'PPC · Узбекистан', 'Кредитный маркетплейс: цена лида $3,3 при годовом бюджете всего $2 700.', CS + 'km-microloans.jpg'],
      ['Yahmo', 'PPC · Европа', 'Магазин одежды: CPA €28 и ROAS 6,72 при бюджете €21 000 за год.', CS + 'km-yahmo.jpg'],
      ['Camellia', 'PPC · Украина', 'Товары для дома и сада: рост пользователей на 264% за 13 месяцев.', CS + 'km-camellia.jpg'],
      ['Elcars', 'PPC · Украина', 'Автотовары: +20 000 пользователей за 12 месяцев.', CS + 'km-elcars.jpg'],
      ['Azimarinter', 'Web · Дубай', 'Логистика: многостраничный сайт со всеми услугами и блогом для статей.', CS + 'km-azimarinter.jpg'],
      ['Fomed', 'Web · Узбекистан', 'Клиника ринопластики: продающий сайт с направлениями и врачами.', CS + 'km-fomed.jpg'],
    ],
  },
  {
    slug: 'enter-group-media', ratio: '623 / 1024', tag: 'Рекламный холдинг', title: 'Enter Group Media', accent: 'медиа 360°',
    site: 'https://enter-group.uz/', siteName: 'enter-group.uz',
    cover: CO + 'cover-egm-p.jpg', wide: CO + 'cover-egm-w.jpg',
    desc: '800K+ подписчиков в собственной сетке аккаунтов',
    lead: 'Комплексный рекламный холдинг: продвигаем бренд онлайн и офлайн — от концепции до пост-продакшна. Каждый канал усиливает другой.',
    about: 'Собственная сетка аккаунтов на 800 000+ подписчиков в Instagram и 100 000+ в Telegram. Более 25 профильных специалистов в штате — клиенту не нужно искать сторонних исполнителей.',
    stats: [['800K+', 'подписчиков в Instagram'], ['100K+', 'в Telegram-каналах'], ['25+', 'специалистов в штате']],
    tiles: [
      ['Медиабаинг и наружка', 'Билборды в точках максимального трафика и медийные размещения с измеримым ROI.'],
      ['СМИ и инфлюенсеры', 'Нативные интеграции в изданиях Узбекистана и точечные кампании с блогерами.'],
      ['UGC контент-завод', 'Настоящие люди и живые истории: контент, который не выглядит как реклама, но продаёт.'],
    ],
    cases: [
      ['Shell ECM', 'Google Ads · SMM · SEO', '1 140 лидов за 4 месяца, цена обращения ниже на 38%, ТОП-3 в Google Maps.', CS + 'eg-shell.webp', EG + 'shell-ecm/'],
      ['KiwiPost', 'Google Ads · Instagram · UGC', 'Охват 1,8 млн за 3 месяца, +12 400 подписчиков и 38 500 переходов на сайт.', CS + 'eg-kiwipost.webp', EG + 'kiwipost/'],
      ['BQ Uzbekistan', 'SMM · UGC', 'Подписчики выросли с 1 400 до 7 600 за 3 месяца, ER 5,8%, 220+ UGC-материалов.', CS + 'eg-bq.webp', EG + 'bq-uzbekistan/'],
      ['Saba Nine', 'Сайт · SEO', 'Трёхъязычный корпоративный сайт: 47 запросов в ТОП-10 Google, трафик +380%.', CS + 'eg-saba.webp', EG + 'saba-nine/'],
      ['Eco Nutrition Lab', 'Стратегия 360°', 'Стратегия лидерства в категории: 9 направлений анализа и медиасплит на год.', CS + 'eg-ecolab.webp', EG + 'eco-lab/'],
      ['Easytap', 'UGC · Instagram', '5 UGC-роликов: 111 900 просмотров и 7 100+ взаимодействий.', CS + 'eg-easytap.webp', EG + 'easytap/'],
      ['Dary Belarusi', 'Блогеры · Reels', 'Нативные Reels у 8 блогеров: 69 675 просмотров за 2 месяца.', CS + 'eg-dary.webp', EG + 'dary-belarusi/'],
      ['Assali Laser', 'UGC · Блогеры', '56 600+ просмотров за 5 роликов и 1 750+ взаимодействий.', CS + 'eg-assali.webp', EG + 'assali-laser/'],
      ['EVOS', 'UGC · Reels', 'Ролики от 7 авторов: 38 456 просмотров и 941 действие в профиле.', CS + 'eg-evos.webp', EG + 'evos/'],
      ['Kinder House', 'Блогеры-мамы', '6 блогеров показали детский сад глазами родителей: 28 029 просмотров.', CS + 'eg-kinder.webp', EG + 'kinder-house/'],
    ],
  },
  {
    slug: 'enter-group-events', ratio: '623 / 1024', tag: 'Ивент-агентство', title: 'Enter Group Events', accent: 'события',
    site: 'https://enter-group.uz/services/enter-group-events/', siteName: 'enter-group.uz',
    cover: CO + 'cover-ege-p.jpg', wide: CO + 'cover-ege-w.jpg',
    desc: 'Pepsi, KPMG, JAC Motors, Uzum и Главная ёлка страны',
    lead: 'Организация мероприятий в Ташкенте под ключ — от камерной встречи до конференции на 500 человек. Проектируем впечатления, управляем хаосом и отвечаем за результат.',
    about: 'Слышим задачу бизнеса, а не только запрос. Каждое событие получает свою идею, драматургию и визуальный код — никаких шаблонов. Работаем по всему Узбекистану.',
    stats: [['47+', 'проектов в среднем за год'], ['7000+', 'гостей на самом крупном событии'], ['4+', 'года самое долгое партнёрство']],
    tiles: [
      ['Бизнес-события', 'Конференции, форумы, деловые завтраки, выставки и презентации.'],
      ['Корпоративы и команды', 'Новый год, награждения, юбилеи, тимбилдинги, квесты и выезды.'],
      ['BTL и PR', 'Промо-акции, сэмплинги, запуски продуктов и пресс-конференции.'],
    ],
    cases: [
      ['Главная ёлка страны 2025', 'Новогоднее шоу', 'Полный продакшн события национального масштаба: режиссура, сцена, артисты и промо-персонал.', CS + 'eg-yolka.webp', EG + 'glavnaya-yolka-strany-2025/'],
      ['Street Fest Tashkent', 'Фестиваль', 'Крупнейший танцевальный фестиваль: 5 стран, 1 500+ участников и 12 000+ зрителей.', CS + 'eg-street-fest.webp', EG + 'street-fest-tashkent/'],
      ['JAC Motors', 'Открытие завода', 'Церемония под ключ за 28 дней: 350+ гостей, 86 публикаций в СМИ, охват 2,4 млн.', CS + 'eg-jac.webp', EG + 'jac/'],
      ['Pepsi Sales Conference', 'Конференция + гала-ужин', 'Полный продакшн: сцена, звук, спикеры, артисты и ужин в стиле бренда.', CS + 'eg-pepsi-sales.webp', EG + 'pepsi-sales-conference-gala-dinner/'],
      ['Pepsi Quality Awards 2023', 'Церемония награждения', 'Награждение европейских победителей Pepsi Global Quality Excellence Awards.', CS + 'eg-pepsi-awards.webp', EG + 'pepsi-global-quality-excellence-awards-2023-europe-winners/'],
      ['Серия конференций Pepsi', '5 городов', 'Конференции для дистрибьюторов: сцена, LED-экраны и брендинг в едином стандарте.', CS + 'eg-pepsi-conf.webp', EG + 'pepsi-conferences/'],
      ['Тимбилдинг KPMG', 'Корпоратив', 'Летний тимбилдинг на 450 сотрудников: программа на весь день и логистика.', CS + 'eg-kpmg.webp', EG + 'kpmg-team-building/'],
      ['Rockstar Gaming Fest', '5 городов', 'Гейминг-фестиваль в Ташкенте, Самарканде, Бухаре, Фергане и Андижане.', CS + 'eg-rockstar.webp', EG + 'rockstar-gaming-fest/'],
      ['Pepsi Street Fest 2023', 'Фестиваль', '110+ участников баттлов, 3 000+ зрителей и охват в медиа 700 000+.', CS + 'eg-pepsi-street.webp', EG + 'pepsi-street-fest-2023/'],
      ['PepsiCo · 250 лет США', 'Бренд-зоны', 'Три бренд-зоны Pepsi, Lipton и 7UP на мероприятии в честь 250-летия Америки.', CS + 'eg-usa250.webp', EG + 'pepsi-brand-zones-usa-250/'],
      ['Открытие KiwiPost', 'Запуск бренда', 'Премиальное открытие с красной дорожкой, блогерами и СМИ.', CS + 'eg-kiwi-opening.webp', EG + 'kiwipost-opening/'],
      ['Uzum Bank', 'BTL', 'Промо-стойки с фишками сборной Узбекистана: 4 точки, 5 дней, 1 500+ контактов.', CS + 'eg-uzum-bank.webp', EG + 'uzum-bank/'],
      ['Uzum Avto', 'BTL', 'Промоутеры на автобазарах 4 городов помогали установить приложение по QR-коду.', CS + 'eg-uzum-avto.webp', EG + 'uzum-avto-btl-aktivnost-na-avtobazarah/'],
      ['KiwiPost в парках', 'BTL', 'Брендированные инсталляции и регистрация по QR-коду с бонусом $8.', CS + 'eg-kiwi-btl.webp', EG + 'kiwipost-btl-parks/'],
      ['ADLER · 11 лет', 'Юбилей компании', 'Статусный вечер под ключ за 7 дней: 80+ гостей и 12 публикаций в СМИ.', CS + 'eg-adler.webp', EG + 'adler/'],
    ],
  },
  {
    slug: 'whiteway', ratio: '1440 / 760', tag: 'SMM-агентство', title: 'WhiteWay', accent: 'соцсети',
    site: 'https://whiteway.uz/', siteName: 'whiteway.uz',
    cover: CO + 'cover-ww-p.jpg', wide: CO + 'cover-ww-w.jpg',
    desc: 'SMM, таргет и личный бренд под ключ',
    lead: 'SMM-агентство полного цикла: ведём соцсети, запускаем таргет и строим личные бренды. Фокус — заявки и продажи, а не лайки ради лайков.',
    about: 'Сильная сторона — аналитика: решения принимаются на основе данных, а в коммуникацию с аудиторией внедряются ИИ-агенты. Опыт в B2B и B2C, основные площадки — Instagram и Facebook.',
    stats: [['3+ млн', 'просмотров в месяц у BQ'], ['11 233+', 'подписчиков с нуля'], ['$1,8', 'цена лида для Estet']],
    tiles: [
      ['SMM под ключ', 'Стратегия, упаковка, контент, Reels и Stories. План согласуется раз в месяц.'],
      ['Таргет', 'Реклама в Instagram и Facebook, которая приводит заявки, а не просмотры.'],
      ['Личный бренд', 'Делаем вас экспертом, которого находят по имени и которому доверяют до встречи.'],
    ],
    cases: [
      ['BQ', 'Бытовая техника', 'С 0 до 11 233+ подписчиков и 3+ млн просмотров в месяц, покупатели на Uzum.', CS + 'ww-bq.webp', WW + 'brend-maloj-bytovoj-tehniki-bq/'],
      ['Estet', 'Производитель дверей', '+6 000 подписчиков, 1 млн+ просмотров в месяц и лид за $1,8.', CS + 'ww-estet.webp', WW + 'proizvoditel-dverej-estet/'],
      ['F-GOST', 'Личный бренд', '+6 312 подписчиков и 1,3 млн просмотров в месяц у эксперта по технадзору.', CS + 'ww-f-gost.webp', WW + 'lichnyj-brend-f-gost/'],
      ['Gamma D’ORO', 'Нишевая парфюмерия', 'Подписчики с 250 до 3 827, охват +270%, таргет от $0,02.', CS + 'ww-gamma.webp', WW + 'set-magazinov-nishevoj-parfyumerii-gamma-doro/'],
      ['KiwiPost', 'Marketing 360°', 'Соцсети, сайт, BTL, PR и блогеры в единой воронке до регистрации в приложении.', CS + 'ww-kiwipost.webp', WW + 'kiwipost/'],
      ['Sarkor', 'Интернет-провайдер', 'Продуктовые и образовательные рубрики и фирменный персонаж-енот.', CS + 'ww-sarkor.webp', WW + 'sarkor/'],
    ],
  },
];
// кадры для карусели и скролла: обложка + три кейса
COMPANIES.forEach((c) => { c.seq = [c.cover, ...c.cases.slice(0, 3).map((x) => x[3])]; c.video = ''; });

// Курс «Карьера в digital» с сайта agasiarakelyan.com: вводное видео и 9 уроков.
const LESSONS = [
  ['BM6TOJc5e6g', 'Вводное', 'Начни с этого, если хочешь в Digital'],
  ['46X6VcQcGYI', 'Урок 1', 'Как выбрать свой путь: найм, фриланс или бизнес'],
  ['OtRhWbIvSDE', 'Урок 2', 'Рабочие инструменты для продуктивности в 2026'],
  ['MbM19lGf8XM', 'Урок 3', 'Какие навыки нужны, чтобы быть дальше других'],
  ['dFx41FWK3Lc', 'Урок 4', 'Как быть эффективным и построить систему вокруг себя'],
  ['Nwoq7afsieA', 'Урок 5', 'Как управлять командой, чтобы тебя уважали'],
  ['dIrWc_OXpd8', 'Урок 6', 'Как составить резюме и пройти собеседование в ТОП-компанию'],
  ['tajrZCjZPsw', 'Урок 7', 'Как расти в компании и стать незаменимым в 2026 году'],
  ['Sss_OKnK3ho', 'Урок 8', 'Как строить карьеру без стресса и выгорания'],
  ['IbI9x-EY4Qo', 'Урок 9', 'Кем быть через 10 лет: профессии, которые не исчезнут'],
];

const VIDEOS = [
  ['M4M20rLJuc8', 'Как изучить маркетинг в 2025 году с нуля?'],
  ['BM6TOJc5e6g', 'Начни с этого, если хочешь в Digital'],
  ['VXh4b27mvEU', 'Не допускайте эти ошибки, если не хотите потерять клиентов'],
  ['46X6VcQcGYI', 'Как выбрать свой путь: найм, фриланс или бизнес'],
  ['OtRhWbIvSDE', 'Рабочие инструменты для продуктивности в 2026'],
  ['MbM19lGf8XM', 'Какие навыки нужны, чтобы быть дальше других'],
  ['dFx41FWK3Lc', 'Как быть эффективным и построить систему вокруг себя'],
  ['Nwoq7afsieA', 'Как управлять командой, чтобы тебя уважали'],
  ['dIrWc_OXpd8', 'Как составить резюме и пройти собеседование в ТОП-компанию'],
  ['k4fPtj7GcDQ', 'Как выбрать наставника и не потерять деньги?'],
  ['UPqDAFfZda0', 'Как успешно пройти собеседование?'],
  ['PCfod2LR6SI', 'Как выстроить тайм-менеджмент'],
];

const PAGES = {
  'index.html': 'Главная',
  'companies.html': 'Мои компании',
  'company.html': 'Компания',
  'path.html': 'Мой путь',
  'materials.html': 'Полезные материалы',
  'blog/': 'Блог',
  'contact.html': 'Связь',
  'app.html': 'Приложение',
  'lesson.html': 'Урок',
  '404.html': '404',
};
const NAV = ['companies.html', 'path.html', 'materials.html', 'app.html', 'blog/', 'contact.html'];
const SOCIALS = [
  { name: 'Telegram', handle: '@agasiarakelyan', url: 'https://t.me/agasiarakelyan', what: 'Пишу и отвечаю лично',
    art: '<path d="M9 10h46v30H29L17 51V40H9z"/><path d="M18 20h28M18 27h28M18 34h15"/>',
    icon: '<path d="M21 4 3 11l5.5 2L10 19l3-3.6 4.5 3.6L21 4Z"/><path d="M8.5 13 17 7"/>' },
  { name: 'Instagram', handle: '@agasimain', url: 'https://www.instagram.com/agasimain/', what: 'Жизнь и работа в кадре',
    art: '<circle cx="19" cy="12" r="5"/><path d="M19 17v21M19 38l-6 17M19 38l6 17M19 23l11 5"/><rect x="40" y="13" width="11" height="19" rx="2.5"/><path d="M45.500 32v13M45.500 45l-7 11M45.500 45l7 11"/><circle class="rec" cx="45.500" cy="18.500" r="1.800"/>',
    icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/>' },
  { name: 'YouTube', handle: '@agasimain', url: 'https://www.youtube.com/@agasimain', what: 'Уроки о маркетинге и карьере',
    art: '<circle cx="19" cy="15" r="5"/><path d="M19 20v18h12v17M19 26l10 5"/><path d="M11 24v31M11 41h13M24 41v14"/><rect x="40" y="21" width="15" height="11" rx="2.500"/><path d="M40 26.500l-6-3.500v7z"/><path d="M47.500 32v13M47.500 45l-7 11M47.500 45l7 11"/><circle class="rec" cx="51" cy="25" r="1.800"/>',
    icon: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.2 5 2.8-5 2.8Z" fill="currentColor" stroke="none"/>' },
];
const PRELOAD_WORDS = ['SEO?', 'Медиа?', 'Ивенты?', 'SMM?', 'Это всё — мои компании'];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pad2 = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// у статей и блога адреса вида /blog/…/, раздел меню они называют сами в data-nav
const current = document.body.dataset.nav || location.pathname.split('/').pop() || 'index.html';
const noHover = matchMedia('(hover: none)').matches;

/* ---------- Layout: header, menu, footer ---------- */
function layout() {
  const active = { 'company.html': 'companies.html', 'lesson.html': 'materials.html' }[current] || current;
  const links = NAV.map((h) => `<a href="${h}"${h === active ? ' class="is-active"' : ''}>${PAGES[h]}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
    <header class="header">
      <a class="logo" href="index.html"><b>©</b> Агаси Аракелян</a>
      <nav class="nav">${links}</nav>
      <button class="burger" aria-label="Меню"></button>
    </header>
    <div class="menu">
      <nav><a href="index.html">Главная</a>${links}</nav>
      <small>KelyanMedia · Enter Group · WhiteWay</small>
    </div>`);
  // pages marked <body data-bare> (404) keep the header but skip the big footer
  if (!('bare' in document.body.dataset)) $('main').insertAdjacentHTML('afterend', `
    <footer class="footer" id="contact">
      <div class="wrap">
        <div class="footer__top">
          <div>
            <span class="eyebrow" data-reveal>Следующий шаг</span>
            <h2 data-reveal style="margin-top:18px">Пора, чтобы ваш бизнес
              <span class="rot"><span>находили</span><span>узнавали</span><span>выбирали</span><span>рекомендовали</span></span></h2>
          </div>
          <a class="orbit" href="${SOCIALS[0].url}" target="_blank" rel="noopener" data-magnet>
            <svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="orb" d="M100 100m-86 0a86 86 0 1 1 172 0a86 86 0 1 1 -172 0"/></defs>
              <text><textPath href="#orb" textLength="532" lengthAdjust="spacing">написать · telegram · @agasiarakelyan ·</textPath></text></svg>
            <span class="round">Написать<br>↗</span>
          </a>
        </div>
        <div data-socials></div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} Агаси Аракелян · Ташкент</span>
          <nav>${links}</nav>
          <button class="totop" type="button">Наверх ↑</button>
        </div>
      </div>
    </footer>`);
  const rot = $$('.rot span');
  if (rot.length) {
    let r = 0;
    setInterval(() => { r = (r + 1) % rot.length; rot.forEach((s) => { s.style.transform = `translateY(${-r * 100}%)`; }); }, 1700);
    $('.totop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  }
  // data-socials="cards": bigger cards with a line illustration of how each channel is made
  $$('[data-socials="cards"]').forEach((box) => {
    box.removeAttribute('data-socials');
    box.className = 'scards';
    box.innerHTML = SOCIALS.map((s, i) => `
      <a class="scard" href="${s.url}" target="_blank" rel="noopener" data-reveal style="--d:${0.1 + i * 0.08}s">
        <svg class="scard__art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s.art}</svg>
        <span class="scard__go">↗</span>
        <span class="scard__tx"><small>${s.what}</small><b>${s.name}</b><i>${s.handle}</i></span>
      </a>`).join('');
  });
  $$('[data-socials]').forEach((box) => {
    box.className = 'soc';
    box.innerHTML = SOCIALS.map((s, i) => `
      <a class="soc__it" href="${s.url}" target="_blank" rel="noopener" data-reveal style="--d:${i * 0.08}s">
        <span class="soc__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${s.icon}</svg></span>
        <span class="soc__tx"><b>${s.name}</b><small>${s.handle}</small></span>
        <span class="soc__go">↗</span>
      </a>`).join('');
  });
  $('.burger').addEventListener('click', () => document.documentElement.classList.toggle('menu-open'));
  // header switches to dark ink while it sits over a light section
  const header = $('.header');
  const tone = () => {
    const el = document.elementsFromPoint(innerWidth / 2, 36).find((n) => !header.contains(n) && !n.closest('.curtain,.menu'));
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

/* ---------- Curtain: preloader and page transitions ---------- */
const curtain = $('#curtain');
const cWord = $('.curtain__word', curtain);
const cText = $('span', cWord);

async function intro() {
  document.documentElement.classList.add('lock');
  const first = current === 'index.html' && !sessionStorage.getItem('seen');
  if (first) {
    cText.textContent = PRELOAD_WORDS[0];
    await wait(150);
    cWord.classList.add('is-on');
    await wait(800);
    for (let i = 1; i < PRELOAD_WORDS.length; i++) {
      cText.textContent = PRELOAD_WORDS[i];
      if (i === PRELOAD_WORDS.length - 1) { cWord.classList.add('is-final'); await wait(1300); }
      else await wait(560);
    }
    sessionStorage.setItem('seen', '1');
  } else {
    cText.textContent = document.body.dataset.label || PAGES[current] || '';
    cWord.classList.add('is-on');
    await wait(550);
  }
  lift();
}
function lift() {
  curtain.classList.remove('is-rising');
  curtain.classList.add('is-up');
  cWord.classList.remove('is-on');
  document.documentElement.classList.remove('lock');
  setTimeout(() => {
    reveal();
    document.body.classList.add('is-in');
    dispatchEvent(new Event('page:in'));
  }, 250);
}
function leave(href) {
  const file = /(^|\/)blog\//.test(href) ? 'blog/' : href.split('/').pop().split(/[?#]/)[0] || (href === '/' ? 'index.html' : 'blog/');
  document.documentElement.classList.remove('menu-open');
  cWord.classList.remove('is-final');
  cText.textContent = PAGES[file] || '';
  curtain.classList.add('is-below');
  curtain.classList.remove('is-up');
  void curtain.offsetHeight;
  curtain.classList.remove('is-below');
  curtain.classList.add('is-rising');
  setTimeout(() => cWord.classList.add('is-on'), 250);
  setTimeout(() => { location.href = href; }, 800);
}
function links() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    const href = a.getAttribute('href');
    if (/^(https?:|mailto:|tel:)/.test(href) || !/(\.html|\/)([?#].*)?$/.test(href)) return;
    const to = new URL(a.href);
    if (to.pathname === location.pathname && to.search === location.search && to.hash) return;
    e.preventDefault();
    leave(href);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) lift(); });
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
    } else if (ch.nodeType === 1 && ch.tagName !== 'BR') walk(ch);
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
  if (el.dataset.ready) return;
  el.dataset.ready = '1';
  const seq = (el.dataset.seq || '').split(',').filter(Boolean);
  const src = el.dataset.video;
  const STEP = 850;
  el.style.setProperty('--step', STEP + 'ms');
  // первый кадр грузим сразу: в горизонтальном скролле lazy-картинки иногда не догружаются
  el.innerHTML = seq.map((s, i) => `<img src="${s}" alt=""${i === 0 ? ' class="on"' : ' loading="lazy"'}>`).join('')
    + (src ? `<video src="${src}" muted loop playsinline preload="none"></video>` : `<div class="media__bars">${seq.map(() => '<i></i>').join('')}</div>`);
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
    show(seq.length > 1 ? 1 : 0);
    timer = setInterval(() => show((idx + 1) % seq.length), STEP);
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

/* ---------- Home: companies carousel ---------- */
function reel() {
  const track = $('.reel__track[data-companies]');
  if (!track) return;
  track.innerHTML = COMPANIES.map((c, i) => `
    <a class="card" href="company.html?c=${i + 1}" data-hover>
      <div class="media" data-seq="${c.seq.join(',')}" data-video="${c.video}"></div>
      <span class="card__go">↗</span>
      <div class="card__body">
        <div class="card__kicker">Компания ${pad2(i + 1)}</div>
        <div class="card__name">${c.title}<br><i>${c.accent}</i></div>
        <div class="card__desc">${c.desc}</div>
      </div>
    </a>`).join('');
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
  const n = COMPANIES.length;
  let cur = 0, target = 0;
  root.style.height = n * 100 + 'vh';
  track.innerHTML = COMPANIES.map((c, i) => `
    <a class="panel" href="company.html?c=${i + 1}">
      <div class="panel__n">${pad2(i + 1)}</div>
      <div class="panel__media" data-hover data-cursor="Открыть"><div class="media" data-seq="${c.seq.join(',')}" data-video="${c.video}"></div></div>
      <div class="panel__info">
        <div class="panel__tag">Компания ${pad2(i + 1)} — ${c.tag}</div>
        <h2 class="panel__title">${c.title}</h2>
        <p class="panel__desc">${c.lead}</p>
        <div class="panel__stats">${c.stats.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
        <span class="btn panel__btn">О компании <span class="arr">↗</span></span>
      </div>
    </a>`).join('');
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

/* ---------- Company page: one template, content picked by ?c=N ---------- */
function companyPage() {
  const root = $('.case');
  if (!root) return;
  const n = COMPANIES.length;
  const q = new URLSearchParams(location.search).get('c') || '1';
  const bySlug = COMPANIES.findIndex((c) => c.slug === q);
  const i = bySlug >= 0 ? bySlug : clamp(parseInt(q, 10) || 1, 1, n) - 1;
  const c = COMPANIES[i], ni = (i + 1) % n, nc = COMPANIES[ni];
  document.title = `${c.title} — Агаси Аракелян`;
  document.body.dataset.label = c.title;
  root.innerHTML = `
    <section class="phero">
      <div class="wrap">
        <a class="back" href="companies.html" data-reveal>← Все компании</a>
        <div class="panel__tag" data-reveal style="margin-top:34px">Компания ${pad2(i + 1)} / ${pad2(n)} — ${c.tag}</div>
        <h1 data-split style="margin-top:18px">${c.title}<br><em>${c.accent}</em></h1>
        <div class="phero__meta">
          <p data-reveal>${c.lead}</p>
          <a class="btn btn--solid" href="${c.site}" target="_blank" rel="noopener" data-reveal>${c.siteName} <span class="arr">↗</span></a>
        </div>
      </div>
    </section>
    <section class="wrap">
      <div class="cmedia" data-hover data-cursor="Смотреть" data-clip>
        <div class="media" data-seq="${c.wide}" data-video=""></div>
      </div>
    </section>
    <section class="sec">
      <div class="wrap">
        <div class="sec__head">
          <span class="eyebrow" data-reveal>В цифрах</span>
          <h2 data-split>${c.about}</h2>
        </div>
        <div class="nums nums--3" data-reveal>
          ${c.stats.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}
        </div>
      </div>
    </section>
    <section class="sec light">
      <div class="wrap">
        <div class="sec__head">
          <span class="eyebrow" data-reveal>Направления</span>
          <h2 data-split>Что делает ${c.title}.</h2>
        </div>
        <div class="grid3">
          ${c.tiles.map(([h, p], k) => `<div class="tile" data-reveal style="--d:${k * 0.1}s"><span class="tile__n">${pad2(k + 1)}</span><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}
        </div>
      </div>
    </section>
    <section class="sec">
      <div class="wrap">
        <div class="sec__head">
          <span class="eyebrow" data-reveal>Кейсы · ${pad2(c.cases.length)}</span>
          <h2 data-split>${i === 2 ? 'События, которые мы сделали.' : 'С кем работали и какие результаты.'}</h2>
        </div>
        <div class="ccases" style="--ar:${c.ratio}">
          ${c.cases.map(([t, s, p, img, url], k) => `
          <${url ? `a href="${url}" target="_blank" rel="noopener"` : 'div'} class="ccase" data-reveal style="--d:${(k % 3) * 0.06}s">
            <div class="ccase__img"><img src="${img}" alt="${esc(t)}" loading="lazy">${url ? '<span class="ccase__go">↗</span>' : ''}</div>
            <div class="ccase__tx"><small>${s}</small><h3>${t}</h3><p>${p}</p></div>
          </${url ? 'a' : 'div'}>`).join('')}
        </div>
        <div style="margin-top:clamp(30px,4vw,56px)"><a class="btn btn--solid" href="${c.site}" target="_blank" rel="noopener" data-reveal>Все кейсы на ${c.siteName} <span class="arr">↗</span></a></div>
      </div>
    </section>
    <a class="cnext" href="company.html?c=${ni + 1}" data-hover>
      <div class="media" data-seq="${nc.wide}" data-video=""></div>
      <div class="wrap cnext__in">
        <span class="eyebrow">Следующая компания — ${pad2(ni + 1)}</span>
        <div class="cnext__t">${nc.title} <span>↗</span></div>
      </div>
    </a>`;
}

/* ---------- Блог: фильтр по категориям, оглавление, копирование промптов ---------- */
// Карточки и статьи собирает tools/build.mjs, здесь только поведение.
function blogPage() {
  const grid = $('#blog');
  if (!grid) return;
  const filter = $('.bfilter');
  const show = (cat) => {
    $$('button', filter).forEach((b) => b.classList.toggle('on', b.dataset.cat === cat));
    $$('.pcard', grid).forEach((c) => { c.hidden = !!cat && c.dataset.cat !== cat; });
  };
  const has = (cat) => $$('button', filter).some((b) => b.dataset.cat === cat);
  const pick = (cat) => { show(cat); history.replaceState(null, '', cat ? `/blog/?cat=${encodeURIComponent(cat)}` : '/blog/'); };
  filter.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pick(b.dataset.cat); });
  // клик по категории внутри карточки фильтрует на месте
  grid.addEventListener('click', (e) => {
    const t = e.target.closest('.ptag--cat');
    if (!t || !has(t.textContent)) return;
    e.preventDefault(); pick(t.textContent);
    scrollTo({ top: filter.getBoundingClientRect().top + scrollY - 120, behavior: 'smooth' });
  });
  const cat = new URLSearchParams(location.search).get('cat') || '';
  if (cat && has(cat)) show(cat);
}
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

/* ---------- Курс видеоуроков: список и страница урока ---------- */
// <div data-lessons></div> — карточки всех уроков курса
function lessons() {
  $$('[data-lessons]').forEach((box) => {
    box.className = 'vgrid';
    box.innerHTML = LESSONS.map(([id, n, t], k) => `
      <a class="vcard" href="lesson.html?l=${k}" data-reveal style="--d:${(k % 3) * 0.08}s">
        <div class="vcard__img"><img src="assets/img/yt/${id}.jpg" alt="" loading="lazy"><span class="vcard__play">▶</span></div>
        <div class="vcard__tx"><b>${esc(t)}</b><small>${n}</small></div>
      </a>`).join('');
  });
}
function lessonPage() {
  const root = $('#lesson');
  if (!root) return;
  const k = clamp(parseInt(new URLSearchParams(location.search).get('l'), 10) || 0, 0, LESSONS.length - 1);
  const [id, n, t] = LESSONS[k];
  const prev = LESSONS[k - 1], next = LESSONS[k + 1];
  document.title = `${n} — ${t} — Агаси Аракелян`;
  document.body.dataset.label = n;
  root.innerHTML = `
    <section class="phero phero--post">
      <div class="wrap">
        <a class="back" href="materials.html#course" data-reveal>← Все уроки</a>
        <div class="panel__tag" data-reveal style="margin-top:34px">Курс «Карьера в digital» · ${n} из ${LESSONS.length - 1}</div>
        <h1 data-split style="margin-top:18px">${esc(t)}</h1>
      </div>
    </section>
    <section class="wrap">
      <div class="lvideo" data-reveal>
        <iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="${esc(t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
      </div>
      <div class="lnav" data-reveal>
        ${prev ? `<a class="lnav__it" href="lesson.html?l=${k - 1}"><small>← ${prev[1]}</small><b>${esc(prev[2])}</b></a>` : '<span></span>'}
        ${next ? `<a class="lnav__it lnav__it--next" href="lesson.html?l=${k + 1}"><small>${next[1]} →</small><b>${esc(next[2])}</b></a>` : `<a class="lnav__it lnav__it--next" href="https://www.youtube.com/@agasimain" target="_blank" rel="noopener"><small>Курс пройден →</small><b>Больше видео на YouTube</b></a>`}
      </div>
    </section>
    <section class="sec">
      <div class="wrap">
        <div class="sec__head">
          <span class="eyebrow" data-reveal>Весь курс</span>
          <h2 data-split>Вводное видео и девять уроков — смотрите по порядку.</h2>
        </div>
        <div data-lessons></div>
      </div>
    </section>`;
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

/* ---------- Boot ---------- */
layout();
companyPage();
lessonPage();
blogPage();
article();
lessons();
reel();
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
links();
intro();

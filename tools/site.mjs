// Данные и готовые блоки сайта: компании, курс, рубрики, шапка, подвал.
// Всё это tools/build.mjs вписывает прямо в HTML, чтобы текст и ссылки видели и люди, и поисковики, и роботы нейросетей.
const CO = 'assets/img/co/';
const CS = CO + 'cases/';
const EG = 'https://enter-group.uz/case/';
const WW = 'https://whiteway.uz/portfolio/';

// Компании: главная (карусель), «Мои компании» (горизонтальный скролл) и company.html?c=N.
// cover — портретная обложка (карточки), wide — широкая (страница компании).
// cases: [название, подзаголовок, результат, обложка, ссылка на кейс].
export const COMPANIES = [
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
    cover: CO + 'cover-ww-c.jpg', wide: CO + 'cover-ww-w.jpg',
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
export const SOCIALS = [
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

/* ---------- что видят в поиске: заголовок и описание страниц компаний ---------- */
export const COMPANY_SEO = {
  kelyanmedia: ['KelyanMedia: SEO, контекстная реклама и сайты в Узбекистане', 'KelyanMedia — агентство по лидогенерации в поиске, основано в 2020 году. SEO, Google Ads, Яндекс Директ и разработка сайтов. Кейсы с цифрами.'],
  'enter-group-media': ['Enter Group Media: реклама, блогеры и UGC в Узбекистане', 'Рекламный холдинг с собственной сеткой на 800 000+ подписчиков в Instagram. Медиабаинг, наружная реклама, СМИ, блогеры, UGC. Кейсы Shell, EVOS, KiwiPost.'],
  'enter-group-events': ['Enter Group Events: организация мероприятий в Ташкенте', 'Мероприятия под ключ в Ташкенте и по всему Узбекистану: конференции, корпоративы, фестивали, BTL. Кейсы Pepsi, JAC Motors, KPMG, Uzum.'],
  whiteway: ['WhiteWay: SMM-агентство, таргет и личный бренд', 'SMM-агентство полного цикла в Узбекистане: ведение соцсетей, таргет в Instagram и Facebook, личный бренд. Кейсы BQ, Estet, Gamma D’ORO с цифрами.'],
};

/* ---------- курс «Карьера в digital» ----------
   Адреса уроков 7, 8 и 9 остались со старого сайта, менять их нельзя.
   О чём урок — по описаниям самих видео на YouTube. */
const L = (n, id, slug, t, date, sec, about, points, related) => ({ n, id, slug, t, date, sec, about, points, related, url: `/lessons/${slug}/` });
export const LESSONS = [
  L('Вводное', 'BM6TOJc5e6g', 'vvodnoe-video', 'Начни с этого, если хочешь в Digital', '2025-11-13T23:00:19-08:00', 198,
    'Старт всего курса. Если вы только входите в сферу или хотите пересмотреть свой подход, этот урок создаёт фундамент.',
    ['Как устроен digital и на каких принципах он держится', 'Как думать, чтобы работать онлайн', 'Какие навыки помогут развиваться системно и осознанно', 'С чего начать и как не потеряться'],
    ['kak-nachat-izuchat-marketing', 'professii-v-digital', 'pervaya-rabota-bez-opyta']),
  L('Урок 1', '46X6VcQcGYI', 'naym-frilans-ili-biznes', 'Как выбрать свой путь: найм, фриланс или бизнес', '2025-11-14T23:00:06-08:00', 1013,
    'Три направления, которые определяют карьеру. Найм — это системность и рост, фриланс — результат и самоорганизация, бизнес — риски и свобода.',
    ['Где больше стабильности, а где свободы', 'Какие навыки нужны для найма, фриланса и бизнеса', 'Плюсы, минусы и реальные перспективы каждого пути', 'На что опираться, когда выбираете'],
    ['naym-frilans-ili-biznes', 'pervaya-rabota-bez-opyta', 'professii-v-digital']),
  L('Урок 2', 'OtRhWbIvSDE', 'instrumenty-dlya-produktivnosti', 'Рабочие инструменты для продуктивности в 2026', '2025-11-18T03:45:43-08:00', 845,
    'Семь базовых инструментов, которые нужны каждому, кто работает в digital: как навести порядок в задачах, ускорить процессы и сохранить качество.',
    ['Планирование и организация задач', 'Коммуникации и управление проектами', 'Аналитика, креатив и контроль эффективности', 'Как упростить онлайн-рутину'],
    ['rabochiy-den-s-neyrosetyu', 'kakuyu-neyroset-vybrat', 'ii-excel-tablicy']),
  L('Урок 3', 'MbM19lGf8XM', 'kakie-navyki-nuzhny', 'Какие навыки нужны, чтобы быть дальше других', '2025-11-18T03:47:23-08:00', 658,
    'Мир меняется, и мало просто выполнять задачи: нужно уметь перестраиваться. Урок о навыках, без которых в онлайне уже не обойтись.',
    ['Как развить гибкость и многозадачность', 'Почему креативное и метамышление становятся обязательными', 'Какие навыки помогают расти, когда всё вокруг меняется', 'Как умение слушать и говорить повышает вашу ценность'],
    ['professii-v-digital', 'kakie-professii-menyaet-ii', 'kak-pisat-promty']),
  L('Урок 4', 'dFx41FWK3Lc', 'lichnaya-effektivnost', 'Как быть эффективным и построить систему вокруг себя', '2025-11-12T05:14:15-08:00', 818,
    'Эффективность начинается с умения управлять собой. Базовые принципы личного менеджмента, которые помогают работать осознанно и стабильно.',
    ['Как сосредоточиться на главном и отсеять ненужное', 'Как развить организованность и внутреннюю дисциплину', 'Почему качество важнее количества', 'Как создать систему, которая работает без хаоса и выгорания'],
    ['kak-ne-vygoret', 'rabochiy-den-s-neyrosetyu', 'pervye-tri-mesyaca']),
  L('Урок 5', 'Nwoq7afsieA', 'kak-upravlyat-komandoy', 'Как управлять командой, чтобы тебя уважали', '2025-11-18T03:51:15-08:00', 766,
    'Как строить сильную командную работу и приносить реальный результат. Понимать, как работает команда, обязательно, если хотите расти в профессии.',
    ['На чём держится эффективность команды', 'Почему важно видеть общую цель, а не только свою часть', 'Как развить ответственность и внимание к деталям', 'Как стать человеком, на которого можно положиться'],
    ['pervye-tri-mesyaca', 'pochemu-uhodyat-klienty', 'kak-poprosit-povyshenie']),
  L('Урок 6', 'dIrWc_OXpd8', 'rezyume-i-sobesedovanie', 'Как составить резюме и пройти собеседование в ТОП-компанию', '2025-11-13T01:26:17-08:00', 540,
    'Как написать честное и сильное резюме и выделиться среди сотен кандидатов.',
    ['Как перестать писать шаблонные фразы и пустые достижения', 'Что действительно важно в резюме', 'Как расположить информацию, чтобы работодатель увидел вашу ценность', 'Как сделать резюме, которое запоминается'],
    ['rezume-bez-opyta', 'rezume-s-neyrosetyu', 'kak-proyti-sobesedovanie']),
  L('Урок 7', 'tajrZCjZPsw', 'kompetentnost-izmeryaetsya-tolko-rezultatami', 'Как расти в компании и стать незаменимым в 2026 году', '2025-11-13T05:31:34-08:00', 796,
    'Чтобы расти быстрее, нужно мыслить шире своей должности и понимать, как работает бизнес.',
    ['Как устроены ключевые процессы в компаниях', 'Как связаны продукт, клиент и результат', 'Почему ключевыми становятся сотрудники с предпринимательским мышлением', 'Как действовать, чтобы вас повышали, а не теряли'],
    ['kak-poprosit-povyshenie', 'pervye-tri-mesyaca', 'kak-vybrat-nastavnika-ili-kurs']),
  L('Урок 8', 'Sss_OKnK3ho', 'urok-1', 'Как строить карьеру без стресса и выгорания', '2025-11-13T02:12:48-08:00', 1192,
    'Как оставаться в ресурсе даже при высокой нагрузке. Практичный подход к продуктивности.',
    ['Как держать баланс между работой и восстановлением', 'Как организовать рабочий процесс без стресса', 'Как развиваться каждый день и не терять мотивацию', 'Как построить систему, в которой эффективность и спокойствие идут вместе'],
    ['kak-ne-vygoret', 'kak-poprosit-povyshenie', 'naym-frilans-ili-biznes']),
  L('Урок 9', 'IbI9x-EY4Qo', '9-urok-kem-byt-cherez-10-let-professii-kotorye-ne-ischeznut', 'Кем быть через 10 лет: профессии, которые не исчезнут', '2025-11-13T03:22:29-08:00', 732,
    'Технологии и ИИ меняют рынок быстрее, чем когда-либо. Урок помогает подготовиться к новому этапу рынка труда.',
    ['Какие профессии исчезнут в ближайшие годы', 'Какие направления уже формируются', 'Как перестроиться и остаться востребованным', 'Какие навыки будут ключевыми завтра'],
    ['kakie-professii-menyaet-ii', 'professii-v-digital', 'ii-agent-chto-eto']),
];

/* ---------- рубрики блога: адрес, заголовок для поиска, описание, вступление ----------
   filosofiya, psychology, biznes и jizn остались со старого сайта. */
export const CATS = {
  'Нейросети': ['nejroseti', 'Нейросети: как пользоваться, промпты и сравнения', 'Понятные инструкции по нейросетям: какую выбрать, как писать промпты, делать тексты, картинки, видео и презентации. Примеры и готовые запросы.', 'Как выбрать нейросеть, писать понятные запросы и получать текст, картинку, таблицу или презентацию, за которые не стыдно.'],
  'Маркетинг и реклама': ['marketing-i-reklama', 'Маркетинг и реклама: инструкции, расчёты и примеры', 'Маркетинг простыми словами: стоимость лида, воронка, юнит-экономика, таргет, контекст, блогеры и UGC. Формулы, примеры и пошаговые разборы.', 'Откуда приходят клиенты, сколько они стоят и как не слить бюджет. С формулами, примерами и порядком действий.'],
  'Работа и карьера': ['rabota-i-karera', 'Работа и карьера: первая работа, резюме, собеседование', 'Как найти первую работу без опыта, составить резюме и портфолио, пройти собеседование и попросить повышение. Примеры фраз и пошаговые планы.', 'Для тех, кто ищет первую работу или хочет вырасти на нынешней: резюме, собеседования, испытательный срок, деньги.'],
  'SEO и GEO': ['seo-i-geo', 'SEO и GEO: продвижение сайта в поиске и ответах нейросетей', 'Как продвигать сайт в Google, Яндексе и ответах ChatGPT и Алисы: план на 90 дней, сбор запросов, локальное SEO, падение трафика.', 'Как сделать так, чтобы сайт находили в Google и Яндексе, а нейросети называли его в ответах.'],
  'Философия': ['filosofiya', 'Философия предпринимателя: заметки Агаси Аракеляна', 'Короткие заметки о выборе, деньгах, призвании и одиночестве. Личный взгляд предпринимателя Агаси Аракеляна.', 'Короткие личные заметки о выборе, деньгах, призвании и о том, что остаётся за кадром бизнеса.'],
  'Психология': ['psychology', 'Психология: заметки Агаси Аракеляна', 'Короткие заметки Агаси Аракеляна о психологии предпринимателя, работе над собой и отношениях с людьми.', 'Заметки о том, что происходит в голове, когда строишь своё.'],
  'Бизнес': ['biznes', 'Бизнес: заметки Агаси Аракеляна', 'Короткие заметки Агаси Аракеляна о бизнесе и предпринимательстве из личного опыта.', 'Заметки о бизнесе из личного опыта.'],
  'Жизнь': ['jizn', 'Жизнь: заметки Агаси Аракеляна', 'Короткие заметки Агаси Аракеляна о жизни, выборе и отношении к тому, что происходит вокруг.', 'Заметки обо всём, что не поместилось в работу.'],
};
export const catUrl = (c) => (CATS[c] ? `/category/${CATS[c][0]}/` : '/blog/');

/* ---------- общие куски ---------- */
const pad2 = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const companyUrl = (c) => `/companies/${c.slug}/`;
const NAV = [['companies', '/companies/', 'Мои компании'], ['path', '/path/', 'Мой путь'], ['materials', '/materials/', 'Полезные материалы'], ['app', '/app/', 'Приложение'], ['blog', '/blog/', 'Блог'], ['contact', '/contact/', 'Связь']];
const navLinks = (on) => NAV.map(([k, u, t]) => `<a href="${u}"${k === on ? ' class="is-active"' : ''}>${t}</a>`).join('');
// картинка-обложка сразу в HTML, остальные кадры добавляет js/main.js
// куда смотреть в кадре, когда рамка у́же снимка: главный предмет не должен уходить за край
const POS = { 'cases/ww-bq': '15% 50%', 'cases/ww-estet': '57% 50%', 'cases/ww-f-gost': '84% 50%', 'cases/eg-': '50% 0' };
const posOf = (src) => (Object.entries(POS).find(([k]) => src.includes(k)) || [])[1] || '';
const mediaBox = (seq, alt) => `<div class="media" data-seq="${seq.join(',')}" data-pos="${seq.map(posOf).join(',')}" data-video=""><img class="on" src="${seq[0]}" alt="${esc(alt)}"></div>`;
// один кадр: на телефоне вертикальная обложка, на компьютере широкая
const mediaOne = (c, alt) => `<div class="media"><picture><source media="(max-width: 700px)" srcset="${c.cover.replace('-c.jpg', '-p.jpg')}"><img class="on" src="${c.wide}" alt="${esc(alt)}"></picture></div>`;

export const header = (on) => `<header class="header">
  <a class="logo" href="/"><b>©</b> Агаси Аракелян</a>
  <nav class="nav" aria-label="Разделы сайта">${navLinks(on)}</nav>
  <button class="burger" aria-label="Меню"></button>
</header>
<div class="menu">
  <nav aria-label="Меню"><a href="/">Главная</a>${navLinks(on)}</nav>
  <small>KelyanMedia · Enter Group · WhiteWay</small>
</div>`;

const socials = () => `<div class="soc">${SOCIALS.map((s, i) => `
  <a class="soc__it" href="${s.url}" target="_blank" rel="noopener" data-reveal style="--d:${i * 0.08}s">
    <span class="soc__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${s.icon}</svg></span>
    <span class="soc__tx"><b>${s.name}</b><small>${s.handle}</small></span>
    <span class="soc__go">↗</span>
  </a>`).join('')}</div>`;
export const socialCards = (attrs = '') => `<div class="scards"${attrs}>${SOCIALS.map((s, i) => `
  <a class="scard" href="${s.url}" target="_blank" rel="noopener" data-reveal style="--d:${0.1 + i * 0.08}s">
    <svg class="scard__art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s.art}</svg>
    <span class="scard__go">↗</span>
    <span class="scard__tx"><small>${s.what}</small><b>${s.name}</b><i>${s.handle}</i></span>
  </a>`).join('')}</div>`;

export const footer = (on) => `<footer class="footer" id="contact">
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
    ${socials()}
    <div class="footer__bottom">
      <span>© ${new Date().getFullYear()} Агаси Аракелян · Ташкент</span>
      <nav aria-label="Разделы сайта">${navLinks(on)}<a href="/lessons/">Курс</a></nav>
      <button class="totop" type="button">Наверх ↑</button>
    </div>
  </div>
</footer>`;

/* ---------- главная: карусель компаний ---------- */
const seqOf = (c) => [c.cover, ...c.cases.slice(0, 3).map((x) => (x[3].includes('/km-') ? x[3].replace('.jpg', '-p.jpg') : x[3]))];
export const reelCards = () => COMPANIES.map((c, i) => `
  <a class="card" href="${companyUrl(c)}" data-hover>
    ${mediaBox(seqOf(c), `${c.title} — ${c.tag}`)}
    <span class="card__go">↗</span>
    <div class="card__body">
      <div class="card__kicker">Компания ${pad2(i + 1)}</div>
      <div class="card__name">${c.title}<br><i>${c.accent}</i></div>
      <div class="card__desc">${c.desc}</div>
    </div>
  </a>`).join('');

/* ---------- «Мои компании»: панели горизонтального скролла ---------- */
export const panels = () => COMPANIES.map((c, i) => `
  <a class="panel" href="${companyUrl(c)}">
    <div class="panel__n">${pad2(i + 1)}</div>
    <div class="panel__media" data-hover data-cursor="Открыть">${mediaBox(seqOf(c), `${c.title} — ${c.tag}`)}</div>
    <div class="panel__info">
      <div class="panel__tag">Компания ${pad2(i + 1)} — ${c.tag}</div>
      <h2 class="panel__title">${c.title}</h2>
      <p class="panel__desc">${c.lead}</p>
      <div class="panel__stats">${c.stats.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
      <span class="btn panel__btn">О компании <span class="arr">↗</span></span>
    </div>
  </a>`).join('');

/* ---------- страница компании ---------- */
export function companyMain(i) {
  const n = COMPANIES.length, c = COMPANIES[i], ni = (i + 1) % n, nc = COMPANIES[ni];
  return `<main><div class="case">
<section class="phero">
  <div class="wrap">
    <a class="back" href="/companies/" data-reveal>← Все компании</a>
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
    ${mediaOne(c, `${c.title}: ${c.desc}`)}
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
    <div class="ccases${c.ratio.split('/').reduce((a, b) => a / b) > 1 ? ' ccases--wide' : ''}" style="--ar:${c.ratio}">
      ${c.cases.map(([t, s, p, img, url], k) => `
      <${url ? `a href="${url}" target="_blank" rel="noopener"` : 'div'} class="ccase" data-reveal style="--d:${(k % 3) * 0.06}s">
        <div class="ccase__img"><img src="${img}" alt="${esc(`${t} — кейс ${c.title}`)}" loading="lazy">${url ? '<span class="ccase__go">↗</span>' : ''}</div>
        <div class="ccase__tx"><small>${s}</small><h3>${t}</h3><p>${p}</p></div>
      </${url ? 'a' : 'div'}>`).join('')}
    </div>
    <div style="margin-top:clamp(30px,4vw,56px)"><a class="btn btn--solid" href="${c.site}" target="_blank" rel="noopener" data-reveal>Все кейсы на ${c.siteName} <span class="arr">↗</span></a></div>
  </div>
</section>
<a class="cnext" href="${companyUrl(nc)}" data-hover>
  ${mediaOne(nc, nc.title)}
  <div class="wrap cnext__in">
    <span class="eyebrow">Следующая компания — ${pad2(ni + 1)}</span>
    <div class="cnext__t">${nc.title} <span>↗</span></div>
  </div>
</a>
</div></main>`;
}

/* ---------- курс и уроки ---------- */
export const lessonCards = () => `<div class="vgrid">${LESSONS.map((l, k) => `
  <a class="vcard" href="${l.url}" data-reveal style="--d:${(k % 3) * 0.08}s">
    <div class="vcard__img"><img src="assets/img/yt/${l.id}.jpg" width="1280" height="720" alt="${esc(`${l.n}: ${l.t}`)}" loading="lazy"><span class="vcard__play">▶</span></div>
    <div class="vcard__tx"><b>${esc(l.t)}</b><small>${l.n}</small></div>
  </a>`).join('')}</div>`;
const min = (sec) => `${Math.round(sec / 60)} мин`;

export const courseMain = () => `<main>
<section class="phero">
  <div class="wrap">
    <span class="eyebrow" data-reveal>Бесплатный видеокурс · ${LESSONS.length - 1} уроков</span>
    <h1 data-split style="margin-top:26px">Карьера<br><em>в digital</em></h1>
    <div class="phero__meta">
      <p data-reveal>Вводное видео и девять уроков для тех, кто начинает: как выбрать путь, какие навыки нужны, как составить резюме, вырасти в компании и не выгореть. Бесплатно и без регистрации.</p>
      <a class="btn btn--solid" href="${LESSONS[0].url}" data-reveal>Начать курс <span class="arr">↗</span></a>
    </div>
  </div>
</section>
<section class="sec" style="padding-top:20px"><div class="wrap">${lessonCards()}</div></section>
<section class="sec light">
  <div class="wrap">
    <div class="sec__head">
      <span class="eyebrow" data-reveal>Программа</span>
      <h2 data-split>О чём каждый урок.</h2>
    </div>
    <div class="txt course">
      ${LESSONS.map((l) => `<h3><a href="${l.url}">${l.n}. ${esc(l.t)}</a></h3><p>${esc(l.about)} <span class="course__min">${min(l.sec)}</span></p>`).join('\n      ')}
    </div>
  </div>
</section>
</main>`;

export function lessonMain(k, articlesHtml) {
  const l = LESSONS[k], prev = LESSONS[k - 1], next = LESSONS[k + 1];
  return `<main>
<section class="phero phero--post">
  <div class="wrap">
    <a class="back" href="/lessons/" data-reveal>← Все уроки</a>
    <div class="panel__tag" data-reveal style="margin-top:34px">Курс «Карьера в digital» · ${k ? `${l.n} из ${LESSONS.length - 1}` : 'Вводное видео'}</div>
    <h1 data-split style="margin-top:18px">${esc(l.t)}</h1>
  </div>
</section>
<section class="wrap">
  <div class="lvideo" data-reveal>
    <iframe src="https://www.youtube-nocookie.com/embed/${l.id}?rel=0" title="${esc(l.t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
  </div>
  <div class="lnav" data-reveal>
    ${prev ? `<a class="lnav__it" href="${prev.url}"><small>← ${prev.n}</small><b>${esc(prev.t)}</b></a>` : '<span></span>'}
    ${next ? `<a class="lnav__it lnav__it--next" href="${next.url}"><small>${next.n} →</small><b>${esc(next.t)}</b></a>` : '<a class="lnav__it lnav__it--next" href="https://www.youtube.com/@agasimain" target="_blank" rel="noopener"><small>Курс пройден →</small><b>Больше видео на YouTube</b></a>'}
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="sec__head">
      <span class="eyebrow" data-reveal>О чём урок · ${min(l.sec)}</span>
      <h2 data-split>${esc(l.about)}</h2>
    </div>
    <ul class="lpoints" data-reveal>${l.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
  </div>
</section>
<section class="sec light">
  <div class="wrap">
    <div class="sec__head">
      <span class="eyebrow" data-reveal>Почитать по теме</span>
      <h2 data-split>То же самое, но подробно и с примерами.</h2>
    </div>
    <div class="pgrid">${articlesHtml}</div>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="sec__head">
      <span class="eyebrow" data-reveal>Весь курс</span>
      <h2 data-split>Вводное видео и девять уроков — смотрите по порядку.</h2>
    </div>
    ${lessonCards()}
  </div>
</section>
</main>`;
}

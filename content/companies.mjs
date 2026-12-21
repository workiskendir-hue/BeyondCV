// Single source for companies, roles, links and metrics.
// Source of truth for titles, dates and figures: CV (July 2026), see OPEN-QUESTIONS.md for anything unverified.
// Text fields are { en, ru }. Add `kk` later for Kazakh.
const L = (en, ru) => ({ en, ru });

export const companies = [
  {
    slug: 'mycar',
    logo: { src: 'logos/mycar.svg', h: 22 },
    order: 1,
    name: 'Mycar Group',
    currentName: 'Mycar.kz',
    accent: '#1f3fbf',
    sector: L('Automotive · Fintech · Super-app', 'Автомобили · Финтех · Суперприложение'),
    roles: [{ title: L('Chief Product Officer', 'Директор по продукту (CPO)'), period: L('Jun 2022 – Jun 2024', 'июн 2022 – июн 2024'), start: '2022-06', end: '2024-06', track: 'exec' }],
    location: L('Almaty, Kazakhstan', 'Алматы, Казахстан'),
    status: L('Digital mobility super-app of Astana Motors: buy, sell, finance and service a car in one place', 'Цифровое мобильное суперприложение Astana Motors: купить, продать, оформить кредит и обслужить автомобиль в одном месте'),
    links: { website: 'https://mycar.kz/', appStore: null, googlePlay: null },
    press: [{ title: 'Mycar.kz запустил первый в Казахстане маркетплейс новых автомобилей', source: 'Forbes Kazakhstan', url: 'https://forbes.kz/articles/mycarkz-zapustil-pervyy-v-kazahstane-marketpleys-novyh-avtomobiley-f3ba4b' }],
    title: L('Transforming automotive retail into a digital ecosystem', 'Как автомобильный ритейл стал цифровой экосистемой'),
    summary: L(
      'Turned an automotive classifieds concept into a revenue-generating digital ecosystem serving 4M+ users, built around what the group already owned.',
      'В качестве CPO отвечал за продуктовую стратегию и развитие цифрового бизнеса Mycar Group. Вместе с командой мы пересмотрели первоначальную концепцию автомобильного классифайда и выстроили экосистему вокруг покупки, финансирования и обслуживания автомобилей.'
    ),
    metrics: [
      { value: '4M+', label: L('Mycar ecosystem users', 'пользователей экосистемы Mycar'), period: '2022–2024' },
      { value: '50+', label: L('dealership integrations', 'интеграций с дилерами'), period: '2022–2024' },
      { value: '15', label: L('cross-functional Agile teams', 'кросс-функциональных Agile-команд'), period: '2022–2024' },
      { value: '~200', label: L('professionals at peak scale', 'специалистов на пике'), period: '2022–2024' },
    ],
    related: ['unico-play', 'most'],
  },
  {
    slug: 'unico-play',
    logo: { src: 'logos/unico-play.svg', h: 30 },
    order: 2,
    name: 'Unico Play',
    currentName: 'Freedom Видео',
    accent: '#d6286b',
    sector: L('Streaming · Media · Subscription', 'Стриминг · Медиа · Подписка'),
    roles: [
      { title: L('Chief Product Officer', 'Директор по продукту (CPO)'), period: L('Jun 2024 – Jan 2026', 'июн 2024 – янв 2026'), start: '2024-06', end: '2026-01', track: 'exec' },
      { title: L('Growth & Product Advisor · part-time', 'Советник по росту и продукту · частичная занятость'), period: L('Jan 2026 – Jun 2026', 'янв 2026 – июн 2026'), start: '2026-01', end: '2026-06', track: 'adv' },
    ],
    location: L('Kazakhstan', 'Казахстан'),
    status: L('Unico Play viewers are now invited to continue watching on Freedom Video', 'Сегодня зрителям Unico Play предлагают продолжить просмотр во Freedom Видео'),
    links: { website: 'https://fmedia.kz/', transition: 'https://unicoplay.com/ru/freedom-video' },
    press: [{ title: 'First Ever Local Streamer Launches In Kazakhstan With Premieres Including Eco-Thriller ‘Black Caviar’', source: 'Deadline', url: 'https://deadline.com/2025/09/kazakhstan-first-streaming-service-unico-play-1236546564/' }, { title: 'Онлайн-кинотеатр Unico Play готовится к запуску', source: 'Капитал.кз', url: 'https://kapital.kz/business/130769/onlayn-kinoteatr-unico-play-gotovit-sya-k-zapusku.html' }],
    title: L('A multi-platform streaming service built from zero', 'Мультиплатформенный стриминг-сервис с нуля'),
    summary: L(
      'Built a Kazakh-language OTT platform and its local product organisation from the ground up, launched it across 20+ device ecosystems in about 12 months, then advised on M&A and post-merger integration.',
      'С нуля построил казахоязычную OTT-платформу и её локальную продуктовую организацию, запустил её на 20+ экосистемах устройств примерно за 12 месяцев, затем консультировал по M&A и интеграции после слияния.'
    ),
    metrics: [
      { value: '20+', label: L('platforms and device types', 'платформ и типов устройств'), period: '2024–2025' },
      { value: '~20', label: L('original titles shipped', 'оригинальных тайтлов'), period: '2024–2025' },
      { value: '~12', label: L('months from start to launch', 'месяцев от старта до запуска'), period: '2024–2025' },
      { value: '3', label: L('languages', 'языка'), period: '2024–2025' },
    ],
    related: ['mycar', 'inui'],
  },
  {
    slug: 'kazdream',
    logo: { src: 'logos/kazdream.png', h: 26 },
    order: 3,
    name: 'Kazdream Group',
    currentName: 'Kazdream Group',
    accent: '#0f8f7a',
    sector: L('Technology holding · Corporate strategy · Investments', 'Технологический холдинг · Стратегия · Инвестиции'),
    roles: [{ title: L('Head of Investment Office', 'Руководитель инвестиционного офиса'), period: L('Mar 2026 – Aug 2026', 'мар 2026 – авг 2026'), start: '2026-03', end: '2026-08', track: 'exec' }],
    location: L('Astana, Kazakhstan', 'Астана, Казахстан'),
    status: L('Kazakhstan technology holding in GovTech, AI, Smart Cities, Defense & Security and enterprise tech', 'Казахстанский технологический холдинг: GovTech, AI, Smart Cities, Defense & Security и корпоративные технологии'),
    links: { website: 'https://kazdream.kz/' },
    title: L('Building an Investment Office inside a technology holding', 'Создание инвестиционного офиса'),
    summary: L(
      'Built the holding’s Investment Office from scratch: one methodology for assessing investments, valuation, Investment Committee processes and automation that made preparation more consistent.',
      'С нуля построил Investment Office холдинга: единая методология оценки инвестиций, оценка стоимости, процессы Инвестиционного комитета и автоматизация, которая сделала подготовку решений последовательнее.'
    ),
    metrics: [{ value: '52', label: L('technology products', 'технологических продукта'), period: '2026' }],
    related: ['most', 'inui'],
  },
  {
    slug: 'inui',
    logo: { src: 'logos/inui.svg', h: 24 },
    order: 4,
    name: 'INUI Gaming',
    currentName: 'INUI',
    accent: '#7a4dff',
    sector: L('Competitive gaming · Esports technology', 'Соревновательный гейминг · Киберспортивные технологии'),
    roles: [
      { title: L('Chief Product Officer', 'Директор по продукту (CPO)'), period: L('Mar 2021 – Jun 2022', 'мар 2021 – июн 2022'), start: '2021-03', end: '2022-06', track: 'exec' },
      { title: L('Growth & Strategic Advisor · part-time', 'Советник по росту и стратегии · частичная занятость'), period: L('Apr 2025 – Mar 2026', 'апр 2025 – мар 2026'), start: '2025-04', end: '2026-03', track: 'adv' },
    ],
    location: L('Dubai, UAE', 'Дубай, ОАЭ'),
    status: L('Competitive gaming platform with matchmaking for Counter-Strike 2', 'Соревновательная игровая платформа с матчмейкингом для Counter-Strike 2'),
    links: { website: 'https://www.inui.com/' },
    press: [{ title: '$6 Million in Seed Round Funding', source: 'INUI', url: 'https://inui.com/news/dollar6-million-in-seed-round-funding' }],
    title: L('An international competitive platform for Counter-Strike', 'Международная соревновательная платформа для Counter-Strike'),
    summary: L(
      'Built the founding product and engineering organisation of a competitive gaming platform for Counter-Strike, and took part in nearly every funding round — angel, pre-seed and seed.',
      'Построил с нуля продуктовую и инженерную организацию платформы соревновательного Counter-Strike и участвовал почти в каждом раунде — ангельском, pre-seed и seed.'
    ),
    metrics: [
      { value: 'Global', label: L('matchmaking and anti-cheat for Counter-Strike', 'матчмейкинг и защита от нечестной игры'), period: '2021–2022' },
    ],
    related: ['unico-play', 'kazdream'],
  },
  {
    slug: 'most',
    logo: { src: 'logos/most.svg', h: 40 },
    order: 5,
    name: 'MOST Ventures',
    currentName: 'MOST Holding',
    accent: '#e08a00',
    sector: L('Fintech · Venture building', 'Финтех · Создание венчурных бизнесов'),
    roles: [{ title: L('Fractional CPO', 'Fractional CPO'), period: L('Mar 2024 – Sep 2024', 'мар 2024 – сен 2024'), start: '2024-03', end: '2024-09', track: 'adv' }],
    location: L('Almaty, Kazakhstan', 'Алматы, Казахстан'),
    status: L('MOST Finance — licensed microfinance organisation: embedded credit, factoring and revenue-based financing for entrepreneurs in Central Asia', 'MOST Finance — лицензированная МФО: встроенный кредит, факторинг и финансирование под выручку для предпринимателей Центральной Азии'),
    links: { current: 'https://mostfinance.kz/' },
    title: L('Rethinking access to capital for entrepreneurs', 'Как дать предпринимателям доступ к капиталу'),
    summary: L(
      'Joined the founding team of a digital-first bank for startups, entrepreneurs and the creative economy: strategy, regulatory roadmap, MFO acquisition research and product architecture.',
      'Вошёл в команду основателей цифрового банка для стартапов, предпринимателей и креативной экономики: стратегия, регуляторная дорожная карта, исследование покупки МФО и продуктовая архитектура.'
    ),
    metrics: [{ value: 'Neobank', label: L('a digital bank concept for entrepreneurs', 'концепция цифрового банка для предпринимателей'), period: '2024' }],
    related: ['kazdream', 'antidolg'],
  },
  {
    slug: 'btsdigital',
    logo: { src: 'logos/btsdigital.svg', h: 19 },
    order: 6,
    name: 'BTS Digital',
    currentName: 'BTS Digital',
    accent: '#0091d5',
    sector: L('GovTech · Civic technology', 'GovTech · Гражданские технологии'),
    roles: [{ title: L('Product Lead, Active Citizen Tribe', 'Руководитель продуктового направления «Активный гражданин»'), period: L('Aug 2019 – Mar 2021', 'авг 2019 – мар 2021'), start: '2019-08', end: '2021-03', track: 'exec' }],
    location: L('Astana, Kazakhstan', 'Астана, Казахстан'),
    status: L('Main product — Aitu, Kazakhstan’s national messenger and super-app', 'Главный продукт — Aitu, национальный мессенджер и суперприложение Казахстана'),
    links: { website: 'https://aitu.io/' },
    title: L('Civic services inside the Aitu messenger', 'Гражданские сервисы в мессенджере Aitu'),
    summary: L(
      'Led the Active Citizen product tribe: seven platforms and mini-apps inside Kazakhstan’s leading domestic messenger and super-app, an ecosystem serving 6M+ users.',
      'Руководил продуктовым трайбом «Активный гражданин»: семь платформ и мини-приложений внутри ведущего казахстанского мессенджера и суперприложения с аудиторией 6M+ пользователей.'
    ),
    metrics: [
      { value: 'Aitu', label: L('national messenger and super-app, 6M+ users', 'национальный мессенджер и суперприложение, 6M+ пользователей'), period: '2019–2021' },
      { value: '7', label: L('platforms and mini-apps in the tribe', 'платформ и мини-приложений в трайбе'), period: '2019–2021' },
    ],
    related: ['antidolg', 'mycar'],
  },
  {
    slug: 'antidolg',
    logo: null,
    order: 7,
    name: 'Antidolg.kz',
    currentName: 'Antidolg.kz',
    accent: '#c8102e',
    sector: L('LegalTech · Founder', 'LegalTech · Собственный бизнес'),
    roles: [{ title: L('Founder & CEO', 'Основатель и CEO'), period: L('Sep 2017 – Sep 2019', 'сен 2017 – сен 2019'), start: '2017-09', end: '2019-09', track: 'exec' }],
    location: L('Astana, Kazakhstan', 'Астана, Казахстан'),
    status: L('', ''),
    links: {},
    press: [
      { title: 'Казахстанский стартап Antidolg.kz привлёк инвестиции на сумму 75 миллионов тенге для развития онлайн-медиации', source: 'The Steppe', url: 'https://the-steppe.com/business/kazahstanskiy-startap-antidolg-kz-privlek-investicii-na-summu-75-millionov-tenge-dlya-razvitiya-onlayn-mediacii' },
      { title: 'Казахстанский стартап по онлайн-медиации привлёк 75 млн тенге инвестиций', source: 'Курсив', url: 'https://kz.kursiv.media/2019-01-24/kazakhstanskiy-startap-po-onlayn-mediacii-privlek-75-mln-tenge-investiciy/' },
      { title: 'Стартап «Антидолг» вышел на новый уровень в Astana Hub', source: 'Inbusiness.kz', url: 'https://inbusiness.kz/ru/last/startap-antidolg-vyshel-na-novyj-uroven-v-astana-hub' },
      { title: '«Антидолг»: Как создать сервис, который помогает закрыть онлайн-кредит и не переплатить', source: 'The Village Казахстан', url: 'https://www.the-village.kz/village/business/businessmen/5115-antidolg' }],
    title: L('Automating legal workflows at national scale', 'Автоматизация юридических процессов в масштабе страны'),
    summary: L(
      'Founded an online legal service that helped people in debt stand up to unfair microlenders. Integrated with 30+ courts, it processed 500,000+ cases for 300,000+ users.',
      'Основал онлайн-сервис, который помогал людям в долговой яме противостоять несправедливости микрофинансовых организаций. Интеграция с 30+ судами, 500 000+ дел для 300 000+ пользователей.'
    ),
    metrics: [
      { value: '$1M+', label: L('cumulative service sales', 'совокупный оборот за время работы сервиса'), period: '2017–2019' },
      { value: '30+', label: L('courts integrated', 'интегрированных судов'), period: '2018–2019' },
    ],
    related: ['btsdigital', 'most'],
  },
];

// Ventures and side roles shown on the timeline only (no case page).
export const otherRoles = [
  { name: 'Woods.kz', title: L('Founder & CEO, digital studio', 'Основатель и CEO, диджитал-студия'), start: '2017-01', end: '2019-12', track: 'venture', period: L('2017 – 2019', '2017 – 2019'), note: L('50+ clients including BI Group, Ritz-Carlton and Tengri News', '50+ клиентов, включая BI Group, Ritz-Carlton и Tengri News') },
];

// Personal experiments. Only items with published: true appear on the site.
export const lab = [
  { slug: 'kadr', name: 'Kadr', published: false, kind: L('AI video editing', 'AI-монтаж видео') },
  { slug: '5x5', name: '5x5', published: false, kind: L('Amateur CS2 league and team balancing', 'Любительская лига CS2 и баланс команд') },
  { slug: 'rauda', name: 'Rauda', published: false, kind: L('Smart home hardware', 'Умный дом') },
  { slug: 'ai-agents', name: 'AI Business Agents', published: false, kind: L('AI agents for business communication', 'AI-агенты для коммуникаций бизнеса') },
  { slug: 'ai-barista', name: 'AI Barista', published: false, kind: L('Voice ordering for cafés', 'Голосовой заказ в кофейнях') },
];

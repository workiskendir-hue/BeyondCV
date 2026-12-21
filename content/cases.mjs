// Case study narratives. Each section: heading, body (HTML), optional `viz` (interactive block id).
// Claims are limited to the CV (July 2026), the historical Mycar presentation and facts Nurkhan stated directly.
const L = (en, ru) => ({ en, ru });

export const cases = {
  mycar: {
    lede: L(
      'Mycar sat inside one of the country’s largest automotive groups: dealerships, financing, inventory and aftersales already existed. The product question was how to turn those assets into one digital business that covers the whole life of a car.',
      'Mycar работал внутри одной из крупнейших автомобильных групп страны: дилерские центры, финансирование, складские запасы автомобилей и сервис уже существовали. Продуктовый вопрос был в том, как превратить эти активы в единый цифровой бизнес на весь жизненный цикл автомобиля.'
    ),
    chapters: [
      {
        id: 'shift', h: L('The strategic shift', 'Стратегический поворот'),
        body: L(
          `<p>The starting point was an automotive classifieds concept, in a market that already had strong classifieds. The decision was not to fight on their ground but to build around what Astana Motors already owned: dealerships, car loans, a stock of cars, servicing, trade-in and the relationship with the buyer.</p>
           <p>The goal written into the strategy was simple: <strong>make buying, selling and owning a car fast and reliable.</strong> Every product line on the map below answers part of that sentence.</p>`,
          `<p>Отправной точкой была концепция автомобильного классифайда — на рынке, где сильные классифайды уже есть. Решение было не воевать на их поле, а строить вокруг того, чем уже владела Astana Motors: дилерские центры, автокредиты, складские запасы автомобилей, сервис, трейд-ин и отношения с покупателем.</p>
           <p>Цель в стратегии звучала просто: <strong>сделать покупку, продажу и владение автомобилем быстрыми и надёжными.</strong> Каждое направление на карте ниже отвечает на часть этой фразы.</p>`
        ),
      },
      {
        id: 'ecosystem', h: L('The automotive ecosystem', 'Автомобильная экосистема'), viz: 'ecosystem',
        body: L(
          `<p>Three domains, six product lines. Select a product to see what it covered. Items marked <span class="tag">delivered</span> are confirmed as launched; the rest reflect the ecosystem map of the time.</p>`,
          `<p>Три домена, шесть продуктовых линий. Выберите продукт, чтобы увидеть, что в него входило. Пункты с отметкой <span class="tag">запущено</span> подтверждённо запущены; остальное — карта экосистемы того периода.</p><p class="note">Карта отражает период моей работы (2022–2024). Сегодня на mycar.kz работают: авто с пробегом и новые авто, проверенные авто, trade-in, автокредит Mycar Finance, аукцион, автосервис, «Гараж», бонусы и каталог автоцентров.</p>`
        ),
      },
      {
        id: 'model', h: L('The business model', 'Бизнес-модель'),
        body: L(
          `<p>A commission-based digital business: the ecosystem earns where the customer already spends — on the car, the loan, insurance, service and parts — and monetises transactions, lending infrastructure, dealer management systems, digital services and advertising across the group.</p>
           <ul class="rows">
             <li><b>Car loans</b><span>A multi-bank lending platform replaced fragmented in-dealership bank processes with digital loan origination, then became a B2B white-label product.</span></li>
             <li><b>Transactions</b><span>Online payments, bookings and e-signing inside the super-app.</span></li>
             <li><b>Dealer software</b><span>Mycar PRO for dealers: trade-in, CRM, service, electronic queue, analytics.</span></li>
             <li><b>Marketplaces</b><span>New cars, used cars with “Proven car” inspection, services and spare parts.</span></li>
             <li><b>Loyalty</b><span>Cashback and bonuses that keep owners inside the ecosystem after the purchase.</span></li>
           </ul>`,
          `<p>Цифровой бизнес на комиссиях: экосистема зарабатывает там, где клиент уже тратит деньги — на машину, кредит, страховку, сервис и запчасти, — и монетизирует транзакции, кредитную инфраструктуру, системы управления дилерами, цифровые сервисы и рекламу по всей группе.</p>
           <ul class="rows">
             <li><b>Автокредиты</b><span>Мультибанковая платформа заменила разрозненные банковские процессы в дилерских центрах цифровым оформлением кредита, а затем стала B2B white-label продуктом.</span></li>
             <li><b>Транзакции</b><span>Онлайн-оплата, записи и электронная подпись внутри суперприложения.</span></li>
             <li><b>ПО для дилеров</b><span>Mycar PRO: трейд-ин, CRM, сервис, электронная очередь, аналитика.</span></li>
             <li><b>Маркетплейсы</b><span>Новые авто, авто с пробегом с проверкой «Proven car», сервисы и запчасти.</span></li>
             <li><b>Лояльность</b><span>Кэшбэк и бонусы, которые удерживают владельца в экосистеме после покупки.</span></li>
           </ul>`
        ),
      },
      {
        id: 'organization', h: L('Building the organisation', 'Построение организации'),
        photo: { src: 'mycar-team.jpg', alt: L('A Mycar product team at work in the Mycar.kz office', 'Продуктовая команда Mycar в офисе Mycar.kz') },
        body: L(
          `<p>Product delivery moved from a single tech team working on a monolith to <strong>15 cross-functional Agile teams on microservices</strong>, around 200 professionals at peak scale, working with the CEO and CTO. I owned budget and hiring across the product organisation. Most of the work was helping people through the change: explaining why we were moving, giving each team a clear area of ownership and letting them see the effect on their own delivery speed.</p>
           <p class="note">Matrix leadership through product teams, not 200 direct reports.</p>`,
          `<p>Разработка перешла от одной техкоманды и монолита к <strong>15 кросс-функциональным Agile-командам на микросервисах</strong> — около 200 специалистов на пике, в связке с CEO и CTO. Я отвечал за бюджет и найм всей продуктовой организации. Основная работа была в том, чтобы провести людей через изменения: объяснить, зачем мы переходим, дать каждой команде понятную зону ответственности и показать, как это меняет скорость её собственной поставки.</p>
           <p class="note">Матричное управление через продуктовые команды, а не 200 прямых подчинённых.</p>`
        ),
      },
      {
        id: 'heartbeat', h: L('The product heartbeat', 'Пульс продуктовой организации'), viz: 'heartbeat',
        photo: { src: 'mycar-desk.jpg', alt: L('Working session with the team at Mycar', 'Рабочая сессия с командой в Mycar') },
        body: L(
          `<p>Fifteen teams stay aligned only if the rhythm is fixed. Company-level rituals ran on months and quarters; team-level rituals ran on two-week sprints. Switch the scale to see what happened when.</p>`,
          `<p>Пятнадцать команд синхронны, только если ритм зафиксирован. Ритуалы компании жили по месяцам и кварталам, ритуалы команд — по двухнедельным спринтам. Переключите масштаб, чтобы увидеть, что и когда происходило.</p>`
        ),
      },
      {
        id: 'feature', h: L('Anatomy of a feature', 'Анатомия одной фичи'), viz: 'feature',
        body: L(
          `<p>One large feature, four sprints. Analysis and design run in parallel, the technical design review follows, development and regression land in the next sprint, release in the one after. Because the cycle repeats, regressions and releases happen every sprint, and so do planning, grooming, review and retro.</p>`,
          `<p>Одна большая фича, четыре спринта. Аналитика и дизайн идут параллельно, затем техническое ревью дизайна, разработка и регресс — в следующем спринте, релиз — ещё через один. Цикл повторяется, поэтому регресс и релизы случаются каждый спринт, как и планирование, груминг, ревью и ретро.</p>`
        ),
      },
      {
        id: 'outcomes', h: L('Business outcomes', 'Результаты'),
        body: L(
          `<ul class="rows">
             <li><b>4M+ users</b><span>An integrated digital automotive ecosystem serving Astana Motors and its dealership network.</span></li>
             <li><b>B2B white-label</b><span>The multi-bank lending platform was commercialised beyond the group.</span></li>
             <li><b>First in Kazakhstan</b><span>Launched the country’s first online marketplace for new cars.</span></li>
             <li><b>50+ dealerships</b><span>Integrated into one ecosystem.</span></li>
             <li><b>End-to-end purchase</b><span>Financing, online payments and home delivery, plus loyalty, vehicle history and aftersales services.</span></li>
           </ul>`,
          `<ul class="rows">
             <li><b>4M+ пользователей</b><span>Цельная цифровая автомобильная экосистема для Astana Motors и её дилерской сети.</span></li>
             <li><b>B2B white-label</b><span>Мультибанковая кредитная платформа коммерциализирована за пределами группы.</span></li>
             <li><b>Впервые в Казахстане</b><span>Запущен первый в стране онлайн-маркетплейс новых автомобилей.</span></li>
             <li><b>50+ дилеров</b><span>Интегрированы в одну экосистему.</span></li>
             <li><b>Покупка целиком онлайн</b><span>Кредит, онлайн-оплата и доставка домой, плюс лояльность, история автомобиля и постпродажный сервис.</span></li>
           </ul>`
        ),
      },
    ],
  },

  'unico-play': {
    lede: L(
      'A local streaming service in a market used to global OTT quality, in more than one language, on every screen people actually watch.',
      'Локальный стриминг на рынке, привыкшем к качеству глобальных OTT-сервисов, на нескольких языках и на всех экранах, которые люди реально смотрят.'
    ),
    chapters: [
      {
        id: 'phases', h: L('Three phases', 'Три этапа'), viz: 'phases',
        body: L('', ''),
      },
      {
        id: 'built', h: L('What was built', 'Что было построено'),
        body: L(
          `<ul class="rows">
             <li><b>Organisation</b><span>Joined as one of the first local team members; built product management, engineering, data analytics, design and platform operations from scratch.</span></li>
             <li><b>Distribution</b><span>A full-scale OTT platform in about 12 months: mobile, web and Smart TV, 20+ platforms and device ecosystems.</span></li>
             <li><b>Markets</b><span>Three languages, international access, regional content rights and payments across multiple markets and currencies.</span></li>
             <li><b>Subscription</b><span>Subscription management, monetisation, analytics, content delivery, payment processing and device compatibility.</span></li>
             <li><b>Originals</b><span>A slate of around 20 original titles, including the national premiere of the eco-thriller “Black Caviar”, the first originals line-up produced by a local streaming service.</span></li>
           </ul>`,
          `<ul class="rows">
             <li><b>Организация</b><span>Пришёл одним из первых в локальную команду; с нуля собрал продакт-менеджмент, разработку, аналитику, дизайн и платформенные операции.</span></li>
             <li><b>Дистрибуция</b><span>Полноценная OTT-платформа примерно за 12 месяцев: мобильные приложения, веб и Smart TV, 20+ платформ и экосистем устройств.</span></li>
             <li><b>Рынки</b><span>Три языка, международный доступ, региональные права на контент и платежи в нескольких странах и валютах.</span></li>
             <li><b>Подписка</b><span>Управление подписками, монетизация, аналитика, доставка контента, платежи и совместимость с устройствами.</span></li>
             <li><b>Оригиналы</b><span>Около 20 оригинальных тайтлов, включая национальную премьеру экотриллера «Чёрная икра» — первую линейку оригиналов локального стримингового сервиса.</span></li>
           </ul>`
        ),
      },
      {
        id: 'today', h: L('Where it is today', 'Где продукт сейчас'),
        body: L(
          `<p>From January to June 2026, as a part-time advisor, I worked on the strategic integration of Unico Play with a local OTT service as part of an M&amp;A process: post-merger product strategy, technology and product migration, organisational integration and the roadmap for the combined business. Unico Play users are now invited to continue watching on Freedom Видео. I did not hold a role at Freedom and did not lead the transaction.</p>`,
          `<p>С января по июнь 2026 года, как советник на частичной занятости, я работал над стратегической интеграцией Unico Play с локальным OTT-сервисом в рамках M&amp;A-процесса: продуктовая стратегия после слияния, миграция продукта и технологий, интеграция команд и роадмап объединённого бизнеса. Пользователям Unico Play сейчас предлагают продолжить просмотр во Freedom Видео. Роли во Freedom у меня не было, сделку я не вёл.</p>`
        ),
      },
    ],
  },

  kazdream: {
    lede: L(
      'A technology holding with a broad portfolio of companies and product teams across Defense & Security, Smart Cities, Digital Government, AI & Data and Enterprise Tech. Every initiative competes for the same capital and talent.',
      'Технологический холдинг с широким портфелем компаний и продуктовых команд в направлениях Defense & Security, Smart Cities, Digital Government, AI & Data и Enterprise Tech. Каждая инициатива конкурирует за один и тот же капитал и людей.'
    ),
    chapters: [
      {
        id: 'office', h: L('How the Investment Office works', 'Как устроен Investment Office'), viz: 'invest',
        body: L(
          `<p>The office was built from scratch as a new function: investment governance, an Investment Committee, valuation frameworks and portfolio management processes. Below is an abstracted view of the decision path; no portfolio data is shown.</p>`,
          `<p>Офис создан с нуля как новая функция: инвестиционное управление, Инвестиционный комитет, методики оценки и процессы управления портфелем. Ниже — обобщённая схема пути решения, без данных портфеля.</p>`
        ),
      },
      {
        id: 'scope', h: L('Scope of work', 'Зона ответственности'),
        body: L(
          `<ul class="rows">
             <li><b>Methodology</b><span>Investment governance, portfolio evaluation, valuation methodology and Investment Committee processes.</span></li>
             <li><b>Preparation</b><span>Developed an investment assessment framework and introduced automation to make investment preparation more consistent and efficient.</span></li>
             <li><b>Portfolio</b><span>Prioritisation, value creation and restructuring initiatives.</span></li>
             <li><b>Leadership</b><span>Worked directly with the CEO and senior management on portfolio assessment, capital allocation, investment opportunities and strategic initiatives.</span></li>
             <li><b>Handover</b><span>The engagement closed with a documented operating system handed over to the group.</span></li>
           </ul>`,
          `<ul class="rows">
             <li><b>Методология</b><span>Инвестиционное управление, оценка портфеля, методики оценки стоимости и процессы Инвестиционного комитета.</span></li>
             <li><b>Подготовка</b><span>Разработал методику оценки инвестиций и внедрил автоматизацию, чтобы подготовка инвестиционных решений стала последовательнее и быстрее.</span></li>
             <li><b>Портфель</b><span>Приоритизация, создание стоимости и реструктуризация.</span></li>
             <li><b>Руководство</b><span>Работал напрямую с CEO и топ-менеджментом над оценкой портфеля, распределением капитала, инвестиционными возможностями и стратегическими инициативами.</span></li>
             <li><b>Передача</b><span>Проект завершён задокументированной операционной системой, переданной группе.</span></li>
           </ul>`
        ),
      },
    ],
  },

  inui: {
    lede: L(
      'INUI is a competitive esports technology platform. Two different jobs at two different stages: building the product, then helping build the business.',
      'INUI — технологическая платформа для соревновательного киберспорта. Две разные задачи на двух стадиях: сначала построить продукт, потом помочь построить бизнес.'
    ),
    chapters: [
      {
        id: 'eras', h: L('Two eras', 'Два периода'), viz: 'eras',
        body: L('', ''),
      },
      {
        id: 'note', h: L('Funding', 'Инвестиции'),
        body: L(
          `<p>I took part in nearly every funding round — angel, pre-seed and seed, including the publicly announced $6M seed round. The move to CS2 and later platform metrics are company milestones built on that foundation, not outcomes of my CPO tenure alone.</p>`,
          `<p>Я участвовал почти в каждом раунде — ангельском, pre-seed и seed, включая публично объявленный seed-раунд на $6M. Переход на CS2 и поздние метрики платформы — достижения компании на этом фундаменте, а не только итог моего периода CPO.</p>`
        ),
      },
    ],
  },

  most: {
    lede: L(
      'What if the operating data of a business could help it get financing? Entrepreneurs, IT companies and the creative sector often lack collateral; lenders lack the data to say yes.',
      'Что если операционные данные бизнеса помогут ему получить финансирование? У предпринимателей, IT-компаний и креативного сектора часто нет залога, а у кредиторов нет данных, чтобы сказать «да».'
    ),
    chapters: [
      {
        id: 'models', h: L('From neobank to lighter launch paths', 'От необанка к более лёгким сценариям запуска'), viz: 'models',
        body: L(
          `<p>The work compared several ways to enter the market, from a full neobank built on a licensed microfinance organisation to lighter models that need less capital. This was concept and research work: none of these models is presented as a launched product.</p>`,
          `<p>Сравнивались разные способы выхода на рынок: от полноценного необанка на базе лицензированной МФО до более лёгких моделей, требующих меньше капитала. Это была работа на стадии концепции и исследований: ни одна модель не подаётся как запущенный продукт.</p>`
        ),
      },
      {
        id: 'explored', h: L('What was explored', 'Что исследовалось'),
        body: L(
          `<ul class="rows">
             <li><b>Strategy</b><span>Global fintech benchmarking, competitive analysis, B2B market sizing and customer segmentation to define the value proposition and go-to-market.</span></li>
             <li><b>Regulation</b><span>A regulatory and market-entry roadmap; MFO acquisition identified as a path to launch, with target research and due diligence.</span></li>
             <li><b>Architecture</b><span>Digital banking journeys, core banking, underwriting, credit scoring and integrations; vendor and partner evaluations.</span></li>
             <li><b>Segments</b><span>IT companies and startups needing working capital; classic SMEs that already run on SaaS and have digital data.</span></li>
             <li><b>Scoring</b><span>Alternative data scoring: financial metrics, credit history, operational and external factors.</span></li>
             <li><b>Infrastructure</b><span>MFO acquisition assessment, partner banks, open API for partner platforms.</span></li>
             <li><b>Proof of concept</b><span>A platform to receive applications, semi-automated scoring and a first loan, to test demand before heavy investment.</span></li>
           </ul>`,
          `<ul class="rows">
             <li><b>Стратегия</b><span>Бенчмаркинг мирового финтеха, анализ конкурентов, оценка B2B-рынка и сегментация, чтобы определить ценностное предложение и выход на рынок.</span></li>
             <li><b>Регулирование</b><span>Регуляторная дорожная карта выхода на рынок; покупка МФО как путь запуска, исследование целей и due diligence.</span></li>
             <li><b>Архитектура</b><span>Цифровые банковские сценарии, core banking, андеррайтинг, кредитный скоринг и интеграции; оценка вендоров и партнёров.</span></li>
             <li><b>Сегменты</b><span>IT-компании и стартапы, которым нужен оборотный капитал; классический МСБ, который уже работает в SaaS и имеет цифровые данные.</span></li>
             <li><b>Скоринг</b><span>Альтернативный скоринг: финансовые метрики, кредитная история, операционные и внешние факторы.</span></li>
             <li><b>Инфраструктура</b><span>Оценка покупки МФО, банки-партнёры, открытый API для партнёрских платформ.</span></li>
             <li><b>Proof of concept</b><span>Платформа для приёма заявок, полуавтоматический скоринг и первый займ — чтобы проверить спрос до крупных вложений.</span></li>
           </ul>`
        ),
      },
    ],
  },

  btsdigital: {
    lede: L(
      'A product tribe of seven civic and public-service platforms and mini-apps inside Kazakhstan’s leading domestic messenger and super-app.',
      'Продуктовый трайб из семи гражданских и государственных платформ и мини-приложений внутри ведущего казахстанского мессенджера и суперприложения.'
    ),
    chapters: [
      {
        id: 'tribe', h: L('The Active Citizen Tribe', 'Трайб «Активный гражданин»'),
        body: L(
          `<ul class="rows">
             <li><b>Civic engagement</b><span>Tools for citizens to take part in city decisions.</span></li>
             <li><b>Budgeting</b><span>Participatory budgeting services.</span></li>
             <li><b>Public services</b><span>City-scale digital services used by thousands of citizens daily.</span></li>
             <li><b>Fintech and social</b><span>Mini-apps that extended the tribe beyond government services.</span></li>
           </ul>`,
          `<ul class="rows">
             <li><b>Гражданское участие</b><span>Инструменты, через которые жители участвуют в городских решениях.</span></li>
             <li><b>Бюджетирование</b><span>Сервисы партисипаторного бюджета.</span></li>
             <li><b>Госуслуги</b><span>Городские цифровые сервисы, которыми ежедневно пользуются тысячи жителей.</span></li>
             <li><b>Финтех и социальные сервисы</b><span>Мини-приложения, которые вывели трайб за рамки госуслуг.</span></li>
           </ul>`
        ),
      },
    ],
  },

  antidolg: {
    lede: L(
      'The company I founded after my first venture, the Woods.kz studio. People who fell into debt with online microlenders had nowhere to turn; Antidolg gave them an online way to defend their rights, without offices, queues or fear, including mediation to bring an online loan back down to the principal.',
      'Мой собственный бизнес. Людям в долговой яме перед онлайн-микрокредиторами было некуда идти; Antidolg дал им онлайн-способ защитить свои права — без офисов, очередей и страха, включая медиацию, чтобы снизить онлайн-займ до основного долга.'
    ),
    chapters: [
      {
        id: 'built', h: L('What the founder built', 'Что было построено'),
        body: L(
          `<ul class="rows">
             <li><b>Platform</b><span>A fully automated legaltech platform integrating 30+ courts and 50+ companies and clients.</span></li>
             <li><b>Scale</b><span>500,000+ cases processed for 300,000+ users nationwide.</span></li>
             <li><b>Business</b><span>Transaction-based model with a one-time fee for legal services; over $1M in cumulative service sales; raised 75 million tenge for online mediation after the Astana Hub acceleration programme.</span></li>
             <li><b>Exit</b><span>I exited the business in 2019.</span></li>
             <li><b>Recognition</b><span>“Discovery of the Year” at Digital Bridge 2019, supported by Astana Hub; featured in national media.</span></li>
           </ul>
           <p>After a year and a half I chose to learn how large ecosystems build systemic, scalable products. Legal technology remains a field I build in today.</p>`,
          `<ul class="rows">
             <li><b>Платформа</b><span>Полностью автоматизированная legaltech-платформа с интеграцией 30+ судов и 50+ компаний и клиентов.</span></li>
             <li><b>Масштаб</b><span>300 000+ пользователей, 500 000+ обработанных дел, 30+ интегрированных судов.</span></li>
             <li><b>Бизнес-модель</b><span>Разовая оплата юридических услуг. Автоматизация подготовки документов и обработки обращений позволила масштабировать сервис на всю страну. За время работы платформы совокупный объём оплаченных услуг превысил $1 млн. 75 млн тенге инвестиций на развитие онлайн-медиации после акселерации в Astana Hub.</span></li>
             <li><b>Exit</b><span>В 2019 году я вышел из бизнеса.</span></li>
             <li><b>Признание</b><span>«Открытие года» на Digital Bridge 2019 при поддержке Astana Hub; публикации в национальных СМИ.</span></li>
           </ul>
           <p>Через полтора года я решил научиться строить системные масштабируемые продукты внутри больших экосистем. Legal tech остаётся областью, в которой я строю продукты и сегодня.</p>`
        ),
      },
    ],
  },
};

// Data for interactive blocks.
export const viz = {
  ecosystem: {
    domains: [
      { id: 'offline', name: L('Offline', 'Офлайн'), products: [
        { id: 'centers', name: 'Mycar Centers', note: L('Owned and franchise outlets', 'Собственные и франчайзинговые центры'), items: [
          ['Proven Car', 'Proven Car'], ['360° tech check', 'Техпроверка 360°'], ['Tech warranty', 'Техническая гарантия'], ['Lifetime legal warranty', 'Пожизненная юридическая гарантия'], ['Buy and sell used cars', 'Покупка и продажа авто с пробегом'], ['Trade-in', 'Трейд-ин'] ] },
      ]},
      { id: 'finance', name: L('Finance', 'Финансы'), products: [
        { id: 'finance', name: 'Mycar Finance', note: L('Car loan company', 'Компания автокредитования'), items: [
          ['B2C and C2C car loans', 'Автокредиты B2C и C2C'], ['Fully online process', 'Полностью онлайн-процесс'], ['Fastest time to yes', 'Самое быстрое одобрение'], ['Car insurance', 'Автострахование'] ] },
        { id: 'mycredit', name: 'MyCredit', note: L('Multi-bank car loan marketplace', 'Мультибанковый маркетплейс автокредитов'), items: [
          ['All banks in one window', 'Все банки в одном окне', 1], ['Largest choice of car loans', 'Самый широкий выбор автокредитов'], ['Open API', 'Открытый API'], ['Partnership programs', 'Партнёрские программы'] ] },
      ]},
      { id: 'digital', name: L('Digital services', 'Цифровые сервисы'), products: [
        { id: 'pro', name: 'Mycar PRO', note: L('Software for dealers', 'ПО для дилеров'), items: [
          ['Trade-in', 'Трейд-ин'], ['CRM', 'CRM'], ['Service', 'Сервис'], ['Electronic queue', 'Электронная очередь'], ['Analytics', 'Аналитика'] ] },
        { id: 'app', name: 'Mycar.kz SuperApp', note: L('For car buyers and owners', 'Для покупателей и владельцев'), items: [
          ['Used car classifieds', 'Объявления авто с пробегом'], ['“Prime” proven cars', 'Проверенные авто «Prime»'], ['New cars marketplace', 'Маркетплейс новых авто', 1], ['Online dealers', 'Онлайн-дилеры'], ['Online payments', 'Онлайн-оплата', 1], ['Cashback and bonuses', 'Кэшбэк и бонусы', 1], ['Services and spare parts', 'Сервисы и запчасти', 1], ['Buyback', 'Выкуп'], ['“Garage”: car lifecycle', '«Гараж»: жизненный цикл авто'], ['Mobile services', 'Мобильные сервисы'] ] },
        { id: 'bridge', name: 'MyBridge', note: L('Online government services platform', 'Платформа онлайн-госуслуг'), items: [
          ['Digital documents', 'Цифровые документы'], ['Online car registration', 'Онлайн-регистрация авто'], ['Online car history', 'Онлайн-история авто', 1], ['Online document signing', 'Онлайн-подписание документов', 1], ['Online car pledge registration', 'Онлайн-регистрация залога'], ['Fines and taxes check & pay', 'Проверка и оплата штрафов и налогов'], ['Biometric ID', 'Биометрическая идентификация'] ] },
      ]},
    ],
  },
  heartbeat: {
    share: [
      ['Company management', 'Управление компанией', 20], ['Company synchronisation', 'Синхронизация компании', 15], ['Product demo', 'Демо продукта', 5],
      ['Team management', 'Управление командами', 20], ['Team members', 'Работа с людьми', 15], ['Data-driven management', 'Управление по данным', 15], ['Other', 'Прочее', 5],
    ],
  },
};

// Editorial content for Home, Approach, About, Lab and Contact.
const L = (en, ru) => ({ en, ru });

export const home = {
  title: L('Nurkhan Iskendir — Product & Business Executive · ex-CPO of Mycar, Unico Play, INUI', 'Нурхан Искендир — Product & Business Executive · экс-CPO Mycar, Unico Play, INUI'),
  description: L(
    'Product and business executive from Kazakhstan, founder and former CPO of Mycar, Unico Play and INUI. I like to understand how businesses work, then help them work better.',
    'Руководитель в области продукта и бизнеса из Казахстана, основатель, бывший CPO Mycar, Unico Play и INUI. Мне нравится разбираться, как устроен бизнес, и находить, что в нём можно сделать лучше.'
  ),
  kicker: L('Product & Business Executive · Founder · Former CPO', 'Product & Business Executive · Основатель · Бывший CPO'),
  headline: L('I like to understand how businesses work. Then help them work better.', 'Мне нравится разбираться, как устроен бизнес. И находить, что в нём можно сделать лучше.'),
  support: L(
    'Before deciding what to build, I spend time understanding the people who use the product, the market it operates in, how the business makes money and what the team is capable of. Over nine years I have worked with founders, shareholders and product teams in automotive, fintech, streaming, gaming and technology.',
    'Когда я прихожу в компанию, мне важно понять, почему клиенты выбирают её продукт, какую задачу он решает, на чём зарабатывает бизнес и что мешает ему развиваться. За девять лет я работал с предпринимателями, акционерами и продуктовыми командами в самых разных индустриях — от автомобильного бизнеса до стриминга и финансовых технологий.'
  ),
  thinkH: L('How I approach a new business', 'Когда я прихожу в компанию'),
  thinkSub: L('The order I work in, whatever the industry.', 'Порядок, в котором я работаю, в любой отрасли.'),
  think: [
    [L('First, the user', 'Сначала — пользователь'),
     L('What happens to a person before they open the product and after they close it. How did they solve the problem before? What else do they consider, what will they pay for, what annoys them, why do they leave? Sometimes the most important part of the experience happens outside the digital product — in a car business, a conversation with a dealership manager or waiting for a bank’s decision.',
       'Что происходит с человеком до того, как он открывает продукт, и после того, как закрывает. Как он решал задачу раньше? Какие альтернативы рассматривает, за что готов платить, что его раздражает, почему уходит? Иногда самая важная часть опыта происходит вообще за пределами цифрового продукта — в автомобильном бизнесе это разговор с менеджером дилерского центра или ожидание решения банка.')],
    [L('Then, the market', 'Затем — рынок'),
     L('How the industry is put together: who controls distribution, who owns the customer relationship, where the margin is made and what competitors would find hard to copy. Only then does positioning make sense.',
       'Как устроена индустрия: кто контролирует дистрибуцию, кто владеет отношениями с клиентом, где формируется маржа и что конкурентам будет сложно воспроизвести. Только после этого имеет смысл определять позиционирование.')],
    [L('The economics', 'Экономика'),
     L('Where revenue comes from, what it costs to serve a customer, which processes eat the margin, what limits scale and which investments are really justified.',
       'Откуда приходит выручка, сколько стоит обслуживание клиента, какие процессы съедают маржу, что ограничивает масштабирование и какие инвестиции действительно оправданы.')],
    [L('The people', 'Люди'),
     L('Who makes decisions, whose expertise the company is not using, where people lack context, authority or confidence. Sometimes the biggest result comes from simply redistributing ownership inside the team you already have.',
       'Кто принимает решения, чью экспертизу компания недоиспользует, где людям не хватает контекста, полномочий или уверенности. Иногда значительный результат даёт простое перераспределение ответственности внутри существующей команды.')],
    [L('A shared direction', 'Общее направление'),
     L('With enough context, we set priorities together, write down hypotheses and agree how we will measure the result. The team should understand the logic of each decision and be able to make the next one on its own.',
       'Когда контекста достаточно, мы вместе определяем приоритеты, формулируем гипотезы и договариваемся, как будем измерять результат. Команда должна понимать логику решений и уметь самостоятельно принимать следующие.')],
    [L('A rhythm of work', 'Ритм работы'),
     L('Only then come plans, product teams, regular rituals, analytics and ways to revisit decisions. My job is to create conditions in which the organisation can move on its own.',
       'Только после этого появляются планы, продуктовые команды, регулярные встречи, аналитика и механизмы пересмотра решений. Моя задача — создать условия, в которых организация может двигаться самостоятельно.')],
  ],
  workH: L('Selected work', 'Избранные проекты'),
  featured: [
    { co: 'mycar', angle: L('Rethinking an existing business around what it already owns.', 'Переосмыслить действующий бизнес вокруг того, чем он уже владеет.') },
    { co: 'unico-play', angle: L('Building a complex product from zero.', 'Построить сложный продукт с нуля.') },
    { co: 'inui', angle: L('A platform whose value depends on its players.', 'Платформа, ценность которой зависит от самих игроков.') },
    { co: 'kazdream', angle: L('Strategic and investment thinking inside a holding.', 'Стратегическое и инвестиционное мышление внутри холдинга.') },
  ],
  peopleH: L('Building people', 'Развитие людей'),
  people: L(
    `<p>One of the most rewarding parts of my career has been watching people I once worked with grow into leaders themselves.</p>
     <p>I try to understand what someone is naturally good at, what gives them confidence and what might be holding them back. Sometimes a person needs more responsibility. Sometimes a different role. Sometimes they simply need someone to trust them with a decision they have never been allowed to make.</p>
     <p>I want the people I work with to leave our time together with better judgment, greater confidence and more opportunities than they had when we started.</p>`,
    `<p>Одна из самых приятных частей моей работы — наблюдать, как люди, с которыми я когда-то работал, сами становятся руководителями.</p>
     <p>Мне нравится разбираться, что у человека получается естественно, что придаёт ему уверенность и что мешает двигаться дальше. Иногда человеку нужно больше ответственности. Иногда — другая роль. А иногда достаточно впервые доверить ему решение, которое раньше за него всегда принимал кто-то другой.</p>
     <p>Мне хочется, чтобы после совместной работы у человека оставалось больше уверенности, самостоятельности и возможностей, чем было до неё.</p>`
  ),
  peopleNote: L('Over my career I have worked with 60+ product professionals. Today I also mentor junior and middle product managers and early-stage founders.', 'За карьеру я работал с 60+ продуктовыми специалистами. Сейчас я также менторю junior и middle продактов и начинающих основателей.'),
  outsideH: L('Outside of work', 'Вне работы'),
  outsideSub: L('Things I build with my own hands — for people close to me, for friends and for myself.', 'То, что я делаю своими руками — для близких, для друзей и для себя.'),
  decisionsH: L('Selected decisions', 'Избранные решения'),
  decisionsSub: L('Context, decision, execution, outcome.', 'Контекст, решение, исполнение, результат.'),
  decisions: [
    { co: 'mycar', q: L('Build another car classifieds site, or build on what the group already owns?', 'Делать ещё один автоклассифайд или строить на том, чем группа уже владеет?'),
      c: L('A crowded digital car market and a group with dealerships, lending, stock and service.', 'Плотный цифровой авторынок и группа с дилерскими центрами, кредитованием, складскими запасами автомобилей и сервисом.'),
      d: L('Build the product strategy around the group’s real assets.', 'Строить продуктовую стратегию вокруг реальных активов группы.'),
      e: L('One ecosystem across centres, car loans, payments, dealer software and government services.', 'Единая экосистема: центры, автокредиты, платежи, ПО для дилеров и госуслуги.'),
      o: L('A 4M+ user ecosystem built on the group’s own assets.', 'Экосистема на 4M+ пользователей на основе собственных активов группы.') },
    { co: 'mycar', q: L('How do you turn dealership financing into a product?', 'Как превратить дилерское финансирование в продукт?'),
      c: L('Buyers dealt with banks one by one inside the dealership.', 'Покупатели общались с банками по очереди прямо в дилерском центре.'),
      d: L('Put every bank in one window.', 'Собрать все банки в одном окне.'),
      e: L('A multi-bank lending platform with centralised digital loan origination.', 'Мультибанковая кредитная платформа с централизованным цифровым оформлением кредита.'),
      o: L('Financing became a step of the online purchase, and the platform was commercialised as a B2B white-label product.', 'Кредит стал шагом онлайн-покупки, а платформа коммерциализирована как B2B white-label продукт.') },
    { co: 'most', q: L('Can operating data improve access to financing for small businesses?', 'Могут ли операционные данные помочь малому бизнесу получить финансирование?'),
      c: L('Entrepreneurs without collateral; lenders without data.', 'У предпринимателей нет залога, у кредиторов нет данных.'),
      d: L('Explore alternative-data scoring and compare launch models by capital intensity.', 'Исследовать скоринг на альтернативных данных и сравнить модели запуска по капиталоёмкости.'),
      e: L('MFO acquisition assessment, partner-bank and brokerage models, a proof-of-concept design.', 'Оценка покупки МФО, модели с банком-партнёром и брокерские модели, дизайн proof of concept.'),
      o: L('A product concept and a staged path to test demand. Not a launched product.', 'Продуктовая концепция и поэтапный путь проверки спроса. Не запущенный продукт.') },
    { co: 'unico-play', q: L('How do you launch a local streamer against global players?', 'Как запустить локальный стриминг против глобальных игроков?'),
      c: L('A multilingual market used to global OTT quality.', 'Многоязычный рынок, привыкший к качеству глобальных OTT-сервисов.'),
      d: L('Own the product, analytics, content operations and subscription stack from day one, and be on every screen.', 'С первого дня владеть продуктом, аналитикой, контент-операциями и подпиской и быть на каждом экране.'),
      e: L('A full-scale platform in about 12 months: 20+ platforms and device ecosystems, three languages, multi-currency payments.', 'Полноценная платформа примерно за 12 месяцев: 20+ платформ и экосистем устройств, три языка, мультивалютные платежи.'),
      o: L('A local streamer on 20+ platforms, with around 20 originals.', 'Локальный стриминг на 20+ платформах, около 20 оригинальных тайтлов.') },
    { co: 'kazdream', q: L('How should a technology holding prioritise investment across a diverse portfolio?', 'Как технологическому холдингу приоритизировать инвестиции в разнородном портфеле?'),
      c: L('Companies from very different industries competing for the same capital and people.', 'Компании из совершенно разных отраслей конкурируют за один капитал и одних людей.'),
      d: L('Create an Investment Office with one methodology for every decision.', 'Создать Investment Office с единой методологией для каждого решения.'),
      e: L('Governance, an Investment Committee, valuation frameworks and automation that made preparation more consistent.', 'Инвестиционное управление, Инвестиционный комитет, методики оценки и автоматизация, которая сделала подготовку последовательнее.'),
      o: L('A documented system for preparing and taking investment decisions, handed over to the group.', 'Задокументированная система подготовки и принятия инвестиционных решений, переданная группе.') },
  ],
  principlesH: L('Principles I work by', 'Принципы, по которым я работаю'),
  principles: [
    [L('Start with the business.', 'Начинать с бизнеса.'), L('Before a roadmap, understand how the business creates value, earns revenue and keeps its advantage.', 'До роадмапа — понять, как бизнес создаёт ценность, зарабатывает и удерживает преимущество.')],
    [L('Build around existing advantages.', 'Строить на существующих преимуществах.'), L('The best opportunities often hide in what a company already owns: distribution, infrastructure, data, relationships, customers.', 'Лучшие возможности часто спрятаны в том, чем компания уже владеет: дистрибуция, инфраструктура, данные, отношения, клиенты.')],
    [L('Give teams context and ownership.', 'Давать командам контекст и ответственность.'), L('People decide better when they understand the economics, constraints and goals behind their work.', 'Люди принимают лучшие решения, когда понимают экономику, ограничения и цели своей работы.')],
    [L('Develop people through their strengths.', 'Развивать людей через сильные стороны.'), L('A leader’s job is to see potential and help people grow into roles they cannot yet see themselves in.', 'Задача лидера — видеть потенциал и помогать людям дорасти до ролей, в которых они себя ещё не видят.')],
    [L('Treat capital as finite.', 'Относиться к капиталу как к ограниченному ресурсу.'), L('Every initiative competes for time, talent and money. Product leaders should know the opportunity cost of their choices.', 'Каждая инициатива конкурирует за время, людей и деньги. Продуктовый лидер должен знать альтернативную стоимость своих решений.')],
    [L('Stay close to execution.', 'Оставаться близко к исполнению.'), L('Even at executive level: close to customers, technology, product details and the mechanics of delivery.', 'Даже на уровне топ-менеджмента — рядом с клиентами, технологиями, деталями продукта и механикой поставки.')],
    [L('Keep building.', 'Продолжать строить.'), L('I keep prototyping with AI and software myself, to understand how technology changes the economics of building products.', 'Я сам продолжаю прототипировать с AI и кодом, чтобы понимать, как технологии меняют экономику создания продуктов.')],
  ],
  waysH: L('Ways to work together', 'Форматы работы'),
  ways: [
    [L('Executive leadership', 'Руководящие роли'), L('Leading product and business: CPO, General Manager, COO.', 'Руководство продуктом и бизнесом: CPO, General Manager, COO.')],
    [L('Venture building', 'Создание бизнесов'), L('Building new businesses and directions from concept to launch.', 'Создание новых направлений и бизнесов от концепции до запуска.')],
    [L('Advisory', 'Консалтинг'), L('Working with founders and investors on product, strategy and investments.', 'Работа с основателями и инвесторами над продуктом, стратегией и инвестициями.')],
  ],
  contactH: L('Let’s talk', 'Давайте поговорим'),
  contactText: L(
    'I enjoy working with people who are trying to solve difficult problems, build something from scratch or rethink how an existing business works. If that sounds familiar, I’d be happy to talk.',
    'Мне нравится работать с людьми, которые решают сложные задачи, строят что-то с нуля или переосмысляют, как устроен действующий бизнес. Если это про вас — буду рад поговорить.'
  ),
};

export const work = {
  title: L('Career', 'Карьера'),
  intro: L('Seven companies, from a founder’s first startup to a holding’s Investment Office. Executive roles and advisory work are shown separately where they overlap.', 'Семь компаний: от первого стартапа до Investment Office холдинга. Руководящие роли и консалтинг показаны отдельно там, где они пересекаются.'),
};

export const approach = {
  title: L('Approach', 'Подход'),
  intro: L('How I get to know a business, and the tools I use once I do. Each part comes with a real example.', 'Как я разбираюсь в бизнесе и какими инструментами пользуюсь потом. К каждой части — реальный пример.'),
  toolsH: L('The tools', 'Инструменты'),
  processH: L('Real processes from Mycar', 'Реальные процессы из Mycar'),
  sections: [
    { h: L('Strategy', 'Стратегия'), t: L('Product strategy starts from how the business earns. At Mycar that meant building the digital product around dealerships, lending and service the group already owned.', 'Продуктовая стратегия начинается с того, как бизнес зарабатывает. В Mycar это означало строить цифровой продукт вокруг дилерских центров, кредитования и сервиса, которые у группы уже были.'), href: 'work/mycar' },
    { h: L('Investment', 'Инвестиции'), t: L('Every product line needs an investment case that is reviewed on a schedule. At Mycar investment memos were created or updated every quarter; at Kazdream the same logic became a group-wide Investment Committee.', 'Каждой продуктовой линии нужно инвестиционное обоснование, которое пересматривается по графику. В Mycar инвестиционные меморандумы создавались или обновлялись каждый квартал; в Kazdream та же логика стала Инвестиционным комитетом группы.'), href: 'work/kazdream' },
    { h: L('Organisation', 'Организация'), t: L('Autonomous cross-functional teams with clear ownership. Mycar moved from one tech team on a monolith to 15 Scrum teams on microservices.', 'Автономные кросс-функциональные команды с понятной зоной ответственности. Mycar перешёл от одной техкоманды на монолите к 15 Scrum-командам на микросервисах.'), href: 'work/mycar' },
    { h: L('Discovery', 'Discovery'), t: L('Continuous discovery and rapid experiments, as introduced at INUI, and testing demand before heavy investment: for MOST the plan was a proof of concept before building a bank.', 'Непрерывный discovery и быстрые эксперименты, как в INUI, и проверка спроса до крупных вложений: для MOST планом был proof of concept до строительства банка.'), href: 'work/inui' },
    { h: L('Delivery', 'Delivery'), t: L('A repeating sprint cycle, so that regression and release happen every sprint while the next features are already in analysis and design.', 'Повторяющийся цикл спринтов: регресс и релиз происходят каждый спринт, пока следующие фичи уже в аналитике и дизайне.'), href: 'work/mycar#feature' },
    { h: L('Management heartbeat', 'Пульс управления'), t: L('Fixed rituals at company and team level: quarterly syncs and demos, two-week planning, grooming, review and retro.', 'Фиксированные ритуалы на уровне компании и команд: квартальные синхронизации и демо, двухнедельное планирование, груминг, ревью и ретро.'), href: 'work/mycar#heartbeat' },
    { h: L('Performance', 'Результативность'), t: L('After every release the product manager and analyst track the metrics. Performance reviews close each quarter.', 'После каждого релиза продакт-менеджер и аналитик отслеживают метрики. Квартал закрывается performance review.'), href: 'work/mycar#feature' },
    { h: L('People development', 'Развитие людей'), t: L('Monthly one-on-ones, real ownership early, and growth through strengths. I also mentor junior and middle product managers and early founders.', 'Ежемесячные one-on-one, реальная ответственность с самого начала и рост через сильные стороны. А ещё я менторю junior и middle продактов и начинающих основателей.'), href: 'contact' },
  ],
};

export const about = {
  title: L('About me', 'Обо мне'),
  metaTitle: L('About Nurkhan Iskendir — Product & Business Executive, ex-CPO of Mycar, Unico Play and INUI', 'Обо мне — Нурхан Искендир, Product & Business Executive, экс-CPO Mycar, Unico Play и INUI'),
  lead: L(
    'I’m Nurkhan Iskendir, a product and business executive from Kazakhstan. I build digital businesses, the products inside them and the teams that run them.',
    'Я Нурхан Искендир, руководитель в области продукта и бизнеса из Казахстана. Строю цифровые бизнесы, продукты внутри них и команды, которые ими управляют.'
  ),
  bio: L(
    `<p><strong>I started as a founder.</strong> Straight after studying finance and management at UNIST in South Korea I opened a digital studio, Woods.kz, and then built Antidolg.kz — an online legal service for people trapped by unfair microlenders. It integrated with 30+ courts, processed more than 500,000 cases and was named Discovery of the Year at Digital Bridge 2019. That is where I learned to sell, hire and keep a product alive on a tight budget.</p>
     <p><strong>Then I went to learn scale.</strong> At BTS Digital I led the Active Citizen product tribe — seven civic and public-service platforms inside Aitu, Kazakhstan’s national messenger and super-app. At INUI Gaming in Dubai I became Chief Product Officer for the first time: I built the founding product and engineering team of a competitive Counter-Strike platform with matchmaking and AI anti-cheat research, and took part in nearly every funding round, including the $6M seed.</p>
     <p><strong>Mycar was where it all came together.</strong> As Chief Product Officer of Mycar Group, the digital arm of Astana Motors, I turned a classifieds concept into an automotive ecosystem — car sales, loans, payments, dealer software and services — with 4M+ users and 15 cross-functional teams.</p>
     <p><strong>Then I built from zero again, and moved closer to capital.</strong> At Unico Play I built a local, Kazakh-language streaming service and launched it on 20+ platforms in about a year. Its viewers are now invited to continue on Freedom Video. At Kazdream I built the Investment Office of a technology holding from scratch.</p>
     <p><strong>What I am looking for now:</strong> a CPO, General Manager, new ventures or corporate strategy role — somewhere product, strategy and investment meet. In the meantime I build my own products with AI and mentor product managers.</p>`,
    `<p><strong>Я начинал как основатель.</strong> Сразу после учёбы по финансам и менеджменту в UNIST в Южной Корее открыл диджитал-студию Woods.kz, а затем построил Antidolg.kz — онлайн-сервис юридической помощи людям, попавшим в долговую яму к микрофинансовым организациям. Он был интегрирован с 30+ судами, обработал больше 500 000 дел и стал «Открытием года» на Digital Bridge 2019. Там я научился продавать, нанимать и держать продукт живым на маленьком бюджете.</p>
     <p><strong>Потом я пошёл учиться масштабу.</strong> В BTS Digital руководил продуктовым трайбом «Активный гражданин» — семь гражданских и государственных платформ внутри Aitu, национального мессенджера и суперприложения Казахстана. В INUI Gaming в Дубае впервые стал Chief Product Officer: собрал с нуля продуктовую и инженерную команду платформы соревновательного Counter-Strike с матчмейкингом и AI-античитом и участвовал почти в каждом раунде инвестиций, включая seed на $6M.</p>
     <p><strong>В Mycar всё сложилось вместе.</strong> Как директор по продукту Mycar Group, цифрового направления Astana Motors, я превратил концепцию автоклассифайда в автомобильную экосистему — продажи, кредиты, платежи, ПО для дилеров и сервисы — с 4M+ пользователей и 15 кросс-функциональными командами.</p>
     <p><strong>Потом снова строил с нуля — и стал ближе к капиталу.</strong> В Unico Play построил локальный казахоязычный стриминг и запустил его на 20+ платформах примерно за год; позже его поглотил Freedom Media. В Kazdream с нуля построил Investment Office технологического холдинга.</p>
     <p><strong>Что ищу сейчас:</strong> роль CPO, General Manager, руководителя новых направлений или корпоративной стратегии — там, где сходятся продукт, стратегия и инвестиции. А пока делаю собственные продукты с AI и менторю продакт-менеджеров.</p>`
  ),
  factsH: L('In short', 'Коротко'),
  facts: [
    [L('Based in', 'Где'), L('Astana, Kazakhstan', 'Астана, Казахстан')],
    [L('Roles', 'Роли'), L('3× Chief Product Officer · Founder · Head of Investment Office', 'Трижды Chief Product Officer · основатель · Head of Investment Office')],
    [L('Industries', 'Отрасли'), L('Automotive · Fintech · GovTech · Gaming · Streaming · LegalTech · Corporate investments', 'Автомобили · финтех · GovTech · гейминг · стриминг · LegalTech · корпоративные инвестиции')],
    [L('Looking for', 'Ищу'), L('CPO · General Manager · New ventures · Corporate strategy', 'CPO · General Manager · новые направления · корпоративная стратегия')],
    [L('Languages', 'Языки'), L('Kazakh and Russian (native) · English (professional) · Turkish · Korean', 'Казахский и русский (родные) · английский (свободный) · турецкий · корейский')],
    [L('Education', 'Образование'), L('UNIST, South Korea — B.Sc. Business Administration, 2013–2017 · Kazakh-Turkish Lyceum (KTL)', 'UNIST, Южная Корея — бакалавр бизнес-администрирования, 2013–2017 · Казахско-турецкий лицей (КТЛ)')],
  ],
  talksH: L('Talks and media', 'Выступления и медиа'),
  talks: [
    { date: L('February 2026', 'Февраль 2026'), title: L('TechTalk “In Digital Assets”: gaming in 2026', 'TechTalk «В цифровых активах»: гейминг в 2026 году'),
      place: L('Panel discussion · Rutube office, Moscow', 'Панельная дискуссия · офис Rutube, Москва'),
      text: L('A conversation about where games are heading, with game developers on stage — among them Minh Le, the creator of Counter-Strike.', 'Разговор о том, куда движутся игры, вместе с разработчиками игр — среди них Минх Ле, создатель Counter-Strike.'),
      img: 'img/techtalk.jpg' },
    { date: L('Interview', 'Интервью'), title: L('“Antidolg”: how to build a service that helps close an online loan without overpaying', '«Антидолг»: как создать сервис, который помогает закрыть онлайн-кредит и не переплатить'),
      place: L('The Village Kazakhstan', 'The Village Казахстан'), url: 'https://www.the-village.kz/village/business/businessmen/5115-antidolg' },
  ],
  recognitionH: L('Recognition of the products I built', 'Признание продуктов, которые я строил'),
  recognition: [
    { co: 'mycar', text: L('Mycar.kz ranked #9 among the 30 best apps in Kazakhstan, and launched the country’s first online marketplace for new cars (Forbes Kazakhstan).', 'Mycar.kz — №9 в рейтинге 30 лучших приложений Казахстана; запуск первого в стране онлайн-маркетплейса новых автомобилей (Forbes Kazakhstan).'), url: 'https://forbes.kz/articles/mycarkz-zapustil-pervyy-v-kazahstane-marketpleys-novyh-avtomobiley-f3ba4b' },
    { co: 'unico-play', text: L('Deadline covered the launch of Unico Play as the first local streamer in Kazakhstan.', 'Deadline написал о запуске Unico Play как первого локального стриминга в Казахстане.'), url: 'https://deadline.com/2025/09/kazakhstan-first-streaming-service-unico-play-1236546564/' },
    { co: 'inui', text: L('INUI raised a $6M seed round; I took part in nearly every round.', 'INUI привлёк seed-раунд на $6M; я участвовал почти в каждом раунде.'), url: 'https://inui.com/news/dollar6-million-in-seed-round-funding' },
    { co: 'antidolg', text: L('Antidolg.kz was named “Discovery of the Year” at Digital Bridge 2019 (Astana Hub) and raised 75 million tenge.', 'Antidolg.kz — «Открытие года» на Digital Bridge 2019 (Astana Hub) и 75 млн тенге инвестиций.') },
  ],
  statusH: L('The companies today', 'Компании сегодня'),
  earlier: L('Earlier: 1st place at UNIST Entrepreneurship Bootcamp; finalist of Mobile Challenge Asia Pacific 2015–16 and East Meets West 2016. Jury at ABC Startups (Nazarbayev University), mentor at Founder Institute.', 'Раньше: 1-е место на UNIST Entrepreneurship Bootcamp; финалист Mobile Challenge Asia Pacific 2015–16 и East Meets West 2016. Жюри ABC Startups (Назарбаев Университет), ментор Founder Institute.'),
};

export const labPage = {
  title: L('Lab', 'Лаборатория'),
  intro: L(
    'Thoughts on products, teams and business, and the projects I build hands-on: AI applications, prototypes and new business models.',
    'Мысли о продуктах, командах и бизнесе — и проекты, которые я делаю своими руками: AI-приложения, прототипы и новые бизнес-модели.'
  ),
  empty: L('Nothing here yet in this category.', 'В этой категории пока ничего нет.'),
};

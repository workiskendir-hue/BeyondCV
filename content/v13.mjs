// Тексты итерации по ТЗ «Nurkhan-Claude-Site-Revision-RU»: главная, «Обо мне», «Подход».
const L = (en, ru) => ({ en, ru });

export const hero = {
  kicker: L('Nurkhan Iskendir · Chief Product Officer', 'Нурхан Искендир · Chief Product Officer'),
  headline: L('From an idea to a million users.', 'От идеи до миллиона пользователей.'),
  // {slug:текст} — интерактивные отрасли: при наведении над словом появляется знак компании.
  support: L(
    'For nearly a decade, I’ve built and grown digital products across {mycar:automotive}, {most:fintech} and {inui:esports}. I’ve also worked on {unico-play:streaming services} and {btsdigital:super apps}.',
    'Почти десятилетие создаю и развиваю цифровые продукты в {mycar:автомобильной индустрии}, {most:финтехе}, {inui:киберспорте}, {unico-play:онлайн-кинотеатрах} и {btsdigital:супераппах}.'
  ),
  title: L('Nurkhan Iskendir — Chief Product Officer in Kazakhstan', 'Нурхан Искендир — Chief Product Officer в Казахстане'),
  description: L('Nurkhan Iskendir is a Chief Product Officer based in Kazakhstan. He has worked in digital products since 2017. Explore his work at Mycar, Unico Play and INUI Gaming, from product launches to leading teams.', 'Нурхан Искендир — директор по продукту (CPO) из Казахстана. С 2017 года в цифровых продуктах. Кейсы Mycar, Unico Play и INUI Gaming.'),
  projects: L('Explore my work', 'Посмотреть проекты'),
  contact: L('Get in touch', 'Связаться'),
};
// Знаки для отраслей первого экрана. Aitu: подлинного знака в проекте нет — показываем BTS Digital с подписью.
export const industryLogos = {
  mycar: { name: 'Mycar' },
  most: { name: 'MOST', note: L('Neobank concept', 'Концепция необанка') },
  inui: { name: 'INUI Gaming' },
  'unico-play': { name: 'Unico Play' },
  btsdigital: { name: 'BTS Digital', note: L('Aitu super app', 'Суперапп Aitu') },
};

export const aboutHead = {
  h1: L('Nurkhan Iskendir', 'Нурхан Искендир'),
  role: L('Chief Product Officer · Astana, Kazakhstan', 'Chief Product Officer · Астана, Казахстан'),
  title: L('Nurkhan Iskendir — Experience, Projects and Recommendations', 'Нурхан Искендир — опыт работы, проекты и рекомендации'),
  description: L('Nurkhan Iskendir, Chief Product Officer in Astana: career since 2017, companies and products, Gallup, mentoring, talks, press and recommendations from colleagues.', 'Нурхан Искендир, Chief Product Officer из Астаны: карьера с 2017 года, компании и продукты, Gallup, менторство, выступления, пресса и рекомендации коллег.'),
};

// Уникальные title для кейсов
export const caseTitles = {
  mycar: L('Mycar — automotive marketplace and loan broker', 'Mycar — автомобильный маркетплейс и кредитный брокер'),
  'unico-play': L('Unico Play — launching an online cinema (OTT)', 'Unico Play — запуск онлайн-кинотеатра (OTT)'),
  inui: L('INUI Gaming — matchmaking for Counter-Strike', 'INUI Gaming — матчмейкинг в Counter-Strike'),
  most: L('MOST Ventures — researching a fintech product for business', 'MOST Ventures — исследование финтех-продукта для бизнеса'),
  btsdigital: L('Aitu — city services in a super app', 'Aitu — городские сервисы в супераппе'),
  kazdream: L('Kazdream — building an investment office', 'Kazdream — создание инвестиционного офиса'),
  antidolg: L('Antidolg.kz — launching a LegalTech service', 'Antidolg.kz — запуск LegalTech-сервиса'),
};

// Масштаб: цифры привязаны к конкретному проекту. 200 — размер продуктовой организации, а не число подчинённых.
export const scale = [
  { v: '15', u: L('product teams', 'продуктовых команд'), co: 'mycar' },
  { v: '~200', u: L('people in the product organisation at its peak', 'специалистов в продуктовой организации на пике'), co: 'mycar' },
  { v: '20+', u: L('platforms and device types', 'платформ и типов устройств'), co: 'unico-play' },
  { v: '500K+', vru: '500 тыс.+', u: L('cases processed', 'обработанных дел'), co: 'antidolg' },
];

export const decisions = [
  { co: 'mycar',
    q: L('Build one more car classifieds site, or build on what the group already owns?', 'Делать ещё один автоклассифайд или строить на том, чем группа уже владеет?'),
    c: L('A crowded digital car market. The group already had dealerships, partner banks, car loans, stock and service.', 'Плотный цифровой авторынок. У группы уже были дилерские центры, банки-партнёры, автокредиты, складские запасы и сервис.'),
    d: L('Build the product around the group’s dealer network, banks and service infrastructure instead of competing on listings.', 'Строить продукт вокруг дилерской сети, банков и сервисной инфраструктуры группы, а не соревноваться с классифайдами в объявлениях.'),
    e: L('Car loans as an example: instead of a buyer visiting banks one by one inside the dealership, we put the banks in one window and moved loan origination online.', 'Пример — автокредиты: вместо того чтобы покупатель по очереди общался с банками в салоне, мы собрали банки в одном окне и перевели оформление кредита в цифру.'),
    o: L('Financing became a step of the online purchase, and the multi-bank platform was sold outside the group as a B2B white-label product.', 'Кредит стал шагом онлайн-покупки, а мультибанковая платформа вышла за пределы группы как B2B white-label продукт.') },
  { co: 'unico-play',
    q: L('How do you launch a local streaming service on every screen at once?', 'Как запустить локальный стриминг сразу на всех экранах?'),
    c: L('Viewers were used to global OTT quality and watched on phones, in browsers and on Smart TVs from different makers, in more than one language.', 'Зрители привыкли к качеству глобальных OTT-сервисов и смотрят на телефонах, в браузере и на Smart TV разных производителей, на нескольких языках.'),
    d: L('Own the platform from day one: product, analytics, subscription and content delivery, rather than launching on a single device.', 'С первого дня строить собственную платформу: продукт, аналитику, подписку и доставку контента, а не запускаться на одном устройстве.'),
    e: L('In about 12 months: mobile apps, web and Smart TV across 20+ platforms and device ecosystems; subscription management, payments in several currencies, regional content rights, three languages.', 'Примерно за 12 месяцев: мобильные приложения, веб и Smart TV — 20+ платформ и экосистем устройств; управление подписками, платежи в нескольких валютах, региональные права на контент, три языка.'),
    o: L('A local streaming service on 20+ platforms with around 20 original titles.', 'Локальный стриминг на 20+ платформах и около 20 оригинальных тайтлов.') },
  { co: 'most',
    q: L('How do you give entrepreneurs access to financing when they have no collateral?', 'Как дать предпринимателям доступ к финансированию, если у них нет залога?'),
    c: L('IT companies, startups and small businesses often lack collateral, and lenders lack the data to say yes.', 'У IT-компаний, стартапов и малого бизнеса часто нет залога, а у кредиторов — данных, чтобы сказать «да».'),
    d: L('Compare ways to enter the market — a full neobank on a licensed microfinance organisation, partner-bank models and brokerage models — by capital needed and speed of validation.', 'Сравнить способы выхода на рынок — полноценный необанк на базе лицензированной МФО, модели с банком-партнёром и брокерские модели — по капиталоёмкости и скорости проверки.'),
    e: L('Alternative-data scoring, a regulatory roadmap, an assessment of buying an MFO and a proof-of-concept design: accept applications, semi-automated scoring, a first loan.', 'Скоринг на альтернативных данных, регуляторная дорожная карта, оценка покупки МФО и дизайн proof of concept: приём заявок, полуавтоматический скоринг, первый займ.'),
    o: L('A concept and a plan to test demand before heavy investment. No bank was launched.', 'Концепция и план проверки спроса до крупных вложений. Банк не запускался.') },
];

export const aboutIntro = L(
  `<p>Curiosity drives almost everything I do. I’m interested in how industries work, why consumer habits change, how new markets emerge and how technology lets us rethink long-established practices.</p>
<p>I enjoy getting to know an industry in depth, spotting opportunities for growth and working with a team to turn them into products. I’m especially drawn to projects that challenge familiar business models.</p>
<p>I believe in giving teams autonomy. I enjoy working with people who have a point of view of their own, and I stay close to development. These days, I spend a lot of time experimenting with AI, building my own products and mentoring other product leaders.</p>`,
  `<p>В основе почти всего, чем я занимаюсь, лежит любопытство. Мне интересно, как устроены индустрии, почему меняются потребительские привычки, откуда появляются новые рынки и как технологии позволяют пересматривать давно устоявшиеся правила.</p>
<p>Мне нравится глубоко погружаться в индустрии, находить возможности для роста и вместе с командой превращать их в работающие продукты. Особенно интересны задачи, в которых приходится переосмысливать привычные бизнес-модели.</p>
<p>Я верю в самостоятельность команд, люблю работать с людьми, у которых есть собственное мнение, и стараюсь оставаться близким к разработке. Сегодня много экспериментирую с AI, создаю собственные продукты и помогаю другим продуктовым руководителям развиваться.</p>`
);

export const mentoringIntro = L(
  'I work with product managers and early-stage founders. Usually we take one concrete problem — how to test an idea, choose priorities or understand why the team sees the product’s goal differently.',
  'Работаю с продакт-менеджерами и начинающими основателями. Обычно разбираем конкретную задачу — как проверить идею, выбрать приоритеты или разобраться, почему команда по-разному понимает цель продукта.'
);

// ----- «Подход» -----
export const approach2 = {
  intro: L(
    'First I work out what problem a person is solving and how the market works. Then, together with the team, we choose what is worth testing, how much to put into it and how we will know the decision works.',
    'Сначала разбираюсь, какую задачу решает человек и как устроен рынок. Вместе с командой выбираем, что стоит проверить, сколько в это вкладывать и по каким признакам поймём, что решение работает.'
  ),
  dirsH: L('Four directions', 'Четыре направления'),
  dirsNote: L('These are directions you can switch between, not stages in a fixed order.', 'Это направления, между которыми можно переключаться, а не этапы в жёстком порядке.'),
  dirs: [
    { id: 'discovery', h: L('Discovery', 'Discovery'), sub: L('How a person solves the task today', 'Как человек решает задачу сегодня'),
      t: L('I start by watching how people solve the problem without us: what they use, where they get stuck, what they do before and after. Research and quick experiments test the hypotheses that the decision rests on.',
           'Начинаю с того, как люди решают задачу без нас: чем пользуются, где застревают, что делают до и после. Исследования и быстрые эксперименты проверяют гипотезы, на которых держится решение.'),
      exH: L('Example: “Attach a document” — how many steps is that?', 'Пример: «Прикрепить документ» — это сколько действий?'),
      ex: L('A team will probably say one. But a person has the document in WhatsApp. Forward it? They don’t know how. Save it to the phone — where does it go, and how do they find it later in our app? People who build products use technology actively themselves, and in that circle it’s easy to agree that everything is obvious. So I watch how the person solves the task on their own — including what they do in the minute before opening the product.',
            'В команде, скорее всего, скажут, что одно. А у человека документ в WhatsApp. Переслать его он не умеет. Но как сохранить файл на телефоне, куда он попадёт и как потом найти его в нашем приложении? Люди, которые делают продукт, сами активно пользуются технологиями, и в таком кругу легко договориться, что всё понятно. Поэтому я смотрю, как человек решает задачу сам — в том числе что он делает за минуту до того, как открывает продукт.'),
      crit: L('Criterion: the hypothesis is confirmed by real behaviour, not by how convincing it sounds in the room.', 'Критерий: гипотезу подтверждает реальное поведение людей, а не то, насколько убедительно она звучит в переговорной.'),
      link: ['work/inui', L('INUI case', 'Кейс INUI')] },
    { id: 'strategy', h: L('Strategy', 'Стратегия'), sub: L('Where the company has an advantage', 'Где у компании есть преимущество'),
      t: L('Choosing the audience and the positioning, understanding the economics, setting priorities — and saying no to the alternatives. A North Star metric and a few supporting metrics show whether the strategy is working.',
           'Выбор аудитории и позиционирования, понимание экономики, приоритеты — и отказ от альтернатив. North Star и несколько опорных метрик показывают, работает ли стратегия.'),
      exH: L('Example: from listings to the deal at Mycar', 'Пример: от объявлений к сделке в Mycar'),
      ex: L('The market already had strong classifieds. Fighting them on listings meant playing on their field. The group owned what classifieds don’t: dealerships, partner banks, car loans, stock and service. So the product was built around the deal itself — choosing a car, financing it and owning it — rather than around ads.',
            'На рынке уже были сильные классифайды, и бороться с ними в объявлениях значило играть на их поле. У группы было то, чего у классифайдов нет: дилерские центры, банки-партнёры, автокредиты, складские запасы и сервис. Поэтому продукт строился вокруг самой сделки — выбрать машину, оформить кредит, владеть автомобилем, — а не вокруг объявлений.'),
      crit: L('Criterion: the strategy names what we will not do, and the metrics show whether the chosen path works.', 'Критерий: в стратегии названо, чего мы делать не будем, а метрики показывают, работает ли выбранный путь.'),
      link: ['work/mycar', L('Mycar case', 'Кейс Mycar')] },
    { id: 'investment', h: L('Investment', 'Инвестиции'), sub: L('What is worth funding and on what terms', 'Что стоит финансировать и на каких условиях'),
      t: L('Every initiative competes for money, people and time. An investment case lays out the options, the resources needed, the risks and the criteria for revisiting the decision.',
           'Каждая инициатива конкурирует за деньги, людей и время. Инвестиционное обоснование раскладывает варианты решения, нужные ресурсы, риски и критерии пересмотра.'),
      stepsH: L('How a decision is prepared', 'Как готовится решение'),
      steps: [
        [L('Idea', 'Идея'), L('What problem are we solving, for whom and why now?', 'Какую проблему решаем, для кого и почему сейчас?'), L('One page: the problem and the main hypothesis.', 'Одна страница: проблема и главная гипотеза.')],
        [L('Project and hypotheses', 'Описание проекта и гипотезы'), L('What exactly are we building, and what has to be true for it to work?', 'Что именно строим и что должно оказаться правдой, чтобы это сработало?'), L('A product description and the key hypotheses with a way to test each.', 'Описание продукта и ключевые гипотезы со способом проверить каждую.')],
        [L('Market and alternatives', 'Рынок и альтернативы'), L('How many people have this problem, and what do they use today?', 'Сколько людей с этой задачей и чем они пользуются сейчас?'), L('A bottom-up market estimate, competitors and the habitual alternatives.', 'Оценка рынка снизу вверх, конкуренты и привычные альтернативы.')],
        [L('Inputs', 'Исходные данные'), L('Which numbers does the calculation rest on, and where do they come from?', 'На каких цифрах строим расчёт и откуда они?'), L('A table of assumptions with a source for each.', 'Таблица допущений с источником для каждого.')],
        [L('Financial model', 'Финансовая модель'), L('How much do we need to invest, when does it pay back, and what happens in a bad scenario?', 'Сколько нужно вложить, когда окупится и что будет при плохом сценарии?'), L('A model with base, bad and good scenarios.', 'Модель с базовым, плохим и хорошим сценарием.')],
        [L('Risks', 'Риски'), L('What can go wrong, and how will we find out early?', 'Что может пойти не так и как мы узнаем об этом раньше?'), L('A risk register with owners and early signals.', 'Реестр рисков с владельцами и ранними сигналами.')],
        [L('Defence and decision', 'Защита и решение'), L('Fund, rework or decline — and when do we revisit?', 'Финансировать, доработать или отказаться — и когда пересмотреть?'), L('The committee’s decision, its conditions and review criteria.', 'Решение комитета, условия и критерии пересмотра.')],
      ],
      exH: L('Example: MOST', 'Пример: MOST'),
      ex: L('For a digital bank for entrepreneurs we compared a full neobank on a licensed microfinance organisation with lighter partner-bank and brokerage models. The result was a concept and a proof-of-concept plan to test demand before large investments — not a launched bank.',
            'Для цифрового банка для предпринимателей сравнивали полноценный необанк на базе лицензированной МФО с более лёгкими моделями — с банком-партнёром и брокерской. Итог — концепция и план proof of concept, чтобы проверить спрос до крупных вложений, а не запущенный банк.'),
      crit: L('Criterion: before funding, everyone knows what result we expect and when the decision will be revisited.', 'Критерий: до финансирования все понимают, какого результата ждём и когда решение будет пересмотрено.'),
      link: ['work/most', L('MOST case', 'Кейс MOST')], link2: ['approach/investment-office', L('How I design an investment office', 'Как я проектирую инвестиционный офис')] },
    { id: 'organisation', h: L('Organisation', 'Организация'), sub: L('Who decides and who owns the result', 'Кто принимает решения и отвечает за результат'),
      t: L('Areas of ownership, team composition, dependencies and authority. OKRs help teams agree on a shared goal so that each team’s plan leads to the same place.',
           'Зоны ответственности, состав команд, зависимости и полномочия. OKR помогают командам согласовать общую цель, чтобы планы каждой команды вели в одну сторону.'),
      exH: L('Example: how teams worked together at Mycar', 'Пример: как взаимодействовали команды Mycar'),
      ex: L('Mycar moved from one tech team on a monolith to 15 cross-functional Scrum teams on microservices. Each team owned its part of the product end to end, and dependencies between teams were discussed at quarterly syncs.',
            'Mycar перешёл от одной техкоманды на монолите к 15 кросс-функциональным Scrum-командам на микросервисах. Каждая команда отвечала за свою часть продукта целиком, а зависимости между командами разбирались на квартальных синхронизациях.'),
      crit: L('Criterion: for every important result there is one team that owns it and has the authority to act.', 'Критерий: у каждого важного результата есть одна команда, которая за него отвечает и имеет полномочия действовать.'),
      link: ['work/mycar', L('Mycar case', 'Кейс Mycar')] },
  ],
  deliveryH: L('Delivery', 'Delivery'),
  deliverySub: L('How a task goes from idea to release and to checking the result', 'Как задача проходит от идеи до выпуска и проверки результата'),
  pulseH: L('Management heartbeat', 'Пульс управления'),
  pulseSub: L('Switch the horizon to see which decisions are made at each level: the year, the quarter, the month and the sprint.', 'Переключите горизонт, чтобы увидеть, какие решения принимаются на каждом уровне: год, квартал, месяц и спринт.'),
  resultH: L('How we evaluate results and grow people', 'Как оцениваем результат и развиваем людей'),
  result: [
    [L('Results change the decision', 'Результат меняет решение'),
     L('After a release the product manager and analyst look at the metrics we agreed to check before launch. If the result is confirmed, we scale it. If not, we rework it, roll it back or close the direction — and write down why. Each quarter ends with a review of what worked.',
       'После релиза продакт-менеджер и аналитик смотрят метрики, которые договорились проверить ещё до запуска. Если результат подтвердился — масштабируем. Если нет — дорабатываем, откатываем или закрываем направление и записываем почему. Квартал заканчивается разбором того, что сработало.')],
    [L('Responsibility helps people grow', 'Ответственность помогает расти'),
     L('Monthly one-on-ones, real ownership early and growth through strengths. I try to see what a person does naturally well and give them a decision they have not been trusted with before.',
       'Ежемесячные one-on-one, реальная ответственность с самого начала и рост через сильные стороны. Стараюсь увидеть, что у человека получается естественно, и доверить ему решение, которое раньше за него принимал кто-то другой.')],
  ],
};

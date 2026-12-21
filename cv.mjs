// CV в PDF (RU и EN) из подтверждённых фактов сайта. Запуск: node cv.mjs  (нужен google-chrome)
// Адрес сайта для ссылок: SITE_URL=https://… node cv.mjs  (по умолчанию nurkhan-iskendir.pages.dev)
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { site } from './content/site.mjs';

const SITE = (process.env.SITE_URL || 'https://nurkhan-iskendir.pages.dev').replace(/\/$/, '');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const L = (en, ru) => ({ en, ru });
const host = u => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

const T = {
  role: L('Chief Product Officer', 'Chief Product Officer'),
  tagline: L('From an idea to a million users.', 'От идеи до миллиона пользователей.'),
  city: L('Astana, Kazakhstan', 'Астана, Казахстан'),
  summary: L(
    'Since 2017 I have built and grown digital products in automotive, fintech, esports, streaming services and super apps. Chief Product Officer at Mycar Group, Unico Play and INUI Gaming; founder of the LegalTech service Antidolg.kz; built the Investment Office of the Kazdream technology holding. I build product organisations from scratch and inside large businesses, connect product strategy with the economics of the business, and stay close to development.',
    'С 2017 года создаю и развиваю цифровые продукты в автомобильной индустрии, финтехе, киберспорте, онлайн-кинотеатрах и супераппах. Директор по продукту в Mycar Group, Unico Play и INUI Gaming, основатель LegalTech-сервиса Antidolg.kz, создал инвестиционный офис технологического холдинга Kazdream. Собираю продуктовые организации с нуля и внутри большого бизнеса, связываю продуктовую стратегию с экономикой компании и остаюсь близко к разработке.'
  ),
  areasH: L('Industries', 'Отрасли'),
  areas: L(
    ['Ecosystems and marketplaces', 'E-commerce', 'Fintech and digital lending', 'Neobanking (concept)', 'OTT streaming and entertainment', 'Gaming and esports', 'Super apps and messengers', 'GovTech', 'LegalTech', 'Investment management'],
    ['Экосистемы и маркетплейсы', 'E-commerce', 'Финтех и цифровое кредитование', 'Необанкинг (концепция)', 'OTT-стриминг и entertainment', 'Гейминг и киберспорт', 'Супераппы и мессенджеры', 'GovTech', 'LegalTech', 'Инвестиционное управление']
  ),
  skillsH: L('What I do', 'Чем занимаюсь'),
  skills: L(
    ['Product strategy and portfolio', 'Building product organisations, hiring, budget', 'Investment cases and financial models', 'Discovery and experiments', 'Delivery and management rhythm', 'Product analytics and metrics', 'AI prototyping'],
    ['Продуктовая стратегия и портфель', 'Построение продуктовой организации, найм, бюджет', 'Инвестиционные обоснования и финмодели', 'Discovery и эксперименты', 'Delivery и ритм управления', 'Продуктовая аналитика и метрики', 'Прототипирование с AI']
  ),
  expH: L('Experience', 'Опыт работы'),
  caseLink: L('Case on the site', 'Кейс на сайте'),
};

const JOBS = [
  { slug: 'kazdream', name: 'Kazdream Group', site: 'https://kazdream.kz/', loc: L('Astana, Kazakhstan', 'Астана, Казахстан'),
    about: L('Technology holding: 52 technology products in telecom analytics, cybersecurity, B2B SaaS, GovTech and logistics.', 'Технологический холдинг: 52 продукта — телеком-аналитика, кибербезопасность, B2B SaaS, GovTech, логистика.'),
    roles: [[L('Head of Investment Office', 'Руководитель инвестиционного офиса'), L('Mar 2026 – Aug 2026', 'мар 2026 – авг 2026')]],
    bullets: L([
      'Built the holding’s Investment Office from scratch: one methodology for assessing projects, document standards, the investment committee process and deal support.',
      'Designed the office as an AI product: product teams received tasks on which data, calculations and documents to prepare; the office collected information across 52 products, checked it against common rules and proposed decisions. The founder took the decision on each project.',
      'Methodology and templates: investment memorandum, financial model, market analysis, valuation and risk register to one standard.',
      'Investment committee: an annual rhythm of defences and reviews, clear criteria and decision formats.',
      'Automation that made preparing decisions more consistent; deal support — financing options, partner structure, protective terms. Handed over a documented system with instructions.',
    ], [
      'С нуля построил инвестиционный офис холдинга: единая методология оценки проектов, стандарты документов, процесс инвестиционного комитета и поддержка сделок.',
      'Спроектировал офис как AI-продукт: команды получали задания, какие данные и расчёты подготовить; офис собирал информацию по 52 продуктам, проверял её по единым правилам и предлагал решения, а решение принимал основатель.',
      'Методология и шаблоны: инвестиционный меморандум, финансовая модель, анализ рынка, оценка и реестр рисков по единому стандарту.',
      'Инвестиционный комитет: годовой ритм защит и пересмотров, понятные критерии и форматы решений.',
      'Автоматизация, которая сделала подготовку решений последовательнее; поддержка сделок — варианты финансирования, структура партнёрств, условия защиты интересов. Передал группе задокументированную систему с инструкциями.',
    ]) },
  { slug: 'unico-play', name: 'Unico Play', site: 'https://fmedia.kz/', siteLabel: 'fmedia.kz', loc: L('Kazakhstan', 'Казахстан'),
    about: L('A Kazakh-language online cinema (OTT) on mobile, web and Smart TV.', 'Казахоязычный онлайн-кинотеатр (OTT) на мобильных устройствах, в вебе и на Smart TV.'),
    roles: [[L('Chief Product Officer', 'Директор по продукту (CPO)'), L('Jun 2024 – Jan 2026', 'июн 2024 – янв 2026')], [L('Growth & Product Advisor · part-time', 'Советник по росту и продукту · частичная занятость'), L('Jan 2026 – Jun 2026', 'янв 2026 – июн 2026')]],
    bullets: L([
      'Joined as one of the first members of the local team; built product management, engineering, analytics, design and platform operations from scratch.',
      'Launched a full-scale OTT platform in about 12 months: mobile apps, web and Smart TV — 20+ platforms and device ecosystems.',
      'Subscription management, monetisation, analytics, content delivery and payments in several countries and currencies; three languages and regional content rights.',
      'A slate of around 20 original titles, including the national premiere of the eco-thriller “Black Caviar”.',
      'As a part-time advisor (Jan–Jun 2026): post-merger product strategy, product and technology migration, team integration and the roadmap of the combined business. I did not lead the transaction.',
    ], [
      'Пришёл одним из первых в локальную команду; с нуля собрал продакт-менеджмент, разработку, аналитику, дизайн и платформенные операции.',
      'Примерно за 12 месяцев запустили полноценную OTT-платформу: мобильные приложения, веб и Smart TV — 20+ платформ и экосистем устройств.',
      'Подписки и монетизация, аналитика, доставка контента, платежи в нескольких валютах; три языка и региональные права на контент.',
      'Линейка около 20 оригинальных тайтлов, включая национальную премьеру экотриллера «Чёрная икра».',
      'Как советник (янв–июн 2026): продуктовая стратегия после слияния, миграция продукта и технологий, интеграция команд и роадмап объединённого бизнеса. Сделку я не вёл.',
    ]) },
  { slug: 'most', name: 'MOST Ventures', loc: L('Almaty, Kazakhstan', 'Алматы, Казахстан'),
    about: L('A digital bank concept for startups, entrepreneurs and the creative economy.', 'Концепция цифрового банка для стартапов, предпринимателей и креативной экономики.'),
    roles: [[L('Fractional CPO', 'Fractional CPO'), L('Mar 2024 – Sep 2024', 'мар 2024 – сен 2024')]],
    bullets: L([
      'Joined the founding team: value proposition, segmentation and go-to-market based on global fintech benchmarks and B2B market sizing.',
      'Compared market-entry paths — a neobank on a licensed microfinance organisation, partner-bank and brokerage models; regulatory roadmap and MFO acquisition research with due diligence.',
      'Product architecture: digital banking journeys, core banking, underwriting, alternative-data scoring, open API for partner platforms.',
      'Proof-of-concept design to test demand before heavy investment. Concept-stage work; no bank was launched.',
    ], [
      'Вошёл в команду основателей: ценностное предложение, сегментация и выход на рынок на основе бенчмаркинга финтеха и оценки B2B-рынка.',
      'Сравнили способы выхода на рынок — необанк на базе лицензированной МФО, модели с банком-партнёром и брокерские модели; регуляторная дорожная карта, исследование покупки МФО и due diligence.',
      'Продуктовая архитектура: банковские сценарии, core banking, андеррайтинг, скоринг на альтернативных данных, открытый API.',
      'Дизайн proof of concept для проверки спроса до крупных вложений; банк не запускался.',
    ]) },
  { slug: 'mycar', name: 'Mycar Group', site: 'https://mycar.kz/', loc: L('Almaty, Kazakhstan', 'Алматы, Казахстан'),
    about: L('The digital business of Astana Motors: an ecosystem for buying, financing and owning a car — 4M+ ecosystem users.', 'Цифровой бизнес Astana Motors: экосистема покупки, финансирования и владения автомобилем — 4M+ пользователей экосистемы.'),
    roles: [[L('Chief Product Officer', 'Директор по продукту (CPO)'), L('Jun 2022 – Jun 2024', 'июн 2022 – июн 2024')]],
    bullets: L([
      'Owned product strategy and the development of the group’s digital business; moved the original classifieds concept to an ecosystem built on the group’s dealerships, partner banks, car loans, stock and service.',
      'Multi-bank car-loan platform: replaced bank-by-bank processes in dealerships with digital loan origination; later sold outside the group as a B2B white-label product.',
      'Marketplaces for new and used cars with “Proven car” checks, online payments and e-signature in the super app, Mycar PRO dealer software (trade-in, CRM, service, analytics), cashback and loyalty; 50+ dealer integrations.',
      'Moved development from one tech team on a monolith to 15 cross-functional Agile teams on microservices — about 200 people at the peak; responsible for the budget and hiring of the whole product organisation.',
    ], [
      'Отвечал за продуктовую стратегию и развитие цифрового бизнеса группы; перевёл исходную концепцию классифайда в экосистему на базе дилерских центров, банков-партнёров, автокредитов, складских запасов и сервиса группы.',
      'Мультибанковая платформа автокредитов: вместо обращения в банки по очереди в салоне — цифровое оформление кредита; затем платформа вышла за пределы группы как B2B white-label продукт.',
      'Маркетплейсы новых и подержанных авто с проверкой «Proven car», онлайн-оплата и электронная подпись, ПО для дилеров Mycar PRO, кэшбэк и лояльность; 50+ интеграций с дилерами.',
      'Разработка перешла от одной техкоманды на монолите к 15 кросс-функциональным Agile-командам на микросервисах — около 200 специалистов на пике; отвечал за бюджет и найм всей продуктовой организации.',
    ]) },
  { slug: 'inui', name: 'INUI Gaming', site: 'https://www.inui.com/', loc: L('Dubai, UAE', 'Дубай, ОАЭ'),
    about: L('An international competitive platform for Counter-Strike: matchmaking and anti-cheat.', 'Международная соревновательная платформа для Counter-Strike: матчмейкинг и защита от нечестной игры.'),
    roles: [[L('Chief Product Officer', 'Директор по продукту (CPO)'), L('Mar 2021 – Jun 2022', 'мар 2021 – июн 2022')], [L('Growth & Strategic Advisor · part-time', 'Советник по росту и стратегии · частичная занятость'), L('Apr 2025 – Mar 2026', 'апр 2025 – мар 2026')]],
    bullets: L([
      'As CPO: built the product and engineering organisation of the platform from scratch; introduced continuous discovery and fast experiments.',
      'Took part in nearly every funding round — angel, pre-seed and seed, including the publicly announced $6M seed round.',
      'As a part-time advisor (Apr 2025 – Mar 2026): growth and strategy. The move to CS2 and later platform metrics are the company’s achievements built on that foundation.',
    ], [
      'Как CPO: с нуля собрал продуктовую и инженерную организацию платформы; внедрил непрерывный discovery и быстрые эксперименты.',
      'Участвовал почти в каждом раунде — ангельском, pre-seed и seed, включая публично объявленный seed-раунд на $6M.',
      'Как советник на частичной занятости (апр 2025 – мар 2026): рост и стратегия. Переход на CS2 и поздние метрики платформы — достижения компании на этом фундаменте.',
    ]) },
  { slug: 'btsdigital', name: 'BTS Digital', site: 'https://aitu.io/', siteLabel: 'aitu.io', loc: L('Astana, Kazakhstan', 'Астана, Казахстан'),
    about: L('Aitu — Kazakhstan’s national messenger and super app, 6M+ users.', 'Aitu — национальный мессенджер и суперприложение Казахстана, 6M+ пользователей.'),
    roles: [[L('Product Lead, Active Citizen Tribe', 'Руководитель продуктового направления «Активный гражданин»'), L('Aug 2019 – Mar 2021', 'авг 2019 – мар 2021')]],
    bullets: L([
      'Led the Active Citizen product tribe: seven civic and government platforms and mini-apps inside Aitu.',
      'Civic participation tools, participatory budgeting, city digital services used daily by residents, and fintech and social mini-apps.',
    ], [
      'Руководил продуктовым трайбом «Активный гражданин»: семь гражданских и государственных платформ и мини-приложений внутри Aitu.',
      'Инструменты гражданского участия, партисипаторный бюджет, городские цифровые сервисы, которыми ежедневно пользуются жители, а также финтех- и социальные мини-приложения.',
    ]) },
  { slug: 'antidolg', name: 'Antidolg.kz', loc: L('Astana, Kazakhstan', 'Астана, Казахстан'),
    about: L('A LegalTech service that helped people in debt stand up to unfair practices of microfinance organisations.', 'LegalTech-сервис юридической помощи людям, попавшим в долговую яму к микрофинансовым организациям.'),
    roles: [[L('Founder & CEO', 'Основатель и CEO'), L('Sep 2017 – Sep 2019', 'сен 2017 – сен 2019')]],
    bullets: L([
      'A fully automated legaltech platform integrated with 30+ courts and 50+ companies and partners: 300,000+ users, 500,000+ cases processed.',
      'One-off payment for legal services; cumulative paid services over $1M during the service’s lifetime. 75M tenge raised for online mediation after the Astana Hub acceleration.',
      '“Discovery of the Year” at Digital Bridge 2019 (Astana Hub), national media coverage. Exited the business in 2019.',
    ], [
      'Полностью автоматизированная legaltech-платформа с интеграцией 30+ судов и 50+ компаний и клиентов: 300 000+ пользователей, 500 000+ обработанных дел.',
      'Разовая оплата юридических услуг; совокупный объём оплаченных услуг за время работы — более $1 млн. 75 млн тенге инвестиций на онлайн-медиацию после акселерации в Astana Hub.',
      '«Открытие года» на Digital Bridge 2019 (Astana Hub), публикации в национальных СМИ. В 2019 году вышел из бизнеса.',
    ]) },
];

const LAB = { h: L('Projects of my own', 'Собственные проекты'), items: [
  ['5x5.kz', '5x5', L('a Counter-Strike platform for our league: Steam sign-in, ratings and team balancing.', 'платформа Counter-Strike для нашей лиги: вход через Steam, рейтинг и баланс команд.')],
  ['akyn.kz', 'akyn', L('a digital archive of my father, poet Konysbai Abil: 3,400 files, a register of 219 works.', 'цифровой архив моего отца, поэта Конысбая Абила: 3 400 файлов, свод из 219 произведений.')],
  ['VOKO', 'voko', L('a prototype of voice and text ordering for cafés and restaurants.', 'прототип заказа голосом и текстом для кофеен и ресторанов.')],
] };

const SIDE = {
  eduH: L('Education', 'Образование'),
  edu: L('UNIST, South Korea — B.Sc. in Business Administration (Finance and Management), 2013–2017', 'UNIST, Южная Корея — бакалавр бизнес-администрирования (финансы и менеджмент), 2013–2017'),
  langH: L('Languages', 'Языки'),
  lang: L('Kazakh, Russian — native · English — fluent · Turkish · Korean', 'Казахский, русский — родные · английский — свободный · турецкий · корейский'),
  mentH: L('Mentoring and communities', 'Менторство и сообщества'),
  ment: L(['Jury member, ABC Incubation (Nazarbayev University), 2020–2023', 'Mentor, Founder Institute, 2020–2022', 'Global Shapers Community, 2016–2017', 'Mentor, GEN4, 2013–2015'], ['Член жюри ABC Incubation (Nazarbayev University), 2020–2023', 'Ментор Founder Institute, 2020–2022', 'Global Shapers Community, 2016–2017', 'Ментор GEN4, 2013–2015']),
  talkH: L('Talks and interviews', 'Выступления и интервью'),
  talk: L(['Panel “In digital assets” on gaming in 2026, TechTalk, Rutube office, Moscow, February 2026', 'Outpeer podcast #6 “Hustlers’ ambition: the product approach”', 'Interview about Antidolg.kz, The Village Kazakhstan, 2019'], ['Панель TechTalk «В цифровых активах» о гейминге в 2026 году, офис Rutube, Москва, февраль 2026', 'Подкаст Outpeer #6 «Hustlers’ ambition: продуктовый подход»', 'Интервью об Antidolg.kz, The Village Казахстан, 2019']),
};

function html(l) {
  const t = v => v[l];
  const a = (u, label) => `<a href="${esc(u)}">${esc(label)}</a>`;
  const caseUrl = s => `${SITE}${l === 'en' ? '/en' : ''}/work/${s}/`;
  const labUrl = s => `${SITE}${l === 'en' ? '/en' : ''}/lab/${s}/`;
  const home = `${SITE}${l === 'en' ? '/en/' : '/'}`;
  const job = j => `<section class="job">
<div class="jh"><h3>${j.site ? a(j.site, j.name) : esc(j.name)}</h3><span>${esc(t(j.loc))}</span></div>
<p class="about">${esc(t(j.about))}</p>
${j.roles.map(([r, p]) => `<p class="role"><b>${esc(t(r))}</b><span>${esc(t(p))}</span></p>`).join('')}
<ul>${t(j.bullets).map(b => `<li>${esc(b)}</li>`).join('')}</ul>
<p class="links">${j.site ? a(j.site, j.siteLabel || host(j.site)) + ' · ' : ''}${a(caseUrl(j.slug), t(T.caseLink) + ' →')}</p>
</section>`;
  return `<!DOCTYPE html><html lang="${l}"><head><meta charset="utf-8"><title>${l === 'ru' ? 'Нурхан Искендир — CV' : 'Nurkhan Iskendir — CV'}</title>
<style>
@page{size:A4;margin:10mm 13mm 9mm}
*{box-sizing:border-box}
body{font:8.5pt/1.34 "Geist","Inter","Helvetica Neue",Arial,sans-serif;color:#111214;margin:0}
a{color:#315cff;text-decoration:none}
header{display:grid;grid-template-columns:1fr auto;gap:16pt;align-items:end;border-bottom:1.4pt solid #111214;padding-bottom:8pt;margin-bottom:8pt}
h1{font-size:25pt;letter-spacing:-.03em;margin:0;line-height:1}h1 i{font-style:normal;color:#315cff}
.title{font-size:12pt;font-weight:600;margin:6pt 0 2pt}
.tag{font-size:10pt;color:#5f636b;margin:0}
.ct{text-align:right;font-size:8.8pt;line-height:1.65;color:#333}.ct a{color:#111214}.ct .site{color:#315cff;font-weight:600}
.summary{font-size:9.8pt;margin:0 0 6pt}
.chips{display:flex;flex-wrap:wrap;gap:4pt;margin:0;padding:0;list-style:none}
.chips li{border:.6pt solid #d6d9df;border-radius:10pt;padding:1pt 6pt;font-size:8pt;color:#333}
h2{font-size:8.2pt;text-transform:uppercase;letter-spacing:.09em;color:#315cff;margin:7pt 0 3pt;break-after:avoid}
.job{padding:4.5pt 0 4pt;border-top:.6pt solid #e5e7eb}.job:first-of-type{border-top:0;padding-top:2pt}
.jh,.about,.role{break-after:avoid}.jh{display:flex;justify-content:space-between;align-items:baseline}.jh h3{font-size:11.2pt;margin:0}.jh h3 a{color:#111214}.jh span{color:#5f636b;font-size:8.5pt}
.about{margin:1pt 0 3pt;color:#5f636b;font-size:8.8pt}
.role{display:flex;justify-content:space-between;gap:12pt;margin:1.5pt 0}.role span{color:#5f636b;white-space:nowrap;font-variant-numeric:tabular-nums}
ul{margin:2pt 0 0;padding-left:11pt}li{margin:.5pt 0;break-inside:avoid}
.links{margin:4pt 0 0;font-size:8.4pt}
.three{display:grid;grid-template-columns:1fr 1fr 1.15fr;gap:0 16pt;break-inside:avoid}.kv{margin:3pt 0;font-size:8.6pt}.kv b{color:#315cff;font-weight:600}
.lab li b a{color:#111214}
.small{font-size:8.8pt;margin:0}
footer{margin-top:9pt;padding-top:7pt;border-top:.6pt solid #e5e7eb;font-size:8.4pt;color:#5f636b;display:flex;justify-content:space-between}
</style></head><body>
<header><div><h1>${l === 'ru' ? 'Нурхан Искендир' : 'Nurkhan Iskendir'}<i>.</i></h1><p class="title">${esc(t(T.role))}</p><p class="tag">${esc(t(T.tagline))}</p></div>
<div class="ct">${esc(t(T.city))}<br>${a('mailto:' + site.email, site.email)}<br>Telegram ${a(site.telegram, site.telegramHandle)}<br>${a(site.linkedin, 'linkedin.com/in/nurkhan-iskendir')}<br><a class="site" href="${home}">${host(SITE)}</a><br>${a(l === 'ru' ? site.booking : site.bookingEn, l === 'ru' ? 'Записаться на звонок' : 'Book a call')}</div></header>
<p class="summary">${esc(t(T.summary))}</p>
<p class="kv"><b>${esc(t(T.areasH))}:</b> ${t(T.areas).map(esc).join(' · ')}</p><p class="kv"><b>${esc(t(T.skillsH))}:</b> ${t(T.skills).map(esc).join(' · ')}</p>
<h2>${esc(t(T.expH))}</h2>
${JOBS.map(job).join('')}
<h2>${esc(t(LAB.h))}</h2>
<ul class="lab">${LAB.items.map(([n, s, d]) => `<li><b>${a(labUrl(s), n)}</b> — ${esc(t(d))}</li>`).join('')}</ul>
<div class="three">
<section><h2>${esc(t(SIDE.eduH))}</h2><p class="small">${esc(t(SIDE.edu))}</p><h2>${esc(t(SIDE.langH))}</h2><p class="small">${esc(t(SIDE.lang))}</p></section>
<section><h2>${esc(t(SIDE.mentH))}</h2><ul class="small">${t(SIDE.ment).map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>
<section><h2>${esc(t(SIDE.talkH))}</h2><ul class="small">${t(SIDE.talk).map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>
</div>
<footer><span>${l === 'ru' ? 'Кейсы, рекомендации коллег и подробности —' : 'Case studies, recommendations and more —'} <a href="${home}">${host(SITE)}</a></span><span>${l === 'ru' ? 'Декабрь 2026' : 'December 2026'}</span></footer>
</body></html>`;
}

mkdirSync('public/cv', { recursive: true }); mkdirSync('.cv-tmp', { recursive: true });
for (const l of ['ru', 'en']) {
  const src = resolve(`.cv-tmp/cv-${l}.html`); writeFileSync(src, html(l));
  const out = resolve(`public/cv/Nurkhan-Iskendir-CV-${l.toUpperCase()}.pdf`);
  execFileSync('google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, '--virtual-time-budget=3000', 'file://' + src], { stdio: 'ignore' });
  console.log(out);
}
rmSync('.cv-tmp', { recursive: true, force: true });

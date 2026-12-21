// Interface strings. Add a language by copying the `en` block. Missing keys fall back to English.
export const UI = {
  en: {
    nav: { about: 'About', approach: 'Approach', lab: 'Lab', contact: 'Contact' },
    home: 'Home', skip: 'Skip to content', menu: 'Menu', footerNav: 'Footer',
    seeWork: 'See my work', contact: 'Get in touch', book: 'Book a call', cv: 'Download CV', cvShort: 'CV',
    scale: 'Scale', decisions: 'Decisions behind the numbers', decisionsLead: 'Three cases, told the way they happened: what we saw, what we chose and what it cost.',
    companies: 'Companies and products', readCase: 'Read the case', allCompanies: 'All companies',
    recs: 'Recommendations', recsLead: 'What people I worked with wrote on LinkedIn.', allRecs: 'Show all recommendations',
    readMore: 'Read more', readLess: 'Collapse', original: 'Original', translation: 'Translation', translatedFrom: 'Translated from the original',
    context: 'Context', research: 'What we learned', decision: 'Decision', result: 'Result', lesson: 'What I would do differently',
    role: 'Role', period: 'Period', site: 'Website', next: 'Next case', back: 'Back',
    experience: 'Experience', education: 'Education', languages: 'Languages', strengths: 'Strengths', talks: 'Talks and press', mentoring: 'Mentoring and community',
    strengthsNote: 'Top five themes from the assessment.',
    approachLead: 'How I work, step by step.',
    lab: 'Lab', labLead: 'Side projects and experiments.', open: 'Open',
    contactTitle: 'Let’s talk', contactLead: 'The fastest way to reach me is below.', where: 'Based in', email: 'Email',
    bookLead: 'Pick a free slot in my calendar. No back-and-forth.',
    notFound: 'Page not found', notFoundLead: 'The link may be outdated. Start from the home page.',
    external: 'opens in a new tab', top: 'Back to top', flowCaption: 'How a product team works',
    breadcrumbs: 'Breadcrumbs', lastUpdated: 'Updated'
  },
  ru: {
    nav: { about: 'Обо мне', approach: 'Подход', lab: 'Лаборатория', contact: 'Контакты' },
    home: 'Главная', skip: 'К содержанию', menu: 'Меню', footerNav: 'Меню в подвале',
    seeWork: 'Посмотреть проекты', contact: 'Связаться', book: 'Записаться на звонок', cv: 'Скачать CV', cvShort: 'CV',
    scale: 'Масштаб', decisions: 'Решения за цифрами', decisionsLead: 'Три кейса так, как они происходили: что увидели, что выбрали и чего это стоило.',
    companies: 'Компании и продукты', readCase: 'Читать кейс', allCompanies: 'Все компании',
    recs: 'Рекомендации', recsLead: 'Что написали люди, с которыми я работал, в LinkedIn.', allRecs: 'Показать все рекомендации',
    readMore: 'Читать полностью', readLess: 'Свернуть', original: 'Оригинал', translation: 'Перевод', translatedFrom: 'Перевод с оригинала',
    context: 'Контекст', research: 'Что узнали', decision: 'Решение', result: 'Результат', lesson: 'Что сделал бы иначе',
    role: 'Роль', period: 'Период', site: 'Сайт', next: 'Следующий кейс', back: 'Назад',
    experience: 'Опыт', education: 'Образование', languages: 'Языки', strengths: 'Сильные стороны', talks: 'Выступления и пресса', mentoring: 'Менторство и сообщества',
    strengthsNote: 'Пять ведущих талантов по результатам теста.',
    approachLead: 'Как я работаю, по шагам.',
    lab: 'Лаборатория', labLead: 'Сайд-проекты и эксперименты.', open: 'Открыть',
    contactTitle: 'Давайте поговорим', contactLead: 'Быстрее всего со мной связаться так.', where: 'Где', email: 'Почта',
    bookLead: 'Выберите свободное время в календаре, без переписки.',
    notFound: 'Страница не найдена', notFoundLead: 'Возможно, ссылка устарела. Начните с главной.',
    external: 'откроется в новой вкладке', top: 'Наверх', flowCaption: 'Как работает продуктовая команда',
    breadcrumbs: 'Навигация', lastUpdated: 'Обновлено'
  }
};

export const LANG_LABEL = { en: 'EN', ru: 'RU', kk: 'KZ', uk: 'UA', de: 'DE', fr: 'FR', es: 'ES', tr: 'TR', ko: 'KO' };
export const LOCALE = { en: 'en_US', ru: 'ru_RU', kk: 'kk_KZ', uk: 'uk_UA', de: 'de_DE', fr: 'fr_FR', es: 'es_ES', tr: 'tr_TR', ko: 'ko_KR' };

export function ui(lang) {
  const base = UI.en, own = UI[lang] || {};
  return { ...base, ...own, nav: { ...base.nav, ...(own.nav || {}) } };
}

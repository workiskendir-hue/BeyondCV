// Global site configuration. Edit here: domain, contacts, locales.
export const site = {
  // TODO before launch: replace with the real domain (see OPEN-QUESTIONS.md)
  // Базовый адрес задаётся при сборке: SITE_URL=https://ваш-домен node build.mjs. Без него ссылки относительные.
  url: (process.env.SITE_URL || '').replace(/\/$/, ''),
  name: 'Nurkhan Iskendir',
  email: 'work.iskendir@gmail.com',
  telegram: 'https://t.me/nonekhan',
  telegramHandle: '@nonekhan',
  linkedin: 'https://www.linkedin.com/in/nurkhan-iskendir/',
  github: 'https://github.com/workiskendir-hue',
  instagram: 'https://www.instagram.com/khvnfused',
  indexNowKey: 'cd5f99d6115352f57bbdca36aa7327d3', // IndexNow: новый ключ — любая hex-строка, тот же ключ в public/<ключ>.txt
  booking: 'https://cal.com/nurkhan-iskendir-baryek/intro', // Cal.com «Знакомство», интерфейс на русском, будни 14–18 по Астане
  bookingEn: 'https://cal.com/nurkhan-iskendir-baryek/intro-en', // Cal.com «Intro call», interface in English
  template: 'https://github.com/workiskendir-hue/BeyondCV', // кнопка «Хочу такой же сайт» в подвале
  cv: { en: 'cv/Nurkhan-Iskendir-CV-EN.pdf', ru: 'cv/Nurkhan-Iskendir-CV-RU.pdf' }, // собирается из текстов сайта: node cv.mjs
  location: { en: 'Astana, Kazakhstan', ru: 'Астана, Казахстан' },
};

// Locales. English is primary and lives at the site root.
// Kazakh is prepared: add `kk` strings to content files and set enabled: true.
export const locales = [
  { code: 'ru', label: 'RU', name: 'Русский', dir: '', enabled: true },
  { code: 'en', label: 'EN', name: 'English', dir: 'en', enabled: true },
  { code: 'kk', label: 'KZ', name: 'Қазақша', dir: 'kk', enabled: false },
];

export const ui = {
  nav: { work: { en: 'Career', ru: 'Карьера' }, approach: { en: 'Approach', ru: 'Подход' }, about: { en: 'About', ru: 'Обо мне' }, lab: { en: 'Lab', ru: 'Лаборатория' }, contact: { en: 'Contact', ru: 'Контакты' } },
  explore: { en: 'Explore the case', ru: 'Открыть кейс' },
  visit: { en: 'Company website', ru: 'Сайт компании' },
  external: { en: 'opens external site', ru: 'внешний сайт' },
  cv: { en: 'Download CV (PDF)', ru: 'Скачать CV (PDF)' },
  cvShort: { en: 'Download CV', ru: 'Скачать CV' },
  prev: { en: 'Previous case', ru: 'Предыдущий кейс' },
  next: { en: 'Next case', ru: 'Следующий кейс' },
  allWork: { en: 'Career', ru: 'Карьера' },
  role: { en: 'Role', ru: 'Роль' },
  period: { en: 'Period', ru: 'Период' },
  sector: { en: 'Sector', ru: 'Отрасль' },
  status: { en: 'Status', ru: 'Статус' },
  skip: { en: 'Skip to content', ru: 'К содержанию' },
  footer: { en: 'Built as a static site. Content is maintained in plain data files.', ru: 'Статический сайт. Контент хранится в простых файлах данных.' },
};

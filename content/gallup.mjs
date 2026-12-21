// Gallup CliftonStrengths 34 — assessment taken 19 Nov 2021. Descriptions are my own words.
const L = (en, ru) => ({ en, ru });
export const gallup = {
  date: L('CliftonStrengths 34 · November 2021', 'CliftonStrengths 34 · ноябрь 2021'),
  lead: L('I lead with Executing themes: I make things happen — and I do it through close, trusted relationships with the people I work with.',
          'Мои ведущие темы — из домена «Исполнение»: я довожу дела до результата — и делаю это через близкие, доверительные отношения с людьми, с которыми работаю.'),
  reportUrl: null,
  top: [
    { name: 'Relator', domain: L('Relationship building', 'Построение отношений'), text: L('I build deep, long-term trust with a few people at a time. Colleagues follow me from company to company.', 'Строю глубокое долгосрочное доверие. Коллеги переходят за мной из компании в компанию.') },
    { name: 'Focus', domain: L('Executing', 'Исполнение'), text: L('I set a direction and cut everything that does not move us toward it.', 'Задаю направление и убираю всё, что не приближает к цели.') },
    { name: 'Individualization', domain: L('Relationship building', 'Построение отношений'), text: L('I see what makes each person different and shape roles around their strengths.', 'Вижу, чем каждый человек отличается, и строю роли вокруг его сильных сторон.') },
    { name: 'Self-Assurance', domain: L('Influencing', 'Влияние'), text: L('I make decisions under uncertainty and take ownership of them.', 'Принимаю решения в условиях неопределённости и беру за них ответственность.') },
    { name: 'Achiever', domain: L('Executing', 'Исполнение'), text: L('I need to ship something every day; momentum is how I measure a good week.', 'Мне нужно что-то выпускать каждый день; хорошую неделю я измеряю движением.') },
    { name: 'Responsibility', domain: L('Executing', 'Исполнение') },
    { name: 'Discipline', domain: L('Executing', 'Исполнение') },
    { name: 'Maximizer', domain: L('Influencing', 'Влияние') },
    { name: 'Empathy', domain: L('Relationship building', 'Построение отношений') },
    { name: 'Analytical', domain: L('Strategic thinking', 'Стратегическое мышление') },
  ],
};

// Full 34 order from the report, and Gallup's four domains with their standard colours.
export const gallupAll = ['Relator','Focus','Individualization','Self-Assurance','Achiever','Responsibility','Discipline','Maximizer','Empathy','Analytical','Command','Arranger','Connectedness','Strategic','Competition','Activator','Ideation','Significance','Belief','Futuristic','Input','Deliberative','Restorative','Intellection','Learner','Communication','Developer','Positivity','Harmony','Adaptability','Woo','Context','Consistency','Includer'];
export const gallupDomains = [
  { key: 'ex', color: '#7B2481', name: L('Executing', 'Исполнение'), themes: ['Achiever','Arranger','Belief','Consistency','Deliberative','Discipline','Focus','Responsibility','Restorative'] },
  { key: 'in', color: '#E97200', name: L('Influencing', 'Влияние'), themes: ['Activator','Command','Communication','Competition','Maximizer','Self-Assurance','Significance','Woo'] },
  { key: 'rb', color: '#0070CD', name: L('Relationship Building', 'Построение отношений'), themes: ['Adaptability','Connectedness','Developer','Empathy','Harmony','Includer','Individualization','Positivity','Relator'] },
  { key: 'st', color: '#00945D', name: L('Strategic Thinking', 'Стратегическое мышление'), themes: ['Analytical','Context','Futuristic','Ideation','Input','Intellection','Learner','Strategic'] },
];

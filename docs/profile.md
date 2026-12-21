# One file / Один файл

Use profile.json at the root. Read example.json for a complete fictional example. Never paste a real CV in example.json. The generator reads only the selected fields below. All text is plain text.

| Key | Format |
|---|---|
| theme | blue, paper or ink |
| flow | true enables a fixed, illustrative credit application animation. Keep false for other industries. |
| url | Empty for a private preview, or the exact HTTPS site root including any path prefix |
| languages | en and/or ru. First key goes at the root. The other goes under its language code. |
| name, role, headline, summary | Required strings per language |
| links | Label to HTTPS or mailto address, e.g. a public meeting booking URL |
| metrics | Rows of value, scope |
| experience | Rows of dates, company, role, contribution |
| cases | Objects with id, company, title, context, decision, result. Optional research and lesson. Use stable lowercase ASCII letters, numbers and hyphens for ids. |
| about | Paragraph |
| approach, lab, quotes | Rows of title and explanation, or quote and approved attribution |

Minimal complete profile shape (replace all strings before use):

~~~json
{"theme":"blue","flow":false,"url":"","languages":{"ru":{"name":"Имя","role":"Роль","headline":"Заголовок","summary":"Кратко о работе","links":{},"cases":[]}}}
~~~

Поля внутри ru и en одинаковые. Первая локаль становится основной. Перевод создаёт автор или агент. Для проектов на двух языках сохраняйте один id. Удалите ненужные разделы. Ссылку на запись добавляйте в links, используя публичный адрес встречи, а не адрес личного кабинета.

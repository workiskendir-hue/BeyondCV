import {readFileSync,writeFileSync,mkdirSync,rmSync,existsSync,copyFileSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=dirname(fileURLToPath(import.meta.url))
const demo=!existsSync('profile.json')
const read=name=>JSON.parse(readFileSync(name,'utf8'))
const p=read(demo?root+'/example.json':'profile.json')
const locales=Object.keys(p.languages||{})
const base=(p.url||'').replace(/\/$/,'')
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const str=v=>typeof v==='string'&&v.trim()
const web=v=>str(v)&&/^https:\/\//.test(v)&&!/[\s?#]/.test(v)&&!new URL(v).username&&new URL(v).origin+new URL(v).pathname.replace(/\/$/,'')===v
check(!base||web(base),'Use an HTTPS site URL without query or fragment')
check(locales.length&&locales.every(l=>['en','ru'].includes(l)),'Expected en and/or ru')
check(['blue','paper','ink'].includes(p.theme||'blue'),'Unknown theme')
for(const [l,d] of Object.entries(p.languages)){
 for(const k of ['name','role','headline','summary'])check(str(d[k]),l+': missing '+k)
 for(const [k,n] of Object.entries({metrics:2,experience:4,approach:2,lab:2,quotes:2})){
  check(Array.isArray(d[k]??[])&&(d[k]??[]).every(row=>Array.isArray(row)&&row.length===n&&row.every(str)),k+': expected rows of '+n+' strings')
 }
 for(const [label,v] of Object.entries(d.links||{})){
  check(str(label)&&str(v)&&(/^mailto:[^\s?@]+@[^\s?@]+$/.test(v)||(/^https:\/\//.test(v)&&!new URL(v).username&&!new URL(v).password)),'Invalid contact link')
 }
 const ids=new Set()
 for(const c of d.cases||[]){
  check(str(c.id)&&/^[a-z0-9-]+$/.test(c.id)&&!ids.has(c.id),'Use unique lowercase case ids')
  ids.add(c.id)
  for(const k of ['company','title','context','decision','result'])check(str(c[k]),'Missing case '+k)
 }
 if(!demo)check(!/Cedar Demo|Fieldnote Demo|Alex Rowan|Алекс Роуэн/i.test(JSON.stringify(d)),'Remove example data before building a personal profile')
}
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const out=resolve('dist')
check(!existsSync(out)||existsSync(out+'/.beyond-cv'),'Move existing unmanaged dist first')
rmSync(out,{recursive:true,force:true})
function put(path,data){const f=out+'/'+path;mkdirSync(dirname(f),{recursive:true});writeFileSync(f,data)}
put('.beyond-cv','')
for(const a of ['style.css','flow.css','flow.js','ui.js'])copyFileSync(root+'/assets/'+a,out+'/'+a)
const path=(l,id='')=>(l===locales[0]?'':l+'/')+(id?'work/'+id+'/':'')
let pages=[]
for(const [l,d] of Object.entries(p.languages)){
 const t=(en,ru)=>l==='ru'?ru:en
 const cases=d.cases||[]
 const labels={cases:t('Decisions','Решения'),experience:t('Experience','Опыт'),about:t('About','Обо мне'),approach:t('Approach','Подход'),lab:t('Lab','Лаборатория'),quotes:t('References','Рекомендации'),links:t('Contact','Контакты')}
 const links=Object.entries(d.links||{}).map(([k,v])=>`<a href="${e(v)}">${e(k)} ↗</a>`).join('')
 const fields={context:t('Context','Контекст'),research:t('Evidence','Что узнали'),decision:t('My decision','Моё решение'),result:t('Outcome','Результат'),lesson:t('What I would revisit','Что стоит пересмотреть')}
 for(const c of [null,...cases]){
  const here=path(l,c?.id), top='../'.repeat(here.split('/').length-1),home=top+path(l)+'index.html'
  pages.push(here)
  const alternates=locales.filter(k=>!c||p.languages[k].cases?.some(x=>x.id===c.id))
  const title=c?c.title+' — '+d.name:d.name+' — '+d.role
  const desc=c?c.context:d.summary
  const meta=base?`<link rel="canonical" href="${e(base+'/'+here)}"><meta property="og:url" content="${e(base+'/'+here)}">${alternates.map(k=>`<link rel="alternate" hreflang="${k}" href="${e(base+'/'+path(k,c?.id))}">`).join('')}`:''
  const person={'@type':'Person',name:d.name,jobTitle:d.role,...base&&{url:base+'/'+path(l)}}
  const schema={'@context':'https://schema.org',...c?{'@type':'Article',headline:c.title,author:person}:{'@type':'ProfilePage',mainEntity:person}}
  const section=(k,body)=>body?`<section id="${k}"><h2>${labels[k]}</h2><div>${body}</div></section>`:''
  const rows=k=>(d[k]||[]).map(([a,b])=>`<article><h3>${e(a)}</h3><p>${e(b)}</p></article>`).join('')
  const cv=`<button data-print hidden>${t('Save CV','Сохранить CV')} ↓</button>`
  const text=c?`<main class="detail"><a href="${home}#cases">← ${labels.cases}</a><small>${e(c.company)}</small><h1>${e(c.title)}</h1>${Object.entries(fields).map(([k,v])=>c[k]?`<section><h2>${v}</h2><p>${e(c[k])}</p></section>`:'').join('')}</main>`:
  `<main><div class="hero ${p.flow?'':'solo'}"><div><small><i></i>${e(d.role)}</small><h1>${e(d.headline)}</h1><p>${e(d.summary)}</p><div class="actions">${cases.length?`<a class="primary" href="#cases">${t('Read cases','Читать кейсы')} ↓</a>`:''}${cv}</div></div>
  ${p.flow?`<figure><div class="pflow"></div><figcaption>${t('Illustrative workflow','Пример процесса')}<button hidden id="pause"></button></figcaption></figure>`:''}</div>
  ${d.metrics?.length?`<div class="metrics">${d.metrics.map(([a,b])=>`<article><strong>${e(a)}</strong>${e(b)}</article>`).join('')}</div>`:''}
  ${section('cases',cases.map((x,i)=>`<a class="case" href="work/${x.id}/index.html"><small>0${i+1} / ${e(x.company)}</small><h3>${e(x.title)} ↗</h3><p>${e(x.result)}</p></a>`).join(''))}
  ${section('experience',(d.experience||[]).map(([y,a,b,f])=>`<article><small>${e(y)}</small><h3>${e(a)} · ${e(b)}</h3><p>${e(f)}</p></article>`).join(''))}
  ${section('about',d.about?`<p>${e(d.about)}</p>`:'')}${section('approach',rows('approach'))}${section('lab',rows('lab'))}${section('quotes',rows('quotes'))}${section('links',links)}</main>`
  put(here+'index.html',`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${e(title)}</title><meta name="description" content="${e(desc)}"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}">${meta}
  ${demo||!base?'<meta name="robots" content="noindex">':''}
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
  <link rel="stylesheet" href="${top}style.css">${!c&&p.flow?`<link rel="stylesheet" href="${top}flow.css"><script defer src="${top}flow.js"></script>`:''}<script defer src="${top}ui.js"></script></head>
  <body class="${p.theme||'blue'}"><div class="wrap"><header><a class="brand" href="${home}">${e(d.name)}<b>.</b></a>
  <nav>${['experience','about','links'].filter(k=>k==='links'?links:d[k]?.length).map(k=>`<a href="${home}#${k}">${labels[k]}</a>`).join('')}</nav>
  ${alternates.filter(k=>k!==l).map(k=>`<a hreflang="${k}" href="${top+path(k,c?.id)}index.html">${k.toUpperCase()}</a>`).join('')}
  </header>${demo?`<aside>BeyondCV · ${t('Fictional example','Вымышленный пример')}</aside>`:''}${text}
  <footer><a href="${home}">${e(d.name)} ↑</a>${base?e(base):''}</footer></div></body></html>`)
 }
}
put('robots.txt',base&&!demo?'User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n')
if(base&&!demo)put('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(x=>'<url><loc>'+e(base+'/'+x)+'</loc></url>').join('')+'</urlset>')
console.log(pages.length+' pages in dist/ · '+(demo?'fictional demo':base?'public metadata enabled':'noindex preview'))

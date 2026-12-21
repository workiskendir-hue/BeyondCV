import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdtempSync,rmSync,existsSync,cpSync} from 'node:fs'
import {join,dirname,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
function fixture(t){
 const cwd=mkdtempSync(join(tmpdir(),'beyondcv-'))
 t.after(()=>rmSync(cwd,{recursive:true,force:true}))
 const run=(p,script='build.mjs')=>{
  if(p)writeFileSync(join(cwd,'profile.json'),JSON.stringify(p))
  return spawnSync(process.execPath,[resolve(script)],{cwd,encoding:'utf8'})
 }
 return {run,cwd,read:f=>readFileSync(join(cwd,f),'utf8')}
}
test('demo links and six pages',t=>{
 const {cwd,run,read}=fixture(t)
 assert.equal(run().status,0)
 for(const l of ['','ru/'])for(const s of ['','work/repayment/','work/close/']){
  const f='dist/'+l+s+'index.html',html=read(f)
  assert.match(html,/noindex/)
  for(const [,url] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
   const [target,id]=url.split('#'),file=target?join(dirname(f),target):f
   assert.ok(existsSync(join(cwd,file)),url)
   if(id)assert.ok(read(file).includes('id="'+id+'"'))
  }
 }
})
const data={name:'Pat',role:'PM',headline:'<script> & test',summary:'Example </script>'}
test('single locale, escaped input, metadata and removal of stale pages',t=>{
 const {cwd,run,read}=fixture(t)
 run()
 for(const theme of ['ink','paper','blue']){
  assert.equal(run({theme,url:'https://example.org/cv',languages:{ru:data}}).status,0)
  const h=read('dist/index.html')
  assert.match(h,/&lt;script&gt; &amp;/)
  assert.doesNotMatch(h,/Example <\/script>|Cedar Demo|flow.js|noindex/)
  assert.equal(JSON.parse(h.split('application/ld+json">')[1].split('</script>')[0]).mainEntity.name,'Pat')
  assert.match(read('dist/sitemap.xml'),/example.org\/cv\//)
  assert.ok(!existsSync(join(cwd,'dist/work')))
 }
})
test('reject unsafe and incomplete content',t=>{
 const {run}=fixture(t)
 for(const d of [{},{...data,name:'Alex Rowan'},{...data,links:{Go:'javascript:alert(1)'}},{...data,cases:[{id:'../escape'}]}])
  assert.notEqual(run({languages:{en:d}}).status,0)
})
test('project setup installs both skill copies without overwriting content',t=>{
 const {cwd,run,read}=fixture(t)
 cpSync('skills',join(cwd,'skills'),{recursive:true})
 for(let n=0;n<2;n++)assert.equal(run({languages:{en:data}},'scripts/setup.mjs').status,0)
 assert.equal(JSON.parse(read('profile.json')).languages.en.name,'Pat')
 for(const dir of ['.agents','.claude'])assert.match(read(dir+'/skills/beyond-cv/SKILL.md'),/name: beyond-cv/)
})

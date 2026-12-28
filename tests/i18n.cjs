// Cada entorno ejecuta su propio catálogo. Comprueba también las llamadas en ramas poco usadas.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync('index.html','utf8')
const source=html.split('<script>')[1].split('</script>')[0]
const start=source.indexOf('function workerMain(')
const end=source.indexOf('const Engine=')
function check(scope,code){
 const rows=code.split('const messages={')[1].split('};\nconst i18n=')[0].trim().split('\n')
 const keys=new Set()
 for(const row of rows){
  const [,key,json]=row.trim().match(/^(\w+):(\[.*\]),?$/)||[]
  assert(key&&!keys.has(key),scope+' duplicate key or invalid row '+row)
  const pair=JSON.parse(json)
  assert(pair.length===2&&pair.every(v=>typeof v==='string'&&v.trim()),scope+' missing translation '+key)
  keys.add(key)
 }
 const used=new Set([...code.matchAll(/\bi18n\('([^']+)'\)/g)].map(m=>m[1]))
 assert.deepEqual(used,keys,scope+' missing or unused translation')
 console.log(scope,keys.size,'ES/EN pairs')
}
check('Worker',source.slice(start,end))
check('UI',source.slice(0,start)+source.slice(end))

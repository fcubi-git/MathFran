// Devuelve los documentos descargables del HTML sin cargar bibliotecas del navegador.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const html = fs.readFileSync('index.html','utf8')
function section(start,end){
  const i=html.indexOf(start), j=html.indexOf(end,i+1)
  assert(i>=0 && j>i, 'Missing section '+start)
  return html.slice(i,j)
}
function sync(file,content){
  if(process.argv.includes('--check')){
    assert(fs.readFileSync(file,'utf8')===content,'Out of sync: '+file)
  }else fs.writeFileSync(file,content)
}
const license = fs.readFileSync('LICENSE','utf8')
assert(html.includes('<!--\n'+license+'-->'),'License mismatch')
const guide = section('// Interfaz. Cada clave','function language()')+section('function numericalHelp()', 'function skillButton()')
const skill = new Function('en',guide+'\nreturn skillText()')
sync('SKILL.md',skill(false))
sync('en/SKILL.md',skill(true))
const templates = section('const welcomeEN=', 'function openTab(')
const books = new Function(templates+'\nreturn [welcomeNotebook,welcomeEN,advancedNotebook,advancedEN]')()
for(const [i,name] of ['bienvenida','bienvenida-en','avanzados','avanzados-en'].entries()){
  sync('MathFran-'+name+'.json',JSON.stringify(books[i],null,2)+'\n')
}
console.log('ES/EN templates, skills and license checked')

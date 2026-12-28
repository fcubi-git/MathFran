// Development only. Run with Node 20+ from the project directory.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const html = fs.readFileSync('index.html','utf8')
const source = html.slice(html.indexOf('function workerMain('), html.indexOf('const Engine='))
async function main(){
  const version = html.match(/'mathjs','([^']+)'/)[1]
  let math
  if(process.argv[2]) math = require(require('node:path').resolve(process.argv[2]))
  else {
    const response = await fetch('https://cdn.jsdelivr.net/npm/mathjs@'+version+'/lib/browser/math.js')
    assert(response.ok)
    const mod = {exports:{}}
    new Function('module','exports',await response.text())(mod,mod.exports)
    math = mod.exports
  }
  assert.equal(math.version,version)
  const worker = {math,postMessage(){}}
  new Function('self','importScripts',source+'\nworkerMain()')(worker,()=>{})
  function run(code,queries=[]){
    const cells=[{id:'calc',type:'math',content:code},{id:'text',type:'markdown',queries}]
    let result
    const postMessage=m=>{ if(m.failure)throw Error(m.failure); if(m.result)result=m.result }
    worker.onmessage({data:{cells,ranges:{},refs:{}},ports:[{postMessage}]})
    return result
  }
  function check(code,expected,eps=1e-8){
    const rows=run(code).out.calc
    assert(!rows.some(r=>r.error),JSON.stringify(rows))
    const row=rows.at(-1)
    assert(Math.abs(Number(row.value)-expected)<eps,code+' '+JSON.stringify(row))
  }
  for(const n of [1,8,31,32,64,256])check('f(x)=sin('+n+'*pi*x)^2; mf.integral(f,0,1)',0.5)
  check('mf.integral(sin,pi,0)',-2)
  check('mf.integral(sin,1,1)',0)
  check('f(x)=x^3; mf.integral(f,0,2)',4)
  check('f(x)=x^2-2; mf.brent(f,0,2)',Math.SQRT2)
  check('F(v)=[v[1]^2+v[2]^2-25,v[1]+v[2]-7]; mf.solveSystem(F,[2,5])[1]',3)
  check('mf.cumsumDown([2,10,200])[2]',210)
  check('mf.cumsum([2,10,200])[2]',12)
  check('R1=2.5; R2=3; 1/R1+1/R2\nRp=1/_',15/11)
  for(const k of ['a','e','α']){
    for(const expr of ['noExiste+1','+']){
      const r=run(k+'=10; '+k+'='+expr+'; '+k+'*3\n2+3',[k,'2+3'])
      assert(r.out.calc[0].error&&r.out.calc[1].error&&r.out.text[0].error,JSON.stringify(r))
      assert.equal(r.out.calc[2].value,'5')
      assert.equal(r.out.text[1].value,'5')
      assert(!r.vars.some(x=>x.name===k))
    }
  }
  const chain=run('a=10; f(x)=x+a; a=missing; b=2*a; f(1)\nb+1\n6*7',['b'])
  assert.equal(chain.out.calc.filter(r=>r.error).length,4)
  assert(chain.out.text[0].error)
  assert.equal(chain.out.calc.at(-1).value,'42')
  const recovered=run('a=10; a=missing; a=4; a*3')
  assert.equal(recovered.out.calc.at(-1).value,'12')
  console.log('Engine tests passed, math.js '+version)
}
main().catch(e=>{console.error(e);process.exitCode=1})

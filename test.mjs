import {test} from 'node:test'
import assert from 'node:assert/strict'
import {audit} from './audit.mjs'
import example from './example.json' with {type:'json'}
import './build.mjs'
const worker=(await import('./worker.mjs')).default
test('golden',()=>{let r=audit(example);assert.deepEqual(r.base,{tasks:2,accepted:2,calls:3,totalMicros:240000,failedMicros:30000,unitMicros:120000});assert.equal(r.next.unitMicros,80000);assert.equal(r.deltaMicros,40000);assert.equal(r.change,-1/3)})
for(const [name,fn,expected] of [
 ['reorder',x=>x.reverse(),'improved'],['loss',x=>x[3].pass=false,'quality_loss'],['unpaired',x=>x.pop(),'unpaired'],['zero',x=>x.forEach(v=>v.pass=false),'no_pass'],['higher',x=>x[4].costMicros=200000,'regression'],['equal',x=>x[4].costMicros=170000,'stable'],['duplicate',x=>x.push(x[1])],['bad type',x=>x[3].pass='true'],['private',x=>x[1].prompt='secret'],['negative',x=>x[0].costMicros=-1],['overflow',x=>x[1].costMicros=1e14],['empty',x=>x.length=0],['extra call',x=>x.push({...x[1],id:'extra'}),'improved']
])test(name,()=>{let v=structuredClone(example);fn(v.runs);if(!expected)return assert.throws(()=>audit(v));let r=audit(v);assert.equal(r.status,expected);if(['unpaired','no_pass','quality_loss'].includes(expected))assert.equal(r.deltaMicros,null);if(name==='extra call')assert.equal(r.base.accepted,2)})
for(const [path,method,status] of [['/','GET',200],['/health','GET',200],['/','POST',405],['/.env','GET',404],['/audit.mjs','HEAD',200]])test(path+method,()=>{let r=worker.fetch(new Request('https://example.org'+path,{method}));assert.equal(r.status,status);assert.ok(r.headers.get('content-security-policy'))})

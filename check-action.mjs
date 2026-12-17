import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,writeFileSync,rmSync,symlinkSync,readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
const root=mkdtempSync(join(tmpdir(),'proofx-'))
try{
 const v=JSON.parse(readFileSync('example.json','utf8'))
 const run=(file,gate='true')=>spawnSync(process.execPath,['action.mjs'],{env:{GITHUB_WORKSPACE:root,GITHUB_STEP_SUMMARY:join(root,'summary'),PROOFX_INPUT:file,PROOFX_GATE:gate}}).status
 writeFileSync(join(root,'a.json'),JSON.stringify(v));assert.equal(run('a.json'),0)
 assert.match(readFileSync(join(root,'summary'),'utf8'),/0.120000/)
 v.runs[3].pass=false;writeFileSync(join(root,'a.json'),JSON.stringify(v));assert.equal(run('a.json'),2);assert.equal(run('a.json','false'),0)
 symlinkSync(resolve('example.json'),join(root,'outside'));assert.equal(run('outside'),1);assert.equal(run('/etc/passwd'),1)
 console.log('Action: 6 assertions passed')
}finally{rmSync(root,{recursive:true})}

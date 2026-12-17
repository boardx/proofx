import {realpathSync,readFileSync,appendFileSync,statSync} from 'node:fs'
import {relative,resolve,isAbsolute} from 'node:path'
import {audit} from './audit.mjs'
try{
 const {GITHUB_WORKSPACE,GITHUB_STEP_SUMMARY,PROOFX_INPUT,PROOFX_GATE}=process.env
 if(isAbsolute(PROOFX_INPUT)||!['true','false'].includes(PROOFX_GATE))throw Error()
 const root=realpathSync(GITHUB_WORKSPACE),f=realpathSync(resolve(root,PROOFX_INPUT)),rel=relative(root,f)
 if(rel.startsWith('..')||isAbsolute(rel)||!statSync(f).isFile()||statSync(f).size>4194304)throw Error()
 const r=audit(JSON.parse(readFileSync(f,'utf8')))
 const unit=x=>x.unitMicros===null?'N/A':(x.unitMicros/1000000).toFixed(6)
 const out=['## ProofX paired audit','', 'Status: '+r.status,'','Version | Accepted / tasks | Cost per accepted task (USD)','---|---:|---:',...['base','next'].map(k=>[k,r[k].accepted+' / '+r[k].tasks,unit(r[k])].join(' | ')),'','All attempts included. Pass labels supplied by caller. This is not verified savings.',''].join('\n')
 if(GITHUB_STEP_SUMMARY)appendFileSync(GITHUB_STEP_SUMMARY,out)
 console.log(out)
 if(PROOFX_GATE==='true'&&!['stable','improved'].includes(r.status))process.exitCode=2
}catch{console.error('Invalid data or path. No audit performed.');process.exitCode=1}

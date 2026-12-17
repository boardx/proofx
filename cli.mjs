import {readFileSync,statSync} from 'node:fs'
import {audit} from './audit.mjs'
try{
 const path=process.argv[2]
 if(!path||!statSync(path).isFile()||statSync(path).size>4194304)throw Error()
 const r=audit(JSON.parse(readFileSync(path,'utf8')))
 console.log(JSON.stringify(r,null,2))
 if(process.argv.includes('--gate')&&!['stable','improved'].includes(r.status))process.exitCode=2
}catch{console.error('Invalid ProofX input. See example.json.');process.exitCode=1}

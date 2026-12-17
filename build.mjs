import {readFileSync as read,writeFileSync} from 'node:fs'
const revision = process.env.WORKERS_CI_COMMIT_SHA || ''
const health = JSON.stringify({
  ok: true,
  version: JSON.parse(read('package.json','utf8')).version,
  revision: /^[0-9a-f]{40}$/i.test(revision) ? revision : null
})
const files=Object.fromEntries([['/','index.html','text/html'],['/audit.mjs','audit.mjs','text/javascript'],['/ui.mjs','ui.mjs','text/javascript'],['/style.css','style.css','text/css'],['/example.json','example.json','application/json'],['/health',null,'application/json']].map(([k,f,m])=>[k,[f?read(f,'utf8'):health,m]]))
writeFileSync('worker.mjs','const files='+JSON.stringify(files)+';\n'+read('serve.mjs','utf8'))

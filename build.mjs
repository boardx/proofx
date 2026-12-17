import {readFileSync as read,writeFileSync} from 'node:fs'
const files=Object.fromEntries([['/','index.html','text/html'],['/audit.mjs','audit.mjs','text/javascript'],['/ui.mjs','ui.mjs','text/javascript'],['/style.css','style.css','text/css'],['/example.json','example.json','application/json'],['/health',null,'application/json']].map(([k,f,m])=>[k,[f?read(f,'utf8'):'{"ok":true,"version":"0.1.0"}',m]]))
writeFileSync('worker.mjs','const files='+JSON.stringify(files)+';\n'+read('serve.mjs','utf8'))

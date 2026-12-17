import {readFileSync as read,writeFileSync} from 'node:fs'
const file=f=>read(f,'utf8')
const app=file('audit.mjs')+'\n'+file('ui.mjs').replace("import {audit} from './audit.mjs'","").replace("await (await fetch('/example.json')).json()",JSON.stringify(JSON.parse(file('example.json'))))
writeFileSync('ProofX_Offline.html',file('index.html').replace('<link rel="stylesheet" href="/style.css">','<style>'+file('style.css')+'</style>').replace('/example.json','data:application/json;charset=utf-8,'+encodeURIComponent(file('example.json'))).replace('<script type="module" src="/ui.mjs"></script>',()=>'<script type="module">'+app+'</script>'))

import './build.mjs'
import {createServer} from 'node:http'
const worker=(await import('./worker.mjs')).default
createServer(async (req,res)=>{
 const r=worker.fetch(new Request('http://localhost'+req.url,{method:req.method}))
 res.writeHead(r.status,Object.fromEntries(r.headers))
 res.end(Buffer.from(await r.arrayBuffer()))
}).listen(8724,'127.0.0.1')

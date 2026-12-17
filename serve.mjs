export default {fetch(req){
 const path=new URL(req.url).pathname
 const [body,type]=Object.hasOwn(files,path)?files[path]:['Not found','text/plain']
 const status=!['GET','HEAD'].includes(req.method)?405:Object.hasOwn(files,path)?200:404
 return new Response(req.method==='HEAD'?null:status===405?'Method not allowed':body,{status,headers:{'content-type':type+'; charset=utf-8','cache-control':'no-store','referrer-policy':'no-referrer','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'; style-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"}})
}}

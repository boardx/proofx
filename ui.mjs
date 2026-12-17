import {audit} from './audit.mjs'
const el=id=>document.getElementById(id),money=x=>x===null?'—':'$'+(x/1e6).toFixed(6).replace(/(\.\d\d)0{4}$/,'$1')
let report,seq=0
function clear(){seq++;report=null;el('pick').value='';el('rows').replaceChildren();el('result').hidden=true;for(const k of ['source','msg','number','caption','note'])el(k).textContent=''}
async function run(file){
 clear();const id=seq
 try{
 if(file&&file.size>4194304)throw Error('超过 4 MiB')
 const input=file?JSON.parse(await file.text()):await (await fetch('/example.json')).json()
 if(id!==seq)return
 const r=audit(input);report={sample:!file,...r}
 el('source').textContent=file?'本地文件 · 未验证':'演示数据 · 模拟'
 el('msg').textContent=({improved:'每件合格任务的成本下降',stable:'合格任务单价持平',regression:'每件合格任务的成本上升',quality_loss:'原本合格的任务出现失败',unpaired:'任务集不匹配',no_pass:'至少一组合格数为零'})[r.status]
 el('number').textContent=r.deltaMicros===null?'暂停比较':money(Math.abs(r.deltaMicros))
 el('caption').textContent=r.change===null?'无法计算相对变化':'相对基准变化 '+(100*r.change).toFixed(2)+'%'
 for(const [label,f] of [['合格 / 总任务',x=>x.accepted+' / '+x.tasks],['调用次数',x=>x.calls],['总开支',x=>money(x.totalMicros)],['失败调用开支',x=>money(x.failedMicros)],['每件合格成本',x=>money(x.unitMicros)]]){
 const tr=document.createElement('tr');for(const v of [label,f(r.base),f(r.next)]){const td=document.createElement('td');td.textContent=v;tr.append(td)}el('rows').append(tr)}
 el('note').textContent='失败开支已计入总额。差额仅代表这批任务，不能当作实际节省。'
 el('result').hidden=false
 }catch(e){if(id===seq)el('msg').textContent=e instanceof SyntaxError?'JSON 格式错误':e.message}
}
el('open').onclick=()=>el('pick').click()
el('pick').onchange=e=>{if(e.target.files[0])run(e.target.files[0])}
el('clear').onclick=clear;el('demo').onclick=()=>run()
el('save').onclick=()=>{if(!report)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));a.download='proofx-report.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
run()

export function audit(input){
 const err=x=>{throw Error(x)}, allowed=(o,fields)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).every(k=>fields.includes(k))
 if(!allowed(input,['schema','rule','runs'])||input.schema!==1||typeof input.rule!=='string'||!input.rule.trim()||input.rule.length>100||!Array.isArray(input.runs)||!input.runs.length||input.runs.length>20000)err('需要 schema 1、rule 和 1 至 20000 条 runs')
 const ids=new Set(), sets=[new Map(),new Map()]
 for(const [i,r] of input.runs.entries()){
  if(!allowed(r,['group','id','task','costMicros','pass'])||!['base','next'].includes(r.group)||![r.id,r.task].every(x=>typeof x==='string'&&x.trim()&&x.length<=128)||typeof r.pass!=='boolean'||!Number.isSafeInteger(r.costMicros)||r.costMicros<0||r.costMicros>1e10)err('第 '+(i+1)+' 行字段异常')
  if(ids.has(r.id))err('重复调用 ID，停止核算')
  ids.add(r.id)
  const m=sets[+(r.group==='next')],x=m.get(r.task)||{cost:0,pass:false,failed:0,n:0}
  x.cost+=r.costMicros;x.pass||=r.pass;x.failed+=r.pass?0:r.costMicros;x.n++;m.set(r.task,x)
 }
 const stats=m=>{const v=[...m.values()],sum=k=>v.reduce((n,r)=>n+r[k],0),ok=v.filter(x=>x.pass).length
 return {tasks:m.size,accepted:ok,calls:sum('n'),totalMicros:sum('cost'),failedMicros:sum('failed'),unitMicros:ok?sum('cost')/ok:null}}
 const [a,b]=sets,[base,next]=sets.map(stats)
 const status=a.size!==b.size||[...a.keys()].some(k=>!b.has(k))?'unpaired':!base.accepted||!next.accepted?'no_pass':[...a].some(([k,v])=>v.pass&&!b.get(k).pass)?'quality_loss':next.unitMicros>base.unitMicros?'regression':next.unitMicros===base.unitMicros?'stable':'improved'
 const valid=['improved','stable','regression'].includes(status)
 return {schema:1,status,base,next,deltaMicros:valid?base.unitMicros-next.unitMicros:null,change:valid&&base.unitMicros?(next.unitMicros-base.unitMicros)/base.unitMicros:null}
}

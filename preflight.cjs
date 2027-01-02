const fs=require('node:fs'),assert=require('node:assert/strict')
const base=fs.existsSync('dist/index.html')?'dist/':''
const agro=fs.existsSync(base+'local.html')
const read=p=>fs.readFileSync(base+p,'utf8')
const html=read(agro?'local.html':'index.html'),sw=read('sw.js')
new Function(sw)
for(const h of new Set([html,read('index.html')]))for(const s of h.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new Function(s[1])
function part(x,y){let i=html.indexOf(x),j=html.indexOf(y,i+1);assert(i>=0&&j>i,x);return html.slice(i,j)}
const sum=(a,f)=>a.reduce((x,t)=>x+f(t),0)
assert(html.includes('tools25(host)')&&html.includes('Central de atualizações'))
if(agro){
 const sale={credit:true,date:'2026-10-01',amount:100000,id:'s',seller:'v',client:'Carlos'}
 const data={tx:[sale],sellers:[{id:'v',name:'A'}],plans:[{saleRef:'s',date:'2026-10-10',id:'p',amount:100000,kind:'in'}],credits18:[{date:'2026-11-10',sign:1,parts:[{plan:'p',amount:20000}]}]}
 const fn=Function('data','sum',`
 const saleType=t=>t.credit,sellerHistoryRange=()=>['',''],saleProductFilter='',sellerStats=()=>({records:[data.tx[0]]}),returns18=()=>[{originalSale:'s',amount:20000,virtual23:true}],section=(x,y)=>y,card=String,table=(h,rows)=>JSON.stringify(rows),esc=String,qty=String,money=String,fmtDate=String,types=()=>[{id:'in',nature:'in'}],arr68=()=>data.plans,year=2026,month=12,today=()=>'2026-12-20',ym=(y,m)=>y+'-'+String(m).padStart(2,'0'),end=(y,m)=>ym(y,m)+'-'+new Date(y,m,0).getDate(),customerKey24=t=>t.client,customerLabel24=customerKey24
 `+part('function sellerRanking65','function clientEvents23')+part('function abat17','function spread17')+part('function events18','function active18')+part('function validPayment16','function plan68')+part('function ledger25','function loss25')+';return {sellerRanking65,late25,ledger25,pending68,paidLate26}')(data,sum)
 assert(fn.sellerRanking65().includes('"100000","0","0","20000","0","80000"'))
 data.tx.push({date:'2026-12-12',amount:30000,plan68:'p',type:'in'})
 assert(fn.ledger25([sale],fn.pending68()).includes('Saldo devedor • 50000'))
 const report=fn.late25()
 for(const n of ['100000','80000','50000','"Carlos","3","1","50000"'])assert(report.includes(n),n)
 data.plans.push({saleRef:'s',id:'j',amount:1000,kind:'in',date:'2026-12-05'})
 data.tx.push({date:'2026-12-12',amount:300,plan68:'j',type:'in'},{date:'2026-12-20',amount:700,plan68:'j',type:'in'})
 const groups=fn.paidLate26('2026-12-01','2026-12-20',new Map([['s',sale]]))
 assert.deepEqual(groups,[{name:'Carlos',n:1,days:15,max:15}])
 assert(fn.late25().includes('"Carlos","1","15","15"'))
 assert(html.includes("setup(x.form);let l=q('#stockLoss65')")&&html.includes("x.oninput();x.dispatchEvent(new Event('input'"))
 assert(html.includes(sw.match(/cacheId=prefix\+'([^']+)'/)[1]))
}else{
 const db={accounts:[{id:'a',start:100000},{id:'b',start:0}],items:[{kind:'move',n:50000,a:'a',b:'b',date:'2026-12-10'},{kind:'out',pending:true,a:'a',n:20000,date:'2026-12-29',card:'c',bill:'2026-12'}]}
 const fn=Function('db','sum',`
 const today='2026-12-20',month='2026-12',current=month,masked=false,pad=n=>String(n).padStart(2,'0'),real=d=>({...d,items:d.items.filter(x=>!x.pending)}),monthEnd=m=>m+'-'+pad(new Date(+m.slice(0,4),+m.slice(5),0).getDate()),money=String,detail=String,box=String,head=String,line=String,br=String,num=String,table=(h,r)=>r,tab=()=>'',color=()=>''
 `+part('function shift(m,i)','function notify(')+part('const day=(m,n)','later=')+'noop=null;'+part('function billDate','function savePlan')+part('function free25','function compare25')+part('function simulate25','document.addEventListener')+part('function next25','function notice19')+';return {free25,daily25,simulate25,next25,year26,simulationRows26}')(db,sum)
 const card={id:'c',close:20,due:27}
 const rows=fn.simulate25(card,'2026-12-10',10000,3)
 assert.deepEqual(rows,[['2026-12-27',3334,23334,76666],['2027-01-27',3333,3333,73333],['2027-02-27',3333,3333,70000]])
 assert.equal(fn.simulate25(card,'2026-12-20',250,1)[0][0],'2027-01-27')
 assert.throws(()=>fn.simulate25(card,'2026-12-10',2,3))
 assert(fn.free25().includes('>80000<'))
 assert(fn.daily25(db.items.filter(x=>x.kind!=='move'),'2026-12-29').includes('• 80000'))
 assert.equal(fn.next25({alerts:[{date:'2026-12-01',kind:'opening'},{date:'2026-12-29',kind:'out'}]}).kind,'out')
 assert.equal(fn.next25({alerts:[{date:'2027-01-01',kind:'opening'}]}).date,'2027-01-01')
 assert.equal(fn.next25({alerts:[{date:'2026-11-01',kind:'opening'}]}),undefined)
 assert.equal(fn.year26().split('<tr>').length-1,12)
 db.items[1].pending=false
 db.items.push({kind:'in',a:'a',date:'2026-12-01',n:100000})
 const sample=fn.simulationRows26(fn.simulate25(card,'2026-12-10',10000,1),card)
 assert(sample.includes('10%')&&sample.includes('200001000030000170000'),sample)
 assert(html.includes("dataset.card25=added.id")&&html.includes("a.copy.card=q('#form').dataset.card25"))
}
console.log(agro?'Agro OK':'Finanças OK')

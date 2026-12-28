const fs=require('fs'),vm=require('vm'),read=f=>fs.readFileSync(f,'utf8')
function parseCsv(s){let rows=[],r=[],v='',q=false;for(let i=0;i<s.length;i++){let c=s[i];if(c=='"'){if(q&&s[i+1]=='"'){v+='"';i++}else q=!q}else if(!q&&c==','){r.push(v);v=''}else if(!q&&c=='\n'){r.push(v);rows.push(r);r=[];v=''}else if(c!='\r')v+=c}return [...rows,[...r,v]]}
const Utilities={parseCsv,formatDate:(d,t,f)=>{let [y,m,a]=d.toISOString().slice(0,10).split('-');return f.replace('yyyy',y).replace('MMMM',d.toLocaleString('en',{month:'long',timeZone:'UTC'})).replace('MM',m).replace('dd',a)}}
const assert=require('node:assert/strict')
const get=k=>read('samples/'+k+'.csv').trim()
const p={from:'2026-01',period:'2026-01',name:'Demo',role:'Family Leader',count:1,banks:[{name:'Demo Bank',csv:get('bank')}],loan:get('loan'),types:['Home loan'],inv:get('investments'),cats:['Mutual Funds','Uninvested Money/Broker Balance'],selectedPeople:['Receivable','Payable'],peopleCsv:get('personal')}
// Use the exact second-month example readers paste from the guide.
const next=read('README.md').split('~~~csv')[1].split('~~~')[0].trim().split(/\r?\n(?=Month,|Valuation Date,|Balance Date,)/)
assert.equal(next.length,4)
vm.runInNewContext(read('src/Code.gs')+'\n'+`
const v=previewFinance(p)
assert.equal(v.count,10)
assert.equal(v.debt,1796240)
assert.equal(v.assets,2)
const parsed=parse_(p)
assert.equal(parsed.banks.at(-1)[5],49040)
assert.equal(parsed.people.length,2)
assert.throws(()=>parse_({...p,banks:[{name:'Demo Bank',csv:p.banks[0].csv.replace('56240','56241')}]}),/balance mismatch/)
const jan=records_({...parsed,loans:parsed.unique},p.name)
assert.equal(jan.filter(r=>!r[7]).length,0)
const old={name:p.name,role:p.role,count:jan.length,out:project_(jan,parsed.loans,parsed.holds,parsed.route).out,...setupRange_(p,parsed,jan)}
const feb={period:'2026-02',banks:[{name:'Demo Bank',csv:next[0]}],loan:next[1],inv:next[2],peopleFile:next[3],peopleCsv:next[3]}
const result=monthlyBuild_(old,nextMonth_(p.period),feb)
assert.equal(result.pending,0)
assert.equal(result.d.balances[0][1],73780)
assert.equal(result.d.loans[0][14],1786434.93)
assert.equal(result.d.holds.find(r=>r[1]==='CASH01')[9],3000)
assert.equal(old.balances[0][1],49040)
assert.throws(()=>monthlyBuild_(old,nextMonth_(p.period),{...feb,banks:[{name:'Demo Bank',csv:next[0].replace('50000','49000')}]}),/opens at/)
assert.equal(v.checks.some(s=>s.includes('Funding matched')),true)
console.log('PASS: January setup, broker cash, February update and opening balance guard')
`,{Utilities,p,assert,console,next},{timeout:5000})

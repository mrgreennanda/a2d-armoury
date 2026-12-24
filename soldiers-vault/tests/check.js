const fs=require('fs'),vm=require('vm'),read=f=>fs.readFileSync(f,'utf8')
function parseCsv(s){let rows=[],r=[],v='',q=false;for(let i=0;i<s.length;i++){let c=s[i];if(c=='"'){if(q&&s[i+1]=='"'){v+='"';i++}else q=!q}else if(!q&&c==','){r.push(v);v=''}else if(!q&&c=='\n'){r.push(v);rows.push(r);r=[];v=''}else if(c!='\r')v+=c}return [...rows,[...r,v]]}
const Utilities={parseCsv,formatDate:(d,t,f)=>{let [y,m,a]=d.toISOString().slice(0,10).split('-');return f.replace('yyyy',y).replace('MMMM',d.toLocaleString('en',{month:'long',timeZone:'UTC'})).replace('MM',m).replace('dd',a)}}
const assert=require('node:assert/strict')
const get=k=>read('samples/'+k+'.csv').trim()
const p={from:'2026-01',period:'2026-01',name:'Demo',role:'Family Leader',count:1,banks:[{name:'Demo Bank',csv:get('bank')}],loan:get('loan'),types:['Home loan'],inv:get('investments'),cats:['Mutual Funds','Uninvested Money/Broker Balance'],selectedPeople:['Receivable','Payable'],peopleCsv:get('personal')}
vm.runInNewContext(read('src/Code.gs')+'\n'+`
const v=previewFinance(p)
assert.equal(v.count,10)
assert.equal(v.debt,1796240)
assert.equal(v.assets,2)
const parsed=parse_(p)
assert.equal(parsed.banks.at(-1)[5],49040)
assert.equal(parsed.people.length,2)
assert.throws(()=>parse_({...p,banks:[{name:'Demo Bank',csv:p.banks[0].csv.replace('56240','56241')}]}),/balance mismatch/)
console.log('PASS: fictional statements, closing balance, personal balances, debt and mismatch detection')
`,{Utilities,p,assert,console},{timeout:5000})

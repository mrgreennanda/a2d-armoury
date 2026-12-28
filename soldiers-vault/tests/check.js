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
const missing={...p,banks:[{name:'Demo Bank',csv:p.banks[0].csv.replace('GRO','REIM:Demo Office')}]}
assert.equal(previewFinance(missing).checks.some(s=>s.includes('Demo Office')),true)
const draft=parse_(missing)
const tx=records_({...draft,loans:draft.unique},p.name)
assert.equal(tx[3][7],'')
assert.equal(reviewCount_(tx,p.period).pending,1)
draft.people.push({type:'Receivable',name:'Demo Office',close:1500,loss:0})
propose_(tx[3],draft)
assert.equal(tx[3][7],'Receivable • Demo Office')
const late=monthlyBuild_(old,nextMonth_(p.period),{...feb,banks:[{name:'Demo Bank',csv:next[0].replace('GRO','LEND:New Person')}]})
assert.equal(late.pending,1)
assert.equal(late.rows[3][7],'')
const q={type:'Receivable',name:'Demo Person',close:0,loss:0},k=personKey_(q)
const moves=[100,200,300,400].map(x=>['22-01-2026','Demo Bank','Test',x,0,0,'',k,'','Confirmed',''])
const ledger={people:[q],period:p.period},build=()=>({accounts:[],out:{'2026-01':{}}})
peoplePlan_(moves,ledger,build())
assert.equal(reviewCount_(moves,p.period).pending,4)
assert.equal(moves.every(r=>r[7]===k&&r[10].includes('1000.00')),true)
q.close=1000
const fixed=build()
peoplePlan_(moves,ledger,fixed)
assert.equal(reviewCount_(moves,p.period).pending,0)
assert.equal(fixed.out[p.period][17],1000)
q.close=0
moves.push(['23-01-2026','Demo Bank','Paid back',0,1000,0,'',k,'','Confirmed',''])
peoplePlan_(moves,ledger,build())
assert.equal(reviewCount_(moves,p.period).pending,0)
const excess={...feb,peopleFile:'',peopleCsv:'',banks:[{name:'Demo Bank',csv:next[0].replace('INV:MF','REPAY:Meera')}]}
const over=monthlyBuild_(old,nextMonth_(p.period),excess)
assert.equal(over.rows[2][9],'Check balance')
assert.equal(over.rows[2][10].includes('2000.00'),true)
assert.equal(over.d.people.find(a=>a.name==='Meera').close,3000)
console.log('PASS: pending hints, additions, closing corrections, settlement and excess repayment')
console.log('PASS: January setup, broker cash, February update and opening balance guard')

// Guided update checks use fictional workbooks. No Google or GitHub credentials.
assert.equal(svCompare_('1.10.0','1.9.9')>0,true)
assert.equal(svCompare_('1.1.0','1.1.0'),0)
assert.throws(()=>svCompare_('1.1.0-rc','1.0.0'),/Invalid/)
const bookTest={id:'test',getId(){return this.id},getSheets(){return [tabTest]}}
let amtTest=100,formulaTest='=B2',savedTest='',resultTest=1
const tabTest={getName:()=>'Demo',getSheetId:()=>42,getDataRange:()=>({
 getFormulas:()=>[['',formulaTest]],getValues:()=>[[amtTest,resultTest]]
})}
const SpreadsheetApp={getActive:()=>bookTest,flush:()=>{}}
const LockService={getDocumentLock:()=>({waitLock(){},releaseLock(){}})}
const PropertiesService={getDocumentProperties:()=>({getProperty:()=>savedTest,setProperty:(k,s)=>savedTest=s,deleteProperty:()=>savedTest=''})}
Object.assign(Utilities,{DigestAlgorithm:{},Charset:{},computeDigest:(a,b)=>b,base64EncodeWebSafe:x=>x,newBlob:x=>({getBytes:()=>x})})
assert.throws(()=>prepareVaultUpdate('2.0.0',false),/backup/)
assert.throws(()=>prepareVaultUpdate(SV_VERSION_,true),/newer/)
assert.equal(prepareVaultUpdate('99.0.0',true),1)
assert.throws(()=>prepareVaultUpdate('99.0.0',true),/pending/)
assert.throws(()=>verifyVaultUpdate(),/selected release/)
cancelVaultUpdate()
assert.equal(savedTest,'')
prepareVaultUpdate('99.0.0',true)
savedTest=JSON.stringify({...svPending_(),from:'1.0.0',to:SV_VERSION_})
amtTest=101
assert.throws(()=>verifyVaultUpdate(),/Demo/)
amtTest=100
formulaTest='=B3'
assert.throws(()=>verifyVaultUpdate(),/Demo/)
formulaTest='=B2'
bookTest.id='other'
assert.throws(()=>verifyVaultUpdate(),/original/)
bookTest.id='test'
resultTest=2
assert.equal(verifyVaultUpdate().includes('Verified'),true)
assert.equal(savedTest,'')
console.log('PASS: version ordering, backup, cancellation, tab content, formula and workbook checks')
`,{Utilities,p,assert,console,next},{timeout:5000})

// Exercise both rendered HTML pages, including their embedded prompt arrays.
const source=read('src/Code.gs')
const monthlyLine=source.split('\n').find(line=>line.startsWith(' const page=')&&line.includes('personalReviewPrompt_(true)'))
for(const monthly of [false,true]){
 const html=vm.runInNewContext(source+'\n'+(monthly?monthlyLine.trim()+';page':'page_()'),{},{timeout:5000})
 const script=html.split('<script>')[1].split('</script>')[0].replace('/*CONFIG*/','{}')
 new Function(script)
 const start=script.indexOf('const reviewPrompt=')
 const chunk=script.slice(start,script.indexOf('incomplete.',start)+'incomplete.'.length+2)
 const formats=vm.runInNewContext(chunk+';formats',{cfg:{hints:{},types:[],cats:[],assets:[]}},{timeout:1000})
 assert.equal(formats.length,4)
 for(const i of [0,3]){
  assert.equal(formats[i].includes('Do not net opposite debts'),true)
  assert.equal(formats[i].includes(monthly?'last confirmed closing principal':'before the first statement'),true)
 }
 assert.equal(formats[0].includes('Leave Hint blank'),true)
 assert.equal(formats[3].includes('one row per Type and Name'),true)
}
console.log('PASS: setup and monthly reconciliation prompts')

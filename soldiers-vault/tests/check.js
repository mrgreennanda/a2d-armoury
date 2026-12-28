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
{

// Interactive review on fictional data. Exercise the same client handlers and server validation.
function simulate(input,prior,edit){
 const nodes=[]
 const document={createElement(tag){const n={tag,style:{},children:[],value:'',setAttribute(){},appendChild(c){this.children.push(c)},replaceChildren(){this.children=[]},remove(){}};nodes.push(n);return n}}
 document.body=document.createElement('body')
 const api={withFailureHandler(){return api},withSuccessHandler(f){api.cb=f;return api},personalReviewData(data){api.cb(reviewModel_(data,prior))}}
 const payload=JSON.parse(JSON.stringify(input))
 let ready=false
 const render=new Function('document','google','return ('+reviewPersonal.toString()+')')(document,{script:{run:api}})
 const flags={Receivable:{},Payable:{}}
 const save=render(reviewModel_(payload,prior),document.body,k=>flags[k])
 assert.equal(flags.Receivable.checked,true)
 const find=t=>nodes.filter(n=>n.textContent===t).at(-1)
 const button=save.status
 edit(nodes,find,button)
 assert.equal(button.disabled,false)
 save(payload)
 return payload
}
const office=simulate(missing,{},(nodes,find,button)=>{
 assert.equal(button.disabled,true)
 for(const x of nodes.filter(n=>n.textContent==='Opening ₹ ')){x.children[0].value='0';x.children[0].oninput()}
 find('Use expected closing').onclick()
})
assert.equal(parse_(office).people.at(-1).close,1500)
assert.equal(previewFinance(office).count,10)
const demo={...p,peopleCsv:'',people:[{type:'Receivable',name:'Demo',close:'0'}],banks:[{name:'Demo Bank',csv:[p.banks[0].csv.split('\\n')[0],'01-01-2026,Demo,20,,1980,LEND:Demo','02-01-2026,Demo,925,,1055,LEND:Demo','03-01-2026,Demo,350,,705,LEND:Demo','04-01-2026,Demo,64,,641,LEND:Demo'].join('\\n')}],loan:'',inv:'',cats:[],types:[]}
function enter(find,label,value){const e=find(label+' ').children[0];e.value=value;e.oninput()}
const four=simulate(demo,{},(nodes,find,button)=>{
 enter(find,'Opening ₹','0')
 assert.equal(button.disabled,true)
 assert.equal(nodes.some(n=>String(n.textContent).includes('₹1,359')),true)
 find('Use expected closing').onclick()
})
assert.equal(parse_(four).people[0].close,1359)
const wrong=JSON.parse(JSON.stringify(four));wrong.people[0].close=0
assert.throws(()=>parse_(wrong),/expected ₹1359/)
const settled=simulate(demo,{},(nodes,find,button)=>{
 enter(find,'Opening ₹','0');enter(find,'Adjustment ₹','-1359');assert.equal(button.disabled,true)
 enter(find,'Reason','Cash received')
})
const fixed=parse_(settled),paidRows=records_(fixed,p.name),testPlan={out:{'2026-01':{}},accounts:[]}
peoplePlan_(paidRows,{...fixed,period:p.period},testPlan)
assert.equal(testPlan.out[p.period][17],0)
assert.equal(testPlan.out[p.period][63],1359)
assert.equal(testPlan.accounts[0][5].includes('Cash received'),true)
const pendingDemo=simulate(demo,{},(nodes,find)=>{
 const menus=nodes.filter(n=>n.tag==='select')
 for(const m of menus){m.value='later';m.onchange()}
 enter(find,'Opening ₹','0')
})
assert.equal(records_(parse_(pendingDemo),p.name).filter(pendingEntry_).length,4)
const pay={...feb,peopleFile:'',peopleCsv:'',banks:[{name:'Demo Bank',csv:next[0]+'\\n10-02-2026,Arjun,,500,74280,RECOVER:Arjun\\n11-02-2026,Meera,200,,74080,REPAY:Meera'}]}
const reviewed=simulate(pay,old,(nodes,find)=>{
 for(const x of nodes.filter(n=>n.textContent==='Opening ₹ '))assert.equal(x.children[0].readOnly,true)
 for(const x of nodes.filter(n=>n.textContent==='Use expected closing'))x.onclick()
})
const update=monthlyBuild_(old,nextMonth_(p.period),reviewed)
assert.equal(update.d.out['2026-02'][17],2500)
assert.equal(update.d.out['2026-02'][29],2800)
assert.equal(update.pending,0)
reviewed.recon.accounts[0].start=1
assert.throws(()=>monthlyBuild_(old,nextMonth_(p.period),reviewed),/opening balance/)
console.log('PASS: interactive setup, missing reimbursement, four debits, cash settlement, deferral and monthly carry')

}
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
 assert.equal(script.includes('applyReview(payload);'),true)
 assert.equal(script.includes('const applyReview=inlineVault('),true)
 assert.equal(script.includes('position:fixed;inset:0;overflow:auto;background:white'),false)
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

// Run the upload listeners with fake file controls and real CSV parsing.
async function inlineChecks(monthly){
 const createElement=tag=>({tag,style:{},children:[],events:{},files:[],value:'',appendChild(x){this.children.push(x)},append(x){if(typeof x!=='string')this.children.push(x)},after(x){this.next=x},replaceChildren(){this.children=[]},setAttribute(){},addEventListener(k,f){this.events[k]=f},querySelectorAll(t){return this.children.flatMap(c=>[...(c.tag===t?[c]:[]),...c.querySelectorAll(t)])}})
 const ids={},el=k=>ids[k],add=(r,t,l)=>{const e=createElement(t);e.textContent=l||'';r.append(e);return e}
 for(const k of ['asof','carry','banks','inv','loan','peopleFile','people','Payable','Receivable','num','types',...(monthly?[]:['loanBox','cats','investmentBox'])])ids[k]=createElement('div')
 const bank=add(el('banks'),'section'),name=add(bank,'input'),file=add(bank,'input')
 name.value='Demo Bank'
 const resize=()=>{el('types').replaceChildren();for(let i=0;i<+el('num').value;i++)add(el('types'),'select')}
 const run={withFailureHandler(){return this},withSuccessHandler(ok){this.ok=ok;return this},personalReviewData(data){this.ok(reviewModel_(data,{}))},vaultPreviewFile(csv,k){this.ok(vaultPreviewFile(csv,k))}}
 const boot=new Function('document','google','el','add','resize','cfg','p','read','reviewPersonal','return ('+inlineVault.toString()+')')
 const apply=boot({createElement},{script:{run}},el,add,resize,{}, {key:p.period},async f=>f.files[0],new Function('document','return ('+reviewPersonal.toString()+')')({createElement}))(monthly)
 file.files=[p.banks[0].csv]
 await el('banks').events.change()
 assert.equal(el('Payable').checked,true)
 assert.equal(el('Receivable').checked,true)
 file.files=[p.banks[0].csv.split('\n').slice(0,5).join('\n')]
 await el('banks').events.change()
 assert.equal(el('Payable').checked,false)
 assert.equal(el('Receivable').checked,false)
 el('loan').files=[p.loan];await el('loan').onchange()
 if(!monthly)assert.equal(el('types').children[0].value,'Home loan')
 const inv=el('inv'),checks=()=> (el('cats')||inv.next).querySelectorAll('input').filter(c=>c.checked).map(c=>c.value).join()
 inv.files=[p.inv];await inv.onchange()
 assert.equal(checks(),'Mutual Funds')
 const history=p.inv+'\n'+p.inv.split('\n').slice(1).join('\n').replaceAll('31-01-2026','28-02-2026')
 inv.files=[history];await inv.onchange()
 assert.equal((monthly?inv.next.next:el('investmentBox').next).querySelectorAll('summary').length,4)
 const alt=p.inv.replace('Mutual Funds','Stocks').replace('55000,100','55000,50')
 inv.files=[alt];await inv.onchange()
 assert.equal(checks(),'Stocks')
 const panel=monthly?inv.next.next:el('investmentBox').next
 const val=panel.querySelectorAll('input')[0]
 val.value='60000';val.oninput()
 assert.equal(panel.children.some(x=>x.textContent.includes('₹33,000')),true)
 const input={...p,banks:[{name:name.value,csv:file.files[0]}],cats:['Stocks'],inv:alt}
 apply(input)
 assert.equal(parse_(input).holds[0][9],30000)
 inv.files=['bad'];await inv.onchange()
 assert.equal(checks(),'')
 assert.throws(()=>apply(input),/headers/)
 inv.files=[];await inv.onchange()
 assert.equal(panel.children.length,0)
 console.log('PASS: inline bank, loan and investment previews, replacement, ownership, invalid file and clearing • '+(monthly?'monthly':'setup'))
}

vm.runInNewContext(source+'\n'+inlineChecks.toString()+'\ninlineChecks(false).then(()=>inlineChecks(true))',{Utilities,p,console,assert},{timeout:5000}).catch(e=>{console.error(e);process.exitCode=1})

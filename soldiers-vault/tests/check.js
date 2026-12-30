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
const gold={cat:'Gold/Silver',id:'MAN_g',name:'Chain',metal:'Gold',bought:'2026-01',cost:'',grams:10,purity:916,share:50,prices:{'2026-01':10000,'2026-02':11000}}
const silver={...gold,id:'MAN_s',name:'Cup',metal:'Silver',grams:100,purity:925,share:100,prices:{'2026-01':100,'2026-02':110}}
const metals={...p,manualAssets:[gold,silver]}
const assets=parse_(metals)
assert.deepEqual(assets.holds.slice(-2).map(r=>r[9]),[45800,9250])
assert.equal(tangibleValue_('Vehicles',100000,'2025-01','2026-01',10),90000)
assert.equal(tangibleValue_('Properties',100000,'2025-01','2026-01',5),105000)
assert.throws(()=>parse_({...p,manualAssets:[gold,gold]}),/unique/)
assert.throws(()=>parse_({...p,manualAssets:[{...gold,purity:1001}]}),/purity/)
assert.equal(parsed.banks.at(-1)[5],49040)
assert.equal(parsed.people.length,2)
assert.throws(()=>parse_({...p,banks:[{name:'Demo Bank',csv:p.banks[0].csv.replace('56240','56241')}]}),/balance mismatch/)
const jan=records_({...parsed,loans:parsed.unique},p.name)
assert.equal(jan.filter(r=>!r[7]).length,0)
const old={name:p.name,role:p.role,count:jan.length,out:project_(jan,parsed.loans,parsed.holds,parsed.route).out,...setupRange_(p,parsed,jan)}
const feb={period:'2026-02',banks:[{name:'Demo Bank',csv:next[0]}],loan:next[1],inv:next[2],peopleFile:next[3],peopleCsv:next[3]}
const metalOld={...old,holds:assets.holds,manualAssets:assets.manualAssets}
const metalNext=monthlyBuild_(metalOld,nextMonth_(p.period),{...feb,manualAssets:metals.manualAssets})
assert.deepEqual(metalNext.d.holds.slice(-2).map(r=>r[9]),[50380,10175])
console.log('PASS: asset rates, metals, ownership, duplicate and purity guards, monthly repricing')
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
 const flags={Receivable:{parentElement:{style:{}}},Payable:{parentElement:{style:{}}}}
 const save=render(reviewModel_(payload,prior),document.body,k=>flags[k])
 assert.equal(flags.Receivable.parentElement.style.display,'none')
 const find=t=>nodes.filter(n=>n.textContent===t).at(-1)
 const button=save.status
 edit(nodes,find,button)
 assert.equal(button.disabled,false)
 save(payload)
 return payload
}
const office=simulate(missing,{},(nodes,find,button)=>{
 assert.equal(button.disabled,true)
 find('Confirm all calculated balances').onclick()
})
assert.equal(parse_(office).people.at(-1).close,1500)
assert.equal(previewFinance(office).count,10)
const demo={...p,peopleCsv:'',people:[{type:'Receivable',name:'Demo',close:'0'}],banks:[{name:'Demo Bank',csv:[p.banks[0].csv.split('\\n')[0],'01-01-2026,Demo,20,,1980,LEND:Demo','02-01-2026,Demo,925,,1055,LEND:Demo','03-01-2026,Demo,350,,705,LEND:Demo','04-01-2026,Demo,64,,641,LEND:Demo'].join('\\n')}],loan:'',inv:'',cats:[],types:[]}
const four=simulate(demo,{},(nodes,find,button)=>{
 find('Use bank estimate').onclick()
 assert.equal(button.disabled,true)
 assert.equal(nodes.some(n=>String(n.textContent).includes('₹1,359')),true)
 find('Confirm').onclick()
})
assert.equal(parse_(four).people[0].close,1359)
const wrong=JSON.parse(JSON.stringify(four));wrong.people[0].close=0
assert.throws(()=>parse_(wrong),/Check the amounts|expected ₹1359/)
const settled=simulate(demo,{},(nodes,find,button)=>{
 const reason=nodes.filter(n=>n.tag==='select'&&n.children.some(c=>c.value==='cash')).at(-1)
 assert.equal(button.disabled,true)
 reason.value='cash';reason.onchange();find('Confirm').onclick()
})
const fixed=parse_(settled),paidRows=records_(fixed,p.name),testPlan={out:{'2026-01':{}},accounts:[]}
peoplePlan_(paidRows,{...fixed,period:p.period},testPlan)
assert.equal(testPlan.out[p.period][17],0)
assert.equal(testPlan.out[p.period][63],1359)
assert.equal(testPlan.accounts[0][5].includes('Cash settlement'),true)
const pendingDemo=simulate(demo,{},(nodes,find)=>{
 const menus=nodes.filter(n=>n.tag==='select'&&n.children.some(c=>c.value==='track'))
 for(const m of menus){m.value='later';m.onchange()}
 find('Confirm all calculated balances').onclick()
})
assert.equal(records_(parse_(pendingDemo),p.name).filter(pendingEntry_).length,4)
const pay={...feb,peopleFile:'',peopleCsv:'',banks:[{name:'Demo Bank',csv:next[0]+'\\n10-02-2026,Arjun,,500,74280,RECOVER:Arjun\\n11-02-2026,Meera,200,,74080,REPAY:Meera'}]}
const reviewed=simulate(pay,old,(nodes,find)=>{
 assert.ok(nodes.some(n=>String(n.textContent).includes('Carried forward')))
 find('Confirm all calculated balances').onclick()
})
const update=monthlyBuild_(old,nextMonth_(p.period),reviewed)
assert.equal(update.d.out['2026-02'][17],2500)
assert.equal(update.d.out['2026-02'][29],2800)
assert.equal(update.pending,0)
reviewed.recon.accounts[0].start=1
assert.throws(()=>monthlyBuild_(old,nextMonth_(p.period),reviewed),/opening balance|Check the amounts/)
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

 if(!monthly){
  const render=script.slice(script.indexOf('function renderPeriod()'),script.indexOf('el("mode").onchange'))
  const items={},el=id=>items[id]??={querySelectorAll:()=>[],replaceChildren:()=>{prompts.length=0}}
  const prompts=[],add=(_,tag)=>{const item={};if(tag==='textarea')prompts.push(item);return item}
  const calendar=['09','10','11'].map(m=>({key:'2026-'+m,month:m+'-2026',end:(m==='10'?'31':'30')+'-'+m+'-2026'}))
  const cfg={sets:calendar.map(()=>[get('bank'),get('loan'),get('investments'),get('personal')]),names:['Bank','Loan','Investment','Personal'],types:[],hints:{},assets:[]}
  const draw=vm.runInNewContext(render+';renderPeriod',{calendar,cfg,p:{},el,add,URL:{createObjectURL:()=>''},Blob:class{}})
  el('mode').value='custom';el('from').value='2026-09';el('to').value='2026-10';draw()
  assert.equal(prompts.length,4)
  assert.ok(prompts.every(t=>t.value.includes('01-09-2026 through 31-10-2026')))
  el('from').value='2026-10';draw()
  assert.ok(prompts.every(t=>t.value.includes('01-10-2026 through 31-10-2026')&&!t.value.includes('09-2026')))
  el('mode').value='last';draw()
  assert.ok(prompts.every(t=>t.value.includes('01-11-2026 through 30-11-2026')))
 }
 const start=script.indexOf('const reviewPrompt=')
 const chunk=script.slice(start,script.indexOf('incomplete.',start)+'incomplete.'.length+2)
 const hints=vm.runInNewContext(source+'\nhints_',{})
 const formats=vm.runInNewContext(chunk+';formats',{cfg:{hints,types:[],cats:[],assets:[]}},{timeout:1000})
 for(const [code,name] of Object.entries(hints))assert.ok(formats[0].includes(code+' = '+name),code)
 assert.equal(formats.length,4)
 for(const word of ['CCBILL','GROOM','CARDPAID','CRED alone'])assert.ok(vm.runInNewContext(chunk+';guides[0]',{cfg:{hints:{},types:[],cats:[],assets:[]}}).includes(word))
 assert.ok(formats[1].includes('Balance Additions'))
 assert.ok(script.includes("Selected period: 01-'+" + (monthly?'p':'first') + ".month+' through '+p.end"))
 for(const i of [0,3]){
  assert.equal(formats[i].includes('Use one running balance per person'),true)
  assert.equal(formats[i].includes(monthly?'last confirmed closing principal':'before the first statement'),true)
 }
 assert.equal(formats[0].includes('Leave Hint blank'),true)
 assert.equal(formats[3].includes('one row per name'),true)
}
console.log('PASS: setup and monthly reconciliation prompts')

// Run the upload listeners with fake file controls and real CSV parsing.
async function inlineChecks(monthly){
 const createElement=tag=>({tag,validity:{valid:true},dataset:{},querySelector(){return null},parentElement:{style:{}},style:{},children:[],events:{},files:[],value:'',appendChild(x){this.children.push(x)},append(x){if(typeof x!=='string')this.children.push(x)},after(x){this.next=x},replaceChildren(){this.children=[]},setAttribute(){},addEventListener(k,f){this.events[k]=f},querySelectorAll(t){return this.children.flatMap(c=>[...(c.tag===t?[c]:[]),...c.querySelectorAll(t)])}})
 const ids={},el=k=>ids[k],add=(r,t,l)=>{const e=createElement(t);e.textContent=l||'';r.append(e);return e}
 for(const k of ['asof','carry','banks','inv','loan','peopleFile','people','Payable','Receivable','num','types',...(monthly?[]:['loanBox','cats','investmentBox'])])ids[k]=createElement('div')
 const bank=add(el('banks'),'section'),name=add(bank,'input'),file=add(bank,'input')
 name.value='Demo Bank'
 const resize=()=>{el('types').replaceChildren();for(let i=0;i<+el('num').value;i++)add(el('types'),'select')}
 const run={withFailureHandler(){return this},withSuccessHandler(ok){this.ok=ok;return this},personalReviewData(data){this.ok(reviewModel_(data,{}))},vaultPreviewFile(csv,k){this.ok(vaultPreviewFile(csv,k))}}
 const boot=new Function('document','google','el','add','resize','cfg','p','read','reviewPersonal',tangibleValue_.toString()+';'+bullionValue_.toString()+';'+tangibleEditor.toString()+';return ('+inlineVault.toString()+')')
 const apply=boot({createElement,getElementById:el},{script:{run}},el,add,resize,{calendar:[{key:p.period}],from:p.period}, {key:p.period},async f=>f.files[0],new Function('document','return ('+reviewPersonal.toString()+')')({createElement}))(monthly)
 const manual=(monthly?el('inv').next.next:el('investmentBox').next).next
 const panels=manual.querySelectorAll('fieldset'),toggles=manual.querySelectorAll('input')
 assert.equal(panels.length,4)
 assert.ok(panels.every(x=>x.hidden&&x.disabled))
 toggles.forEach((c,i)=>{c.checked=true;c.onchange();assert.equal(panels[i].hidden,false);assert.ok(panels[i].querySelectorAll('input').length);c.checked=false;c.onchange();assert.ok(panels[i].hidden&&panels[i].disabled)})
 file.files=[p.banks[0].csv]
 await el('banks').events.change()
 assert.equal(el('Payable').parentElement.style.display,'none')
 assert.equal(el('Receivable').parentElement.style.display,'none')
 file.files=[p.banks[0].csv.split('\n').slice(0,5).join('\n')]
 await el('banks').events.change()
 assert.equal(el('Payable').parentElement.style.display,'none')
 assert.equal(el('Receivable').parentElement.style.display,'none')
 el('loan').files=[p.loan];await el('loan').onchange()
 if(!monthly)assert.equal(el('types').children[0].value,'Home loan')
 const origLoan=p.loan
 const gold=origLoan.split('\n')[0]+'\n01-2026,Gold1,Test,Gold loan,Demo,01-01-2026,1000,1000,9,100,100,0,0,0,920,'
 const loanFile=el('loan'),panelLoan=(el('loanBox')||loanFile).next
 loanFile.files=[gold];await loanFile.onchange()
 const draft=()=>({...p,loan:gold,types:['Gold loan'],inv:'',cats:[],banks:[{name:name.value,csv:file.files[0]}]})
 assert.throws(()=>apply(draft()),/Balance difference/)
 const added=panelLoan.querySelectorAll('input').at(-1)
 assert.equal(added.value,'')
 added.value='20';added.oninput()
 const ok=draft();apply(ok);assert.equal(parse_(ok).loans[0][14],920)
 loanFile.files=[origLoan];await loanFile.onchange()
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

vm.runInNewContext(source+'\n'+`
 const previous={period:'2026-12',fire:1000,target:10000,fund:200,reserve:600,essential:100,health:'Pending',term:'Covered',loans:[{id:'L1',name:'Car',balance:900,interest:15,regular:100,extra:0}]}
 const current={...previous,period:'2027-01',fire:1200,target:20000,fund:100,health:'Personal',loans:[{...previous.loans[0],balance:800,interest:14}]}
 const result=progressRows_(previous,current)
 const row=label=>result.find(r=>r.label===label)
 assert.equal(row('FIRE').state,'Improved')
 assert.match(row('FIRE').note,/Target changed/)
 assert.equal(row('Emergency fund').state,'Worsened')
 assert.equal(row('Loans outstanding').state,'Improved')
 assert.equal(row('Health insurance').state,'Improved')
 assert.equal(row('Term insurance').state,'Unchanged')
 assert.equal(progressRows_(previous,{...current,loans:[]}).find(r=>r.label==='Loans outstanding').state,'Review')
 assert.equal(progressRows_(null,current)[0].state,'Review')
 console.log('PASS: monthly goals, loan balances, missing history and insurance')
`,{console,assert},{timeout:5000})

vm.runInNewContext(read('src/Code.gs')+'\n'+`
 const h=samples_[1].split('\\n')[0]+',Balance Additions'
 const gold=h+'\\n01-2026,GOLD1,Gold,Gold loan,Demo,01-01-2026,10000,10000,9,500,500,0,0,0,9575,,75'
 const parseGold=loan=>parse_({...p,loan,types:['Gold loan']})
 assert.equal(vaultPreviewFile(gold,'loan').header,h)
 assert.equal(parseGold(gold).loans[0][14],9575)
 assert.throws(()=>parseGold(gold.replace(',,75',',,70')),/reconcile/)
 assert.throws(()=>parseGold(gold.replace('01-2026,GOLD','02-2026,GOLD')),/02-2026 is outside/)
 assert.throws(()=>parseGold(gold.replace('01-01-2026','01-02-2026')),/start date/)
 console.log('PASS: gold loan balance additions, range and start date')
`,{Utilities,console,assert,p})

vm.runInNewContext(source+'\n'+`
const sample='Ref,Closing Balance,Transaction Date,Narration,Withdrawal Amount,Deposit Amount\\nXX,550,02-01-2026,Tea,50,'
assert.equal(rows_(sample,0)[0].join('|'),'02-01-2026|Tea|50||550|')
assert.equal(rows_(sample.replace('02-01-2026','2026-01-02'),0)[0][0],'02-01-2026')
assert.throws(()=>rows_(sample.replace('Ref','Debit'),0),/Multiple/)
assert.throws(()=>rows_(sample.replace('Closing Balance','Other'),0),/Balance/)
for(let i=0;i<5;i++)assert.ok(extractionGuide_(i).includes(samples_[i===4?2:i].split('\\n')[0]))
console.log('PASS: mapping, ambiguity, missing columns and five guides')
`,{Utilities,assert,console})

vm.runInNewContext(source+'\n'+`
 const route=routes_([])
 for(const [name,kind] of [['Credit Card Bill','Obligation'],['Personal Grooming','Essential']]){
  assert.equal(route[name],56)
  assert.equal(behaviourFor_(name,{route}),kind)
  assert.equal(accountList_(route,'out').filter(x=>x===name).length,1)
  assert.ok(!accountList_(route,'in').includes(name))
  assert.equal(expenseMap_[name].parent,'Other expenses')
 }
 assert.equal(route['Card settlement (purchases already recorded)'],0)
 assert.equal(addTypes_({'Personal Grooming':53})['Personal Grooming'],53)
 assert.equal(behaviourFor_('Credit Card Bill',{route,extra:{'Credit Card Bill':{kind:'Lifestyle'}}}),'Lifestyle')
 console.log('PASS: default bill and grooming expenses, custom overrides and card settlement')
`,{assert,console})

vm.runInNewContext(source+'\n'+`
 const d={route:routes_([]),loans:[]}
 const match=(memo,h='',credit=false)=>propose_(['','',memo,credit?0:100,credit?100:0,0,h,'','','Review',''],d)
 assert.equal(match('CRED','CCBILL')[7],'Credit Card Bill')
 assert.equal(match('CRED','CARDPAID')[7],'Card settlement (purchases already recorded)')
 assert.equal(match('UPI','GROOM')[7],'Personal Grooming')
 assert.equal(match('UPI/HAIR CUT')[8],'Essential')
 assert.equal(match('BARBER SHOP')[7],'Personal Grooming')
 assert.equal(match('SALON')[10],'Personal Grooming')
 assert.equal(match('SALON')[7],'')
 assert.equal(match('CREDIT CARD BILL PAYMENT')[10],'Credit Card Bill')
 for(const memo of ['CREDIT CARD BILL PAYMENT','CRED','CRED BILL PAYMENT','PET GROOMING','SALON PRODUCTS'])assert.equal(match(memo)[7],'')
 assert.equal(match('CRED','CCBILL',true)[7],'')
 assert.equal(match('REFUND','GROOM',true)[10],'Check original payment / refund')
 assert.equal(merchant_(match('UPI/CRED')),'')
 console.log('PASS: bank expense hints, suggestions, refunds and duplicate protection')
`,{assert,console})

// Run the full catalogue through the actual bank CSV parser and annual projection.
vm.runInNewContext(source+'\n'+`
 const route=routes_([]),d={route,loans:[]}
 const match=(m,h='',credit=false,state=d)=>propose_(['01-01-2026','Demo Bank',m,credit?0:100,credit?100:0,0,h,'','','Review',''],state)
 assert.equal(expenseCatalogue_.length,78)
 assert.equal(Object.keys(route).filter(k=>route[k]>=44).length,78)
 const batch=['Date,Transaction Remarks,Debit,Credit,Balance,Hint']
 for(const [code,name,row,parent,kind,high,review,services] of expenseCatalogue_){
  assert.equal(hints_[code],name)
  assert.equal(route[name],row)
  assert.equal(behaviourFor_(name,d),kind)
  assert.equal(accountList_(route,'out').filter(k=>k===name).length,1)
  assert.ok(!accountList_(route,'in').includes(name))
  batch.push(['01-01-2026','Purchase '+code,100,'',10000-batch.length*100,code].join(','))
  const r=match('Purchase',code)
  assert.equal(r[7],name,code)
  assert.equal(r[9],'Auto')
  assert.equal(project_([r],[],[],route).out['2026-01'][row],100)
  assert.notEqual(match('Incoming',code,true)[7],name)
  for(const [words,auto] of [[high,true],[review,false]])if(words)for(const word of words.split('|')){
   const result=match(word)
   assert.equal(result[10],name,word)
   assert.equal(result[9],auto?'Auto':'Review',word)
  }
  if(services)for(const service of services)assert.equal(match('AUTOPAY '+service)[7],name,service)
 }
 const setup={...p,banks:[{name:'Demo Bank',csv:batch.join(String.fromCharCode(10))}],loan:'',types:[],inv:'',cats:[],selectedPeople:[],peopleCsv:''}
 const parsed=parse_(setup)
 assert.equal(parsed.banks.length,78)
 const imported=records_(parsed,'Demo')
 imported.forEach((r,i)=>assert.equal(r[7],expenseCatalogue_[i][1],r[2]))
 const old={name:p.name,role:p.role,count:imported.length,out:project_(imported,[],[],route).out,...setupRange_(setup,parsed,imported)}
 const second=batch.map((line,i)=>i?['01-02-2026','Purchase '+i,10,'',2200-i*10,expenseCatalogue_[i-1][0]].join(','):line)
 const month=monthlyBuild_(old,nextMonth_(p.period),{period:'2026-02',banks:[{name:'Demo Bank',csv:second.join(String.fromCharCode(10))}],loan:'',inv:'',peopleCsv:'',peopleFile:''})
 assert.equal(month.rows.length,78)
 assert.equal(month.pending,0)
 month.rows.forEach((r,i)=>assert.equal(r[7],expenseCatalogue_[i][1],r[2]))
 for(const [code,type] of [['EMI:EDU','Education loan'],['EMI:GOLD','Gold loan'],['EMI:OTHER','Other loan']]){
  const loan=['','ID1234','Example',type,0,0,0,0,0,100]
  const state={route:routes_([loan]),loans:[loan]}
  assert.equal(hints_[code],type)
  assert.equal(match('Payment',code,false,state)[7],'Pay Example [ID1234]')
  assert.equal(match('Payment',code,false,{...state,loans:[loan,loan]})[7],'')
  assert.equal(match('Payment',code,false,d)[7],'')
 }
 assert.equal(match('FAMILY','FAM',true)[7],'Family received')
 assert.equal(match('AIRTEL BROADBAND')[7],'Utilities • Broadband')
 assert.equal(match('NACH LIC OF INDIA')[7],'Insurance')
 assert.equal(match('HOTEL STAY')[7],'Travel • Accommodation')
 assert.equal(match('SCHOOL FEES FASTAG')[7],'')
 assert.equal(match('Unknown UPI')[10],'')
 assert.equal(match('FASTAG','',false,{...d,extra:{Custom:{word:'FASTAG'}}})[7],'Custom')
 assert.equal(match('CRED','CARDPAID')[7],'Card settlement (purchases already recorded)')
 console.log('PASS: all 78 expenses, CSV import, keywords, subscriptions, annual rows and EMI hints')
`,{Utilities,p,console,assert},{timeout:5000})

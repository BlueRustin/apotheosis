Object.assign(paths,{
 index:'M4 5h.1M4 12h.1M4 19h.1M9 5h12M9 12h12M9 19h12',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 print:'M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6z',
 upload:'M12 15V3m-5 5 5-5 5 5M4 16v5h16v-5',
 circle:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0'})
const scheme={Index:'index',Cards:'grid',Paper:'book'}
const flags={'All questions':'layers',Important:'mark',Review:'review',Unsolved:'circle',Done:'check',Archived:'archive'}
const pass=(p,f)=>f==='Archived'?!!state(p).archived:!state(p).archived&&(!f||f==='All questions'||(f==='Important'?state(p).saved:f==='Unsolved'?state(p).status!=='Done':state(p).status===f))
let view=db.view||'Index',topic='',level='',query='',sort='Default',subjects=[],chapters=[],topics=[],picked=new Set(),shown=new Map(),timer=null,exam=null,returnY=0
const $all=sel=>[...document.querySelectorAll(sel)]
const opt=(items,value,placeholder)=>'<option value="">'+placeholder+'</option>'+items.map((x,i)=>'<option value="'+i+'" '+(x===value?'selected':'')+'>'+esc(x)+'</option>').join('')
const toggle=(key,name,label,selected)=>btn(key,name,label,selected)
function clearFilters(){sourceChoice=tagChoice='';sub=chapter=topic=level=query=filter='';sort='Default';picked.clear();shown.clear()}
function browse(restore=false){
 if(exam)return
 mode='library';if(!location.hash)history.replaceState(null,'','#library');linking=false;document.body.className='catalog';main.className='library'
 $('#library').lastChild.textContent='Practice'
 subjects=unique(bank.map(p=>p.subject)).sort()
 chapters=unique(bank.filter(p=>!sub||p.subject===sub).map(p=>p.chapter)).sort()
 topics=unique(bank.filter(p=>(!sub||p.subject===sub)&&(!chapter||p.chapter===chapter)).map(p=>p.topic)).sort()
 const title=[chapter||sub,filter].filter(Boolean).join(' · ')||'All questions'
 main.innerHTML=`<div class="shelf">
 <aside class="rail"><div class="kicker">Collection</div>
 ${Object.entries(flags).map(([f,k])=>`<button data-action="lib:filter:${f}" class="${(filter||'All questions')===f?'on':''}">${icon(k)}${f}<small>${bank.filter(p=>pass(p,f)).length}</small></button>`).join('')}
 <div class="kicker">Subjects</div>
 ${subjects.map((s,i)=>`<button class="subject ${sub===s?'on':''}" data-action="lib:sub:${i}">${icon('folder')}${esc(s)}<small>${bank.filter(p=>p.subject===s&&pass(p,filter)).length}</small></button>
 ${sub===s?chapters.map((c,j)=>`<button class="branch ${chapter===c?'on':''}" data-action="lib:chap:${j}">${esc(c)}<small>${bank.filter(p=>p.subject===s&&p.chapter===c&&pass(p,filter)).length}</small></button>`).join(''):''}`).join('')}
 <div class="kicker">Data</div>
 ${btn('lib:backup','download','Backup')}${btn('lib:import','upload','Import JSON')}
 <small class="connection">${remote?'SQLite · Local':'Browser storage'}</small></aside>
 <div class="desk">
 <div class="row lead"><h2>${esc(title)}</h2>${btn('lib:menu','folder','Browse')}<button class="primary" data-action="add">${icon('plus')}New question</button></div>
 <div class="toolbar"><label class="find">${icon('search')}<input type="search" id="query" placeholder="Search questions, topics or IDs" aria-label="Search library"></label>
 <div class="switch">${Object.entries(scheme).map(([v,k])=>toggle('lib:view:'+v,k,v,v===view)).join('')}</div></div>
 <div class="facets">
 <select id="byChapter" aria-label="Chapter">${opt(chapters,chapter,'All chapters')}</select>
 <select id="byTopic" aria-label="Topic">${opt(topics,topic,'All topics')}</select>
 <select id="byLevel" aria-label="Difficulty">${opt(['Easy','Medium','Hard'],level,'Difficulty')}</select>
 <select id="bySort" aria-label="Sort">${opt(['Hard first','Unsolved first','Chapter','Newest first'],sort,'Sort')}</select>
 ${labelButton()}<button data-action="lib:clear">Reset</button></div>
 <div id="selection"></div><div id="items"></div></div></div>`
 $('#query').value=query
 let qTimer;$('#query').oninput=e=>{query=e.target.value;picked.clear();clearTimeout(qTimer);qTimer=setTimeout(paint,120)}
 for(let [id,values,change] of [
 ['byChapter',chapters,x=>{chapter=x;topic=''}],['byTopic',topics,x=>topic=x],['byLevel',['Easy','Medium','Hard'],x=>level=x],['bySort',['Hard first','Unsolved first','Chapter','Newest first'],x=>sort=x]]){
  $('#'+id).onchange=e=>{change(values[e.target.value]||'');picked.clear();browse()}
 }
 paint()
 if(restore)window.scrollTo(0,returnY);else window.scrollTo(0,0)
}
let shownCount=0,moreObserver=null
function watchMore(){const s=document.querySelector('#moreSentinel');if(!s)return;moreObserver?.disconnect();moreObserver=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;moreObserver.disconnect();const next=Math.min(shownCount+80,list.length);s.insertAdjacentHTML('beforebegin',list.slice(shownCount,next).map((p,i)=>itemHTML(p,shownCount+i)).join(''));shownCount=next;if(shownCount>=list.length)s.remove();fitMath();watchMore()},{rootMargin:'900px'});moreObserver.observe(s)}
addEventListener('beforeprint',()=>{if(shownCount<list.length){const s=document.querySelector('#moreSentinel');if(s){s.insertAdjacentHTML('beforebegin',list.slice(shownCount).map((p,i)=>itemHTML(p,shownCount+i)).join(''));s.remove();shownCount=list.length;fitMath()}}})
function paint(){
 const words=query.trim().toLowerCase().split(/\s+/)
 list=exam?exam.rows:bank.filter(p=>labelPass(p)&&pass(p,filter)&&(!sub||p.subject===sub)&&(!chapter||p.chapter===chapter)&&(!topic||p.topic===topic)&&(!level||p.level===level)&&words.every(w=>[p.id,p.subject,p.chapter,p.topic,p.prompt,p.formula,labelSearch(p)].join(' ').toLowerCase().includes(w)))
 if(!exam){
  if(sort==='Chapter')list.sort((a,b)=>a.chapter.localeCompare(b.chapter))
  if(sort==='Newest first')list.reverse()
  if(sort==='Unsolved first')list.sort((a,b)=>Number(state(a).status==='Done')-Number(state(b).status==='Done'))
  if(sort==='Hard first')list.sort((a,b)=>['Hard','Medium','Easy'].indexOf(a.level)-['Hard','Medium','Easy'].indexOf(b.level))
  selection()
 }
 $('#items').className=exam?'Paper':view
 shownCount=exam?list.length:Math.min(80,list.length)
 $('#items').innerHTML=list.slice(0,shownCount).map(itemHTML).join('')+(shownCount<list.length?'<div id="moreSentinel"></div>':'')||'<div class="empty">No matches. <button data-action="lib:clear">Clear filters</button></div>'
 fitMath();watchMore()
}
function selection(){
 const n=picked.size
 $('#selection').innerHTML=`<div class="batch"><label><input type="checkbox" aria-label="Select all" data-action="lib:all" ${n&&n===list.length?'checked':''}>${n?n+' selected':list.length+' questions'}</label>
 ${n?(filter==='Archived'?btn('lib:bulk:restore','archive','Restore'):btn('lib:tags','tag','Tags')+btn('lib:bulk:mark','mark','Important')+btn('lib:bulk:Review','review','Review')+btn('lib:bulk:Done','check','Done')+btn('lib:bulk:archive','archive','Archive')):''}
 ${list.length?btn('lib:export','download','',false,'Export filtered JSON'):''}
 ${list.length&&filter!=='Archived'?btn('lib:print','print','',false,'Print question paper')+btn('lib:exam','clock','Exam'):''}</div>`
}
const srcTag=p=>{const s=(p.source||'').toLowerCase();return s.includes('ushank')?'US':s.includes('ashu')?'AS':s.includes('exemplar')?'EX':s.includes('kvs')?'KV':s.includes('aps')?'AP':s.includes('dps')?'DP':s.includes('pyq')?'PY':s.includes('ncert')?'NC':'??'}
function itemHTML(p,i){
 const s=state(p),paper=!!exam||view==='Paper',key='lib:',z=shown.get(p.id)||{},n=z.count||0
 const number='<small class="number">'+num(i+1)+'</small>'
 const details=[p.chapter,p.topic,p.level].map(esc).join(' · ')
 const question=math(p.prompt)+(p.formula?'<div class="equation">'+math(p.formula)+'</div>':'')
 const solved=paper&&!exam&&(n||z.answer)?`<div class="working">${p.steps.slice(0,n).map((step,j)=>'<div class="step"><small>'+num(j+1)+'</small><div>'+step.split('||').map(m=>'<p>'+math(m)+'</p>').join('')+'</div></div>').join('')}${z.answer?'<div class="result"><small>Answer</small>'+math(p.answer)+'</div>':''}</div>`:''
 return `<div class="record" id="r${i}"><div class="recordTop">
 ${exam?'':`<input type="checkbox" aria-label="Select question ${i+1}" data-action="lib:pick:${i}" ${picked.has(p.id)?'checked':''}>`}
 ${number}<small class="metadata">${details}</small><small class="srcTag" title="${esc(p.source||'')}">${srcTag(p)}</small>
 ${exam?'':s.archived?btn('lib:restore:'+i,'archive','Restore'):`${btn('lib:mark:'+i,'mark','',s.saved,'Important')}${btn('lib:review:'+i,'review','',s.status==='Review','Review')}${btn('lib:done:'+i,'check','',s.status==='Done','Done')}${btn('edit'+i,'edit','',false,'Edit')}`}</div>
 ${exam||s.archived?'<div class="question">'+question+'</div>':'<button class="question" data-action="pick'+i+'">'+question+'</button>'}
 ${exam?'':labelStrip(p,'library')}
 ${solved}
 ${exam?'<textarea placeholder="Your answer" aria-label="Answer '+(i+1)+'" data-response="'+i+'"></textarea>':paper&&!s.archived?`<div class="under">${n<p.steps.length?btn('lib:step:'+i,'layers',n?'Next step':'Show steps'):''}${btn('lib:answer:'+i,'book',z.answer?'Hide answer':'Reveal answer')}${n?btn('lib:hide:'+i,'x','',false,'Collapse'):''}</div>`:''}</div>`
}
function updateRow(i){
 $('#r'+i).outerHTML=itemHTML(list[i],i);fitMath($('#r'+i))
}
function selectedRows(){return picked.size?list.filter(p=>picked.has(p.id)):list}
function download(name,data){
 const el=document.createElement('a');el.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));el.download=name+'.json';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)
}
function archiveRows(rows,status){
 if(status&&active().length<=rows.length)return alert('Keep at least one question active.')
 rows.forEach(p=>state(p).archived=status)
 pool=pool.filter(p=>!state(p).archived)
 if(!pool.length)pool=active()
 if(state(q).archived)q=pool[0]
 db.last=q.id
}
function libraryAction(a){
 const [,kind,v]=a.split(':'),p=list[Number(v)]
 if(kind==='labels')return settings()
 if(kind==='tags')return bulkTags()
 if(kind==='menu')return $('.rail').classList.toggle('show')
 if(kind==='clear')clearFilters()
 if(kind==='view'){view=db.view=v;save();return browse()}
 if(kind==='pick'){picked.has(p.id)?picked.delete(p.id):picked.add(p.id);return selection()}
 if(kind==='all'){picked=picked.size===list.length?new Set():new Set(list.map(p=>p.id));return paint()}
 if(kind==='filter'){if(v==='All questions')clearFilters();else filter=filter===v?'':v}
 if(kind==='sub'){sub=sub===subjects[v]?'':subjects[v];chapter=topic=''}
 if(kind==='chap'){chapter=chapter===chapters[v]?'':chapters[v];topic=''}
 if(kind==='export')return download('Apotheosis-questions',selectedRows())
 if(kind==='backup'){const {edits,...progress}=db;return download('Apotheosis-backup',{questions:bank,progress})}
 if(kind==='import')return $('#importFile').click()
 if(kind==='exam')return $('#examSetup').showModal()
 if(kind==='print'){
  let before=view,subset=picked.size?list:null
  view='Paper';paint();if(subset)$('#items').innerHTML=selectedRows().map(itemHTML).join('')
  window.print();view=before;paint();return
 }
 if(kind==='bulk'){
  let rows=selectedRows()
  if(v==='archive'||v==='restore')archiveRows(rows,v==='archive')
  else rows.forEach(r=>{if(v==='mark')state(r).saved=true;else state(r).status=v})
  save()
 }
 if(kind==='restore'){archiveRows([p],false);save()}
 if(['step','hide','answer'].includes(kind)){
  let z=shown.get(p.id)||{}
  if(kind==='step')z.count=(z.count||0)+1
  if(kind==='answer')z.answer=!z.answer
  shown.set(p.id,kind==='hide'?{}:z);updateRow(v)
  $('#r'+v+' .under').scrollIntoView({block:'nearest'});return
 }
 if(['mark','review','done'].includes(kind)){
  const s=state(p),status=kind==='review'?'Review':'Done'
  if(kind==='mark')s.saved=!s.saved;else s.status=s.status===status?'':status
  save();picked.delete(p.id)
  const y=window.scrollY;browse();window.scrollTo(0,y);return
 }
 picked.clear();browse()
}
function fitMath(root=document){
 requestAnimationFrame(()=>{
  const blocks=[...root.querySelectorAll('.formula,.step p,.result,.equation,.inline,.question>.katex')]
  for(const b of blocks){
   if(b.classList.contains('mathWide')){
    b.classList.remove('mathWide')
    b.removeAttribute('tabindex')
   }
   b.style.removeProperty('font-size')
  }
  const wide=blocks.filter(b=>b.clientWidth&&b.scrollWidth>b.clientWidth+4)
  for(const b of wide){
   const size=parseFloat(getComputedStyle(b).fontSize)
   b.style.fontSize=Math.min(size,Math.max(15,size*b.clientWidth/b.scrollWidth*.96))+'px'
  }
  for(const b of wide)if(b.scrollWidth>b.clientWidth+4){
   b.classList.add('mathWide')
   b.tabIndex=0
  }
 })
}
document.fonts.ready.then(()=>fitMath())
document.fonts.addEventListener('loadingdone',()=>fitMath())
addEventListener('resize',()=>fitMath())
const setup=$('#examSetup')
$('#begin').onclick=()=>{
 let mins=Number($('#minutes').value)
 if(!Number.isInteger(mins)||mins<1||mins>300)return $('#minutes').reportValidity()
 const rows=selectedRows().slice()
 if($('#randomize').checked)for(let i=rows.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[rows[i],rows[j]]=[rows[j],rows[i]]}
 setup.close()
 exam={rows,selection:{sub,chapter,filter,topic,level,sort,query,sourceChoice,tagChoice},end:Date.now()+mins*60000,answers:{}}
 runExam()
}
function storeExam(){
 sessionStorage.setItem('apotheosis.exam',JSON.stringify({...exam,rows:exam.rows.map(r=>r.id)}))
}
function runExam(){
 storeExam();mode='exam';document.body.className='catalog testing';main.className='library'
 main.innerHTML='<div class="examBar"><h2>Practice exam</h2><small id="attempted"></small><time></time><button class="primary" id="finish">Finish</button></div><div id="items"></div>'
 paint();window.scrollTo(0,0)
 const progress=()=>$('#attempted').textContent=Object.values(exam.answers).filter(t=>t.trim()).length+' / '+exam.rows.length+' attempted'
 for(const field of $all('[data-response]')){
  field.value=exam.answers[field.dataset.response]||''
  field.oninput=()=>{exam.answers[field.dataset.response]=field.value;progress();storeExam()}
 }
 progress()
 $('#finish').onclick=()=>{if(confirm('Finish this attempt and show solutions?'))finishExam()}
 function tick(){
  const s=Math.max(0,Math.ceil((exam.end-Date.now())/1000))
  $('time').textContent=num(Math.floor(s/60))+':'+num(s%60)
  if(!s)finishExam()
 }
 timer=setInterval(tick,500);tick()
}
function finishExam(){
 clearInterval(timer);timer=null
 const attempt=exam
 sessionStorage.removeItem('apotheosis.exam')
 main.innerHTML='<div class="examBar"><h2>Self-check</h2><small id="score"></small><button id="leave" class="primary">Back to library</button></div><div class="Paper">'+attempt.rows.map((r,i)=>`<div class="record"><small>${num(i+1)} · ${esc(r.topic)}</small><div class="question">${math(r.prompt)} ${math(r.formula||'')}</div><p>Your answer · ${esc(attempt.answers[i]||'Skipped')}</p><div class="result"><small>Answer</small>${math(r.answer)}</div><details><summary>Worked solution</summary>${r.steps.map((s,k)=>'<div class="step"><small>'+num(k+1)+'</small><div>'+s.split('||').map(x=>'<p>'+math(x)+'</p>').join('')+'</div></div>').join('')}</details><div class="row"><button data-grade="${i}">Correct</button><button data-retry="${i}">Review</button></div></div>`).join('')+'</div>'
 const grades={}
 const score=()=>$('#score').textContent=Object.values(grades).filter(x=>x==='Done').length+' correct · '+(attempt.rows.length-Object.keys(grades).length)+' ungraded'
 score()
 for(const b of $all('[data-grade],[data-retry]'))b.onclick=()=>{
  const i=b.dataset.grade??b.dataset.retry
  grades[i]=state(attempt.rows[i]).status=b.hasAttribute('data-grade')?'Done':'Review'
  for(const other of b.parentElement.children)other.classList.toggle('on',b===other)
  score();save()
 }
 $('#leave').onclick=()=>{if(attempt.selection)({sub,chapter,filter,topic,level,sort,query,sourceChoice,tagChoice}=attempt.selection);exam=null;picked.clear();browse();window.scrollTo(0,0)}
 fitMath();window.scrollTo(0,0)
}
$('#importFile').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 e.target.value=''
 try{
  const obj=JSON.parse((await f.text()).replace(/^\uFEFF/,'')),rows=Array.isArray(obj)?obj:obj.questions
  if(!Array.isArray(rows)||!rows.length)throw Error('Expected a JSON array with questions.')
  const seen=new Set()
  for(const r of rows){
   if(![r.id,r.subject,r.topic,r.chapter,r.answer,r.prompt].every(v=>typeof v==='string'&&v.trim())||!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,119}$/.test(r.id)||seen.has(r.id)||!['Easy','Medium','Hard'].includes(r.level)||!Array.isArray(r.steps)||!r.steps.length||!r.steps.every(s=>typeof s==='string'&&s.trim()))throw Error('Invalid or duplicate question '+r.id)
   normalizeLabels(r)
   seen.add(r.id)
   for(const s of [r.prompt,r.answer,r.formula||'',...r.steps.flatMap(x=>x.split('||'))]){
    const parts=s.split('$')
    if(!(parts.length%2))throw Error('Unmatched math delimiter in '+r.id)
    parts.forEach((m,i)=>{if(i%2)katex.renderToString(m,{trust:false,maxSize:10})})
   }
  }
  const updates=bank.filter(x=>seen.has(x.id)).length
  if(!confirm('Import '+rows.length+' questions? '+updates+' existing IDs will be updated.'+(obj.progress?' Included statuses will also be restored.':'')))return
  for(const r of rows){
   const i=bank.findIndex(p=>p.id===r.id)
   if(i>=0)bank[i]=r;else bank.push(r)
   db.edits[r.id]=r
   const st=obj.progress?.['q:'+r.id]
   if(st)db['q:'+r.id]={saved:!!st.saved,archived:!!st.archived,status:['Review','Done'].includes(st.status)?st.status:'',links:Array.isArray(st.links)?st.links.filter(x=>typeof x==='string'):[]}
  }
  if(obj.progress?.labels)db.labels=Object.fromEntries(['librarySource','libraryTags','practiceSource','practiceTags'].filter(k=>typeof obj.progress.labels[k]==='boolean').map(k=>[k,obj.progress.labels[k]]))
  if(!active().length)state(bank[0]).archived=false
  q=active().find(p=>p.id===q?.id)||active()[0];pool=q?active().filter(p=>p.subject===q.subject):[];save();clearFilters();browse()
 }catch(err){alert('Import error: '+err.message)}
}
const attempt=JSON.parse(sessionStorage.getItem('apotheosis.exam')||'null')
if(attempt&&attempt.rows.every(id=>bank.some(p=>p.id===id))){
 exam={...attempt,rows:attempt.rows.map(id=>bank.find(p=>p.id===id))}
 runExam()
}else if(location.hash==='#library')browse()
else start()

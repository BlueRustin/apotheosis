const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog'),input=$('input')
const paths={
 play:'M5 4h14v16H5z M9 9h6 M9 13h4',folder:'M2 6q0-2 2-2h6l2 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z',
 mark:'M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5z',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
 focus:'M9 4H4v5 M15 4h5v5 M4 15v5h5 M15 20h5v-5',x:'M6 6l12 12M6 18L18 6',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6',check:'M4 12l5 5L20 6',review:'M4 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 link:'M9 15l6-6M8 10l-3 3a4.24 4.24 0 0 0 6 6l3-3M10 8l3-3a4.24 4.24 0 1 1 6 6l-3 3',
 bulb:'M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zM10 21h4',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',shuffle:'M3 6h2c6 0 7 12 14 12h2m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-7q2-2 4-2h2m-3-3 3 3-3 3'}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const partRe=/\((?:i|ii|iii|iv|v|vi|a|b|c|d|e)\)(?=\s)/g
const math=s=>{const multi=(s.match(partRe)||[]).length>=2;return s.split('$').map((p,i)=>i%2?katex.renderToString(p,{throwOnError:false,trust:false,maxSize:10}):esc(p).replace(/([\s,;:.])\((i|ii|iii|iv|v|vi|a|b|c|d|e)\)\s/g,(m,pre,part)=>multi?'<span class="partBreak"></span><span class="part">('+part+')</span> ':m)).join('')}
const btn=(action,k,label='',active=false,title=label)=>`<button data-action="${action}" class="${active?'on':''}" title="${title}" aria-label="${title}">${icon(k)}${label}</button>`
Object.assign(paths,{more:'M4 12h.1M12 12h.1M20 12h.1',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',edit:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4',plus:'M5 12h14M12 5v14',archive:'M3 4h18v5H3zM5 9v11h14V9M10 13h4',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'})

let db=remote?.progress??JSON.parse(localStorage.getItem('apotheosis.v1')||localStorage.getItem('orbit.v1')||'{}')
db.edits??={}
for(let p of Object.values(db.edits)){
 let i=bank.findIndex(r=>r.id===p.id)
 if(i<0)bank.push(p);else bank[i]=p
}
const state=p=>db['q:'+p.id]??={},save=persist,num=i=>String(i).padStart(2,'0')
const active=()=>bank.filter(p=>!state(p).archived),unique=a=>[...new Set(a)]
let q=active().find(p=>p.id===db.last)||active()[0],pool=q?active().filter(p=>p.subject===q.subject):[]
let mode='practice',count=0,answer=false,sub='',chapter='',filter='',list=[],matches=[],linking=false
const rich=s=>{const multi=(s.match(partRe)||[]).length>=2;return s.split('$').map((x,i)=>i%2?'<span class="inline">'+math('$'+x+'$')+'</span>':x.split(/(\s+)/).map(w=>{const m=w.trim().match(/^\((i|ii|iii|iv|v|vi|a|b|c|d|e)\)$/);return m&&multi?'<span class="partBreak"></span><span class="word part">'+esc(w.trim())+'</span> ':w.trim()?'<span class="word">'+esc(w)+'</span>':w}).join('')).join('')}
function start(p=q,items=pool){
 mode='practice';q=p;pool=items;count=0;answer=false;if(q){db.last=q.id;save()}
 document.body.classList.remove('catalog');if(location.hash)history.replaceState(null,'',location.href.split('#')[0]);main.className='practice'
 $('#library').lastChild.textContent='Library'
 window.scrollTo(0,0);render();BlurText($('h1'))
}
function render(){
 if(!q){main.innerHTML='<article><h1>No questions yet.</h1><p class="empty">The bank is empty while the question pool is being researched. New questions will appear here as they are added.</p></article>';return}
 let s=state(q),i=pool.indexOf(q),n=q.steps.length
 document.body.classList.toggle('reading',!!count||answer)
 main.innerHTML=`<article>
 <div class="crumbs"><button data-action="subject">${esc(q.subject)}</button>${icon('next')}<button data-action="chapter">${esc(q.chapter)}</button></div>
 <h1>${rich(q.prompt)}${q.formula?'<div class="formula">'+math(q.formula)+'</div>':''}</h1>
 ${labelStrip(q,'practice')}
 <section aria-live="polite">${q.steps.slice(0,count).map((step,j)=>`<div class="step"><small>${num(j+1)}</small><div>${step.split('||').map(m=>'<p>'+math(m)+'</p>').join('')}</div></div>`).join('')}
 ${answer?'<div class="result"><small>Answer</small>'+math(q.answer)+'</div>':''}</section>
 <div class="actions">${count?btn('back','prev','',false,'Previous step'):''}
 ${count<n?`<button class="primary" data-action="step">${icon('layers')}${count?'Next step':'Show steps'}</button>`:''}
 <button data-action="answer" class="${count===n?'primary':''}">${answer?'Hide answer':'Reveal answer'}</button>
 ${count?btn('reset','x','',false,'Hide solution'):''}</div>
 </article><footer>${btn('prev','prev','',false,'Previous question')}<button data-action="jump" title="Browse questions">${num(i+1)} <span>/</span> ${num(pool.length)}</button>${btn('next','next','',false,'Next question')}<hr>${btn('save','mark','',s.saved,'Important')}${btn('done','check','',s.status==='Done','Done')}${btn('menu','more','',s.status==='Review','Manage question')}
 <div class="menu" hidden>${btn('review','review','Review',s.status==='Review')}${btn('link','link','Same method'+(s.links?.length?' ('+s.links.length+')':''))}${btn('edit','edit','Edit question')}${btn('labels','tag','Sources & tags')}${btn('shuffle','shuffle','Shuffle')}</div></footer>`
 Dock($('footer'));fitMath()
 if(pool.length===1)for(const item of document.querySelectorAll('[data-action=prev],[data-action=next],[data-action=shuffle]'))item.disabled=true
}
function rows(items,kind){
 return items.map((p,i)=>`<div class="entry"><button data-action="${kind}${i}" ${state(p).archived?'disabled':''}><small>${esc(p.chapter)} · ${esc(p.topic)} ${state(p).saved?' · Saved':''}${state(p).status?' · '+state(p).status:''}</small><span>${math(p.prompt)} ${math(p.formula||'')}</span>${linking?'<strong>'+((state(q).links||[]).includes(p.id)?'Unlink':'Link')+'</strong>':''}</button>${kind==='pick'?state(p).archived?'<button data-action="archive'+i+'">Restore</button>':btn('edit'+i,'edit','',false,'Edit')+btn('archive'+i,'archive','',false,'Archive'):''}</div>`).join('')||'<p class="empty">No matching questions.</p>'
}
const editor=$('#editor'),form=$('form')
function edit(p){
 editor.querySelector('h2').textContent=p?'Edit question':'New question'
 for(let f of form.elements)if(f.name)f.value=p?(f.name==='steps'?p.steps.join('\n'):p[f.name]||''):({subject:sub||q?.subject||'',chapter:chapter||'',topic:topic||'',level:'Medium'}[f.name]||'')
 for(let key of ['subject','chapter'])$('#'+key+'s').innerHTML=unique(bank.map(r=>r[key])).map(x=>'<option>'+esc(x)+'</option>').join('')
 labelFields(p)
 $('form p').textContent=''
 form.onsubmit=e=>{
  e.preventDefault()
  let r=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]))
  r.tags=r.tags.split(',');r.hideLabels=form.elements.hideLabels.checked
  try{normalizeLabels(r)}catch(err){$('form p').textContent=err.message;return}
  r.id=p?.id||'user-'+Date.now();r.steps=r.steps.split('\n').map(x=>x.trim()).filter(Boolean)
  try{
   if(!r.steps.length||[r.subject,r.chapter,r.topic,r.answer,r.prompt].some(x=>!x))throw Error()
   for(let x of [r.prompt,r.formula,r.answer,...r.steps.flatMap(t=>t.split('||'))]){
    let parts=x.split('$');if(parts.length%2===0)throw Error()
    parts.forEach((expr,i)=>{if(i%2)katex.renderToString(expr,{maxSize:10,trust:false})})
   }
  }catch{$('form p').textContent='Check required fields and the math between dollar signs.';return}
  db.edits[r.id]=r;if(p)bank[bank.indexOf(p)]=r;else bank.push(r)
  editor.close();shown.delete(r.id)
  if(p&&mode==='library'){
   if(q.id===p.id)q=r
   pool=pool.map(x=>x.id===p.id?r:x)
   save();browse()
  }else start(r,active().filter(t=>t.subject===r.subject))
 }
 editor.showModal()
}
function results(){
 matches=active().filter(p=>(!linking||p!==q)&&[p.subject,p.chapter,p.topic,p.prompt,p.formula,labelSearch(p)].join(' ').toLowerCase().includes(input.value.toLowerCase()))
 if(linking)matches.sort((a,b)=>Number(state(q).links?.includes(b.id)||0)-Number(state(q).links?.includes(a.id)||0))
 $('#results').innerHTML=rows(matches,'match')
}
function search(link=false){linking=link;input.placeholder=link?'Link questions using the same method':'Search topics or questions';input.value='';results();dialog.showModal();input.focus()}
input.oninput=results
dialog.onclose=()=>linking=false
$('#search').onclick=()=>search()
$('#brand').onclick=()=>start()
$('#library').onclick=()=>{if(mode==='library')return start();browse(true)}
$('#focusMode').onclick=()=>document.body.classList.toggle('quiet')
function act(a){
 if(a==='labels')return settings()
 if(a.startsWith('lib:'))return libraryAction(a)
 const s=state(q),i=pool.indexOf(q),index=Number(a.match(/\d+$/)?.[0])
 if(a==='menu'){let el=$('.menu');el.hidden=!el.hidden;return}
 if(a==='edit'||a==='add'||a.startsWith('edit'))return edit(a==='add'?null:a==='edit'?q:list[index])
 if(a.startsWith('match')){
  let p=matches[index];if(!linking){dialog.close();start(p,matches);return}
  for(let [x,y] of [[q,p],[p,q]]){let t=state(x);t.links=t.links?.includes(y.id)?t.links.filter(id=>id!==y.id):[...t.links||[],y.id]}
  save();results();render();return
 }
 if(a.startsWith('pick')){returnY=scrollY;return start(list[index],list)}
 if(['subject','chapter','jump'].includes(a)){clearFilters();sub=q.subject;chapter=a==='chapter'?q.chapter:'';return browse()}
 if(a==='prev'||a==='next'||a==='shuffle')return start(pool[(i+(a==='prev'?-1:a==='next'?1:1+Math.floor(Math.random()*(pool.length-1)))+pool.length)%pool.length])
 if(a==='link')return search(true)
 if(a==='save')s.saved=!s.saved
 if(a==='review'||a==='done'){let st=a==='done'?'Done':'Review';s.status=s.status===st?'':st}
 if(a==='step'){count=Math.min(q.steps.length,count+1);answer=false}
 if(a==='back'){count=Math.max(0,count-1);answer=false}
 if(a==='answer')answer=!answer
 if(a==='reset'){count=0;answer=false}
 save();render()
 if(['step','answer','back','reset'].includes(a)){
  let el=$('.result')||$('.step:last-child')||$('h1')
  if(!reduced.matches)el.animate([{opacity:0,filter:'blur(5px)',transform:'translateY(8px)'},{}],{duration:340})
  $('.actions').scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
 }
}
document.onclick=e=>{
 if(e.target.closest('[data-label]'))return filterLabel(decodeURIComponent(e.target.closest('[data-label]').dataset.label))
 let b=e.target.closest('[data-action]')
 if($('.menu')&&b?.dataset.action!=='menu')$('.menu').hidden=true
 if(b)act(b.dataset.action)
 if(e.target.matches('dialog'))e.target.close()
}
document.onkeydown=e=>{
 if(document.querySelector('dialog[open]')||exam||setup.open||dialog.open||editor.open||e.ctrlKey||e.metaKey||e.target.matches('select,input'))return
 if(e.key==='/'){e.preventDefault();search();return}
 if(e.key==='Escape'){document.body.classList.remove('quiet');if(mode==='library')return start();if(!$('.menu').hidden){$('.menu').hidden=true;return}}
 if(mode!=='practice'||!q)return
 let a=({ArrowRight:'next',ArrowLeft:'prev',' ':count===q.steps.length?'answer':'step',a:'answer',Escape:'reset'})[e.key]
 if(a&&!e.repeat&&!(e.key===' '&&e.target.matches('button'))){e.preventDefault();act(a)}
}

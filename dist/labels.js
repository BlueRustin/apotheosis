Object.assign(paths,{tag:'M3 3h8l10 10-8 8L3 11z M8 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2',settings:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0M17 17a2 2 0 1 0-4 0 2 2 0 1 0 4 0'})
const prefs=()=>({librarySource:true,libraryTags:true,practiceSource:false,practiceTags:false,...db.labels})
let sourceChoice='',tagChoice=''
const cleanKey=t=>(t||'').toLowerCase()
const sourceName=r=>r.source||(r.sourceUrl?new URL(r.sourceUrl).hostname:'')||r.sourceRef||''
function distinctLabels(values){
 const unique=new Map()
 for(const v of values)if(v&&!unique.has(cleanKey(v)))unique.set(cleanKey(v),v)
 return [...unique.values()].sort((a,b)=>a.localeCompare(b))
}
function labelSearch(p){return [p.source,p.sourceRef,p.sourceUrl,...p.tags||[]].join(' ')}
function labelPass(p){
 const source=cleanKey(sourceName(p)),tags=(p.tags||[]).map(cleanKey)
 return (!sourceChoice||(sourceChoice==='-'?!source:sourceChoice==='='+source))&&
  (!tagChoice||(tagChoice==='-'?!tags.length:tags.includes(tagChoice.slice(1))))
}
function labelStrip(p,where){
 const config=prefs()
 if(exam||p.hideLabels)return ''
 let html=''
 if(config[where+'Source']&&sourceName(p)){
  const text=unique([sourceName(p),p.sourceRef].filter(Boolean)).map(esc).join(' · ')
  html=p.sourceUrl&&/^https?:\/\//i.test(p.sourceUrl)?'<a target="_blank" rel="noopener noreferrer" href="'+esc(p.sourceUrl).replaceAll('"','%22')+'">'+icon('book')+text+'</a>':'<span>'+icon('book')+text+'</span>'
 }
 if(config[where+'Tags'])for(const t of p.tags||[])html+='<button type="button" data-label="'+encodeURIComponent(t)+'">#'+esc(t)+'</button>'
 return html?'<div class="labelStrip">'+html+'</div>':''
}
function filterLabel(t){
 if(exam)return
 if(mode!=='library')clearFilters()
 tagChoice=tagChoice==='='+cleanKey(t)?'':'='+cleanKey(t)
 picked.clear();browse()
}
function labelButton(){
 const count=Number(!!sourceChoice)+Number(!!tagChoice)
 return btn('lib:labels','tag','Sources & tags'+(count?' ('+count+')':''),count>0)
}
function settings(){
 const d=$('#labels'),config=prefs()
 const sources=distinctLabels(bank.map(sourceName)),tags=distinctLabels(bank.flatMap(r=>r.tags||[]))
 const control=(id,title,missing,items,key)=>'<label>'+title+'<select id="'+id+'"><option value="">All</option><option value="-">'+missing+'</option>'+items.map((item,i)=>'<option value="'+i+'">'+esc(item)+'</option>').join('')+'</select></label>'
 const toggle=(name,label)=>'<label class="check"><input type="checkbox" name="'+name+'" '+(config[name]?'checked':'')+'>'+label+'</label>'
 d.innerHTML='<div class="row"><h2>Sources & tags</h2><button aria-label="Close">'+icon('x')+'</button></div>'+
 (mode==='library'?'<div class="fields">'+control('sourceChoice','Source','Missing source',sources)+control('tagChoice','Tag','Untagged',tags)+'</div>':'')+
 '<div class="vis"><small>Show on</small><small>Source</small><small>Tags</small>'+
 ['Library','Practice'].map(view=>'<span>'+view+'</span>'+['Source','Tags'].map(k=>toggle(view.toLowerCase()+k,'<span class="sr">'+view+' '+k+'</span>')).join('')).join('')+
 '</div><small>Exams and printouts always hide sources and tags. Hidden labels stay searchable.</small><div class="row bottom"><button id="clearLabels">Reset</button><button class="primary" id="applyLabels">Apply</button></div>'
 d.querySelector('button').onclick=()=>d.close()
 function choose(id,arr,val){
  if(!$(id))return
  $(id).value=val==='-'?'-':val?String(arr.findIndex(t=>'='+cleanKey(t)===val)):''
 }
 function value(id,arr){const v=$(id).value;return v==='-'?'-':v?'='+cleanKey(arr[v]):''}
 choose('#sourceChoice',sources,sourceChoice);choose('#tagChoice',tags,tagChoice)
 $('#clearLabels').onclick=()=>{
  for(const b of d.querySelectorAll('input'))b.checked=b.name.startsWith('library')
  for(const select of d.querySelectorAll('select'))select.value=''
 }
 $('#applyLabels').onclick=()=>{
  db.labels=Object.fromEntries([...d.querySelectorAll('input')].map(b=>[b.name,b.checked]))
  if(mode==='library'){
   sourceChoice=value('#sourceChoice',sources);tagChoice=value('#tagChoice',tags);picked.clear()
  }
  d.close();save();if(mode==='library')browse();else render()
 }
 d.showModal()
}
function labelFields(p){
 const fields=form.elements
 fields.tags.value=(p?.tags||[]).join(', ')
 fields.hideLabels.checked=!!p?.hideLabels
 $('#sourceHints').innerHTML=distinctLabels(bank.map(r=>r.source)).map(t=>'<option>'+esc(t)+'</option>').join('')
 const recent=distinctLabels(bank.flatMap(r=>r.tags||[]))
 fields.tags.oninput=()=>{
  const current=fields.tags.value.split(',').map(t=>cleanKey(t.trim())),prefix=current.pop()
  const suggestions=recent.filter(t=>cleanKey(t).startsWith(prefix)&&!current.includes(cleanKey(t))&&cleanKey(t)!==prefix).slice(0,5)
  $('#tagHints').innerHTML=suggestions.map(t=>'<button type="button">'+esc(t)+'</button>').join('')
  for(const b of $('#tagHints').children)b.onclick=()=>{
   const parts=fields.tags.value.split(',');parts.pop();parts.push(b.textContent)
   fields.tags.value=parts.map(t=>t.trim()).filter(Boolean).join(', ')+', '
   fields.tags.focus();fields.tags.oninput()
  }
 }
 fields.tags.oninput()
 $('#metaFields').open=!!(p&&(sourceName(p)||p.tags?.length||p.hideLabels))
}
function bulkTags(){
 const rows=selectedRows(),d=$('#bulkTags')
 d.querySelector('h2').textContent='Edit tags · '+rows.length+' selected'
 const field=$('#batchTags');field.value='';$('#tagError').textContent=''
 $('#applyTags').onclick=()=>{
  try{
   const tags=normalizeLabels({tags:field.value.split(',')}).tags
   if(!tags.length)throw Error('Enter at least one tag.')
   const remove=$('#tagMode').value==='remove'
   const changes=rows.map(p=>normalizeLabels({...p,tags:remove?(p.tags||[]).filter(t=>!tags.some(k=>cleanKey(k)===cleanKey(t))):[...p.tags||[],...tags]}))
   const byId=new Map(changes.map(p=>[p.id,p]))
   for(let i=0;i<bank.length;i++)if(byId.has(bank[i].id))bank[i]=db.edits[bank[i].id]=byId.get(bank[i].id)
   q=byId.get(q.id)||q;pool=pool.map(p=>byId.get(p.id)||p)
   d.close();save();picked.clear();browse()
  }catch(err){$('#tagError').textContent=err.message}
 }
 d.showModal()
}

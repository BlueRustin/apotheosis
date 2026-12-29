// Shared by the standalone reader, browser import, Git validator and SQLite server.
function normalizeLabels(row){
 const clean=(s,limit,name)=>{
  if(typeof s!=='string'||s.length>limit)throw Error('Check '+name+' for '+row.id+' (max '+limit+' characters)')
  return s.trim().replace(/\s+/g,' ')
 }
 for(const name of ['source','sourceRef','sourceUrl']){
  if(row[name]===undefined)continue
  row[name]=clean(row[name],name==='sourceUrl'?2048:160,name)
  if(!row[name])delete row[name]
 }
 if(row.sourceUrl){
  let url
  try{url=new URL(row.sourceUrl)}catch{}
  if(!url||!['https:','http:'].includes(url.protocol)||url.username||url.password)throw Error('Use a valid HTTP or HTTPS source link without credentials.')
  row.sourceUrl=url.href
 }
 if(row.tags!==undefined){
  if(!Array.isArray(row.tags))throw Error('Tags must be a list for '+row.id)
  const seen=new Set()
  row.tags=row.tags.map(t=>clean(t,48,'tag').replace(/^#+/,'').trim()).filter(t=>{
   if(!t||seen.has(t.toLowerCase()))return false
   if(t.includes(','))throw Error('Separate tags instead of putting a comma inside a tag.')
   seen.add(t.toLowerCase());return true
  })
  if(row.tags.length>24)throw Error('Use up to 24 tags per question.')
 }
 if(row.hideLabels!==undefined&&typeof row.hideLabels!=='boolean')throw Error('hideLabels must be true or false.')
 return row
}
if(typeof module!=='undefined'&&module.exports)module.exports=normalizeLabels

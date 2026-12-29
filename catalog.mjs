import normalizeLabels from './dist/metadata.js'
import fs from 'node:fs'
import katex from './dist/math/katex.min.js'
export function validate(items){
 if(!Array.isArray(items)||!items.length)throw Error('Expected a nonempty array')
 const seen=new Set()
 for(const q of items){
  const {id,subject,chapter,topic,level,prompt,formula='',answer,steps}=q
  if(![id,subject,chapter,topic,prompt,answer].every(x=>typeof x==='string'&&x.trim())||
    !/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,119}$/.test(id)||seen.has(id)||!['Easy','Medium','Hard'].includes(level)||
    typeof formula!=='string'||!Array.isArray(steps)||!steps.length||!steps.every(s=>typeof s==='string'&&s.trim()))throw Error('Invalid or duplicate question '+id)
  normalizeLabels(q)
  seen.add(id)
  for(const text of [prompt,formula,answer,...steps.flatMap(s=>s.split('||'))]){
   const parts=text.split('$')
   if(parts.length%2===0)throw Error(id+' unmatched math delimiter')
   for(let i=1;i<parts.length;i+=2)katex.renderToString(parts[i],{throwOnError:true,trust:false,maxSize:10})
  }
 }
 return items
}
export function sources(){
 const items=[]
 for(const path of fs.readdirSync('questions',{recursive:true}).sort()){
  if(!path.endsWith('.json'))continue
  const subject=path.split(/[\\/]/)[0]
  for(const q of JSON.parse(fs.readFileSync('questions/'+path,'utf8').replace(/^\uFEFF/,'')))items.push({...q,subject})
 }
 return items.length?validate(items):items
}

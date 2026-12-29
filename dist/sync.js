const remote=window.serverState
let chain=Promise.resolve(),pending=0,failed=false,lastData='',sentEdits={}
function notifySync(message){
 let n=document.querySelector('#sync')
 n.hidden=false;n.textContent=message
}
function persist(){
 if(!remote){
  try{localStorage.setItem('apotheosis.v1',JSON.stringify(db))}catch{notifySync('Local storage full. Export a backup before closing.')}
  return
 }
 const {edits,...progress}=db
 const changes=Object.values(edits).filter(r=>sentEdits[r.id]!==r)
 const body=JSON.stringify(progress)
 if(body===lastData&&!changes.length)return
 lastData=body;sentEdits={...edits};pending++
 chain=chain.then(async()=>{
  if(failed)return
  const response=await fetch('/api/save',{method:'POST',headers:{'Content-Type':'application/json','X-Apotheosis':'1'},keepalive:body.length<18000&&changes.length===0,body:JSON.stringify({revision:remote.revision,questions:changes,progress:JSON.parse(body)})})
  if(!response.ok)throw Error()
  remote.revision=(await response.json()).revision
 }).catch(()=>{failed=true;notifySync('Changes not synced. Export a backup before reloading to get the latest data.')}).finally(()=>pending--)
}
if(remote){
 addEventListener('beforeunload',e=>{if(pending||failed){e.preventDefault();e.returnValue=true}})
 setInterval(async()=>{
  if(pending||failed||document.hidden)return
  try{
   const {revision}=await (await fetch('/api/revision')).json()
   if(!pending&&revision!==remote.revision){
    if(!document.querySelector('dialog[open]')&&mode==='library'&&!timer&&!query&&!picked.size&&!shown.size)location.reload()
    else notifySync('Question bank updated. Reload before making changes.')
   }
  }catch{notifySync('Database offline. Reconnect before editing.')}
 },10000)
}

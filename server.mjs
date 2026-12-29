import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import {spawn} from 'node:child_process'
import http from 'node:http'
import {extname} from 'node:path'
import {validate,sources} from './catalog.mjs'
const [cmd='serve',file]=process.argv.slice(2)
const db=new DatabaseSync(process.env.APOTHEOSIS_DB||'apotheosis.sqlite')
db.exec(`PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS questions(id TEXT PRIMARY KEY, body TEXT NOT NULL, seed TEXT); CREATE TABLE IF NOT EXISTS settings(id INTEGER PRIMARY KEY, revision INTEGER, progress TEXT); INSERT OR IGNORE INTO settings VALUES(1,0,'{}')`)
const meta=()=>db.prepare('SELECT * FROM settings WHERE id=1').get()
const items=()=>db.prepare('SELECT body FROM questions ORDER BY rowid').all().map(r=>JSON.parse(r.body))
const get=db.prepare('SELECT body,seed FROM questions WHERE id=?')
const up=db.prepare('INSERT INTO questions VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET body=excluded.body,seed=excluded.seed')
function write(rows,origin,progress,revision){
 if(origin!=='labels'&&rows.length)validate(rows)
 db.exec('BEGIN IMMEDIATE')
 try{
  const m=meta()
  if(origin==='browser'&&revision!==m.revision)throw Error('Conflict')
  if(origin==='labels'){
   if(!Array.isArray(rows)||!rows.length)throw Error('Expected an array of label edits')
   rows=validate(rows.map(patch=>{
    if(!patch||typeof patch.id!=='string'||Object.keys(patch).some(k=>!['id','source','sourceRef','sourceUrl','tags','hideLabels'].includes(k)))throw Error('Expected an ID and label fields only')
    const old=get.get(patch.id)
    if(!old)throw Error('Unknown question '+patch.id)
    return {...JSON.parse(old.body),...patch}
   }))
  }
  let changed=0
  for(const row of rows){
   const old=get.get(row.id),body=JSON.stringify(row)
   if(old?.body===body)continue
   if(origin==='seed'&&old){
    if(old.seed!==body&&old.body!==old.seed)console.warn('Preserving local edit',row.id)
    if(old.seed===body||old.body!==old.seed)continue
   }
   up.run(row.id,body,origin==='seed'?body:old?.seed??null);changed++
  }
  const next=progress===undefined?m.progress:JSON.stringify(progress)
  if(changed||next!==m.progress)db.prepare('UPDATE settings SET revision=revision+1,progress=? WHERE id=1').run(next)
  const rev=meta().revision
  db.exec('COMMIT')
  return {revision:rev,changed}
 }catch(e){db.exec('ROLLBACK');throw e}
}
if(cmd==='serve'||cmd==='sync'||!db.prepare('SELECT 1 FROM questions LIMIT 1').get())write(sources(),'seed')
if(cmd==='labels'){
 console.log(write(JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')),'labels'))
}else if(cmd==='import'){
 const batch=validate(JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')))
 console.log(write(batch,'agent'))
}else if(cmd==='export'){
 fs.writeFileSync(file,JSON.stringify(items(),null,2),{flag:'wx'})
}else if(cmd==='sync')console.log(items().length,'questions in database')
else if(cmd==='serve'){
 const port=Number(process.env.PORT||4173),host='127.0.0.1:'+port
 const mime={'.js':'application/javascript','.css':'text/css','.html':'text/html','.woff2':'font/woff2'}
 const allowed=new Set(fs.readdirSync('dist',{recursive:true}).map(p=>'/'+p.replaceAll('\\','/')).filter(p=>mime[extname(p)]))
 http.createServer(async(req,res)=>{
  function send(code,data,type='application/json'){
   res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','X-Frame-Options':'DENY'})
   res.end(type==='application/json'?JSON.stringify(data):data)
  }
  try{
   if(req.headers.host!==host||(req.headers.origin&&req.headers.origin!=='http://'+host))return send(403,{error:'Local requests only'})
   const path=req.url.split('?')[0].replace(/^\/$/,'/index.html')
   if(req.method==='POST'&&path==='/api/save'&&req.headers['content-type']==='application/json'&&req.headers['x-apotheosis']==='1'){
    let chunks=[],size=0
    for await(const buf of req){size+=buf.length;if(size>1e7)return send(413,{});chunks.push(buf)}
    const {questions,progress,revision}=JSON.parse(Buffer.concat(chunks))
    if(!Array.isArray(questions)||!progress||typeof progress!=='object'||Array.isArray(progress))throw Error('Invalid batch')
    return send(200,write(questions,'browser',progress,revision))
   }
   if(req.method!=='GET')return send(405,{})
   if(path==='/api/revision')return send(200,{revision:meta().revision})
   if(path==='/bank.js'||path==='/api/questions'){
    db.exec('BEGIN')
    const {revision,progress}=meta(),questions=items()
    db.exec('COMMIT')
    if(path==='/api/questions')return send(200,{revision,questions})
    return send(200,'const bank='+JSON.stringify(questions)+';window.serverState={revision:'+revision+',progress:JSON.parse('+JSON.stringify(progress)+')};',mime['.js'])
   }
   if(!allowed.has(path))return send(404,{})
   send(200,fs.readFileSync('dist'+path),mime[extname(path)])
  }catch(e){send(e.message==='Conflict'?409:400,{error:e.message})}
 }).listen(port,'127.0.0.1',()=>{
  console.log('Apotheosis on http://'+host)
  if(process.argv.includes('--open')&&process.platform==='win32')spawn('explorer.exe',['http://'+host+'/#library'],{windowsHide:true}).unref()
 })
}else throw Error('Use serve, sync, import <file>, labels <file>, or export <file>')


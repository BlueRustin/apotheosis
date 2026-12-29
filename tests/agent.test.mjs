import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
import {sources} from '../catalog.mjs'
test('validated upserts are atomic and survive seed sync',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'apotheosis-test-'))
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}))
 const run=(...args)=>spawnSync(process.execPath,['server.mjs',...args],{env:{...process.env,APOTHEOSIS_DB:path.join(dir,'test.sqlite')},encoding:'utf8'})
 const batch=path.join(dir,'batch.json')
 const file=path.join(dir,'export.json')
 const rows=sources()
 const sample={id:'test-sample',subject:'Mathematics',chapter:'Test',topic:'Temporary',level:'Easy',prompt:'Temporary test edit',steps:['One step.'],answer:'Done'}
 fs.writeFileSync(batch,JSON.stringify([sample,{...sample,id:'test-only'}]))
 assert.equal(run('import',batch).status,0)
 fs.writeFileSync(batch,JSON.stringify([{...sample,prompt:'should not persist'},{...sample,id:'bad',steps:[]}]))
 assert.notEqual(run('import',batch).status,0)
 fs.writeFileSync(batch,JSON.stringify([{id:sample.id,source:'Book',tags:[' Alpha ','#alpha','Beta'],hideLabels:true}]))
 assert.equal(run('labels',batch).status,0)
 fs.writeFileSync(batch,JSON.stringify([{id:sample.id,source:'Rejected'},{id:'test-only',sourceUrl:'javascript:alert(1)'}]))
 assert.notEqual(run('labels',batch).status,0)
 fs.writeFileSync(batch,JSON.stringify([{id:sample.id,prompt:'Should fail'}]))
 assert.notEqual(run('labels',batch).status,0)
 assert.equal(run('sync').status,0)
 assert.equal(run('export',file).status,0)
 const output=JSON.parse(fs.readFileSync(file,'utf8'))
 const record=output.find(r=>r.id===sample.id)
 assert.deepEqual(record.tags,['Alpha','Beta'])
 assert.equal(record.source,'Book')
 assert.equal(record.hideLabels,true)
 assert.equal(output.length,rows.length+2)
 assert.equal(output.find(q=>q.id===sample.id).prompt,sample.prompt)
})

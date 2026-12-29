import { sources } from './catalog.mjs'
import fs from 'node:fs'
const items=sources()
fs.writeFileSync('dist/bank.js','const bank='+JSON.stringify(items,null,2).replaceAll('<','\\u003c'))
console.log(items.length+' questions checked')

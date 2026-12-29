import {test} from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {readFile} from 'node:fs/promises'
import {start} from '../scripts/dev.mjs'
import {db} from '../scripts/runtime.mjs'
import {recipes} from '../public/js/model.js'
test('Live catalogue, editor updates, media uploads and conflicts',async t=>{
 const server=start(0)
 await once(server,'listening')
 t.after(async()=>{server.close();await db.close()})
 const base='http://127.0.0.1:'+server.address().port
 const api=(path,data,headers={})=>fetch(base+'/api/'+path,data?{method:'POST',body:JSON.stringify(data),headers:{origin:base,'content-type':'application/json','x-freshbite':'1',...headers}}:undefined)
 const state=await (await api('catalog')).json()
 assert.deepEqual(state.data.recipes,recipes)
 assert.equal(state.data.recipes.length,22)
 assert.equal(state.data.recipes.filter(r=>r.local).length,9)
 assert.ok(recipes.every(r=>Number.isSafeInteger(r.cost)&&r.cost>0))
 assert.equal((await api('admin/catalog',state,{'x-freshbite':'0'})).status,403)
 const invalid=structuredClone(state)
 invalid.data.recipes[0].cost=-1
 assert.equal((await api('admin/catalog',invalid)).status,400)
 const archived=structuredClone(state)
 archived.data.recipes.find(r=>r.id==='salmon').archived=true
 assert.equal((await api('admin/catalog',archived)).status,400)
 const form=new FormData()
 form.append('file',new Blob([await readFile('public/assets/karahi.webp')],{type:'image/webp'}),'karahi.webp')
 const uploaded=await fetch(base+'/api/admin/upload',{method:'POST',body:form,headers:{origin:base,'x-freshbite':'1'}})
 assert.equal(uploaded.status,200)
 const {path}=await uploaded.json()
 const photo=await fetch(base+path)
 assert.equal(photo.headers.get('content-type'),'image/webp')
 assert.deepEqual(Buffer.from(await photo.arrayBuffer()),await readFile('public/assets/karahi.webp'))
 const row=state.data.recipes.find(r=>r.id==='karahi')
 row.custom=path
 row.cost=499
 assert.equal((await api('admin/catalog',state)).status,200)
 assert.equal((await api('admin/catalog',state)).status,409)
 const actual=await (await api('catalog')).json()
 assert.equal(actual.data.recipes.find(r=>r.id==='karahi').cost,499)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { addGroceries, dateKey, defaultState, esc, format, key, loadState, matches, recipes, recipe } from '../public/js/model.js'
import { discover, emptySearch, filters } from '../public/js/discover.js'
import { planner } from '../public/js/planner.js'
import { assetPath } from '../scripts/serve.mjs'
import { readFileSync } from 'node:fs'

test('search combines words in ingredients and title in any order', () => {
  assert.ok(matches(recipe('salmon'),{query:'  GarLic    AsParagus '}))
  assert.equal(matches(recipe('salmon'),{query:'salmon raspberry'}),false)
  assert.equal(recipes.filter(r=>matches(r,{query:'    '})).length,recipes.length)
})

test('diet, category and elapsed time filters all apply', () => {
  const choices={type:'Dessert',minutes:15,diet:['Vegan','Gluten-free']}
  const ids=recipes.filter(r=>matches(r,choices)).map(r=>r.id)
  assert.ok(ids.includes('mousse'))
  assert.ok(!ids.includes('apples'))
  assert.equal(matches(recipe('salmon'),{diet:['Gluten-free','Vegan']}),false)
  assert.ok(matches(recipe('salmon'),{minutes:30}))
})

test('an active vegan filter removes the unfiltered featured recipe and collection', () => {
  const root={querySelector(){return null},querySelectorAll(){return []}}
  filters.diet=['Vegan']
  try {
    discover(root,{route:'discover',card:r=>r.id})
    assert.match(root.innerHTML,/mousse/)
    assert.doesNotMatch(root.innerHTML,/featured|collection-banner|salmon/)
    assert.match(root.innerHTML,/Vegan/)
  } finally { Object.assign(filters,emptySearch()) }
})

test('shopping combines equivalent ingredients across dishes and avoids duplicate unchecked entries', () => {
  const list=[]
  const meals=[{id:'salmon',servings:2},{id:'pasta',servings:1},{id:'salmon',servings:1}]
  const n=addGroceries(list,meals)
  assert.ok(n>0)
  assert.equal(list.length,n)
  assert.ok(list.find(i=>i.name==='Salmon fillet · 450 g'))
  assert.ok(list.find(i=>i.name==='Garlic · 4 cloves'))
  assert.equal(addGroceries(list,meals),0)
  list[0].checked=true
  assert.equal(addGroceries(list,meals),1)
  assert.equal(list[0].name,list.at(-1).name)
  assert.equal(list.at(-1).checked,false)
  assert.notEqual(list[0].id,list.at(-1).id)
})

test('amounts use compact numbers and the correct units', () => {
  assert.equal(format(0.1+0.2,'g'),'0.3 g')
  assert.equal(format(2,'pinch'),'2 pinches')
  assert.equal(format(1,'cloves'),'1 clove')
  assert.equal(format(1.5,''),'1.5')
})

test('opening a planned meal conveys its serving count to the detail action', () => {
  const date='2026-12-29'
  const state=defaultState('Casey','',false)
  state.plan[date]=[{id:'salmon',servings:3}]
  const root={addEventListener(){},querySelector(){return null}}
  planner(root,{id:date,today:()=>date,dateKey,state,recipe,recipes,esc,image:()=>'',icon:()=>''})
  assert.match(root.innerHTML,/data-go="detail" data-id="salmon" data-servings="3"/)
  assert.match(root.innerHTML,/1260 kcal/)
})

test('real local profile starts empty and restores saved entries', () => {
  const profile=defaultState('Sam','',false)
  assert.deepEqual(profile.favorites,[])
  assert.deepEqual(profile.items,[])
  assert.deepEqual(profile.logs,{})
  assert.deepEqual(profile.plan,{})
  profile.favorites.push('salad')
  profile.plan['2027-01-03']=[{id:'salad',servings:3}]
  addGroceries(profile.items,profile.plan['2027-01-03'])
  const saved=new Map([[key,JSON.stringify(profile)]])
  assert.deepEqual(loadState({getItem:k=>saved.get(k)}),profile)
})

test('storage handles unreadable data and removes old recipe references', () => {
  for(const broken of [undefined,{getItem:()=>'{bad'},{getItem:()=>{throw Error()}}]){
    assert.ok(loadState(broken).profile.isDemo)
  }
  const saved=defaultState('Robin','',false)
  saved.favorites=['toast','toast','old']
  saved.plan['2027-02-02']=[{id:'old',servings:1}]
  saved.logs['2027-02-02']=[{id:'toast',servings:-1},{id:'toast',servings:.5}]
  const result=loadState({getItem:()=>JSON.stringify(saved)})
  assert.deepEqual(result.favorites,['toast'])
  assert.deepEqual(result.plan,{})
  assert.deepEqual(result.logs['2027-02-02'],[{id:'toast',servings:.5}])
})

test('local calendar keys use local dates at both ends of a day', () => {
  for(const hour of [0,23])assert.equal(dateKey(new Date(2028,1,29,hour,59)),'2028-02-29')
})

test('text inserted into markup escapes tag and attribute delimiters', () => {
  assert.equal(esc('<b>"A" & B</b>'), '&lt;b&gt;&quot;A&quot; &amp; B&lt;/b&gt;')
  assert.equal(esc("'"),'&#39;')
})

test('the local server can resolve each entry asset and app icon', async () => {
  const html=readFileSync(await assetPath('/'),'utf8')
  const manifest=JSON.parse(readFileSync(await assetPath('/manifest.webmanifest'),'utf8'))
  const refs=Array.from(html.matchAll(/(?:href|src)="([^"#]+)"/g),m=>m[1])
  refs.push(...manifest.icons.map(i=>i.src),'assets/profile.webp','assets/fonts/dm-sans-400.woff2')
  for(const path of refs)assert.ok(await assetPath('/'+path),path)
  assert.equal(await assetPath('/../package.json'),null)
})

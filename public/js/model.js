import { breakfast } from './breakfast.js'
import { lunch } from './lunch.js'
import { dinner } from './dinner.js'
import { dessert } from './dessert.js'

import {pakistan} from './pakistan.js'
const order = ['salad','pasta','biryani','yogurt','karahi','toast','chaat','pancakes','salmon','quinoa','mousse','chicken','soup','greek','chia','apples','omelette','daal','paratha','kheer','palak','lassi']
const budgets={salad:480,pasta:310,yogurt:350,toast:390,salmon:1750,pancakes:160,quinoa:370,mousse:260,chicken:445,soup:190,greek:285,chia:240,apples:175}
const catalog=[...breakfast,...lunch,...dinner,...dessert,...pakistan].sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id)).map(r=>({...r,local:!!r.local,cost:r.cost||budgets[r.id],photo:r.id,custom:'',archived:false}))
export const recipes = [...catalog]
export const settings = {
  brand:'FreshBite', accent:'#287444',motion:true,
  headline:'Popular recipes',collection:'Pakistani favorites',
  seasonal:'Cozy seasonal recipes',seasonalText:'Warming soups, crisp apples and weeknight bowls.',
  feature:['salmon','pasta','soup'],labels:['Recipe of the day','Weeknight favorite','Seasonal pick'],
  season:['soup','apples','quinoa','chicken','daal','kheer']
}
export function useCatalog(data){
  if(!data?.recipes?.length || !data.settings?.feature?.length)throw Error('No recipes')
  catalog.splice(0, catalog.length,...data.recipes)
  recipes.splice(0,recipes.length,...catalog.filter(r=>!r.archived))
  Object.assign(settings,data.settings)
}
export const recipe=id=>catalog.find(r=>r.id===id)
export const asset=path=>globalThis.freshFiles?.[path]||path
export const image=id=>{const r=recipe(id);return asset(r.custom||'assets/'+r.photo+'.webp')}
export const money=value=>'PKR '+Math.round(value).toLocaleString('en-US')
export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]))
const units = [['clove','cloves'],['pinch','pinches'],['leaf','leaves'],['small slice','small slices']]
export function unitLabel(unit,n){
  const forms=units.find(pair=>pair.includes(unit))
  return forms?forms[n>1?1:0]:unit
}
export function format(n,unit=''){
  const amount=Math.round(n*100)/100
  return (amount+' '+unitLabel(unit,amount)).trim()
}
export const dateKey = d => [d.getFullYear(), d.getMonth()+1, d.getDate()].map((n,i)=>String(n).padStart(i?2:4,'0')).join('-')
export const today = () => dateKey(new Date())
export const key = 'freshbite-data-v1'
export const makeId = () => globalThis.crypto?.randomUUID?.() || (Date.now() + '-' + Math.random())
export const types = ['Breakfast','Lunch','Dinner','Dessert']
export const diets = ['Vegetarian','Vegan','Gluten-free','Low-carb']
export function defaultState(name='Ayesha Khan', email='', demo=true){
  const state={profile:{name,email,goal:1800,isDemo:demo},favorites:[],plan:{},items:[],logs:{},notifications:true,seen:''}
  if(!demo) return state
  state.favorites = ['toast','yogurt','karahi']
  const add = id => ({id,servings:1})
  const now=new Date()
  for(const [i,id] of ['salad','biryani','quinoa','pasta','karahi'].entries()){
    const d=new Date(now)
    d.setDate(d.getDate()-(d.getDay()+6)%7+i)
    state.plan[dateKey(d)]=[add(id)]
  }
  state.items=['Chicken breast','Avocado','Cherry tomatoes','Spinach','Greek yogurt','Quinoa'].map((name,i)=>({id:makeId(),name,checked:i<2}))
  state.logs[today()]=['yogurt','salad','pasta'].map(add)
  return state
}

export function loadState(storage) {
  try {
    const result=JSON.parse(storage.getItem(key))
    if(typeof result?.profile?.name !== 'string' || !Number.isFinite(result.profile.goal)) return defaultState()
    result.favorites=[...new Set(result.favorites.filter(id=>recipe(id)))]
    result.items=result.items.filter(item=>typeof item?.name==='string'&&typeof item.id==='string')
    for(const group of [result.plan,result.logs]) {
      for(const [date, entries] of Object.entries(group)){
        const valid=entries.filter(e=>recipe(e?.id)&&Number.isFinite(e.servings)&&e.servings>0)
        if(valid.length)group[date]=valid
        else delete group[date]
      }
    }
    return result
  }catch{ return defaultState() }
}

export function matches(r,{query='',type='',diet=[],minutes=0}={}){
  const text=[r.name,r.type,...r.tags,r.local?'Pakistani Pakistan desi':'',...r.ingredients.map(i=>i.name)].join(' ').toLowerCase()
  return (!type || r.type===type) && (!minutes || r.minutes<=minutes) &&
    diet.every(tag=>r.tags.includes(tag)) &&
    query.trim().toLowerCase().split(/\s+/).every(part=>text.includes(part))
}

export function addGroceries(items, meals){
  const amounts=new Map()
  for(const {id,servings} of meals){
    for(const {qty,unit,name} of recipe(id).ingredients) {
      const key = name.toLowerCase()+'|'+unitLabel(unit,1)
      const amount=(amounts.get(key)?.qty||0)+qty*servings
      amounts.set(key,{name,unit,qty:amount})
    }
  }
  let count=0
  for(const {qty,unit,name} of amounts.values()){
    const label = name+' · '+format(qty,unit)
    if(items.some(item=>item.name===label&&!item.checked)) continue
    items.push({id:makeId(),name:label,checked:false})
    count++
  }
  return count
}

import { asset, settings as brandSettings, recipes, recipe, image, format, esc, loadState, key, defaultState, today, dateKey, addGroceries } from './model.js'
import { icon } from './icons.js'
import { discover, card, filters, emptySearch } from './discover.js'
import { detail } from './detail.js'
import { planner } from './planner.js'
import { nutrition, summarize } from './nutrition.js'
import { shopping } from './shopping.js'
import { cook } from './cook.js'
import { profile, settings, intro, welcome, signup } from './profile.js'

const views={discover,recipes:discover,local:discover,seasonal:discover,favorites:discover,detail,planner,nutrition,shopping,cook,profile,settings,intro,welcome,signup}
const names={discover:'Discover',recipes:'Recipes',planner:'Meal plan',shopping:'Shopping list',favorites:'Favorites',nutrition:'Nutrition',local:'Pakistani recipes',seasonal:'Seasonal',settings:'Settings',profile:'Profile',intro:'Welcome',welcome:'Welcome',signup:'Create profile'}
const primary=[['discover','compass'],['recipes','book'],['planner','calendar'],['shopping','cart'],['favorites','heart'],['nutrition','chart']]
const $=s=>document.querySelector(s)
const sidebar=$('#sidebar')
const main=$('#main')
const topbar=$('#topbar')
const bottom=$('#bottom')
const brandName=esc(brandSettings.brand)
const brandMark='<img src="'+asset('assets/logo.svg')+'" alt="">'+(brandName==='FreshBite'?'Fresh<span>Bite</span>':brandName)
const profileImage=asset('assets/profile.webp')
let storage
try{storage=window.localStorage}catch{}
const state=loadState(storage)
let route, id, cleanup, toastTimer, ctx, root
const amounts=Object.create(null)
const plain=['welcome','intro','signup']
const searchable=['discover','recipes']
const front=['discover','recipes','favorites','seasonal','local']
const changeServings=(id,n)=>{amounts[id]=n}

function save(){
  try{ storage?.setItem(key,JSON.stringify(state)) }
  catch{ storage=null }
  updateShell()
}
function toast(message){
  const note=$('#toast')
  note.textContent=message
  note.classList.add('visible')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>note.classList.remove('visible'),2600)
}
function dialog(html) {
  const d=document.createElement('dialog')
  d.className='sheet'
  d.innerHTML=`<button class="dialog-x icon-btn" aria-label="Close">${icon('close')}</button>${html}`
  const heading=d.querySelector('h2')
  if(heading) { heading.id='dialog-title'; d.setAttribute('aria-labelledby',heading.id) }
  document.body.append(d)
  d.querySelector('.dialog-x').onclick=()=>d.close()
  d.addEventListener('click',e=>{
    const rect=d.getBoundingClientRect()
    if(e.target===d && (e.clientX<rect.left||e.clientY<rect.top||e.clientX>rect.right||e.clientY>rect.bottom)) d.close()
  })
  d.addEventListener('close',()=>d.remove(),{once:true})
  d.showModal()
  return d
}
function plan(id,servings=1){
  const d=dialog(`<h2>Add to meal plan</h2>
    <form class="plan-form"><p>${esc(recipe(id).name)}</p>
    <label>Day<input type="date" name="day" value="${today()}" min="0001-01-01" max="9999-12-31" required></label>
    <label>Servings<input type="number" name="amount" min="1" max="12" required value="${servings}"></label>
    <button class="btn" type="submit">Add meal</button></form>`)
  d.querySelector('form').onsubmit=e=>{
    e.preventDefault()
    const {day,amount}=e.currentTarget.elements
    const entries=state.plan[day.value]??=[]
    entries.push({id,servings:Number(amount.value)})
    save()
    d.close()
    go('planner',day.value)
    toast('Meal added to your plan')
  }
}
function log(id,servings=1){
  const entries=state.logs[today()]??=[]
  entries.push({id,servings})
  save()
  toast('Meal logged for today')
}
function addItems(meals){
  const n=addGroceries(state.items,meals)
  save()
  return n
}
function favorite(id){
  const saved=state.favorites.includes(id)
  state.favorites=saved?state.favorites.filter(f=>f!==id):[id,...state.favorites]
  save()
  document.querySelectorAll('[data-fav="'+id+'"]').forEach(b=>{
    b.setAttribute('aria-pressed',String(!saved))
    b.title=saved?'Add to favorites':'Remove from favorites'
  })
  toast(saved?'Removed from favorites':'Saved to favorites')
  if(route==='favorites')refresh()
}
function newProfile(name,email){
  Object.assign(state,defaultState(name,email,false))
  for(const id in amounts)delete amounts[id]
}
function navButton(name,symbol,label=names[name]){
  return `<button data-go="${name}" aria-label="${label}" title="${label}" ${route===name?'aria-current="page"':''}>${icon(symbol,21)}<span>${label}</span></button>`
}
function notifications(){
  const meals=state.plan[today()]||[]
  const remaining=state.items.filter(i=>!i.checked).length
  state.seen=today()
  save()
  const messages=state.notifications?
    `<div class="alerts">
    <button data-go="planner" data-id="${today()}">${icon('calendar')}<span><b>Today’s plan</b>${meals.length?meals.map(m=>esc(recipe(m.id).name)).join(', '):'No meals planned yet.'}</span></button>
    <button data-go="shopping">${icon('cart')}<span><b>Shopping list</b>${remaining?remaining+' item'+(remaining===1?'':'s')+' left to buy.':'Everything is checked off.'}</span></button>
    </div>`:'<p class="dialog-body">You’ve switched off in-app notifications.</p>'
  dialog(`<h2>Notifications</h2>${messages}<button class="text-link" data-go="settings">Manage notifications</button>`)
}
function accountMenu(){
  dialog(`<h2>${esc(state.profile.name)}</h2><nav class="account-menu">
    ${navButton('profile','user','My profile')}${navButton('favorites','heart')}${navButton('nutrition','chart')}${navButton('local','bowl','Pakistani recipes')}${navButton('seasonal','leaf','Seasonal recipes')}${navButton('settings','settings')}${navButton('welcome','chef','Welcome tour')}</nav>`)
}
function renderShell(){
  document.body.classList.toggle('tour',plain.includes(route))
  document.body.dataset.route=route
  if(plain.includes(route))return
  sidebar.innerHTML=`<button data-go="discover" class="brand" aria-label="${brandName} home">${brandMark}</button>
    <nav aria-label="Recipes and plans">${primary.map(([key,symbol])=>navButton(key,symbol)).join('')}
    </nav>
    <nav aria-label="Collections" class="collections"><small>Collections</small>${navButton('local','bowl','Pakistani picks')}${navButton('seasonal','leaf','Seasonal picks')}</nav>
    <div class="side-bottom"><button class="cal-widget" data-go="nutrition"></button>
    <nav>${navButton('settings','settings')}</nav></div>`
  bottom.innerHTML=[['discover','home','Home'],['recipes','book','Recipes'],['planner','calendar','Plan'],['shopping','cart','List'],['profile','user','Profile']].map(v=>navButton(...v)).join('')
  topbar.innerHTML=`<div class="heading">${front.includes(route)?'<h1>'+names[route]+'</h1><button class="mobile-brand" data-go="discover">'+brandMark+'</button>':'<button class="mini-home" data-go="discover">'+brandMark+'</button>'}</div>
    <form role="search" class="search-field">${icon('search',20)}
      <input type="search" placeholder="Search recipes or ingredients..." aria-label="Search recipes or ingredients" maxlength="100" autocomplete="off"><kbd aria-hidden="true">/</kbd>
    </form>
    <div class="account-actions"><button class="icon-btn alert-btn" aria-label="Notifications">${icon('bell',23)}</button>
      <button class="account" aria-label="Open profile menu" aria-haspopup="dialog"><span class="avatar"></span><b></b>${icon('down',17)}</button>
    </div>`
  updateShell()
  const field=topbar.querySelector('input')
  if(searchable.includes(route))field.value=filters.query
  const search=()=>{
    if(!searchable.includes(route)){
      const query=field.value
      go('recipes',null,{query})
      const next=topbar.querySelector('input')
      next.focus({preventScroll:true})
      return
    }
    filters.query=field.value
    updateHistory()
    refresh()
    window.scrollTo(0,0)
  }
  if(matchMedia('(max-width:360px)').matches)field.placeholder='Search recipes...'
  field.oninput=search
  field.form.onsubmit=e=>{e.preventDefault();search();field.blur()}
  topbar.querySelector('.alert-btn').onclick=notifications
  topbar.querySelector('.account').onclick=accountMenu
}
function updateShell(){
  if(!$('.cal-widget'))return
  const {goal,name,isDemo}=state.profile
  const {kcal,fill}=summarize(state.logs[today()]||[],recipe,goal)
  const fmt=n=>Math.round(n).toLocaleString('en-US')
  const counter=document.querySelector('#sidebar [data-go="shopping"]')
  if(counter){
    counter.querySelector('.count')?.remove()
    const amount=state.items.filter(i=>!i.checked).length
    if(amount)counter.insertAdjacentHTML('beforeend','<i class="count">'+amount+'</i>')
  }
  $('.cal-widget').innerHTML=`<strong>Today’s nutrition</strong>
    <span class="kcal-ring" style="--pct:${fill}%"><span>${icon('flame',20)}<b>${fmt(kcal)}</b>kcal</span></span>
    <span>of ${fmt(goal)} kcal</span>`
  $('.alert-btn').classList.toggle('unread',state.notifications&&state.seen!==today())
  $('.account b').textContent=name
  $('.avatar').innerHTML=isDemo?`<img alt="" src="${profileImage}">`:esc(name.trim().split(/\s+/).slice(0,2).map(w=>w.charAt(0)).join('').toUpperCase())
}

function updateHistory(){
  history.replaceState({...history.state,filters,scroll:scrollY},'')
}
function go(next,sub=null,search=null){
  document.querySelectorAll('dialog[open]').forEach(d=>d.close())
  if(route==='cook' && next==='detail'){
    if(history.state?.from==='detail') history.back()
    else {
      history.replaceState({filters},'', '#detail/'+encodeURIComponent(sub))
      render()
    }
    return
  }
  updateHistory()
  if(front.includes(next))Object.assign(filters,emptySearch(),search||{})
  history.pushState({filters,internal:true,from:route},'', '#'+next+(sub?'/'+encodeURIComponent(sub):''))
  render()
}
function back(){
  if(history.state?.internal)history.back()
  else go('discover')
}
function refresh(){
  if(!front.includes(route))return
  updateHistory()
  discover(root,ctx)
}
function render(y=0){
  if(typeof cleanup==='function')cleanup()
  document.querySelectorAll('dialog[open]').forEach(d=>d.close())
  const [name,part]=location.hash.slice(1).split('/')
  route=Object.hasOwn(views,name)?name:'discover'
  id=part
  if(['detail','cook'].includes(route)&&!recipe(id))route='recipes'
  document.title=(names[route]||recipe(id)?.name||'Healthy recipes')+' | '+brandSettings.brand
  renderShell()
  root=document.createElement('div')
  root.className='view'
  main.replaceChildren(root)
  ctx={route,id,servings:amounts[id]||1,state,recipes,recipe,image,esc,icon,today,dateKey,format,profileImage,toast,save,dialog,go,back,refresh,plan,favorite,log,addItems,changeServings,newProfile,card:r=>card(r,state)}
  cleanup=views[route](root,ctx)
  main.focus({preventScroll:true})
  window.scrollTo(0,y)
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-go],[data-fav]')
  if(!btn)return
  const {go:next,id:sub,fav}=btn.dataset
  if(fav)favorite(fav)
  else if(next){
    if(next==='detail' && btn.dataset.servings)changeServings(sub,Number(btn.dataset.servings))
    go(next,sub)
  }
})
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.closest('input,textarea,select,dialog')&&topbar.querySelector('input')?.offsetWidth){
    e.preventDefault();topbar.querySelector('input').focus()
  }
})
$('.skip').onclick=e=>{e.preventDefault();main.focus()}
history.scrollRestoration='manual'
addEventListener('popstate',e=>{
  Object.assign(filters,emptySearch(),e.state?.filters||{})
  render(e.state?.scroll||0)
})
Object.assign(filters,history.state?.filters||{})
render()
save()
if(!storage)toast('Storage unavailable. Changes will only last until you refresh.')

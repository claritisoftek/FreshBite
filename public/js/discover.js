import { icon } from './icons.js'
import { asset, image, recipe, recipes, types, diets, matches, esc, settings, money } from './model.js'


let slide = 0
export const emptySearch = () => ({query:'',type:'',diet:[],minutes:0})
export const filters = emptySearch()

export function heart(r,state) {
  const saved = state.favorites.includes(r.id)
  return `<button class="icon-btn save-heart" aria-label="Favorite ${esc(r.name)}" aria-pressed="${saved}" data-fav="${r.id}" title="${saved?'Remove from favorites':'Add to favorites'}">${icon('heart',21)}</button>`
}
export function metadata(r) {
  return `<span class="meta"><span>${icon('clock',17)}${r.minutes} min</span><span>${icon('flame',18)}${r.kcal} kcal</span><span>${icon('star',17)}${r.rating.toFixed(1)}</span></span>`
}
export function card(r,state) {
  return `<article class="recipe-card">
    <button class="card-link" data-go="detail" data-id="${r.id}">
      <span class="card-photo"><img loading="lazy" src="${image(r.id)}" alt="" width="760" height="504"></span>
      <span class="card-name">${esc(r.name)}</span>
      ${metadata(r)}
      <span class="cost"><strong>${money(r.cost)}</strong> / serving</span>
    </button><button class="quick-plan" data-plan="${r.id}" title="Add to meal plan" aria-label="Plan ${esc(r.name)}">${icon('plus',17)}</button>${heart(r,state)}
  </article>`
}

function hero(root,ctx){
  const picks=settings.feature
  slide=slide%picks.length
  const banner=root.querySelector('.featured')
  function fill(){
    const r=recipe(picks[slide])
    const wide=['salmon','soup','pasta'].includes(r.photo)&&!r.custom
    const file=wide?asset('assets/hero-'+r.photo+'.webp'):image(r.id)
    const words=r.name.split(/\s+/)
    const split=words.length===1?1:words.length===2?1:Math.ceil(words.length/2)
    const title=esc(words.slice(0,split).join(' '))+'<br>'+esc(words.slice(split).join(' '))
    banner.classList.toggle('portrait-hero',!wide)
    banner.innerHTML=`<img class="feature-photo slide-${r.photo}" src="${file}" alt="" fetchpriority="high">
      <div class="feature-body">
        <span class="feature-tag">${icon('leaf',16)} ${esc(settings.labels[slide])}</span>
        <h2 aria-live="polite" class="${r.name.length>29?'long':''}"><button data-go="detail" data-id="${r.id}">${title}</button></h2>
        ${metadata(r)}
        <div class="feature-actions">
          <button class="btn" data-go="detail" data-id="${r.id}">View recipe ${icon('arrow',19)}</button>
          ${heart(r,ctx.state)}
        </div>
      </div>
      <div class="slide-nav"><button data-change="-1" aria-label="Previous featured recipe">${icon('left')}</button>
        <div class="slide-dots">${picks.map((id,i)=>`<button aria-label="Show ${esc(recipe(id).name)}" data-slide="${i}" aria-pressed="${slide===i}"></button>`).join('')}</div>
        <button data-change="1" aria-label="Next featured recipe">${icon('right')}</button>
      </div>`
  }
  fill()
  function change(n,focus){
    slide=(n+picks.length)%picks.length
    fill()
    if(focus)banner.querySelector(focus)?.focus({preventScroll:true})
  }
  banner.onclick=e=>{
    const b=e.target.closest('button')
    if(!b)return
    if(b.dataset.change)change(slide+Number(b.dataset.change), '[data-change="'+b.dataset.change+'"]')
    else if(b.dataset.slide)change(Number(b.dataset.slide),'[data-slide="'+b.dataset.slide+'"]')
  }
  banner.onkeydown = e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const delta=e.key==='ArrowLeft'?-1:1
    change(slide+delta,'[data-change="'+delta+'"]')
  }
  let x=0,y=0
  banner.ontouchstart=e=>{y=e.touches[0]?.clientY;x=e.touches.length===1?e.touches[0].clientX:null}
  banner.ontouchend=e=>{
    if(x===null)return
    const d=x-e.changedTouches[0].clientX
    if(Math.abs(d)>60&&Math.abs(d)>Math.abs(y-e.changedTouches[0].clientY))change(slide+Math.sign(d))
    x=null
  }
}

export function filterDialog(ctx,apply) {
  const group=(key,values,selected,multiple=false)=>`<div class="options">${values.map(([val,txt])=>
    `<label><input type="${multiple?'checkbox':'radio'}" name="${key}" value="${val}" ${selected.includes(val)?'checked':''}><span>${txt}</span></label>`).join('')}</div>`
  const modal=ctx.dialog(`<form class="filter-form"><h2>Filters</h2>
    <fieldset><legend>Meal type</legend>${group('type',[['','All'],...types.map(t=>[t,t])],[filters.type])}</fieldset>
    <fieldset><legend>Cooking time</legend>${group('minutes',[[0,'Any time'],[15,'Up to 15 min'],[30,'Up to 30 min']],[filters.minutes])}</fieldset>
    <fieldset><legend>Diet</legend>${group('diet',diets.map(t=>[t,t]),filters.diet,true)}</fieldset>
    <div class="form-actions"><button class="btn outline" type="button" data-clear>Reset</button><button class="btn" type="submit">Apply filters</button></div></form>`)
  const form=modal.querySelector('form')
  form.querySelector('[data-clear]').onclick=()=>{
    for(const input of form.querySelectorAll('input'))input.checked=!input.value||input.value==='0'
  }
  form.onsubmit=event=>{
    event.preventDefault()
    const fields=new FormData(form)
    Object.assign(filters,{type:fields.get('type'),minutes:Number(fields.get('minutes')),diet:fields.getAll('diet')})
    modal.close()
    apply()
  }
}

export function discover(root,ctx) {
  const {route,state}=ctx
  const searching=!!filters.query.trim()
  const saved=route==='favorites'
  const local=route==='local'
  const collection=route==='seasonal'||local
  const home=route==='discover' && !searching
  const showFilters=!saved&&!collection
  const list = saved? state.favorites.map(recipe) : collection?(local?recipes.filter(r=>r.local):settings.season.map(recipe).filter(r=>r&&!r.archived)):recipes.filter(r=>matches(r,filters))
  const narrow=!!(filters.minutes||filters.type||filters.diet.length)
  const title=searching&&showFilters?'Search results':saved?'Favorites':collection?(local?esc(settings.collection):esc(settings.seasonal)):home&&!narrow?esc(settings.headline):filters.type?filters.type+' recipes':narrow?'Filtered recipes':'All recipes'
  const more=home&&!narrow
  const current=more?list.slice(0,8):list
  const summary=[...filters.diet,filters.minutes?'Up to '+filters.minutes+' min':''].filter(Boolean).join(' · ')
  const info=collection?'<p class="muted">'+(local?'From quick breakfasts to slow-simmered family favorites.':esc(settings.seasonalText))+'</p>':
    showFilters&&summary?'<p class="muted">'+esc(summary)+'</p>':''
  root.innerHTML=`
    ${more?'<section class="featured" aria-label="Featured recipes" aria-roledescription="carousel"></section>':''}
    ${showFilters?`<div class="tool-row">
      <div class="meal-tabs" role="group" aria-label="Meal type">
      ${['',...types].map(t=>`<button data-type="${t}" aria-pressed="${filters.type===t}">${t?`<img src="${asset('assets/'+t.toLowerCase()+'-icon.webp')}" alt="">`:icon('grid',18)}${t==='Dessert'?'Desserts':t||'All recipes'}</button>`).join('')}
      </div>
      <button class="filters btn outline" data-filters aria-label="Filters">${icon('sliders',19)}<span>Filters</span>${narrow?'<i></i>':''}</button>
    </div>`:''}
    <div class="section-heading" aria-live="polite">
      <div><h2>${title}</h2>${info}</div>
      ${more?'<button class="text-link" data-go="recipes">View all '+icon("arrow",18)+'</button>':narrow&&showFilters?'<button class="text-link" data-reset>Clear filters</button>':`<span class="muted">${list.length} recipe${list.length===1?'':'s'}</span>`}
    </div>
    ${current.length?`<div class="recipe-grid">${current.map(ctx.card).join('')}</div>`:
      `<div class="nothing panel">${icon(saved?'heart':'search',32)}<h2>${saved?'Your favorites are empty':'No matching recipes'}</h2>
       <p>${saved?'Use the heart on a recipe to keep it here.':'Try a different ingredient or clear your filters.'}</p>
       <button class="btn" data-go="discover">Discover recipes</button></div>`}
    ${more?`<button data-go="seasonal" class="collection-banner"><span>Seasonal collection</span><strong>${esc(settings.seasonal)}</strong></button>`:''}`
  if(more)hero(root,ctx)
  root.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>ctx.plan(b.dataset.plan))
  const grid=root.querySelector('.recipe-grid')
  if(grid&&settings.motion&&matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
    let card
    const reset=()=>{if(card)card.style.transform='';card=null}
    grid.onpointerleave=reset
    grid.onpointermove=e=>{
      const el=e.target.closest('.recipe-card')
      if(card!==el)reset()
      if(!el)return
      card=el
      const r=card.getBoundingClientRect()
      card.style.transform='perspective(1000px) rotateY('+((e.clientX-r.x)/r.width-.5)*6+'deg) rotateX('+(.5-(e.clientY-r.y)/r.height)*6+'deg)'
    }
  }
  const tabs=root.querySelector('.meal-tabs')
  const selected=tabs?.querySelector('[aria-pressed="true"]')
  if(selected && tabs.scrollWidth>tabs.clientWidth){
    const left=selected.getBoundingClientRect().left-tabs.getBoundingClientRect().left
    tabs.scrollLeft=left-(tabs.clientWidth-selected.offsetWidth)/2
  }
  root.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>{
    filters.type=b.dataset.type
    ctx.refresh()
    window.scrollTo(0,0)
    root.querySelector('[data-type="'+filters.type+'"]')?.focus({preventScroll:true})
  })
  const filter=root.querySelector('[data-filters]')
  if(filter)filter.onclick=()=>filterDialog(ctx,()=>{
    ctx.refresh()
    root.querySelector('[data-filters]').focus({preventScroll:true})
    window.scrollTo(0,0)
  })
  const reset=root.querySelector('[data-reset]')
  if(reset)reset.onclick=()=>{
    const query=filters.query
    Object.assign(filters,emptySearch(),{query})
    ctx.refresh()
  }
}

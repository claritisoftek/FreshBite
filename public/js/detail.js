import {energyRing} from './energy.js'
import {money} from './model.js'
import { metadata, heart } from './discover.js'
export function detail(root,ctx){
  const {esc,icon,state,id}=ctx
  const r=ctx.recipe(id)
  let servings=ctx.servings
  const renderIngredients=()=>{
    const number=root.querySelector('.number')
    number.textContent=String(servings)
    root.querySelector('.cost-value').textContent=money(servings*r.cost)
    number.setAttribute('aria-label',servings+(servings===1?' serving':' servings'))
    root.querySelector('[data-amount="-1"]').disabled=servings<=1
    root.querySelector('[data-amount="1"]').disabled=servings>=12
    root.querySelector('.ingredient-list').innerHTML=r.ingredients.map(item=>
      `<li><span>${esc(item.name)}</span><b>${esc(ctx.format(item.qty*servings,item.unit))}</b></li>`).join('')
  }
  root.innerHTML=`<div class="recipe-page">
    <button class="back-link" data-back>${icon('left',18)} Back</button>
    <div class="detail-head panel">
      <img src="${ctx.image(id)}" alt="${esc(r.name)}" class="dish">
      <div class="detail-summary">
        <div class="tags">${[r.type,...r.tags].map(t=>'<span>'+t+'</span>').join('')}</div>
        <h1>${esc(r.name)}</h1>${metadata(r)}
        <p>${esc(r.description)}</p>
        <div class="detail-actions">
          <button class="btn" data-go="cook" data-id="${id}">${icon('chef')} Cook now</button>
          <button class="btn outline" data-schedule>${icon('calendar',18)} Add to plan</button>
          ${heart(r,state)}
        </div>
      </div>
    </div>
    <div class="directions">
      <div>
        <div class="section-heading"><h2>Ingredients</h2>
          <div class="adjust"><button aria-label="Decrease servings" data-amount="-1">${icon('minus',16)}</button>
          <span class="number" aria-live="polite"></span> ${icon('user',16)}
          <button aria-label="Increase servings" data-amount="1">${icon('plus',16)}</button></div>
        </div>
        <div class="recipe-cost"><span>Estimated cost</span><strong class="cost-value"></strong></div>
        <ul class="ingredient-list"></ul>
        <button class="btn secondary add-groceries">${icon('cart')} Add to shopping list</button>
      </div>
      <div><div class="section-heading"><h2>How to make it</h2></div>
        <ol class="step-list">${r.steps.map(s=>`<li>${esc(s.text)}</li>`).join('')}</ol>
        <div class="food-facts panel"><h3>Nutrition per serving</h3>
          <div class="macro-flex"><div class="macro-scene"></div><div class="legend">
          <strong>${r.kcal} kcal</strong>
          <span>${r.protein} g protein</span><span>${r.carbs} g carbs</span><span>${r.fat} g fat</span></div></div>
          <p>Estimates per serving. The ring shows the share of energy from each nutrient.</p>
          <button class="text-link" data-log>Log meal</button>
        </div>
      </div>
    </div></div>`
  renderIngredients()
  root.querySelectorAll('[data-amount]').forEach(btn=>btn.onclick=()=>{
    servings+=Number(btn.dataset.amount)
    ctx.changeServings(id,servings)
    renderIngredients()
  })
  root.querySelector('[data-back]').onclick=ctx.back
  root.querySelector('[data-schedule]').onclick=()=>ctx.plan(id,servings)
  root.querySelector('.add-groceries').onclick=()=>{
    const n=ctx.addItems([{id,servings}])
    const d=ctx.dialog(`<h2>${n?'Ingredients added':'Already on your list'}</h2>
      <p class="dialog-body">${n?n+' shopping items added for '+esc(r.name)+'.':'These quantities are already on your shopping list.'}</p>
      <button class="btn" data-go="shopping">View shopping list</button>`)
    d.querySelector('[data-go]').focus()
  }
  root.querySelector('[data-log]').onclick=()=>{
    ctx.log(id,servings)
    ctx.go('nutrition')
  }
  return energyRing(root.querySelector('.macro-scene'),[4*r.protein,4*r.carbs,9*r.fat])
}

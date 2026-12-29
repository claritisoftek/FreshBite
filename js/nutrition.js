import {energyRing} from './energy.js'
const macros = [
  { key: 'protein', name: 'Protein', factor: 4, color: '#559f22' },
  { key: 'carbs', name: 'Carbs', factor: 4, color: '#f29c3b' },
  { key: 'fat', name: 'Fat', factor: 9, color: '#e8795d' }
]
const integer = n => Math.round(n).toLocaleString('en-US')

export function summarize(entries, recipe, goal) {
  let kcal = 0
  const grams = { protein: 0, carbs: 0, fat: 0 }
  const meals = []
  entries.forEach(({ id, servings }, index) => {
    const item = recipe(id)
    if (!item || !Number.isFinite(servings) || servings <= 0) return
    meals.push({ item, servings, index })
    kcal += item.kcal * servings
    for (const { key } of macros) grams[key] += item[key] * servings
  })
  const energy = macros.reduce((sum, macro) => sum + grams[macro.key] * macro.factor, 0)
  const shares = macros.map(({ key, factor }) => energy ? 100 * grams[key] * factor / energy : 0)
  return { kcal, grams, shares, meals, fill: goal > 0 ? Math.min(100, 100 * kcal / goal) : 0 }
}

export function nutrition(root, ctx) {
  const { icon, state, esc, today } = ctx
  let day = today(),dispose

  function render(focus) {
    dispose?.()
    const { goal } = state.profile
    const { kcal, grams, shares, meals, fill } = summarize(state.logs[day] || [], ctx.recipe, goal)
    root.innerHTML = `<section class="nutri">
      <div class="nutri-head">
        <h1>${day === today() ? 'Today’s nutrition' : 'Nutrition'}</h1>
        <div class="nutri-days">
          <button class="icon-btn" data-day="-1" aria-label="Previous day" ${day === '0001-01-01' ? 'disabled' : ''}>${icon('left')}</button>
          <input type="date" aria-label="Nutrition date" value="${day}" min="0001-01-01" max="9999-12-31">
          <button class="icon-btn" data-day="1" aria-label="Next day" ${day === '9999-12-31' ? 'disabled' : ''}>${icon('right')}</button>
          ${day !== today() ? '<button class="nutri-today">Today</button>' : ''}
        </div>
      </div>
      <div class="nutri-layout">
        <section class="panel nutri-stats" aria-label="Daily totals">
          <div class="nutri-meter">
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="92" stroke="var(--lime)"/>
              <circle cx="100" cy="100" r="92" pathLength="100" stroke="url(#nutri-green)" stroke-dasharray="100" stroke-dashoffset="${100-fill}" stroke-linecap="${fill ? 'round' : 'butt'}"/>
              <defs><linearGradient id="nutri-green" x1="0%" y1="0%" x2="100%" y2="75%"><stop stop-color="#abd455"/><stop offset="1" stop-color="var(--green)"/></linearGradient></defs>
            </svg>
            <div><strong>${integer(kcal)}</strong> kcal <small>of ${integer(goal)}</small></div>
          </div>
          <button class="btn secondary nutri-edit">${icon('edit',16)} Edit goal</button>
          <div class="macro-scene"></div>
          <div class="nutri-macros">
            ${macros.map(({ key, name, color }, i) => `<div>
              <span>${name}</span><strong>${integer(grams[key])} g</strong>
              <div class="nutri-track"><div style="width:${shares[i]}%;background:${color}"></div></div>
              <small>${Math.round(shares[i])}%</small>
            </div>`).join('')}
          </div>
          <p class="muted">Values are estimates. Bars show each nutrient’s share of energy.</p>
        </section>
        <section class="panel nutri-log">
          <div class="nutri-row"><h2>Meal log</h2><button class="btn nutri-add">${icon('plus',18)} Log meal</button></div>
          ${meals.map(({ item, index, servings }) => `<div class="nutri-entry">
            <button class="nutri-food" data-go="detail" data-id="${item.id}">
              <img src="${ctx.image(item.id)}" alt="">
              <span><strong>${esc(item.name)}</strong><small>${ctx.format(servings)} serving${servings === 1 ? '' : 's'} · ${integer(servings * item.kcal)} kcal</small></span>
            </button>
            <button class="icon-btn" data-drop="${index}" aria-label="Remove ${esc(item.name)} from log">${icon('trash',18)}</button>
          </div>`).join('') || `<div class="nutri-empty">${icon('bowl',36)}<strong>No meals logged</strong><p class="muted">Log a recipe to see its calories and nutrients here.</p></div>`}
        </section>
      </div>
    </section>`
    dispose=energyRing(root.querySelector('.macro-scene'),shares)
    if (focus) root.querySelector(focus)?.focus({ preventScroll: true })
  }

  function showForm(goal) {
    const dialog = ctx.dialog(`<form class="nutri-form">
      <h2>${goal ? 'Edit daily goal' : 'Log a meal'}</h2>
      ${goal ? `<label>Daily goal (kcal)<input name="goal" required type="number" min="1" max="99999" value="${state.profile.goal}"></label>`
        : `<p class="muted">${new Date(day + 'T12:00:00').toLocaleDateString('en-US',{dateStyle:'long'})}</p>
        <label>Recipe<select name="recipe">${ctx.recipes.map(item => `<option value="${item.id}">${esc(item.name)}</option>`).join('')}</select></label>
        <label>Servings<input name="servings" required type="number" min="0.5" step="0.5" max="20" value="1"></label>`}
      <button class="btn" type="submit">${goal ? 'Save goal' : 'Log meal'}</button>
    </form>`)
    const form = dialog.querySelector('.nutri-form')
    form.querySelector('input,select').focus()
    form.addEventListener('submit', event => {
      event.preventDefault()
      const fields = new FormData(form)
      if (goal) state.profile.goal = Number(fields.get('goal'))
      else {
        const entries = state.logs[day] ||= []
        entries.push({ id: fields.get('recipe'), servings: Number(fields.get('servings')) })
      }
      ctx.save()
      dialog.close()
      render(goal ? '.nutri-edit' : '.nutri-add')
      ctx.toast(goal ? 'Daily goal updated' : 'Meal logged')
    })
  }

  root.addEventListener('change', event => {
    const input = event.target
    if (!input.matches('.nutri-days input')) return
    if (!input.value || !input.validity.valid) return
    day = input.value
    render('.nutri-days input')
  })
  root.addEventListener('focusout', event => {
    const input = event.target
    if (input.matches('.nutri-days input') && (!input.value || !input.validity.valid)) input.value = day
  })
  root.addEventListener('click', event => {
    const btn = event.target.closest('button')
    if (!btn) return
    if (btn.dataset.day) {
      const date = new Date(day + 'T12:00:00')
      date.setDate(date.getDate() + Number(btn.dataset.day))
      day = ctx.dateKey(date)
      render(`[data-day="${btn.dataset.day}"]`)
    } else if (btn.matches('.nutri-today')) {
      day = today()
      render('.nutri-days input')
    } else if (btn.matches('.nutri-edit')) showForm(true)
    else if (btn.matches('.nutri-add')) showForm(false)
    else if (btn.hasAttribute('data-drop')) {
      state.logs[day].splice(Number(btn.dataset.drop), 1)
      if (!state.logs[day].length) delete state.logs[day]
      ctx.save()
      render('.nutri-add')
      ctx.toast('Meal removed')
    }
  })
  render()
  return ()=>dispose?.()
}

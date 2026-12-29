import {money} from './model.js'
// Noon in the local calendar keeps date navigation independent of DST boundaries.
const date = key => new Date(key + 'T12:00:00')
const format = (day, fields) => day.toLocaleDateString('en-US', fields)
const short = day => format(day, { month: 'short', day: 'numeric' })
const long = day => format(day, { weekday: 'long', month: 'long', day: 'numeric' })
const weekday = day => format(day, { weekday: 'short' })
const offset = day => (day.getDay() + 6) % 7
const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate()

export function shiftDate(day, view, delta) {
  const next = new Date(day)
  if (view === 'week') next.setDate(day.getDate() + delta * 7)
  else {
    const target = day.getMonth() + delta
    next.setMonth(target, Math.min(day.getDate(), daysInMonth(day.getFullYear(), target)))
  }
  return next
}

export function period(day, view) {
  const year = day.getFullYear()
  const month = day.getMonth()
  const count = view === 'week' ? 7 : daysInMonth(year, month)
  const first = view === 'week' ? day.getDate() - offset(day) : 1
  return Array.from({ length: count }, (_, i) => new Date(year, month, first + i, 12))
}

function periodLabel(days) {
  const first = days[0]
  const last = days.at(-1)
  if (days.length > 7) return format(first, { month: 'long', year: 'numeric' })
  const firstYear = first.getFullYear() === last.getFullYear() ? '' : ', ' + first.getFullYear()
  const lastDay = first.getMonth() === last.getMonth() ? last.getDate() : short(last)
  return short(first) + firstYear + ' – ' + lastDay + ', ' + last.getFullYear()
}

let previous
export function planner(root, ctx) {
  const { icon, esc, recipe, dateKey, today, state } = ctx
  const start = /^\d{4}-\d{2}-\d{2}$/.test(ctx.id) && Number.isFinite(+date(ctx.id)) ? ctx.id : null
  let selected = start || previous?.selected || today()
  let view = previous?.view || 'week'
  let visible = []
  const meals = key => state.plan[key] || []
  const list = day => {
    const key = dateKey(day)
    const current = today() === key
    return `<div class="mp-day ${current ? 'mp-current' : ''}">
      <time datetime="${key}"><strong>${weekday(day)}</strong><span>${short(day)}</span></time>
      <div class="mp-meals">${meals(key).map(({ id, servings }, index) => {
        const item = recipe(id)
        if (!item) return ''
        const name = esc(item.name)
        return `<div class="mp-item">
          <button class="mp-recipe" data-go="detail" data-id="${id}" data-servings="${servings}">
            <img src="${ctx.image(id)}" alt="">
            <span><strong>${name}</strong><small>${item.type} · ${servings} serving${servings === 1 ? '' : 's'}</small></span>
            <span class="mp-cal">${Math.round(item.kcal * servings)} kcal</span>
          </button>
          <button class="icon-btn mp-delete" data-remove="${index}" data-key="${key}" aria-label="Remove ${name} from ${long(day)}">${icon('trash',17)}</button>
        </div>`
      }).join('') || `<button class="mp-empty" data-pick="${key}">Add a meal</button>`}</div>
      <button class="icon-btn mp-plus" data-add="${key}" aria-label="Add meal on ${long(day)}">${icon('plus',19)}</button>
    </div>`
  }

  function calendar(days) {
    return `<div class="mp-month">
      ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(name => `<small>${name}</small>`).join('')}
      ${days.map((day,i) => {
        const key = dateKey(day)
        const count = meals(key).length
        return `<button data-day="${key}" aria-label="${long(day)}, ${count} meal${count === 1 ? '' : 's'}" aria-pressed="${key === selected}" ${key === today() ? 'aria-current="date"' : ''} ${i ? '' : 'style="grid-column:' + (offset(day) + 1) + '"'}>
          ${day.getDate()}${count ? `<span class="mp-total">${count} meal${count === 1 ? '' : 's'}</span>` : ''}
        </button>`
      }).join('')}
    </div>`
  }

  function render(focus) {
    previous = { selected, view }
    const days = period(date(selected), view)
    visible = days.flatMap(day => meals(dateKey(day))).filter(meal => recipe(meal.id))
    root.innerHTML = `<section class="mp">
      <div class="mp-heading"><h1>Meal plan</h1>
        <div class="mp-switch" role="group" aria-label="Calendar view">
          <button data-view="week" aria-pressed="${view === 'week'}">Week</button>
          <button data-view="month" aria-pressed="${view === 'month'}">Month</button>
        </div>
      </div>
      <div class="mp-range">
        <button class="icon-btn" data-shift="-1" aria-label="Previous ${view}">${icon('left')}</button>
        <h2 aria-live="polite">${periodLabel(days)}</h2>
        <button class="icon-btn" data-shift="1" aria-label="Next ${view}">${icon('right')}</button>
        <button class="mp-today" data-today>Today</button>
      </div>
      <div class="panel mp-schedule">${view === 'week' ? days.map(list).join('') : calendar(days) + list(date(selected))}</div>
      <div class="mp-actions"><span class="muted">${visible.length ? visible.length + ' meal' + (visible.length === 1 ? '' : 's') : 'No meals'} planned this ${view}${visible.length?'<strong class="period-cost">Estimated cost · '+money(visible.reduce((sum,m)=>sum+m.servings*recipe(m.id).cost,0))+'</strong>':''}</span>
        <button class="btn" data-cart ${visible.length ? '' : 'disabled'}>${icon('cart')} Add to shopping list</button>
      </div>
    </section>`
    if (focus) root.querySelector(focus)?.focus({ preventScroll: true })
  }

  function pick(key) {
    const modal = ctx.dialog(`<div class="mp-picker">
      <h2>Add a meal</h2><p class="muted">${long(date(key))}</p>
      <div class="mp-options" role="group" aria-label="Recipe">
        ${ctx.recipes.map(r => `<button data-choice="${r.id}" aria-pressed="false"><img src="${ctx.image(r.id)}" alt="">
          <span><strong>${esc(r.name)}</strong><small>${r.type} · ${r.minutes} min</small></span>${icon('check-circle',20)}</button>`).join('')}
      </div>
      <div class="mp-servings"><strong>Servings</strong>
        <button class="icon-btn" data-less disabled aria-label="Fewer servings">${icon('minus',18)}</button>
        <output>1</output>
        <button class="icon-btn" data-more aria-label="More servings">${icon('plus',18)}</button>
      </div>
      <button class="btn" data-confirm disabled>Add to meal plan</button>
    </div>`)
    let choice
    let servings = 1
    const confirm = modal.querySelector('[data-confirm]')
    const less = modal.querySelector('[data-less]')
    const more = modal.querySelector('[data-more]')
    modal.querySelector('.mp-picker').addEventListener('click', event => {
      const target = event.target.closest('button')
      if (!target) return
      if (target.dataset.choice) {
        choice = target.dataset.choice
        modal.querySelectorAll('[data-choice]').forEach(btn => btn.setAttribute('aria-pressed', String(btn === target)))
        confirm.disabled = false
      } else if (target === more || target === less) {
        servings += target === more ? 1 : -1
        modal.querySelector('output').textContent = servings
        less.disabled = servings <= 1
        more.disabled = servings >= 12
      } else if (target === confirm && choice) {
        const entries = state.plan[key] ??= []
        entries.push({ id: choice, servings })
        selected = key
        ctx.save()
        modal.close()
        render(`[data-add="${key}"]`)
        ctx.toast('Meal added for ' + short(date(key)))
      }
    })
  }

  root.addEventListener('click', event => {
    const btn = event.target.closest('button')
    if (!btn || btn.disabled) return
    const action = btn.dataset
    if (action.add || action.pick) return pick(action.add || action.pick)
    if ('cart' in action) {
      const n = ctx.addItems(visible)
      ctx.toast(n ? `${n} item${n === 1 ? '' : 's'} added to shopping list` : 'Your shopping list is up to date')
      return
    }
    if ('remove' in action) {
      meals(action.key).splice(Number(action.remove), 1)
      if (!meals(action.key).length) delete state.plan[action.key]
      ctx.save()
      ctx.toast('Meal removed')
      render(`[data-add="${action.key}"]`)
    } else if (action.day) {
      selected = action.day
      render(`[data-day="${selected}"]`)
    } else if (action.view) {
      view = action.view
      render(`[data-view="${view}"]`)
    } else if (action.shift) {
      selected = dateKey(shiftDate(date(selected), view, Number(action.shift)))
      render(`[data-shift="${action.shift}"]`)
    } else if ('today' in action) {
      selected = today()
      render('[data-today]')
    }
  })
  render()
}
